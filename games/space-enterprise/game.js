import {fmt} from './format.js?v=X04b';
import {projects,stages,projectStage,projectPrice,projectRequirement,buildProject,projectBonus,researchPrice,units,businesses,rate,cost,total,initial,accrue,quote,bulk,milestones,multiplier,research,researchFactor,researchRequirement,engineeringDiscount,planetaryBonus,buyResearch,worlds,worldOf,worldAvailable,developmentFactor,developmentBonus,developmentMilestones,worldBonus,generation,generations,offlineCapSeconds} from './economy.js?v=X04b';
// Build cards once so income ticks do not replace focused controls.
import {key,pack,unpack} from './save.js?v=X04b';
import {contracts,contractStatus,contractReward,claimContract,logisticsBonus,commercialBonus} from './contracts.js?v=X04b';
let state=initial(Date.now()), blocked=false, lastWrite=0, away=document.hidden;
const status=()=>document.getElementById('save-status');
function warn(message){status().textContent=message}
function persist(){
 if(blocked)return false;
 try{localStorage.setItem(key,JSON.stringify(pack(state)));lastWrite=Date.now();warn('Progress saved on this device.');return true}
 catch(e){warn('Saving unavailable. Export a backup before leaving.');return false}
}
function reconcile(){state=accrue(state,Date.now())}
function duration(seconds){const n=Math.floor(seconds);return Math.floor(n/3600)+' hr '+Math.floor(n%3600/60)+' min '+n%60+' sec'}
function welcome(seconds,earned){if(seconds<10)return;document.getElementById('away').textContent='Time away: '+duration(seconds);document.getElementById('credited').textContent='Credited time: '+duration(Math.min(seconds,offlineCapSeconds));document.getElementById('cap-status').textContent=seconds>=offlineCapSeconds?'Maximum offline earnings reached.':'Offline earnings accumulate for up to 12 hours.';document.getElementById('earned').textContent='+'+fmt(earned)+' credits';document.getElementById('welcome').hidden=false}
function resume(){const old=state;state=accrue(old,Date.now(),old.legacy,true);away=false;welcome((state.last-old.last)/1000,state.credits-old.credits);persist()}
try{const raw=localStorage.getItem(key);if(raw){const old=unpack(JSON.parse(raw));state=accrue(old,Date.now(),old.legacy,true);welcome((state.last-old.last)/1000,state.credits-old.credits)}persist()}catch(e){blocked=true;warn('Existing save could not be read. It has been preserved. Restore a backup or reset explicitly.')}

const el=id=>document.getElementById(id);
let activeWorld='lunar',activeView='worlds',activeDivision='automation',activeFilter='available';
const divisionInfo={engineering:['Industrial Engineering','Reduce business upgrade costs.'],planetary:['Planetary Sciences','Improve production on individual worlds.'],logistics:['Commercial Logistics','Support future commercial contracts.'],exploration:['Exploration Sciences','Support future expeditions.'],construction:['Advanced Construction','Support future industrial construction and megaprojects.']};
function selectView(view){activeView=view;el('world-view').hidden=view!=='worlds';el('research').hidden=view!=='research';el('contracts').hidden=view!=='contracts';el('projects').hidden=view!=='projects';for(const b of document.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===view));render()}
function selectDivision(id){activeDivision=id;for(const b of document.querySelectorAll('[data-division]'))b.setAttribute('aria-pressed',String(b.dataset.division===id));el('automation-panel').hidden=!['automation','engineering','planetary','logistics','construction'].includes(id);el('division-preview').hidden=!el('automation-panel').hidden;el('research-heading').textContent=id==='automation'?'Advanced Automation':divisionInfo[id][0];if(!el('division-preview').hidden){el('division-title').textContent=divisionInfo[id][0];el('division-description').textContent=divisionInfo[id][1]}render()}
for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>selectView(b.dataset.view);
for(const b of document.querySelectorAll('[data-division]'))b.onclick=()=>selectDivision(b.dataset.division);
const worldButtons=new Map();
for(const w of worlds){const button=document.createElement('button');button.textContent=w.name;button.onclick=()=>{if(worldAvailable(state,w)){activeWorld=w.id;render()}};el('world-nav').append(button);worldButtons.set(w.id,button)}
let quantity='1';const cards=new Map();
for(const button of document.querySelectorAll('[data-quantity]'))button.onclick=()=>{quantity=button.dataset.quantity;for(const b of document.querySelectorAll('[data-quantity]'))b.setAttribute('aria-pressed',String(b===button));render()};
for(const b of businesses){
 const card=document.createElement('section');card.className='business';card.hidden=true;
 card.innerHTML='<div class="heading"><h2></h2><span class="active"></span></div><p class="production"></p><p class="generation"></p><button type="button"></button><p class="hint"></p><div class="milestone" hidden><p></p><progress max="100" value="0"></progress><small></small></div>';
 card.querySelector('h2').textContent=b.name;
 const button=card.querySelector('button');
 button.addEventListener('click',()=>{if(blocked)return;state=bulk(accrue(state,Date.now()),b.id,quantity);persist();render()});
 el('businesses').append(card);cards.set(b.id,card);
}
const researchCards=new Map();
for(const item of research){
 const card=document.createElement('section');card.className='business';
 card.innerHTML='<h3></h3><p></p><button type="button"></button><p class="hint"></p>';
 card.querySelector('h3').textContent=item.name;card.querySelector('p').textContent=item.project?'Unlocks '+projects.find(p=>p.id===item.project).name:item.commercial?'Total financial reward bonus: +'+item.commercial+'%':item.discount?'Total upgrade discount: '+item.discount+'%':item.planet?'Total world production bonus: +'+item.planet+'%':'+'+item.bonus+'% income across all businesses';
 card.querySelector('button').onclick=()=>{if(blocked)return;state=buyResearch(accrue(state,Date.now()),item.id);persist();render()};
 el('research-cards').append(card);researchCards.set(item.id,card);
}
const contractCards=new Map();
for(const c of contracts){const card=document.createElement('section');card.className='business contract-card';card.innerHTML='<small class="client"></small><h3></h3><p class="objective"></p><progress max="1" value="0"></progress><p class="progress-text"></p><p class="reward"></p><button type="button" >Claim reward</button>';card.querySelector('.client').textContent=c.client;card.querySelector('h3').textContent=c.name;card.querySelector('.objective').textContent=c.objective;card.querySelector('.reward').textContent='Reward: '+c.reward;card.querySelector('button').onclick=()=>{if(blocked)return;reconcile();state=claimContract(state,c.id);persist();render()};el('contract-cards').append(card);contractCards.set(c.id,card)}
function selectFilter(filter){activeFilter=filter;for(const b of document.querySelectorAll('[data-filter]'))b.setAttribute('aria-pressed',String(b.dataset.filter===filter));renderContracts()}
for(const b of document.querySelectorAll('[data-filter]'))b.onclick=()=>selectFilter(b.dataset.filter);
function renderContracts(){let shown=0,ready=0,discovered=0,completed=0;for(const c of contracts){const card=contractCards.get(c.id),status=contractStatus(state,c),p=c.progress(state);if(status!=='locked')discovered++;if(status==='ready')ready++;if(status==='completed')completed++;const visible=activeFilter==='available'?status!=='locked'&&status!=='completed':activeFilter==='ready'?status==='ready':status==='completed';card.hidden=!visible;if(!visible)continue;shown++;card.querySelector('progress').max=p.max;card.querySelector('progress').value=p.done;card.querySelector('progress').setAttribute('aria-label',c.objective);card.querySelector('.progress-text').textContent=p.done+'/'+p.max+' · '+(status==='completed'?'Reward claimed':status==='ready'?'Objective achieved':'In progress · No deadline');card.querySelector('.reward').textContent='Reward: '+(c.credits?(status==='completed'?'Financial reward claimed':fmt(contractReward(state,c))+' credits'):c.reward);card.querySelector('button').hidden=status!=='ready';card.querySelector('button').disabled=blocked}el('contract-bonus').textContent='Commercial enterprise bonus: +'+commercialBonus(state)+'% · '+worlds.map(w=>w.name+': +'+commercialBonus(state,w.id)+'%').join(' · ');el('contract-summary').textContent=discovered+'/'+contracts.length+' discovered · '+ready+' ready · '+completed+' claimed';el('contract-empty').hidden=shown>0;el('contract-empty').textContent=activeFilter==='completed'?'No claimed contracts yet.':activeFilter==='ready'?'No objectives ready to claim.':'No available contracts.'}
const projectArt={"habitat":["<ellipse cx=\"160\" cy=\"90\" rx=\"105\" ry=\"44\" fill=\"none\" stroke=\"#607c93\" stroke-width=\"15\"/>","<ellipse cx=\"160\" cy=\"90\" rx=\"105\" ry=\"44\" fill=\"none\" stroke=\"#b9d5df\" stroke-width=\"8\"/><path d=\"M55 90H265M160 46V134\" stroke=\"#819eb1\" stroke-width=\"8\"/>","<ellipse cx=\"160\" cy=\"90\" rx=\"105\" ry=\"44\" fill=\"none\" stroke=\"#7de1c5\" stroke-width=\"5\" stroke-dasharray=\"12 6\"/><ellipse cx=\"160\" cy=\"90\" rx=\"28\" ry=\"17\" fill=\"#d4e8ec\"/>"],"transport":["<path d=\"M35 105 285 65\" stroke=\"#69849a\" stroke-width=\"16\"/>","<path d=\"M50 75 110 65 135 90 75 100ZM185 54 245 44 270 69 210 79Z\" fill=\"#b3c6d2\" stroke=\"#527084\" stroke-width=\"4\"/><path d=\"M100 80 220 60\" stroke=\"#e0b86e\" stroke-width=\"5\"/>","<g class=\"motion-ship\"><path d=\"M120 115 145 100 180 110 145 125Z\" fill=\"#d4e4ec\"/><path d=\"M135 115 145 107 158 111Z\" fill=\"#69c7e8\"/></g>"],"station":["<path d=\"M160 35V135M85 90H235\" stroke=\"#829aaf\" stroke-width=\"12\"/>","<path d=\"M125 65 160 45 195 65V115L160 135 125 115Z\" fill=\"#b7c9d8\" stroke=\"#536f87\" stroke-width=\"4\"/><path d=\"M35 70H100V110H35ZM220 70H285V110H220Z\" fill=\"#325a89\" stroke=\"#91b9d4\" stroke-width=\"4\"/>","<g class=\"project-dish\"><path d=\"M140 55Q160 95 185 55\" fill=\"#d3e7ed\" stroke=\"#6c8ba4\" stroke-width=\"4\"/><path d=\"M162 74V48\" stroke=\"#8de7e2\" stroke-width=\"3\"/></g>"]};
const projectCards=new Map();
for(const p of projects){const card=document.createElement('section');card.className='business project-card';card.innerHTML='<h3></h3><svg viewBox="0 0 320 160" aria-hidden="true"><rect width="320" height="160" rx="10" fill="#142337"/><g fill="#b5d3e8"><circle cx="25" cy="25" r="1"/><circle cx="290" cy="35" r="2"/><circle cx="95" cy="15" r="1"/><circle cx="270" cy="135" r="1"/></g><g data-step="1"><ellipse cx="160" cy="90" rx="125" ry="60" fill="none" stroke="#58788d" stroke-dasharray="5 8"/></g>'+projectArt[p.id].map((a,i)=>'<g data-step="'+(i+2)+'">'+a+'</g>').join('')+'<g data-step="5"><circle class="motion-beacon" cx="160" cy="90" r="4" fill="#aaffdf"/></g></svg><p class="benefit"></p><progress max="5"></progress><p class="stage"></p><button type="button"></button><p class="hint"></p>';card.querySelector('h3').textContent=p.name;card.querySelector('.benefit').textContent=p.benefit;card.querySelector('button').onclick=()=>{if(blocked)return;reconcile();state=buildProject(state,p.id);persist();render()};el('project-cards').append(card);projectCards.set(p.id,card)}
function renderProjects(){el('project-summary').textContent=projects.filter(p=>projectStage(state,p.id)===5).length+'/3 commissioned · Production bonus +'+projectBonus(state)+'%';for(const p of projects){const card=projectCards.get(p.id),n=projectStage(state,p.id),req=projectRequirement(state,p),price=projectPrice(state,p),button=card.querySelector('button');for(const part of card.querySelectorAll('[data-step]'))part.style.display=Number(part.dataset.step)<=n?'':'none';card.querySelector('progress').value=n;card.querySelector('.stage').textContent=n===5?'Commissioned · Benefit active':n+'/5 stages completed · Next: '+stages[n];button.hidden=n===5;button.disabled=blocked||!!req||state.credits<price;button.textContent=n===5?'Complete':stages[n]+' · '+fmt(price)+' credits';card.querySelector('.hint').textContent=n===5?'Permanent operation.':req||'Total construction: '+fmt(units(p.price))+' credits';}}
function render(){
 el('credits').textContent=fmt(state.credits);el('income').textContent='+'+fmt(total(state))+' credits/sec';
 if(!worldAvailable(state,worlds.find(w=>w.id===activeWorld)))activeWorld='lunar';
 for(const w of worlds){const button=worldButtons.get(w.id);button.disabled=!worldAvailable(state,w);button.setAttribute('aria-pressed',String(w.id===activeWorld))}
 const locked=worlds.find(w=>!worldAvailable(state,w));
 el('world-hint').textContent=locked?locked.name+': build the '+businesses.find(b=>b.id===locked.requires).name+' and hold '+fmt(units(businesses.find(b=>b.id===locked.first).unlock))+' credits.':'Travel is free. All worlds keep earning.';
 el('world-title').textContent=activeView==='projects'?'Enterprise Megaprojects':activeView==='contracts'?'Commercial Contracts':activeView==='research'?'Research Center':worlds.find(w=>w.id===activeWorld).name;
 for(const w of worlds){const scene=el(w.id==='lunar'?'scene':w.id+'-scene');scene.hidden=activeWorld!==w.id;scene.setAttribute('aria-label',w.name+' outpost with '+businesses.filter(b=>worldOf(b)===w.id&&state.levels[b.id]).map(b=>b.name).join(', '))}
 let revealed=false;
 for(const b of businesses){
  const level=state.levels[b.id]||0,card=cards.get(b.id),q=quote(b,level,state.credits,quantity,state),price=q.price;
  const visibleWorld=worldOf(b)===activeWorld;
  card.hidden=!visibleWorld||(!level&&revealed);if(visibleWorld&&!level)revealed=true;
  card.querySelector('.active').textContent=level?'● Operating':'Next discovery';
  card.querySelector('.production').textContent=level?'Level '+level+' · '+fmt(rate(b,level,state))+' credits/sec':'Starts at '+fmt(rate(b,1,state))+' credits/sec';
  const gen=generation(level),nextGen=generations.find(x=>x.level>level);
  card.querySelector('.generation').textContent=level?gen.name+' technology · ×'+gen.factor+(nextGen?' · '+nextGen.name+' at level '+nextGen.level:' · Highest generation'):'Original technology';
  card.dataset.generation=gen.name.toLowerCase();
  const projected={...state,levels:{...state.levels,[b.id]:level+q.count}};
  const button=card.querySelector('button');button.textContent=(level?'Upgrade ×'+(quantity==='max'?q.count:quantity):'Build')+' · '+fmt(price)+' credits';button.disabled=blocked||(level&&!q.valid)||state.credits<price;
  card.querySelector('.hint').textContent=level&&!q.valid?'Select an affordable upgrade quantity.':level?'After upgrade: '+fmt(rate(b,level+(q.count||1),projected))+' credits/sec'+' · Enterprise income +' +fmt(total(projected)-total(state))+'/sec':'Adds a new facility to your outpost.';
  const m=card.querySelector('.milestone'),next=milestones.find(([n])=>n>level);
  m.hidden=!level;m.querySelector('p').textContent='Production milestone: ×'+multiplier(level);
  m.querySelector('progress').value=next?100*level/next[0]:100;
  m.querySelector('progress').setAttribute('aria-label',next?'Progress toward level '+next[0]:'All milestones achieved');
  const devNext=developmentMilestones.find(([n])=>n>level);
  m.querySelector('small').textContent=(next?'Level '+level+' / '+next[0]+' · Next reward ×'+next[1]:'All milestones achieved')+' · Development +'+developmentBonus(level)+'%'+(devNext?' · Next +'+devNext[1]+'% at '+devNext[0]:'');
  const building=el('building-'+b.id);if(building){building.hidden=!level;building.dataset.generation=gen.name.toLowerCase();}
 }
 el('development-factor').textContent='Enterprise development: +'+Math.round((developmentFactor(state)-1)*100)+'%';
 el('world-development').textContent=worlds.map(w=>w.name+' collective bonus: +'+worldBonus(state,w)+'%').join(' · ');
 el('research-factor').textContent=activeDivision==='construction'?'Unlock permanent infrastructure projects.':activeDivision==='logistics'?'Financial reward bonus: +'+logisticsBonus(state)+'%':activeDivision==='engineering'?'Current upgrade discount: '+engineeringDiscount(state)+'%':activeDivision==='planetary'?worlds.map(w=>w.name+': +'+planetaryBonus(state,w.id)+'%').join(' · '):'Research income bonus: +'+Math.round((researchFactor(state)-1)*100)+'%';
 for(const item of research){const card=researchCards.get(item.id),button=card.querySelector('button'),owned=state.research.includes(item.id),req=researchRequirement(state,item);card.hidden=(item.division||'automation')!==activeDivision;button.textContent=owned?'Researched':'Research · '+fmt(researchPrice(state,item))+' credits';button.disabled=blocked||owned||!!req||state.credits<researchPrice(state,item);card.querySelector('.hint').textContent=owned?(item.project?'Project unlocked.':'Permanent benefit active.'):req|| (state.credits<researchPrice(state,item)?'Insufficient credits.':'Available to research.')}
 if(activeView==='contracts')renderContracts();if(activeView==='projects')renderProjects();
 el('district').hidden=activeWorld!=='lunar'||!state.levels.fuel;
 // Decorative traffic follows ownership; no effect on production or saved state.
 el('traffic-cargo').hidden=!state.levels.cargo;
 el('traffic-spaceport').hidden=!state.levels.spaceport;
 el('traffic-trade').hidden=!state.levels.trade;
 el('ocean-vessel').hidden=!state.levels.oceantrade;
 el('ice-vessel').hidden=!state.levels.polartrade;
 el('scene').setAttribute('aria-label','Lunar outpost with '+businesses.filter(b=>worldOf(b)==='lunar'&&state.levels[b.id]).map(b=>b.name).join(', '));
}
render();
setInterval(()=>{if(document.hidden||blocked)return;if(away)resume();else reconcile();render();if(Date.now()-lastWrite>=2000)persist()},200);
function checkpoint(){if(!blocked&&!away){reconcile();persist()}}
function suspend(){if(!blocked&&!away){checkpoint();away=true}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();else if(!blocked&&away){resume();render()}});
window.addEventListener('pagehide',suspend);
window.addEventListener('pageshow',e=>{if(e.persisted&&!blocked){try{const raw=localStorage.getItem(key);if(raw)state=unpack(JSON.parse(raw));if(!document.hidden&&away)resume();render()}catch{blocked=true;warn('Save could not be read.')}}});
window.addEventListener('storage',e=>{if(e.key===key||e.key===null){blocked=true;warn('Another tab changed your save. Reload before continuing.');render()}});
el('continue').onclick=()=>el('welcome').hidden=true;
el('settings-toggle').onclick=()=>{el('settings').hidden=!el('settings').hidden;el('settings-toggle').setAttribute('aria-expanded',String(!el('settings').hidden))};
el('export').onclick=()=>{if(!blocked)checkpoint();const url=URL.createObjectURL(new Blob([JSON.stringify(pack(state),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='space-enterprise-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
el('import').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>1000000)throw Error('File too large');const next=unpack(JSON.parse(await file.text()));if(!confirm('Replace current progress with this backup?'))return;next.last=Date.now();localStorage.setItem(key,JSON.stringify(pack(next)));state=next;away=document.hidden;activeWorld='lunar';blocked=false;selectFilter('available');selectDivision('automation');selectView('worlds');persist();render();el('welcome').hidden=true}catch(err){alert('Restore failed. Current progress was not replaced.')}finally{e.target.value=''}};
el('reset').onclick=()=>{if(!confirm('Reset Space Enterprise? All current progress will be lost.'))return;const next=initial(Date.now());try{localStorage.setItem(key,JSON.stringify(pack(next)));state=next;away=document.hidden;activeWorld='lunar';blocked=false;selectFilter('available');selectDivision('automation');selectView('worlds');persist();render();el('welcome').hidden=true}catch{warn('Reset failed: storage unavailable.')}};

