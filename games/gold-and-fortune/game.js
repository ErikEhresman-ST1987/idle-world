import {KEY,sites,price,fresh,validate,load,save,travel,begin,settle,sell,equipment,jobs,stats,buy,work,destinations,exploration,explore} from './state.js?v=G03b';
import {scene} from './scenes.js?v=G03b';
const $=id=>document.getElementById(id);let state,blocked=false,shownLocation,room='street';
function fail(e){blocked=true;$('error').hidden=false;$('error').textContent='Save unavailable: '+e.message+'. Existing data has been preserved. Restore a valid backup to continue.';render()}
try{state=load(localStorage)}catch(e){state=fresh();fail(e)}
function commit(next){if(blocked||next===state)return;try{const current=localStorage.getItem(KEY);if(current!==lastRaw)throw Error('Save changed in another tab; reload');save(localStorage,next);lastRaw=JSON.stringify(next);state=next;render()}catch(e){fail(e)}}
let lastRaw;try{lastRaw=localStorage.getItem(KEY)}catch{}
function button(title,detail,fn){const b=document.createElement('button'),a=document.createElement('strong'),d=document.createElement('span');a.textContent=title;d.textContent=detail;b.append(a,d);b.disabled=blocked||!!state.pending;b.onclick=fn;return b}
function enter(next){if(blocked||state.pending)return;room=next;render()}
function render(){if(!state)return;$('cash').textContent='$'+(state.cash/100).toFixed(2);$('gold').textContent=state.gold;
const view=state.location!=='town'?state.location:state.pending?.kind==='job'?'job-'+state.pending.site:room==='street'?'town':room;
$('location').textContent=({creek:'Willow Creek',town:'Fortune Creek',store:'General Store',office:'Employment Office',buyer:'Gold Buyer'})[view]||destinations.find(d=>d.id===view)?.name||'Working in Fortune Creek';
if(shownLocation!==view){$('scene').innerHTML=scene(view);shownLocation=view;for(const hit of $('scene').querySelectorAll('[data-room]')){hit.onclick=()=>enter(hit.dataset.room);hit.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();enter(hit.dataset.room)}}}}
$('scene').classList.toggle('working',!!state.pending);$('message').textContent=state.last;$('stats').textContent='Pans completed: '+state.pans+' · Jobs completed: '+state.jobsDone+' · Explorations: '+state.explorations+' · Unique discoveries: '+state.discovered.length+' · Upgrades: '+(state.owned.map(id=>equipment.find(e=>e.id===id).name).join(', ')||'None');$('progress').hidden=!state.pending;const a=$('actions');a.replaceChildren();
const add=(title,detail,fn,disabled=false)=>{const b=button(title,detail,fn);b.disabled=b.disabled||disabled;a.append(b)};
const routes=()=>{for(const d of destinations)if(d.id!==state.location)add('Travel to '+d.name,d.description,()=>{room='street';commit(travel(state,d.id))})};
const back=()=>add('Return to town street','Visit other businesses',()=>enter('street'));
const talk=(name,line)=>add('Talk to '+name,'Local information',()=>commit({...state,last:name+': '+line}));
if(state.location==='creek'){for(const t of sites){const v=stats(state,t);add(t.name,v.ms/1000+' seconds · '+t.description,()=>commit(begin(state,t.id)))}routes()}
else if(state.location!=='town'){for(const a of exploration)add(a.name,a.ms/1000+' seconds · Wilderness discoveries',()=>commit(explore(state,a.id)));routes()}
else if(state.pending?.kind==='job'){add('Job in progress','Payment on completion',()=>{})}
else if(room==='store'){talk('Martha Bell','A good pan helps, but patience matters too. Try the river bend.');for(const e of equipment)add(e.name,(state.owned.includes(e.id)?'Owned':'$'+(e.cost/100).toFixed(2))+' · '+e.description,()=>commit(buy(state,e.id)),state.owned.includes(e.id)||state.cash<e.cost);back()}
else if(room==='office'){talk('Amos Reed','There is always work here. Folks say Eagle Pass hides old claims.');for(const j of jobs)add(j.name,j.ms/1000+' seconds · $'+(j.pay/100).toFixed(2),()=>commit(work(state,j.id)));back()}
else if(room==='buyer'){talk('Samuel Pike','I pay 65 cents a grain. Bring me whatever you find.');add('Sell gold','65¢ per grain · '+state.gold+' grains',()=>commit(sell(state)),!state.gold);back()}
else{add('Sell gold','65¢ per grain · '+state.gold+' grains',()=>commit(sell(state)),!state.gold);add('General Store','Equipment and Martha Bell',()=>enter('store'));add('Employment Office','Paid work and Amos Reed',()=>enter('office'));add('Gold Buyer','Visit Samuel Pike',()=>enter('buyer'));routes()}
$('backup').disabled=blocked}
function tick(){if(!state.pending||blocked)return;const p=state.pending,now=Date.now();$('progress').value=Math.max(0,Math.min(1,(now-p.start)/(p.end-p.start)));if(now>=p.end)commit(settle(state,now))}
$('backup').onclick=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='gold-and-fortune-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
$('restore').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>100000)throw Error('Backup too large');const next=validate(JSON.parse(await file.text()));if(!confirm('Replace your current Gold & Fortune progress?'))return;save(localStorage,next);lastRaw=JSON.stringify(next);state=next;room='street';blocked=false;$('error').hidden=true;render();tick()}catch(err){alert('Restore failed: '+err.message)}finally{e.target.value=''}};
render();tick();setInterval(tick,100);document.addEventListener('visibilitychange',tick);
if('serviceWorker'in navigator){navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>$('offline').textContent='Offline shell ready.').catch(()=> $('offline').textContent='Offline setup failed; try online again.')}
$('update').onclick=async()=>{try{const r=await navigator.serviceWorker.getRegistration();if(r){await r.update();if(r.installing){$('offline').textContent='Installing update; reopen after installation.';return}}location.reload()}catch(e){$('offline').textContent='Update unavailable; retry online.'}};
