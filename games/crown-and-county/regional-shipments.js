import {COUNTIES,HOUSES,neighbors} from './regional-ownership.js';
import {MAX} from './definitions.js';
import {capacity} from './economy.js';
import {RECIPES} from './regional-production.js';
export const GOODS=Object.freeze(['grain','wood','stone','iron',...Object.keys(RECIPES)]);
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
export function route(region,owner,from,to){
 const owns=id=>region.ownership.owners[id]===owner;
 if(!HOUSES.includes(owner)||!COUNTIES.includes(from)||!COUNTIES.includes(to)||!owns(from)||!owns(to))return null;
 const queue=[[from]],seen=new Set([from]);
 for(let i=0;i<queue.length;i++){const p=queue[i],last=p.at(-1);if(last===to)return p;for(const id of neighbors(last))if(owns(id)&&!seen.has(id)){seen.add(id);queue.push([...p,id]);}}
 return null;
}
function stock(s,id,k){return ['grain','wood','stone'].includes(k)?s.region.counties[id].economy.resources:k==='iron'?s.production[id]:s.production[id].equipment;}
export function validateShipments(list,region){
 check(Array.isArray(list)&&list.length<=1000,'Invalid shipment register');const ids=new Set();
 for(const q of list){check(q&&Object.keys(q).length===8&&typeof q.id==='string'&&q.id.length>0&&q.id.length<=128&&!ids.has(q.id)&&HOUSES.includes(q.owner)&&[q.from,q.to,q.at].every(id=>COUNTIES.includes(id))&&q.from!==q.to&&GOODS.includes(q.resource)&&Number.isSafeInteger(q.amount)&&q.amount>0&&q.amount<=MAX&&Number.isSafeInteger(q.sent)&&q.sent>=0&&q.sent<=region.turn,'Invalid shipment');ids.add(q.id);}
 return list;
}
export function dispatch(s,owner,{id,from,to,resource,amount}){
 const list=s.shipments??=[];validateShipments(list,s.region);
 check(list.length<1000&&!list.some(q=>q.id===id),'Shipment limit or duplicate');
 check(from!==to&&route(s.region,owner,from,to),'No owned route');
 check(GOODS.includes(resource)&&Number.isSafeInteger(amount)&&amount>0&&amount<=MAX,'Invalid goods or quantity');
 const bin=stock(s,from,resource);check(bin[resource]>=amount,'Insufficient supplies');
 const q={id,owner,from,to,at:from,resource,amount,sent:s.region.turn};validateShipments([...list,q],s.region);bin[resource]-=amount;list.push(q);return q;
}
export function advanceShipments(s){
 const list=s.shipments??=[];validateShipments(list,s.region);const remaining=[];
 for(const q of list){
  if(q.sent>=s.region.turn){remaining.push(q);continue;}
  const path=route(s.region,q.owner,q.at,q.to);
  if(!path){remaining.push(q);continue;}
  if(path.length>1)q.at=path[1];
  if(q.at===q.to){const bin=stock(s,q.to,q.resource),limit=q.resource==='grain'?capacity(s.region.counties[q.to].economy).grain:MAX;if(bin[q.resource]+q.amount<=limit){bin[q.resource]+=q.amount;continue;}}
  remaining.push(q);
 }
 s.shipments=remaining;return remaining;
}

 // Conservative internal logistics: one shipment per rival per turn, using real surplus.
export function rivalShipments(s){
 const list=s.shipments??=[];if(list.length>=1000)return;
 for(const owner of HOUSES.filter(h=>h!=='player')){
  if(list.length>=1000)break;
  const held=COUNTIES.filter(id=>s.region.ownership.owners[id]===owner);
  const reserve=(id,k)=>{const e=s.region.counties[id].economy,q=s.production[id],recipe=RECIPES[q.recipe];return k==='grain'?Math.min(capacity(e).grain,Math.ceil(e.population*2)):k==='iron'?Math.max(12,q.forge*recipe.iron):k==='wood'?Math.max(40,q.forge*recipe.wood):k==='stone'?40:12;};
  let best=null;
  for(const to of held)for(const resource of GOODS){
   const incoming=list.filter(q=>q.owner===owner&&q.to===to&&q.resource===resource).reduce((n,q)=>n+q.amount,0);
   const target=reserve(to,resource),need=target-stock(s,to,resource)[resource]-incoming;
   if(need<=0)continue;
   for(const from of held){if(from===to)continue;const surplus=stock(s,from,resource)[resource]-reserve(from,resource);if(surplus<=0)continue;const p=route(s.region,owner,from,to);if(!p)continue;
    const amount=Math.min(need,surplus),score=amount/Math.max(1,target)/(p.length-1);
    if(!best||score>best.score)best={from,to,resource,amount,score};
   }
  }
  if(best){const {from,to,resource,amount}=best,id='rival-supply-'+owner+'-'+s.region.turn;if(!list.some(q=>q.id===id))dispatch(s,owner,{id,from,to,resource,amount});}
 }
}
