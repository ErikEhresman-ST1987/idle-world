// Isolated art study. Coordinates match the existing 1200 x 800 kingdom.
export function landscape(){
 let seed=9127;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const defs=`<defs>
 <linearGradient id="p01-land" x2=".8" y2="1"><stop stop-color="#c5c69a"/><stop offset=".5" stop-color="#aab487"/><stop offset="1" stop-color="#d4c28b"/></linearGradient>
 <linearGradient id="p01-tree" x2=".8" y2="1"><stop stop-color="#a5b779"/><stop offset=".48" stop-color="#63814f"/><stop offset="1" stop-color="#344e39"/></linearGradient>
 <linearGradient id="p01-rock" x2=".9" y2=".7"><stop stop-color="#e2d5b5"/><stop offset=".55" stop-color="#a69d86"/><stop offset="1" stop-color="#716f65"/></linearGradient>
 <g id="p01-oak"><ellipse cx="5" cy="5" rx="13" ry="5" fill="#384b31" opacity=".24"/><path d="M-3 5L-1 -12H2L4 5Z" fill="#6c5138"/><path d="M-11 -2Q-20 -8 -12 -17Q-14 -27 -4 -27Q4 -34 10 -24Q21 -22 16 -12Q22 -3 9 0Q-1 6 -11 -2Z" fill="url(#p01-tree)" stroke="#526747" stroke-width=".7"/><path d="M-11 -16Q-10 -24 -4 -23M1 -28Q7 -29 10 -22" fill="none" stroke="#d0d6a0" opacity=".5"/></g>
 <g id="p01-ridge"><path d="M-45 17L-27 -10L-17 -13L0 -48L13 -27L23 -22L47 18L20 12L-4 22L-25 15Z" fill="url(#p01-rock)" stroke="#8a816e"/><path d="M0 -48L13 -27L23 -22L47 18L20 12L8 -5L-5 7Z" fill="#77786d" opacity=".65"/><path d="M-17 -13L0 -48L13 -27L4 -31L-3 -22L-8 -26Z" fill="#e9dfc5"/><path d="M-27 -10L-14 3L-25 15M-4 -17L-9 8L-4 22" stroke="#8e8877" fill="none"/></g>
 </defs>`;
 let s=defs+'<rect width="1200" height="800" fill="url(#p01-land)"/>';
 for(const d of ['M0 170Q180 50 390 155T760 145T1200 65L1200 0H0Z','M0 510Q180 390 340 480T680 470T1200 390L1200 530Q900 590 700 560T0 650Z','M0 730Q240 600 430 700T800 660T1200 690V800H0Z'])s+='<path d="'+d+'" fill="#788e62" opacity=".17"/>';
 for(let i=0;i<18;i++){const y=35+i*44;s+='<path d="M0 '+y+' Q230 '+(y-55)+' 420 '+y+' T810 '+(y-18)+' T1200 '+(y+10)+'" fill="none" stroke="#74815c" stroke-width="1" opacity=".17"/>';}
 const river='M40 -10C110 110 -10 190 45 310S100 490 36 580S10 720 24 810';
 s+='<path d="'+river+'" fill="none" stroke="#667e65" stroke-width="22" opacity=".5"/><path d="'+river+'" fill="none" stroke="#739da5" stroke-width="16"/><path d="'+river+'" fill="none" stroke="#b4cdd0" stroke-width="3" opacity=".8"/>';
 const trees=[];for(const [cx,cy,rx,ry] of [[245,85,85,42],[270,285,75,55],[350,350,80,28],[235,690,95,45],[1050,220,95,32],[650,480,55,35]]){for(let i=0;i<48;i++){const a=random()*Math.PI*2,r=Math.sqrt(random()),x=cx+Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r;if(trees.some(t=>Math.hypot(t.x-x,t.y-y)<13))continue;trees.push({x,y,k:.55+random()*.35});}}
 for(const t of trees.sort((a,b)=>a.y-b.y))s+='<use href="#p01-oak" transform="translate('+t.x.toFixed(1)+' '+t.y.toFixed(1)+') scale('+t.k.toFixed(2)+')"/>';
 for(const [x,y,k] of [[680,40,.8],[740,62,1],[810,44,.8],[875,72,1],[930,45,.8],[500,650,.6],[610,710,.8],[690,680,.7],[750,735,.85]])s+='<use href="#p01-ridge" transform="translate('+x+' '+y+') scale('+k+')"/>';
 return s;
}
