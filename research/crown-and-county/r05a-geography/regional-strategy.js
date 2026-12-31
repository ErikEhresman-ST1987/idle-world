import {rivalPriority} from './rival-personalities.js';
import {COUNTIES,HOUSES,neighbors} from './regional-ownership.js';
import {aidQuote,developmentQuote,provideAid,supportDevelopment,validateInfluence,commerceQuote,recognizedCommerce,COUNTY_PREFERENCES} from './regional-influence.js';
import {validateRegion} from './regional-campaign.js';
export const PERSONALITIES=Object.freeze(Object.fromEntries(Object.entries({builder:[0.8,0.7,1.8],merchant:[0.8,1.8,0.9],diplomat:[1.8,1.2,1.3],conqueror:[0.5,0.6,0.7],opportunist:[1,1,1]}).map(([k,v])=>[k,Object.freeze(v)])));
export function rankConduct(region,influence,house,personality=({eastern:'diplomat',southern:'conqueror',northern:'opportunist'})[house]??(Object.hasOwn(PERSONALITIES,house)?house:'opportunist')){
 validateRegion(region);validateInfluence(influence);
 if(!HOUSES.includes(house)||!Object.hasOwn(PERSONALITIES,personality))throw Error('Invalid house or personality');
 const base=PERSONALITIES[personality],weights=arguments.length<4?[base[0]*(1+(rivalPriority(house,'diplomacy')-3)*.15),base[1]*(1+(rivalPriority(house,'commerce')-3)*.15),base[2]*(1+(rivalPriority(house,'development')-3)*.15)]:base,out=[{kind:'reserve',score:0}];
 for(const from of COUNTIES.filter(c=>region.ownership.owners[c]===house)){
 const a=region.counties[from].economy;
 for(const to of neighbors(from).filter(c=>region.ownership.owners[c]===null)){
 const v=influence[to][house],rival=Math.max(...HOUSES.filter(h=>h!==house).map(h=>influence[to][h].score));
 const contest=1+Math.min(0.5,Math.max(0,rival-v.score)/100);
 const add=(kind,q,i,cost)=>{if(!q.reason&&q.gain>0)out.push({kind,quote:q,score:q.gain*weights[i]*contest-cost});};
 const aid=aidQuote(region,influence,house,from,to);add('aid',aid,0,aid.amount/Math.max(1,a.resources.grain-a.population*4)*8);
 const trade=commerceQuote(region,influence,house,from,to,COUNTY_PREFERENCES[to]);add('commerce',trade,1,trade.cost/Math.max(1,a.resources.gold-60)*4);
 const dev=developmentQuote(region,influence,house,from,to);add('development',dev,2,Object.entries(dev.gift).reduce((n,[k,x])=>n+x/Math.max(1,a.resources[k]-(k==='gold'?100:150))*8,0));
 }}
 return out.sort((a,b)=>b.score-a.score);
}
export function chooseConduct(region,influence,house,personality=Object.hasOwn(PERSONALITIES,house)?house:'opportunist'){
 const choice=rankConduct(region,influence,house,...(arguments.length<4?[]:[personality]))[0],q=choice.quote;
 if(choice.kind==='reserve')return {region,influence,choice};
 const result=choice.kind==='aid'?provideAid(region,influence,house,q.from,q.to,q.amount):choice.kind==='commerce'?recognizedCommerce(region,influence,house,q.buyer,q.seller,q.resource,q.cost):supportDevelopment(region,influence,house,q.from,q.to,q.gift);
 return {...result,choice};
}
