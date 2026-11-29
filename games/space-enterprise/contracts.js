// X02b: read-only objective registry; no rewards or saved claims yet.
const worlds=[['lunar','Lunar Colony',['mine','solar','refinery','water','cargo','fuel','manufacturing','spaceport','shipyard','trade']],['desert','Desert World',['survey','crystal','thermal','materials','deserttrade']],['ocean','Ocean World',['oceansurvey','marine','tidal','aquatic','oceantrade']],['ice','Ice World',['polar','cryomine','geo','cryotech','polartrade']]];
export const contracts=[];
const level=(ids,n)=>s=>({done:ids.filter(id=>(s.levels[id]||0)>=n).length,max:ids.length});
const tech=ids=>s=>({done:ids.filter(id=>s.research.includes(id)).length,max:ids.length});
for(const [w,name,ids] of worlds)for(const [n,bonus] of [[1,0],[10,0],[25,5],[50,0],[75,5],[100,10]])contracts.push({id:w+n,name:name+' '+(n===1?'Infrastructure':'Development '+n),client:name+' Development Authority',objective:n===1?'Construct all '+ids.length+' facilities':'Reach level '+n+' at all '+ids.length+' facilities',reward:bonus?'+'+bonus+'% '+name+' production':'Credits — amount pending',visible:s=>!!s.levels[ids[0]],progress:level(ids,n)});
const all=worlds.flatMap(w=>w[2]),trade=worlds.map(w=>w[2].at(-1));
const add=(id,name,objective,reward,progress,visible=()=>true)=>contracts.push({id,name,client:'Interstellar Commerce Guild',objective,reward,progress,visible});
add('mine100','Foundation of Industry','Mineral Mine level 100','+5% Lunar production',level(['mine'],100));
add('mine150','Industrial Legacy','Mineral Mine level 150','Credits — amount pending',level(['mine'],150));
add('frontier','Frontier Expansion','Construct all 25 original facilities','Credits — amount pending',level(all,1));
for(const [n,b,name] of [[25,2,'Commercial Network'],[50,3,'Interstellar Trade Alliance'],[100,5,'Galactic Commerce']])add('trade'+n,name,'All four original trade facilities at level '+n,'+'+b+'% enterprise production',level(trade,n));
const legacy=['automation','optimization','quantum','logistics'],eng=Array.from({length:5},(_,i)=>'eng'+(i+1)),auto=[...legacy,...Array.from({length:4},(_,i)=>'auto'+(i+1))],planet=worlds.flatMap(w=>[1,2,3].map(i=>w[0]+'-research'+i));
add('legacy','Research Pioneer','Own original four research technologies','Credits — amount pending',tech(legacy));
add('engineering','Engineering Excellence','Complete five Engineering technologies','Credits — amount pending',tech(eng));
add('automation','Autonomous Enterprise','Complete eight Automation technologies','+5% enterprise production',tech(auto));
add('planet','Planetary Science Initiative','Complete twelve Planetary technologies','Credits — amount pending',tech(planet));
add('quantum','Quantum Enterprise','All 25 original businesses at level 100','+5% enterprise production',level(all,100));
add('excellence','Commercial Excellence','Claim all 35 other initial contracts','+5% enterprise production',()=>({done:0,max:35}));
export function contractStatus(s,c){const p=c.progress(s);return !c.visible(s)?'locked':p.done===p.max?'ready':'available'}
