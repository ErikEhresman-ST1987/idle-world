// Independent, disposable guided drills. Real rules, authored positions, deterministic demonstration seed.
import {fresh,validate,legal,coord} from './tactical.js?v=R03a-1.1';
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
