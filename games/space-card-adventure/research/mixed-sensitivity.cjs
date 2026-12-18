const fs=require('fs'),assert=require('assert')
const source=fs.readFileSync('games/space-card-adventure/match.js','utf8')
const code=source.replace('i<budget','i<(budget?Math.max(2,budget):0)')
.replace('s.response={m,budget','s.response={ids,m,budget')
.replace('let before=s.energy;pay(s,best)', 'if(policy(s.turn).reserve&&s.energy===1&&goals.some(m=>ready(p,p.field.map((_,i)=>i),m)))break;let before=s.energy;pay(s,best)')
.replace('\n attempt(s,m,ids)',' if(policy(s.turn).extra){let x=p.field.findIndex((c,i)=>cards[c].type==="Crew"&&!ids.includes(i));if(x>=0)ids.push(x)}\n attempt(s,m,ids)')
.replace("blocked=!!missing(have,cards[x].icons)",`if(missing(have,cards[x].icons)){
   if(cards[x].effect==='D'&&s.energy){s.energy--;payment++}
   else if(cards[x].effect==='C'){
     let i=targets.shift();assert(s.response.ids.includes(i));s.response.ids=s.response.ids.filter(j=>j!==i)
     have=icons(team(p,s.response.ids))+p.boost;removed++
   }else blocked=true
 }
 if(!ready(p,s.response.ids,m))blocked=true`)
 // A complication that makes requirements impossible ends this attempt; no later effect can restore skills.
const n=+(process.env.N||1000)
const modes={B:'BBBBBBBBDDCC',C:'BBBBBBDDDCCC',D:'BBBBDDDDCCCC',FixedLow:'DDBBBBBBBBBB',FixedMid:'BBBBDDBBBBBB'}
const policies={spend:{reserve:false,extra:false},reserve:{reserve:true,extra:false},crew:{reserve:false,extra:true},both:{reserve:true,extra:true}}
for(let [name,types] of Object.entries(modes)){
 for(let matchup of ['reserve','both','both/both']){
  let tally={rounds:0,draws:0,first:0,challenger:0,attempt:0,success:0,affordable:0,effective:0,blocked:0,paid:0,removed:0,nonblock:0,multiple:0,unopposed:0,opportunities:0,one:0,oneBlock:0,survivedCrew:0,unused:0}
  eval('('+run.toString().replace('function run(){','function run(){'+code)+')()')
  console.log(name,matchup,JSON.stringify(tally))
 }
}
function run(){
 // Preserve original cost and skill mix; distinct prototype IDs allow copies to have different effects.
 const origin=preset[1],proto='HIJKLMNOPQRT'
 for(let i=0;i<12;i++)cards[proto[i]]={...cards[origin[i]],id:proto[i]}
 preset[1]=proto
 let targets=[],payment=0,removed=0,challenger=0
 function policy(t){return policies[matchup==='both/both'?'both':t===challenger?matchup:'spend']}
 function random(seed){let z=seed;return ()=>((z=Math.imul(1664525,z)+1013904223>>>0)/4294967296)}
 // Return best legal sequence according to public team, remaining points and requirements.
 function plan(s){
  let a=s.response,p=s.p[s.turn],best={value:0,chosen:[],targets:[]},productive=new Set()
  function visit(ids,energy,budget,chosen,stopped,blocked){
   let value=blocked?100: (s.energy-energy)*10
   // Only spend cards for an actual block or resource payment. No benefit to removing crew alone.
   if(value>0&&chosen.length)productive.add(chosen[0])
   if(value>best.value||(value===best.value&&chosen.length<best.chosen.length))best={value,chosen,targets:stopped}
   if(blocked)return
   const have=icons(team(p,ids))+p.boost
   for(let i=0;i<a.options.length;i++){
    const c=cards[a.options[i]]
    if(chosen.includes(i)||c.cost>budget)continue
    // A cleared card can't assist a defender in the present system.
    if(!missing(have,c.icons))continue
    const next=[...chosen,i],left=budget-c.cost
    if(c.effect==='C'){
     let candidates=ids.filter(j=>cards[p.field[j]].type==='Crew');
     candidates.sort((i,j)=>quality(j)-quality(i));
     function quality(j){let rest=ids.filter(k=>k!==j),h=icons(team(p,rest))+p.boost;return 100*ready(p,rest,a.m)+[...'ABCDEFG'].filter(x=>!missing(h,cards[x].icons)).length}
     for(let j of candidates.slice(0,1)){
      let rest=ids.filter(k=>k!==j)
      visit(rest,energy,left,next,[...stopped,j],!ready(p,rest,a.m))
     }
    }else if(c.effect==='D'&&energy)visit(ids,energy-1,left,next,stopped,false)
    else visit(ids,energy,left,next,stopped,true)
   }
  }
  visit(a.ids,s.energy,a.budget,[],[],false)
  tally.multiple+=+(productive.size>=2)
  return best
 }
 for(let seed=1;seed<=n;seed++){
  // Independently randomize effect assignments, holding costs/skills and starting random streams fixed across comparisons.
  Math.random=random(seed+1000000)
  let order=name.startsWith('Fixed')?[...types]:shuffle([...types]);for(let i=0;i<12;i++)cards[proto[i]].effect=order[i]
  for(challenger of [0,1])for(let lead of [0,1]){
   Math.random=random(seed)
   let s=start(preset,lead);redraw(s.p[0],s.p[0].hand.flatMap((x,i)=>cards[x].type==='Event'?[i]:[]));s.phase='play'
   while(s.phase!=='over'){
    if(s.phase==='discard'){while(s.p[0].hand.length>8)s.p[0].trash.push(s.p[0].hand.pop());finish(s)}
    else if(s.phase==='response'){
     let a=s.response,p=s.p[s.turn],old=p.done.length
     tally.attempt++;tally.one+=+(a.budget===1);tally.unused+=+(s.energy>0)
     tally.affordable+=+a.options.some(x=>cards[x].cost<=a.budget)
     let best=plan(s)
     tally.effective+=+(best.value>0)
     tally.blocked+=+(best.value>=100)
     tally.oneBlock+=+(a.budget===1&&best.value>=100)
     tally.unopposed+=+(best.value===0)
     a.chosen=best.chosen;targets=best.targets.slice();payment=0;removed=0
     resolve(s)
     assert.equal(p.done.length-old,best.value>=100?0:1)
     tally.success+=p.done.length-old;tally.paid+=+(payment>0);tally.removed+=+(removed>0)
     tally.nonblock+=+(best.value>0&&best.value<100);tally.survivedCrew+=+(removed>0&&p.done.length>old)
    }else computer(s)
    assert(s.energy>=0)
    for(let p of s.p){
     assert.equal([...p.missions,...p.done,...p.queue].sort().join(''),'12345678')
     assert.equal(p.draw.length+p.trash.length+p.field.length+p.hand.length,24)
     let awaiting=s.phase==='response'&&s.p[1-s.turn]===p?s.response.options:[]
     assert.equal([...p.obs,...p.used,...awaiting].sort().join(''),[...proto].sort().join(''))
    }
   }
   if(s.moves===60)tally.draws++;else{assert(won(s.p[s.turn]));tally.first+=+(lead===s.turn);tally.challenger+=+(challenger===s.turn)}
   tally.rounds+=Math.min(30,1+Math.floor(s.moves/2))
  }
 }
}
