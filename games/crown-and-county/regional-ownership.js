import {RIVAL_PERSONALITIES} from './rival-personalities.js';
import {counties,borders,activeHomes} from './geography.js';
// Pure regional geography and ownership rules. No storage or UI side effects.
export const COUNTIES=Object.freeze(['briarford','westwood','highmere','oakridge','willowbank','eastwatch',...counties.map(c=>c.id).filter(id=>!['briarford','westwood','highmere','oakridge','willowbank','eastwatch'].includes(id))]);
export const HOUSES=Object.freeze(Object.keys(activeHomes));
export const RIVALS=Object.freeze(HOUSES.filter(h=>h!=='player'));
export const HOUSE_NAMES=Object.freeze({player:'Crown',...Object.fromEntries(RIVALS.map(h=>[h,RIVAL_PERSONALITIES[h].title]))});
export const BORDERS=borders;
export const neighbors=id=>BORDERS.filter(e=>e.includes(id)).map(e=>e[0]===id?e[1]:e[0]);
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
const exact=(o,keys)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
export function initialOwnership(){return {owners:Object.fromEntries(COUNTIES.map(id=>[id,Object.keys(activeHomes).find(h=>activeHomes[h]===id)??null])),capitals:{...activeHomes}}}
function validateShape(s){check(exact(s,['owners','capitals'])&&exact(s.owners,COUNTIES)&&exact(s.capitals,HOUSES),'Invalid ownership shape');for(const v of Object.values(s.owners))check(v===null||HOUSES.includes(v),'Invalid owner');for(const v of Object.values(s.capitals))check(v===null||COUNTIES.includes(v),'Invalid capital');return s;}
export function connected(s,house){validateShape(s);check(HOUSES.includes(house),'Invalid house');const root=s.capitals[house],seen=new Set();if(root===null||s.owners[root]!==house)return seen;const queue=[root];seen.add(root);for(let i=0;i<queue.length;i++)for(const n of neighbors(queue[i]))if(s.owners[n]===house&&!seen.has(n)){seen.add(n);queue.push(n)}return seen;}
export function settleOwnership(s){validateShape(s);const n={owners:{...s.owners},capitals:{...s.capitals}},released=[];for(const h of HOUSES){const held=connected(s,h);if(!held.size)n.capitals[h]=null;for(const id of COUNTIES)if(s.owners[id]===h&&!held.has(id)){n.owners[id]=null;released.push(id)}}return {state:n,released};}
export function validateOwnership(s){validateShape(s);const n=settleOwnership(s);check(!n.released.length&&HOUSES.every(h=>n.state.capitals[h]===s.capitals[h]),'Disconnected ownership or invalid capital');return s;}
export function relocateCapital(s,house,id){validateOwnership(s);check(HOUSES.includes(house)&&COUNTIES.includes(id)&&s.owners[id]===house,'Capital must be held');return validateOwnership({owners:{...s.owners},capitals:{...s.capitals,[house]:id}});}
