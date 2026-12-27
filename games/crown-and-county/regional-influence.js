// Isolated independent county influence and real resource assistance.
import {HOUSES,COUNTIES,neighbors} from './regional-ownership.js';
import {validateRegion} from './regional-campaign.js';
import {quote,transfer} from './regional-trade.js';
import {capacity} from './economy.js';
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
const clone=s=>JSON.parse(JSON.stringify(s));
const exact=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
export function freshInfluence(){return Object.fromEntries(COUNTIES.map(c=>[c,Object.fromEntries(HOUSES.map(h=>[h,{score:0,lastAid:null,lastCommerce:null,lastDecay:null}]))]))}
export function validateInfluence(s){check(exact(s,COUNTIES),'Invalid counties');for(const c of COUNTIES){check(exact(s[c],HOUSES),'Invalid houses');for(const h of HOUSES){const v=s[c][h];check(exact(v,['score','lastAid','lastCommerce','lastDecay'])&&Number.isSafeInteger(v.score)&&v.score>=0&&v.score<=100&&['lastAid','lastCommerce','lastDecay'].every(k=>v[k]===null||Number.isSafeInteger(v[k])&&v[k]>=0),'Invalid influence');}}return s}
export function aidQuote(region,influence,house,from,to){validateRegion(region);validateInfluence(influence);check(HOUSES.includes(house)&&COUNTIES.includes(from)&&COUNTIES.includes(to),'Invalid parties');const a=region.counties[from].economy,b=region.counties[to].economy,v=influence[to][house];let reason='';const need=Math.max(0,b.population*2-b.resources.grain),reserve=a.population*4,amount=Math.max(0,Math.min(40,need,a.resources.grain-reserve,capacity(b).grain-b.resources.grain));if(region.ownership.owners[from]!==house||region.ownership.owners[to]!==null||!neighbors(from).includes(to))reason='Requires adjacent independent county';else if(v.lastAid!==null&&region.turn-v.lastAid<3)reason='Recent assistance';else if(b.resources.grain>=b.population*1.5)reason='County has sufficient preventive grain stock';else if(amount<10)reason='No meaningful surplus or shortage';return {house,from,to,amount:reason?0:amount,gain:reason?0:Math.min(100-v.score,Math.floor(amount/5)),reason};}
export function provideAid(region,influence,house,from,to,expected){const q=aidQuote(region,influence,house,from,to);check(!q.reason&&q.amount===expected,'Aid unavailable or quote changed');const r=clone(region),s=clone(influence);r.counties[from].economy.resources.grain-=q.amount;r.counties[to].economy.resources.grain+=q.amount;s[to][house].score+=q.gain;s[to][house].lastAid=r.turn;return {region:validateRegion(r),influence:validateInfluence(s),report:q};}
export function aidCandidates(region,influence,house){return COUNTIES.filter(c=>region.ownership.owners[c]===house).flatMap(from=>neighbors(from).filter(to=>region.ownership.owners[to]===null).map(to=>aidQuote(region,influence,house,from,to))).filter(q=>!q.reason&&q.gain>0).sort((a,b)=>b.gain-a.gain||b.amount-a.amount);}

export const COUNTY_PREFERENCES=Object.freeze({westwood:'wood',oakridge:'grain',willowbank:'grain'});
// Only genuine county exports above protected stock qualify. No influence for selling to a county.
export function commerceQuote(region,influence,house,buyer,seller,resource){
 validateRegion(region);validateInfluence(influence);check(HOUSES.includes(house)&&COUNTIES.includes(buyer)&&COUNTIES.includes(seller),'Invalid parties');
 const q=quote(region,buyer,seller,resource),v=influence[seller][house];
 let reason=q.reason;
 if(region.ownership.owners[buyer]!==house||region.ownership.owners[seller]!==null)reason='Requires house buyer and independent seller';
 else if(v.lastCommerce!==null&&region.turn-v.lastCommerce<12)reason='Recent commercial recognition';
 else if(resource!==COUNTY_PREFERENCES[seller])reason='Not a preferred export';
 else if(region.counties[buyer].economy.resources[resource]>=q.need)reason='No genuine buyer demand';
 return {...q,reason,gain:reason?0:Math.min(2,100-v.score)};
}
export function recognizedCommerce(region,influence,house,buyer,seller,resource,cost){
 const q=commerceQuote(region,influence,house,buyer,seller,resource);check(!q.reason&&q.gain>0&&q.cost===cost,'Commerce recognition unavailable');
 const r=clone(region),s=clone(influence);transfer(r,buyer,seller,resource,cost);s[seller][house].score+=q.gain;s[seller][house].lastCommerce=r.turn;return {region:validateRegion(r),influence:validateInfluence(s),report:q};
}
export function ageInfluence(influence,turn){
 validateInfluence(influence);check(Number.isSafeInteger(turn)&&turn>=0,'Invalid turn');const s=clone(influence);
 for(const c of COUNTIES)for(const h of HOUSES){const v=s[c][h],last=Math.max(v.lastAid??0,v.lastCommerce??0,v.lastDecay??0);if(turn-last>=24){const steps=Math.floor((turn-last)/24);v.score=Math.max(0,v.score-steps);v.lastDecay=last+steps*24;}}
 return validateInfluence(s);
}
