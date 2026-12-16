import {districts,facilities,KEY,places,jobs,encounters,route,HOUR,SCALE,upgrades,shipCapacity,eligible,quote,MARS_COST,marsModules,charterRoutes} from './definitions.js?v=T04';
import {fresh,construct,expand,foundMars,buildMars,charter} from './colony.js?v=T04';
import {derive,reconcile,marsStats} from './economy.js?v=T04';
import {read,write,migrate,validate} from './save.js?v=T04';
import {scene,mapScene,destinationScene,encounterScene,marsScene} from './scenes.js?v=T04';
import {offers,accept,cancel,travelInfo,travel,resolve,deliver,discover,marketOffers,upgrade} from './adventure.js?v=T04';
import {setupOffline} from './offline-registration.js?v=T04';
const $=id=>document.getElementById(id);
let s=fresh(),raw=null,blocked=false,view="colony",selected="overview",colonyFocus="lunar",target="orbit",away=document.hidden,loaded=false;
const number=n=>Number(n).toLocaleString(undefined,{maximumFractionDigits:1});
const money=x=>{const n=BigInt(x);return (n/SCALE).toLocaleString()+(n%SCALE>=100000n?"."+String(n%SCALE/100000n):"")+" cr"};
const timeLabel=ms=>number(ms/HOUR)+" game h";
function status(t,error=false){$("status").textContent=t;$("status").classList.toggle("error",error)}
function fail(e){blocked=true;status(e.message+" — export backup or reload.",true);render();return false}
function writeNext(next,options={}){
 if(blocked)return false;
 try{raw=write(next,raw,options);s=next;loaded=true;return true}catch(e){return fail(e)}
}
function commit(next,message){
 if(!next){status("This action is not available.",true);return false}
 const nextWithAnchor={...next,last:Math.max(next.last,Date.now())};
 if(!writeNext(nextWithAnchor))return false;
 status(message);render();return true;
}
function heartbeat(){
 if(blocked||away)return false;
 const now=Math.max(s.last,Date.now());return now===s.last||writeNext({...s,last:now});
}
function returnToGame(){
 if(blocked||!away)return;
 away=false;
 const start=BigInt(s.credits),r=reconcile(s,Date.now());
 if(writeNext(r.state)){
  if(r.elapsed>=60000||r.skipped)status("Offline: "+timeLabel(r.elapsed)+" · "+money(BigInt(s.credits)-start)+" earned"+(r.skipped?" · time capped or curtailed to protect funds.":"."));
  render()
 }
}
try{
 raw=read();
 if(raw===null){writeNext(s)}
 else{
  const old=JSON.parse(raw),v=migrate(old);
  const before=BigInt(v.credits),r=reconcile(v,Date.now());
  if(writeNext(r.state,{preserve:old.schema<4})){
   if(old.schema<4)status("Your existing colony and adventure have been preserved. Enterprise opportunities are ready.");
   else if(r.elapsed>=60000||r.skipped)status("Offline: "+timeLabel(r.elapsed)+" · "+money(BigInt(s.credits)-before)+" earned"+(r.skipped?" · time capped or curtailed.":"."));
  }
 }
}catch(e){blocked=true;status(e.message+" — restore a valid backup or explicitly reset. Your stored save has not been replaced.",true)}
function button(label,action,value,disabled=false,extra=""){
 return '<button '+(disabled?'disabled ':'')+'data-action="'+action+'"'+(value!==undefined?' data-value="'+value+'"':'')+' '+extra+'>'+label+'</button>';
}
function panel(content,extra=""){return '<section class="panel '+extra+'">'+content+'</section>'}
function summary(){
 const d=derive(s);
 $("summary").innerHTML='<div><small>Credits</small><strong>'+money(s.credits)+'</strong></div><div><small>Enterprise net / h</small><strong>'+(d.recovery?"Paused":(d.net>=0?"+":"")+number(d.net)+" cr")+'</strong></div><div class="location"><small>Ship location</small><strong>'+places[s.location].name+'</strong></div>';
 $("navigation").innerHTML=[["colony","Colony"],["travel","Travel"],["jobs","Jobs"],["log","Discoveries"],["enterprise","Enterprise"]].map(([id,label])=>button(label,"view",id,!!s.pending,'aria-pressed="'+(view===id)+'"')).join("");
}
function colonySwitch(){return '<nav class="colony-switch" aria-label="Colonies">'+button("Lunar Colony","colonyFocus","lunar",false,'aria-pressed="'+(colonyFocus==="lunar")+'"')+button("Ares Haven · Mars","colonyFocus","mars",false,'aria-pressed="'+(colonyFocus==="mars")+'"')+'</nav>'}
function marsView(){
 const local=s.location==="mars",d=marsStats(s);
 if(!s.mars)return colonySwitch()+'<h2>Ares Haven · Mars</h2><div class="scene-frame">'+destinationScene("mars")+'</div>'+panel('<h3>Establish a frontier colony</h3><p>Complete the Ares site charter from Meridian Station, then invest '+MARS_COST+' cr in a habitat, solar array and extraction module.</p>'+button("Found Mars colony · "+MARS_COST+" cr","foundMars",undefined,blocked||!local||!!s.mission||!s.discoveries.includes("ares")||BigInt(s.credits)<BigInt(MARS_COST)*SCALE,'class="primary"')+(!local?button("Open navigation","view","travel"):""));
 const stats=[["Workforce",d.workers+" / "+d.workforce],["Power",d.pd+" / "+d.power],["Water",d.wd+" / "+d.water],["Concentrates / h",number(d.ore)],["Produce / h",number(d.produce)],["Net / h",number(d.net)+" cr"]];
 return colonySwitch()+'<h2>Ares Haven · Mars</h2><section id="stats">'+stats.map(([k,v])=>'<div><small>'+k+'</small><strong>'+v+'</strong></div>').join("")+'</section><p class="muted">'+(local?((d.workers>d.workforce?"Workforce shortage. ":"")+(d.pd>d.power?"Power shortage. ":"")+(d.wd>d.water?"Water shortage. ":"")||"Operations balanced."):"Remote overview · visit Mars to construct.")+'</p><div class="scene-frame">'+marsScene(s)+'</div>'+panel('<h3>Colony modules</h3>'+Object.entries(marsModules).map(([k,m])=>'<div class="upgrade"><strong>'+m.name+' · '+s.mars[k]+'/4</strong><p>'+m.description+'</p>'+button(s.mars[k]>=4?"Maximum level":"Build · "+m.cost+" cr","buildMars",k,blocked||!local||s.mars[k]>=4||m.unlock&&!s.discoveries.includes(m.unlock)||BigInt(s.credits)<BigInt(m.cost)*SCALE)+'</div>').join(""));
}
function colony(){
 if(colonyFocus==="mars")return marsView();
 const d=derive(s),home=s.location==="lunar"&&!s.pending;
 const stats=[["Population",number(d.population)+" / "+d.housing],["Jobs",number(Math.min(d.population,d.jobs))+" / "+d.jobs],["Power",number(d.pd)+" / "+d.power],["Water",number(d.wd)+" / "+d.water],["Ore / h",number(d.ore)],["Refined / h",number(d.exportRefined)],["Components / h",number(d.components)],["Revenue / h",number(d.revenue)],["Expenses / h",number(d.expenses)]];
 const tabs=[["overview","Overview"],...Object.entries(districts)].map(([k,v])=>button(v,"district",k,false,'aria-pressed="'+(selected===k)+'"')).join("");
 let build=selected==="overview"?'<p>Select a district to construct facilities. Your operations advance during jobs and exploration.</p>':Object.entries(facilities).filter(([,f])=>f.district===selected).map(([k,f])=>{const locked=f.unlock&&!s.discoveries.includes(f.unlock),full=s.slots.filter(x=>facilities[x.type].district===selected).length>=s.capacity[selected];return button(f.name+' · '+f.cost+' cr<small>'+(locked?"Discover matching technology to unlock":f.description)+'</small>',"construct",k,blocked||!home||locked||full||BigInt(s.credits)<BigInt(f.cost)*SCALE)}).join("")+button(s.capacity[selected]>=8?"Maximum district capacity":"Expand district · "+s.capacity[selected]*300+" cr","expand",selected,blocked||!home||s.capacity[selected]>=8||BigInt(s.credits)<BigInt(s.capacity[selected]*300)*SCALE)+'<p>Slots: '+s.slots.filter(x=>facilities[x.type].district===selected).length+' / '+s.capacity[selected]+'</p>';
 const opportunity=s.mission?'<strong>Active assignment:</strong> '+jobs[s.mission.key].name+' · '+places[jobs[s.mission.key].to].name:'<strong>Ready for adventure</strong><p>Take a commercial assignment or investigate the outpost’s signal.</p>';
 return colonySwitch()+'<h2>Lunar Colony</h2><section id="stats">'+stats.map(([k,v])=>'<div><small>'+k+'</small><strong>'+v+'</strong></div>').join("")+'</section><p id="detail">'+(d.recovery?"Conservation mode: operations paused until you earn funds.":(d.utility<1?"Utility shortage. ":"")+(d.labor<1?"Labor shortage. ":"")+(d.utility===1&&d.labor===1?"Operations balanced.":""))+'</p><div id="scene">'+scene(s,selected)+'</div><nav id="tabs" aria-label="Districts">'+tabs+'</nav>'+(!home?'<p class="muted">Remote overview. Return to the Lunar Colony to construct.</p>':'')+'<section id="build">'+build+'</section>'+panel(opportunity+'<div class="actions">'+button("View jobs","view","jobs",false,'class="primary"')+button("Open travel map","view","travel")+'</div>');
}
function targetCard(id){
 const p=places[id],info=travelInfo(s,id),r=route(s.location,id);
 if(id===s.location)return panel('<h3>'+p.name+' · Current location</h3><p>'+p.description+'</p>'+(id==="signal"?button("Investigate installation","view","jobs"):button("View local jobs","view","jobs")));
 let note=!r?"No direct route from here. Select a connected port.":r.range&&!s.upgrades.includes("range")?"Interplanetary drive required. Install it at Lunar Colony or Meridian Station.":s.mission?"Finish or cancel your assignment before changing course.":"";
 let act=info?button(info.kind==="job"?"Depart with assignment":info.kind==="explore"?"Investigate signal":"Take port shuttle","travel",id,blocked,'class="primary"'):"";
 if(info)note=info.kind==="transfer"?"Free repositioning · no colony production time or reward.":info.hours+" game hours · colony operates during flight · no upfront fee.";
 return panel('<h3>'+p.name+'</h3><p>'+p.description+'</p><p class="muted">'+note+'</p>'+act);
}
function travelView(){
 const pins=Object.entries(places).map(([id,p],i)=>'<button class="map-pin" style="left:'+(p.x/360*100)+'%;top:'+(p.y/440*100)+'%" data-action="target" data-value="'+id+'" aria-label="'+p.name+'" aria-pressed="'+(target===id)+'" '+(s.location===id?'aria-current="location"':'')+'>'+["⌂","◉","◇","?","●","❄"][i]+'<span class="pin-label">'+(id==="signal"&&s.signalVisited?"Research site":id==="mars"?"Ares · Mars":id==="europa"?"Pelagic · Europa":p.name)+'</span></button>').join("");
 return '<h2>Navigation</h2><div class="travel-map">'+mapScene(s)+pins+'</div><p class="muted">Select a destination. Paid assignments and exploration advance colony time; port shuttles reposition without earnings.</p>'+targetCard(target);
}
function missionPanel(){
 if(!s.mission)return "";
 const j=jobs[s.mission.key],arrived=s.mission.stage==="arrived",q=quote(s,j);
 return panel('<h3>'+j.name+'</h3><p>'+places[j.from].name+' → '+places[j.to].name+'</p><p>Cargo: '+j.units+' · '+j.cargo+'</p><p class="reward">'+(q.reward+s.mission.bonus).toLocaleString()+' cr '+(arrived?"ready to collect":j.trade?"locked sale value":"contract reward")+'</p><div class="actions">'+(arrived?button(j.trade?"Sell shipment and collect":"Deliver and collect","deliver",undefined,blocked,'class="primary"'):button("Navigate to destination","missionMap",j.to,false,'class="primary"')+button(j.trade?"Cancel and refund cargo":"Cancel assignment","cancel",undefined,blocked))+'</div>');
}
function jobsView(){
 if(s.location==="signal"){
 return '<h2>Research installation</h2><div class="scene-frame">'+destinationScene("signal")+'</div>'+panel(s.discoveries.includes("helio")?'<h3>Installation catalogued</h3><p>Helio relay technology is available in Lunar Utilities. Return via Basalt Outpost.</p>'+button("Open navigation","view","travel"):'<h3>Experimental Helio relay</h3><p>Intact solar-array plans could transform your colony’s utility district. Choose how to document the discovery.</p><div class="actions">'+button('Recover prototype<small>+260 cr · +2 game hours · unlock Helio relay</small>',"discover","recover",blocked,'class="primary"')+button('Transmit schematics<small>+500 cr · +1 game hour · unlock Helio relay</small>',"discover","transmit",blocked)+'</div>');
 }
 const p=places[s.location],j=offers(s);
 const cards=j.map(([id,o])=>panel('<div class="meta"><span class="job-title">'+o.name+'</span><span class="reward">'+o.reward+' cr</span></div><p class="muted">'+o.kind+' · '+route(o.from,o.to).hours+' game hours · supplied cargo</p><p>'+o.units+' '+o.cargo+' → '+places[o.to].name+'</p>'+button("Accept assignment","accept",id,blocked,'class="primary"'),"job")).join("");
 return '<h2>'+p.name+' · Jobs</h2><div class="scene-frame">'+(s.location==="lunar"?scene(s,"overview"):destinationScene(s.location))+'</div>'+panel('<h3>'+p.contact+'</h3><p class="muted">'+p.role+' · '+s.contacts[s.location]+' deliveries received · '+(s.contacts[s.location]>=2?"Trusted partner":"New contact") +'</p><p>'+p.description+'</p>'+(s.location==="mine"&&!s.signalVisited?'<p class="reward">Discovery lead: an old automated beacon is broadcasting nearby.</p>'+button("Find signal on map","missionMap","signal",!!s.mission):''))+(s.location==="mars"?panel('<h3>Frontier development</h3>'+button("View Mars colony","marsView")):"")+missionPanel()+(!s.mission?'<h2>Available assignments</h2>'+cards+specialPreview():"");
}
function specialPreview(){
 const locked=Object.values(jobs).filter(j=>j.from===s.location&&(j.contact||j.frontier)&&!j.trade&&!eligible(s,j)&&(!j.discovery||!s.discoveries.includes(j.discovery)));
 if(!locked.length)return "";
 return panel('<h3>Future opportunities</h3>'+locked.map(j=>'<p><strong>'+j.name+'</strong><br><small>'+[(j.frontier&&!s.upgrades.includes("range")?"Interplanetary drive":""),(s.contacts[j.from]<j.contact?j.contact+" deliveries received at this port":""),(j.upgrade&&!s.upgrades.includes(j.upgrade)?upgrades[j.upgrade].name:""),(j.facility&&!s.slots.some(x=>x.type===j.facility)?facilities[j.facility].name:"")].filter(Boolean).join(" · ")+'</small></p>').join("")+button("View enterprise","view","enterprise"));
}
function chartersView(){
 return panel('<h3>Automated commercial charters</h3><p class="muted">Independent contracted carriers earn net income during productive game time and capped offline time. They supply their own cargo; no manual inventory is consumed.</p>'+Object.entries(charterRoutes).map(([k,r])=>'<div class="upgrade"><strong>'+r.name+'</strong><p>'+r.description+'</p><p class="muted">'+(s.charters.includes(k)?"Active":(!s.mars?"Found Mars colony · ":"")+(s.location!==r.location?"Visit "+places[r.location].name+" · ":"")+(s.contacts[r.location]<r.contact?r.contact+" deliveries at port · ":"")+(r.unlock&&!s.discoveries.includes(r.unlock)?"Ice technology required · ":"")+"Charter fee "+r.cost+" cr")+'</p>'+button(s.charters.includes(k)?"Active":"Commission carrier","charter",k,blocked||!!s.mission||!s.mars||s.charters.includes(k)||s.location!==r.location||s.contacts[r.location]<r.contact||r.unlock&&!s.discoveries.includes(r.unlock)||BigInt(s.credits)<BigInt(r.cost)*SCALE)+'</div>').join(""));
}
function enterprise(){
 const cards=marketOffers(s).map(([id,j])=>{const q=quote(s,j),can=eligible(s,j),afford=BigInt(s.credits)>=BigInt(q.cost)*SCALE;return panel('<h3>'+j.name+'</h3><p>'+places[j.from].name+' → '+places[j.to].name+'</p><p class="muted">'+q.demand+' at destination</p><p>Buy '+q.cost+' cr · Sell '+q.reward+' cr · <strong class="reward">Margin '+(q.reward-q.cost)+' cr</strong></p><p class="muted">'+route(j.from,j.to).hours+' game hours · '+(!can?(j.frontier&&!s.upgrades.includes("range")?"Interplanetary drive required":"Expanded hold required"):!afford?"Not enough credits":"Sale price locked when purchased")+'</p>'+button("Buy shipment","accept",id,blocked||!can||!afford,'class="primary"'),"job")}).join("");
 const d=derive(s);return '<h2>Enterprise</h2><p class="muted">Hourly net: Lunar '+number(d.lunarNet)+' cr · Mars '+number(d.mars.net)+' cr · charters '+number(d.charterNet)+' cr</p>'+panel('<h3>Wayfarer · '+shipCapacity(s)+' cargo units</h3>'+Object.entries(upgrades).map(([id,u])=>'<div class="upgrade"><strong>'+u.name+'</strong><p>'+u.description+'</p>'+button(s.upgrades.includes(id)?"Installed":"Install · "+u.cost+" cr","upgrade",id,blocked||s.upgrades.includes(id)||!!s.mission||!["lunar","orbit"].includes(s.location)||BigInt(s.credits)<BigInt(u.cost)*SCALE)+'</div>').join("")+'<p class="muted">Install upgrades at Lunar Colony or Meridian Station with an empty hold.</p>')+missionPanel()+'<h2>Regional market</h2><p>Purchase a reserved shipment and transport it to the named buyer. Quotes change after completed assignments; no hidden fee. Ordinary jobs remain free.</p>'+(s.location==="signal"?'<p>No market at this site.</p>':s.mission?'<p>Finish your current shipment first.</p>':cards)+chartersView();
}
function logView(){
 return '<h2>Discovery log</h2>'+panel('<h3>Helio relay technology</h3>'+(s.discoveries.includes("helio")?'<p class="good">Discovered · buildable in Lunar Utilities (+28 power).</p>'+button("View utility district","utility",undefined):'<p>Undiscovered. Speak to the survey supervisor at Basalt Outpost and investigate the signal.</p>'+button("Open travel map","view","travel")))+panel('<h3>Closed-loop recycler technology</h3>'+(s.discoveries.includes('recycle')?'<p class="good">Discovered · buildable in Lunar Utilities (+24 water).</p>'+button('View utility district','utility',undefined):'<p>Build trust at Meridian Station and install survey instruments to unlock the research commission.</p>'))+panel('<h3>Ares settlement charter</h3><p>'+(s.discoveries.includes('ares')?'Discovered · Mars colony can be founded.':'Install interplanetary drive and take the Ares site charter from Meridian Station.')+'</p>'+button('View Mars colony','marsView'))+panel('<h3>Europa ice technology</h3><p>'+(s.discoveries.includes('cryo')?'Discovered · build ice reclamation on Mars.':'Deliver to Pelagic Station and install survey instruments to unlock the ice study.')+'</p>')+panel('<h3>Enterprise record</h3><p>Completed assignments: '+s.completed+'</p><p>Simulated colony time: '+timeLabel(s.simMs)+'</p><p>Ship: Wayfarer · '+shipCapacity(s)+' cargo units</p><p>Colony facilities: '+s.slots.length+' Lunar · '+(s.mars?Object.values(s.mars).reduce((a,b)=>a+b,0):0)+' Mars</p>');
}
function encounter(){
 const e=encounters[s.pending.encounter];
 return '<div class="travel-map flight-map">'+mapScene(s)+'</div>'+panel('<p class="muted">En route to '+places[s.pending.to].name+'</p><h2>'+e.title+'</h2><div class="scene-frame">'+encounterScene(s.pending.encounter)+'</div><p>'+e.text+'</p><div class="actions">'+e.choices.map((c,i)=>button(c.label+'<small>'+c.detail+'</small>',"resolve",String(i),blocked)).join("")+'</div>',"encounter");
}
function render(){
 summary();
 if(!loaded&&blocked){$("content").innerHTML=panel("<h2>Save unavailable</h2><p>Your game is protected. Use Settings &amp; backup to export the stored data, restore a valid backup, or explicitly reset.</p>");return}
 $("content").innerHTML=s.pending?encounter():view==="travel"?travelView():view==="jobs"?jobsView():view==="log"?logView():view==="enterprise"?enterprise():colony();
}
function act(e){
 const b=e.target.closest("button[data-action]");if(!b||b.disabled)return;
 const a=b.dataset.action,k=b.dataset.value;
 if(s.pending&&a!=="resolve")return;
 if(a==="view"){view=k;if(k==="travel")target=s.mission?jobs[s.mission.key].to:Object.keys(places).find(x=>travelInfo(s,x))||s.location;render();return}
 if(a==="colonyFocus"){colonyFocus=k;render();return}
 if(a==="marsView"){colonyFocus="mars";view="colony";render();return}
 if(a==="district"){selected=k;render();return}
 if(a==="target"){target=k;render();return}
 if(a==="missionMap"){view="travel";target=k;render();return}
 if(a==="utility"){colonyFocus="lunar";selected="utilities";view="colony";render();return}
 if(blocked)return;
 if(a==="foundMars"){commit(foundMars(s),"Ares colony established.");return}
 if(a==="buildMars"){commit(buildMars(s,k),marsModules[k].name+" built.");return}
 if(a==="charter"){commit(charter(s,k),"Commercial charter activated.");return}
 if(a==="construct"){commit(construct(s,k),"Construction complete: "+facilities[k].name);return}
 if(a==="expand"){commit(expand(s,k),"District expanded.");return}
 if(a==="upgrade"){commit(upgrade(s,k),upgrades[k].name+" installed.");return}
 if(a==="accept"){if(commit(accept(s,k),jobs[k].trade?"Shipment purchased. Sale quote locked.":"Assignment accepted. Supplied cargo loaded.")){view="travel";target=jobs[k].to;render()}return}
 if(a==="cancel"){commit(cancel(s),s.mission&&jobs[s.mission.key].trade?"Shipment canceled. Cargo purchase refunded.":"Assignment canceled. Supplied cargo returned.");return}
 if(a==="travel"){
  const info=travelInfo(s,k),next=travel(s,k);if(!info||!next){status("Route unavailable.",true);return}
  view="jobs";target=k;commit(next,info.kind==="transfer"?"Arrived at "+places[k].name+".":"Flight commenced · colony advanced "+info.hours+" game hours.");return
 }
 if(a==="resolve"){const c=encounters[s.pending.encounter].choices[Number(k)];view="jobs";commit(resolve(s,Number(k)),c?.result||"");return}
 if(a==="deliver"){const j=jobs[s.mission.key],reward=quote(s,j).reward+s.mission.bonus;commit(deliver(s),(j.trade?"Shipment sold":"Assignment complete")+" · "+reward+" cr received."+(j.discovery?" Technology unlocked!":""));return}
 if(a==="discover"){commit(discover(s,k),"Discovery recorded · Helio relay unlocked! "+(k==="recover"?260:500)+" cr received.");return}
}
$("navigation").addEventListener("click",act);$("content").addEventListener("click",act);
$("export").onclick=()=>{
 const payload=loaded?JSON.stringify(s):raw;if(payload===null){status("No saved data to export.",true);return}
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([payload],{type:"application/json"}));a.download="space-enterprise-backup.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
$("import").onchange=async e=>{
 try{
  if(!e.target.files.length)return;
  const v=migrate(JSON.parse(await e.target.files[0].text()));
  if(!confirm("Replace the current colony and adventure with this backup?"))return;
  const expected=read();let old;try{old=JSON.parse(expected)}catch{}
  raw=write({...v,last:Date.now()},expected,{preserve:[1,2,3].includes(old?.schema)});s={...v,last:JSON.parse(raw).last};loaded=true;blocked=false;view="colony";selected="overview";colonyFocus="lunar";status("Backup restored.");render()
 }catch(err){status(err.message,true)}finally{e.target.value=""}
};
$("reset").onclick=()=>{
 if(!confirm("Reset the current colony and adventure? The original ER02 save remains untouched."))return;
 try{const expected=read();let old;try{old=JSON.parse(expected)}catch{}const v=fresh();raw=write(v,expected,{preserve:[1,2,3].includes(old?.schema)});s=v;loaded=true;blocked=false;view="colony";selected="overview";colonyFocus="lunar";status("New colony started.");render()}catch(err){status(err.message,true)}
};
window.addEventListener("storage",e=>{if(e.key===KEY||e.key===null){blocked=true;status("Another tab changed the save. Reload before playing.",true);render()}});
function leave(){if(!away&&!blocked){heartbeat();away=true}}
document.addEventListener("visibilitychange",()=>document.hidden?leave():returnToGame());
window.addEventListener("pagehide",leave);window.addEventListener("pageshow",()=>{if(!document.hidden)returnToGame()});
setInterval(heartbeat,15000);
render();setupOffline(()=>blocked?false:away?true:heartbeat());
