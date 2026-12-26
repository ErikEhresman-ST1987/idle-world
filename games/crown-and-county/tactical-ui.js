import {TYPES,TERRAIN,OBJECTIVES,GOAL,LIMIT,at,legal,odds,coord,label} from './tactical.js?v=R03a';
import {open,start,commit,replace,recover,exportData,parseBackup} from './tactical-storage.js?v=R03a';
import {setupOffline} from './offline.js';
const $=id=>document.getElementById(id),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let s,db,busy=false,selected=null,mode='move',pending=null;
const marks={infantry:'<path d="M5 4h14v9c0 4-7 7-7 7s-7-3-7-7zM12 6v10M8 10h8"/>',archer:'<path d="M6 3q18 9 0 18M6 3v18M3 12h18m-4-4 4 4-4 4"/>',pike:'<path d="M5 21 18 4m-5 3 6-5-1 8M10 21 21 8"/>',cavalry:'<path d="M5 20h15l-2-5-2-7-6-5-1 4-5 6 4 3 4-3"/>'};
const sideName=i=>i===0?'Crown':'Rival';
const getUnit=id=>s.units.find(u=>u.id===id);
function token(u){return '<span class="token '+(u.side?'enemy ':'')+(u.used?'used':'')+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+marks[u.type]+'</svg><span class="unit-letter">'+TYPES[u.type].mark+'</span><span class="pips">'+('●'.repeat(u.resolve))+('○'.repeat(TYPES[u.type].resolve-u.resolve))+'</span></span>'}
function render(){
 if(!s)return;
 const u=getUnit(selected),orders=busy||s.result?[]:legal(s),available=orders.filter(a=>a.unit===selected),p=available.find(a=>a.type==='attack'&&a.target===pending);
 $('scoreboard').innerHTML=[0,1].map(i=>'<div class="faction '+(i?'rival':'crown')+'"><b>'+sideName(i)+' · '+s.score[i]+'/'+GOAL+'</b><small>'+s.cp[i]+' orders · '+s.units.filter(u=>u.side===i&&u.resolve>0).length+' companies</small></div>').join('<div class="round"><strong>Round '+s.round+'</strong>of '+LIMIT+'</div>');
 $('board').innerHTML=TERRAIN.map((t,pos)=>{const here=at(s,pos),att=here&&available.some(a=>a.type==='attack'&&a.target===here.id),move=available.some(a=>a.type===mode&&a.pos===pos),cls=[t,here?.id===selected?'selected':'',att?'target':'',move?mode:''].join(' ');return '<button type="button" class="tile '+cls+'" data-pos="'+pos+'" aria-label="'+coord(pos)+', '+t+(OBJECTIVES.includes(pos)?', objective':'')+(here?', '+sideName(here.side)+' '+label(here)+', resolve '+here.resolve+(here.used?', ordered':''):'')+(move?', legal '+mode:'')+(att?', challenge available':'')+'" '+(busy?'disabled':'')+'>'+(OBJECTIVES.includes(pos)?'<span class="objective" aria-hidden="true">◆</span>':'')+(here?token(here):'')+'</button>'}).join('');
 const msg=s.result?(s.result.winner===null?'Draw':s.result.winner===0?'Victory — Crown prevails':'Rival prevails')+' · '+s.result.reason:busy?'Saving orders…':u?'Choose a highlighted destination or rival company.':'Choose one of your blue companies to issue an order.';
 $('instruction').textContent=msg;$('instruction').classList.toggle('result',!!s.result);
 let panel='';
 if(s.result)panel='<p>Final score: '+s.score.join(' – ')+'. Your county is unchanged.</p><button id="again">Play another encounter</button>';
 else if(u){const t=TYPES[u.type];panel='<h3>'+esc(sideName(u.side)+' '+t.name)+'</h3><p>'+coord(u.pos)+' · Resolve '+u.resolve+'/'+t.resolve+' · Move '+t.move+' · Range '+t.range+'</p>';
 if(u.side===0&&!u.used&&u.resolve>0){panel+='<div class="order-modes"><button data-mode="move" aria-pressed="'+(mode==='move')+'">Move</button><button data-mode="retreat" aria-pressed="'+(mode==='retreat')+'" '+(!available.some(a=>a.type==='retreat')?'disabled':'')+'>Fall back &amp; rally</button></div>';if(p){const v=getUnit(p.target),o=odds(s,u,v);panel+='<div class="preview"><b>Challenge '+esc(label(v))+' at '+coord(v.pos)+'</b><p>'+o.dice+' dice · '+o.threshold+'+ per die · '+Math.round(o.p*100)+'% per die</p><p>'+Math.round(o.any*100)+'% chance of at least one success'+(o.support?' · supported':'')+(o.cover?' · target in cover':'')+'</p><button id="attack" '+(busy?'disabled':'')+'>Roll dice · 1 order</button></div>'}}
 else panel+='<p class="small">'+(u.side?'Rival company':u.used?'Already ordered this round':'Withdrawn')+'</p>';
 }else panel='<p>Move into position, challenge rivals, or fall back to recover resolve. Hold the gold diamonds at round end.</p>';
 $('selection').innerHTML=panel;
 $('pass').disabled=busy||!!s.result;$('concede').disabled=busy||!!s.result;$('new').disabled=busy;$('export').disabled=busy;$('import').disabled=busy;
 $('roll').innerHTML=s.lastRoll?'<h3>Latest dice</h3><p>'+esc(s.lastRoll.attacker)+' → '+esc(s.lastRoll.defender)+'</p><div class="dice">'+s.lastRoll.dice.map(d=>'<span class="die '+(d>=s.lastRoll.threshold?'hit':'')+'">'+d+'</span>').join('')+'</div><p>'+s.lastRoll.hits+' successes · '+s.lastRoll.threshold+'+ required</p>':'';
 $('log').innerHTML=s.log.length?s.log.map(l=>'<li>'+esc(l)+'</li>').join(''):'<li>Both armies arrive at Alder Brook.</li>';
 $('roster').innerHTML=s.units.map(v=>'<div class="roster-row"><span>'+sideName(v.side)+' '+label(v)+'</span><b>'+(v.resolve?coord(v.pos)+' · '+v.resolve+' resolve':'Withdrawn')+'</b></div>').join('');
}
function fail(e){$('error').hidden=false;$('error').textContent=e.message+' — encounter not changed.';$('saved').textContent='Not saved'}
async function send(a){if(!s||busy||s.result)return;busy=true;$('error').hidden=true;render();try{s=await commit(db,a,s);selected=null;pending=null;mode='move';$('saved').textContent='Encounter saved locally'}catch(e){fail(e)}finally{busy=false;render()}}
$('board').onclick=e=>{const b=e.target.closest('[data-pos]');if(!b||busy||!s||s.result)return;const pos=Number(b.dataset.pos),u=at(s,pos),orders=legal(s).filter(a=>a.unit===selected),dest=orders.find(a=>a.type===mode&&a.pos===pos),target=u&&orders.find(a=>a.type==='attack'&&a.target===u.id);
 if(dest){send(dest);return}if(target){pending=u.id;render();return}selected=u?.id??null;pending=null;mode='move';render()};
$('selection').onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;if(b.dataset.mode){mode=b.dataset.mode;pending=null;render()}else if(b.id==='attack'){const a=legal(s).find(a=>a.type==='attack'&&a.unit===selected&&a.target===pending);if(a)send(a)}else if(b.id==='again')newGame()};
$('pass').onclick=()=>send({type:'pass'});
$('concede').onclick=()=>{if(confirm('Withdraw your army and end this encounter? Your county is unaffected.'))send({type:'concede'})};
async function change(next,msg){if(!s||busy||!confirm(msg))return;busy=true;render();try{s=await replace(db,s,next);selected=null;pending=null;mode='move';$('error').hidden=true;$('saved').textContent='Encounter saved locally'}catch(e){fail(e)}finally{busy=false;render()}}
function newGame(){change(undefined,'Start a new encounter? This replaces only the practice battle, not your county.')}
$('new').onclick=newGame;
$('export').onclick=()=>{try{const url=URL.createObjectURL(new Blob([exportData(s)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='crown-and-county-encounter.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}catch(e){fail(e)}};
$('import').onchange=async e=>{let f=e.target.files[0];e.target.value='';if(!f)return;try{if(f.size>100000)throw Error('Backup too large');await change(parseBackup(await f.text()),'Replace the practice battle with this encounter backup? Your county is unaffected.')}catch(e){fail(e)}};
$('recover').onclick=async()=>{if(!confirm('Recover previous valid encounter?'))return;try{s=await recover(db);$('recover').hidden=true;$('error').hidden=true;$('saved').textContent='Recovered encounter';render()}catch(e){fail(e)}};
(async()=>{try{db=await open();s=await start(db);$('saved').textContent='Encounter saved locally';render()}catch(e){fail(e);if(db)$('recover').hidden=false}setupOffline()})();
