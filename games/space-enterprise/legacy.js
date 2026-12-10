export const tracks=Object.freeze({production:20,construction:5,upgrade:5,research:5,commercial:20,exploration:20,offline:6});
export const emptyLegacy=()=>({points:0,runs:0,levels:{},discoveries:[]});
export const legacyLevel=(s,id)=>s.enterpriseLegacy?.levels?.[id]||0;
export const legacyPrice=(s,id)=>3+2*legacyLevel(s,id);
export const eligible=s=>!!s.levels.precision;
export const legacyReward=(s,worlds)=>eligible(s)?2*worlds.filter(w=>s.levels[w.first]).length+Object.values(s.levels).filter(n=>n>=25).length+2*Object.values(s.projects||{}).filter(n=>n===5).length:0;
export function buyLegacy(s,id){const l=s.enterpriseLegacy||emptyLegacy(),n=legacyLevel(s,id),p=legacyPrice(s,id);if(!Object.hasOwn(tracks,id)||n>=tracks[id]||l.points<p)return s;return {...s,enterpriseLegacy:{...l,points:l.points-p,levels:{...l.levels,[id]:n+1}}}}
export const legacyDiscount=(s,id,p)=>p*BigInt(100-5*legacyLevel(s,id))/100n;
export const legacyProduction=s=>BigInt(1+legacyLevel(s,'production'));
export const legacyRewardFactor=(s,id,p)=>p*BigInt(100+10*legacyLevel(s,id))/100n;
export const legacyOffline=s=>43200+7200*legacyLevel(s,'offline');
export function reorganize(s,worlds,initial,now){if(!eligible(s))return s;const l=s.enterpriseLegacy||emptyLegacy();return {...initial(now),enterpriseLegacy:{...l,points:l.points+legacyReward(s,worlds),runs:l.runs+1,discoveries:[...new Set([...l.discoveries,...(s.exploration?.discoveries||[])])]}}}
export function validateLegacy(l){if(!l||!Number.isSafeInteger(l.points)||l.points<0||!Number.isSafeInteger(l.runs)||l.runs<0||!l.levels||typeof l.levels!=='object'||Array.isArray(l.levels)||Object.entries(l.levels).some(([id,n])=>!Object.hasOwn(tracks,id)||!Number.isInteger(n)||n<0||n>tracks[id])||!Array.isArray(l.discoveries)||l.discoveries.some(id=>typeof id!=='string')||new Set(l.discoveries).size!==l.discoveries.length)throw Error('Invalid enterprise legacy');return {points:l.points,runs:l.runs,levels:{...l.levels},discoveries:[...l.discoveries]}}
