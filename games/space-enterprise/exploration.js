import {legacyRewardFactor} from './legacy.js?v=ER02';
import {explorationBenefit} from './personnel.js?v=ER02';
// ER02: exact credit rewards, timestamp-based expeditions.
export const vessels=[{id:'survey',name:'Survey Vessel',price:10n**15n,tech:'explore1'},{id:'research',name:'Research Vessel',price:5n*10n**18n,tech:'explore2'},{id:'deep',name:'Deep Space Explorer',price:20n*10n**21n,tech:'explore3'}];
export const destinations=[
{id:'moon',name:'Nearby Moon',vessel:'survey',seconds:300,pct:3,floor:5n*10n**12n,discovery:'Uncharted lunar formations'},
{id:'belt',name:'Asteroid Belt',vessel:'survey',seconds:900,pct:4,floor:20n*10n**12n,discovery:'Rare mineral formations'},
{id:'planet',name:'Uncharted Planet',vessel:'research',seconds:1800,pct:5,floor:200n*10n**15n,discovery:'Previously uncharted planet'},
{id:'star',name:'Distant Star System',vessel:'research',seconds:3600,pct:6,floor:500n*10n**15n,discovery:'Unusual stellar activity'},
{id:'nebula',name:'Remote Nebula',vessel:'deep',seconds:7200,pct:8,floor:6n*10n**21n,discovery:'Rare atmospheric phenomena'},
{id:'frontier',name:'Deep Space Frontier',vessel:'deep',seconds:14400,pct:10,floor:15n*10n**21n,discovery:'Potentially habitable environment'}];
const scale=1000000n;
export const emptyExploration=()=>({owned:[],active:{},discoveries:[]});
export function vesselPurchase(s,id){const v=vessels.find(x=>x.id===id),e=s.exploration||emptyExploration();if(!v||e.owned.includes(id)||!s.research.includes(v.tech)||s.credits<v.price*scale)return s;return {...s,credits:s.credits-v.price*scale,exploration:{...e,owned:[...e.owned,id]}}}
export function expeditionReward(s,d,income){const scaled=income*BigInt(d.seconds*d.pct)/100n,minimum=d.floor*scale,base=scaled>minimum?scaled:minimum;return legacyRewardFactor(s,'exploration',((s.exploration?.discoveries||[]).includes(d.id)?base:base*150n/100n)*BigInt(100+explorationBenefit(s))/100n)}
export function dispatch(s,id,now,income){const d=destinations.find(x=>x.id===id),e=s.exploration||emptyExploration();if(!d||!e.owned.includes(d.vessel)||e.active[d.vessel]||!Number.isSafeInteger(now)||now<0||!Number.isSafeInteger(now+d.seconds*1000))return s;return {...s,exploration:{...e,active:{...e.active,[d.vessel]:{destination:id,start:now,end:now+d.seconds*1000,reward:expeditionReward(s,d,income).toString()}}}}}
export function collect(s,id,now){const e=s.exploration||emptyExploration(),a=e.active[id];if(!a||now<a.end)return s;const active={...e.active};delete active[id];return {...s,credits:s.credits+BigInt(a.reward),exploration:{...e,active,discoveries:e.discoveries.includes(a.destination)?e.discoveries:[...e.discoveries,a.destination]}}}
export function validateExploration(e,research){if(!e||!Array.isArray(e.owned)||!Array.isArray(e.discoveries)||!e.active||typeof e.active!=='object'||Array.isArray(e.active)||new Set(e.owned).size!==e.owned.length||new Set(e.discoveries).size!==e.discoveries.length||e.owned.some(id=>!vessels.some(v=>v.id===id&&research.includes(v.tech)))||e.discoveries.some(id=>!destinations.some(d=>d.id===id&&e.owned.includes(d.vessel))))throw Error('Invalid exploration');for(const [id,a] of Object.entries(e.active)){const d=destinations.find(d=>d.id===a?.destination&&d.vessel===id);if(!d||!e.owned.includes(id)||!Number.isSafeInteger(a.start)||a.start<0||!Number.isSafeInteger(a.end)||a.end-a.start!==d.seconds*1000||typeof a.reward!=='string'||!/^\d{1,400}$/.test(a.reward)||BigInt(a.reward)<d.floor*scale)throw Error('Invalid expedition')}return {owned:[...e.owned],active:{...e.active},discoveries:[...e.discoveries]}}
