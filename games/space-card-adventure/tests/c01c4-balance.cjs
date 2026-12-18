const assert=require('assert'),fs=require('fs')
eval(fs.readFileSync('games/space-card-adventure/match.js','utf8')+`
const N=+(process.env.N||1000)
for(const mode of ['reserve-v-spend','reserve-v-reserve','spend-v-spend']){
 let stats={games:0,rounds:0,first:0,challenger:0,draws:0,attempts:0,success:0,effective:0,payments:0}
 for(let seed=1;seed<=N;seed++)for(let challenger of [0,1])for(let lead of [0,1]){
  let z=seed;Math.random=()=>((z=Math.imul(1664525,z)+1013904223>>>0)/4294967296)
  let s=start(preset,lead);redraw(s.p[0],s.p[0].hand.flatMap((x,i)=>cards[x].type==='Event'?[i]:[]));s.phase='play'
  while(s.phase!=='over'){
   if(s.phase==='discard'){while(s.p[0].hand.length>8)s.p[0].trash.push(s.p[0].hand.pop());finish(s)}
   else if(s.phase==='response'){
    const p=s.p[s.turn],n=p.done.length
    s.response.chosen=bestDefense(s)
    const o=obstacleOutcome(s);stats.attempts++;stats.effective+=+(o.blocked||o.paid>0);stats.payments+=o.paid
    resolve(s);assert.equal(p.done.length-n,o.blocked?0:1);stats.success+=p.done.length-n
   }else{assert.equal(s.energy,3);computer(s,mode==='reserve-v-reserve'||mode==='reserve-v-spend'&&s.turn===challenger)}
   assert(s.energy>=0)
   for(let p of s.p){
    assert.equal([...p.missions,...p.done,...p.queue].sort().join(''),'12345678')
    assert.equal(p.missions.length,Math.min(3,8-p.done.length))
    assert.equal(p.draw.length+p.trash.length+p.field.length+p.hand.length,24)
    const awaiting=s.phase==='response'&&s.p[1-s.turn]===p?s.response.options:[]
    assert.equal([...p.obs,...p.used,...awaiting].sort().join(''),[...preset[1]].sort().join(''))
   }
  }
  stats.games++;stats.rounds+=Math.min(30,1+Math.floor(s.moves/2))
  if(s.moves===60)stats.draws++;else{assert(won(s.p[s.turn]));stats.first+=+(lead===s.turn);stats.challenger+=+(challenger===s.turn)}
 }
 console.log(mode,JSON.stringify(stats))
}
`)
