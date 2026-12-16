import {KEY,RECOVERY_KEY,districts,facilities,places,jobs,route,encounters,upgrades,eligible,jobEncounter,T02_RECOVERY_KEY,T03_RECOVERY_KEY,contactPorts,marsModules,charterRoutes} from './definitions.js?v=T04';
import {fresh} from './colony.js?v=T04';
const int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
const max=Number.MAX_SAFE_INTEGER;
function common(s,legacy=false){
 if(!s||s.gameId!=="colonial-tycoon"||s.world!=="lunar"||typeof s.credits!=="string"||!/^\d{1,40}$/.test(s.credits)||typeof s.carry!=="string"||! /^-?\d{1,7}$/.test(s.carry)||Math.abs(Number(s.carry))>=3600000||!int(s.last,0,max)||!int(s.pop,0,192000)||!Array.isArray(s.slots)||s.slots.length>24||!s.capacity)return false;
 const seen=new Set();let housing=0;
 for(const d of Object.keys(districts))if(!int(s.capacity[d],4,8))return false;
 for(const x of s.slots){
  if(!x||!Object.hasOwn(facilities,x.type)||!int(x.slot,0,7)||legacy&&(facilities[x.type].unlock||x.type==="fabrication"))return false;
  const f=facilities[x.type],k=f.district+":"+x.slot;
  if(x.slot>=s.capacity[f.district]||seen.has(k))return false;seen.add(k);housing+=f.housing||0;
 }
 return s.pop<=housing*1000;
}
export function validate(s){
 if(!common(s)||s.schema!==4||!int(s.simMs,0,max)||!int(s.growthCarry,0,960000)||!Object.hasOwn(places,s.location)||!int(s.serial,0,max)||!int(s.completed,0,s.serial)||!s.contacts||typeof s.signalVisited!=="boolean"||!Array.isArray(s.discoveries)||s.discoveries.length>4||new Set(s.discoveries).size!==s.discoveries.length||s.discoveries.some(x=>!["helio","recycle","ares","cryo"].includes(x))||!Array.isArray(s.upgrades)||new Set(s.upgrades).size!==s.upgrades.length||s.upgrades.some(x=>!Object.hasOwn(upgrades,x)))return false;
 if(s.discoveries.includes("helio")&&!s.signalVisited||s.slots.some(x=>facilities[x.type].unlock&&!s.discoveries.includes(facilities[x.type].unlock)))return false;
 if(s.location==="signal"&&!s.signalVisited)return false;
 if((["mars","europa"].includes(s.location)||s.discoveries.includes("ares")||s.discoveries.includes("cryo"))&&!s.upgrades.includes("range")||s.discoveries.includes("cryo")&&!s.upgrades.includes("survey"))return false;
 if(s.mars!==null){if(!s.mars||!s.discoveries.includes("ares")||Object.keys(s.mars).length!==Object.keys(marsModules).length||Object.keys(marsModules).some(k=>!int(s.mars[k],["habitat","solar","extractor"].includes(k)?1:0,4))||s.mars.cryo>0&&!s.discoveries.includes("cryo"))return false}
 if(!Array.isArray(s.charters)||new Set(s.charters).size!==s.charters.length||s.charters.some(k=>!Object.hasOwn(charterRoutes,k)||!s.mars||s.contacts[charterRoutes[k].location]<charterRoutes[k].contact||charterRoutes[k].unlock&&!s.discoveries.includes(charterRoutes[k].unlock)))return false;
 let count=0;for(const k of contactPorts){if(!int(s.contacts[k],0,s.completed))return false;count+=s.contacts[k]}if(count!==s.completed)return false;
 if(s.mission!==null){
  const m=s.mission;if(!m||!Object.hasOwn(jobs,m.key)||!int(m.id,1,s.serial)||m.id!==s.serial||s.completed>=s.serial||!["accepted","arrived"].includes(m.stage)||!int(m.bonus,0,100))return false;
  const j=jobs[m.key];if(!eligible(s,j)||(m.stage==="accepted"?j.from:j.to)!==s.location||m.stage==="accepted"&&m.bonus!==0||m.stage==="arrived"&&!encounters[jobEncounter(m)].choices.some(x=>x.bonus===m.bonus))return false;
 }
 if(s.pending!==null){
  const p=s.pending;if(!p||p.from!==s.location||!route(p.from,p.to)||!["job","explore"].includes(p.kind)||!int(p.encounter,0,encounters.length-1))return false;
  if(p.kind==="job"){if(!s.mission||s.mission.stage!=="accepted"||p.missionId!==s.mission.id||p.to!==jobs[s.mission.key].to||p.encounter!==jobEncounter(s.mission))return false}
  else if(s.mission||p.missionId!==null||s.signalVisited||p.from!=="mine"||p.to!=="signal"||p.encounter!==6)return false;
 }
 return true;
}
export function migrate(v){
 if(v?.schema===4&&validate(v))return v;
 if(v?.schema===3){
  if(!["lunar","orbit","mine","signal"].includes(v.location)||v.upgrades?.some(x=>!["hold","survey"].includes(x))||v.discoveries?.some(x=>!["helio","recycle"].includes(x))||v.mission&&jobs[v.mission.key]?.frontier)throw Error("Invalid T03 save");
  const s={...v,schema:4,contacts:{...v.contacts,mars:0,europa:0},mars:null,charters:[]};if(validate(s))return s;throw Error("Invalid T03 save");
 }
 if(v?.schema===2){
  if(v.slots?.some(x=>["fabrication","recycler"].includes(x.type))||v.discoveries?.some(x=>x!=="helio")||v.mission&&(jobs[v.mission.key]?.trade||jobs[v.mission.key]?.contact))throw Error("Invalid T02 save");
  return migrate({...v,schema:3,upgrades:[]});
 }
 if(v?.schema!==1||!common(v,true))throw Error("Invalid, incompatible or newer save");
 const s={...fresh(v.last),credits:v.credits,carry:v.carry,pop:v.pop,capacity:{...v.capacity},slots:v.slots.map(x=>({...x}))};
 if(!validate(s))throw Error("Cannot migrate colony");return s;
}
export function read(){return localStorage.getItem(KEY)}
export function write(s,expected,{preserve=false}={}){
 if(!validate(s))throw Error("Invalid colony state");
 if(read()!==expected)throw Error("Save changed in another tab");
 if(preserve&&expected!==null){
  let old;try{old=JSON.parse(expected)}catch{}
  const key=old?.schema===3?T03_RECOVERY_KEY:old?.schema===2?T02_RECOVERY_KEY:RECOVERY_KEY;
  if(localStorage.getItem(key)===null)localStorage.setItem(key,expected);
 }
 const raw=JSON.stringify(s);localStorage.setItem(KEY,raw);return raw;
}
