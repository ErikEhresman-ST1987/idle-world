import {counties} from './geography.js';
// Isolated independent county influence and real resource assistance.
import {HOUSES,COUNTIES,neighbors} from './regional-ownership.js';
import {validateRegion,isTradeReceipt} from './regional-campaign.js';
import {quote,transfer} from './regional-trade.js';
import {PROJECTS} from './definitions.js';
import {capacity,projectReason} from './economy.js';
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
const clone=s=>JSON.parse(JSON.stringify(s));
const exact=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
export function freshInfluence(){return Object.fromEntries(COUNTIES.map(c=>[c,Object.fromEntries(HOUSES.map(h=>[h,{score:0,lastAid:null,lastCommerce:null,lastDecay:null,lastDevelopment:null}]))]))}
export function validateInfluence(s){check(exact(s,COUNTIES),'Invalid counties');for(const c of COUNTIES){check(exact(s[c],HOUSES),'Invalid houses');for(const h of HOUSES){const v=s[c][h];check((exact(v,['score','lastAid','lastCommerce','lastDecay','lastDevelopment'])||exact(v,['score','lastAid','lastCommerce','lastDecay','lastDevelopment','lastGift'])&&(v.lastGift===null||Number.isSafeInteger(v.lastGift)&&v.lastGift>=0))&&Number.isSafeInteger(v.score)&&v.score>=0&&v.score<=100&&['lastAid','lastCommerce','lastDecay','lastDevelopment'].every(k=>v[k]===null||Number.isSafeInteger(v[k])&&v[k]>=0),'Invalid influence');}}return s}
export function aidQuote(region,influence,house,from,to){validateRegion(region);validateInfluence(influence);check(HOUSES.includes(house)&&COUNTIES.includes(from)&&COUNTIES.includes(to),'Invalid parties');const a=region.counties[from].economy,b=region.counties[to].economy,v=influence[to][house];let reason='';const need=Math.max(0,b.population*2-b.resources.grain),reserve=a.population*4,amount=Math.max(0,Math.min(40,need,a.resources.grain-reserve,capacity(b).grain-b.resources.grain));if(region.ownership.owners[from]!==house||region.ownership.owners[to]!==null||!neighbors(from).includes(to))reason='Requires adjacent independent county';else if(v.lastAid!==null&&region.turn-v.lastAid<3)reason='Recent assistance';else if(HOUSES.some(h=>influence[to][h].lastAid===region.turn))reason='County already accepted assistance this turn';else if(b.resources.grain>=b.population*1.5)reason='County has sufficient preventive grain stock';else if(amount<10)reason='No meaningful surplus or shortage';return {house,from,to,amount:reason?0:amount,gain:reason?0:Math.min(100-v.score,Math.floor(amount/5)),reason};}
export function provideAid(region,influence,house,from,to,expected){const q=aidQuote(region,influence,house,from,to);check(!q.reason&&q.gain>0&&q.amount===expected,'Aid unavailable or quote changed');const r=clone(region),s=clone(influence);r.counties[from].economy.resources.grain-=q.amount;r.counties[to].economy.resources.grain+=q.amount;s[to][house].score+=q.gain;s[to][house].lastAid=r.turn;return {region:validateRegion(r),influence:validateInfluence(s),report:q};}
export function aidCandidates(region,influence,house){return COUNTIES.filter(c=>region.ownership.owners[c]===house).flatMap(from=>neighbors(from).filter(to=>region.ownership.owners[to]===null).map(to=>aidQuote(region,influence,house,from,to))).filter(q=>!q.reason&&q.gain>0).sort((a,b)=>b.gain-a.gain||b.amount-a.amount);}

export const COUNTY_PREFERENCES=Object.freeze(Object.fromEntries(counties.map(c=>[c.id,({Timber:'wood',Stone:'stone',Iron:'stone',Grain:'grain',Dairy:'grain'})[c.specialty]??'grain'])));
// Purchases of preferred exports and supplies meeting independent demand share recognition cooldown.
function commerceEligibility(region,influence,house,buyer,seller,resource,needed,turn){
 const buying=region.ownership.owners[buyer]===house&&region.ownership.owners[seller]===null;
 const selling=region.ownership.owners[seller]===house&&region.ownership.owners[buyer]===null;
 const county=buying?seller:buyer,v=influence[county][house];
 let reason='',gain=0;
 if(!buying&&!selling)reason='Requires house and independent trading partners';
 else if(v.lastCommerce!==null&&turn-v.lastCommerce<12)reason='Recent commercial recognition';
 else if(buying&&resource!==COUNTY_PREFERENCES[seller])reason='Not a preferred export';
 else if(selling&&!needed)reason='No genuine county demand';
 else gain=Math.min(needed?2:1,100-v.score);
 return {county,reason,gain};
}
export function commerceQuote(region,influence,house,buyer,seller,resource){
 validateRegion(region);validateInfluence(influence);check(HOUSES.includes(house)&&COUNTIES.includes(buyer)&&COUNTIES.includes(seller),'Invalid parties');
 const q=quote(region,buyer,seller,resource),recognition=commerceEligibility(region,influence,house,buyer,seller,resource,region.counties[buyer].economy.resources[resource]<q.need,region.turn);
 return {...q,...recognition,reason:q.reason||recognition.reason,gain:q.reason?0:recognition.gain};
}
export function recognizedCommerce(region,influence,house,buyer,seller,resource,cost){
 const q=commerceQuote(region,influence,house,buyer,seller,resource);check(!q.reason&&q.gain>0&&q.cost===cost,'Commerce recognition unavailable');
 const r=clone(region),s=clone(influence);transfer(r,buyer,seller,resource,cost);s[q.county][house].score+=q.gain;s[q.county][house].lastCommerce=r.turn;return {region:validateRegion(r),influence:validateInfluence(s),report:q};
}
export function ageInfluence(influence,turn){
 validateInfluence(influence);check(Number.isSafeInteger(turn)&&turn>=0,'Invalid turn');const s=clone(influence);
 for(const c of COUNTIES)for(const h of HOUSES){const v=s[c][h],last=Math.max(v.lastAid??0,v.lastCommerce??0,v.lastDecay??0,v.lastDevelopment??0,v.lastGift??0);if(turn-last>=24){const steps=Math.floor((turn-last)/24);v.score=Math.max(0,v.score-steps);v.lastDecay=last+steps*24;}}
 return validateInfluence(s);
}

export const DEVELOPMENT_PREFERENCES=Object.freeze(Object.fromEntries(counties.map(c=>[c.id,({Timber:'cottages',Stone:'cottages',Iron:'cottages',Grain:'granary',Dairy:'barn'})[c.specialty]??'granary'])));
// County must fund the remainder and perform normal construction labor.
export function developmentQuote(region,influence,house,from,to){
 validateRegion(region);validateInfluence(influence);check(HOUSES.includes(house)&&COUNTIES.includes(from)&&COUNTIES.includes(to),'Invalid parties');
 const a=region.counties[from].economy,b=region.counties[to].economy,v=influence[to][house],id=DEVELOPMENT_PREFERENCES[to],p=PROJECTS[id];let reason='';
 if(region.ownership.owners[from]!==house||region.ownership.owners[to]!==null||!neighbors(from).includes(to)||!p)reason='Requires adjacent independent county';
 else if(v.lastDevelopment!==null&&region.turn-v.lastDevelopment<12)reason='Recent development cooperation';
 else if(b.project||b.levels[id]>=p.limit||b.levels[id]>=1)reason='Project unavailable';
 const gift=Object.fromEntries(['wood','stone','gold'].map(k=>[k,p?Math.max(0,p[k]-b.resources[k]):0]));
 const total=gift.wood+gift.stone+gift.gold;
 if(!reason&&(total<10||gift.wood>30||gift.stone>30||gift.gold>30))reason='No suitable funding gap';
 if(!reason&&['wood','stone','gold'].some(k=>gift[k]>0&&a.resources[k]-gift[k]<(k==='gold'?100:150)))reason='Donor reserve protected';
 if(!reason){const funded=clone(b);for(const k of Object.keys(gift))funded.resources[k]+=gift[k];reason=projectReason(funded,id);}
 return {house,from,to,project:id,gift,gain:reason?0:Math.min(100-v.score,Math.min(8,Math.floor(total/5))),reason};
}
export function supportDevelopment(region,influence,house,from,to,expected){
 const q=developmentQuote(region,influence,house,from,to);check(!q.reason&&q.gain>0&&expected&&['wood','stone','gold'].every(k=>expected[k]===q.gift[k]),'Development unavailable or quote changed');
 const r=clone(region),s=clone(influence),a=r.counties[from].economy,b=r.counties[to].economy,p=PROJECTS[q.project];
 for(const k of ['wood','stone','gold']){a.resources[k]-=q.gift[k];b.resources[k]+=q.gift[k]-p[k];}
 b.project={id:q.project,remaining:p.work};s[to][house].score+=q.gain;s[to][house].lastDevelopment=r.turn;
 return {region:validateRegion(r),influence:validateInfluence(s),report:q};
}

// Internal receipt consumer; receipts must originate from successful campaign transitions.
export function recognizeTradeReceipts(region,influence,receipts){
 validateRegion(region);validateInfluence(influence);const s=clone(influence);
 for(const q of receipts){
  if(!isTradeReceipt(q,region)||q.turn!==region.turn-1&&q.turn!==region.turn)continue;
  const h=region.ownership.owners[q.buyer]??region.ownership.owners[q.seller];if(!HOUSES.includes(h))continue;
  const v=commerceEligibility(region,s,h,q.buyer,q.seller,q.resource,q.needed===true,q.turn);
  if(v.reason||!v.gain)continue;
  s[v.county][h].score+=v.gain;s[v.county][h].lastCommerce=q.turn;
 }
 return validateInfluence(s);
}

export const COUNTY_GIFT_COST=30,COUNTY_GIFT_COOLDOWN=12;
export function countyGiftQuote(region,influence,house,from,to){
 validateRegion(region);validateInfluence(influence);check(HOUSES.includes(house)&&COUNTIES.includes(from)&&COUNTIES.includes(to),'Invalid parties');
 const a=region.counties[from].economy.resources,b=region.counties[to].economy.resources,v=influence[to][house],remaining=v.lastGift==null?0:Math.max(0,COUNTY_GIFT_COOLDOWN-(region.turn-v.lastGift));let reason='';
 if(region.ownership.owners[from]!==house||region.ownership.owners[to]!==null||!neighbors(from).includes(to))reason='Requires adjacent independent county';
 else if(remaining)reason='Available in '+remaining+' turns';
 else if(a.gold<COUNTY_GIFT_COST)reason='Insufficient gold';
 else if(v.score>=100)reason='Maximum goodwill';
 return {house,from,to,cost:COUNTY_GIFT_COST,gain:reason?0:Math.min(2,100-v.score),remaining,reason};
}
export function provideCountyGift(region,influence,house,from,to,cost){
 const q=countyGiftQuote(region,influence,house,from,to);check(!q.reason&&q.gain>0&&q.cost===cost,'Gift unavailable or quote changed');
 const r=clone(region),s=clone(influence);r.counties[from].economy.resources.gold-=q.cost;r.counties[to].economy.resources.gold+=q.cost;s[to][house].score+=q.gain;s[to][house].lastGift=r.turn;
 return {region:validateRegion(r),influence:validateInfluence(s),report:q};
}
