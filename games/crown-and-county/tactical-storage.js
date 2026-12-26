import {fresh,validate,apply} from './tactical.js?v=R03a-1.1';
import {opponent} from './tactical-ai.js?v=R03a-1.1';
import {resolveOrder,safeReceipt} from './tactical-presentation.js?v=R03a-1.1';
const DB='idle-world-crown-and-county-tactical';
export function open(){return new Promise((resolve,reject)=>{const q=indexedDB.open(DB,1);q.onupgradeneeded=()=>q.result.createObjectStore('encounter');q.onblocked=()=>reject(Error('Encounter database blocked'));q.onerror=()=>reject(q.error);q.onsuccess=()=>{q.result.onversionchange=()=>q.result.close();resolve(q.result)}})}
function tx(db,fn){return new Promise((resolve,reject)=>{const t=db.transaction('encounter','readwrite'),store=t.objectStore('encounter');let result,error;const fail=e=>{error=e;try{t.abort()}catch{}};t.oncomplete=()=>resolve(result);t.onabort=()=>reject(error||t.error||Error('Encounter save aborted'));const q=store.get('current');q.onsuccess=()=>{try{result=fn(store,q.result,fail,v=>result=v)}catch(e){fail(e)}}})}
export function start(db){return tx(db,(store,s)=>{if(s===undefined){s=fresh();store.put(s,'current')}return validate(s)})}
function verify(s,expected){validate(s);if(s.id!==expected.id||s.revision!==expected.revision)throw Error('Encounter changed in another tab; reload first')}
export function commit(db,a,expected){return tx(db,(store,s)=>{verify(s,expected);if(s.turn!==0)throw Error('Not your order');const result=resolveOrder(s,a);store.put(s,'previous');store.put(result.state,'current');store.put(result.receipt,'presentation');return result})}
export function replace(db,expected,next=fresh()){return tx(db,(store,s)=>{verify(s,expected);const n=opponent(validate({...structuredClone(next),id:crypto.randomUUID()}));store.put(s,'previous');store.put(n,'current');store.delete('presentation');return n})}
export function recover(db){return tx(db,(store,s,fail,set)=>{let valid=false;try{validate(s);valid=true}catch{}if(valid)throw Error('Current encounter is valid; reload instead');const q=store.get('previous');q.onsuccess=()=>{try{const n=validate(q.result);store.put(n,'current');store.delete('presentation');set(n)}catch(e){fail(e)}}})}
export function exportData(s){return JSON.stringify({gameId:'crown-and-county-tactical',formatVersion:1,data:validate(s)},null,2)}
export function parseBackup(raw){if(raw.length>100000)throw Error('Backup too large');const o=JSON.parse(raw);if(o.gameId!=='crown-and-county-tactical'||o.formatVersion!==1)throw Error('Not an encounter backup');return validate(o.data)}

export function loadReceipt(db,s){return new Promise((resolve,reject)=>{const t=db.transaction('encounter','readonly'),q=t.objectStore('encounter').get('presentation');q.onsuccess=()=>resolve(safeReceipt(q.result,s));q.onerror=()=>reject(q.error)})}
