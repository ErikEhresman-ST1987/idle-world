import {businesses,rate,cost,total,initial,accrue,purchase} from './economy.js?v=S02';
// Build cards once so income ticks do not replace focused controls.
let state=initial(performance.now());
const el=id=>document.getElementById(id),fmt=n=>Math.floor(n).toLocaleString('en-US');
const cards=new Map();
for(const b of businesses){
 const card=document.createElement('section');card.className='business';card.hidden=true;
 card.innerHTML='<div class="heading"><h2></h2><span class="active"></span></div><p class="production"></p><button type="button"></button><p class="hint"></p>';
 card.querySelector('h2').textContent=b.name;
 const button=card.querySelector('button');
 button.addEventListener('click',()=>{state=purchase(accrue(state,performance.now()),b.id);render()});
 el('businesses').append(card);cards.set(b.id,card);
}
function render(){
 el('credits').textContent=fmt(state.credits);el('income').textContent='+'+fmt(total(state))+' credits/sec';
 let revealed=false;
 for(const b of businesses){
  const level=state.levels[b.id]||0,card=cards.get(b.id),price=cost(b,level);
  card.hidden=!level&&revealed;if(!level)revealed=true;
  card.querySelector('.active').textContent=level?'● Operating':'Next discovery';
  card.querySelector('.production').textContent=level?'Level '+level+' · '+fmt(rate(b,level))+' credits/sec':'Starts at '+fmt(b.base)+' credits/sec';
  const button=card.querySelector('button');button.textContent=(level?'Upgrade':'Build')+' · '+fmt(price)+' credits';button.disabled=state.credits<price||!Number.isFinite(price);
  card.querySelector('.hint').textContent=level?'Next level: '+fmt(rate(b,level+1))+' credits/sec':'Adds a new facility to your outpost.';
  const building=el('building-'+b.id);if(building)building.hidden=!level;
 }
 el('scene').setAttribute('aria-label','Lunar outpost with '+businesses.filter(b=>state.levels[b.id]).map(b=>b.name).join(', '));
}
render();setInterval(()=>{state=accrue(state,performance.now());render()},200);
