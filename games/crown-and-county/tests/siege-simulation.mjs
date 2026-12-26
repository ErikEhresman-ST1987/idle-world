import {freshSiege,action,SCENARIOS} from '../tactical.js';
import {choose} from '../tactical-ai.js';
for(const id of Object.keys(SCENARIOS)){
 const c=SCENARIOS[id],res={attacker:0,defender:0,draw:0,breached:0,rounds:0,reasons:{}};
 for(let seed=1;seed<=120;seed++)for(const first of [c.attacker,c.defender]){
 let s=freshSiege(id,seed,'sim',first);
 while(!s.result)s=action(s,choose(s));
 res[s.result.winner===c.attacker?'attacker':s.result.winner===c.defender?'defender':'draw']++;
 if(Object.values(s.structures).includes(0))res.breached++;
 res.rounds+=s.round;res.reasons[s.result.reason]=(res.reasons[s.result.reason]||0)+1;
 }
 console.log(id,JSON.stringify({...res,rounds:res.rounds/240}));
}
