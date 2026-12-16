import {KEY,RECOVERY_KEY,districts,facilities,places,jobs,route,encounters} from './definitions.js?v=T02';
import {fresh} from './colony.js?v=T02';
const int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
const max=Number.MAX_SAFE_INTEGER;
function common(s,legacy=false){
 if(!s||s.gameId!=="colonial-tycoon"||s.world!=="lunar"||typeof s.credits!=="string"||!/^\d{1,40}$/.test(s.credits)||typeof s.carry!=="string"||! /^-?\d{1,7}$/.test(s.carry)||Math.abs(Number(s.carry))>=3600000||!int(s.last,0,max)||!int(s.pop,0,192000)||!Array.isArray(s.slots)||s.slots.length>24||!s.capacity)return false;
 const seen=new Set();let housing=0;
 for(const d of Object.keys(districts))if(!int(s.capacity[d],4,8))return false;
 for(const x of s.slots){
  if(!x||!Object.hasOwn(facilities,x.type)||!int(x.slot,0,7)||legacy&&facilities[x.type].unlock)return false;
  const f=facilities[x.type],k=f.district+":"+x.slot;
  if(x.slot>=s.capacity[f.district]||seen.has(k))return false;seen.add(k);housing+=f.housing||0;
 }
 return s.pop<=housing*1000;
}
export function validate(s){
 if(!common(s)||s.schema!==2||!int(s.simMs,0,max)||!int(s.growthCarry,0,960000)||!Object.hasOwn(places,s.location)||!int(s.serial,0,max)||!int(s.completed,0,s.serial)||!s.contacts||typeof s.signalVisited!=="boolean"||!Array.isArray(s.discoveries)||s.discoveries.length>1||s.discoveries.some(x=>x!=="helio"))return false;
 if(s.discoveries.length&&!s.signalVisited||s.slots.some(x=>facilities[x.type].unlock&&!s.discoveries.includes(facilities[x.type].unlock)))return false;
 if(s.location==="signal"&&!s.signalVisited)return false;
 let count=0;for(const k of ["lunar","orbit","mine"]){if(!int(s.contacts[k],0,s.completed))return false;count+=s.contacts[k]}if(count!==s.completed)return false;
 if(s.mission!==null){
  const m=s.mission;if(!m||!Object.hasOwn(jobs,m.key)||!int(m.id,1,s.serial)||m.id!==s.serial||s.completed>=s.serial||!["accepted","arrived"].includes(m.stage)||!int(m.bonus,0,100))return false;
  const j=jobs[m.key];if((m.stage==="accepted"?j.from:j.to)!==s.location||m.stage==="accepted"&&m.bonus!==0||m.stage==="arrived"&&!encounters[(m.id-1)%6].choices.some(x=>x.bonus===m.bonus))return false;
 }
 if(s.pending!==null){
  const p=s.pending;if(!p||p.from!==s.location||!route(p.from,p.to)||!["job","explore"].includes(p.kind)||!int(p.encounter,0,encounters.length-1))return false;
  if(p.kind==="job"){if(!s.mission||s.mission.stage!=="accepted"||p.missionId!==s.mission.id||p.to!==jobs[s.mission.key].to||p.encounter!==(s.mission.id-1)%6)return false}
  else if(s.mission||p.missionId!==null||s.signalVisited||p.from!=="mine"||p.to!=="signal"||p.encounter!==6)return false;
 }
 return true;
}
export function migrate(v){
 if(v?.schema===2&&validate(v))return v;
 if(v?.schema!==1||!common(v,true))throw Error("Invalid, incompatible or newer save");
 const s={...fresh(v.last),credits:v.credits,carry:v.carry,pop:v.pop,capacity:{...v.capacity},slots:v.slots.map(x=>({...x}))};
 if(!validate(s))throw Error("Cannot migrate colony");return s;
}
export function read(){return localStorage.getItem(KEY)}
export function write(s,expected,{preserve=false}={}){
 if(!validate(s))throw Error("Invalid colony state");
 if(read()!==expected)throw Error("Save changed in another tab");
 if(preserve&&expected!==null&&localStorage.getItem(RECOVERY_KEY)===null)localStorage.setItem(RECOVERY_KEY,expected);
 const raw=JSON.stringify(s);localStorage.setItem(KEY,raw);return raw;
}
