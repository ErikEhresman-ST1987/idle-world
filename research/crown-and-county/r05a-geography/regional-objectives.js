import {rivalPriority} from './rival-personalities.js';
import {geography} from './geography.js';
import {COUNTIES,HOUSES,RIVALS,neighbors} from './regional-ownership.js';
import {rankConduct} from './regional-strategy.js';
import {validateRegion} from './regional-campaign.js';
import {validateInfluence,provideAid,supportDevelopment,recognizedCommerce} from './regional-influence.js';
const preference={builder:{westwood:8,oakridge:4,willowbank:3},merchant:{willowbank:8,oakridge:5,westwood:3}};
export function planObjective(region,influence,house,previous=null){
 validateRegion(region);validateInfluence(influence);
 if(!RIVALS.includes(house))throw Error('Unsupported house');
 const targets=COUNTIES.filter(c=>region.ownership.owners[c]===null&&neighbors(c).some(n=>region.ownership.owners[n]===house));
 const opportunities=rankConduct(region,influence,house);
 const specialtyBias=c=>{const type=geography[c].specialty;return (['Timber','Stone','Iron'].includes(type)?(rivalPriority(house,'development')-3)*.5:0)+(['Commerce','Grain','Dairy'].includes(type)?(rivalPriority(house,'commerce')-3)*.5:0)+(rivalPriority(house,'expansion')-3)*neighbors(c).filter(n=>region.ownership.owners[n]===null).length*.3;};
 const score=c=>{const own=influence[c][house].score,rival=Math.max(...HOUSES.filter(h=>h!==house).map(h=>influence[c][h].score));return (preference[house]?.[c]??(house==='builder'?({Timber:8,Stone:7,Iron:6,Grain:3,Dairy:4})[geography[c].specialty]??2:(house==='merchant'?{Grain:8,Dairy:5,Commerce:6,Timber:3}:{Balanced:6,Grain:6,Timber:5,Stone:5,Iron:5,Dairy:5,Commerce:5})[geography[c].specialty]??2))+specialtyBias(c)+own/15-Math.max(0,rival-own)/8+Math.min(4,Math.max(0,...opportunities.filter(a=>(a.quote?.to??a.quote?.seller)===c).map(a=>a.score))/2);};
 if(!targets.length)return null;
 targets.sort((a,b)=>score(b)-score(a));
 if(previous&&targets.includes(previous.target)&&Number.isSafeInteger(previous.since)&&previous.since>=0&&previous.since<=region.turn&&((region.turn-previous.since<12&&score(targets[0])-score(previous.target)<8)||score(targets[0])-score(previous.target)<3))return {...previous};
 return {target:targets[0],since:region.turn};
}
export function strategicConduct(region,influence,house,previous=null){
 const objective=planObjective(region,influence,house,previous);
 const ranked=rankConduct(region,influence,house).map(c=>({...c,score:c.score>0&&objective&&(c.quote?.to??c.quote?.seller)===objective.target?c.score*1.5:c.score})).sort((a,b)=>b.score-a.score);
 const choice=ranked[0],q=choice.quote;
 if(choice.kind==='reserve')return {region,influence,objective,choice};
 const result=choice.kind==='aid'?provideAid(region,influence,house,q.from,q.to,q.amount):choice.kind==='commerce'?recognizedCommerce(region,influence,house,q.buyer,q.seller,q.resource,q.cost):supportDevelopment(region,influence,house,q.from,q.to,q.gift);
 return {...result,objective,choice};
}
