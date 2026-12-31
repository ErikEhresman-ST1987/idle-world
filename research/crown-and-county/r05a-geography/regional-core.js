import {fresh as baseFresh,validate as baseValidate,migrate as baseMigrate,apply as baseApply,quoteIron} from './production-campaign.js';
import {freshMilitary,validateMilitary,homeSoldiers,localSoldiers,order,aiOrders,resolveMarches,access} from './regional-army.js';
import {COUNTIES} from './regional-ownership.js';
import {freshTerritory,validateTerritory,claim,moveCapital,rivalClaims,acceptProtection,rivalProtection} from './regional-territory.js';
import {workforce} from './economy.js';
const check=(x,m)=>{if(!x)throw Error(m)};
const base=s=>({schemaVersion:4,region:s.region,council:s.council,production:s.production});
export {quoteIron};
export function validate(s){check(s?.schemaVersion===6&&Object.keys(s).length===6,'Invalid military campaign');baseValidate(base(s));validateMilitary(s.military,s.region);validateTerritory(s.territory,s.region);return s}
export function migrate(s){if(s?.schemaVersion===6)return validate(s);if(s?.schemaVersion===5){check(Object.keys(s).length===5,'Invalid legacy military campaign');baseValidate(base(s));validateMilitary(s.military,s.region);return validate({...s,schemaVersion:6,territory:freshTerritory()});}return validate({...baseMigrate(s),schemaVersion:6,military:freshMilitary(),territory:freshTerritory()});}
export function fresh(seed,id){return migrate(baseFresh(seed,id));}
const militaryActions=new Set(['recruit','march','cancel-march','split','merge','demobilize']);
const fp=a=>JSON.stringify([a.type,a.revision,a.county??null,a.kind??null,a.count??null,a.army??null,a.target??null,a.other??null,a.companies??null]);
export function apply(s,a,{rivals=true,event=null,onWinterLoss=null}={}){
 validate(s);const r=s.region;check(a&&typeof a.id==='string'&&a.id.length>0&&a.id.length<=128&&Number.isSafeInteger(a.revision),'Invalid action');
 if(militaryActions.has(a.type)||['allegiance','relocate-capital','accept-protection'].includes(a.type)){
  if(a.id===r.lastAction){check(fp(a)===r.lastFingerprint,'Conflicting action');return s;}check(a.revision===r.revision,'Stale action');
  const n=structuredClone(s);if(a.type==='allegiance')claim(n,'player',a.county);else if(a.type==='accept-protection')acceptProtection(n,'player',a.county);else if(a.type==='relocate-capital')moveCapital(n,'player',a.county);else order(n,a);n.region.revision++;n.region.lastAction=a.id;n.region.lastFingerprint=fp(a);return validate(n);
 }
 if(a.id===r.lastAction){baseApply(base(s),a);return s;}check(a.revision===r.revision,'Stale action');
 if(a.type!=='end'){const n=baseApply(base(s),a);return validate({...n,schemaVersion:6,military:s.military,territory:s.territory});}
 const n=structuredClone(s),events=rivals?aiOrders(n):[];events.push(...resolveMarches(n));
 const reports={};
 const context=id=>{const home=homeSoldiers(n.military,id),local=localSoldiers(n.military,id),workers=workforce(n.region.counties[id].economy,home).total;return {home,local,hardWinter:event?.kind==='winter'&&event.county===id,winterLoss:onWinterLoss,report:q=>{reports[id]={home,...q,workers};}}};
 const next=baseApply(base(n),a,context);
 n.military.report={turn:r.turn,counties:reports,events:events.slice(0,360)};
 // Unfed troops remain identifiable; no automatic casualties/desertion in this increment.
 for(const id of COUNTIES)if(reports[id].short)n.military.report.events.push(id+': '+reports[id].short+' soldiers lacked grain.');
 for(const army of n.military.armies)if(!access({...next,military:n.military},army.owner,army.county))n.military.report.events.push('Army '+army.id+' must withdraw from '+army.county+'; access ended.');
 n.military.report.events=n.military.report.events.slice(0,360);
 const result={...next,schemaVersion:6,military:n.military,territory:n.territory};if(rivals&&r.turn>=12){rivalProtection(result);rivalClaims(result);}return validate(result);
}
