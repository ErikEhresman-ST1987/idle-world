import {validatePersonnel} from './personnel.js?v=S08c-1';
import {contracts,contractStatus} from './contracts.js?v=S08c-1';
import {emptyExploration,validateExploration} from './exploration.js?v=S08c-1';
// Versioned local save; imported backups restore their snapshot, not duplicate historical earnings.
export const key='idle-world:space-enterprise:save';
export function pack(s){return {schemaVersion:14,gameId:'space-enterprise',savedAt:s.last,state:{credits:s.credits.toString(),carry:(s.carry||0n).toString(),levels:{...s.levels},research:[...(s.research||[])],claims:[...(s.claims||[])],projects:{...s.projects},personnel:s.personnel||{},exploration:s.exploration||emptyExploration()}}}
export function unpack(x){
 if(!x||![1,2,3,4,5,6,7,8,9,10,11,12,13,14].includes(x.schemaVersion)||x.gameId!=='space-enterprise'||!Number.isSafeInteger(x.savedAt)||x.savedAt<0||!x.state)throw Error('Invalid save');
 const modern=x.schemaVersion>=7;
 const c=x.state.credits;
 if(modern?typeof c!=='string'||!/^\d{1,400}$/.test(c):!Number.isFinite(c)||c<0)throw Error('Invalid credits');
 if(modern&&(typeof x.state.carry!=='string'||!/^\d{1,3}$/.test(x.state.carry)||BigInt(x.state.carry)>999n))throw Error('Invalid carry');
 const credits=modern?BigInt(c):BigInt(Math.floor(c))*1000000n+BigInt(Math.round((c-Math.floor(c))*1000000));
 const levels=x.state.levels,ids=['mine','solar','refinery','water','cargo','fuel','manufacturing','spaceport','shipyard','trade','survey','crystal','thermal','materials','deserttrade','oceansurvey','marine','tidal','aquatic','oceantrade','polar','cryomine','geo','cryotech','polartrade','precision','robotics','starship','orbital','industrialtrade'];if(!levels||typeof levels!=='object'||Array.isArray(levels)||Object.keys(levels).some(k=>!ids.slice(0,x.schemaVersion<3?10:x.schemaVersion<6?15:x.schemaVersion<8?20:x.schemaVersion<11?25:30).includes(k)))throw Error('Invalid businesses');
 let gap=false;for(const id of ids){const n=levels[id]??0;if(!Number.isSafeInteger(n)||n<0||n>1500||(gap&&n>0))throw Error('Invalid level');if(!n)gap=true}if(!levels.mine)throw Error('Missing mine');
 const research=x.schemaVersion===1?[]:x.state.research;
 if(!Array.isArray(research)||new Set(research).size!==research.length||research.some(id=>!(x.schemaVersion<9?['automation','optimization','quantum','logistics']:['automation','optimization','quantum','logistics',...Array.from({length:5},(_,i)=>'eng'+(i+1)),...Array.from({length:4},(_,i)=>'auto'+(i+1)),...(x.schemaVersion>=13?['explore1','explore2','explore3']:[]),...(x.schemaVersion>=12?['construction1','construction2','construction3']:[]),...(x.schemaVersion>=10?['commercial1','commercial2','commercial3']:[]),...['lunar','desert','ocean','ice',...(x.schemaVersion>=11?['industrial']:[])].flatMap(w=>[1,2,3].map(i=>w+'-research'+i))]).includes(id)))throw Error('Invalid research');
 const claims=x.schemaVersion>=10?x.state.claims:[];if(!Array.isArray(claims)||new Set(claims).size!==claims.length||claims.some(id=>!contracts.some(c=>c.id===id&&(x.schemaVersion>=11||c.world!=='industrial'))))throw Error('Invalid claims');for(const id of claims){const c=contracts.find(c=>c.id===id);if(contractStatus({levels,research,claims:claims.filter(x=>x!==id)},c)!=='ready')throw Error('Invalid claim objective')}
 const projects=x.schemaVersion>=12?x.state.projects:{};if(!projects||typeof projects!=='object'||Array.isArray(projects)||Object.entries(projects).some(([id,n])=>!['habitat','transport','station'].includes(id)||!Number.isInteger(n)||n<0||n>5||(n>0&&!research.includes('construction'+(['habitat','transport','station'].indexOf(id)+1)))))throw Error('Invalid projects');
 const exploration=x.schemaVersion>=13?validateExploration(x.state.exploration,research):emptyExploration();
 return {personnel:x.schemaVersion>=14?validatePersonnel(x.state.personnel,x.savedAt):{},exploration,projects,credits,carry:modern?BigInt(x.state.carry):0n,levels:{...levels},research:[...research],claims:[...claims],last:x.savedAt,legacy:x.schemaVersion===1,previousEconomy:x.schemaVersion<4,previousModernization:x.schemaVersion<5};
}
