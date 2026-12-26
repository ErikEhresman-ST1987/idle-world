import {JOBS,PROJECTS,MARKET,WEATHER,MAX,calendar,weatherFrom} from './definitions.js';
export const capacity=s=>({population:150+30*s.levels.cottages,grain:1600+600*s.levels.granary,fields:32+10*s.levels.fields,herd:12+4*s.levels.barn});
// Labor percentages are fixed 10-point shares. Allocate leftover rounding to idle, never oversubscribe.
export function workforce(s){const total=Math.floor(s.population/2),jobs=Object.fromEntries(JOBS.map(([id])=>[id,Math.floor(total*s.orders[id]/10)]));return {total,jobs,idle:total-Object.values(jobs).reduce((a,b)=>a+b,0)};}
export function projectReason(s,id){const p=PROJECTS[id];if(!p)return 'Unknown project';if(s.project)return 'A project is already underway';if(s.levels[id]>=p.limit)return 'Completed to maximum';if(p.requires&&!s.levels[p.requires])return 'Requires '+PROJECTS[p.requires].name;if(['wood','stone','gold'].some(k=>s.resources[k]<p[k]))return 'Insufficient materials or gold';return '';}
export function marketReason(s,id,side){const m=MARKET[id];if(!m||!['buy','sell'].includes(side))return 'Invalid trade';if(side==='buy'&&s.resources.gold<m.buy*m.lot)return 'Not enough gold';if(side==='sell'&&s.resources[id]<m.lot)return 'Not enough stock';if(side==='buy'&&s.resources[id]+m.lot>(id==='grain'?capacity(s).grain:MAX))return 'Storage full';if(side==='sell'&&s.resources.gold+m.sell*m.lot>MAX)return 'Treasury full';return '';}
export function forecast(s){return advance(s).report;}
export function advance(original){const s=structuredClone(original),c=calendar(s.turn),cap=capacity(s),w=workforce(s).jobs,r=s.resources, before={...r};const lines=[];let seed=0,harvest=0,spoiled=0;
 if(c.month===0){if(s.orders.plant&&r.grain>=45){seed=45;r.grain-=seed;s.crop={planted:true,effort:0,weather:null};lines.push('Spring sowing: 45 grain invested.');}else{s.crop={planted:false,effort:0,weather:null};lines.push(s.orders.plant?'Not enough seed grain to plant.':'Fields left fallow this year.');}}
 if(c.month<6&&s.crop.planted)s.crop.effort+=Math.min(w.farm,cap.fields);
 if(c.month===3){const next=weatherFrom(s.seed);s.seed=next.seed;s.crop.weather=next.index;lines.push('Summer outlook: '+WEATHER[next.index].name+'.');}
 if(c.month===6&&s.crop.planted){harvest=Math.floor(s.crop.effort*8*WEATHER[s.crop.weather??2].factor/100);r.grain+=harvest;lines.push('Harvest gathered: '+harvest+' sacks.');s.crop.planted=false;}
 const dairy=Math.min(w.pasture*(3+s.levels.barn),cap.herd*3,s.population),need=s.population-dairy,used=Math.min(r.grain,need),short=need-used;r.grain-=used;
 if(short)lines.push('Food shortage: '+short+' portions. Households need relief.');
 const wood=Math.min(MAX-r.wood,w.woods*2),stone=Math.min(MAX-r.stone,w.quarry);r.wood+=wood;r.stone+=stone;
 const tax=Math.min(MAX-r.gold,Math.floor(s.population*s.orders.tax/100)),upkeep=Math.min(r.gold+tax,6+Math.floor(s.population/25));r.gold+=tax-upkeep;
 let work=0,finished=null;if(s.project){work=Math.min(s.project.remaining,w.build*2);s.project.remaining-=work;if(!s.project.remaining){finished=s.project.id;s.levels[finished]++;s.project=null;lines.push(PROJECTS[finished].name+' completed.');}}
 const maxGrain=capacity(s).grain;if(r.grain>maxGrain){spoiled=r.grain-maxGrain;r.grain=maxGrain;lines.push('Grain beyond storage capacity lost: '+spoiled+'.');}
 let moraleChange=short?-Math.min(20,Math.ceil(short*20/s.population)): (s.orders.tax<=8?2:s.orders.tax<=12?0:-Math.ceil((s.orders.tax-10)/3));if(!short&&r.grain>=s.population*3&&s.orders.tax<=10)moraleChange++;
 const oldMorale=s.morale;s.morale=Math.max(0,Math.min(100,s.morale+moraleChange));let migration=0;
 if(c.month%3===2){if(s.morale>=75&&r.grain>=s.population*2)migration=Math.min(capacity(s).population-s.population,Math.max(1,Math.floor(s.population*.025)));else if(s.morale<40||short)migration=-Math.min(s.population-40,Math.max(1,Math.floor(s.population*.035)));s.population+=migration;if(migration)lines.push(migration>0?migration+' new residents settled.':(-migration)+' residents moved away.');}
 s.turn++;const report={turn:original.turn,seed,harvest,dairy,need,used,short,wood,stone,tax,upkeep,work,finished,spoiled,migration,morale:s.morale-oldMorale,delta:Object.fromEntries(Object.keys(r).map(k=>[k,r[k]-before[k]])),lines};s.lastReport=report;return {state:s,report};}
