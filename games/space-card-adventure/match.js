const skills={S:'Science',E:'Engineering',N:'Navigation',D:'Diplomacy',M:'Medical',C:'Communications'}
const cards={}
function group(type,lines){
 for(let [id,name,cost,icons] of lines)cards[id]={id,name,cost,icons,type}
}
group('Ship',[['a','Sunskipper',2,'NS'],['b','Halcyon',3,'DEC'],['c','Solace',2,'ME']])
group('Crew',[['d','Ira Vale',2,'SS'],['e','Teo Marsh',2,'EE'],['f','Ada Kest',2,'ND'],['g','Ellis Fen',2,'MC'],['h','Lio Sun',2,'CD'],['i','Nia Reed',2,'MN'],['j','Ren Orel',2,'SC']])
group('Gear',[['k','Sky lens',1,'S'],['l','Relay dish',1,'C'],['m','Ion drive',2,'NE'],['n','Field kit',1,'M']])
group('Event',[['o','Star fix',1,'NN'],['p','Open forum',1,'DD'],['q','Rapid assay',1,'MS'],['r','Jury rig',1,'EE']])
group('Obstacle',[['A','Ion tide',1,'NN'],['B','Static',1,'CC'],['C','Solar flare',2,'SSE'],['D','Quarantine',2,'MMD'],['E','Rift storm',3,'NNEE'],['F','Border dispute',3,'DDCC'],['G','Cold dark',4,'SSSNN']])
group('Space',[['1','Chart the Drift',25,'NNS'],['2','Wake the Array',35,'EESC'],['3','Trace the Echo',40,'SSNCC'],['4','Mend the Ark',30,'EMN']])
group('Planet',[['5','Treat the Bloom',30,'MMS'],['6','Broker the Accord',35,'DDCN'],['7','Restore the Wells',25,'EEM'],['8','Unite the Isles',40,'DDMEC']])
const preset=['aabbcdddeeffgghhijkklmop','AABBCCDDEEFG','12456']
const list=s=>[...s], count=(a,x)=>a.filter(y=>y===x).length
function valid(deck){return deck.length>=2&&deck.slice(0,2).every((s,i)=>typeof s==='string'&&s.length===[24,12][i]&&list(s).every(x=>[/[a-r]/,/[A-G]/][i].test(x)&&count(list(s),x)<=3))&&/[a-c]/.test(deck[0])&&/[d-j]/.test(deck[0])}
function shuffle(a){for(let i=a.length-1;i>0;i--){let k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]]}return a}
function player(deck){
 let draw=shuffle(list(deck[0]))
 return {draw,hand:draw.splice(0,6),obs:shuffle(list(deck[1])),trash:[],used:[],field:[],missions:list(deck[2]),done:[],cleared:{},boost:''}
}
function take(a,b){if(!a.length&&b.length)a.push(...shuffle(b.splice(0)));return a.shift()}
function redraw(p,indices){
 let out=indices.slice().sort((a,b)=>b-a).map(i=>p.hand.splice(i,1)[0])
 p.hand.push(...p.draw.splice(0,out.length));shuffle(p.draw.concat(out)).forEach((v,i)=>p.draw[i]=v)
}
function icons(a){return a.map(x=>cards[x].icons).join('')}
function missing(have,need){for(let x of have)need=need.replace(x,'');return need}
function score(p){return p.done.reduce((n,x)=>n+cards[x].cost,0)}
function target(p){return p.queue?125:100}
function won(p){return score(p)>=target(p)&&p.done.some(x=>x<5)&&p.done.some(x=>x>=5)}
function team(p,ids){return ids.map(i=>p.field[i])}
function ready(p,ids,m){
 let t=team(p,ids)
 return p.missions.includes(m)&&!p.done.includes(m)&&/[a-c]/.test(t.join(''))&&/[d-j]/.test(t.join(''))&&!missing(icons(t)+p.boost,cards[m].icons)
}
function log(s,msg){s.log.unshift(msg);s.log.length=Math.min(24,s.log.length)}
function recap(s,outcome){
 if(!s.recaps)s.recaps=[]
 s.recaps[s.turn]={round:1+Math.floor(s.moves/2),move:s.moves,outcome,actions:s.actions||[]}
 s.actions=[]
}
function action(s,text){
 if(!s.actions)s.actions=[]
 s.actions.push(text)
}
function pay(s,i){
 let p=s.p[s.turn],x=p.hand[i],c=cards[x]
 if(i===-1&&s.energy>0){let y=take(p.draw,p.trash);if(!y)return;action(s,'Drew a card');log(s,s.turn?'Explorer drew a card':'You drew a card');p.hand.push(y);s.energy--;return}
 if(!c||c.cost>s.energy)return
 s.energy-=c.cost;p.hand.splice(i,1)
 if(c.type==='Event'){p.boost+=c.icons;p.trash.push(x)}else p.field.push(x)
 action(s,'Played '+c.name)
 log(s,(s.turn?'Explorer played ':'You played ')+c.name)
}
function exposure(p,m,t){
 return Math.max(0,Math.min(5,t.filter(x=>cards[x].type==='Crew').length)-(p.cleared[m]||0))
}
function attempt(s,m,ids){
 let p=s.p[s.turn],r=s.p[1-s.turn]
 if(!ready(p,ids,m)||new Set(ids).size!==ids.length)return
 let t=team(p,ids),budget=exposure(p,m,t)
 let options=[]
 for(let i=0;i<budget;i++)options.push(take(r.obs,r.used))
 s.response={m,budget,options,have:icons(t)+p.boost,chosen:[]}
 s.phase='response'
}
function resolve(s){
 let {m,budget,options,have,chosen}=s.response,p=s.p[s.turn],r=s.p[1-s.turn]
 if(new Set(chosen).size!==chosen.length||chosen.reduce((v,i)=>v+cards[options[i]].cost,0)>budget)return
 let blocked=false,notes=[]
 options.forEach((x,i)=>{if(!chosen.includes(i))r.obs.push(x)})
 for(let i of chosen){
 let x=options[i]
 if(blocked){r.obs.push(x);continue}
 r.used.push(x)
 blocked=!!missing(have,cards[x].icons)
 notes.push(cards[x].name+(blocked?' blocked':' cleared'))
 }
 p.cleared[m]=(p.cleared[m]||0)+notes.length-Number(blocked)
 let next=''
 if(!blocked){
  p.done.push(m)
  if(p.queue){
   p.missions.splice(p.missions.indexOf(m),1)
   if(p.queue.length){next=p.queue.shift();p.missions.push(next)}
  }
 }
 log(s,(s.turn?'Explorer':'You')+(blocked?' failed ':' completed ')+cards[m].name+(blocked?'':' +'+cards[m].cost+' VP')+' · '+(notes.join(', ')||'Unopposed')+(next?' · Revealed '+cards[next].name:''))
 recap(s,s.log[0])
 s.response=null
 if(won(p)){s.phase='over';s.result=s.turn?'Explorer wins':'You win';return}
 finish(s)
}
function finish(s){
 let p=s.p[s.turn];p.boost=''
 if(p.hand.length>8&&!s.turn){s.phase='discard';return}
 while(p.hand.length>8)p.trash.push(p.hand.pop())
 if(s.recaps?.[s.turn]?.move!==s.moves){
  const msg=(s.turn?'Explorer':'You')+' ended the turn without a mission attempt'
  log(s,msg);recap(s,msg)
 }
 if(++s.moves>=60){s.phase='over';s.result='Draw · 30 rounds';return}
 s.turn=1-s.turn;s.energy=p.queue?3:6;s.phase='play'
}
function defend(s,settle=resolve){
 let a=s.response
 let i=a.options.findIndex(x=>cards[x].cost<=a.budget&&missing(a.have,cards[x].icons))
 a.chosen=i<0?[]:[i];settle(s)
}
function computer(s){
 let p=s.p[s.turn],goals=p.missions.filter(m=>!p.done.includes(m))
 while(s.energy){
 let base=icons(p.field)+p.boost, best=-1, high=0
 p.hand.forEach((x,i)=>{
 let c=cards[x];if(c.cost>s.energy)return
 let value=0
 for(let m of goals){
 let need=missing(base,cards[m].icons),left=missing(c.icons,need)
 if(need.length>left.length)value+=c.type==='Event'?(left?0:6):need.length-left.length+(!left?3:0)
 }
 if(['Crew','Ship'].includes(c.type)&&!p.field.some(y=>cards[y].type===c.type))value+=16
 value/=c.cost
 if(value>high){high=value;best=i}
 })
 let before=s.energy;pay(s,best);if(s.energy===before)break
 }
 let ids=p.field.map((_,i)=>i)
 let possible=goals.filter(m=>ready(p,ids,m))
 if(!possible.length){finish(s);return}
 function rank(m){return cards[m].cost+(p.done.some(x=>(x<5)===(m<5))?0:15)+5*(p.cleared[m]||0)}
 let m=possible.sort((a,b)=>rank(b)-rank(a))[0]
 for(let i of [...ids]){let fewer=ids.filter(j=>j!==i);if(cards[p.field[i]].type==='Crew'&&ready(p,fewer,m))ids=fewer}
 attempt(s,m,ids)
}
function start(deck,turn){
 let p=[player(deck),player(preset)]
 redraw(p[1],p[1].hand.map((x,i)=>cards[x].type==='Event'?i:-1).filter(i=>i>=0))
 for(let side of p){
  side.queue=shuffle(list('12345678'))
  side.missions=side.queue.splice(0,3)
 }
 return {p,turn,moves:0,phase:'opening',energy:3,log:[]}
}
