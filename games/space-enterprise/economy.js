// S04: data-driven businesses, independent income, sequential discovery.
export const businesses=[
{id:'mine',name:'Mineral Mine',unlock:0,base:1,upgrade:10},
{id:'solar',name:'Solar Power Station',unlock:100,base:4,upgrade:40},
{id:'refinery',name:'Ore Refinery',unlock:500,base:15,upgrade:200},
{id:'water',name:'Water Extraction Plant',unlock:2500,base:50,upgrade:1000},
{id:'cargo',name:'Cargo Terminal',unlock:15000,base:200,upgrade:6000},
{id:'fuel',name:'Fuel Depot',unlock:75000,base:850,upgrade:30000},
{id:'manufacturing',name:'Manufacturing Plant',unlock:350000,base:3500,upgrade:140000},
{id:'spaceport',name:'Spaceport',unlock:1500000,base:15000,upgrade:600000},
{id:'shipyard',name:'Orbital Shipyard',unlock:10000000,base:80000,upgrade:4000000},
{id:'trade',name:'Interstellar Trade Center',unlock:75000000,base:500000,upgrade:30000000}
];
export const rate=(b,level)=>b.base*level;
export const cost=(b,level)=>level===0?b.unlock:Math.ceil(b.upgrade*1.6**(level-1));
export const total=s=>businesses.reduce((n,b)=>n+rate(b,s.levels[b.id]||0),0);
export const initial=now=>({credits:10,levels:{mine:1},last:now});
export function accrue(s,now){return {...s,credits:s.credits+Math.max(0,now-s.last)/1000*total(s),last:Math.max(now,s.last)}}
export function purchase(s,id){
 const i=businesses.findIndex(b=>b.id===id);if(i<0)return s;
 const b=businesses[i],level=s.levels[id]||0,price=cost(b,level);
 if((!level&&i>0&&!s.levels[businesses[i-1].id])||!Number.isFinite(price)||s.credits<price)return s;
 return {...s,credits:s.credits-price,levels:{...s.levels,[id]:level+1}};
}

// Quote and execute the same exact rounded per-level prices. Fixed quantities are all-or-nothing.
export function quote(b,level,credits,quantity){
 if(!level)return {count:1,price:b.unlock};
 let price=0,count=0,limit=quantity==='max'?1500:Number(quantity);
 while(count<limit&&level+count<1500){
  const next=price+cost(b,level+count);
  if(!Number.isFinite(next)||(quantity==='max'&&next>credits))break;
  price=next;count++;
 }
 return {count,price,valid:count>0&&(quantity==='max'||count===limit)};
}
export function bulk(s,id,quantity){
 const i=businesses.findIndex(b=>b.id===id);if(i<0)return s;
 const b=businesses[i],level=s.levels[id]||0;
 if(!level)return purchase(s,id);
 const q=quote(b,level,s.credits,quantity);
 if(!q.valid||q.price>s.credits)return s;
 return {...s,credits:s.credits-q.price,levels:{...s.levels,[id]:level+q.count}};
}
