// Peaceful territorial competition. No contested battle is resolved by a hidden roll.
import {COUNTIES,HOUSES,RIVALS,neighbors,relocateCapital,validateOwnership} from './regional-ownership.js';
import {armySize} from './regional-army.js';
export const CLAIM_SUPPORT=8, CLAIM_LEAD=2, PROTECTION_SOLDIERS=8;
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
export const freshTerritory=()=>({history:[],lastClaim:Object.fromEntries(HOUSES.map(h=>[h,null]))});
const exact=(x,keys)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k));
export function validateTerritory(t,r){check(exact(t,['history','lastClaim'])&&exact(t.lastClaim,HOUSES)&&Array.isArray(t.history)&&t.history.length<=120,'Invalid territorial history');for(const v of Object.values(t.lastClaim))check(v===null||Number.isSafeInteger(v)&&v>=0&&v<=r.turn,'Invalid claim turn');for(const e of t.history)check(exact(e,['turn','house','county','type'])&&Number.isSafeInteger(e.turn)&&e.turn>=0&&e.turn<=r.turn&&HOUSES.includes(e.house)&&COUNTIES.includes(e.county)&&['allegiance','capital','protection'].includes(e.type),'Invalid territorial event');return t;}
export function stationed(s,house,county){return s.military.armies.filter(a=>a.owner===house&&a.county===county&&a.destination===null).reduce((n,a)=>n+armySize(a),0);}
export function support(s,house,county){const connected=neighbors(county).some(c=>s.region.ownership.owners[c]===house);const influence=s.council.influence[county][house].score, soldiers=stationed(s,house,county),protection=0;return {house,influence,soldiers,protection,total:connected?influence+protection:0,connected};}
export function claimQuote(s,house,county){check(HOUSES.includes(house)&&COUNTIES.includes(county),'Invalid allegiance parties');const own=support(s,house,county),others=HOUSES.filter(h=>h!==house).map(h=>support(s,h,county)),rival=Math.max(...others.map(x=>x.total));let reason='';if(s.region.ownership.owners[county]!==null)reason='Only independent counties can agree to allegiance';else if(!own.connected)reason='Must share a border with your realm';else if(s.territory.lastClaim[house]===s.region.turn)reason='One new allegiance per house per turn';else if(own.total<CLAIM_SUPPORT)reason='Needs '+CLAIM_SUPPORT+' goodwill from aid, trade or development';else if(own.total<rival+CLAIM_LEAD)reason='Needs a '+CLAIM_LEAD+'-point lead over rival support';return {...own,rival,reason};}
function record(s,house,county,type){s.territory.history.unshift({turn:s.region.turn,house,county,type});s.territory.history=s.territory.history.slice(0,120);}
export function claim(s,house,county){const q=claimQuote(s,house,county);check(!q.reason,q.reason);s.region.ownership.owners[county]=house;validateOwnership(s.region.ownership);s.territory.lastClaim[house]=s.region.turn;record(s,house,county,'allegiance');return q;}
export function moveCapital(s,house,county){check(s.region.ownership.capitals[house]!==county,'Already the capital');s.region.ownership=relocateCapital(s.region.ownership,house,county);record(s,house,county,'capital');}
// The same qualification and one-claim-per-turn rule applies to computer houses.
export function rivalClaims(s){for(const house of [...RIVALS.slice(s.region.turn%RIVALS.length),...RIVALS.slice(0,s.region.turn%RIVALS.length)]){const choices=COUNTIES.filter(c=>s.region.ownership.owners[c]===null).map(c=>({county:c,...claimQuote(s,house,c)})).filter(q=>!q.reason).sort((a,b)=>(b.total-b.rival)-(a.total-a.rival)||(b.county===s.council.objectives[house]?.target)-(a.county===s.council.objectives[house]?.target));if(choices.length)claim(s,house,choices[0].county);}}

// A local request is a cooperative patrol, not an occupation or an allegiance.
// A county can request one patrol in a twelve-turn window, regardless of house.
export function protectionQuote(s,house,county){
 check(HOUSES.includes(house)&&COUNTIES.includes(county),'Invalid protection parties');
 const e=s.region.counties[county].economy,own=support(s,house,county);
 const recent=s.territory.history.some(x=>x.type==='protection'&&x.county===county&&s.region.turn-x.turn<12);
 const local=s.military.armies.filter(a=>a.county===county).reduce((n,a)=>n+armySize(a),0);
 let reason='';
 if(s.region.ownership.owners[county]!==null)reason='Only independent counties request protection';
 else if(!own.connected)reason='Requires an adjacent county held by your house';
 else if(own.influence<2)reason='County needs at least 2 goodwill before requesting protection';
 else if(recent)reason='County recently received protection';
 else if(own.soldiers<PROTECTION_SOLDIERS)reason='Station at least 8 soldiers without a march order';
 else if(e.resources.grain<e.population*4+local)reason='County cannot provision the patrol without reducing civilian reserves';
 return {house,county,soldiers:own.soldiers,gain:reason?0:Math.min(2,100-own.influence),reason};
}
export function acceptProtection(s,house,county){
 const q=protectionQuote(s,house,county);check(!q.reason,q.reason);
 check(q.gain>0,'Goodwill already at maximum');
 s.council.influence[county][house].score+=q.gain;
 record(s,house,county,'protection');
 return q;
}
export function rivalProtection(s){
 for(const house of RIVALS){
  const q=COUNTIES.map(c=>protectionQuote(s,house,c)).find(q=>!q.reason&&q.gain>0);
  if(q)acceptProtection(s,house,q.county);
 }
}

// Protection is active only while the agreed patrol remains present.
// Derive from existing history so older saves need no new mandatory fields.
export function activeProtector(s,county){
 if(s.region.ownership.owners[county]!==null)return null;
 const request=s.territory.history.find(e=>e.type==='protection'&&e.county===county);
 if(!request||s.region.turn-request.turn>=12)return null;
 if(!neighbors(county).some(c=>s.region.ownership.owners[c]===request.house))return null;
 return stationed(s,request.house,county)>=PROTECTION_SOLDIERS?request.house:null;
}
export function protectionCompanies(s,county){
 const house=activeProtector(s,county);
 return house===null?[]:s.military.armies.filter(a=>a.owner===house&&a.county===county&&a.destination===null).flatMap(a=>a.companies);
}
