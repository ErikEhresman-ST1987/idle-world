import {facilities,HOUR,MINUTE,OFFLINE_CAP,charterRoutes} from './definitions.js?v=T04';
export function marsStats(s){
 if(!s.mars)return {workforce:0,power:0,water:0,workers:0,pd:0,wd:0,ore:0,produce:0,revenue:0,expenses:0,net:0};
 const m=s.mars,workforce=m.habitat*8,power=m.solar*14,water=10+m.cryo*18,workers=m.extractor*6+m.greenhouse*5,pd=m.extractor*5+m.greenhouse*6+m.habitat*2+m.cryo*2,wd=m.extractor*3+m.greenhouse*7+m.habitat*2;
 const factor=Math.min(1,workforce/Math.max(1,workers),power/Math.max(1,pd),water/Math.max(1,wd));
 const ore=m.extractor*8*factor,produce=m.greenhouse*5*factor,revenue=ore*12+produce*22,expenses=Object.values(m).reduce((a,b)=>a+b,0)*5+ore*3+produce*4;
 return {workforce,power,water,workers,pd,wd,ore,produce,revenue,expenses,net:revenue-expenses};
}
export function derive(s){
 const a=s.slots.map(x=>facilities[x.type]),sum=k=>a.reduce((n,f)=>n+(f[k]||0),0);
 const housing=sum("housing"),population=s.pop/1000,jobs=sum("jobs"),power=sum("supplyPower"),water=sum("supplyWater"),pd=sum("power")+population*.15,wd=sum("water")+population*.1;
 const utility=Math.min(1,power/Math.max(1,pd),water/Math.max(1,wd)),labor=Math.min(1,population/Math.max(1,jobs)),factor=utility*labor;
 const ore=sum("ore")*factor,refined=Math.min(ore,sum("oreUse")*factor),raw=ore-refined,components=Math.min(refined,sum("refinedUse")*factor),exportRefined=refined-components;
 const revenue=raw*5+exportRefined*13+components*32+population*2,expenses=a.length*3+ore*2+refined*2+components*3,lunarNet=revenue-expenses,mars=marsStats(s),charterNet=s.charters.reduce((n,k)=>n+charterRoutes[k].net,0),net=lunarNet+mars.net+charterNet;
 return {housing,population,jobs,power,water,pd,wd,utility,labor,ore,refined,components,exportRefined,revenue,expenses,lunarNet,mars,charterNet,net,recovery:BigInt(s.credits)===0n&&net<0};
}
// Rates fixed over each simulated minute; population is applied at minute boundaries.
// A carried numerator prevents losing growth or microcredits over partial steps.
export function advance(s,ms,{protect=false}={}){
 if(!Number.isSafeInteger(ms)||ms<0||!Number.isSafeInteger(s.simMs+ms))throw Error("Invalid simulation duration");
 let t={...s},remaining=ms,skipped=0;const reserve=BigInt(s.credits);
 while(remaining>0){
  const dt=Math.min(remaining,MINUTE-(t.simMs%MINUTE)),d=derive(t);
  const rate=BigInt(Math.round(d.net*1e6)),numerator=rate*BigInt(dt)+BigInt(t.carry);
  const current=BigInt(t.credits),next=current+numerator/BigInt(HOUR);
  if(protect&&(next<reserve||(rate<0n&&next===reserve&&numerator%BigInt(HOUR)<0n))){skipped=remaining;break}
  // Suspend loss-making operation for any unpaid step. No unpaid production or growth.
  const recovery=next<0n||d.recovery;
  const credit=recovery?0n:next;
  let gc=recovery?0:t.growthCarry+Math.round(15*d.utility)*dt,pop=t.pop;
  const clock=t.simMs+dt;
  if(clock%MINUTE===0){pop=Math.min(d.housing*1000,pop+Math.floor(gc/MINUTE));gc%=MINUTE}
  if(pop>=d.housing*1000)gc=0;
  t={...t,credits:String(credit),carry:recovery?"0":String(numerator%BigInt(HOUR)),growthCarry:gc,pop,simMs:clock};
  remaining-=dt;
 }
 return {state:t,skipped};
}
export function reconcile(s,now){
 if(!Number.isSafeInteger(now)||now<=s.last)return {state:s,skipped:0,elapsed:0};
 const delta=now-s.last,ms=Math.min(delta,OFFLINE_CAP);
 const r=advance(s,ms,{protect:true});
 return {state:{...r.state,last:now},skipped:delta-ms+r.skipped,elapsed:ms-r.skipped};
}
