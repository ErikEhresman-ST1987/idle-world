import {campaignOutcome} from './campaign-objective.js';
import {HOUSES} from './regional-ownership.js';
import {activeHomes} from './geography.js';
import {freshCouncil} from './regional-council.js';
import {fresh as coreFresh,migrate as coreMigrate,validate as coreValidate,apply as coreApply,quoteIron} from './regional-core.js';
import {freshEncounters,validateEncounters,beginAssault,tacticalOrder,rivalAssault} from './regional-encounters.js';
const check=(x,m)=>{if(!x)throw Error(m)};
const core=s=>({schemaVersion:6,region:s.region,council:s.council,production:s.production,military:s.military,territory:s.territory});
export {quoteIron};
export function validate(s){check(s?.schemaVersion===7&&[7,8].includes(Object.keys(s).length),'Invalid integrated campaign');coreValidate(core(s));validateEncounters(s);if(Object.hasOwn(s,'conclusion')){const expected=s.encounters.pending?null:campaignOutcome(s.region);check(JSON.stringify(s.conclusion)===JSON.stringify(expected),'Invalid campaign conclusion');}else check(Object.keys(s).length===7,'Invalid campaign fields');return s;}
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
export function migrate(s){s=expandLegacy(s);if(s?.schemaVersion===7){validate(s);return Object.hasOwn(s,'conclusion')?s:conclude({...s});}return conclude({...coreMigrate(s),schemaVersion:7,encounters:freshEncounters()});}
export function fresh(seed,id){return migrate(coreFresh(seed,id));}
const battleActions=new Set(['assault','tactical-order','rival-order']);
const fp=a=>JSON.stringify([a.type,a.revision,a.army??null,a.target??null,a.order??null,a.unit??null,a.pos??null]);
export function apply(s,a,{rivals=true,encounters=true}={}){
 validate(s);const r=s.region;check(a&&typeof a.id==='string'&&a.id.length>0&&a.id.length<=128&&Number.isSafeInteger(a.revision),'Invalid action');
 if(a.id===r.lastAction){if(battleActions.has(a.type))check(fp(a)===r.lastFingerprint,'Conflicting action');else coreApply(core(s),a,{rivals});return s;}
 check(a.revision===r.revision,'Stale action');
 check(!s.conclusion,'Campaign concluded');
 if(s.encounters.pending)check(['tactical-order','rival-order'].includes(a.type),'Resolve the encounter before other actions');
 if(battleActions.has(a.type)){
  const n=structuredClone(s);if(a.type==='assault')beginAssault(n,'player',a.army,a.target);else tacticalOrder(n,a);n.region.revision++;n.region.lastAction=a.id;n.region.lastFingerprint=fp(a);return conclude(n);
 }
 const result=coreApply(core(s),a,{rivals});const n={...result,schemaVersion:7,encounters:structuredClone(s.encounters)};
 if(a.type==='end'&&rivals&&encounters&&!campaignOutcome(n.region))rivalAssault(n);return conclude(n);
}
