import {legal,odds,at,TYPES,TERRAIN,OBJECTIVES,distance,other,action,scenarioFor,terrainAt,blocked,breachOdds,neighbors} from './encounter-engine.js';
const dGoal=p=>Math.min(...OBJECTIVES.map(q=>distance(p,q)));
const active=s=>s.units.filter(u=>u.resolve>0);
function risk(s,u,p){return active(s).filter(v=>v.side!==u.side&&!v.used&&distance(v.pos,p)<=TYPES[v.type].range).length*(TERRAIN[p]==='wood'||TERRAIN[p]==='hill'?.32:.7)}
// Public state and legal orders only. No PRNG seed or roll lookahead.
export function choose(s,policy='balanced'){
 if(scenarioFor(s))return siegeChoose(s,policy);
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

// Path distance over public terrain, treating companies as temporary obstacles for route choice.
function route(s,start,targets){
 const seen=new Set([start]),q=[[start,0]];
 while(q.length){const [p,d]=q.shift();if(targets.includes(p))return d;for(const n of neighbors(p))if(!seen.has(n)&&!blocked(s,n)){seen.add(n);q.push([n,d+1])}}
 return 30;
}
function siegeChoose(s,policy){
 const c=scenarioFor(s),side=s.turn,attacking=side===c.attacker,units=active(s),foes=units.filter(u=>u.side!==side),choices=legal(s);
 const gaps=Object.keys(s.structures).map(Number).filter(p=>!s.structures[p]),intact=Object.keys(s.structures).map(Number).filter(p=>s.structures[p]>0);
 let best=choices[0],value=-Infinity;
 for(const a of choices){
 let score=-1.5;
 if(a.type!=='pass'){
 const u=units.find(v=>v.id===a.unit),holding=c.objectives.includes(u.pos);
 if(a.type==='breach'){const o=breachOdds(s,u,a.pos);score=5+o.expected*2+(s.structures[a.pos]<=o.dice?1:0)-(gaps.length>=2?5:0);}
 else if(a.type==='attack'){const v=units.find(w=>w.id===a.target),o=odds(s,u,v);score=o.expected*2.5+(v.resolve<=o.dice?1.4:0)+(c.objectives.includes(v.pos)?3:0)+(!attacking&&v.type==='ram'&&!gaps.length?2:0)+(policy==='attack'?1.5:0);}
 else{
 const p=a.pos,near=q=>Math.min(...foes.map(v=>distance(q,v.pos))),canBreach=s.schemaVersion===2||['infantry','ram'].includes(u.type);
 if(attacking){
 const targets=gaps.length&&u.type!=='ram'?c.objectives:!gaps.length&&canBreach?intact.flatMap(t=>neighbors(t).filter(n=>!blocked(s,n))):gaps.length?gaps:intact.flatMap(t=>neighbors(t).filter(n=>!blocked(s,n)));
 const d=q=>route(s,q,targets);
 score=(d(u.pos)-d(p))*1.8+(c.objectives.includes(p)&&u.type!=='ram'?7:0)-(holding?8:0)+(!gaps.length&&canBreach&&intact.some(t=>distance(t,p)===1)?2:0)+(!gaps.length&&u.type==='ram'?1:0);
 if(u.type==='archer')score+=1.5*(near(u.pos)-near(p));
 if(u.type==='ram'&&gaps.length){score=gaps.some(t=>distance(t,u.pos)===1)&&!gaps.some(t=>distance(t,p)===1)&&(p>>3)>=4?12:gaps.includes(u.pos)&&!gaps.includes(p)?12:-4;}
 }else{
 const towers=[18,21],goal=u.type==='archer'?towers:c.objectives;
 score=(route(s,u.pos,goal)-route(s,p,goal))*1.1+(goal.includes(p)?3:0)-(goal.includes(u.pos)?5:0)+.65*(near(u.pos)-near(p))+(gaps.some(t=>distance(t,p)===1)?1.4:0);
 if((p>>3)>3)score-=3;
 }
 if(a.type==='retreat')score+=u.resolve===1?3:1;
 if(attacking&&u.type!=='ram'&&gaps.length)score+=((u.pos>>3)-(p>>3))*1.4;
 score-=foes.filter(v=>!v.used&&distance(v.pos,p)<=TYPES[v.type].range).length*.3;
 }
 }
 if(score>value){best=a;value=score}
 }
 return best;
}
