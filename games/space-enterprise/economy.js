import {emptyLegacy,legacyDiscount,legacyProduction,legacyOffline,legacyLevel} from './legacy.js?v=ER02';
import {benefit,productionBenefit,discounted,personnelKey} from './personnel.js?v=ER02';
import {commercialBonus} from './contracts.js?v=ER02';
// S04: data-driven businesses, independent income, sequential discovery.
export const worlds=[{id:'lunar',name:'Lunar Colony',first:'mine'},{id:'desert',name:'Desert World',first:'survey',requires:'trade'},{id:'ocean',name:'Ocean World',first:'oceansurvey',requires:'deserttrade'},{id:'ice',name:'Ice World',first:'polar',requires:'oceantrade'},{id:'industrial',name:'Industrial Production World',first:'precision',requires:'polartrade'},...[{"id":"biological","name":"Biological World","first":"biofarm","requires":"industrialtrade"},{"id":"volcanic","name":"Volcanic World","first":"volcgeo","requires":"biotrade"},{"id":"atmospheric","name":"Atmospheric World","first":"atmosharvest","requires":"volctrade"},{"id":"crystalline","name":"Crystalline World","first":"crystalmine","requires":"atmostrade"},{"id":"galactic","name":"Galactic Commercial Hub","first":"galfreight","requires":"crystaltrade"}]];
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
{"id":"oceantrade","name":"Ocean Trade Port","unlock":90000000000000000,"base":5000000000000,"upgrade":36000000000000000,"world":"ocean"},
{"id":"polar","name":"Polar Survey Station","unlock":450000000000000000,"base":25000000000000,"upgrade":180000000000000000,"world":"ice"},
{"id":"cryomine","name":"Cryogenic Resource Mine","unlock":2250000000000000000,"base":125000000000000,"upgrade":900000000000000000,"world":"ice"},
{"id":"geo","name":"Geothermal Power Station","unlock":11000000000000000000,"base":600000000000000,"upgrade":4400000000000000000,"world":"ice"},
{"id":"cryotech","name":"Cryogenic Technology Factory","unlock":55000000000000000000,"base":3000000000000000,"upgrade":22000000000000000000,"world":"ice"},
{"id":"polartrade","name":"Polar Trade Nexus","unlock":275000000000000000000,"base":15000000000000000,"upgrade":110000000000000000000,"world":"ice"},
{id:'precision',name:'Precision Components Factory',world:'industrial',unlock:1n*10n**24n,base:75n*10n**15n,upgrade:1n*4n*10n**23n},
{id:'robotics',name:'Robotics Manufacturing Center',world:'industrial',unlock:5n*10n**24n,base:375n*10n**15n,upgrade:5n*4n*10n**23n},
{id:'starship',name:'Starship Assembly Complex',world:'industrial',unlock:24n*10n**24n,base:1800n*10n**15n,upgrade:24n*4n*10n**23n},
{id:'orbital',name:'Orbital Construction Facility',world:'industrial',unlock:120n*10n**24n,base:9000n*10n**15n,upgrade:120n*4n*10n**23n},
{id:'industrialtrade',name:'Industrial Export Terminal',world:'industrial',unlock:600n*10n**24n,base:45000n*10n**15n,upgrade:600n*4n*10n**23n},
{id:'biofarm',name:"Biofarm",world:'biological',unlock:3000000000000000000000000000n,base:2250000000000000000000n,upgrade:1200000000000000000000000000n},
{id:'botanical',name:"Botanical Research Center",world:'biological',unlock:15000000000000000000000000000n,base:11250000000000000000000n,upgrade:6000000000000000000000000000n},
{id:'pharma',name:"Pharmaceutical Plant",world:'biological',unlock:72000000000000000000000000000n,base:54000000000000000000000n,upgrade:28800000000000000000000000000n},
{id:'biomaterials',name:"Biomaterials Factory",world:'biological',unlock:360000000000000000000000000000n,base:270000000000000000000000n,upgrade:144000000000000000000000000000n},
{id:'biotrade',name:"Biological Trade Center",world:'biological',unlock:1800000000000000000000000000000n,base:1350000000000000000000000n,upgrade:720000000000000000000000000000n},
{id:'volcgeo',name:"Geothermal Station",world:'volcanic',unlock:9000000000000000000000000000000n,base:6750000000000000000000000n,upgrade:3600000000000000000000000000000n},
{id:'magma',name:"Magma Extraction Plant",world:'volcanic',unlock:45000000000000000000000000000000n,base:33750000000000000000000000n,upgrade:18000000000000000000000000000000n},
{id:'thermalref',name:"Thermal Refinery",world:'volcanic',unlock:216000000000000000000000000000000n,base:162000000000000000000000000n,upgrade:86400000000000000000000000000000n},
{id:'alloy',name:"Advanced Alloy Foundry",world:'volcanic',unlock:1080000000000000000000000000000000n,base:810000000000000000000000000n,upgrade:432000000000000000000000000000000n},
{id:'volctrade',name:"Volcanic Trade Center",world:'volcanic',unlock:5400000000000000000000000000000000n,base:4050000000000000000000000000n,upgrade:2160000000000000000000000000000000n},
{id:'atmosharvest',name:"Atmospheric Harvester",world:'atmospheric',unlock:27000000000000000000000000000000000n,base:20250000000000000000000000000n,upgrade:10800000000000000000000000000000000n},
{id:'gasref',name:"Gas Refinery",world:'atmospheric',unlock:135000000000000000000000000000000000n,base:101250000000000000000000000000n,upgrade:54000000000000000000000000000000000n},
{id:'exoticfuel',name:"Exotic Fuel Plant",world:'atmospheric',unlock:648000000000000000000000000000000000n,base:486000000000000000000000000000n,upgrade:259200000000000000000000000000000000n},
{id:'floatship',name:"Floating Shipyard",world:'atmospheric',unlock:3240000000000000000000000000000000000n,base:2430000000000000000000000000000n,upgrade:1296000000000000000000000000000000000n},
{id:'atmostrade',name:"Atmospheric Trade Center",world:'atmospheric',unlock:16200000000000000000000000000000000000n,base:12150000000000000000000000000000n,upgrade:6480000000000000000000000000000000000n},
{id:'crystalmine',name:"Crystal Mine",world:'crystalline',unlock:81000000000000000000000000000000000000n,base:60750000000000000000000000000000n,upgrade:32400000000000000000000000000000000000n},
{id:'crystalref',name:"Crystal Refinery",world:'crystalline',unlock:405000000000000000000000000000000000000n,base:303750000000000000000000000000000n,upgrade:162000000000000000000000000000000000000n},
{id:'photonics',name:"Photonics Factory",world:'crystalline',unlock:1944000000000000000000000000000000000000n,base:1458000000000000000000000000000000n,upgrade:777600000000000000000000000000000000000n},
{id:'quantumcompute',name:"Quantum Computing Center",world:'crystalline',unlock:9720000000000000000000000000000000000000n,base:7290000000000000000000000000000000n,upgrade:3888000000000000000000000000000000000000n},
{id:'crystaltrade',name:"Crystalline Trade Center",world:'crystalline',unlock:48600000000000000000000000000000000000000n,base:36450000000000000000000000000000000n,upgrade:19440000000000000000000000000000000000000n},
{id:'galfreight',name:"Interstellar Freight Terminal",world:'galactic',unlock:243000000000000000000000000000000000000000n,base:182250000000000000000000000000000000n,upgrade:97200000000000000000000000000000000000000n},
{id:'galcomms',name:"Galactic Communications Center",world:'galactic',unlock:1215000000000000000000000000000000000000000n,base:911250000000000000000000000000000000n,upgrade:486000000000000000000000000000000000000000n},
{id:'galfinance',name:"Galactic Financial Center",world:'galactic',unlock:5832000000000000000000000000000000000000000n,base:4374000000000000000000000000000000000n,upgrade:2332800000000000000000000000000000000000000n},
{id:'galhq',name:"Enterprise Headquarters",world:'galactic',unlock:29160000000000000000000000000000000000000000n,base:21870000000000000000000000000000000000n,upgrade:11664000000000000000000000000000000000000000n},
{id:'galexchange',name:"Galactic Exchange",world:'galactic',unlock:145800000000000000000000000000000000000000000n,base:109350000000000000000000000000000000000n,upgrade:58320000000000000000000000000000000000000000n}
];
export const SCALE=1000000n;
export const units=n=>BigInt(n)*SCALE;
export const worldOf=b=>b.world||'lunar';
export function worldAvailable(s,w){if(!w.requires)return true;return !!s.levels[w.first]|| (!!s.levels[w.requires]&&s.credits>=cost(businesses.find(b=>b.id===w.first),0,s))}
export const milestones=[[10,2],[25,4],[50,8],[100,16]];
export const multiplier=level=>milestones.reduce((m,[n,x])=>level>=n?x:m,1);
export const research=[
{id:'automation',name:'Advanced Automation',bonus:25,price:100000},
{id:'optimization',name:'Industrial Optimization',bonus:50,price:1000000},
{id:'quantum',name:'Quantum Processing',bonus:100,price:10000000},
{id:'logistics',name:'Advanced Logistics',bonus:200,price:100000000}
];
export const legacyResearch=research.slice();
const engineeringNames=['Precision Engineering','Standardized Components','Modular Manufacturing','Advanced Fabrication','Quantum Engineering'];
for(let i=0;i<5;i++)research.push({id:'eng'+(i+1),name:engineeringNames[i],division:'engineering',discount:3*(i+1),price:10n**BigInt(6+4*i),mine:[10,25,50,75,100][i],requires:i?['eng'+i]:[]});
const autoNames=['Autonomous Industry','Intelligent Manufacturing','Quantum Automation','Unified Enterprise Systems'];
for(let i=0;i<4;i++)research.push({id:'auto'+(i+1),name:autoNames[i],bonus:[50,75,100,150][i],price:10n**BigInt(12+4*i),facility:['trade','deserttrade','oceantrade','polartrade'][i],requires:i?['auto'+i]:legacyResearch.map(x=>x.id)});
const planetPrices=[[100000n,1000000000n,10000000000000n],[5000000000n,50000000000000n,500000000000000000n],[1000000000000000n,10000000000000000000n,100000000000000000000000n],[3000000000000000000n,30000000000000000000000n,300000000000000000000000000n],[10n**25n,10n**29n,10n**33n],[30000000000000000000000000000n,300000000000000000000000000000n,3000000000000000000000000000000n],[90000000000000000000000000000000n,900000000000000000000000000000000n,9000000000000000000000000000000000n],[270000000000000000000000000000000000n,2700000000000000000000000000000000000n,27000000000000000000000000000000000000n],[810000000000000000000000000000000000000n,8100000000000000000000000000000000000000n,81000000000000000000000000000000000000000n],[2430000000000000000000000000000000000000000n,24300000000000000000000000000000000000000000n,243000000000000000000000000000000000000000000n]];
for(let j=0;j<worlds.length;j++)for(let i=0;i<3;i++){const w=worlds[j];research.push({id:w.id+'-research'+(i+1),name:w.name+' '+['Development','Optimization','Mastery'][i],division:'planetary',world:w.id,planet:[25,50,100][i],price:planetPrices[j][i],facility:w.first,minimum:[0,10,25][i],requires:i?[w.id+'-research'+i]:[]})}
for(let i=0;i<3;i++)research.push({id:'commercial'+(i+1),name:['Commercial Administration','Interstellar Logistics','Advanced Commercial Networks'][i],division:'logistics',commercial:10*(i+1),price:10n**BigInt(8+6*i),facility:['trade','deserttrade','oceantrade'][i],requires:i?['commercial'+i]:[]});
export const projects=[{id:'habitat',name:'Orbital Habitat',price:300n*10n**24n,benefit:'+10% enterprise production'},{id:'transport',name:'Interplanetary Transport Network',price:1500n*10n**24n,benefit:'5 additional percentage points upgrade discount'},{id:'station',name:'Deep Space Research Station',price:7500n*10n**24n,benefit:'10% research discount and +5% enterprise production'}];
export const stages=['Planning','Foundation','Primary construction','Systems installation','Commissioning'];
for(let i=0;i<3;i++)research.push({id:'construction'+(i+1),name:['Advanced Structural Engineering','Interplanetary Infrastructure','Large-Scale Systems Engineering'][i],division:'construction',project:projects[i].id,price:projects[i].price/20n,facility:i?'industrialtrade':'orbital',facilityLevel:i===2?10:1,requires:i?['construction'+i]:[]});
for(let i=0;i<3;i++)research.push({id:'explore'+(i+1),name:['Survey Instrumentation','Advanced Sensor Systems','Deep Space Navigation'][i],division:'exploration',vessel:['Survey Vessel','Research Vessel','Deep Space Explorer'][i],price:[200n*10n**12n,10n**18n,4n*10n**21n][i],facility:['deserttrade','oceantrade','polartrade'][i],requires:i?['explore'+i]:[]});
export const projectStage=(s,id)=>s.projects?.[id]||0;
export const projectBonus=s=>(projectStage(s,'habitat')===5?10:0)+(projectStage(s,'station')===5?5:0);
export const researchPrice=(s,b)=>legacyDiscount(s,'research',discounted(units(b.price)*BigInt(projectStage(s,'station')===5?90:100)/100n,benefit(s,b.world,'research')));
export const projectPrice=(s,p)=>units(p.price)*BigInt([5,10,20,30,35,0][projectStage(s,p.id)])/100n;
export function projectRequirement(s,p){const i=projects.indexOf(p);return s.research.includes('construction'+(i+1))?'':'Requires '+research.find(r=>r.project===p.id).name}
export function buildProject(s,id){const p=projects.find(x=>x.id===id);if(!p||projectStage(s,id)>=5||projectRequirement(s,p)||s.credits<projectPrice(s,p))return s;return {...s,credits:s.credits-projectPrice(s,p),projects:{...s.projects,[id]:projectStage(s,id)+1}}}
export function researchRequirement(s,b){const missing=(b.requires||[]).filter(id=>!(s.research||[]).includes(id));if(missing.length)return 'Requires '+missing.map(id=>research.find(x=>x.id===id).name).join(', ');if(b.mine&&(s.levels.mine||0)<b.mine)return 'Requires Mineral Mine level '+b.mine;if(b.facility&&!s.levels[b.facility])return 'Requires '+businesses.find(x=>x.id===b.facility).name;if(b.facilityLevel&&(s.levels[b.facility]||0)<b.facilityLevel)return 'Requires '+businesses.find(x=>x.id===b.facility).name+' level '+b.facilityLevel;if(b.minimum&&businesses.some(x=>worldOf(x)===b.world&&(s.levels[x.id]||0)<b.minimum))return 'Requires every world business at level '+b.minimum;return ''}
export const engineeringDiscount=s=>(projectStage(s,'transport')===5?5:0)+Math.max(0,...research.filter(b=>b.discount&&(s.research||[]).includes(b.id)).map(b=>b.discount));
export const planetaryBonus=(s,w)=>Math.max(0,...research.filter(b=>b.world===w&&b.planet&&(s.research||[]).includes(b.id)).map(b=>b.planet));
export const researchFactor=s=>1+research.reduce((n,b)=>n+((s.research||[]).includes(b.id)?(b.bonus||0):0),0)/100;
export const developmentMilestones=[[10,1],[25,2],[50,3],[75,4],[100,5]];
export const developmentBonus=level=>developmentMilestones.reduce((n,[threshold,bonus])=>n+(level>=threshold?bonus:0),0);
export const worldBonus=(s,w)=>5*developmentBonus(Math.min(...businesses.filter(b=>worldOf(b)===w.id).map(b=>s.levels?.[b.id]||0)));
export const developmentFactor=s=>1+(businesses.reduce((n,b)=>n+developmentBonus(s.levels?.[b.id]||0),0)+worlds.reduce((n,w)=>n+worldBonus(s,w),0))/100;
export const generations=[{level:1,name:'Original',factor:1},{level:25,name:'Automated',factor:3},{level:50,name:'Advanced',factor:8},{level:100,name:'Quantum',factor:16}];
export const generation=level=>generations.reduce((g,x)=>level>=x.level?x:g,generations[0]);
const factors=s=>[BigInt(Math.round(researchFactor(s)*100)),BigInt(Math.round(developmentFactor(s)*100))];
export const recoveryFactor=b=>({ocean:3,ice:6,industrial:300,biological:30,volcanic:30,atmospheric:30,crystalline:30,galactic:30})[worldOf(b)]||1;
const raw=(b,l)=>BigInt(b.base)*BigInt(recoveryFactor(b))*BigInt(l)*BigInt(multiplier(l));
const calc=(b,l,r,d,g)=>raw(b,l)*r*d*BigInt(g)*100n;
const commercialRate=(s,b)=>BigInt(100+commercialBonus(s))*BigInt(100+commercialBonus(s,worldOf(b)));
export const rate=(b,l,s={})=>legacyProduction(s)*BigInt(100+productionBenefit(s,b))*BigInt(100+projectBonus(s))*calc(b,l,...factors(s),generation(l).factor)*BigInt(100+planetaryBonus(s,worldOf(b)))*commercialRate(s,b)/10000000000n;
const totals=new WeakMap();
export function total(s){let byResearch=totals.get(s.levels);if(!byResearch){byResearch=new Map();totals.set(s.levels,byResearch)}const k=(s.research||[]).join(',')+'|'+(s.claims||[]).join(',')+'|'+projectBonus(s)+'|'+personnelKey(s)+'|'+legacyLevel(s,'production');if(!byResearch.has(k)){const [r,d]=factors(s);byResearch.set(k,businesses.reduce((n,b)=>{const l=s.levels[b.id]||0;return n+rate(b,l,s)},0n))}return byResearch.get(k)}
export function buyResearch(s,id){const b=research.find(x=>x.id===id),owned=s.research||[];if(!b||owned.includes(id)||researchRequirement(s,b)||s.credits<researchPrice(s,b))return s;return {...s,credits:s.credits-researchPrice(s,b),research:[...owned,id]}}
const prices=new Map();
export function cost(b,l,s={}){if(!l)return legacyDiscount(s,'construction',discounted(units(b.unlock),benefit(s,worldOf(b),'construction')));const k=b.id+':'+l;if(!prices.has(k)){const x=BigInt(Math.min(l-1,9)),y=BigInt(Math.min(Math.max(l-10,0),15)),z=BigInt(Math.max(l-25,0));const n=BigInt(b.upgrade)*8n**x*5n**y*23n**z,d=5n**x*4n**y*20n**z;prices.set(k,((n+d-1n)/d)*SCALE)}return legacyDiscount(s,'upgrade',discounted(((prices.get(k)/SCALE*BigInt(100-engineeringDiscount(s))+99n)/100n)*SCALE,benefit(s,worldOf(b),'upgrade')))}
export const initial=now=>({enterpriseLegacy:emptyLegacy(),credits:units(10),carry:0n,levels:{mine:1},research:[],claims:[],projects:{},last:now});
export const offlineCapSeconds=43200;
export function accrue(s,now,legacy=false,offline=false){const [r,d]=factors(s);const income=legacy?businesses.reduce((n,b)=>n+units(b.base)*BigInt(s.levels[b.id]||0),0n):s.previousModernization?businesses.reduce((n,b)=>n+calc(b,s.levels[b.id]||0,r,s.previousEconomy?100n:d,1),0n):total(s);const ms=BigInt(Math.min(Math.max(0,now-s.last),offline?legacyOffline(s)*1000:Infinity));let earned=s.carry||0n;if(!legacy&&!s.previousModernization&&s.personnel){let t=s.last,end=t+Number(ms);const cuts=Object.values(s.personnel).map(v=>v.active?.end).filter(x=>x>t&&x<end).sort((a,b)=>a-b);for(const stop of [...cuts,end]){earned+=total({...s,last:t})*BigInt(stop-t);t=stop}}else earned+=income*ms;return {...s,legacy:false,previousEconomy:false,previousModernization:false,credits:s.credits+earned/1000n,carry:earned%1000n,last:Math.max(now,s.last)}}
export function purchase(s,id){const i=businesses.findIndex(b=>b.id===id);if(i<0)return s;const b=businesses[i],l=s.levels[id]||0,p=cost(b,l,s);if(l>=1500||(!l&&i>0&&!s.levels[businesses[i-1].id])||s.credits<p)return s;return {...s,credits:s.credits-p,levels:{...s.levels,[id]:l+1}}}
export function quote(b,l,credits,quantity,s={}){if(!l)return {count:1,price:cost(b,l,s),valid:true};let price=0n,count=0,limit=quantity==='max'?1500:Number(quantity);while(count<limit&&l+count<1500){const next=price+cost(b,l+count,s);if(quantity==='max'&&next>credits)break;price=next;count++}return {count,price,valid:count>0&&(quantity==='max'||count===limit)}}
export function bulk(s,id,quantity){const b=businesses.find(b=>b.id===id);if(!b)return s;const l=s.levels[id]||0;if(!l)return purchase(s,id);const q=quote(b,l,s.credits,quantity,s);if(!q.valid||q.price>s.credits)return s;return {...s,credits:s.credits-q.price,levels:{...s.levels,[id]:l+q.count}}}
