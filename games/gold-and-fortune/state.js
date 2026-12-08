export const KEY='gold-and-fortune.save';
export const sites=[{id:'gravel',name:'Shallow gravel',ms:5000,chance:.85,max:4,description:'Frequent small finds.'},{id:'bend',name:'River bend',ms:8000,chance:.65,max:10,description:'Variable, richer deposits.'},{id:'bedrock',name:'Exposed bedrock',ms:12000,chance:.4,max:25,description:'Rare but substantial finds.'}];
export const price=65;
export function fresh(){return {schemaVersion:1,gameId:'gold-and-fortune',cash:2500,gold:0,location:'town',pending:null,last:'Welcome to Fortune Creek.',pans:0}}
const integer=(v,max=1000000000)=>Number.isSafeInteger(v)&&v>=0&&v<=max;
export function validate(s){if(!s||s.schemaVersion!==1||s.gameId!=='gold-and-fortune'||!integer(s.cash)||!integer(s.gold)||!integer(s.pans)||!['town','creek'].includes(s.location)||typeof s.last!=='string'||s.last.length>300)throw Error('Invalid or unsupported save');
if(s.pending!==null){const p=s.pending,t=sites.find(x=>x.id===p?.site);if(!t||s.location!=='creek'||!integer(p.start,8640000000000000)||!integer(p.end,8640000000000000)||p.end-p.start!==t.ms||!integer(p.reward,t.max))throw Error('Invalid activity')}
return s}
export function load(storage){const raw=storage.getItem(KEY);return raw===null?fresh():validate(JSON.parse(raw))}
export function save(storage,s){validate(s);storage.setItem(KEY,JSON.stringify(s));return s}
export function travel(s,location){if(s.pending||!['town','creek'].includes(location))return s;return {...s,location}}
export function begin(s,id,now=Date.now(),random=Math.random){const t=sites.find(x=>x.id===id);if(!t||s.location!=='creek'||s.pending)return s;const reward=random()<t.chance?1+Math.floor(random()*t.max):0;return {...s,pending:{site:id,start:now,end:now+t.ms,reward},last:'Panning at '+t.name+'…'}}
export function settle(s,now=Date.now()){if(!s.pending||now<s.pending.end)return s;const n=s.pending.reward;return {...s,pending:null,gold:s.gold+n,pans:s.pans+1,last:n?'Recovered '+n+' grain'+(n===1?'':'s')+' of gold.':'No gold this time. Try another spot.'}}
export function sell(s){if(s.location!=='town'||s.pending||!s.gold)return s;return {...s,cash:s.cash+s.gold*price,gold:0,last:'Sold gold for $'+(s.gold*price/100).toFixed(2)+'.'}}
