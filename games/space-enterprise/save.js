// Versioned local save; imported backups restore their snapshot, not duplicate historical earnings.
export const key='idle-world:space-enterprise:save';
export function pack(s){return {schemaVersion:6,gameId:'space-enterprise',savedAt:s.last,state:{credits:s.credits,levels:{...s.levels},research:[...(s.research||[])]}}}
export function unpack(x){
 if(!x||![1,2,3,4,5,6].includes(x.schemaVersion)||x.gameId!=='space-enterprise'||!Number.isSafeInteger(x.savedAt)||x.savedAt<0||!x.state||!Number.isFinite(x.state.credits)||x.state.credits<0)throw Error('Invalid save');
 const levels=x.state.levels,ids=['mine','solar','refinery','water','cargo','fuel','manufacturing','spaceport','shipyard','trade','survey','crystal','thermal','materials','deserttrade','oceansurvey','marine','tidal','aquatic','oceantrade'];if(!levels||typeof levels!=='object'||Array.isArray(levels)||Object.keys(levels).some(k=>!ids.slice(0,x.schemaVersion<3?10:x.schemaVersion<6?15:20).includes(k)))throw Error('Invalid businesses');
 let gap=false;for(const id of ids){const n=levels[id]??0;if(!Number.isSafeInteger(n)||n<0||n>1500||(gap&&n>0))throw Error('Invalid level');if(!n)gap=true}if(!levels.mine)throw Error('Missing mine');
 const research=x.schemaVersion===1?[]:x.state.research;
 if(!Array.isArray(research)||new Set(research).size!==research.length||research.some(id=>!['automation','optimization','quantum','logistics'].includes(id)))throw Error('Invalid research');
 return {credits:x.state.credits,levels:{...levels},research:[...research],last:x.savedAt,legacy:x.schemaVersion===1,previousEconomy:x.schemaVersion<4,previousModernization:x.schemaVersion<5};
}
