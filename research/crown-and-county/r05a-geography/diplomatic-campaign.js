import {RIVALS} from './regional-ownership.js';
// Staged campaign integration. Storage/UI switch together in the next release.
import {freshRegion,validateRegion,applyRegion} from './regional-campaign.js';
import {freshCouncil,validateCouncil,councilTurn,answerOffer,endPlayerTreaty,recordCorrespondence,pendingOffers,setPendingOffers} from './regional-council.js';
import {recognizeTradeReceipts,provideAid,supportDevelopment} from './regional-influence.js';
import {evaluate,sign,snapshot} from './regional-diplomacy.js';
const check=(x,m)=>{if(!x)throw Error(m)};
const clone=x=>JSON.parse(JSON.stringify(x));
export function validateDiplomaticCampaign(s){check(s&&Object.keys(s).length===3&&s.schemaVersion===3,'Invalid diplomatic campaign');validateRegion(s.region);validateCouncil(s.council);check(s.region.turn===s.council.lastTurn,'Unsynchronized council');return s;}
export function migrateCampaign(s){if(s?.schemaVersion===3)return validateDiplomaticCampaign(s);validateRegion(s);return validateDiplomaticCampaign({schemaVersion:3,region:clone(s),council:freshCouncil(s.turn)});}
export function freshDiplomaticCampaign(seed,id){return migrateCampaign(freshRegion(seed,id));}
export function applyDiplomaticCampaign(s,a,productionHook=null){
 validateDiplomaticCampaign(s);const r=s.region;check(a&&typeof a.id==='string'&&a.id.length>0&&a.id.length<=128&&Number.isSafeInteger(a.revision),'Invalid action');
 const diplomatic=['offer-answer','treaty-end','treaty-propose','county-aid','county-development'].includes(a.type);
 if(!diplomatic){const receipts=[],next=applyRegion(r,a,receipts,productionHook);if(next===r)return s;if(a.type==='end'){const z=councilTurn(next,s.council,receipts);return validateDiplomaticCampaign({schemaVersion:3,region:z.region,council:z.council});}const council=clone(s.council);council.influence=recognizeTradeReceipts(next,council.influence,receipts);return validateDiplomaticCampaign({schemaVersion:3,region:next,council});}
 const fp=JSON.stringify([a.type,a.revision,a.other??null,a.treaty??null,a.mode??null,a.accept??null,a.from??null,a.to??null,a.amount??null,a.gift?['wood','stone','gold'].map(k=>a.gift[k]):null]);
 if(a.id===r.lastAction){check(fp===r.lastFingerprint,'Conflicting action');return s;}check(a.revision===r.revision,'Stale action');
 let region=clone(r),council=clone(s.council);
 if(a.type==='offer-answer')council=answerOffer(region,council,a.accept,a.other);
 else if(a.type==='treaty-end')council=endPlayerTreaty(region,council,a.other,a.treaty,a.mode);
 else if(a.type==='treaty-propose'){check(RIVALS.includes(a.other),'Invalid counterpart');const w=snapshot(region);const q=evaluate(council.diplomacy,w,a.other,'player',a.treaty,region.turn);if(!q.accept){check(q.reason==='Insufficient interest','Proposal unavailable: '+q.reason);recordCorrespondence(council,a.other,a.treaty,'outgoing-declined',region.turn);}else{council.diplomacy=sign(council.diplomacy,w,'player',a.other,a.treaty,region.turn,{player:true,[a.other]:true});recordCorrespondence(council,a.other,a.treaty,'outgoing-accepted',region.turn);setPendingOffers(council,pendingOffers(council).filter(o=>o.from!==a.other||o.type!==a.treaty));}}
 else {const z=a.type==='county-aid'?provideAid(region,council.influence,'player',a.from,a.to,a.amount):supportDevelopment(region,council.influence,'player',a.from,a.to,a.gift);region=z.region;council.influence=z.influence;}
 region.revision++;region.lastAction=a.id;region.lastFingerprint=fp;return validateDiplomaticCampaign({schemaVersion:3,region,council});
}
