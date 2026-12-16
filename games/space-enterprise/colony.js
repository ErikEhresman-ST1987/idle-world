import {districts,facilities,SCALE} from './definitions.js?v=T03';
export function fresh(now=Date.now()){
 return {gameId:"colonial-tycoon",schema:3,world:"lunar",credits:"3000000000",carry:"0",last:now,pop:12000,growthCarry:0,simMs:0,capacity:{residential:4,industrial:4,utilities:4},slots:[{type:"hab",slot:0},{type:"solar",slot:0},{type:"water",slot:1},{type:"mine",slot:0}],location:"lunar",mission:null,pending:null,serial:0,completed:0,contacts:{lunar:0,orbit:0,mine:0},discoveries:[],signalVisited:false,upgrades:[]};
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
