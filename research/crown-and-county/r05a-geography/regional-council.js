import {rivalPriority} from './rival-personalities.js';
import {COUNTIES,HOUSES,RIVALS} from './regional-ownership.js';
import {validateRegion} from './regional-campaign.js';
import {freshDiplomacy,validateDiplomacy,expire,snapshot,proposals,sign,deliverPlayerOffer,evaluate,TERMS,terminate,recordDecline,reconsiderCommitment,completeTerms} from './regional-diplomacy.js';
import {freshInfluence,validateInfluence,ageInfluence,recognizeTradeReceipts} from './regional-influence.js';
import {strategicConduct} from './regional-objectives.js';
const clone=s=>JSON.parse(JSON.stringify(s));
const check=(x,m)=>{if(!x)throw Error(m)};
const exact=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
export function recordCorrespondence(s,house,type,kind,turn){
 const entry={house,type,kind,turn};
 s.correspondence=[...(s.correspondence??[]),entry];
 return s;
}
// Legacy saves retain their single offer until the first council mutation.
export function pendingOffers(s){return s.offers??(s.offer?[s.offer]:[]);}
export function setPendingOffers(s,offers){s.correspondence??=[];s.offers=offers;s.offer=offers[0]??null;return s;}
export function freshCouncil(turn){check(Number.isSafeInteger(turn)&&turn>=0,'Invalid turn');return {diplomacy:freshDiplomacy(),influence:freshInfluence(),objectives:Object.fromEntries(RIVALS.map(h=>[h,null])),lastTurn:turn,offer:null,offers:[],correspondence:[]};}
export function validateCouncil(s){
 check((exact(s,['diplomacy','influence','objectives','lastTurn','offer'])||exact(s,['diplomacy','influence','objectives','lastTurn','offer','correspondence'])||exact(s,['diplomacy','influence','objectives','lastTurn','offer','offers','correspondence']))&&Number.isSafeInteger(s.lastTurn)&&s.lastTurn>=0&&exact(s.objectives,RIVALS),'Invalid council');
 if(Object.hasOwn(s,'correspondence'))check(Array.isArray(s.correspondence)&&s.correspondence.every(e=>exact(e,['house','type','kind','turn'])&&RIVALS.includes(e.house)&&(Object.hasOwn(TERMS,e.type)||['letter','gift','goodwill-trade'].includes(e.type))&&['gesture','incoming','accepted','declined','outgoing-accepted','outgoing-declined','player-withdraw','player-breach','rival-withdraw','rival-breach','expired','unanswered','offer-withdrawn'].includes(e.kind)&&Number.isSafeInteger(e.turn)&&e.turn>=0&&e.turn<=s.lastTurn),'Invalid correspondence');
 validateDiplomacy(s.diplomacy);validateInfluence(s.influence);
 for(const o of Object.values(s.objectives))check(o===null||exact(o,['target','since'])&&COUNTIES.includes(o.target)&&Number.isSafeInteger(o.since)&&o.since>=0&&o.since<=s.lastTurn,'Invalid objective');
 for(const t of s.diplomacy.treaties)check(t.start<=s.lastTurn&&t.end>s.lastTurn,'Invalid treaty time');
 for(const t of [...Object.values(s.diplomacy.broken),...Object.values(s.diplomacy.history),...Object.values(s.diplomacy.declined),...Object.values(s.diplomacy.lastOffer)])check(t<=s.lastTurn,'Future offer history');
 for(const county of Object.values(s.influence))for(const v of Object.values(county))for(const k of ['lastAid','lastCommerce','lastDevelopment','lastDecay','lastGift'])check(v[k]==null||v[k]<=s.lastTurn,'Future influence history');
 const offers=pendingOffers(s);check(Array.isArray(offers)&&offers.every(o=>exact(o,['from','type','turn'])&&RIVALS.includes(o.from)&&Object.hasOwn(TERMS,o.type)&&Number.isSafeInteger(o.turn)&&o.turn>=0&&o.turn<=s.lastTurn&&s.diplomacy.lastOffer[[o.from,'player'].sort().join(':')]===o.turn)&&new Set(offers.map(o=>o.from)).size===offers.length,'Invalid pending offers');check(JSON.stringify(s.offer)===JSON.stringify(offers[0]??null),'Invalid legacy offer mirror');return s;
}
export function councilTurn(region,state,tradeReceipts=[]){
 validateRegion(region);validateCouncil(state);check(region.turn===state.lastTurn+1,'Council requires next turn');
 let r=clone(region),s=clone(state);s.lastTurn=r.turn;setPendingOffers(s,pendingOffers(s));for(const t of s.diplomacy.treaties.filter(t=>t.end<=r.turn&&t.pair.split(':').includes('player')))recordCorrespondence(s,t.pair.split(':').find(h=>h!=='player'),t.type,'expired',r.turn);s.diplomacy=completeTerms(s.diplomacy,r.turn);s.influence=ageInfluence(recognizeTradeReceipts(r,s.influence,tradeReceipts),r.turn);const reports=[];
 for(const h of [...RIVALS.slice(r.turn%RIVALS.length),...RIVALS.slice(0,r.turn%RIVALS.length)]){
 const a=strategicConduct(r,s.influence,h,s.objectives[h]);r=a.region;s.influence=a.influence;s.objectives[h]=a.objective;if(a.choice.kind!=='reserve')reports.push({house:h,kind:a.choice.kind,quote:a.choice.quote});
 }
 const world=snapshot(r);
 for(const h of RIVALS){const q=reconsiderCommitment(s.diplomacy,world,h,r.turn);if(q){s.diplomacy=terminate(s.diplomacy,h,q.other,q.type,r.turn,q.mode);reports.push({kind:'termination',...q});if(q.other==='player')recordCorrespondence(s,h,q.type,'rival-'+q.mode,r.turn);}}
 const p=proposals(s.diplomacy,world,r.turn).find(p=>p.to!=='player'&&p.recipient===true&&(!['defense','alliance'].includes(p.type)||!s.diplomacy.treaties.some(t=>['defense','alliance'].includes(t.type)&&t.pair!==[p.from,p.to].sort().join(':'))));
 if(p){s.diplomacy=sign(s.diplomacy,world,p.from,p.to,p.type,r.turn,{[p.from]:true,[p.to]:true});reports.push({kind:'treaty',from:p.from,to:p.to,type:p.type});}
 const retained=[];for(const o of pendingOffers(s)){const q=evaluate(s.diplomacy,world,o.from,'player',o.type,r.turn);const conflict=['defense','alliance'].includes(o.type)&&s.diplomacy.treaties.some(t=>['defense','alliance'].includes(t.type)&&t.pair!==[o.from,'player'].sort().join(':'));if(q.accept&&!conflict)retained.push(o);else recordCorrespondence(s,o.from,o.type,'offer-withdrawn',r.turn);}setPendingOffers(s,retained);
 const delivery=deliverPlayerOffer(s.diplomacy,world,r.turn,retained.map(o=>o.from));s.diplomacy=delivery.state;if(delivery.offer){const o={from:delivery.offer.from,type:delivery.offer.type,turn:r.turn};setPendingOffers(s,[...retained,o]);recordCorrespondence(s,o.from,o.type,'incoming',r.turn);}
 return {region:validateRegion(r),council:validateCouncil(s),reports};
}
export function answerOffer(region,state,accept,from=state.offer?.from){
 validateRegion(region);validateCouncil(state);check(region.turn===state.lastTurn&&pendingOffers(state).some(o=>o.from===from)&&typeof accept==='boolean','No current offer');
 const s=clone(state),o=pendingOffers(s).find(o=>o.from===from);setPendingOffers(s,pendingOffers(s).filter(p=>p.from!==from));
 if(!accept)s.diplomacy=recordDecline(s.diplomacy,o.from,o.type,region.turn);
 if(accept){const w=snapshot(region);check(evaluate(s.diplomacy,w,o.from,'player',o.type,region.turn).accept,'Offer no longer available');s.diplomacy=sign(s.diplomacy,w,o.from,'player',o.type,region.turn,{[o.from]:true,player:true});}
 recordCorrespondence(s,o.from,o.type,accept?'accepted':'declined',region.turn);
 return validateCouncil(s);
}

export function endPlayerTreaty(region,state,other,type,mode){validateRegion(region);validateCouncil(state);check(region.turn===state.lastTurn&&['withdraw','breach'].includes(mode),'Invalid player termination');const s=clone(state);s.diplomacy=terminate(s.diplomacy,'player',other,type,region.turn,mode);recordCorrespondence(s,other,type,'player-'+mode,region.turn);return validateCouncil(s);}

// Gestures reuse correspondence for persistent per-house cooldowns.
export function gestureQuote(region,council,house,kind){
 check(RIVALS.includes(house)&&['letter','gift','goodwill-trade'].includes(kind),'Invalid gesture');
 const from=region.ownership.capitals.player,to=region.ownership.capitals[house],cost=kind==='letter'?0:kind==='gift'?30:20;
 const gain=kind==='letter'?(rivalPriority(house,'diplomacy')>=4?2:1):kind==='gift'?(house==='southern'?5:house==='merchant'?3:4):rivalPriority(house,'commerce')>=4?4:2;
 const last=(council.correspondence??[]).filter(e=>e.house===house&&e.kind==='gesture').at(-1)?.turn??-6;
 const wait=Math.max(0,6-(region.turn-last));
 const reason=!from||!to?'Inactive house':wait?'Available in '+wait+' turns':region.counties[from].economy.resources.gold<cost?'Insufficient capital treasury':'';
 return {from,to,cost,gain,wait,reason};
}
export function applyGesture(region,council,house,kind){
 validateRegion(region);validateCouncil(council);const q=gestureQuote(region,council,house,kind);check(!q.reason,q.reason);
 const r=clone(region),c=clone(council),key=[house,'player'].sort().join(':');
 r.counties[q.from].economy.resources.gold-=q.cost;r.counties[q.to].economy.resources.gold+=q.cost;
 c.diplomacy.relations[key]=Math.min(100,c.diplomacy.relations[key]+q.gain);recordCorrespondence(c,house,kind,'gesture',r.turn);
 return {region:validateRegion(r),council:validateCouncil(c)};
}
