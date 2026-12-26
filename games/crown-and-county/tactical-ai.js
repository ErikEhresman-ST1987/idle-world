import {legal,odds,at,TYPES,TERRAIN,OBJECTIVES,distance,other,action} from './tactical.js?v=R03a-1.1';
const dGoal=p=>Math.min(...OBJECTIVES.map(q=>distance(p,q)));
const active=s=>s.units.filter(u=>u.resolve>0);
function risk(s,u,p){return active(s).filter(v=>v.side!==u.side&&!v.used&&distance(v.pos,p)<=TYPES[v.type].range).length*(TERRAIN[p]==='wood'||TERRAIN[p]==='hill'?.32:.7)}
// Public state and legal orders only. No PRNG seed or roll lookahead.
export function choose(s,policy='balanced'){
 const choices=legal(s),side=s.turn,units=active(s),opponents=units.filter(u=>u.side!==side);
 let best={type:'pass'},value=-Infinity;
 for(const a of choices){let score=-1.5;
 if(a.type!=='pass'){
 const u=units.find(x=>x.id===a.unit),holding=OBJECTIVES.includes(u.pos);
 if(a.type==='attack'){const v=units.find(x=>x.id===a.target),o=odds(s,u,v);
 score=o.expected*2.1+(v.resolve<=o.dice?1.1:0)+(OBJECTIVES.includes(v.pos)?2.4:0)+(holding?.35:0);
 if(policy==='rush')score-=1.7;
 if(policy==='attack')score+=2.4;
 }else{const p=a.pos,arrival=OBJECTIVES.includes(p),progress=dGoal(u.pos)-dGoal(p),nearest=q=>Math.min(...opponents.map(v=>distance(q,v.pos)));
 score=progress*1.15+(arrival?5.8:0)-(holding?6:0)+.25*(nearest(u.pos)-nearest(p))+(TERRAIN[p]==='wood'||TERRAIN[p]==='hill'?.35:0)-risk(s,u,p);
 if(a.type==='retreat')score+=u.resolve===1?3.2:1.2;
 if(policy==='rush')score+=arrival?2.3:progress;
 if(policy==='attack')score+=.85*(nearest(u.pos)-nearest(p))-(arrival?2:0);
 }
 }
 if(score>value){value=score;best=a}
 }
 return best;
}
export function opponent(s,observe){let n=s;for(let i=0;!n.result&&n.turn===1&&i<8;i++){const before=n,a=choose(n);n=action(n,a);observe?.(before,a,n)}if(!n.result&&n.turn!==0)throw Error('Opponent did not yield');return n}
