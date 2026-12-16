import {districts,facilities,SCALE,MARS_COST,marsModules,charterRoutes} from './definitions.js?v=T04';
export function fresh(now=Date.now()){
 return {gameId:"colonial-tycoon",schema:4,world:"lunar",credits:"3000000000",carry:"0",last:now,pop:12000,growthCarry:0,simMs:0,capacity:{residential:4,industrial:4,utilities:4},slots:[{type:"hab",slot:0},{type:"solar",slot:0},{type:"water",slot:1},{type:"mine",slot:0}],location:"lunar",mission:null,pending:null,serial:0,completed:0,contacts:{lunar:0,orbit:0,mine:0,mars:0,europa:0},discoveries:[],signalVisited:false,upgrades:[],mars:null,charters:[]};
}
export function construct(s,type){
 if(s.location!=="lunar"||s.pending||!Object.hasOwn(facilities,type))return null;
 const f=facilities[type];if(f.unlock&&!s.discoveries.includes(f.unlock))return null;
 const used=s.slots.filter(x=>facilities[x.type].district===f.district);
 const slot=Array.from({length:s.capacity[f.district]},(_,i)=>i).find(i=>!used.some(x=>x.slot===i));
 if(slot===undefined||BigInt(s.credits)<BigInt(f.cost)*SCALE)return null;
 return {...s,credits:String(BigInt(s.credits)-BigInt(f.cost)*SCALE),slots:[...s.slots,{type,slot}]}
}
export function expand(s,d){
 if(s.location!=="lunar"||s.pending||!Object.hasOwn(districts,d)||s.capacity[d]>=8)return null;
 const cost=BigInt(s.capacity[d]*300)*SCALE;if(BigInt(s.credits)<cost)return null;
 return {...s,credits:String(BigInt(s.credits)-cost),capacity:{...s.capacity,[d]:s.capacity[d]+1}}
}

const spend=(s,cost)=>({...s,credits:String(BigInt(s.credits)-BigInt(cost)*SCALE)});
export function foundMars(s){
 if(s.location!=="mars"||s.pending||s.mission||s.mars||!s.discoveries.includes("ares")||BigInt(s.credits)<BigInt(MARS_COST)*SCALE)return null;
 return {...spend(s,MARS_COST),mars:{habitat:1,solar:1,extractor:1,greenhouse:0,cryo:0}};
}
export function buildMars(s,key){
 if(!s.mars||s.location!=="mars"||s.pending||!Object.hasOwn(marsModules,key))return null;
 const m=marsModules[key],level=s.mars[key];if(level>=4||m.unlock&&!s.discoveries.includes(m.unlock)||BigInt(s.credits)<BigInt(m.cost)*SCALE)return null;
 return {...spend(s,m.cost),mars:{...s.mars,[key]:level+1}};
}
export function charter(s,key){
 if(!s.mars||s.pending||s.mission||!Object.hasOwn(charterRoutes,key)||s.charters.includes(key))return null;
 const r=charterRoutes[key];if(s.location!==r.location||s.contacts[r.location]<r.contact||r.unlock&&!s.discoveries.includes(r.unlock)||BigInt(s.credits)<BigInt(r.cost)*SCALE)return null;
 return {...spend(s,r.cost),charters:[...s.charters,key]};
}
