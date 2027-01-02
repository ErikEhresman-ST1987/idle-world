import {rivalPriority} from './rival-personalities.js';
import {pendingOffers,setPendingOffers,recordCorrespondence} from './regional-council.js';
// Strategic encounter owner: all changes are made on the private transaction candidate.
import {HOUSES,COUNTIES,neighbors,settleOwnership,validateOwnership} from './regional-ownership.js';
import {TYPES,armySize,access} from './regional-army.js';
import {freshRoster,validate as validateBoard,action as boardAction,scenarioFor} from './encounter-engine.js';
import {choose} from './encounter-ai.js';
import {activeProtector,protectionCompanies} from './regional-territory.js';
import {MAX} from './definitions.js';
const check=(x,m)=>{if(!x)throw Error(m)};
const exact=(x,k)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).length===k.length&&k.every(y=>Object.hasOwn(x,y));
const tacticalType={infantry:'infantry',archers:'archer',pikes:'pike',knights:'cavalry'};
export const ROSTER_LIMIT=16;
export const freshEncounters=()=>({pending:null,lastAssault:Object.fromEntries(HOUSES.map(h=>[h,null])),history:[]});
const findArmy=(s,id)=>s.military.armies.find(a=>a.id===id);
const defenders=(s,h,c)=>s.military.armies.filter(a=>a.owner===h&&a.county===c);
// Local militia is derived, not a recruitable strategic army. Reserved tactical IDs are never discharged as strategic companies.
export function localMilitia(s,c){const e=s.region.counties[c].economy;return Array.from({length:Math.max(1,Math.min(8,Math.floor(e.population/48)))},(_,i)=>({id:900000000+i,type:i%3===2?'archers':'infantry'}));}
const localContest=(r,owner,origin,target)=>origin===target&&r.ownership.owners[target]===null&&neighbors(target).some(id=>r.ownership.owners[id]===owner);
export function assaultQuote(s,a,target){
 const r=s.region,host=r.ownership.owners[target],count=a?armySize(a):0,def=host===null?localMilitia(s,target).length*4+protectionCompanies(s,target).reduce((n,c)=>n+TYPES[c.type].size,0):defenders(s,host,target).reduce((n,x)=>n+armySize(x),0);let reason='';
 if(!a||!COUNTIES.includes(target)||(host!==null&&!HOUSES.includes(host))||host===a.owner)reason='Assault requires an independent or rival-held county';
 else if(host===null&&activeProtector(s,target)===a.owner)reason='Cannot assault a county under your protection';
 else if(!localContest(r,a.owner,a.county,target)&&(!neighbors(a.county).includes(target)||r.ownership.owners[a.county]!==a.owner))reason='Assault from an adjacent county held by your house';
 else if(a.destination)reason='Cancel the march first';
 else if(s.encounters?.pending)reason='Resolve the current encounter first';
 else if(s.encounters?.lastAssault[a.owner]===r.turn)reason='One assault per house per strategic turn';
 else if(count<8)reason='At least 8 soldiers required';
 else if(r.counties[a.county].economy.resources.grain<count)reason='Army needs enough grain at departure';
 else if(s.council.diplomacy.treaties.some(t=>t.pair===[a.owner,host].sort().join(':')&&['nonaggression','defense','alliance'].includes(t.type)&&t.start<=r.turn&&t.end>r.turn))reason='End the non-aggression or security treaty in Court before assaulting';
 const levels=r.counties[target]?.economy.levels,kind=levels?.keep?'keep':levels?.palisade?'palisade':'field';
 return {reason,attackers:count,defenders:def,kind,host};
}
function participants(s,p){const att=findArmy(s,p.army),def=defenders(s,p.defender,p.target);return [att?.companies??[],p.defender===null?[...protectionCompanies(s,p.target),...localMilitia(s,p.target)]:def.flatMap(a=>a.companies)];}
function rosters(s,p){const lists=participants(s,p),order=p.attacker==='player'||(p.protector??p.defender)!=='player'?lists:[lists[1],lists[0]];return order.map(list=>list.slice(0,ROSTER_LIMIT).map(c=>({id:c.id,type:tacticalType[c.type]})));}
export const sideHouse=(p,side)=>{const defender=p.protector??p.defender;return side===0?(defender==='player'?defender:p.attacker):(defender==='player'?p.attacker:defender);};
export function validateEncounters(s){
 const e=s.encounters,r=s.region;check(exact(e,['pending','lastAssault','history'])&&exact(e.lastAssault,HOUSES)&&Array.isArray(e.history)&&e.history.length<=80,'Invalid encounter ledger');
 for(const t of Object.values(e.lastAssault))check(t===null||Number.isSafeInteger(t)&&t>=0&&t<=r.turn,'Invalid assault turn');
 for(const h of e.history)check(exact(h,['turn','attacker','defender','target','kind','winner','reason','withdrawn','released','disbanded','finalLog','finalRoll'])&&Number.isSafeInteger(h.turn)&&h.turn>=0&&h.turn<=r.turn&&HOUSES.includes(h.attacker)&&(h.defender===null||HOUSES.includes(h.defender))&&h.attacker!==h.defender&&COUNTIES.includes(h.target)&&['field','palisade','keep'].includes(h.kind)&&(h.winner===null||[h.attacker,h.defender].includes(h.winner))&&['objectives','withdrawal','round limit','concession','undefended','negotiated surrender'].includes(h.reason)&&[h.withdrawn,h.disbanded].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=2160)&&Array.isArray(h.finalLog)&&h.finalLog.length<=4&&h.finalLog.every(x=>typeof x==='string'&&x.length<=250)&&(h.finalRoll===null||h.finalRoll&&Array.isArray(h.finalRoll.dice)&&h.finalRoll.dice.length>=2&&h.finalRoll.dice.length<=3&&h.finalRoll.dice.every(d=>Number.isInteger(d)&&d>=1&&d<=6)&&[3,4,5].includes(h.finalRoll.threshold)&&h.finalRoll.hits===h.finalRoll.dice.filter(d=>d>=h.finalRoll.threshold).length&&typeof h.finalRoll.attacker==='string'&&typeof h.finalRoll.defender==='string')&&Array.isArray(h.released)&&h.released.every(c=>COUNTIES.includes(c)),'Invalid encounter history');
 const p=e.pending;if(p===null)return e;
 check((exact(p,['army','attacker','defender','origin','target','kind','board'])||exact(p,['army','attacker','defender','origin','target','kind','board','protector'])&&p.defender===null&&p.protector===activeProtector(s,p.target)&&HOUSES.includes(p.protector)&&p.protector!==p.attacker)&&HOUSES.includes(p.attacker)&&(p.defender===null||HOUSES.includes(p.defender))&&p.attacker!==p.defender&&(localContest(r,p.attacker,p.origin,p.target)||(r.ownership.owners[p.origin]===p.attacker&&neighbors(p.origin).includes(p.target)))&&r.ownership.owners[p.target]===p.defender&&findArmy(s,p.army)?.owner===p.attacker&&findArmy(s,p.army)?.county===p.origin&&findArmy(s,p.army)?.destination===null&&e.lastAssault[p.attacker]===r.turn,'Invalid pending encounter');
 const lv=r.counties[p.target].economy.levels;check(p.kind===(lv.keep?'keep':lv.palisade?'palisade':'field')&&p.board.schemaVersion===2&&!p.board.result,'Invalid pending board');validateBoard(p.board);
 const roster=rosters(s,p);check(roster.every((list,side)=>list.length===p.board.units.filter(u=>u.side===side).length&&list.every(c=>p.board.units.some(u=>u.id==='c'+c.id&&u.side===side&&u.type===c.type))),'Board does not match strategic companies');
 const expected=p.kind==='field'?null:p.kind+'-'+((p.protector??p.defender)==='player'?'defend':'attack');check((p.board.scenario??null)===expected,'Invalid encounter terrain');return e;
}
function discharge(s,ids){let n=0;for(const a of s.military.armies){a.companies=a.companies.filter(c=>{if(!ids.has(c.id))return true;const t=TYPES[c.type],e=s.production[c.home].equipment;check(e[t.gear]+t.size<=MAX,'Equipment storage full');e[t.gear]+=t.size;n++;return false;});}s.military.armies=s.military.armies.filter(a=>a.companies.length);return n;}
function retreat(s,a,target){const possible=neighbors(target).filter(c=>access(s,a.owner,c)).sort((x,y)=>Number(s.region.ownership.owners[y]===a.owner)-Number(s.region.ownership.owners[x]===a.owner));if(possible.length){a.county=possible[0];a.destination=null;return 0;}return discharge(s,new Set(a.companies.map(c=>c.id)));}
function settle(s,p,winner,reason,board=null){
 const removed=new Set(board?.units.filter(u=>!u.resolve).filter(u=>Number(u.id.slice(1))<900000000).map(u=>Number(u.id.slice(1)))??[]),withdrawn=discharge(s,removed);let disbanded=0,released=[];
 const won=winner===p.attacker;
 if(won){if(p.defender===null){const e=s.region.counties[p.target].economy;e.morale=Math.max(0,e.morale-(reason==='negotiated surrender'?5:10));}s.region.ownership.owners[p.target]=p.attacker;const z=settleOwnership(s.region.ownership);s.region.ownership=z.state;released=z.released;validateOwnership(s.region.ownership);
 // All soldiers whose homes have left their house return to civilian life there.
 const lost=new Set(s.military.armies.flatMap(a=>a.companies.filter(c=>s.region.ownership.owners[c.home]!==a.owner).map(c=>c.id)));disbanded+=discharge(s,lost);
 for(const a of [...s.military.armies.filter(a=>a.county===p.target&&a.owner!==p.attacker&&!access(s,a.owner,p.target))])disbanded+=retreat(s,a,p.target);
 const a=findArmy(s,p.army);if(a){a.county=p.target;a.destination=null;}
 }
 // A failed local contest requires withdrawal; adjacent assaults remain at their origin.
 if(!won&&p.origin===p.target){const a=findArmy(s,p.army);if(a)disbanded+=retreat(s,a,p.target);}
 s.encounters.pending=null;s.encounters.history.unshift({turn:s.region.turn,attacker:p.attacker,defender:p.defender,target:p.target,kind:p.kind,winner,reason,withdrawn,released,disbanded,finalLog:board?.log.slice(0,4)??[],finalRoll:board?.lastRoll??null});s.encounters.history=s.encounters.history.slice(0,80);
 // Elimination ends active treaties and pending offers; history/reliability remain.
 const alive=h=>s.region.ownership.capitals[h]!==null;
 s.council.diplomacy.treaties=s.council.diplomacy.treaties.filter(t=>t.pair.split(':').every(alive));const retained=[];for(const o of pendingOffers(s.council)){if(alive(o.from)&&alive('player'))retained.push(o);else recordCorrespondence(s.council,o.from,o.type,'offer-withdrawn',s.region.turn);}setPendingOffers(s.council,retained);
}
// A demand is explicit, consumes the same assault allowance, and never follows merely from marching.
export function surrenderQuote(s,a,target){
 const q=assaultQuote(s,a,target);
 const goodwill=a&&COUNTIES.includes(target)?s.council.influence[target][a.owner].score:0;
 const required=Math.ceil(q.defenders*(q.kind==='keep'?3:q.kind==='palisade'?2.5:2));
 const reason=q.reason||(q.host!==null?'Only independent counties negotiate local surrender':q.attackers<required?'Requires at least '+required+' soldiers to negotiate surrender':goodwill<4?'Requires at least 4 goodwill for a negotiated surrender':'');
 return {...q,required,goodwill,reason};
}
export function demandSurrender(s,owner,army,target){
 const a=findArmy(s,army);check(a?.owner===owner,'Army not controlled');
 const q=surrenderQuote(s,a,target);check(!q.reason,q.reason);
 s.encounters.lastAssault[owner]=s.region.turn;
 settle(s,{army,attacker:owner,defender:null,origin:a.county,target,kind:q.kind},owner,'negotiated surrender');
}
export function beginAssault(s,owner,army,target){
 const a=findArmy(s,army);check(a?.owner===owner,'Army not controlled');const q=assaultQuote(s,a,target);check(!q.reason,q.reason);
 const protector=q.host===null?activeProtector(s,target):null;
 const p={army,attacker:owner,defender:q.host,origin:a.county,target,kind:q.kind,board:null,...(protector?{protector}:{})};s.encounters.lastAssault[owner]=s.region.turn;
 if(!q.defenders){settle(s,p,owner,'undefended');return;}
 const roster=rosters(s,p);const scenario=q.kind==='field'?undefined:q.kind+'-'+((protector??q.host)==='player'?'defend':'attack');
 const seed=(s.region.counties[target].economy.seed^Math.imul(s.region.revision+1,2654435761)^army)>>>0;
 p.board=freshRoster({rosters:roster,scenario,seed,id:'enc-'+s.region.revision+'-'+army,first:(protector??q.host)==='player'?1:0});s.encounters.pending=p;
}
export function tacticalOrder(s,a){
 const p=s.encounters.pending;check(p,'No pending encounter');const b=p.board,house=sideHouse(p,b.turn);
 check(a.type==='rival-order'?house!=='player':house==='player','Wrong side to act');
 const order=a.type==='rival-order'?choose(b):{type:a.order,unit:a.unit,pos:a.pos,target:a.target};
 p.board=boardAction(b,order);if(p.board.result){const {winner,reason}=p.board.result;settle(s,p,winner===null?null:sideHouse(p,winner)===p.attacker?p.attacker:p.defender,reason,p.board);}
}
export function rivalAssault(s){
 if(s.region.turn%6!==0||s.encounters.pending||!s.region.ownership.capitals.player)return;
 const choices=s.military.armies.filter(a=>a.owner!=='player').flatMap(a=>[a.county,...neighbors(a.county)].map(target=>({a,target,q:assaultQuote(s,a,target)}))).filter(x=>!x.q.reason&&x.q.attackers>=Math.max(8,x.q.defenders*(x.a.owner==='builder'?1.25:1.4-(rivalPriority(x.a.owner,'expansion')-3)*.08))).sort((x,y)=>(y.q.attackers-y.q.defenders)-(x.q.attackers-x.q.defenders)||x.a.id-y.a.id);
 if(!choices.length)return;choices.sort((x,y)=>(s.encounters.lastAssault[x.a.owner]??-1)-(s.encounters.lastAssault[y.a.owner]??-1));const {a,target}=choices[0];if(!surrenderQuote(s,a,target).reason){demandSurrender(s,a.owner,a.id,target);return;}beginAssault(s,a.owner,a.id,target);
 // Rival-only encounter uses exactly the same board and legal policy for both houses.
 if(s.encounters.pending&&![s.encounters.pending.attacker,s.encounters.pending.protector??s.encounters.pending.defender].includes('player')){let i=0;while(s.encounters.pending&&i++<150)tacticalOrder(s,{type:'rival-order'});check(!s.encounters.pending,'Rival encounter did not finish');}
}
export function reserveCounts(s,p){const list=participants(s,p);return {attacker:Math.max(0,list[0].length-ROSTER_LIMIT),defender:Math.max(0,list[1].length-ROSTER_LIMIT)};}
