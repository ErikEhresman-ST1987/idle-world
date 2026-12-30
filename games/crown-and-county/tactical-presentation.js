// Presentation is a receipt of already-resolved actions, never a second rules engine.
import {apply,validate,at,objectivesFor,scenarioFor,structureName,coord,label} from './tactical.js?v=R04b-3a';
import {opponent} from './tactical-ai.js?v=R04b-3a';
export const sideName=i=>i===0?'Crown':'Rival';
export function frame(before,a,after){
 const actor=before.units.find(u=>u.id===a.unit),target=before.units.find(u=>u.id===a.target);
 const next=target&&after.units.find(u=>u.id===target.id);
 const roundEnded=after.round!==before.round||after.score.some((v,i)=>v!==before.score[i])||after.log.some((l,i)=>l.startsWith('Round '+before.round+' control:')&&i<3&&!before.log.includes(l));
 const control=roundEnded?objectivesFor(after).map(pos=>({pos,side:at(after,pos)?.side??null,...(scenarioFor(after)?{point:at(after,pos)?.side===scenarioFor(after).attacker&&at(after,pos)?.type!=='ram'}:{})})):null;
 let message;
 if(a.type==='attack')message=sideName(actor.side)+' '+label(actor)+' challenges '+sideName(target.side)+' '+label(target)+' at '+coord(target.pos)+'.';
 else if(a.type==='breach')message=sideName(actor.side)+' '+label(actor)+' challenges '+structureName(before,a.pos)+' at '+coord(a.pos)+'.';
 else if(a.type==='move'||a.type==='retreat')message=sideName(actor.side)+' '+label(actor)+' '+(a.type==='retreat'?'falls back and rallies':'moves')+' from '+coord(actor.pos)+' to '+coord(a.pos)+'.';
 else message=sideName(before.turn)+(a.type==='pass'?' ends its remaining orders.':' withdraws its army.');
 return {before,after,action:{...a},actor:actor?.id??null,target:target?.id??null,from:actor?.pos??null,to:target?.pos??a.pos??null,message,roll:['attack','breach'].includes(a.type)?after.lastRoll:null,structure:a.type==='breach'?{from:before.structures[a.pos],to:after.structures[a.pos]}:null,resolve:target?{from:target.resolve,to:next.resolve,withdrawn:next.resolve===0}:a.type==='retreat'?{from:actor.resolve,to:after.units.find(u=>u.id===actor.id).resolve,withdrawn:false}:null,control};
}
export function resolveOrder(s,a,withOpponent=true){
 const frames=[],observe=(before,order,after)=>frames.push(frame(before,order,after));
 let next=apply(s,{...a,revision:s.revision});observe(s,a,next);
 if(withOpponent)next=opponent(next,observe);
 return {state:next,receipt:{id:next.id,revision:next.revision,frames}};
}
// Saved separately; validate association and shape before replay. Bad/missing receipt never prevents loading a valid encounter.
export function safeReceipt(r,s){
 try{
 if(!r||r.id!==s.id||r.revision!==s.revision||!Array.isArray(r.frames)||r.frames.length<1||r.frames.length>9)return null;
 let previous=null;
 for(const f of r.frames){
 validate(f.before);validate(f.after);
 if(f.before.id!==s.id||f.after.id!==s.id||f.after.revision!==f.before.revision+1||(previous&&JSON.stringify(previous)!==JSON.stringify(f.before)))return null;
 // A pure seeded integrity check verifies the stored transition; it never writes state or consumes a live random value.
 if(!f.action||!['move','attack','breach','retreat','pass','concede'].includes(f.action.type))return null;
 if(JSON.stringify(apply(f.before,{...f.action,revision:f.before.revision}))!==JSON.stringify(f.after))return null;
 previous=f.after;
 }
 if(JSON.stringify(previous)!==JSON.stringify(s))return null;
 return {...r,frames:r.frames.map(f=>frame(f.before,f.action,f.after))};
 }catch{return null}
}
export function stages(receipt){
 return receipt.frames.flatMap(f=>[
 {f,kind:'order',state:f.before},
 {f,kind:'outcome',state:f.after},
 ...(f.resolve?.withdrawn?[{f,kind:'withdrawal',state:f.after}]:[]),
 ...(f.control?[{f,kind:'score',state:f.after}]:[])
 ]);
}
