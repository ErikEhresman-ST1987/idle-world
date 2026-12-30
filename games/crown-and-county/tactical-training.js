// Independent, disposable guided drills. Real rules, authored positions, deterministic demonstration seed.
import {fresh,freshSiege,SCENARIOS,validate,legal,coord} from './tactical.js?v=R04b-3a';
export const LESSONS=[
 {title:'Move infantry',hint:'Select the Crown infantry at D2. Green tiles are legal destinations. Move to D4, two squares forward.',unit:'0-0',type:'move',pos:35},
 {title:'Shoot with archers',hint:'Select your archers at D3. Tap the outlined rival at D5, inspect the odds, then roll. The clear route through D4 is within three squares.',unit:'0-2',type:'attack',target:'1-0'},
 {title:'Support and cover',hint:'Select archers at D3 and challenge the rival in the woods at C3. Your pikemen at C2 provide a third die; woods require 5 or higher.',unit:'0-2',type:'attack',target:'1-0'},
 {title:'Fall back and rally',hint:'The infantry at E4 has only one resolve. Select it, choose Fall back & rally, then E3 to recover one resolve.',unit:'0-1',type:'retreat',pos:44},
 {title:'Score an objective',hint:'Your two infantry hold D5 and E4. The rival has ended its orders. Tap End remaining orders to score two points and win this training drill.',type:'pass'}
];
export function trainingState(i){
 const s=fresh(5,'training-'+i);
 const u=id=>s.units.find(x=>x.id===id);
 if(i===1){u('0-2').pos=43;u('1-0').pos=27;u('1-0').resolve=1;}
 if(i===2){u('0-2').pos=43;u('1-0').pos=42;u('1-0').resolve=1;}
 if(i===3){u('0-1').pos=36;u('0-1').resolve=1;}
 if(i===4){u('0-0').pos=27;u('0-1').pos=36;s.score=[5,0];s.cp=[1,0];}
 return validate(s);
}
export function matchesLesson(i,a){const l=LESSONS[i];return a.type===l.type&&a.unit===l.unit&&a.pos===l.pos&&a.target===l.target}
export function lessonOrder(i){return legal(trainingState(i)).find(a=>matchesLesson(i,a))}

export function siegeLessons(id){
 return SCENARIOS[id].role==='attack'?[
 {title:'Open a breach',hint:'Select the ram at D4, then the highlighted gate D5. Review the odds and roll to open the gate.',type:'breach',unit:'0-5',pos:27},
 {title:'Enter the courtyard',hint:'Select infantry at D5 and move to D6, the courtyard objective beyond the open gate.',type:'move',unit:'0-0',pos:19}
 ]:[
 {title:'Defend the gate',hint:'Select Crown archers at C6 and challenge the rival infantry at D6, which entered through the open gate.',type:'attack',unit:'0-2',target:'1-0'},
 {title:'Hold the fort',hint:'The last round is nearly over and the rival has not taken the courtyard. End remaining orders to hold the fort.',type:'pass'}
 ];
}
export function siegeTraining(id,i){
 const c=SCENARIOS[id],s=freshSiege(id,5,'siege-training-'+i),u=id=>s.units.find(v=>v.id===id);
 if(c.role==='attack'){
 if(i===0){u('0-5').pos=35;s.structures[27]=1}
 else{s.structures[27]=0;u('0-0').pos=27;s.score[0]=2;s.cp=[1,0]}
 }else if(i===0){s.structures[27]=0;u('1-0').pos=19;u('1-0').resolve=1}
 else{s.round=c.limit;s.cp=[1,0]}
 return validate(s);
}
