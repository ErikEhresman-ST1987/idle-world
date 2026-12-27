import {fresh,freshSiege,validate,apply,SCENARIOS} from './tactical.js?v=R04b-1d';
import {opponent} from './tactical-ai.js?v=R04b-1d';
import {resolveOrder,safeReceipt} from './tactical-presentation.js?v=R04b-1d';
import {checkedHistory,archiveResult,historyResults} from './tactical-results.js?v=R04b-1d';
const DB='idle-world-crown-and-county-tactical';
const slot=db=>db.name===DB?undefined:db.name.slice(DB.length+1);
const newState=db=>slot(db)?freshSiege(slot(db)):fresh();
function checkSlot(db,s){validate(s);if(s.scenario!==slot(db))throw Error('Backup belongs to a different encounter');return s}
export function open(scenario){return new Promise((resolve,reject)=>{const q=indexedDB.open(DB+(scenario?'-'+scenario:''),1);q.onupgradeneeded=()=>q.result.createObjectStore('encounter');q.onblocked=()=>reject(Error('Encounter database blocked'));q.onerror=()=>reject(q.error);q.onsuccess=()=>{q.result.onversionchange=()=>q.result.close();resolve(q.result)}})}
// All reads and writes share one transaction, including terminal archive writes.
function tx(db,fn){return new Promise((resolve,reject)=>{
 const t=db.transaction('encounter','readwrite'),store=t.objectStore('encounter');let result,error;
 const fail=e=>{error=e;try{t.abort()}catch{}};
 t.oncomplete=()=>resolve(result);t.onabort=()=>reject(error||t.error||Error('Encounter save aborted'));
 const values={},keys=['current','previous','history'];let left=keys.length;
 for(const key of keys){const q=store.get(key);q.onsuccess=()=>{values[key]=q.result;if(--left===0)try{result=fn(store,values)}catch(e){fail(e)}}}
})}
function archive(db,store,values,...states){
 // Preserve invalid archive bytes instead of overwriting. A corrupt history cannot silently erase a valid encounter.
 let h=checkedHistory(values.history,slot(db)),initial=h;
 for(const s of states)if(s?.result){checkSlot(db,s);h=archiveResult(h,s)}
 if(h!==initial){store.put(h,'history');values.history=h}
 return h;
}
function validSlot(db,s){try{return checkSlot(db,s)}catch{return undefined}}
export function start(db){return tx(db,(store,v)=>{
 let s=v.current;if(s===undefined){s=newState(db);store.put(s,'current')}
 checkSlot(db,s);
 // An already-completed pre-update save is still authoritative; defer archiving to the history view or next terminal write.
 return s;
})}
function verify(s,expected){validate(s);if(s.id!==expected.id||s.revision!==expected.revision)throw Error('Encounter changed in another tab; reload first')}
export function commit(db,a,expected){return tx(db,(store,v)=>{
 const s=v.current;verify(s,expected);checkSlot(db,s);if(s.turn!==0)throw Error('Not your order');
 const result=resolveOrder(s,a);
 if(result.state.result)archive(db,store,v,validSlot(db,v.previous),result.state);
 store.put(s,'previous');store.put(result.state,'current');store.put(result.receipt,'presentation');return result
})}
export function replace(db,expected,next=newState(db)){return tx(db,(store,v)=>{
 const s=v.current;verify(s,expected);checkSlot(db,s);checkSlot(db,next);
 const n=opponent(checkSlot(db,{...structuredClone(next),id:crypto.randomUUID()}));
 // Archive outgoing completed saves before replacement; restoring a completed backup is a single result, not a new win.
 archive(db,store,v,validSlot(db,v.previous),s,next,n);
 store.put(s,'previous');store.put(n,'current');store.delete('presentation');return n
})}
export function recover(db){return tx(db,(store,v)=>{
 if(validSlot(db,v.current))throw Error('Current encounter is valid; reload instead');
 const n=checkSlot(db,v.previous);if(n.result)archive(db,store,v,n);
 store.put(n,'current');store.delete('presentation');return n
})}
export function exportData(s){return JSON.stringify({gameId:'crown-and-county-tactical',formatVersion:1,data:validate(s)},null,2)}
export function parseBackup(raw){if(raw.length>100000)throw Error('Backup too large');const o=JSON.parse(raw);if(o.gameId!=='crown-and-county-tactical'||o.formatVersion!==1)throw Error('Not an encounter backup');return validate(o.data)}
export function loadReceipt(db,s){return new Promise((resolve,reject)=>{const t=db.transaction('encounter','readonly'),q=t.objectStore('encounter').get('presentation');q.onsuccess=()=>resolve(safeReceipt(q.result,s));q.onerror=()=>reject(q.error)})}
// Results from every scenario, including any terminal save still available from before R04b-1d.
// Unplayed slots are opened without creating an encounter; a damaged slot doesn't hide the other histories.
export async function loadAllHistory(){
 const groups=await Promise.allSettled([undefined,...Object.keys(SCENARIOS)].map(async scenario=>{
  const db=await open(scenario);
  try{return await tx(db,(store,v)=>historyResults(archive(db,store,v,validSlot(db,v.previous),validSlot(db,v.current))))}
  finally{db.close()}
 }));
 return {results:groups.flatMap(g=>g.status==='fulfilled'?g.value:[]).sort((a,b)=>b.recordedAt-a.recordedAt),unavailable:groups.filter(g=>g.status==='rejected').length};
}
