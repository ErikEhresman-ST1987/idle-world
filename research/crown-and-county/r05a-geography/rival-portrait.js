import {RIVAL_PERSONALITIES} from './rival-personalities.js';
const portraits={eastern:'countess',southern:'duchess',builder:'baron',northern:'knight',merchant:'merchant'};
// Match the accepted map's heraldic geometry and colors.
const marks={eastern:'<path d="M0 -12L10 0L0 12L-10 0Z" fill="#e5d9bc"/>',southern:'<circle r="9" fill="#e5d9bc"/>',northern:'<path d="M0 -12L12 10H-12Z" fill="#e5d9bc"/>',builder:'<path d="M-8 10V-5H-11V-12H-5V-8H0V-12H6V-8H11V-5H8V10Z" fill="#ddd9ca"/><path d="M-3 10V4Q0 -2 3 4V10" fill="#874638"/>',merchant:'<path d="M0 -12V11M-8 11H8M-12 -7H12M-8 -7L-14 5H-2ZM8 -7L2 5H14Z" stroke="#e8c46d" stroke-width="2" fill="none"/>'};
export function rivalPortrait(house,mini=false){
 const p=RIVAL_PERSONALITIES[house];if(!p)return '';
 const corners=[[8,8,0],[92,8,90],[92,92,180],[8,92,270]].map(([x,y,r])=>'<g transform="translate('+x+' '+y+') rotate('+r+')"><path d="M0 17Q-4 5 0 0Q5 -4 17 0Q7 3 5 5Q3 7 0 17Z" fill="#e6c888" stroke="#76552d" stroke-width=".7"/><path d="M2 11Q2 2 11 2" fill="none" stroke="#fff0bf"/></g>').join('');
 return '<span class="heraldic-portrait'+(mini?' miniature':'')+'" style="--house-color:'+p.color+'"><img src="assets/portraits/'+portraits[house]+'.webp" alt="Portrait of '+p.title+'" width="512"><svg class="portrait-ornament" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect x="3" y="3" width="94" height="94" rx="2" fill="none" stroke="#b18b4d" stroke-width="2"/><rect x="6" y="6" width="88" height="88" fill="none" stroke="#f0d99d" stroke-width=".8"/>'+corners+'</svg><svg class="portrait-crest" viewBox="-19 -20 38 48" aria-hidden="true"><path d="M-17 -18H17V5Q17 18 0 26Q-17 18 -17 5Z" fill="'+p.color+'" stroke="#e5c68a" stroke-width="2"/>'+marks[house]+'</svg></span>';
}
