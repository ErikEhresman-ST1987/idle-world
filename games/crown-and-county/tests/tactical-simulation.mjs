import {fresh,action} from '../tactical.js';
import {choose} from '../tactical-ai.js';
const N=300;
for(const policy of ['balanced','rush','attack']){
 let wins=[0,0,0],rounds=0,orders=0,reason={},firstWins=0,decided=0;
 for(let seed=1;seed<=N;seed++)for(let first=0;first<2;first++){
 let s=fresh((Math.imul(seed,2654435761))>>>0,'simulation',first);
 while(!s.result){s=action(s,choose(s,s.turn===0?policy:'balanced'));if(s.revision>100)throw Error('nontermination')}
 wins[s.result.winner??2]++;rounds+=s.round;orders+=s.revision;reason[s.result.reason]=(reason[s.result.reason]??0)+1;
 if(s.result.winner!==null){decided++;if(s.result.winner===first)firstWins++}
 }
 console.log(JSON.stringify({policy,encounters:N*2,wins,meanRounds:rounds/(N*2),meanOrders:orders/(N*2),reason,firstWins,decided}));
}
