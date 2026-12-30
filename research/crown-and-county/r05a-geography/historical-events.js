import {COUNTIES} from './regional-ownership.js';
import {capacity} from './economy.js';
import {calendar} from './definitions.js';
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
export const freshEvents=()=>({offer:null,history:[]});
const kinds=['rats','winter','merchant'];
export function validateEvents(e,region){
 check(e&&Object.keys(e).length===2&&Array.isArray(e.history)&&e.history.length<=40,'Invalid historical events');
 const valid=x=>x&&kinds.includes(x.kind)&&COUNTIES.includes(x.county)&&Number.isSafeInteger(x.turn)&&x.turn>=0&&x.turn<=region.turn;
 check(e.history.every(x=>valid(x)&&Number.isSafeInteger(x.amount)&&x.amount>=0&&['occurred','accepted','declined','expired'].includes(x.status)),'Invalid event history');
 check(e.offer===null||(valid(e.offer)&&e.offer.kind==='merchant'&&Object.keys(e.offer).length===3),'Invalid merchant offer');return e;
}
const record=(e,x)=>{e.history.push(x);e.history=e.history.slice(-40)};
export function eventForTurn(region,events){
 const held=COUNTIES.filter(id=>region.ownership.owners[id]==='player');
 if(!held.length||region.turn===0||region.turn%3!==0)return null;
 const seed=region.counties[held[0]].economy.seed>>>0;
 const roll=(seed^Math.imul(region.turn,2654435761))>>>0;
 const county=held[roll%held.length],month=calendar(region.turn).month;
 const kind=month>=9?'winter':roll%2===0?'rats':'merchant';
 if(kind==='merchant'&&events.offer)return null;
 return {kind,county,turn:region.turn};
}
export function applyEventBeforeTurn(s,event){
 if(!event)return;
 const e=s.events,r=s.region.counties[event.county].economy.resources;
 if(event.kind==='rats'){const amount=Math.min(r.grain,Math.floor(r.grain/10),40);r.grain-=amount;record(e,{...event,amount,status:'occurred'});}
 if(event.kind==='merchant')e.offer=event;
}
export function recordWinter(events,event,amount){if(event?.kind==='winter')record(events,{...event,amount,status:'occurred'});}
export function merchantReason(s){
 const o=s.events.offer;if(!o)return 'No merchant offer';
 if(s.region.ownership.owners[o.county]!=='player')return 'County no longer held';
 const e=s.region.counties[o.county].economy;
 if(e.resources.gold<30)return 'Not enough gold';
 if(e.resources.grain+20>capacity(e).grain)return 'Storage full';
 return '';
}
export function resolveMerchant(s,accept){
 const o=s.events.offer;check(o,'No merchant offer');
 if(accept){const reason=merchantReason(s);check(!reason,reason);const r=s.region.counties[o.county].economy.resources;r.gold-=30;r.grain+=20;}
 record(s.events,{...o,amount:accept?20:0,status:accept?'accepted':'declined'});s.events.offer=null;
}
export function expireMerchant(s){const o=s.events.offer;if(o&&s.region.ownership.owners[o.county]!=='player'){record(s.events,{...o,amount:0,status:'expired'});s.events.offer=null;}}
