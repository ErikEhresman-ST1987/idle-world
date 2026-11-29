import {rate,cost,accrue,upgrade} from './economy.js?v=S01';
// S01 deliberately keeps state in memory; persistence is a later increment.
let state={credits:10,level:1,last:performance.now()};
const el=id=>document.getElementById(id);
const fmt=n=>Math.floor(n).toLocaleString('en-US');
function render(){
 el('credits').textContent=fmt(state.credits);
 el('income').textContent='+'+fmt(rate(state.level))+' credits/sec';
 el('level').textContent='Level '+state.level;
 el('production').textContent='Produces '+fmt(rate(state.level))+' credits/sec';
 el('upgrade').textContent='Upgrade · '+fmt(cost(state.level))+' credits';
 el('upgrade').disabled=state.credits<cost(state.level);
 el('hint').textContent='Next level: '+fmt(rate(state.level+1))+' credits/sec';
}
function tick(){state=accrue(state,performance.now());render();}
el('upgrade').addEventListener('click',()=>{state=upgrade(accrue(state,performance.now()));render();});
render();setInterval(tick,200);
