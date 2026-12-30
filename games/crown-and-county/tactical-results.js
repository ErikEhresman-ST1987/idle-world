// Read-only result interpretation. The authoritative outcome is always state.result.
import {validate,scenarioFor,goalFor,limitFor,structureName} from './tactical.js?v=R04b-3a';
export function victoryConditions(s){
 const c=scenarioFor(s),goal=goalFor(s),limit=limitFor(s);
 if(!c)return 'Win: reach '+goal+' crossing points, or lead after round '+limit+'. Equal scores use remaining resolve. Each occupied diamond earns one point at round end.';
 return c.role==='defend'?'Win: keep the rival below '+goal+' capture points through round '+limit+'. Only the attacker scores (one point per occupied courtyard diamond at round end).':'Win: earn '+goal+' capture points by round '+limit+'. Each occupied courtyard diamond earns one point at round end; the ram cannot score.';
}
export function encounterResult(s){
 validate(s);if(!s.result)return null;
 const c=scenarioFor(s),{winner,reason}=s.result,goal=goalFor(s),limit=limitFor(s);
 const result=winner===0?'victory':winner===1?'defeat':'draw';
 const forces=[0,1].map(side=>{const units=s.units.filter(u=>u.side===side);return {remaining:units.filter(u=>u.resolve>0).length,withdrawn:units.filter(u=>!u.resolve).length,resolve:units.reduce((n,u)=>n+u.resolve,0)}});
 const title=c?.title??'Crossing at Alder Brook',role=c?.role??'field';
 let why,subtitle;
 if(reason==='concession')why=winner===0?'The rival withdrew its army and conceded the encounter.':winner===1?'You withdrew your army and conceded the encounter.':'The encounter ended without a winner.';
 else if(reason==='withdrawal')why=winner===0?'Every rival company withdrew from the board.':winner===1?'Every Crown company withdrew from the board.':'Both armies had no companies remaining.';
 else if(c){
  const points=s.score[c.attacker],attacker=c.attacker===0?'You':'The rival';
  if(reason==='objectives')why=attacker+' earned '+points+' of the '+goal+' required courtyard capture points.';
  else why='The defender held the fort through round '+limit+'. '+attacker+' earned '+points+' of the '+goal+' required capture points before time ran out.';
 }else{
  const tied=s.score[0]===s.score[1],score='Final crossing points: Crown '+s.score[0]+' · Rival '+s.score[1]+'.';
  if(winner===null)why=score+' Both armies also had equal remaining resolve; the encounter is a draw.';
  else if(tied)why=score+' The '+(winner===0?'Crown':'rival')+' won the tie-break with '+forces[winner].resolve+' remaining resolve against '+forces[1-winner].resolve+'.';
  else why=(reason==='objectives'?'The crossing-point target was reached. ':'The final round ended. ')+score+' The '+(winner===0?'Crown':'rival')+' had more crossing points.';
 }
 if(result==='draw')subtitle='Neither side prevailed';
 else if(c)subtitle=c.role==='defend'?(winner===0?'Fortification successfully defended':'Fortification defense lost'):(winner===0?'Fortification successfully captured':'Assault unsuccessful');
 else subtitle=winner===0?'The Crown prevailed at Alder Brook':'The rival prevailed at Alder Brook';
 // Objectives are only the reason when the engine actually records that reason:
 // a concession or total withdrawal must never be described as a capture or a hold.
 if(c&&['concession','withdrawal'].includes(reason))subtitle=winner===null?'Neither side prevailed':winner===0?'The Crown prevailed':'The rival prevailed';
 const breaches=c?Object.keys(s.structures).filter(p=>s.structures[p]===0):[];
 return {id:s.id,scenario:s.scenario??'field',title,role,result,subtitle,why,reason,round:s.round,limit,goal,score:[...s.score],attacker:c?.attacker??null,forces,breaches:breaches.length,gates:breaches.filter(p=>structureName(s,Number(p))==='Gate').length};
}
// Store terminal snapshots, not invented or mutable calculations. Existing saves remain schema 1.
// Same final snapshot with a new restore ID is recognized, without relying on a wall-clock time.
function identity(s){return JSON.stringify([s.scenario??'field',s.revision,s.seed,s.round,s.first,s.turn,s.cp,s.score,s.units,s.structures??null,s.result,s.log,s.lastRoll])}
export const HISTORY_LIMIT=100;
export function checkedHistory(value,scenario){
 if(value===undefined)return [];
 if(!Array.isArray(value)||value.length>HISTORY_LIMIT)throw Error('Encounter results history is invalid');
 for(const e of value){if(!e||!Number.isSafeInteger(e.recordedAt)||e.recordedAt<0||!validate(e.state).result||e.state.scenario!==scenario)throw Error('Encounter results history is invalid')}
 return value;
}
export function archiveResult(history,state,recordedAt=Date.now()){
 if(!state?.result)return history;
 validate(state);
 if(history.some(e=>e.state.id===state.id||identity(e.state)===identity(state)))return history;
 return [{recordedAt,state:structuredClone(state)},...history].slice(0,HISTORY_LIMIT);
}
export function historyResults(history){return history.map(e=>({...encounterResult(e.state),recordedAt:e.recordedAt}))}
