// R03a independent encounter domain. Neither imports nor mutates county state.
export const SIZE=8, LIMIT=12, COMMAND=3, GOAL=7;
export const TYPES=Object.freeze({
 infantry:{name:'Infantry',move:2,range:1,resolve:4,mark:'I'},
 archer:{name:'Archers',move:1,range:3,resolve:3,mark:'A'},
 pike:{name:'Pikemen',move:1,range:1,resolve:4,mark:'P'},
 cavalry:{name:'Cavalry',move:3,range:1,resolve:3,mark:'C'},
 ram:{name:'Battering ram',move:2,range:0,resolve:4,mark:'R'}
});
export const OBJECTIVES=[27,36];
export const TERRAIN=Array.from({length:64},(_,i)=>{
 const z=Math.min(i,63-i), x=z%8,y=Math.floor(z/8);
 if(y===3 && ![3,4].includes(x))return 'river';
 if(y===3)return 'bridge';
 if([11,18,21].includes(z))return 'wood';
 if([9,22].includes(z))return 'hill';
 if([3,4,12,20].includes(z))return 'road';
 return 'grass';
});
// Fortification tiles are authored independently from the field encounter.
export const SCENARIOS=Object.freeze(Object.fromEntries(['palisade','keep'].flatMap(kind=>['attack','defend'].map(role=>{
 const keep=kind==='keep',id=kind+'-'+role,attacker=role==='attack'?0:1;
 const structures=keep?{27:4,28:4}:{25:2,26:2,27:3,28:2,30:2};
 const terrain=Array.from({length:64},(_,p)=>p>=24&&p<32?((p===27||keep&&p===28)?'gate':keep?'stonewall':'palisade'):keep&&[16,23].includes(p)?'stonewall':p===18||p===21?'tower':p===19||p===20?'courtyard':p===35||p===43?'road':[33,38,46].includes(p)?'wood':'grass');
 return [id,{id,kind,role,attacker,defender:1-attacker,title:keep?'Stone Keep at Highmere':'Stockade at Willowbank',terrain,structures,objectives:[19,20],goal:3,limit:keep?14:12}];
}))));
export const scenarioFor=s=>Object.hasOwn(SCENARIOS,s.scenario)?SCENARIOS[s.scenario]:null;
export const objectivesFor=s=>scenarioFor(s)?.objectives??OBJECTIVES;
export const commandFor=(s,side)=>scenarioFor(s)?.attacker===side?4:COMMAND;
export const goalFor=s=>scenarioFor(s)?.goal??GOAL;
export const limitFor=s=>scenarioFor(s)?.limit??LIMIT;
export const terrainAt=(s,p)=>scenarioFor(s)?(s.structures[p]===0?'breach':scenarioFor(s).terrain[p]):TERRAIN[p];
export const blocked=(s,p)=>['river','gate','stonewall','palisade'].includes(terrainAt(s,p));
export const structureName=(s,p)=>scenarioFor(s)?.terrain[p]==='gate'?'Gate':'Palisade wall';
export function breachOdds(s,u,p){
 const dice=u.type==='ram'?3:2,threshold=u.type==='ram'?3:Math.min(5,(scenarioFor(s).kind==='keep'?5:4)+(s.schemaVersion===2&&u.type!=='infantry'?1:0));
 const chance=(7-threshold)/6;
 return {dice,threshold,p:chance,any:1-(1-chance)**dice,expected:dice*chance};
}
export const other=s=>s===0?1:0;
export const distance=(a,b)=>Math.abs(a%8-b%8)+Math.abs((a>>3)-(b>>3));
export const neighbors=p=>[p%8>0?p-1:-1,p%8<7?p+1:-1,p>=8?p-8:-1,p<56?p+8:-1].filter(n=>n>=0);
const HOME=[7,0];
const check=(x,m)=>{if(!x)throw Error(m)};
const int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
const live=u=>u.resolve>0;
export const at=(s,p)=>s.units.find(u=>live(u)&&u.pos===p);
export const label=u=>TYPES[u.type].name;
export const coord=p=>'ABCDEFGH'[p%8]+(8-(p>>3));
const setup=[['infantry',51],['infantry',52],['archer',59],['pike',50],['cavalry',53]];
export function fresh(seed=crypto.getRandomValues(new Uint32Array(1))[0],id=crypto.randomUUID(),first=0){
 return validate({schemaVersion:1,id,revision:0,seed:seed>>>0,round:1,first,turn:first,cp:[3,3],score:[0,0],
 units:[0,1].flatMap(side=>setup.map(([type,pos],i)=>({id:side+'-'+i,side,type,pos:side===0?pos:63-pos,resolve:TYPES[type].resolve,used:false}))),
 result:null,log:[],lastRoll:null});
}
function siegeSetup(c,side){
 return side===c.attacker?[['infantry',51],['infantry',52],['archer',59],['archer',50],['cavalry',53],['ram',43]]:[['infantry',10],['infantry',13],['archer',18],['pike',3]];
}
export function freshSiege(scenario,seed=crypto.getRandomValues(new Uint32Array(1))[0],id=crypto.randomUUID(),first=0){
 const c=SCENARIOS[scenario];check(c,'Unknown fortification');
 return validate({schemaVersion:1,id,revision:0,seed:seed>>>0,round:1,first,turn:first,cp:[c.attacker===0?4:3,c.attacker===1?4:3],score:[0,0],scenario,structures:{...c.structures},
 units:[0,1].flatMap(side=>siegeSetup(c,side).map(([type,pos],i)=>({id:side+'-'+i,side,type,pos,resolve:TYPES[type].resolve,used:false}))),result:null,log:[],lastRoll:null});
}
export function validate(s){
 check(s&&[1,2].includes(s.schemaVersion)&&typeof s.id==='string'&&s.id.length>0&&s.id.length<=100&&int(s.revision,0,1000)&&int(s.seed,0,4294967295),'Invalid encounter header');
 const c=scenarioFor(s);check(s.scenario===undefined||c,'Invalid scenario');
 if(c)check(s.structures&&Object.keys(s.structures).length===Object.keys(c.structures).length&&Object.entries(c.structures).every(([p,h])=>int(s.structures[p],0,h)),'Invalid structures');
 check(int(s.round,1,limitFor(s))&&int(s.first,0,1)&&int(s.turn,0,1),'Invalid encounter turn');
 check(Array.isArray(s.cp)&&s.cp.length===2&&s.cp.every((x,i)=>int(x,0,commandFor(s,i)))&&Array.isArray(s.score)&&s.score.length===2&&s.score.every(x=>int(x,0,limitFor(s)*2)),'Invalid encounter counters');
 check(Array.isArray(s.units)&&(s.schemaVersion===1?s.units.length===10:s.units.length>=2&&s.units.length<=32&&[0,1].every(side=>s.units.filter(u=>u.side===side).length>=1&&s.units.filter(u=>u.side===side).length<=16)),'Invalid companies');
 const occupied=new Set();
 const expected=s.schemaVersion===2?s.units:[0,1].flatMap(side=>(c?siegeSetup(c,side):setup).map(([type],i)=>({side,type,id:side+'-'+i})));const ids=new Set();
 for(let i=0;i<expected.length;i++){const u=s.units[i],{side,type,id}=expected[i];
 check(u&&u.id===id&&u.side===side&&u.type===type&&[0,1].includes(side)&&Object.hasOwn(TYPES,type)&&!ids.has(id)&&(s.schemaVersion===1||typeof id==='string'&&/^c[0-9]+$/.test(id)&&type!=='ram')&&int(u.pos,0,63)&&!blocked(s,u.pos)&&int(u.resolve,0,TYPES[type].resolve)&&typeof u.used==='boolean','Invalid company');
 ids.add(id);if(live(u)){check(!occupied.has(u.pos),'Overlapping companies');occupied.add(u.pos);}
 }
 check(s.result===null||(s.result&&[0,1,null].includes(s.result.winner)&&['objectives','withdrawal','round limit','concession'].includes(s.result.reason)),'Invalid outcome');
 check(s.result!==null||s.cp[s.turn]>0,'Invalid active turn');
 check(Array.isArray(s.log)&&s.log.length<=16&&s.log.every(x=>typeof x==='string'&&x.length<=250),'Invalid report');
 const r=s.lastRoll;check(r===null||(r&&typeof r.attacker==='string'&&typeof r.defender==='string'&&int(r.threshold,3,5)&&Array.isArray(r.dice)&&int(r.dice.length,2,3)&&r.dice.every(x=>int(x,1,6))&&r.hits===r.dice.filter(x=>x>=r.threshold).length),'Invalid dice report');
 return s;
}
function walk(s,u){
 const max=TYPES[u.type].move, costs=new Map([[u.pos,0]]), queue=[u.pos];
 while(queue.length){const p=queue.shift();for(const n of neighbors(p)){
 if(at(s,n)||blocked(s,n))continue;
 const cost=costs.get(p)+(['wood','hill'].includes(terrainAt(s,n))?Math.min(2,max):1);
 if(cost<=max&&cost<(costs.get(n)??Infinity)){costs.set(n,cost);queue.push(n)}
 }}
 costs.delete(u.pos);return [...costs.keys()];
}
// Tower elevation is determined by the original endpoints.
function clearShot(s,a,b){
 const elevated=!!scenarioFor(s)&&(terrainAt(s,a)==='tower'||terrainAt(s,b)==='tower');
 function path(p){
  if(distance(p,b)===1)return true;
  return neighbors(p).some(n=>distance(n,b)<distance(p,b)&&(n===b||(!at(s,n)&&terrainAt(s,n)!=='wood'&&(elevated||!scenarioFor(s)||!blocked(s,n))&&path(n))));
 }
 return path(a);
}
// Read-only explanation using the same range and obstruction rules as legal().
export function attackReason(s,u,v){
 if(!u||!v||u.side===v.side)return 'Select an opposing company.';
 if(s.result)return 'The encounter has ended.';
 if(!live(u))return 'This company has withdrawn.';
 if(!live(v))return 'That company has withdrawn.';
 if(u.side!==s.turn||!s.cp[u.side])return 'Wait for your next order.';
 if(u.used)return 'This company has already acted this round.';
 if(u.type==='ram')return 'The ram challenges structures, not companies.';
 const d=distance(u.pos,v.pos),r=TYPES[u.type].range;
 if(d>r)return 'Out of range: '+d+' squares away; '+label(u)+' can challenge up to '+r+'.';
 if(u.type==='archer'&&!clearShot(s,u.pos,v.pos))return scenarioFor(s)?'Shot blocked on every shortest route. Towers allow shots over walls, but companies and woods still obstruct arrows. Ground-level shots require a clear route.':'Shot blocked by a company or woods on every shortest route. Reposition the archers or clear a route.';
 return null;
}
export function odds(s,u,v){
 const support=s.units.some(w=>live(w)&&w.side===u.side&&w.id!==u.id&&distance(w.pos,v.pos)===1);
 const cover=['wood','hill','tower'].includes(terrainAt(s,v.pos))||(v.type==='pike'&&u.type==='cavalry');
 const exposed=(u.type==='cavalry'&&terrainAt(s,v.pos)==='grass')||(u.type==='archer'&&terrainAt(s,u.pos)==='hill');
 const threshold=cover?5:exposed?3:4,dice=support?3:2,p=(7-threshold)/6;
 return {dice,threshold,p,any:1-(1-p)**dice,expected:dice*p,support,cover};
}
export function legal(s,side=s.turn){
 if(s.result||side!==s.turn||s.cp[side]===0)return [];
 const out=[{type:'pass'}];
 for(const u of s.units.filter(u=>live(u)&&u.side===side&&!u.used)){
 for(const pos of walk(s,u))out.push({type:'move',unit:u.id,pos});
 for(const v of s.units.filter(v=>live(v)&&v.side!==side)){
 if(u.type!=='ram'&&distance(u.pos,v.pos)<=TYPES[u.type].range&&(u.type!=='archer'||clearShot(s,u.pos,v.pos)))out.push({type:'attack',unit:u.id,target:v.id});
 }
 const c=scenarioFor(s);
 if(c&&side===c.attacker&&(s.schemaVersion===2||['ram','infantry'].includes(u.type)))for(const p of neighbors(u.pos))if(s.structures[p]>0)out.push({type:'breach',unit:u.id,pos:p});
 const home=c?(side===c.attacker?7:0):HOME[side];
 // Rally by falling back one square toward home; no moving through occupied terrain.
 for(const pos of neighbors(u.pos).filter(p=>!at(s,p)&&!blocked(s,p)&&Math.abs((p>>3)-home)<Math.abs((u.pos>>3)-home)))if(u.resolve<TYPES[u.type].resolve)out.push({type:'retreat',unit:u.id,pos});
 }
 return out;
}
const same=(a,b)=>a.type===b.type&&a.unit===b.unit&&a.pos===b.pos&&a.target===b.target;
function record(s,msg){s.log=[msg,...s.log].slice(0,16)}
const title=side=>side===0?'Crown':'Rival';
function finish(s,winner,reason){s.result={winner,reason};record(s,winner===null?'The encounter ends in a draw.':title(winner)+' prevails by '+reason+'.')}
function resolveTotal(s,side){return s.units.filter(u=>u.side===side).reduce((a,u)=>a+u.resolve,0)}
function settle(s){
 const left=[resolveTotal(s,0),resolveTotal(s,1)];if(!left[0]||!left[1]){finish(s,left[0]?0:left[1]?1:null,'withdrawal');return}
 if(s.cp.some(Boolean)){s.turn=s.cp[other(s.turn)]?other(s.turn):s.turn;return}
 const c=scenarioFor(s),control=[0,0];for(const p of objectivesFor(s)){const u=at(s,p);if(u&&(!c||(u.side===c.attacker&&u.type!=='ram')))control[u.side]++}s.score=s.score.map((n,i)=>n+control[i]);
 record(s,'Round '+s.round+' control: Crown +'+control[0]+', Rival +'+control[1]+'.');
 if(c&&s.score[c.attacker]>=c.goal){finish(s,c.attacker,'objectives');return}
 if(c&&s.round===c.limit){finish(s,c.defender,'round limit');return}
 if(!c&&(Math.max(...s.score)>=GOAL||s.round===LIMIT)){
 const diff=s.score[0]-s.score[1]||left[0]-left[1];finish(s,diff>0?0:diff<0?1:null,Math.max(...s.score)>=GOAL?'objectives':'round limit');return
 }
 s.round++;s.first=other(s.first);s.turn=s.first;s.cp=[commandFor(s,0),commandFor(s,1)];for(const u of s.units)u.used=false;
}
function die(s){s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;return 1+Math.floor(s.seed/4294967296*6);}
export function apply(s,a){
 validate(s);check(a&&a.revision===s.revision,'Encounter changed; reload first');
 check(!s.result,'Encounter already finished');check(a.type==='concede'||legal(s).some(x=>same(x,a)),'Illegal order');
 const n=structuredClone(s),side=n.turn;n.revision++;if(n.schemaVersion===2)n.lastRoll=null;
 if(a.type==='concede'){finish(n,other(side),'concession');return validate(n)}
 if(a.type==='pass'){n.cp[side]=0;record(n,title(side)+' ends orders.')}
 else{
 const u=n.units.find(x=>x.id===a.unit);n.cp[side]--;u.used=true;
 if(a.type==='move'||a.type==='retreat'){const from=u.pos;u.pos=a.pos;if(a.type==='retreat')u.resolve++;
 record(n,title(side)+' '+label(u)+(a.type==='retreat'?' rallies at ':' moves to ')+coord(u.pos)+' from '+coord(from)+'.');}
 else if(a.type==='breach'){const o=breachOdds(n,u,a.pos),dice=Array.from({length:o.dice},()=>die(n)),hits=dice.filter(x=>x>=o.threshold).length;const from=n.structures[a.pos];n.structures[a.pos]=Math.max(0,from-hits);n.lastRoll={attacker:title(side)+' '+label(u),defender:structureName(n,a.pos)+' '+coord(a.pos),threshold:o.threshold,dice,hits};record(n,title(side)+' '+label(u)+' rolls '+dice.join(', ')+' → '+n.lastRoll.defender+' integrity '+from+' to '+n.structures[a.pos]+(n.structures[a.pos]===0?' — breach open!':'.'));}
 else{const v=n.units.find(x=>x.id===a.target),o=odds(n,u,v),dice=Array.from({length:o.dice},()=>die(n)),hits=dice.filter(x=>x>=o.threshold).length;
 v.resolve=Math.max(0,v.resolve-hits);n.lastRoll={attacker:title(side)+' '+label(u),defender:title(v.side)+' '+label(v),threshold:o.threshold,dice,hits};
 record(n,title(side)+' '+label(u)+' rolls '+dice.join(', ')+' → '+hits+' resolve'+(!v.resolve?'; '+label(v)+' withdraws.':'.'));}
 }
 settle(n);return validate(n);
}
export function action(s,a){return apply(s,{...a,revision:s.revision})}

// Actual strategic companies; no practice-only units or generated garrison.
export function freshRoster({rosters,scenario,seed,id,first=0}){
 const c=SCENARIOS[scenario],state={schemaVersion:2,id,revision:0,seed:seed>>>0,round:1,first,turn:first,cp:[c?.attacker===0?4:3,c?.attacker===1?4:3],score:[0,0],units:[],result:null,log:[],lastRoll:null};
 if(c){state.scenario=scenario;state.structures={...c.structures};}
 const ranks=[3,4,2,5,1,6,0,7],bottom=[6,7,5].flatMap(y=>ranks.map(x=>8*y+x)),top=bottom.map(p=>63-p);
 for(let side=0;side<2;side++){
  const spots=(c?(side===c.attacker?bottom:[18,21,19,20,...top]):side===0?bottom:top).filter((x,i,a)=>a.indexOf(x)===i&&!blocked(state,x));
  for(let i=0;i<rosters[side].length;i++){const u=rosters[side][i];state.units.push({id:'c'+u.id,side,type:u.type,pos:spots[i],resolve:TYPES[u.type].resolve,used:false});}
 }
 return validate(state);
}
