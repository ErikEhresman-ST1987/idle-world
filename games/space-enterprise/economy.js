// S02: data-driven businesses, independent income, sequential discovery.
export const businesses=[
{id:'mine',name:'Mineral Mine',unlock:0,base:1,upgrade:10},
{id:'solar',name:'Solar Power Station',unlock:100,base:4,upgrade:40},
{id:'refinery',name:'Ore Refinery',unlock:500,base:15,upgrade:200},
{id:'water',name:'Water Extraction Plant',unlock:2500,base:50,upgrade:1000},
{id:'cargo',name:'Cargo Terminal',unlock:15000,base:200,upgrade:6000}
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
