import {fresh as coreFresh,migrate as coreMigrate,validate as coreValidate,apply as coreApply,quoteIron} from './regional-core.js';
import {freshEncounters,validateEncounters,beginAssault,tacticalOrder,rivalAssault} from './regional-encounters.js';
const check=(x,m)=>{if(!x)throw Error(m)};
const core=s=>({schemaVersion:6,region:s.region,council:s.council,production:s.production,military:s.military,territory:s.territory});
export {quoteIron};
export function validate(s){check(s?.schemaVersion===7&&Object.keys(s).length===7,'Invalid integrated campaign');coreValidate(core(s));validateEncounters(s);return s;}
export function migrate(s){if(s?.schemaVersion===7)return validate(s);return validate({...coreMigrate(s),schemaVersion:7,encounters:freshEncounters()});}
export function fresh(seed,id){return migrate(coreFresh(seed,id));}
const battleActions=new Set(['assault','tactical-order','rival-order']);
const fp=a=>JSON.stringify([a.type,a.revision,a.army??null,a.target??null,a.order??null,a.unit??null,a.pos??null]);
export function apply(s,a,{rivals=true,encounters=true}={}){
 validate(s);const r=s.region;check(a&&typeof a.id==='string'&&a.id.length>0&&a.id.length<=128&&Number.isSafeInteger(a.revision),'Invalid action');
 if(a.id===r.lastAction){if(battleActions.has(a.type))check(fp(a)===r.lastFingerprint,'Conflicting action');else coreApply(core(s),a,{rivals});return s;}
 check(a.revision===r.revision,'Stale action');
 if(s.encounters.pending)check(['tactical-order','rival-order'].includes(a.type),'Resolve the encounter before other actions');
 if(battleActions.has(a.type)){
  const n=structuredClone(s);if(a.type==='assault')beginAssault(n,'player',a.army,a.target);else tacticalOrder(n,a);n.region.revision++;n.region.lastAction=a.id;n.region.lastFingerprint=fp(a);return validate(n);
 }
 const result=coreApply(core(s),a,{rivals});const n={...result,schemaVersion:7,encounters:structuredClone(s.encounters)};
 if(a.type==='end'&&rivals&&encounters)rivalAssault(n);return validate(n);
}
