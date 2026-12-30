import {HOUSES,validateOwnership} from './regional-ownership.js';
// Shared territorial objective; no UI, storage or random decisions.
export const VICTORY_COUNT=16;
export function campaignProgress(ownership){
 validateOwnership(ownership);
 const counts=Object.fromEntries(HOUSES.map(h=>[h,0]));
 for(const h of Object.values(ownership.owners))if(h!==null)counts[h]++;
 return counts;
}
export function campaignOutcome(region){
 const counts=campaignProgress(region.ownership);
 const winner=HOUSES.find(h=>counts[h]>=VICTORY_COUNT);
 if(winner)return {winner,reason:'territorial-victory',turn:region.turn};
 if(counts.player===0)return {winner:null,reason:'player-eliminated',turn:region.turn};
 return null;
}
