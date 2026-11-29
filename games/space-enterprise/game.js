import {businesses,rate,cost,total,initial,accrue,quote,bulk} from './economy.js?v=S04';
// Build cards once so income ticks do not replace focused controls.
import {key,pack,unpack} from './save.js?v=S04';
let state=initial(Date.now()), blocked=false, lastWrite=0;
const status=()=>document.getElementById('save-status');
function warn(message){status().textContent=message}
function persist(){
 if(blocked)return false;
 try{localStorage.setItem(key,JSON.stringify(pack(state)));lastWrite=Date.now();warn('Progress saved on this device.');return true}
 catch(e){warn('Saving unavailable. Export a backup before leaving.');return false}
}
function reconcile(){state=accrue(state,Date.now())}
function welcome(seconds,earned){if(seconds<10)return;document.getElementById('away').textContent=Math.floor(seconds/60)+' min '+Math.floor(seconds%60)+' sec away';document.getElementById('earned').textContent='+'+Math.floor(earned).toLocaleString()+' credits';document.getElementById('welcome').hidden=false}
try{const raw=localStorage.getItem(key);if(raw){const old=unpack(JSON.parse(raw));state=accrue(old,Date.now());welcome((state.last-old.last)/1000,state.credits-old.credits)}persist()}catch(e){blocked=true;warn('Existing save could not be read. It has been preserved. Restore a backup or reset explicitly.')}

const el=id=>document.getElementById(id),fmt=n=>Math.floor(n).toLocaleString('en-US');
let quantity='1';const cards=new Map();
for(const button of document.querySelectorAll('[data-quantity]'))button.onclick=()=>{quantity=button.dataset.quantity;for(const b of document.querySelectorAll('[data-quantity]'))b.setAttribute('aria-pressed',String(b===button));render()};
for(const b of businesses){
 const card=document.createElement('section');card.className='business';card.hidden=true;
 card.innerHTML='<div class="heading"><h2></h2><span class="active"></span></div><p class="production"></p><button type="button"></button><p class="hint"></p>';
 card.querySelector('h2').textContent=b.name;
 const button=card.querySelector('button');
 button.addEventListener('click',()=>{if(blocked)return;state=bulk(accrue(state,Date.now()),b.id,quantity);persist();render()});
 el('businesses').append(card);cards.set(b.id,card);
}
function render(){
 el('credits').textContent=fmt(state.credits);el('income').textContent='+'+fmt(total(state))+' credits/sec';
 let revealed=false;
 for(const b of businesses){
  const level=state.levels[b.id]||0,card=cards.get(b.id),q=quote(b,level,state.credits,quantity),price=q.price;
  card.hidden=!level&&revealed;if(!level)revealed=true;
  card.querySelector('.active').textContent=level?'● Operating':'Next discovery';
  card.querySelector('.production').textContent=level?'Level '+level+' · '+fmt(rate(b,level))+' credits/sec':'Starts at '+fmt(b.base)+' credits/sec';
  const button=card.querySelector('button');button.textContent=(level?'Upgrade ×'+(quantity==='max'?q.count:quantity):'Build')+' · '+fmt(price)+' credits';button.disabled=blocked||(level&&!q.valid)||state.credits<price||!Number.isFinite(price);
  card.querySelector('.hint').textContent=level?'After upgrade: '+fmt(rate(b,level+(q.count||1)))+' credits/sec':'Adds a new facility to your outpost.';
  const building=el('building-'+b.id);if(building)building.hidden=!level;
 }
 el('district').hidden=!state.levels.fuel;
 // Decorative traffic follows ownership; no effect on production or saved state.
 el('traffic-cargo').hidden=!state.levels.cargo;
 el('traffic-spaceport').hidden=!state.levels.spaceport;
 el('traffic-trade').hidden=!state.levels.trade;
 el('scene').setAttribute('aria-label','Lunar outpost with '+businesses.filter(b=>state.levels[b.id]).map(b=>b.name).join(', '));
}
render();
setInterval(()=>{if(document.hidden||blocked)return;reconcile();render();if(Date.now()-lastWrite>=2000)persist()},200);
function checkpoint(){if(!blocked){reconcile();persist()}}
let hiddenAt=null;
document.addEventListener('visibilitychange',()=>{if(document.hidden){checkpoint();hiddenAt=state.last}else if(!blocked){const before=state.credits,old=hiddenAt??state.last;reconcile();welcome((state.last-old)/1000,state.credits-before);persist();render();hiddenAt=null}});
window.addEventListener('pagehide',checkpoint);
window.addEventListener('pageshow',e=>{if(e.persisted&&!blocked){try{const raw=localStorage.getItem(key);if(raw)state=unpack(JSON.parse(raw));reconcile();persist();render()}catch{blocked=true;warn('Save could not be read.')}}});
window.addEventListener('storage',e=>{if(e.key===key||e.key===null){blocked=true;warn('Another tab changed your save. Reload before continuing.');render()}});
el('continue').onclick=()=>el('welcome').hidden=true;
el('settings-toggle').onclick=()=>{el('settings').hidden=!el('settings').hidden;el('settings-toggle').setAttribute('aria-expanded',String(!el('settings').hidden))};
el('export').onclick=()=>{if(!blocked)checkpoint();const url=URL.createObjectURL(new Blob([JSON.stringify(pack(state),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='space-enterprise-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
el('import').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>1000000)throw Error('File too large');const next=unpack(JSON.parse(await file.text()));if(!confirm('Replace current progress with this backup?'))return;next.last=Date.now();localStorage.setItem(key,JSON.stringify(pack(next)));state=next;blocked=false;persist();render();el('welcome').hidden=true}catch(err){alert('Restore failed. Current progress was not replaced.')}finally{e.target.value=''}};
el('reset').onclick=()=>{if(!confirm('Reset Space Enterprise? All current progress will be lost.'))return;const next=initial(Date.now());try{localStorage.setItem(key,JSON.stringify(pack(next)));state=next;blocked=false;persist();render();el('welcome').hidden=true}catch{warn('Reset failed: storage unavailable.')}};

