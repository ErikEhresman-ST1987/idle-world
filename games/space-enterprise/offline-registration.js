// Adapted from Module Library versioned-offline-build; explicit user refresh.
const build='S08c-1',base=new URL('./',import.meta.url),status=()=>document.getElementById('offline-status');
const show=s=>{if(status())status().textContent=s};
let reg,checking=false;
function workerBuild(worker){return new Promise(resolve=>{if(!worker)return resolve(null);const c=new MessageChannel(),t=setTimeout(()=>resolve(null),2500);c.port1.onmessage=e=>{clearTimeout(t);resolve(e.data?.build||null)};try{worker.postMessage({type:'BUILD_VERSION'},[c.port2])}catch{clearTimeout(t);resolve(null)}})}
export async function setupOffline(save){
 const button=document.getElementById('check-updates');
 if(!('serviceWorker'in navigator)){show('Offline installation unavailable');return}
 async function check(manual=false){if(checking)return;if(!navigator.onLine){show('Offline · Version '+build);return}checking=true;
 try{const r=await fetch(new URL('release.json?check='+Date.now(),base),{cache:'no-store'});if(!r.ok)throw Error('Release check failed');const latest=(await r.json()).build;if(typeof latest!=='string'||!latest)throw Error('Invalid release');
 if(latest===build){const current=await workerBuild(navigator.serviceWorker.controller);show(current===build?'Offline ready · Version '+build:'Preparing offline play · Reopen when ready');return}
 await reg.update();const current=await workerBuild(navigator.serviceWorker.controller);
 if(current!==latest){show('Update installing · Check again shortly');return}
 show('Update available · Tap Check for Updates to refresh');
 if(manual){if(!save()){show('Save unavailable · Export backup before updating');return}const u=new URL(location.href);u.searchParams.set('release',latest);location.replace(u.href)}
 }catch(e){show('Update check unavailable · Version '+build)}finally{checking=false}}
 button?.addEventListener('click',()=>void check(true));
 try{reg=await navigator.serviceWorker.register(new URL('sw.js',base),{scope:base.pathname,updateViaCache:'none'});navigator.serviceWorker.addEventListener('controllerchange',()=>void check());window.addEventListener('online',()=>void check());window.addEventListener('offline',()=>show('Offline · Version '+build));window.addEventListener('pageshow',()=>void check());document.addEventListener('visibilitychange',()=>{if(!document.hidden)void check()});await check()}catch(e){show('Offline setup unavailable · Retry online')}
}
