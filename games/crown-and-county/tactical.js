// R03a independent encounter domain. Neither imports nor mutates county state.
export const SIZE=8, LIMIT=12, COMMAND=3, GOAL=7;
export const TYPES=Object.freeze({
 infantry:{name:'Infantry',move:2,range:1,resolve:4,mark:'I'},
 archer:{name:'Archers',move:1,range:3,resolve:3,mark:'A'},
 pike:{name:'Pikemen',move:1,range:1,resolve:4,mark:'P'},
 cavalry:{name:'Cavalry',move:3,range:1,resolve:3,mark:'C'}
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
export function validate(s){
 check(s&&s.schemaVersion===1&&typeof s.id==='string'&&s.id.length>0&&s.id.length<=100&&int(s.revision,0,1000)&&int(s.seed,0,4294967295),'Invalid encounter header');
 check(int(s.round,1,LIMIT)&&int(s.first,0,1)&&int(s.turn,0,1),'Invalid encounter turn');
 check(Array.isArray(s.cp)&&s.cp.length===2&&s.cp.every(x=>int(x,0,COMMAND))&&Array.isArray(s.score)&&s.score.length===2&&s.score.every(x=>int(x,0,LIMIT*2)),'Invalid encounter counters');
 check(Array.isArray(s.units)&&s.units.length===10,'Invalid companies');
 const occupied=new Set();
 for(let i=0;i<10;i++){const u=s.units[i],side=Math.floor(i/5),type=setup[i%5][0];
 check(u&&u.id===side+'-'+i%5&&u.side===side&&u.type===type&&int(u.pos,0,63)&&TERRAIN[u.pos]!=='river'&&int(u.resolve,0,TYPES[type].resolve)&&typeof u.used==='boolean','Invalid company');
 if(live(u)){check(!occupied.has(u.pos),'Overlapping companies');occupied.add(u.pos);}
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
 if(at(s,n)||TERRAIN[n]==='river')continue;
 const cost=costs.get(p)+(['wood','hill'].includes(TERRAIN[n])?Math.min(2,max):1);
 if(cost<=max&&cost<(costs.get(n)??Infinity)){costs.set(n,cost);queue.push(n)}
 }}
 costs.delete(u.pos);return [...costs.keys()];
}
// Archers can shoot along an unobstructed shortest orthogonal path; woods/companies block intermediate squares.
function clearShot(s,a,b){
 if(distance(a,b)===1)return true;
 return neighbors(a).some(n=>distance(n,b)<distance(a,b)&&(n===b||(!at(s,n)&&TERRAIN[n]!=='wood'&&clearShot(s,n,b))));
}
// Read-only explanation using the same range and obstruction rules as legal().
export function attackReason(s,u,v){
 if(!u||!v||u.side===v.side)return 'Select an opposing company.';
 if(s.result)return 'The encounter has ended.';
 if(!live(u))return 'This company has withdrawn.';
 if(!live(v))return 'That company has withdrawn.';
 if(u.side!==s.turn||!s.cp[u.side])return 'Wait for your next order.';
 if(u.used)return 'This company has already acted this round.';
 const d=distance(u.pos,v.pos),r=TYPES[u.type].range;
 if(d>r)return 'Out of range: '+d+' squares away; '+label(u)+' can challenge up to '+r+'.';
 if(u.type==='archer'&&!clearShot(s,u.pos,v.pos))return 'Shot blocked by a company or woods on every shortest route. Reposition the archers or clear a route.';
 return null;
}
export function odds(s,u,v){
 const support=s.units.some(w=>live(w)&&w.side===u.side&&w.id!==u.id&&distance(w.pos,v.pos)===1);
 const cover=['wood','hill'].includes(TERRAIN[v.pos])||(v.type==='pike'&&u.type==='cavalry');
 const exposed=(u.type==='cavalry'&&TERRAIN[v.pos]==='grass')||(u.type==='archer'&&TERRAIN[u.pos]==='hill');
 const threshold=cover?5:exposed?3:4,dice=support?3:2,p=(7-threshold)/6;
 return {dice,threshold,p,any:1-(1-p)**dice,expected:dice*p,support,cover};
}
export function legal(s,side=s.turn){
 if(s.result||side!==s.turn||s.cp[side]===0)return [];
 const out=[{type:'pass'}];
 for(const u of s.units.filter(u=>live(u)&&u.side===side&&!u.used)){
 for(const pos of walk(s,u))out.push({type:'move',unit:u.id,pos});
 for(const v of s.units.filter(v=>live(v)&&v.side!==side)){
 if(distance(u.pos,v.pos)<=TYPES[u.type].range&&(u.type!=='archer'||clearShot(s,u.pos,v.pos)))out.push({type:'attack',unit:u.id,target:v.id});
 }
 // Rally by falling back one square toward home; no moving through occupied terrain.
 for(const pos of neighbors(u.pos).filter(p=>!at(s,p)&&TERRAIN[p]!=='river'&&Math.abs((p>>3)-HOME[side])<Math.abs((u.pos>>3)-HOME[side])))if(u.resolve<TYPES[u.type].resolve)out.push({type:'retreat',unit:u.id,pos});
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
 const control=[0,0];for(const p of OBJECTIVES){const u=at(s,p);if(u)control[u.side]++}s.score=s.score.map((n,i)=>n+control[i]);
 record(s,'Round '+s.round+' control: Crown +'+control[0]+', Rival +'+control[1]+'.');
 if(Math.max(...s.score)>=GOAL||s.round===LIMIT){
 const diff=s.score[0]-s.score[1]||left[0]-left[1];finish(s,diff>0?0:diff<0?1:null,Math.max(...s.score)>=GOAL?'objectives':'round limit');return
 }
 s.round++;s.first=other(s.first);s.turn=s.first;s.cp=[COMMAND,COMMAND];for(const u of s.units)u.used=false;
}
function die(s){s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;return 1+Math.floor(s.seed/4294967296*6);}
export function apply(s,a){
 validate(s);check(a&&a.revision===s.revision,'Encounter changed; reload first');
 check(!s.result,'Encounter already finished');check(a.type==='concede'||legal(s).some(x=>same(x,a)),'Illegal order');
 const n=structuredClone(s),side=n.turn;n.revision++;
 if(a.type==='concede'){finish(n,other(side),'concession');return validate(n)}
 if(a.type==='pass'){n.cp[side]=0;record(n,title(side)+' ends orders.')}
 else{
 const u=n.units.find(x=>x.id===a.unit);n.cp[side]--;u.used=true;
 if(a.type==='move'||a.type==='retreat'){const from=u.pos;u.pos=a.pos;if(a.type==='retreat')u.resolve++;
 record(n,title(side)+' '+label(u)+(a.type==='retreat'?' rallies at ':' moves to ')+coord(u.pos)+' from '+coord(from)+'.');}
 else{const v=n.units.find(x=>x.id===a.target),o=odds(n,u,v),dice=Array.from({length:o.dice},()=>die(n)),hits=dice.filter(x=>x>=o.threshold).length;
 v.resolve=Math.max(0,v.resolve-hits);n.lastRoll={attacker:title(side)+' '+label(u),defender:title(v.side)+' '+label(v),threshold:o.threshold,dice,hits};
 record(n,title(side)+' '+label(u)+' rolls '+dice.join(', ')+' → '+hits+' resolve'+(!v.resolve?'; '+label(v)+' withdraws.':'.'));}
 }
 settle(n);return validate(n);
}
export function action(s,a){return apply(s,{...a,revision:s.revision})}
