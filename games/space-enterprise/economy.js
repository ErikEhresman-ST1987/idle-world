// S04: data-driven businesses, independent income, sequential discovery.
export const worlds=[{id:'lunar',name:'Lunar Colony',first:'mine'},{id:'desert',name:'Desert World',first:'survey',requires:'trade'},{id:'ocean',name:'Ocean World',first:'oceansurvey',requires:'deserttrade'}];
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
{id:'trade',name:'Interstellar Trade Center',unlock:75000000,base:500000,upgrade:30000000},
{"id":"survey","name":"Geological Survey Station","unlock":500000000,"base":3000000,"upgrade":200000000,"world":"desert"},
{"id":"crystal","name":"Crystal Mine","unlock":2500000000,"base":15000000,"upgrade":1000000000,"world":"desert"},
{"id":"thermal","name":"Thermal Power Plant","unlock":12000000000,"base":70000000,"upgrade":4800000000,"world":"desert"},
{"id":"materials","name":"Advanced Materials Factory","unlock":60000000000,"base":350000000,"upgrade":24000000000,"world":"desert"},
{"id":"deserttrade","name":"Desert Trade Hub","unlock":300000000000,"base":1750000000,"upgrade":120000000000,"world":"desert"},
{"id":"oceansurvey","name":"Ocean Survey Platform","unlock":150000000000000,"base":8500000000,"upgrade":60000000000000,"world":"ocean"},
{"id":"marine","name":"Marine Mineral Extractor","unlock":750000000000000,"base":42000000000,"upgrade":300000000000000,"world":"ocean"},
{"id":"tidal","name":"Tidal Power Station","unlock":3600000000000000,"base":200000000000,"upgrade":1440000000000000,"world":"ocean"},
{"id":"aquatic","name":"Aquatic Processing Facility","unlock":18000000000000000,"base":1000000000000,"upgrade":7200000000000000,"world":"ocean"},
{"id":"oceantrade","name":"Ocean Trade Port","unlock":90000000000000000,"base":5000000000000,"upgrade":36000000000000000,"world":"ocean"}
];
export const worldOf=b=>b.world||'lunar';
export function worldAvailable(s,w){if(!w.requires)return true;return !!s.levels[w.first]|| (!!s.levels[w.requires]&&s.credits>=businesses.find(b=>b.id===w.first).unlock)}
export const milestones=[[10,2],[25,4],[50,8],[100,16]];
export const multiplier=level=>milestones.reduce((m,[n,x])=>level>=n?x:m,1);
export const research=[
{id:'automation',name:'Advanced Automation',bonus:25,price:100000},
{id:'optimization',name:'Industrial Optimization',bonus:50,price:1000000},
{id:'quantum',name:'Quantum Processing',bonus:100,price:10000000},
{id:'logistics',name:'Advanced Logistics',bonus:200,price:100000000}
];
export const researchFactor=s=>1+research.reduce((n,b)=>n+((s.research||[]).includes(b.id)?b.bonus:0),0)/100;
export const developmentMilestones=[[10,1],[25,2],[50,3],[75,4],[100,5]];
export const developmentBonus=level=>developmentMilestones.reduce((n,[threshold,bonus])=>n+(level>=threshold?bonus:0),0);
export const worldBonus=(s,w)=>5*developmentBonus(Math.min(...businesses.filter(b=>worldOf(b)===w.id).map(b=>s.levels?.[b.id]||0)));
export const developmentFactor=s=>1+(businesses.reduce((n,b)=>n+developmentBonus(s.levels?.[b.id]||0),0)+worlds.reduce((n,w)=>n+worldBonus(s,w),0))/100;
export const generations=[{level:1,name:'Original',factor:1},{level:25,name:'Automated',factor:3},{level:50,name:'Advanced',factor:8},{level:100,name:'Quantum',factor:16}];
export const generation=level=>generations.reduce((g,x)=>level>=x.level?x:g,generations[0]);
export const rate=(b,level,s={})=>b.base*level*multiplier(level)*researchFactor(s)*developmentFactor(s)*generation(level).factor;
export function buyResearch(s,id){const b=research.find(x=>x.id===id);const owned=s.research||[];if(!b||owned.includes(id)||s.credits<b.price)return s;return {...s,credits:s.credits-b.price,research:[...owned,id]}}

export const cost=(b,level)=>level===0?b.unlock:Math.ceil(b.upgrade*1.6**Math.min(level-1,9)*1.25**Math.min(Math.max(level-10,0),15)*1.15**Math.max(level-25,0));
export const total=s=>businesses.reduce((n,b)=>n+rate(b,s.levels[b.id]||0,s),0);
export const initial=now=>({credits:10,levels:{mine:1},research:[],last:now});
export const offlineCapSeconds=12*60*60;
export function accrue(s,now,legacy=false,offline=false){const income=legacy?businesses.reduce((n,b)=>n+b.base*(s.levels[b.id]||0),0):s.previousModernization?businesses.reduce((n,b)=>n+b.base*(s.levels[b.id]||0)*multiplier(s.levels[b.id]||0)*researchFactor(s)*(s.previousEconomy?1:developmentFactor(s)),0):total(s);return {...s,legacy:false,previousEconomy:false,previousModernization:false,credits:s.credits+Math.min(Math.max(0,now-s.last)/1000,offline?offlineCapSeconds:Infinity)*income,last:Math.max(now,s.last)}}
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
