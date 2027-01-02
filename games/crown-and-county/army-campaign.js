import {dispatch,advanceShipments,validateShipments,rivalShipments} from './regional-shipments.js';
import {provideCountyGift} from './regional-influence.js';
import {freshEvents,validateEvents,eventForTurn,applyEventBeforeTurn,recordWinter,resolveMerchant,expireMerchant} from './historical-events.js';
import {campaignOutcome} from './campaign-objective.js';
import {HOUSES} from './regional-ownership.js';
import {activeHomes} from './geography.js';
import {freshCouncil,applyGesture} from './regional-council.js';
import {fresh as coreFresh,migrate as coreMigrate,validate as coreValidate,apply as coreApply,quoteIron} from './regional-core.js';
import {freshEncounters,validateEncounters,beginAssault,demandSurrender,tacticalOrder,rivalAssault} from './regional-encounters.js';
const check=(x,m)=>{if(!x)throw Error(m)};
const core=s=>({schemaVersion:6,region:s.region,council:s.council,production:s.production,military:s.military,territory:s.territory});
export {quoteIron};
export function validate(s){check(s?.schemaVersion===7&&Object.keys(s).length===7+Number(Object.hasOwn(s,'conclusion'))+Number(Object.hasOwn(s,'monarch'))+Number(Object.hasOwn(s,'events'))+Number(Object.hasOwn(s,'shipments')),'Invalid integrated campaign');coreValidate(core(s));validateEncounters(s);if(Object.hasOwn(s,'conclusion')){const expected=s.encounters.pending?null:campaignOutcome(s.region);check(JSON.stringify(s.conclusion)===JSON.stringify(expected),'Invalid campaign conclusion');}if(Object.hasOwn(s,'monarch'))check([null,'king','queen'].includes(s.monarch),'Invalid monarch identity');if(Object.hasOwn(s,'events'))validateEvents(s.events,s.region);if(Object.hasOwn(s,'shipments'))validateShipments(s.shipments,s.region);return s;}
function expandLegacy(s){
 const region=s?.schemaVersion===2?s:s?.region, capitals=region?.ownership?.capitals;
 const old=['player','builder','merchant'];
 if(!capitals||Object.keys(capitals).length!==3||!old.every(h=>Object.hasOwn(capitals,h)))return s;
 const n=structuredClone(s),r=n.schemaVersion===2?n:n.region;
 const added=HOUSES.filter(h=>!old.includes(h));
 for(const h of added){const home=activeHomes[h];r.ownership.capitals[h]=null;if(r.ownership.owners[home]===null){r.ownership.owners[home]=h;r.ownership.capitals[h]=home;}}
 if(n.council){const c=n.council,f=freshCouncil(r.turn);
 for(const [k,v] of Object.entries(f.diplomacy.relations))if(!Object.hasOwn(c.diplomacy.relations,k))c.diplomacy.relations[k]=v;
 for(const h of added){c.diplomacy.reliability[h]=f.diplomacy.reliability[h];c.objectives[h]=null;for(const id of Object.keys(f.influence))c.influence[id][h]=f.influence[id][h];}
 }
 for(const h of added){if(n.territory)n.territory.lastClaim[h]=null;if(n.encounters)n.encounters.lastAssault[h]=null;}
 return n;
}
function conclude(s){s.conclusion=s.encounters.pending?null:campaignOutcome(s.region);return validate(s);}
export function migrate(s){s=expandLegacy(s);if(s?.schemaVersion===7){validate(s);return Object.hasOwn(s,'conclusion')&&Object.hasOwn(s,'monarch')&&Object.hasOwn(s,'events')&&Object.hasOwn(s,'shipments')?s:conclude({...s,shipments:s.shipments??[],monarch:s.monarch??null,events:s.events??freshEvents()});}return conclude({...coreMigrate(s),schemaVersion:7,encounters:freshEncounters(),shipments:[],monarch:null,events:freshEvents()});}
export function fresh(seed,id,monarch=null){return validate({...migrate(coreFresh(seed,id)),monarch});}
const shipmentFP=a=>JSON.stringify([a.type,a.revision,a.from,a.to,a.resource,a.amount]);
const battleActions=new Set(['assault','demand-surrender','tactical-order','rival-order']);
const fp=a=>JSON.stringify([a.type,a.revision,a.army??null,a.target??null,a.order??null,a.unit??null,a.pos??null]);
export function apply(s,a,{rivals=true,encounters=true}={}){
 validate(s);const r=s.region;check(a&&typeof a.id==='string'&&a.id.length>0&&a.id.length<=128&&Number.isSafeInteger(a.revision),'Invalid action');
 if(a.id===r.lastAction){if(a.type==='dispatch-supply')check(shipmentFP(a)===r.lastFingerprint,'Conflicting action');else if(a.type==='county-gift')check(JSON.stringify([a.type,a.revision,a.from,a.to,a.cost])===r.lastFingerprint,'Conflicting action');else if(a.type==='diplomatic-gesture')check(JSON.stringify([a.type,a.revision,a.other,a.kind])===r.lastFingerprint,'Conflicting action');else if(a.type==='merchant-response')check(JSON.stringify([a.type,a.revision,a.accept])===r.lastFingerprint,'Conflicting action');else if(a.type==='choose-monarch')check(JSON.stringify([a.type,a.revision,a.monarch])===r.lastFingerprint,'Conflicting action');else if(battleActions.has(a.type))check(fp(a)===r.lastFingerprint,'Conflicting action');else coreApply(core(s),a,{rivals});return s;}
 check(a.revision===r.revision,'Stale action');
 if(a.type==='choose-monarch'){check([null,undefined].includes(s.monarch)&&['king','queen'].includes(a.monarch),'Choose a valid unselected monarch');const n=structuredClone(s);n.monarch=a.monarch;n.region.revision++;n.region.lastAction=a.id;n.region.lastFingerprint=JSON.stringify([a.type,a.revision,a.monarch]);return conclude(n);}
 check(!s.conclusion,'Campaign concluded');
 if(s.encounters.pending)check(['tactical-order','rival-order'].includes(a.type),'Resolve the encounter before other actions');
 if(a.type==='dispatch-supply'){const n=structuredClone(s);dispatch(n,'player',a);n.region.revision++;n.region.lastAction=a.id;n.region.lastFingerprint=shipmentFP(a);return conclude(n);}
 if(a.type==='county-gift'){const n=structuredClone(s),z=provideCountyGift(n.region,n.council.influence,'player',a.from,a.to,a.cost);n.region=z.region;n.council.influence=z.influence;n.region.revision++;n.region.lastAction=a.id;n.region.lastFingerprint=JSON.stringify([a.type,a.revision,a.from,a.to,a.cost]);return conclude(n);}
 if(a.type==='diplomatic-gesture'){const n=structuredClone(s),z=applyGesture(n.region,n.council,a.other,a.kind);n.region=z.region;n.council=z.council;n.region.revision++;n.region.lastAction=a.id;n.region.lastFingerprint=JSON.stringify([a.type,a.revision,a.other,a.kind]);return conclude(n);}
 if(a.type==='merchant-response'){check(typeof a.accept==='boolean','Invalid merchant response');const n=structuredClone(s);resolveMerchant(n,a.accept);n.region.revision++;n.region.lastAction=a.id;n.region.lastFingerprint=JSON.stringify([a.type,a.revision,a.accept]);return conclude(n);}
 if(battleActions.has(a.type)){
  const n=structuredClone(s);if(a.type==='assault')beginAssault(n,'player',a.army,a.target);else if(a.type==='demand-surrender')demandSurrender(n,'player',a.army,a.target);else tacticalOrder(n,a);n.region.revision++;n.region.lastAction=a.id;n.region.lastFingerprint=fp(a);if(n.events)expireMerchant(n);return conclude(n);
 }
 const working=structuredClone(s);working.events??=freshEvents();const event=a.type==='end'?eventForTurn(working.region,working.events):null;applyEventBeforeTurn(working,event);let winterLoss=0;const result=coreApply(core(working),a,{rivals,event,onWinterLoss:n=>{winterLoss=n;}});const n={...result,schemaVersion:7,encounters:working.encounters,monarch:s.monarch??null,events:working.events,shipments:working.shipments??[]};
 if(event?.kind==='winter')recordWinter(n.events,event,winterLoss);
 if(event?.kind==='rats'){const q=n.region.counties[event.county].economy.lastReport,loss=n.events.history.at(-1).amount;q.delta.grain-=loss;q.lines=['Rats consumed '+loss+' grain.',...q.lines].slice(0,10);}
 expireMerchant(n);
 if(a.type==='end'&&r.turn>=12&&rivals&&encounters&&!campaignOutcome(n.region))rivalAssault(n);if(a.type==='end'){advanceShipments(n);if(rivals&&!campaignOutcome(n.region))rivalShipments(n);}expireMerchant(n);return conclude(n);
}
