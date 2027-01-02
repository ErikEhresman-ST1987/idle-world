import {rivalPriority} from './rival-personalities.js';
// Isolated diplomacy prototype; not wired into campaign persistence or UI.
import {HOUSES,RIVALS,COUNTIES,validateOwnership} from './regional-ownership.js';
export const TERMS=Object.freeze({trade:12,nonaggression:12,defense:12,alliance:12});
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
const pair=(a,b)=>{check(HOUSES.includes(a)&&HOUSES.includes(b)&&a!==b,'Invalid parties');return [a,b].sort().join(':')};
const keys=HOUSES.flatMap((a,i)=>HOUSES.slice(i+1).map(b=>pair(a,b)));
const clamp=n=>Math.max(-100,Math.min(100,n));
const clone=s=>JSON.parse(JSON.stringify(s));
export function freshDiplomacy(){return {relations:Object.fromEntries(keys.map(k=>[k,0])),treaties:[],lastOffer:{},reliability:Object.fromEntries(HOUSES.map(h=>[h,100])),history:{},declined:{},broken:{}}}
export function snapshot(region){validateOwnership(region.ownership);return Object.fromEntries(HOUSES.map(h=>{const held=COUNTIES.filter(c=>region.ownership.owners[c]===h);return [h,{count:held.length,gold:held.reduce((n,c)=>n+region.counties[c].economy.resources.gold,0),power:held.length*100+held.reduce((n,c)=>n+Math.min(100,region.counties[c].economy.resources.gold/10),0)}]}))}
export function expire(s,turn){const n=clone(s);n.treaties=n.treaties.filter(t=>t.end>turn);return n}
export function evaluate(s,world,a,b,type,turn){const k=pair(a,b);check(Object.hasOwn(TERMS,type),'Invalid treaty');check(Number.isInteger(turn)&&turn>=0,'Invalid turn');const n=expire(s,turn),others=HOUSES.filter(h=>h!==a&&h!==b),trust=n.relations[k]-(100-n.reliability[b])/2;if(turn-(n.broken[k+':'+type]??-24)<24)return {accept:false,score:0,reason:'Recent broken commitment'};if(!world[a].count||!world[b].count||n.treaties.some(t=>t.pair===k&&t.type===type))return {accept:false,score:0,reason:'Unavailable'};
const security=type==='defense'||type==='alliance';if(security&&n.treaties.some(t=>(t.type==='defense'||t.type==='alliance')&&t.pair!==k&&t.pair.split(':').includes(a)))return {accept:false,score:0,reason:'Existing security commitment'};
const threat=Math.max(0,...others.map(h=>world[h].power-world[a].power));const bias=type==='trade'?(rivalPriority(a,'commerce')-3)*3:(rivalPriority(a,'diplomacy')-3)*3;const score=bias+trust*.4+(type==='trade'?15+(a==='merchant'?10:0)+Math.min(10,world[b].gold/100):type==='nonaggression'?15:threat-15+(a==='builder'?8:0)-(type==='alliance'?10:0));return {accept:score>=15,score,reason:score>=15?'Mutual interest candidate':'Insufficient interest'};}
export function sign(s,world,a,b,type,turn,consent){const k=pair(a,b);check(consent&&consent[a]===true&&consent[b]===true,'Both parties must consent');const n=expire(s,turn);check(Object.hasOwn(TERMS,type)&&Number.isInteger(turn)&&turn>=0,'Invalid treaty');check(world[a].count>0&&world[b].count>0,'Inactive house');check(!n.treaties.some(t=>t.pair===k&&t.type===type),'Duplicate treaty');check(turn-(n.broken[k+':'+type]??-24)>=24,'Recent broken commitment');if(type==='defense'||type==='alliance')check(!n.treaties.some(t=>['defense','alliance'].includes(t.type)&&t.pair!==k),'Conflicting security pact');n.treaties.push({pair:k,type,start:turn,end:turn+TERMS[type]});const historyKey=k+':'+type,renewal=n.history[historyKey]!==undefined&&turn-n.history[historyKey]<=TERMS[type];n.history[historyKey]=turn;if(renewal)return n;const others=HOUSES.filter(h=>h!==a&&h!==b),strength={trade:1,nonaggression:1,defense:2,alliance:3}[type];for(const third of others)for(const [h,partner] of [[a,b],[b,a]]){const rival=s.relations[pair(third,partner)];const p=pair(third,h);n.relations[p]=clamp(n.relations[p]-Math.round(10*strength*Math.min(1,Math.max(0,-rival)/50)/3));}return n}
export function breach(s,a,b,type,turn){return terminate(s,a,b,type,turn,'breach');}
export function proposals(s,world,turn){const out=[];for(const a of HOUSES.filter(h=>h!=='player'))for(const b of HOUSES.filter(h=>h!==a))for(const type of Object.keys(TERMS)){const first=evaluate(s,world,a,b,type,turn);if(first.accept)out.push({from:a,to:b,type,score:first.score,recipient:b==='player'?null:evaluate(s,world,b,a,type,turn).accept});}return out.sort((a,b)=>b.score-a.score)}

export function validateDiplomacy(s){
 const exact=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
 check(exact(s,['relations','treaties','lastOffer','reliability','history','declined','broken'])&&exact(s.relations,keys)&&Array.isArray(s.treaties),'Invalid diplomacy state');
 for(const v of Object.values(s.relations))check(Number.isInteger(v)&&v>=-100&&v<=100,'Invalid relation');
 const seen=new Set(),security=new Set();
 for(const t of s.treaties){check(exact(t,['pair','type','start','end'])&&keys.includes(t.pair)&&Object.hasOwn(TERMS,t.type)&&Number.isSafeInteger(t.start)&&t.start>=0&&Number.isSafeInteger(t.end)&&t.end===t.start+TERMS[t.type],'Invalid treaty');const k=t.pair+':'+t.type;check(!seen.has(k),'Duplicate treaty');seen.add(k);if(['defense','alliance'].includes(t.type))security.add(t.pair);}
 check(security.size<=1,'Conflicting security commitments');
 check(s.lastOffer&&typeof s.lastOffer==='object'&&!Array.isArray(s.lastOffer),'Invalid offer history');
 for(const [k,v] of Object.entries(s.lastOffer))check(keys.includes(k)&&Number.isSafeInteger(v)&&v>=0,'Invalid offer history entry');
 check(exact(s.reliability,HOUSES)&&Object.values(s.reliability).every(v=>Number.isInteger(v)&&v>=0&&v<=100),'Invalid reliability');
 for(const field of ['history','declined','broken']){check(s[field]&&typeof s[field]==='object'&&!Array.isArray(s[field]),'Invalid treaty history');for(const [k,v] of Object.entries(s[field]))check(keys.some(p=>Object.keys(TERMS).some(t=>k===p+':'+t))&&Number.isSafeInteger(v)&&v>=0,'Invalid treaty history entry');}
 return s;
}
// At most one player-facing offer per turn, six-turn cooldown per bilateral pair.
// Only an actually delivered offer consumes cooldown; preview is pure.
export function nextPlayerOffer(s,world,turn,excluded=[]){
 validateDiplomacy(s);check(Number.isSafeInteger(turn)&&turn>=0,'Invalid turn');
 if(Object.values(s.lastOffer).includes(turn))return null;
 return proposals(s,world,turn).find(p=>p.to==='player'&&!excluded.includes(p.from)&&(!['defense','alliance'].includes(p.type)||!s.treaties.some(t=>['defense','alliance'].includes(t.type)&&t.pair!==pair(p.from,p.to)))&&turn-(s.lastOffer[pair(p.from,p.to)]??-6)>=6&&turn-(s.declined[pair(p.from,p.to)+':'+p.type]??-24)>=24)??null;
}
export function deliverPlayerOffer(s,world,turn,excluded=[]){
 const offer=nextPlayerOffer(s,world,turn,excluded);if(!offer)return {state:s,offer:null};
 const n=clone(s);n.lastOffer[pair(offer.from,offer.to)]=turn;return {state:validateDiplomacy(n),offer};
}

// Explicit lifecycle action; actor is accountable, not the injured party.
export function terminate(s,a,b,type,turn,mode,consent={}){
 validateDiplomacy(s);const k=pair(a,b),n=expire(s,turn);check(['mutual','withdraw','breach'].includes(mode)&&Number.isSafeInteger(turn)&&turn>=0,'Invalid termination');check(n.treaties.some(t=>t.pair===k&&t.type===type),'No active treaty');if(mode==='mutual')check(consent[a]===true&&consent[b]===true,'Mutual consent required');n.treaties=n.treaties.filter(t=>!(t.pair===k&&t.type===type));const penalty=mode==='mutual'?0:mode==='withdraw'?10:25;n.relations[k]=clamp(n.relations[k]-penalty);n.reliability[a]=Math.max(0,n.reliability[a]-penalty);if(penalty)n.broken[k+':'+type]=turn;return validateDiplomacy(n);
}
export function recordDecline(s,from,type,turn){validateDiplomacy(s);const n=clone(s);n.declined[pair(from,'player')+':'+type]=turn;return validateDiplomacy(n);}
export function reconsiderCommitment(s,world,house,turn){validateDiplomacy(s);check(RIVALS.includes(house),'Invalid computer house');for(const t of s.treaties.filter(t=>t.end>turn&&t.pair.split(':').includes(house))){const other=t.pair.split(':').find(h=>h!==house);const trust=s.relations[t.pair],pressure=world[other].power-world[house].power;const threshold=house==='builder'?-65:house==='northern'?-90:house==='southern'?-70:-80;if(trust<=threshold&&pressure>0&&s.reliability[house]>=25)return {house,other,type:t.type,mode:'withdraw'};}return null;}

// Reward completed terms once, before expiry; no reward for early termination.
export function completeTerms(s,turn){validateDiplomacy(s);const n=clone(s),earned=new Set();for(const t of n.treaties.filter(t=>t.end===turn)){n.relations[t.pair]=clamp(n.relations[t.pair]+1);for(const h of t.pair.split(':'))earned.add(h);}for(const h of earned)n.reliability[h]=Math.min(100,n.reliability[h]+1);return validateDiplomacy(expire(n,turn));}
