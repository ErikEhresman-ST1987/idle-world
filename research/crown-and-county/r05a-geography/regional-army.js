import {rivalPriority} from './rival-personalities.js';
// Whole companies, independent cohort origin and position. No tactical or ownership transitions.
import {COUNTIES,HOUSES,RIVALS,neighbors} from './regional-ownership.js';
import {MAX} from './definitions.js';
import {workforce} from './economy.js';
export const TYPES=Object.freeze({infantry:{size:6,gear:'swords'},archers:{size:4,gear:'bows'},pikes:{size:6,gear:'pikes'},knights:{size:4,gear:'armor'}});
export const RECRUIT_CAP=.2, MORALE_COST=2, MORALE_FLOOR=60;
const check=(ok,msg)=>{if(!ok)throw Error(msg)},int=(n,min=0,max=MAX)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const exact=(x,ks)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).length===ks.length&&ks.every(k=>Object.hasOwn(x,k));
export const freshMilitary=()=>({nextId:1,armies:[],report:null});
export const armySize=a=>a.companies.reduce((n,c)=>n+TYPES[c.type].size,0);
export const homeSoldiers=(m,county)=>m.armies.reduce((n,a)=>n+a.companies.filter(c=>c.home===county).reduce((v,c)=>v+TYPES[c.type].size,0),0);
export const localSoldiers=(m,county)=>m.armies.filter(a=>a.county===county).reduce((n,a)=>n+armySize(a),0);
export function validateMilitary(m,region){
 check(exact(m,['nextId','armies','report'])&&int(m.nextId,1,MAX)&&Array.isArray(m.armies)&&m.armies.length<=360,'Invalid military state');
 const ids=new Set();const id=n=>{check(int(n,1,m.nextId-1)&&!ids.has(n),'Duplicate or invalid military ID');ids.add(n)};
 for(const a of m.armies){check(exact(a,['id','owner','county','destination','companies'])&&HOUSES.includes(a.owner)&&COUNTIES.includes(a.county)&&Array.isArray(a.companies)&&a.companies.length>0&&a.companies.length<=360,'Invalid army');id(a.id);check(a.destination===null||neighbors(a.county).includes(a.destination),'Invalid destination');
 for(const c of a.companies){check(exact(c,['id','home','type'])&&COUNTIES.includes(c.home)&&region.ownership.owners[c.home]===a.owner&&Object.hasOwn(TYPES,c.type),'Invalid company');id(c.id)}}
 for(const county of COUNTIES)check(homeSoldiers(m,county)<=Math.floor(region.counties[county].economy.population/2),'Soldiers exceed workforce');
 const q=m.report;if(q!==null){check(exact(q,['turn','counties','events'])&&q.turn===region.turn-1&&exact(q.counties,COUNTIES)&&Array.isArray(q.events)&&q.events.length<=360&&q.events.every(x=>typeof x==='string'&&x.length<=200),'Invalid military report');for(const c of Object.values(q.counties))check(exact(c,['home','need','used','short','workers'])&&Object.values(c).every(n=>int(n,0,1440))&&c.need===c.used+c.short,'Invalid ration report');}return m;
}
export function recruitLimit(s,county,type,owner='player'){
 const t=TYPES[type],e=s.region.counties[county]?.economy;if(!t||!e||s.region.ownership.owners[county]!==owner)return {max:0,reason:'County not held or company type invalid'};
 const soldiers=homeSoldiers(s.military,county),cap=Math.floor(e.population*RECRUIT_CAP),pop=Math.max(0,cap-soldiers),gear=s.production[county].equipment[t.gear],morale=Math.max(0,Math.floor((e.morale-MORALE_FLOOR)/MORALE_COST));
 const max=Math.min(Math.floor(pop/t.size),Math.floor(gear/t.size),morale);
 return {max,reason:max?'':pop<t.size?'Population cap reached':gear<t.size?'Not enough '+t.gear+' equipment sets':'Morale too low',cap,soldiers,gear,workers:workforce(e,soldiers).total};
}
export function access(s,owner,county){
 const host=s.region.ownership.owners[county];
 if(host===owner||host===null)return true;
 return s.council.diplomacy.treaties.some(t=>t.pair===[host,owner].sort().join(':')&&['defense','alliance'].includes(t.type)&&t.start<=s.region.turn&&t.end>s.region.turn);
}
export function moveReason(s,a,to){if(!neighbors(a.county).includes(to))return 'Choose an adjacent county';return access(s,a.owner,to)?'':'Requires active mutual defense or alliance';}
const get=(s,id,owner)=>{const a=s.military.armies.find(x=>x.id===id);check(a&&a.owner===owner,'Army not controlled');return a};
const unlocked=a=>check(a.destination===null,'Cancel the march before reorganizing');
const selected=(a,ids)=>{check(Array.isArray(ids)&&ids.length>0&&ids.length<=a.companies.length&&new Set(ids).size===ids.length,'Select whole companies');const cs=a.companies.filter(c=>ids.includes(c.id));check(cs.length===ids.length,'Company not in army');return cs};
const makeId=s=>{check(s.military.nextId<MAX,'Military ID limit reached');return s.military.nextId++};
const erase=(s,a)=>{s.military.armies=s.military.armies.filter(x=>x.id!==a.id)};
// Mutates only a private transaction candidate; identical guards for player and AI.
export function order(s,a,owner='player'){
 const m=s.military;
 if(a.type==='recruit'){
  const q=recruitLimit(s,a.county,a.kind,owner);check(int(a.count,1,q.max),q.reason||'Recruitment exceeds limit');const t=TYPES[a.kind],e=s.region.counties[a.county].economy;
  const target=a.army==null?null:get(s,a.army,owner);if(target){unlocked(target);check(target.county===a.county,'Army must be present');}
  const army=target??{id:makeId(s),owner,county:a.county,destination:null,companies:[]};if(!target)m.armies.push(army);
  e.morale-=a.count*MORALE_COST;s.production[a.county].equipment[t.gear]-=a.count*t.size;
  for(let i=0;i<a.count;i++)army.companies.push({id:makeId(s),home:a.county,type:a.kind});
  return 'Recruited '+a.count+' '+a.kind+' '+(a.count===1?'company':'companies')+' ('+(a.count*t.size)+' soldiers).';
 }
 const army=get(s,a.army,owner);
 if(a.type==='march'){const why=moveReason(s,army,a.target);check(!why,why);army.destination=a.target;return 'March ordered to '+a.target+'.';}
 if(a.type==='cancel-march'){check(army.destination!==null,'No march ordered');army.destination=null;return 'March canceled.';}
 unlocked(army);
 if(a.type==='merge'){const other=get(s,a.other,owner);unlocked(other);check(army!==other&&army.county===other.county,'Armies must share a county');army.companies.push(...other.companies);erase(s,other);return 'Armies combined.';}
 const cs=selected(army,a.companies);
 if(a.type==='split'){check(cs.length<army.companies.length,'Leave at least one company in the original army');m.armies.push({id:makeId(s),owner,county:army.county,destination:null,companies:cs});}
 else if(a.type==='demobilize'){
  check(cs.every(c=>c.home===army.county&&s.region.ownership.owners[c.home]===owner),'Companies must return to their home county');
  for(const c of cs){const t=TYPES[c.type],equipment=s.production[c.home].equipment;check(equipment[t.gear]+t.size<=MAX,'Equipment storage full');equipment[t.gear]+=t.size;}
 }else throw Error('Unknown military order');
 army.companies=army.companies.filter(c=>!cs.includes(c));if(!army.companies.length)erase(s,army);
 return a.type==='split'?'Companies separated into another army.':'Companies discharged; equipment and civilian labor returned.';
}
export function aiOrders(s){
 const events=[];
 for(const owner of RIVALS){
  for(const a of [...s.military.armies.filter(x=>x.owner===owner)]){
   const e=s.region.counties[a.county].economy,home=a.companies.every(c=>c.home===a.county);
   if(home&&a.destination===null&&(e.resources.grain<e.population||e.morale<60)){events.push(owner+': '+order(s,{type:'demobilize',army:a.id,companies:a.companies.map(c=>c.id)},owner));continue;}
   if(!home&&(e.resources.grain<e.population*2||!access(s,owner,a.county))){
    const to=neighbors(a.county).find(c=>s.region.ownership.owners[c]===owner);if(to&&!moveReason(s,a,to))events.push(owner+': '+order(s,{type:'march',army:a.id,target:to},owner));
   }
  }
  for(const county of COUNTIES.filter(c=>s.region.ownership.owners[c]===owner)){
   const e=s.region.counties[county].economy;
   if(e.morale<75||e.resources.grain<e.population*4||homeSoldiers(s.military,county)>=Math.floor(e.population*Math.min(RECRUIT_CAP,.18+(rivalPriority(owner,'military')-3)*.01)))continue;
   const kind=(owner==='builder'?['infantry','pikes','archers','knights']:['archers','infantry','pikes','knights']).find(k=>recruitLimit(s,county,k,owner).max>0);
   if(kind){const target=s.military.armies.find(a=>a.owner===owner&&a.county===county&&a.destination===null);events.push(owner+': '+order(s,{type:'recruit',county,kind,count:1,army:target?.id??null},owner));}
  }
  // First twelve completed months are reserved for player preparation.
  if(s.region.turn<12)continue;
  // Keep an expansion force at home unless a connected county has genuine goodwill
  // and a viable protection mission. Recall unsupported visitors for consolidation.
  for(const a of s.military.armies.filter(x=>x.owner===owner&&x.destination===null)){
   if(s.region.ownership.owners[a.county]!==owner){
    const active=s.territory?.history.some(h=>h.type==='protection'&&h.house===owner&&h.county===a.county&&s.region.turn-h.turn<12);
    const goodwill=s.council.influence[a.county][owner].score;
    if(active||goodwill>=2&&neighbors(a.county).some(c=>s.region.ownership.owners[c]===owner)&&armySize(a)>=8)continue;
    const home=neighbors(a.county).find(c=>s.region.ownership.owners[c]===owner);
    if(home&&!moveReason(s,a,home))events.push(owner+': '+order(s,{type:'march',army:a.id,target:home},owner));
    continue;
   }
   if(s.region.turn%(9-rivalPriority(owner,'expansion'))!==0||armySize(a)<8)continue;
   const target=neighbors(a.county).filter(c=>s.region.ownership.owners[c]===null&&s.council.influence[c][owner].score>=2&&s.region.counties[c].economy.resources.grain>=s.region.counties[c].economy.population*4+armySize(a)&&localSoldiers(s.military,c)===0).sort((x,y)=>s.council.influence[y][owner].score-s.council.influence[x][owner].score)[0];
   if(target&&!moveReason(s,a,target))events.push(owner+': '+order(s,{type:'march',army:a.id,target},owner));
  }
 }
 return events;
}
export function resolveMarches(s){
 const events=[];
 for(const a of s.military.armies){if(a.destination!==null){const why=moveReason(s,a,a.destination);if(why)events.push('Army '+a.id+' stayed in '+a.county+': '+why+'.');else{a.county=a.destination;events.push('Army '+a.id+' arrived in '+a.county+'.');}a.destination=null;}
 // Access can expire while stationed abroad. Do not secretly seize territory, teleport or lose companies.
 if(!access(s,a.owner,a.county)){const exit=neighbors(a.county).filter(c=>access(s,a.owner,c)).sort((x,y)=>Number(s.region.ownership.owners[y]===a.owner)-Number(s.region.ownership.owners[x]===a.owner))[0];if(exit){a.county=exit;events.push('Army '+a.id+' withdrew to '+exit+' after access ended.');}else events.push('Army '+a.id+' has no legal withdrawal route from '+a.county+'.');}}
 return events;
}
