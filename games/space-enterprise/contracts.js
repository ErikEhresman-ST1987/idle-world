import {legacyRewardFactor} from './legacy.js?v=ER02';
import {benefit} from './personnel.js?v=ER02';
// X02b: contract registry and exact rewards.
const worlds=[['lunar','Lunar Colony',['mine','solar','refinery','water','cargo','fuel','manufacturing','spaceport','shipyard','trade']],['desert','Desert World',['survey','crystal','thermal','materials','deserttrade']],['ocean','Ocean World',['oceansurvey','marine','tidal','aquatic','oceantrade']],['ice','Ice World',['polar','cryomine','geo','cryotech','polartrade']]];
export const contracts=[];
const level=(ids,n)=>s=>({done:ids.filter(id=>(s.levels[id]||0)>=n).length,max:ids.length});
const tech=ids=>s=>({done:ids.filter(id=>s.research.includes(id)).length,max:ids.length});
for(const [w,name,ids] of worlds)for(const [n,bonus] of [[1,0],[10,0],[25,5],[50,0],[75,5],[100,10]])contracts.push({id:w+n,name:name+' '+(n===1?'Infrastructure':'Development '+n),client:name+' Development Authority',objective:n===1?'Construct all '+ids.length+' facilities':'Reach level '+n+' at all '+ids.length+' facilities',reward:bonus?'+'+bonus+'% '+name+' production':'Credits — amount pending',visible:s=>!!s.levels[ids[0]],progress:level(ids,n)});
const all=worlds.flatMap(w=>w[2]),trade=worlds.map(w=>w[2].at(-1));
const add=(id,name,objective,reward,progress,visible=()=>true)=>contracts.push({id,name,client:'Interstellar Commerce Guild',objective,reward,progress,visible});
add('mine100','Foundation of Industry','Mineral Mine level 100','+5% Lunar production',s=>({done:Math.min(100,s.levels.mine||0),max:100}));
add('mine150','Industrial Legacy','Mineral Mine level 150','Credits — amount pending',s=>({done:Math.min(150,s.levels.mine||0),max:150}));
add('frontier','Frontier Expansion','Construct all 25 original facilities','Credits — amount pending',level(all,1));
for(const [n,b,name] of [[25,2,'Commercial Network'],[50,3,'Interstellar Trade Alliance'],[100,5,'Galactic Commerce']])add('trade'+n,name,'All four original trade facilities at level '+n,'+'+b+'% enterprise production',level(trade,n));
const legacy=['automation','optimization','quantum','logistics'],eng=Array.from({length:5},(_,i)=>'eng'+(i+1)),auto=[...legacy,...Array.from({length:4},(_,i)=>'auto'+(i+1))],planet=worlds.flatMap(w=>[1,2,3].map(i=>w[0]+'-research'+i));
add('legacy','Research Pioneer','Own original four research technologies','Credits — amount pending',tech(legacy));
add('engineering','Engineering Excellence','Complete five Engineering technologies','Credits — amount pending',tech(eng));
add('automation','Autonomous Enterprise','Complete eight Automation technologies','+5% enterprise production',tech(auto));
add('planet','Planetary Science Initiative','Complete twelve Planetary technologies','Credits — amount pending',tech(planet));
add('quantum','Quantum Enterprise','All 25 original businesses at level 100','+5% enterprise production',level(all,100));
add('excellence','Commercial Excellence','Claim all 35 other initial contracts','+5% enterprise production',s=>({done:contracts.filter(c=>c.id!=='excellence'&&(s.claims||[]).includes(c.id)).length,max:35}));
const originalOtherIds=contracts.filter(c=>c.id!=='excellence').map(c=>c.id);
contracts.find(c=>c.id==='excellence').progress=s=>({done:originalOtherIds.filter(id=>(s.claims||[]).includes(id)).length,max:35});
const industrialIds=["precision","robotics","starship","orbital","industrialtrade"];
for(const [n,bonus] of [[1,0],[10,0],[25,5],[50,0],[75,5],[100,10]])contracts.push({id:'industrial'+n,name:'Industrial Production World '+(n===1?'Infrastructure':'Development '+n),client:'Industrial Development Authority',objective:n===1?'Construct all 5 facilities':'Reach level '+n+' at all 5 facilities',reward:bonus?'+'+bonus+'% Industrial production':'Credits',visible:s=>!!s.levels.precision,progress:level(industrialIds,n)});
export function contractStatus(s,c){if((s.claims||[]).includes(c.id))return 'completed';const p=c.progress(s);return !c.visible(s)?'locked':p.done===p.max?'ready':'available'}

const bases={lunar:75000000n,desert:300000000000n,ocean:90000000000000000n,ice:275000000000000000000n,industrial:600n*10n**24n};
const special={mine150:10n**21n,frontier:275n*10n**18n,legacy:10n**8n,engineering:10n**22n,planet:3n*10n**25n};
for(const c of contracts){const m=c.id.match(/^(lunar|desert|ocean|ice|industrial)(1|10|25|50|75|100)$/);c.world=m?m[1]:c.id==='mine100'?'lunar':null;c.bonus=Number(c.reward.match(/^\+(\d+)%/)?.[1]||0);c.credits=m?bases[m[1]]*({1:1n,10:5n,50:1000n}[m[2]]||0n):special[c.id]||0n}
export const logisticsBonus=s=>Math.max(0,...[1,2,3].filter(i=>(s.research||[]).includes('commercial'+i)).map(i=>i*10));
export const contractReward=(s,c)=>legacyRewardFactor(s,'commercial',c.credits*1000000n*BigInt(100+logisticsBonus(s))*BigInt(100+benefit(s,c.world,'commercial'))/10000n);
export const commercialBonus=(s,w=null)=>contracts.reduce((n,c)=>n+(c.world===w&&(s.claims||[]).includes(c.id)?c.bonus:0),0);
export function claimContract(s,id){const c=contracts.find(c=>c.id===id);if(!c||contractStatus(s,c)!=='ready')return s;return {...s,credits:s.credits+contractReward(s,c),claims:[...(s.claims||[]),id]}}

for(const [w,name,ids,base] of [["biological","Biological World",["biofarm","botanical","pharma","biomaterials","biotrade"],1800000000000000000000000000000n],["volcanic","Volcanic World",["volcgeo","magma","thermalref","alloy","volctrade"],5400000000000000000000000000000000n],["atmospheric","Atmospheric World",["atmosharvest","gasref","exoticfuel","floatship","atmostrade"],16200000000000000000000000000000000000n],["crystalline","Crystalline World",["crystalmine","crystalref","photonics","quantumcompute","crystaltrade"],48600000000000000000000000000000000000000n],["galactic","Galactic Commercial Hub",["galfreight","galcomms","galfinance","galhq","galexchange"],145800000000000000000000000000000000000000000n]])for(const [n,bonus] of [[1,0],[10,0],[25,5],[50,0],[75,5],[100,10]])contracts.push({id:w+n,world:w,bonus,credits:base*({1:1n,10:5n,50:1000n}[n]||0n),name:name+' '+(n===1?'Infrastructure':'Development '+n),client:name+' Development Authority',objective:n===1?'Construct all 5 facilities':'Reach level '+n+' at all 5 facilities',reward:bonus?'+'+bonus+'% '+name+' production':'Credits',visible:s=>!!s.levels[ids[0]],progress:level(ids,n)});
