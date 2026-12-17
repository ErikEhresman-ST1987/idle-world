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
 let c=cards[x],tag=fn?'button':'div'
 return '<'+tag+' class="tile '+(active?'selected':'')+'" style="--c:'+colors[c.type]+'" '+(fn?'onclick="'+fn+'"':'')+'><small>'+c.type+' · '+c.cost+(+x?' VP':' pts')+'</small><b>'+c.name+'</b><span>'+show(c.icons)+'</span><small>'+note+'</small></'+tag+'>'
}
function grid(xs,f){return '<div class="grid">'+xs.map(f).join('')+'</div>'}
function change(x,n){deck[tab]=n>0?deck[tab]+x:deck[tab].replace(x,'');save();render()}
function begin(){s=start(deck,Math.floor(Math.random()*2));sel=[];advance()}
function leave(){if(s.phase==='over'||confirm('Leave this match and keep your deck?')){s=null;sel=[];save();render()}}
function edit(){
 let a=deck[tab],cap=[24,12,5][tab],pool=Object.keys(cards).filter(x=>[/[a-r]/,/[A-G]/,/[1-8]/][tab].test(x))
 let all=icons(list(deck[0]))
 let bad=list(deck[2]).filter(x=>missing(all,cards[x].icons))
 return '<h2>Build your deck</h2><p>Practice against Explorer. Start with the suggested cards or swap them below. Remove a card to make room.</p><div class="bar">'+labels.map((l,i)=>btn(l+' '+deck[i].length+'/'+[24,12,5][i],'tab='+i+';render()',true,i===tab?'go':'')).join('')+'<div class="row">'+btn('Start match','begin()',valid(deck),'go')+btn('Suggested deck','if(confirm(\'Reset all three selections?\')){deck=preset.slice();save();render()}')+'</div></div>'+
 (!valid(deck)?'<p class="warn">Fill all three selections. Include a ship, crew and both mission types.</p>':'')+
 (bad.length?'<p class="warn">Missing skills for '+bad.map(x=>cards[x].name).join(', ')+'</p>':'')+
 '<p>'+['Up to three copies each. Events last one turn.','Match these skills to pass. A failed obstacle ends the attempt.','Choose five distinct missions. Your rival sees them all.'][tab]+'</p>'+
 grid(pool,x=>{let n=count(list(a),x);return '<div>'+tile(x)+'<div class="row">'+btn('−',"change('"+x+"',-1)",n>0)+n+btn('+',"change('"+x+"',1)",n<(tab===2?1:3)&&a.length<cap)+'</div></div>'})
}
function advance(){
 sel=[]
 while(s.phase==='play'&&s.turn===1)computer(s)
 if(s.phase==='response'&&(!s.turn||!s.response.budget))resolve(s)
 if(s.phase==='play'&&s.turn===1)return advance()
 save();render();window.scrollTo(0,0)
}
function toggle(i){sel=sel.includes(i)?sel.filter(j=>j!==i):sel.concat(i);render()}
function openHand(){redraw(s.p[0],sel);s.phase='play';advance()}
function play(i){pay(s,i);sel=[];save();render()}
function inspect(i){
 let x=s.p[0].hand[i],c=cards[x]
 info.innerHTML=tile(x,'',c.type==='Event'?'Discard after use · this turn only':'Remains deployed')+'<p>'+s.energy+' points available</p>'+btn('Play for '+c.cost,'info.close();play('+i+')',c.cost<=s.energy,'go')+btn('Cancel','info.close()')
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
function missions(p,interactive){
 let ids=p.field.map((_,i)=>i).filter(i=>!sel.includes(i)),have=icons(team(p,ids))+p.boost
 return grid(p.missions,m=>{
 let done=p.done.includes(m),ok=interactive&&ready(p,ids,m),lack=missing(have,cards[m].icons)
 return tile(m,ok?"commit('"+m+"')":'',done?'✓ Scored':(ok?'Attempt →':interactive?(lack?'Need '+show(lack):'Need ship + crew'):'Open')+(p.cleared[m]?' · '+p.cleared[m]+' cleared':''))
 })
}
function board(p,r){
 if(s.phase==='over')return '<h2>'+s.result+'</h2>'+btn('Rematch','begin()',true,'go')+btn('Edit deck','leave()')+missions(p,false)
 if(s.phase==='opening')return '<h2>Opening hand</h2><p>'+(s.turn?'Explorer goes':'You go')+' first. Select any cards to replace once.</p>'+grid(p.hand,(x,i)=>tile(x,'toggle('+i+')',sel.includes(i)?'Replace':'Keep',sel.includes(i)))+btn(sel.length?'Replace '+sel.length+' & begin':'Keep hand','openHand()',true,'go')
 if(s.phase==='discard')return '<h2>Discard to eight · choose '+(p.hand.length-8)+'</h2>'+grid(p.hand,(x,i)=>tile(x,'discard('+i+')'))
 if(s.phase==='response'){
 let a=s.response
 return '<h2>Explorer attempts '+cards[a.m].name+'</h2><p>Team has '+show(a.have)+'. Select obstacles in order. The first unmet requirement stops the attempt.</p><h2>'+left(a)+' of '+a.budget+' points left</h2>'+grid(a.options,(x,i)=>tile(x,'obstacle('+i+')',(a.chosen.includes(i)?'#'+(a.chosen.indexOf(i)+1)+' ':cards[x].cost>left(a)?'Too costly · ':'')+(missing(a.have,cards[x].icons)?'Blocks':'Passes'),a.chosen.includes(i)))+btn(a.chosen.length?'Resolve obstacles':'Allow mission','resolve(s);advance()',true,'go')
 }
 let have=icons(p.field.filter((_,i)=>!sel.includes(i)))+p.boost
 return '<div class="row"><b>Hand · '+p.hand.length+' / 8</b>'+btn('Draw · 1 ('+p.draw.length+' left)','play(-1)',s.energy>0&&(p.draw.length+p.trash.length)>0)+btn('End turn','finish(s);advance()')+'</div>'+grid(p.hand,(x,i)=>tile(x,'inspect('+i+')',cards[x].cost>s.energy?'Too costly':cards[x].type==='Event'?'This turn':'Deploy'))+
 '<h2>Mission team</h2><p>'+show(have)+'</p>'+ (p.boost?'<p class="ok">Included this turn · '+show(p.boost)+'</p>':'')+
 (p.field.length?'<small>Tap to leave cards behind. Each participating crew member allows one obstacle point, up to five before reductions.</small>'+grid(p.field,(x,i)=>tile(x,'toggle('+i+')',sel.includes(i)?'Left behind':'✓ Participating',!sel.includes(i))):'Play a ship and crew to attempt a mission.')+
 '<h2>Your missions</h2><small>Tap an eligible mission to attempt it and end your turn.</small>'+missions(p,true)
}
function render(){
 let y=window.scrollY
 if(!s)app.innerHTML=edit()
 else{
 let [p,r]=s.p
 app.innerHTML='<div class="bar row"><b>You '+score(p)+' · Explorer '+score(r)+'</b><span class="ok">'+(s.phase==='play'?s.energy+' points · Your turn':s.phase==='response'?'Your response':s.phase)+'</span></div>'+
 '<small>Round '+Math.min(30,1+Math.floor(s.moves/2))+' · Goal 100 VP + planet + space</small>'+
 (s.log.length?'<div class="panel">'+s.log.slice(0,2).join('<br>')+'</div>':'')+board(p,r)+
 '<details><summary>Explorer · '+r.field.length+' deployed · '+r.hand.length+' in hand</summary>'+grid(r.field,x=>tile(x))+missions(r,false)+'</details><details><summary>Match log</summary>'+s.log.join('<br>')+'</details>'+btn('Leave match','leave()')
 }
 window.scrollTo(0,y)
}
render()
