import {places,jobs,route,encounters,SIGNAL_ENCOUNTER,SCALE,HOUR,upgrades,eligible,quote,jobEncounter} from './definitions.js?v=T04';
import {advance} from './economy.js?v=T04';
const earn=(s,credits)=>({...s,credits:String(BigInt(s.credits)+BigInt(credits)*SCALE)});
const time=(s,hours)=>advance(s,hours*HOUR).state;
export function offers(s){if(s.pending||s.mission)return [];const local=Object.entries(jobs).filter(([,j])=>j.from===s.location&&!j.trade);return [...local.filter(([,j])=>!j.contact&&!j.frontier).filter(([,j],i)=>i<2||i===2+s.completed%2),...local.filter(([,j])=>(j.contact||j.frontier)&&eligible(s,j))]}
export function marketOffers(s){return s.mission||s.pending?[]:Object.entries(jobs).filter(([,j])=>j.trade&&j.from===s.location)}
export function upgrade(s,key){
 if(!Object.hasOwn(upgrades,key)||s.pending||s.mission||!["lunar","orbit"].includes(s.location)||s.upgrades.includes(key)||BigInt(s.credits)<BigInt(upgrades[key].cost)*SCALE)return null;
 return {...earn(s,-upgrades[key].cost),upgrades:[...s.upgrades,key]};
}
export function accept(s,key){
 if(!Object.hasOwn(jobs,key)||s.mission||s.pending||jobs[key].from!==s.location||!eligible(s,jobs[key])||BigInt(s.credits)<BigInt(quote(s,jobs[key]).cost)*SCALE||s.serial>=Number.MAX_SAFE_INTEGER-1)return null;
 return {...earn(s,-quote(s,jobs[key]).cost),serial:s.serial+1,mission:{id:s.serial+1,key,stage:"accepted",bonus:0}};
}
export function cancel(s){return !s.pending&&s.mission?.stage==="accepted"&&jobs[s.mission.key].from===s.location?{...earn(s,quote(s,jobs[s.mission.key]).cost),mission:null}:null}
export function travelInfo(s,to){
 if(s.pending||!Object.hasOwn(places,to)||s.location===to)return null;
 const r=route(s.location,to);if(!r||r.range&&!s.upgrades.includes("range"))return null;
 if(s.mission){const j=jobs[s.mission.key];if(s.mission.stage!=="accepted"||j.to!==to||j.from!==s.location)return null;return {kind:"job",hours:r.hours};}
 if(to==="signal"&&s.location==="mine"&&!s.signalVisited)return {kind:"explore",hours:r.hours};
 // Port shuttles are no-cost relief/repositioning: no operating accrual or encounter rewards.
 return {kind:"transfer",hours:0};
}
export function travel(s,to){
 const info=travelInfo(s,to);if(!info)return null;
 if(info.kind==="transfer")return {...s,location:to};
 const t=time(s,info.hours);
 return {...t,pending:{from:s.location,to,kind:info.kind,encounter:info.kind==="explore"?SIGNAL_ENCOUNTER:jobEncounter(s.mission),missionId:s.mission?.id??null}};
}
export function resolve(s,index){
 if(!s.pending||!Number.isInteger(index))return null;
 const p=s.pending,e=encounters[p.encounter],choice=e?.choices[index];if(!choice)return null;
 let t=time(s,choice.hours);
 if(p.kind==="job"){
  if(!s.mission||p.missionId!==s.mission.id)return null;
  t={...t,mission:{...s.mission,stage:"arrived",bonus:choice.bonus}};
 }else{t=earn(t,choice.bonus);t={...t,signalVisited:true};}
 return {...t,location:p.to,pending:null};
}
export function deliver(s){
 if(s.pending||s.mission?.stage!=="arrived")return null;
 const j=jobs[s.mission.key];if(!j||s.location!==j.to)return null;
 return {...earn(s,quote(s,j).reward+s.mission.bonus),mission:null,completed:s.completed+1,contacts:{...s.contacts,[j.to]:s.contacts[j.to]+1},discoveries:j.discovery?[...s.discoveries,j.discovery]:s.discoveries};
}
export function discover(s,choice){
 if(s.pending||s.location!=="signal"||!s.signalVisited||s.discoveries.includes("helio")||!["recover","transmit"].includes(choice))return null;
 // Both routes preserve the blueprint. The salvage option trades immediate credits for more productive colony time.
 const t=time(s,choice==="recover"?2:1);
 return {...earn(t,choice==="recover"?260:500),discoveries:[...s.discoveries,"helio"]};
}
