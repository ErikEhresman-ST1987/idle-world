// Original manuscript-inspired SVG art. All playable geography comes from R05a.
import {counties,geography,borders} from './geography.js';
const ink='#67513b', gold='#f2d48b', paper='#f5e8c5';
const colors={Crown:'#315b77',Builder:'#874638',Merchant:'#41674e',Northern:'#586479',Eastern:'#795887',Southern:'#9b783c'};
const arms={Crown:'<path d="M-11 -6L-6 0L0 -10L6 0L11 -6L8 9H-8Z" fill="#e8c46d"/>',Builder:'<path d="M-8 10V-5H-11V-12H-5V-8H0V-12H6V-8H11V-5H8V10Z" fill="#ddd9ca"/>',Merchant:'<path d="M0 -12V11M-8 11H8M-12 -7H12M-8 -7L-14 5H-2ZM8 -7L2 5H14Z" stroke="#e8c46d" stroke-width="2" fill="none"/>',Northern:'<path d="M0 -12L12 10H-12Z" fill="#e5d9bc"/>',Eastern:'<path d="M0 -12L10 0L0 12L-10 0Z" fill="#e5d9bc"/>',Southern:'<circle r="9" fill="#e5d9bc"/>'};
// Display titles are aliases; preserve the accepted map palette and heraldry.
for(const [title,legacy] of Object.entries({'The Baron':'Builder','The Merchant':'Merchant','The Knight':'Northern','The Countess':'Eastern','The Duchess':'Southern'})){colors[title]=colors[legacy];arms[title]=arms[legacy];}
const use=(id,x,y,k=1)=>`<use href="#ms-${id}" transform="translate(${x} ${y}) scale(${k})"/>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const art=`<defs>
<radialGradient id="ms-paper"><stop stop-color="#fbf1d3"/><stop offset=".7" stop-color="#f1e4bf"/><stop offset="1" stop-color="#e0c996"/></radialGradient>
<pattern id="ms-flecks" width="73" height="63" patternUnits="userSpaceOnUse"><path d="M8 15h2m35 12h1m22 20h2m-45 10h3" stroke="#947a4c" stroke-width=".6" opacity=".26"/><circle cx="33" cy="5" r=".65" fill="#957346" opacity=".25"/></pattern>
<g id="ms-oak" stroke="${ink}" stroke-width="1.1" stroke-linejoin="round"><path d="M-3 16L-2 -11H3L4 16Z" fill="#a27b4c"/><path d="M0 -3Q-8 1 -13 -7Q-21 -13 -12 -19Q-14 -29 -4 -28Q3 -35 10 -26Q20 -25 17 -15Q24 -6 13 -3Q8 5 0 -3Z" fill="#8f9c64"/><path d="M-10 -17Q-7 -24 -1 -22M4 -27Q10 -25 12 -19M-10 -8Q-5 -12 -2 -8M4 -7Q8 -14 14 -11M-2 -19L0 -4" fill="none" stroke="#526746"/><path d="M-8 17L8 17" stroke="#92754e"/></g>
<g id="ms-pine" stroke="${ink}" stroke-width="1.1" stroke-linejoin="round"><path d="M-2 16V-4H3V16" fill="#a27b4c"/><path d="M0 -33L-12 -13H-6L-17 4H-9L-20 12H20L9 4H17L6 -13H12Z" fill="#71885d"/><path d="M0 -30V11M-10 -12L0 -7L10 -12M-15 4L0 9L14 4" fill="none" stroke="#516945"/></g>
<g id="ms-mountain" stroke="${ink}" stroke-linejoin="round"><path d="M-37 17L-25 7L-10 -22L0 -34L14 -12L22 -7L37 17Z" fill="#c0b08a" stroke-width="1.4"/><path d="M0 -34L14 -12L22 -7L37 17L13 10L7 -1L-3 -12Z" fill="#978a74" stroke-width="1"/><path d="M-10 -22L0 -34L14 -12L5 -16L-2 -12Z" fill="#f5e8ce" stroke-width=".7"/><path d="M-25 7L-11 -3L-5 -15M-13 15L-3 4M12 -4L23 9M17 2L28 12M23 7L32 15" fill="none" stroke-width=".85"/><path d="M-39 19Q-15 23 1 19T39 19" fill="none" stroke="#a28860" stroke-width=".7"/></g>
<g id="ms-house" stroke="${ink}" stroke-width="1.1" stroke-linejoin="round"><path d="M-15 -8L0 -23L15 -8V15H-15Z" fill="#e9d5a5"/><path d="M15 -8L25 -14V9L15 15Z" fill="#bca071"/><path d="M-19 -8L0 -27L19 -8L29 -14L10 -33L0 -27Z" fill="#a85738"/><path d="M0 -27L19 -8L29 -14L10 -33Z" fill="#82452f"/><path d="M-11 -12L0 -23M-6 -10L4 -21M2 -9L10 -16" stroke="#d68d5a" stroke-width=".8"/><path d="M-13 -6V14M13 -6V14M-14 0H14M-13 0L-5 12M13 0L5 12" fill="none" stroke="#8b6744"/><path d="M-4 15V4Q0 0 4 4V15" fill="#694b31"/><path d="M-10 3H-6V8H-10ZM6 3H10V8H6Z" fill="#3f5f59"/><path d="M16 -23V-32H20V-20" fill="#b99a70"/></g>
<g id="ms-hall" stroke="${ink}" stroke-width="1.1" stroke-linejoin="round"><path d="M-18 -6H18V15H-18Z" fill="#d8bb88"/><path d="M-23 -6L-8 -24H8L23 -6Z" fill="#93603c"/><path d="M-8 -24H8L23 -6H-7Z" fill="#b46b44"/><path d="M-4 15V2Q0 -4 4 2V15M-14 0H-8V9H-14ZM8 0H14V9H8Z" fill="#5f5745"/><path d="M-14 4H-8M8 4H14M-12 -16H11M-17 -11H16" stroke="#d7aa72" stroke-width=".8"/><path d="M9 -24V-32H14V-18" fill="#bda077"/></g>
<g id="ms-tower" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"><path d="M-11 19V-23H11V19Z" fill="#d9c59b"/><path d="M4 -23H11V19H4Z" fill="#b19a75"/><path d="M-14 -23V-33H-9V-27H-4V-33H2V-27H7V-33H13V-23Z" fill="#e2cca0"/><path d="M-2 -18V-10M-2 1V8" stroke="#513e2e" stroke-width="3"/><path d="M-10 -19H-5M4 -8H10M-10 11H-5M4 16H10" stroke="#a38b62" stroke-width=".9"/></g>
<g id="ms-castle" stroke="${ink}" stroke-linejoin="round"><path d="M-28 18V-9H28V18Z" fill="#d8c39b" stroke-width="1.3"/><path d="M-21 -9V-15H-15V-9H-9V-15H-3V-9H3V-15H9V-9H15V-15H21V-9" fill="none" stroke-width="2"/><path d="M-8 18V5Q0 -6 8 5V18Z" fill="#76523a"/><path d="M-5 8V18M0 3V18M5 8V18" stroke="#b79562" stroke-width=".9"/><path d="M-13 -23H13V-7H-13Z" fill="#d8c39b"/><path d="M-17 -23L0 -43L17 -23Z" fill="#a85738" stroke-width="1.3"/><path d="M0 -43V-53L17 -49L0 -45" fill="#b44b3a"/><path d="M-5 -19H5V-11H-5Z" fill="#4b4130"/><use href="#ms-tower" x="-26"/><use href="#ms-tower" x="26"/><path d="M-38 21Q0 26 38 21" stroke="#96794e" fill="none"/></g>
<g id="ms-fort" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"><path d="M-33 7L-30 -19L-13 -27H13L30 -19L33 7L18 20H-18Z" fill="#d7bc88"/><path d="M-33 7L-30 -19L-13 -27H13L30 -19L33 7" fill="none" stroke="#805a38" stroke-width="5" stroke-dasharray="2 2"/><use href="#ms-house" transform="translate(-3 -2) scale(.72)"/><path d="M-33 7L-18 20H-7V9H7V20H18L33 7" fill="#b48b55" stroke="#805a38" stroke-width="2"/><path d="M-29 10V4M-24 14V7M-18 18V11M-13 20V13M13 20V13M18 18V11M24 14V7M29 10V4" stroke="#68472e" stroke-width="2"/><path d="M-29 -19V-29L-20 -38L-11 -29V-22M11 -22V-29L20 -38L29 -29V-19" fill="#a9613e"/></g>
<g id="ms-crop" stroke="${ink}" stroke-width=".9"><path d="M-23 -10L20 -12L25 10L-26 12Z" fill="#d9b76b"/><path d="M-17 -8L-20 10M-9 -9L-11 9M-1 -9V9M7 -10L8 8M15 -10L17 8" stroke="#94703f"/><path d="M-17 -3L-13 -6M-9 1L-5 -2M0 -3L4 -7M8 2L12 -2M17 3L21 -1" stroke="#f5dc96"/></g>
<g id="ms-barn" stroke="${ink}" stroke-width="1.2"><path d="M-23 -5H23V17H-23Z" fill="#c39a67"/><path d="M-27 -5L0 -25L27 -5Z" fill="#a6573a"/><path d="M-8 17V0H8V17M-8 0L8 17M8 0L-8 17" fill="#795439" stroke="#725035"/><path d="M-20 1V13M20 1V13" stroke="#8e6941"/></g>
<g id="ms-granary" stroke="${ink}" stroke-width="1.1"><path d="M-16 -10H16V11H-16Z" fill="#d9bd82"/><path d="M-21 -10L0 -27L21 -10Z" fill="#a76b3d"/><path d="M-11 11V19M11 11V19M-11 -7V9M0 -7V9M11 -7V9" stroke="#8d6740" stroke-width="2"/></g>
<g id="ms-mine" stroke="${ink}" stroke-width="1.2"><path d="M-28 13L-18 -12L2 -23L20 -10L28 13Z" fill="#a99a80"/><path d="M-12 13V0Q0 -16 12 0V13Z" fill="#554637" stroke="#936b42" stroke-width="3"/><path d="M-4 13L-8 24M4 13L8 24M-7 17H7M-8 22H8" stroke="#765637"/><path d="M-17 -8L-7 -13M11 -12L20 -3" fill="none"/></g>
<g id="ms-quarry" stroke="${ink}" stroke-width="1.1"><path d="M-24 9L-17 -12L0 -20L24 -8L28 13Z" fill="#b9a98d"/><path d="M-17 -12L0 -4L0 -20M0 -4L-8 11M0 -4L17 0L24 -8" fill="none"/><path d="M-17 10H-3V19H-17ZM3 6H17V16H3Z" fill="#d6c4a2"/></g>
<g id="ms-cattle" stroke="${ink}" stroke-width=".9" stroke-linejoin="round"><path d="M-13 -6Q-7 -10 4 -8L10 -5L15 -7L19 -3L18 3L12 4L8 1L7 7H-10L-14 2Z" fill="#f5e6c5"/><path d="M-9 -7L-3 -8L1 -2L-4 3L-10 0ZM5 -7L10 -5L8 1L4 0Z" fill="#927052" stroke="none"/><path d="M-10 5L-11 13H-8L-6 6M4 6L5 13H8L9 2M-13 -4Q-18 -1 -16 6M13 -6L11 -10L15 -8M17 -6L20 -9L19 -5" fill="none" stroke-width="1.3"/><circle cx="16" cy="-2" r=".8" fill="${ink}"/><path d="M15 2L19 1" stroke="#b68c73"/></g>
<g id="ms-market" stroke="${ink}" stroke-width="1.1"><path d="M-23 0H23V13H-23Z" fill="#bc9259"/><path d="M-27 0L-18 -16H18L27 0Z" fill="#e7c987"/><path d="M-18 -16H-9L-13 0H-27ZM0 -16H9L13 0H0ZM18 -16L27 0H13L9 -16Z" fill="#a75a3d"/><path d="M-18 0V13M18 0V13M-17 5H17" fill="none" stroke-width="2"/></g>
</defs>`;
const river='M25 -4C52 73 16 121 30 197S52 280 28 350S17 463 33 527S53 616 25 680S19 760 35 804';
export function roadGeometry(a,b){
 const [x,y]=geography[a].center,[u,v]=geography[b].center,dx=u-x,dy=v-y,len=Math.hypot(dx,dy);
 const sign=(a.charCodeAt(0)+b.charCodeAt(1))%2?1:-1;
 const nx=-dy/len,ny=dx/len,bend=sign*13;
 return `M${x} ${y} C${(x+dx*.29+nx*bend).toFixed(1)} ${(y+dy*.29+ny*bend).toFixed(1)} ${(x+dx*.72-nx*bend*.8).toFixed(1)} ${(y+dy*.72-ny*bend*.8).toFixed(1)} ${u} ${v}`;
}
export function manuscript(rows,selected,forts={},development={},interactive=true){
 const byId=new Map(rows.map(r=>[r[0],r]));
 let s=art+'<rect width="1200" height="800" fill="url(#ms-paper)"/><rect width="1200" height="800" fill="url(#ms-flecks)"/>';
 // Ownership is an independent translucent wash; unclaimed boundaries use thin ink.
 for(const c of counties){const owner=byId.get(c.id)?.[2],color=colors[owner];s+=`<polygon points="${c.polygon}" ${color?`data-territory-owner="${owner}"`:''} fill="${color||'none'}" fill-opacity=".13" stroke="${color||'#9b845a'}" stroke-width="${color?4:1.15}" stroke-dasharray="${color?'none':'3 5'}" stroke-linejoin="round"/>`;}
 // Western waterway sits outside the legal road corridor; no implied crossings.
 s+=`<g data-river="western" fill="none"><path d="${river}" stroke="#637b81" stroke-width="15"/><path d="${river}" stroke="#98b5b5" stroke-width="11"/><path d="${river}" stroke="#e5d9ac" stroke-width="1.2" stroke-dasharray="9 7"/></g>`;
 // Deliberate, bounded terrain slots above and beside settlement footprints.
 for(const c of counties){const [x,y]=c.center;const western=x<200,side=western?1:-1;const owner=colors[byId.get(c.id)?.[2]];
   if(c.specialty==='Timber'){for(const [dx,dy,k,id] of [[-75,-65,.65,'oak'],[-53,-76,.72,'pine'],[-30,-68,.56,'oak'],[-72,-43,.55,'pine'],[-50,-46,.66,'oak'],[-25,-43,.47,'pine'],[60,26,.64,'oak'],[77,12,.56,'pine'],[72,41,.43,'oak']])s+=use(id,x+dx,y+dy,k);}
   else if(c.specialty==='Iron'||c.specialty==='Stone'){for(const [dx,dy,k] of [[-68,-61,.77],[-38,-74,.64],[-14,-66,.49],[54,24,.65]])if(!owner||dy>0)s+=use('mountain',x+dx,y+dy,k);}
   else if(!owner&&!western){s+=use('oak',x+side*69,y-61,.52)+use('oak',x+side*49,y-68,.43);}
   // Sparse ink strokes suggest grass without making terrain compete with labels.
   if(!owner)s+=`<path d="M${x+29} ${y-76}l3 -4 2 4m5 2 2 -5 3 5M${x-83} ${y+65}l3 -4 2 4" stroke="#a49b6a" stroke-width=".85" fill="none"/>`;
 }
 for(const [a,b] of borders){const d=roadGeometry(a,b);s+=`<g data-road="${a}:${b}" fill="none" stroke-linecap="round"><path d="${d}" stroke="#9d7949" stroke-width="6"/><path d="${d}" stroke="#e4c68a" stroke-width="3.5"/></g>`;}
 for(const c of counties){const [x,y]=c.center,d=development[c.id]||{},row=byId.get(c.id),owner=row?.[2],color=colors[owner],level=forts[c.id]||0;
   const specialty={Grain:'crop',Balanced:'crop',Timber:'pine',Iron:'mine',Stone:'quarry',Dairy:'cattle',Commerce:'market'}[c.specialty];
   const west=x<200;
   s+=`<g data-specialty="${c.id}">${use(specialty,x-(west?37:58),y+(west?24:17),west?.56:.76)}${c.specialty==='Dairy'?use('cattle',x-78,y+26,.52):''}</g>`;
   s+=`<g data-settlement="${c.id}" data-fort="${level}">`;
   if(level===2)s+=use('castle',x,y,.91);
   else if(level===1)s+=use('fort',x,y,1);
   else{s+=use(c.specialty==='Commerce'?'hall':'house',x-23,y+8,.72)+use(['Stone','Iron'].includes(c.specialty)?'hall':'house',x+23,y+8,.65)+use(c.specialty==='Commerce'?'hall':'house',x,y,1);}
   s+='</g>';
   for(let i=0;i<Math.min(d.cottages||0,4);i++)s+=use('house',x-45+(i%2)*21,y-36-Math.floor(i/2)*18,.47);
   for(let i=0;i<Math.min(d.fields||0,4);i++)s+=use('crop',x-(west?40:69)+i*23,y+37,.4);
   for(let i=0;i<Math.min(d.barn||0,2);i++)s+=use('barn',x+55,y+20-i*18,.49);
   for(let i=0;i<Math.min(d.granary||0,2);i++)s+=use('granary',x+(west?48:-62),y-10-i*16,.48);
   if(d.capital)s+=`<path data-capital="${c.id}" transform="translate(${x} ${y-65})" d="M-12 -5L-6 0L0 -9L6 0L12 -5L9 9H-9Z" fill="#dfb34d" stroke="#765328" stroke-width="1.4"/>`;
   if(color)s+=`<g data-crest="${c.id}" transform="translate(${x+57} ${y-48})"><path d="M-17 -17H17V4Q17 18 0 25Q-17 18 -17 4Z" fill="${color}" stroke="#785735" stroke-width="3"/><path d="M-14 -14H14V4Q14 15 0 21Q-14 15 -14 4Z" fill="none" stroke="${gold}" stroke-width="1.2"/>${arms[owner]}</g>`;
   s+=`<text x="${x}" y="${y+51}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="21" fill="#4a3426" stroke="${paper}" stroke-width="3.6" paint-order="stroke">${esc(row?.[1]||c.id)}</text><text x="${x}" y="${y+68}" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#67513b" stroke="${paper}" stroke-width="2.5" paint-order="stroke">${c.specialty}</text>`;
 }
 s+='<rect x="2" y="2" width="1196" height="796" fill="none" stroke="#8d6d45" stroke-width="3" pointer-events="none"/><rect x="7" y="7" width="1186" height="786" fill="none" stroke="#b69862" stroke-width="1" pointer-events="none"/>';
 if(interactive)for(const c of counties){const row=byId.get(c.id);s+=`<g role="button" tabindex="0" data-county="${c.id}" aria-label="${esc(row?.[1]||c.id)}, ${esc(row?.[2]||'Independent')}" aria-pressed="${selected===c.id}"><polygon points="${c.polygon}" fill="transparent" stroke="${selected===c.id?'#fef7d0':'transparent'}" stroke-width="6"/>${selected===c.id?`<polygon points="${c.polygon}" fill="none" stroke="#765328" stroke-width="1.4" pointer-events="none"/>`:''}</g>`;}
 return s;
}
