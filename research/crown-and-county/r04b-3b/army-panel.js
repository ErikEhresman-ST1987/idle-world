import {TYPES,RECRUIT_CAP,MORALE_COST,recruitLimit,armySize,homeSoldiers,localSoldiers,moveReason,access,resolveMarches} from './regional-army.js';
import {neighbors} from './regional-ownership.js';
import {workforce} from './economy.js';
const title=x=>x[0].toUpperCase()+x.slice(1),ownerName=x=>({player:'Crown',builder:'Builder',merchant:'Merchant'})[x];
export function countyMilitary(s,id){const e=s.region.counties[id].economy,home=homeSoldiers(s.military,id),local=localSoldiers(s.military,id),forecast=structuredClone(s);resolveMarches(forecast);const next=localSoldiers(forecast.military,id);return '<p class="military-note">Population '+e.population+' includes '+home+' enlisted residents · Civilian workforce '+workforce(e,home).total+' · Troops here '+local+' · Army grain next turn (current orders) '+next+' before household rations</p>';}
export function armyPanel(s,county,btn,activeArmy,kind){
 const held=s.region.ownership.owners[county]==='player',q=recruitLimit(s,county,kind),all=s.military.armies.filter(a=>a.owner==='player'),at=all.filter(a=>a.county===county);
 let h='<h3>Armies at '+title(county)+'</h3>'+countyMilitary(s,county);
 const local=s.military.armies.filter(a=>a.county===county);
 h+=local.length?local.map(a=>'<div class="army-card"><strong>'+ownerName(a.owner)+' army '+a.id+' · '+armySize(a)+' soldiers</strong><p>'+a.companies.map(c=>title(c.type)).join(', ')+(a.destination?' · March to '+title(a.destination):'')+'</p>'+(a.owner==='player'?'<button data-army-select="'+a.id+'" aria-pressed="'+(a.id===activeArmy)+'">Manage army '+a.id+'</button>':'')+'</div>').join(''):'<p>No armies stationed here.</p>';
 if(held){
  const t=TYPES[kind],target=at.find(a=>a.id===activeArmy&&a.destination===null);
  h+='<h3>Recruit whole companies</h3><label>Company type <select id="company-kind">'+Object.keys(TYPES).map(k=>'<option value="'+k+'" '+(kind===k?'selected':'')+'>'+title(k)+'</option>').join('')+'</select></label><p>'+t.size+' soldiers and '+t.size+' '+t.gear+' sets per company · '+MORALE_COST+' morale per company. No gold cost.</p><p>Home enlistment '+q.soldiers+' / '+q.cap+' (20% of population) · '+q.gear+' equipment sets available.</p><label for="company-count">Companies to recruit: <output id="company-number">'+(q.max?1:0)+'</output></label><input id="company-count" type="range" min="'+(q.max?1:0)+'" max="'+q.max+'" value="'+(q.max?1:0)+'" step="1" '+(q.max?'':'disabled')+'><p id="recruit-cost">'+(q.max?t.size+' soldiers · '+t.size+' sets · −'+MORALE_COST+' morale':q.reason)+'</p>'+btn(target?'Recruit into army '+target.id:'Recruit new army','recruit','data-kind="'+kind+'" data-army="'+(target?.id??'')+'"',!q.max);
 }
 const a=at.find(a=>a.id===activeArmy);
 if(a){h+='<h3>Army '+a.id+' · '+armySize(a)+' soldiers</h3><p>Grain needed each turn: '+armySize(a)+'. '+(access(s,a.owner,a.county)?'Access permitted.':'Access ended; withdrawal required.')+'</p>';
 h+='<fieldset><legend>Choose whole companies</legend>'+a.companies.map(c=>'<label class="company-choice"><input type="checkbox" data-company-id="'+c.id+'" '+(a.destination?'disabled':'')+'> '+title(c.type)+' · '+TYPES[c.type].size+' soldiers · home '+title(c.home)+'</label>').join('')+'</fieldset>';
 h+=btn('Separate selected','split','data-army="'+a.id+'"',!!a.destination||a.companies.length<2)+btn('Discharge selected','demobilize','data-army="'+a.id+'"',!!a.destination)+'<p>Discharge only in each company’s home county. All equipment is returned. Cancel any march before reorganizing.</p>';
 h+=at.filter(b=>b.id!==a.id).map(b=>btn('Combine with army '+b.id,'merge','data-army="'+a.id+'" data-other="'+b.id+'"',!!a.destination||!!b.destination)).join('');
 h+='<h3>March orders</h3><p>One road per turn. Troops draw food at their destination after arrival. Independent counties allow peaceful passage; rival territory requires defense or alliance.</p>'+neighbors(a.county).map(to=>{const why=moveReason(s,a,to);return '<div class="line"><span>'+title(to)+' · '+s.region.counties[to].economy.resources.grain+' grain'+(why?'<br><small>'+why+'</small>':'')+'</span>'+btn(a.destination===to?'Ordered':'March','march','data-army="'+a.id+'" data-target="'+to+'"',!!why||a.destination===to)+'</div>'}).join('');
 if(a.destination)h+=btn('Cancel march','cancel-march','data-army="'+a.id+'"');
 }
 h+='<h3>Your armies across the region</h3>'+(all.length?all.map(a=>'<div class="line"><span>Army '+a.id+' · '+title(a.county)+' · '+armySize(a)+' soldiers</span><button data-army-locate="'+a.id+'">Locate</button></div>').join(''):'<p>No enlisted companies yet.</p>');
 return h;
}
export function militaryReport(s){const r=s.military.report;if(!r)return '<p>No military turn report yet.</p>';return '<h3>Army provisioning</h3>'+Object.entries(r.counties).filter(([,q])=>q.need||q.home).map(([id,q])=>'<p><b>'+title(id)+'</b> · '+q.used+'/'+q.need+' army grain issued'+(q.short?' · '+q.short+' unfed':'')+' · '+q.home+' residents enlisted · '+q.workers+' civilian workers</p>').join('')+r.events.map(x=>'<p>'+x+'</p>').join('');}
