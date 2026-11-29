// Versioned local save; imported backups restore their snapshot, not duplicate historical earnings.
export const key='idle-world:space-enterprise:save';
export function pack(s){return {schemaVersion:1,gameId:'space-enterprise',savedAt:s.last,state:{credits:s.credits,levels:{...s.levels}}}}
export function unpack(x){
 if(!x||x.schemaVersion!==1||x.gameId!=='space-enterprise'||!Number.isSafeInteger(x.savedAt)||x.savedAt<0||!x.state||!Number.isFinite(x.state.credits)||x.state.credits<0)throw Error('Invalid save');
 const levels=x.state.levels,ids=['mine','solar','refinery','water','cargo','fuel','manufacturing','spaceport','shipyard','trade'];if(!levels||typeof levels!=='object'||Array.isArray(levels)||Object.keys(levels).some(k=>!ids.includes(k)))throw Error('Invalid businesses');
 let gap=false;for(const id of ids){const n=levels[id]??0;if(!Number.isSafeInteger(n)||n<0||n>1500||(gap&&n>0))throw Error('Invalid level');if(!n)gap=true}if(!levels.mine)throw Error('Missing mine');
 return {credits:x.state.credits,levels:{...levels},last:x.savedAt};
}
