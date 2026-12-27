import {TYPES,TERRAIN,OBJECTIVES,GOAL,LIMIT,at,legal,odds,coord,label,attackReason,SCENARIOS,scenarioFor,objectivesFor,goalFor,limitFor,terrainAt,structureName,breachOdds,freshSiege,validate} from './tactical.js?v=R04b-1d';
import {open,start,commit,replace,recover,exportData,parseBackup,loadReceipt,loadAllHistory} from './tactical-storage.js?v=R04b-1d';
import {resolveOrder,stages,sideName} from './tactical-presentation.js?v=R04b-1d';
import {LESSONS as FIELD_LESSONS,trainingState as fieldTraining,matchesLesson as fieldMatches,siegeLessons,siegeTraining} from './tactical-training.js?v=R04b-1d';
import {encounterResult,victoryConditions,HISTORY_LIMIT} from './tactical-results.js?v=R04b-1d';
import {setupOffline} from './offline.js';
const $=id=>document.getElementById(id),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const requested=new URLSearchParams(location.search).get('scenario'),scenario=Object.hasOwn(SCENARIOS,requested)?requested:undefined,config=SCENARIOS[scenario];
const LESSONS=config?siegeLessons(scenario):FIELD_LESSONS;
function trainingState(i){return config?siegeTraining(scenario,i):fieldTraining(i)}
function matchesLesson(i,a){if(!config)return fieldMatches(i,a);const l=LESSONS[i];return a.type===l.type&&a.unit===l.unit&&a.pos===l.pos&&a.target===l.target}
let s,db,busy=false,selected=null,mode='move',pending=null,notice='',receipt=null,replay=null,timer=null,training=null,practice=null,done=false;
const marks={ram:'<path d="M3 18h18M5 17V8l7-5 7 5v9M2 12h20m-4-3 4 3-4 3M6 21h2m8 0h2"/>',infantry:'<path d="M5 4h14v9c0 4-7 7-7 7s-7-3-7-7zM12 6v10M8 10h8"/>',archer:'<path d="M6 3q18 9 0 18M6 3v18M3 12h18m-4-4 4 4-4 4"/>',pike:'<path d="M5 21 18 4m-5 3 6-5-1 8M10 21 21 8"/>',cavalry:'<path d="M5 20h15l-2-5-2-7-6-5-1 4-5 6 4 3 4-3"/>'};
const actual=()=>training===null?s:practice;
const getUnit=(state,id)=>state.units.find(u=>u.id===id);
const smallScreen=()=>matchMedia('(max-width:760px)').matches;
function token(u,ghost=false,travel=null){const max=TYPES[u.type].resolve;return '<span class="token '+(u.side?'enemy ':'')+(u.used?'used ':'')+(ghost?'ghost ':'')+(u.resolve===1?'low ':'')+(travel?'travel':'')+'"'+(travel?' style="--dx:'+travel.x+'%;--dy:'+travel.y+'%"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+marks[u.type]+'</svg><span class="unit-letter">'+TYPES[u.type].mark+'</span><span class="resolve-bar" aria-hidden="true">'+Array.from({length:max},(_,i)=>'<i class="'+(i<u.resolve?'filled':'')+'"></i>').join('')+'</span><span class="resolve-num">'+u.resolve+'/'+max+'</span>'+(u.used?'<span class="acted" aria-hidden="true">✓</span>':'')+'</span>'}
function resetSelection(){selected=null;pending=null;mode='move';notice=''}
function dice(r){return '<div class="dice">'+r.dice.map(d=>'<span class="die '+(d>=r.threshold?'hit':'')+'">'+d+'</span>').join('')+'</div><p>'+r.hits+' success'+(r.hits===1?'':'es')+' · '+r.threshold+'+ required</p>'}
function outcomeText(f){
 if(f.structure)return f.roll.defender+' integrity '+f.structure.from+' → '+f.structure.to+(f.structure.to===0?' — breach open!':f.roll.hits?' — weakened.':' — no damage.');
 if(f.roll)return f.roll.defender+' resolve '+f.resolve.from+' → '+f.resolve.to+(f.resolve.withdrawn?' — company must withdraw.':f.roll.hits?' — '+f.roll.hits+' successful dice.':' — no loss.');
 if(f.action.type==='retreat')return sideName(f.before.turn)+' '+label(getUnit(f.before,f.actor))+' rallies: resolve '+f.resolve.from+' → '+f.resolve.to+'.';
 return f.message;
}
function outcomeBanner(step){
 const {f,kind}=step;
 if(kind==='order')return '<b>'+sideName(f.before.turn)+' order</b><span>'+esc(f.message)+'</span>'+(f.roll?'<small>Look for the highlighted challenger and target. '+f.roll.dice.length+' dice, '+f.roll.threshold+'+ required.</small>':'');
 if(kind==='outcome')return '<b>'+sideName(f.before.turn)+' result</b><span>'+esc(outcomeText(f))+'</span>'+(f.roll?dice(f.roll):'');
 if(kind==='withdrawal')return '<b>Company withdraws</b><span>'+esc(f.roll.defender)+' reached zero resolve at '+coord(f.to)+'. It leaves the board and remains listed in the roster.</span>';
 return '<b>Round '+f.before.round+' objective scoring</b><span>'+f.control.map(o=>coord(o.pos)+': '+(o.side===null?'unoccupied — 0 points':sideName(o.side)+(o.point===false?' holds — no capture point':' +1 point'))).join(' · ')+'</span><small>Score '+f.before.score.join('–')+' → '+f.after.score.join('–')+(f.after.result?' · encounter complete':' · round '+f.after.round+' begins; new orders are available.')+'</small>';
}
function renderTrace(step){
 if(!step||step.kind!=='order'||step.f.from===null||step.f.to===null){$('trace').innerHTML='';return}
 const f=step.f,x=p=>(p%8+.5)*10,y=p=>((p>>3)+.5)*10;
 $('trace').innerHTML='<svg viewBox="0 0 80 80" class="order-trace" aria-hidden="true"><defs><marker id="trace-tip" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0 0L4 2L0 4Z" fill="'+(f.roll?'#a72527':'#1a703d')+'"/></marker></defs><path d="M'+x(f.from)+' '+y(f.from)+' L'+x(f.to)+' '+y(f.to)+'" stroke="'+(f.roll?'#a72527':'#1a703d')+'" stroke-width="1.4" stroke-dasharray="2 1" fill="none" marker-end="url(#trace-tip)"/></svg>';
}
function resultMarkup(r,showActions=false){
 const heading=r.result==='victory'?'Victory!':r.result==='defeat'?'Defeat':'Draw';
 const role=r.role==='field'?'Field encounter':r.role==='defend'?'Defending':'Assaulting';
 const scores=r.attacker===null?'<div><span>Crossing points</span><strong>Crown '+r.score[0]+' · Rival '+r.score[1]+'</strong></div>':'<div><span>'+(r.attacker===0?'Your':'Rival')+' capture points</span><strong>'+r.score[r.attacker]+' / '+r.goal+'</strong></div>';
 return '<div class="result-heading"><span class="result-icon" aria-hidden="true">'+(r.result==='victory'?'✓':r.result==='defeat'?'×':'=')+'</span><div><h2 tabindex="-1">'+heading+'</h2><strong>'+esc(r.subtitle)+'</strong><small>'+esc(r.title)+' · '+role+'</small></div></div><p class="result-why">'+esc(r.why)+'</p><div class="result-stats"><div><span>Ended in round</span><strong>'+r.round+' / '+r.limit+'</strong></div>'+scores+'<div><span>Your companies remaining</span><strong>'+r.forces[0].remaining+' · '+r.forces[0].withdrawn+' withdrawn</strong></div><div><span>Rival companies remaining</span><strong>'+r.forces[1].remaining+' · '+r.forces[1].withdrawn+' withdrawn</strong></div>'+(r.attacker!==null?'<div><span>Open breaches</span><strong>'+r.breaches+' · '+r.gates+' gates</strong></div>':'')+'</div>'+(showActions?'<p class="small">Practice encounter — county and calendar unchanged.</p><div class="result-actions"><button id="playAgain">Play again</button><button id="resultHistory">Results history</button><a href="./?v=R04b-1d">Return to county</a></div>':'');
}
function showFinal(state){
 const el=$('finalResult'),r=!replay&&training===null&&state.result?encounterResult(state):null;
 el.hidden=!r;
 if(r){el.className='final-result '+r.result;el.innerHTML=resultMarkup(r,true)}else el.innerHTML='';
}
function focusFinal(){if(training===null&&s?.result&&!replay){$('finalResult').scrollIntoView({block:'start',behavior:'auto'});$('finalResult').querySelector('h2')?.focus({preventScroll:true})}}
let historyRequest=0;
async function showHistory(){
 const dialog=$('historyDialog');if(!dialog.open)dialog.showModal();
 const request=++historyRequest;$('historyList').textContent='Loading saved encounter results…';
 try{const {results,unavailable}=await loadAllHistory();if(request!==historyRequest)return;
 $('historyList').innerHTML=(unavailable?'<p role="alert">Some result histories could not be read. Your saved encounters have not been cleared.</p>':'')+(results.length?results.map(r=>'<details class="history-entry '+r.result+'"><summary><strong>'+(r.result==='victory'?'Victory':r.result==='defeat'?'Defeat':'Draw')+'</strong> · '+esc(r.title)+' · '+(r.role==='field'?'Field':r.role==='defend'?'Defense':'Assault')+'<small>Recorded '+esc(new Date(r.recordedAt).toLocaleDateString())+' · round '+r.round+'</small></summary>'+resultMarkup(r)+'</details>').join(''):'<p>No completed encounters were found. Finished saved encounters will appear here, including ones completed before this update if still saved.</p>');
 }catch(e){$('historyList').textContent='Could not load results history: '+e.message}
}
$('history').onclick=showHistory;
$('closeHistory').onclick=()=>$('historyDialog').close();
$('finalResult').onclick=e=>{if(e.target.id==='playAgain')newGame();if(e.target.id==='resultHistory')showHistory()};
function render(){
 const base=actual();if(!base)return;
 const step=replay?.steps[replay.index],state=step?.state??base,blocked=busy||!!replay||done||!!state.result;
 const objectives=objectivesFor(state),goal=goalFor(state),limit=limitFor(state);
 showFinal(state);
 $('victoryReminder').textContent=victoryConditions(state)+' Either side can also win if the opposing army withdraws or concedes.';
 const u=getUnit(state,selected),orders=blocked?[]:legal(state),available=orders.filter(a=>a.unit===selected),p=available.find(a=>(a.type==='attack'&&a.target===pending||a.type==='breach'&&a.pos===pending));
 $('scoreboard').innerHTML=[0,1].map(i=>'<div class="faction '+(i?'rival':'crown')+'"><b>'+sideName(i)+' · '+(config?(i===config.attacker?'Assault '+state.score[i]+'/'+goal:'Defend'):state.score[i]+'/'+goal)+'</b><small>'+state.cp[i]+' orders · '+state.units.filter(u=>u.side===i&&u.resolve>0).length+' companies</small></div>').join('<div class="round"><strong>Round '+state.round+'</strong>of '+limit+'</div>');
 $('board').innerHTML=Array.from({length:64},(_,pos)=>{const t=terrainAt(state,pos),hp=state.structures?.[pos],max=config?.structures[pos];
 const here=at(state,pos),att=here&&available.some(a=>a.type==='attack'&&a.target===here.id)||available.some(a=>a.type==='breach'&&a.pos===pos),move=available.some(a=>a.type===mode&&a.pos===pos),ghost=step?.f.resolve?.withdrawn&&['outcome','withdrawal'].includes(step.kind)&&step.f.to===pos&&!here;
 const cls=[t,here?.id===selected?'selected':'',att?'target':'',move?mode:'',(here?.id===pending||pending===pos)?'aimed':'',step&&step.f.from===pos?'event-from':'',step&&step.f.to===pos?'event-to':'',step?.kind==='score'&&objectives.includes(pos)?'scoring':''].join(' ');
 return '<button type="button" class="tile '+cls+'" data-pos="'+pos+'" aria-label="'+coord(pos)+', '+t+(hp!==undefined?', integrity '+hp+' of '+max:'')+(objectives.includes(pos)?', objective':'')+(here?', '+sideName(here.side)+' '+label(here)+', resolve '+here.resolve+(here.used?', ordered':''):'')+(move?', legal '+mode:'')+(att?', challenge available':'')+'" '+(blocked?'disabled':'')+'>'+(objectives.includes(pos)?'<span class="objective" aria-hidden="true">◆</span>':'')+(hp>0?'<span class="structure-hp">'+hp+'/'+max+'</span>':'')+(here?token(here,false,step?.kind==='outcome'&&['move','retreat'].includes(step.f.action.type)&&step.f.actor===here.id?{x:((step.f.from%8)-(pos%8))*126,y:((step.f.from>>3)-(pos>>3))*118}:null):ghost?token({...getUnit(step.f.before,step.f.target),resolve:0},true):'')+(move?'<i class="move-dot" aria-hidden="true"></i>':'')+(att?'<i class="target-mark" aria-hidden="true">×</i>':'')+'</button>';
 }).join('');
 renderTrace(step);
 if(step){const terminal=step.kind!=='order'&&step.state.result?encounterResult(step.state):null;$('actionBanner').innerHTML=outcomeBanner(step)+(terminal&&training===null?'<div class="terminal-preview '+terminal.result+'"><strong>'+(terminal.result==='victory'?'Victory!':terminal.result==='defeat'?'Defeat':'Draw')+'</strong> · '+esc(terminal.why)+'</div>':'')+'<div class="replay-buttons"><span>Action review '+(replay.index+1)+'/'+replay.steps.length+'</span><button id="nextFrame">'+(replay.index===replay.steps.length-1?(base.result&&training===null?'View final result':'Finish review'):'Next')+'</button><button id="skipFrames">'+(base.result&&training===null?'Show final result':'Skip to current board')+'</button></div>';}
 else $('actionBanner').innerHTML='<b>'+esc(done?'Lesson complete':state.result?'Encounter concluded':busy?'Saving order…':state.turn===0?'Your turn · '+state.cp[0]+' orders remaining':'Rival turn')+'</b><span>'+esc(notice||(done?'Continue to the next drill.':state.result?'See the result above, including why the encounter ended.':u?.side===0?label(u)+' at '+coord(u.pos)+(u.used?' has already acted.':' — select a green move or red target.'):'Select a blue company. Each company can act once per round.'))+'</span>';
 $('trainingGuide').hidden=training===null;
 if(training!==null){const l=LESSONS[training];$('trainingGuide').innerHTML='<b>Guided practice · '+(training+1)+'/'+LESSONS.length+' · '+esc(l.title)+'</b><p>'+esc(done&&!replay?'Lesson complete! '+(training===LESSONS.length-1?'You have completed the guided drills.': 'Continue when ready.'):l.hint)+'</p><div class="tools"><button id="exitTraining" '+(busy?'disabled':'')+'>Return to saved encounter</button>'+(done&&!replay?'<button id="nextLesson">'+(training===LESSONS.length-1?'Finish training':'Next lesson')+'</button>':'')+'</div>'}
 $('instruction').textContent=step?'Reviewing committed '+sideName(step.f.before.turn)+' order':state.result?(state.result.winner===null?'Draw':state.result.winner===0?'Victory — you won':'Defeat — you lost')+' · '+state.result.reason:busy?'Saving orders…':u?'Choose a highlighted destination or opposing company.':'Green tiles move · red targets challenge.';
 $('instruction').classList.toggle('result',!!state.result);
 let panel='';
 if(state.result&&!replay&&training===null)panel='<p>Encounter complete. Your county is unchanged.</p>';
 else if(u&&!replay){const t=TYPES[u.type];panel='<h3>'+esc(sideName(u.side)+' '+t.name)+'</h3><p>'+coord(u.pos)+' · Resolve '+u.resolve+'/'+t.resolve+' · Move '+t.move+' · Range '+t.range+'</p>';
 if(u.side===0&&!u.used&&u.resolve>0&&!blocked){panel+='<div class="order-modes"><button data-mode="move" aria-pressed="'+(mode==='move')+'">Move</button><button data-mode="retreat" aria-pressed="'+(mode==='retreat')+'" '+(!available.some(a=>a.type==='retreat')?'disabled':'')+'>Fall back &amp; rally</button></div>';
 if(u.type==='archer'){const targets=state.units.filter(v=>v.side!==u.side&&v.resolve>0);panel+='<div class="archer-list"><b>Archery targets</b>'+targets.map(v=>{const reason=attackReason(state,u,v);return '<button class="'+(reason?'unavailable':'available')+'" data-target="'+v.id+'">'+esc(label(v)+' '+coord(v.pos))+'<small>'+esc(reason||(config&&(terrainAt(state,u.pos)==='tower'||terrainAt(state,v.pos)==='tower')?'Elevated shot · tap to aim':'Clear shot · tap to aim'))+'</small></button>'}).join('')+'</div>'}
 if(p?.type==='breach'){const o=breachOdds(state,u,p.pos);panel='<div class="preview"><b>'+structureName(state,p.pos)+' at '+coord(p.pos)+'</b><p>Integrity '+state.structures[p.pos]+'/'+config.structures[p.pos]+' · '+o.dice+' dice · '+o.threshold+'+ per die</p><p>'+Math.round(o.any*100)+'% chance of at least one success. At zero, the passage opens.</p><button id="attack">Roll dice · 1 order</button></div>'+panel}
 else if(p){const v=getUnit(state,p.target),o=odds(state,u,v);panel='<div class="preview"><b>'+esc(u.type==='archer'?'Shoot':'Challenge')+' '+esc(label(v))+' at '+coord(v.pos)+'</b><p>'+o.dice+' dice · '+o.threshold+'+ per die · '+Math.round(o.p*100)+'% per die</p><p>'+Math.round(o.any*100)+'% chance of at least one success'+(o.support?' · supported (extra die)':'')+(o.cover?' · target in cover':'')+'</p><button id="attack" '+(blocked?'disabled':'')+'>Roll dice · 1 order</button></div>'+panel}}
 else panel+='<p class="small">'+(u.side?'Rival company':u.used?'Already ordered this round':'Withdrawn')+'</p>';
 }else panel=config?'<p>'+ (config.role==='attack'?'Open a gate or weak wall with infantry or the ram. Hold the courtyard diamonds for 3 capture points.':'Keep rival companies off the courtyard diamonds until the final round. Towers protect companies and let archers shoot over walls.')+'</p>':'<p>Hold the gold diamonds at round end. Every success reduces resolve; at zero a company withdraws.</p>';
 $('selection').innerHTML=panel;
 $('pass').disabled=blocked;$('concede').disabled=blocked||training!==null;$('new').disabled=busy||!!replay||training!==null;$('export').disabled=busy||!!replay||training!==null;$('import').disabled=busy||!!replay||training!==null;
 $('training').disabled=busy||!!replay||training!==null;$('replayLast').disabled=busy||!!replay||training!==null||!receipt;
 const rr=training===null&&!replay?receipt:null;
 $('roll').innerHTML=rr?'<h3>Last order results</h3>'+rr.frames.filter(f=>f.roll).map(f=>'<div class="roll-result '+(f.before.turn?'rival-roll':'crown-roll')+'"><b>'+esc(f.roll.attacker)+' → '+esc(f.roll.defender)+'</b>'+dice(f.roll)+'<p>'+esc(outcomeText(f))+'</p></div>').join(''):!replay&&state.lastRoll?'<h3>Latest dice (saved)</h3><p>'+esc(state.lastRoll.attacker)+' → '+esc(state.lastRoll.defender)+'</p>'+dice(state.lastRoll):'';
 $('recent').innerHTML=rr?'<h3>Recent orders</h3><ul>'+rr.frames.map(f=>'<li>'+esc(outcomeText(f))+'</li>').join('')+'</ul>':'';
 $('log').innerHTML=state.log.length?state.log.map(l=>'<li>'+esc(l)+'</li>').join(''):'<li>'+ (config?'The fortification encounter begins.':'Both armies arrive at Alder Brook.')+'</li>';
 $('roster').innerHTML=state.units.map(v=>'<div class="roster-row"><span>'+sideName(v.side)+' '+label(v)+'</span><b>'+(v.resolve?coord(v.pos)+' · '+v.resolve+' resolve · '+(v.used?'ordered':'ready'):'Withdrawn · 0 resolve')+'</b></div>').join('');
}
function fail(e){$('error').hidden=false;$('error').textContent=e.message+' — encounter not changed.';$('saved').textContent='Not saved'}
function schedule(){clearTimeout(timer);if(replay&&$('auto').checked)timer=setTimeout(advance,replay.steps[replay.index].kind==='order'?1200:1900)}
function beginReview(r){replay={steps:stages(r),index:0};resetSelection();render();schedule();if(smallScreen())$('actionBanner').scrollIntoView({block:'start',behavior:'auto'})}
function finishReview(){clearTimeout(timer);replay=null;render();focusFinal()}
function advance(){if(!replay)return;if(++replay.index===replay.steps.length){finishReview();return}render();schedule()}
$('actionBanner').onclick=e=>{if(e.target.id==='nextFrame')advance();if(e.target.id==='skipFrames')finishReview()};
$('auto').onchange=schedule;
$('replayLast').onclick=()=>{if(receipt&&!busy&&!replay)beginReview(receipt)};
async function send(a){
 const state=actual();if(!state||busy||replay||done||state.result)return;
 if(training!==null){if(!matchesLesson(training,a)){notice='Try the highlighted lesson action: '+LESSONS[training].hint;render();return}const r=resolveOrder(practice,a,false);practice=r.state;done=true;beginReview(r.receipt);return}
 busy=true;$('error').hidden=true;render();
 try{const r=await commit(db,a,s);s=r.state;receipt=r.receipt;busy=false;$('saved').textContent='Encounter saved · review does not change results';beginReview(receipt)}
 catch(e){busy=false;fail(e);render()}
}
function aim(v){const state=actual(),u=getUnit(state,selected);if(!u||u.side!==0||v.side===0)return;const why=attackReason(state,u,v);if(why){pending=null;notice=why;render();return}pending=v.id;notice='Target '+label(v)+' at '+coord(v.pos)+' — check odds, then roll.';render();if(smallScreen())$('selection').scrollIntoView({block:'start',behavior:'auto'})}
$('board').onclick=e=>{const b=e.target.closest('[data-pos]'),state=actual();if(!b||busy||replay||done||!state||state.result)return;const pos=Number(b.dataset.pos),u=at(state,pos),orders=legal(state).filter(a=>a.unit===selected),dest=orders.find(a=>a.type===mode&&a.pos===pos);if(dest){send(dest);return}if(orders.some(a=>a.type==='breach'&&a.pos===pos)){pending=pos;notice='Structure at '+coord(pos)+' — check integrity and odds, then roll.';render();if(smallScreen())$('selection').scrollIntoView({block:'start'});return}if(state.structures?.[pos]>0||['palisade','stonewall','gate'].includes(terrainAt(state,pos))){notice=state.structures?.[pos]>0?'An intact structure blocks this square. Select adjacent attacking infantry or the ram to challenge it.':'This wall is permanent. Find a gate or a weak wall panel.';render();return}if(u?.side===1&&getUnit(state,selected)?.side===0){aim(u);return}if(u){selected=u.id;mode='move';pending=null;notice=u.used?'Already ordered this round — choose another company.':''}else{notice=selected?'That square is not a legal destination. Choose a highlighted green tile.':'Select a blue company first.'}render()};
$('selection').onclick=e=>{const b=e.target.closest('button');if(!b||busy||replay)return;if(b.dataset.target){aim(getUnit(actual(),b.dataset.target));return}if(b.dataset.mode){mode=b.dataset.mode;pending=null;notice=mode==='retreat'?'Choose the green dashed tile toward your own edge.':'Choose a green move or red target.';render();if(smallScreen())$('board').scrollIntoView({block:'center',behavior:'auto'})}else if(b.id==='attack'){const a=legal(actual()).find(a=>a.unit===selected&&(a.type==='attack'&&a.target===pending||a.type==='breach'&&a.pos===pending));if(a)send(a)}else if(b.id==='again')newGame()};
$('pass').onclick=()=>send({type:'pass'});
$('concede').onclick=()=>{if(confirm('Withdraw your army and end this encounter? Your county is unaffected.'))send({type:'concede'})};
function startLesson(i){training=i;practice=trainingState(i);done=false;resetSelection();$('saved').textContent='Training only · no saved encounter changes';render()}
$('training').onclick=()=>startLesson(0);
function leaveTraining(){clearTimeout(timer);replay=null;training=null;practice=null;done=false;resetSelection();$('saved').textContent='Saved encounter unchanged';render()}
$('trainingGuide').onclick=e=>{if(e.target.id==='exitTraining')leaveTraining();if(e.target.id==='nextLesson'){if(training===LESSONS.length-1)leaveTraining();else startLesson(training+1)}};
async function change(next,msg){if(!s||busy||replay||training!==null||!confirm(msg))return;busy=true;render();try{s=await replace(db,s,next);receipt=null;resetSelection();$('error').hidden=true;$('saved').textContent='Encounter saved locally'}catch(e){fail(e)}finally{busy=false;render()}}
function newGame(){change(undefined,'Start a new encounter? Finished results are kept in history. This replaces only the practice battle, not your county.')}
$('new').onclick=newGame;
$('export').onclick=()=>{try{const url=URL.createObjectURL(new Blob([exportData(s)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='crown-and-county-'+(scenario||'field')+'-encounter.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}catch(e){fail(e)}};
$('import').onchange=async e=>{let f=e.target.files[0];e.target.value='';if(!f)return;try{if(f.size>100000)throw Error('Backup too large');await change(parseBackup(await f.text()),'Replace the practice battle with this encounter backup? Your county is unaffected.')}catch(e){fail(e)}};
$('recover').onclick=async()=>{if(!confirm('Recover previous valid encounter?'))return;try{s=await recover(db);receipt=null;$('recover').hidden=true;$('error').hidden=true;$('saved').textContent='Recovered encounter';render()}catch(e){fail(e)}};
if(config){
 document.body.dataset.fort=config.kind;
 document.title=config.title+' · Crown & County';
 document.querySelector('.battle-title h1').textContent=config.title;
 document.querySelector('.battle-title .eyebrow').textContent=config.role==='attack'?'INDEPENDENT SIEGE · ATTACK':'INDEPENDENT SIEGE · DEFEND';
 $('objectiveRule').textContent='Attacker wins by 3 cumulative capture points: one per occupied courtyard diamond at round end (ram cannot score). Defender wins if '+config.limit+' rounds elapse first. Either side can win by opponent withdrawal or concession.';
 $('siegeRules').hidden=false;
 document.querySelector('.legend').innerHTML='<span><i class="swatch grass"></i>Meadow</span><span><i class="swatch wood"></i>Wood</span><span><i class="swatch '+(config.kind==='keep'?'stonewall':'palisade')+'"></i>Wall</span><span><i class="swatch gate"></i>Gate</span><span><i class="swatch tower"></i>Tower</span><span><i class="swatch breach"></i>Open breach</span><span>◆ Courtyard objective</span>';
}
document.querySelectorAll('[data-scenario]').forEach(a=>{if(a.dataset.scenario===(scenario||'field'))a.setAttribute('aria-current','page')});
(async()=>{try{db=await open(scenario);s=await start(db);try{receipt=await loadReceipt(db,s)}catch{$('saved').textContent='Encounter loaded; previous action review unavailable.'}if(!$('saved').textContent)$('saved').textContent='Encounter saved locally';render()}catch(e){fail(e);if(db)$('recover').hidden=false}setupOffline()})();
