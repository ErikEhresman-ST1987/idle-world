const key='idle-world:space-card-adventure:C01',app=document.querySelector('main'),info=document.querySelector('dialog')
let deck=preset.slice(),s=null,tab=0,sel=[],locked=false
function warn(msg){document.querySelector('#error').textContent=msg}
try{
 let v=JSON.parse(localStorage.getItem(key))
 if(v){if(v.version!==1||!Array.isArray(v.deck)||v.s&&!valid(v.deck))throw Error()
 deck=v.deck;s=v.s}
}catch{locked=true;warn('Save unavailable. Practice changes will stay in memory.')}
function save(){
 if(locked)return
 try{localStorage.setItem(key,JSON.stringify({version:1,deck,s}))}catch{warn('Could not save. Keep this page open.')}
}
const colors={Ship:'#80c4ff',Crew:'#86ecb1',Gear:'#ffc277',Event:'#dfa9ff',Obstacle:'#ff989b',Planet:'#68e6de',Space:'#68e6de'}
const labels=['Personal','Obstacles','Missions']
function btn(name,fn,ok=true,cls=''){return '<button class="'+cls+'" '+(ok?'':'disabled')+' onclick="'+fn+'">'+name+'</button>'}
function show(t){return Object.keys(skills).filter(k=>t.includes(k)).map(k=>skills[k]+' '+count(list(t),k)).join(' · ')||'—'}
function tile(x,fn='',note='',active=false){
 let c=cards[x],tag=fn?'button':'div',disrupt=x==='C'&&(!s||disruptions(s))
 return '<'+tag+' class="tile '+(active?'selected':'')+'" style="--c:'+colors[c.type]+'" '+(fn?'onclick="'+fn+'"':'')+'><small>'+(disrupt?'Disruption':c.type)+' · '+c.cost+(+x?' VP':c.cost===1?' pt':' pts')+'</small><b>'+c.name+'</b><span>'+show(c.icons)+'</span><small>'+(disrupt?'If skills fall short, attacker may spend 1 action point.<br>':'')+note+'</small></'+tag+'>'
}
function grid(xs,f){return '<div class="grid">'+xs.map(f).join('')+'</div>'}
function change(x,n){deck[tab]=n>0?deck[tab]+x:deck[tab].replace(x,'');save();render()}
function begin(){s=start(deck,Math.floor(Math.random()*2));sel=[];advance()}
function leave(){if(s.phase==='over'||confirm('Leave this match and keep your deck?')){s=null;sel=[];save();render()}}
function edit(){
 let a=deck[tab],cap=[24,12][tab],pool=Object.keys(cards).filter(x=>[/[a-r]/,/[A-G]/,/[1-8]/][tab].test(x))
 let all=icons(list(deck[0]))
 let bad=list('12345678').filter(x=>missing(all,cards[x].icons))
 return '<h2>Build your deck</h2><p>Practice against Explorer. Start with the suggested cards or swap them below. Remove a card to make room.</p><div class="bar">'+labels.map((l,i)=>btn(i===2?'Missions · 8':l+' '+deck[i].length+'/'+[24,12][i],'tab='+i+';render()',true,i===tab?'go':'')).join('')+'<div class="row">'+btn('Start match','begin()',valid(deck),'go')+btn('Suggested deck','if(confirm(\'Reset personal and obstacle decks?\')){deck=preset.slice();save();render()}')+'</div></div>'+
 (!valid(deck)?'<p class="warn">Fill both decks. Include a ship and crew.</p>':'')+
 (bad.length?'<p class="warn">Missing skills for '+bad.map(x=>cards[x].name).join(', ')+'</p>':'')+
 '<p>'+['Up to three copies each. Events last one turn.','Match the required skills to pass. Solar Flare can also be overcome by spending one action point. Other obstacles block.','Both players get all eight missions in separate shuffled decks. Three start face up. Each success reveals the next mission.'][tab]+'</p>'+
 grid(pool,x=>{if(tab===2)return tile(x);let n=count(list(a),x);return '<div>'+tile(x)+'<div class="row">'+btn('−',"change('"+x+"',-1)",n>0)+n+btn('+',"change('"+x+"',1)",n<3&&a.length<cap)+'</div></div>'})
}
function advance(){
 sel=[]
 while(s.phase==='play'&&s.turn===1)computer(s)
 if(s.phase==='response'&&!s.turn)defend(s,offerPayment)
 else if(s.phase==='response'&&!s.response.budget)resolveWithFeedback(s)
 if(s.phase==="play"&&s.turn===1)return advance()
 save();render();window.scrollTo(0,0)
}
function offerPayment(state){
 const outcome=obstacleOutcome(state)
 if(outcome?.paid){state.phase='payment';return}
 resolveWithFeedback(state)
}
function payment(accept){
 if(s.phase!=='payment'||s.turn!==0)return
 resolveWithFeedback(s,accept);advance()
}
function paymentPanel(){
 const a=s.response,o=obstacleOutcome(s),decline=obstacleOutcome(s,a.chosen,false)
 return '<section class="zone rival"><h2>Explorer played a disruption</h2><p>Your team is attempting '+cards[a.m].name+' · '+cards[a.m].cost+' VP.</p>'+
 '<p>Action points remaining · '+s.energy+'</p>'+
 grid(o.steps.map(t=>t.x),(x,i)=>{
  const step=o.steps[i]
  return tile(x,'',step.result==='paid'?'Missing '+show(step.need)+' · Pay 1 action point to pass':step.result==='blocked'?'Blocks · Missing '+show(step.need):'Skills met')
 })+
 '<p class="'+(o.blocked?'warn':'ok')+'">'+(o.blocked?'Even after paying, a later obstacle will block this mission.':'Pay '+cost(o.paid)+' to complete the mission for '+cards[a.m].cost+' VP.')+'</p>'+
 btn('Pay '+cost(o.paid)+(o.blocked?' and continue':' & complete mission'),'payment(true)',o.paid>0,'go')+
 btn('Decline · mission blocked','payment(false)',decline.blocked)+'</section>'
}
function toggle(i){sel=sel.includes(i)?sel.filter(j=>j!==i):sel.concat(i);render()}
function openHand(){redraw(s.p[0],sel);s.phase='play';advance()}
function play(i){pay(s,i);save();render()}
function helps(x,g){
 return g.ship&&cards[x].type==='Ship'||g.crew&&cards[x].type==='Crew'||list(cards[x].icons).some(k=>g.needs.includes(k))
}
function benefits(x){
 const p=s.p[0],names=p.missions.filter(m=>!p.done.includes(m)&&helps(x,gap(p,m))).map(m=>cards[m].name)
 return names.length?'Helps '+names.join(', '):'No current mission gaps covered'
}
function inspect(i){
 let x=s.p[0].hand[i],c=cards[x]
 info.innerHTML=tile(x,'',c.type==='Event'?'Discard after use · this turn only':'Remains deployed')+'<p>'+benefits(x)+'</p><p>'+cost(s.energy)+' available</p>'+btn('Play for '+c.cost,'info.close();play('+i+')',c.cost<=s.energy,'go')+btn('Cancel','info.close()')
 info.showModal()
}
function commit(m){attempt(s,m,s.p[0].field.map((_,i)=>i).filter(i=>!sel.includes(i)));advance()}
function obstacle(i){
 let a=s.response,b=a.chosen
 if(b.includes(i))b.splice(b.indexOf(i),1)
 else if(a.options[i]&&cards[a.options[i]].cost<=left(a))b.push(i)
 save();render()
}
function left(a){return a.budget-a.chosen.reduce((n,i)=>n+cards[a.options[i]].cost,0)}
function discard(i){let p=s.p[0];p.trash.push(p.hand.splice(i,1)[0]);if(p.hand.length<=8)finish(s);advance()}
function cost(n){return n+' point'+(n===1?'':'s')}
function participating(p){return p.field.map((_,i)=>i).filter(i=>!sel.includes(i))}
function gap(p,m){
 const t=team(p,participating(p)),have=icons(t)+p.boost
 const needs=missing(have,cards[m].icons)
 const ship=!t.some(x=>cards[x].type==='Ship'),crew=!t.some(x=>cards[x].type==='Crew')
 return {have,needs,ship,crew,text:[ship?'a ship':'',crew?'a crew member':'',needs?show(needs):''].filter(Boolean).join(' · ')}
}
function explain(m){
 const p=s.p[0],c=cards[m],g=gap(p,m)
 let rows=Object.keys(skills).filter(k=>c.icons.includes(k)).map(k=>{
 let h=count(list(g.have),k),n=count(list(c.icons),k)
 return '<p class="'+(h>=n?'ok':'warn')+'">'+skills[k]+' '+h+' / '+n+(h>=n?' ✓':' needed')+'</p>'
 }).join('')
 let options=p.hand.map((x,i)=>helps(x,g)?btn(cards[x].name+' · '+cost(cards[x].cost),'info.close();inspect('+i+')',cards[x].cost<=s.energy):'').join('')
 info.innerHTML='<h2>'+c.name+' · '+c.cost+' VP</h2>'+(p.done.includes(m)?'<p>Already completed.</p>':
 '<p>Still needed · '+g.text+'</p>'+rows+
 (sel.length?'<p>Check your team for cards left behind.</p>':'')+
 (options?'<h3>Helpful cards in hand</h3><p>'+cost(s.energy)+' available</p>'+options:'<p>No matching card in hand. Draw for 1 point when available.</p>'))+
 btn('Close','info.close()')
 info.showModal()
}
function attemptButton(m){
 const p=s.p[0],n=exposure(p,m,team(p,participating(p)))
 return btn('Attempt '+cards[m].name+' · '+cards[m].cost+' VP<small>Explorer gets '+cost(n)+' for obstacles'+(disruptions(s)?' · draws '+obstacleDraws(s,n):'')+'</small>',"commit('"+m+"')",true,'go attempt')
}
function missions(p,interactive){
 const history=p.done.map(m=>cards[m].name+' +'+cards[m].cost).join(' · ')
 return (p.queue?'<p>'+p.queue.length+' left to reveal'+(history?'<br>Scored · '+history:'')+'</p>':'')+grid(p.missions,m=>{
 if(!interactive)return tile(m,'',p.done.includes(m)?'✓ Scored':'Open')
 if(p.done.includes(m))return tile(m,"explain('"+m+"')",'✓ Scored')
 const clear=p.cleared[m]?' · '+p.cleared[m]+' cleared':''
 if(ready(p,participating(p),m))return '<div class="ready">'+tile(m,'','✓ Ready'+clear)+attemptButton(m)+'</div>'
 return tile(m,"explain('"+m+"')",'Need '+gap(p,m).text+clear+'<br>View requirements ›')
 })
}
function response(){
 const a=s.response
 const label=a.chosen.length?'Play obstacle'+(a.chosen.length>1?'s':'')+' against Explorer':'Allow Explorer to proceed'
 return '<section class="zone rival"><h2>Explorer is attempting '+cards[a.m].name+' · '+cards[a.m].cost+' VP</h2>'+
 '<p>Choose obstacles to stop the computer scoring. Explorer’s team has '+show(a.have)+'.'+(disruptions(s)?' Explorer has '+cost(s.energy)+' left to respond.':'')+'</p>'+
 '<h3>Obstacle points remaining · '+left(a)+' / '+a.budget+'</h3>'+
 grid(a.options,(x,i)=>{
 const short=missing(a.have,cards[x].icons),order=a.chosen.indexOf(i)
 let effect=short?(isDisruption(s,x)&&s.energy?'Costs Explorer 1 action point to pass · lacks ':'Blocks · Explorer lacks ')+show(short):'Explorer can pass'
 let msg=order>=0?'Selected '+(order+1)+' · Tap to remove':cards[x].cost>left(a)?'Requires '+cost(cards[x].cost)+' · '+left(a)+' left':'Tap to select'
 return tile(x,'obstacle('+i+')',effect+'<br>'+msg,order>=0)
 })+
 '<p>'+defensePreview(a)+'</p>'+
 btn(label,'resolveWithFeedback(s);advance()',true,'go')+'</section>'
}
function defensePreview(a){
 const o=obstacleOutcome(s)
 if(!o)return 'Choose obstacles within your allowance.'
 return (o.paid?'Explorer will spend '+cost(o.paid)+' to overcome disruption. ':'')+(o.blocked?'This will block the mission.':'Explorer will score '+cards[a.m].cost+' VP.')
}
function board(p,r){
 if(s.phase==='over')return '<h2>'+s.result+'</h2>'+btn('Rematch','begin()',true,'go')+btn('Edit deck','leave()')+missions(p,false)
 if(s.phase==='opening')return '<h2>Opening hand</h2><p>'+(s.turn?'Explorer (computer) goes':'You go')+' first.</p>'+missions(p,false)+'<p>Select any cards to replace once. Keep a ship and crew if possible.</p>'+grid(p.hand,(x,i)=>tile(x,'toggle('+i+')',sel.includes(i)?'Replace':'Keep',sel.includes(i)))+btn(sel.length?'Replace '+sel.length+' & begin':'Keep hand','openHand()',true,'go')
 if(s.phase==='discard')return '<h2>Discard to eight · choose '+(p.hand.length-8)+'</h2>'+grid(p.hand,(x,i)=>tile(x,'discard('+i+')'))
 if(s.phase==='payment')return paymentPanel()
 if(s.phase==='response')return response()
 const ids=participating(p),available=p.missions.filter(m=>ready(p,ids,m)),have=icons(team(p,ids))+p.boost
 const canDraw=s.energy>0&&(p.draw.length+p.trash.length)>0
 const need=gap(p,p.missions[0])
 const guide=available.length?(disruptions(s)?'Attempt for free. Keep an action point to overcome a disruption. Unused points expire after the attempt. ':'Attempt for free to end your turn. Unused points expire. ')+'Leave extra crew behind to reduce obstacles.':
 (need.ship||need.crew?'Your team needs '+[need.ship?'a ship':'',need.crew?'a crew member':''].filter(Boolean).join(' and ')+'. Select cards from your hand or rejoin deployed cards.':'Tap a mission to see which cards can supply its missing skills.')
 return '<section class="panel" aria-live="polite">'+guide+available.map(attemptButton).join('')+
 '<p>'+(canDraw?'Draw for 1 point to prepare for a later turn.':!available.length&&!p.hand.some(x=>cards[x].cost<=s.energy)?'No more cards to play. Rejoin any crew you need or tap End turn.':'')+'</p></section>'+
 '<section class="zone"><div class="row"><h2>Your hand · '+p.hand.length+' / 8</h2>'+btn('Draw · 1 point','play(-1)',canDraw)+btn('End turn',available.length?"if(confirm(\'Skip your ready missions and end this turn?\')){finish(s);advance()}":'finish(s);advance()')+'</div><p>Tap a card to inspect and play. '+p.draw.length+' in draw pile.</p>'+
 grid(p.hand,(x,i)=>tile(x,'inspect('+i+')',cards[x].cost>s.energy?'Requires '+cost(cards[x].cost)+' · you have '+s.energy:(cards[x].type==='Event'?'Use this turn':'Deploy')+'<br>'+benefits(x)))+'</section>'+
 '<section class="zone team"><h2>Your deployed team</h2><p>'+show(have)+'</p>'+(p.boost?'<p class="ok">Included this turn · '+show(p.boost)+'</p>':'')+
 (p.field.length?'<p>Tap to include or leave behind. More crew bring skills but give Explorer more obstacles. Check the point total on each attempt.</p>'+grid(p.field,(x,i)=>tile(x,'toggle('+i+')',sel.includes(i)?'Left behind':'✓ Participating',!sel.includes(i))):'No cards deployed yet.')+'</section>'+
 '<section class="zone goals"><h2>Your missions</h2><p>Tap a mission to see what’s missing. Green buttons end your turn.</p>'+missions(p,true)+'</section>'
}
function resolveWithFeedback(state,accept=true){
 const actor=state.turn,a=state.response
 const noEffective=disruptions(state)&&!actor&&!a.chosen.length&&a.budget&&a.options.some(x=>cards[x].cost<=a.budget)
 resolve(state,accept)
 if(noEffective){state.log[0]=state.log[0].replace('No obstacle played','Explorer had no affordable obstacle that could block the mission or force payment');state.recaps[actor].outcome=state.log[0]}
}
function feedback(){
 return (s.recaps||[]).filter(Boolean).sort((a,b)=>b.move-a.move).map(({round,outcome,actions=[]})=>
 '<div class="result '+(outcome.includes('failed')?'warn':'ok')+'"><small>Round '+round+'</small> · '+outcome.replace('You failed ','Your team was blocked on ').replace('Explorer failed ','Explorer was blocked on ')+(actions.length?'<br><small>'+actions.join(' · ')+'</small>':'')+'</div>').join('')
}
function render(){
 const y=window.scrollY
 if(!s)app.innerHTML=edit()
 else{
 const [p,r]=s.p
 const title={opening:'Choose your opening hand',play:'Your turn · '+cost(s.energy)+' to spend',response:'Computer’s turn · Your obstacle response',payment:'Your turn · Respond to disruption',discard:'Your turn · Discard',over:'Match complete'}[s.phase]
 app.innerHTML='<div class="bar"><strong>'+title+'</strong><div class="row"><b>You '+score(p)+' VP</b><span>Explorer (computer) '+score(r)+' VP</span></div></div>'+
 '<small>Round '+Math.min(30,1+Math.floor(s.moves/2))+' · Win with '+target(p)+' VP · '+(p.done.some(x=>x>=5)?'✓ ':'')+'Planet + '+(p.done.some(x=>x<5)?'✓ ':'')+'Space'+(disruptions(s)?'':p.queue?' · Earlier match · Original obstacles':' · Earlier match · 6 points, fixed missions')+'</small>'+
 board(p,r)+
 '<details class="zone rival"><summary>Explorer (computer) · '+r.field.length+' deployed · '+r.hand.length+' in hand</summary>'+grid(r.field,x=>tile(x))+missions(r,false)+'</details><details><summary>Match log</summary>'+s.log.join('<br>')+'</details>'+btn('Leave match','leave()')
 const results=feedback()
 if(results)app.innerHTML=app.innerHTML.replace('</small>','</small><aside aria-live="polite"><small>Last turn for each player</small>'+results+'</aside>')
 }
 window.scrollTo(0,y)
}
render()
