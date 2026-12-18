const assert=require('assert'),fs=require('fs'),vm=require('vm')
const base='games/space-card-adventure/',source=fs.readFileSync(base+'match.js','utf8'),table=fs.readFileSync(base+'table.js','utf8')
let app={},dialog={showModal(){},close(){}},data=null
function context(){return vm.createContext({localStorage:{getItem:()=>data,setItem:(k,v)=>data=v},window:{scrollY:0,scrollTo(){}},document:{querySelector:x=>x==='main'?app:dialog},confirm:()=>true})}
let c=context(),run=x=>vm.runInContext(x,c)
run(source+'\n'+table)
let checks=0
function check(name,fn){fn();checks++;console.log('PASS',name)}
function scenario(opts='CA',energy=1,old=false,turn=0){
 run(`s=start(deck,${turn});s.phase='play';s.energy=${energy};if(${old})delete s.rules;s.p[${turn}].field=['a','f','h'];s.p[${turn}].missions=['6','1','2'];s.p[${turn}].queue=['3','4','5','7','8'];s.p[${1-turn}].obs=list('${opts}');s.p[${1-turn}].used=[];sel=[];render()`)
}
check('minimum draws with unchanged budget',()=>{
 scenario('CAA',1);run("s.p[0].field=['a','f'];attempt(s,'1',[0,1])")
 assert.equal(run('s.response.budget'),1);assert.equal(run('s.response.options.length'),2)
 assert.equal(run('obstacleOutcome(s,[0])'),null)
})
check('zero allowance yields zero draws',()=>{scenario();run("s.p[0].cleared['6']=2;attempt(s,'6',[0,1,2])");assert.equal(run('s.response.options.length'),0)})
check('legacy positive allowance uses original draws and barrier',()=>{scenario('CAB',1,true);run("s.p[0].field=['a','f'];attempt(s,'1',[0,1])");assert.equal(run('s.response.options.length'),1);scenario('CA',1,true);run("attempt(s,'6',[0,1,2]);s.response.chosen=[0]");assert(run('obstacleOutcome(s).blocked'))})
check('explicit pay and restore pending choice',()=>{
 scenario();run("commit('6')");assert.equal(run('s.phase'),'payment');assert(app.innerHTML.includes('Pay 1 point & complete mission'));assert.equal(run('s.energy'),1)
 const prior=data;c=context();run(source+'\n'+table);assert.equal(data,prior);assert.equal(run('s.phase'),'payment')
 run('payment(true)');assert.equal(run("s.p[0].done.includes('6')"),true);assert(app.innerHTML.includes('overcome by spending 1 action point'))
 assert.equal(run("s.p[0].cleared['6']"),1);let score=run('score(s.p[0])');run('payment(true)');assert.equal(run('score(s.p[0])'),score)
})
check('decline payment fails without scoring',()=>{scenario();run("commit('6');payment(false)");assert.equal(run('score(s.p[0])'),0);assert(app.innerHTML.includes('Solar flare blocked'))})
check('zero reserve blocks without prompt',()=>{scenario('CA',0);run("commit('6')");assert.notEqual(run('s.phase'),'payment');assert.equal(run('score(s.p[0])'),0)})
check('skill match requires no payment',()=>{scenario();run("s.p[0].boost='SE';attempt(s,'6',[0,1,2]);s.response.chosen=[0]");assert.equal(run('obstacleOutcome(s).paid'),0);assert(!run('obstacleOutcome(s).blocked'))})
check('Explorer pays under same rule',()=>{scenario('CA',1,false,1);run("attempt(s,'6',[0,1,2]);obstacle(0)");assert(app.innerHTML.includes('Explorer will spend 1 point'));run('resolveWithFeedback(s);advance()');assert.equal(run('score(s.p[1])'),35);assert(app.innerHTML.includes('overcome by spending 1 action point'))})
check('best defense prefers block over forced payment',()=>{scenario('CB',1);run("attempt(s,'6',[0,1,2])");assert.equal(run('bestDefense(s).join()'),'1')})
check('multiple disruptions require enough points',()=>{scenario();run("attempt(s,'6',[0,1,2]);s.response={...s.response,budget:4,options:['C','C'],chosen:[0,1]}");assert.equal(run('obstacleOutcome(s).paid'),1);assert(run('obstacleOutcome(s).blocked'));run('s.energy=2');assert.equal(run('obstacleOutcome(s).paid'),2);assert(!run('obstacleOutcome(s).blocked'))})
check('invalid selections do not mutate',()=>{scenario();run("attempt(s,'6',[0,1,2]);s.response.chosen=[0,0]");let prior=run('JSON.stringify(s)');assert.equal(run('resolve(s)'),false);assert.equal(run('JSON.stringify(s)'),prior)})
check('legacy C01 save rule preserved',()=>{scenario();run("delete s.rules;for(let p of s.p)delete p.queue;finish(s)");assert.equal(run('s.energy'),6);assert.equal(run('target(s.p[0])'),100)})
check('rematch starts the new rule and deck remains editable',()=>{run('begin()');assert.equal(run('s.rules'),'C01c-4');assert.equal(run('s.energy'),3);assert.equal(run("count(list(preset[1]),'C')"),2);assert(run('valid(deck)'))})
check('winning payment deducts exactly one, cannot score twice',()=>{
 scenario();run("s.p[0].done=['3','5','7'];s.p[0].queue=['4','8'];attempt(s,'6',[0,1,2]);s.response.chosen=[0];s.phase='payment';save();payment(true)")
 assert.equal(run('s.phase'),'over');assert.equal(run('s.energy'),0);assert.equal(run('score(s.p[0])'),130);run('payment(true)');assert.equal(run('score(s.p[0])'),130)
})
check('new match uses prior C01b save namespace',()=>{
 let old=run("JSON.stringify({version:1,deck,s:{...start(deck,0),rules:undefined,phase:'play'}})")
 data=old;c=context();run(source+'\n'+table);assert.equal(data,old);assert(!run('disruptions(s)'));assert(app.innerHTML.includes('Original obstacles'));assert.equal(run('s.energy'),3)
})
console.log(checks+' checks passed')
