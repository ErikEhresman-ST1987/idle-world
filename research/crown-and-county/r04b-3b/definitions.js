export const VERSION='R04b-3b-preview.1';
export const GAME='crown-and-county';
export const SEASONS=['Spring','Summer','Autumn','Winter'];
export const PERIODS=['Early','Mid','Late'];
export const JOBS=[['farm','Fields'],['pasture','Pasture'],['woods','Forestry'],['quarry','Quarry'],['build','Construction']];
export const RESOURCES=[['grain','Grain','sacks'],['wood','Timber','loads'],['stone','Stone','loads'],['gold','Treasury','crowns']];
export const PROJECTS=Object.freeze({
 fields:{name:'New fields',wood:35,stone:5,gold:20,work:100,limit:3,benefit:'Increases field labor capacity by 10; allows a larger harvest.'},
 barn:{name:'Dairy barn',wood:50,stone:15,gold:30,work:120,limit:2,benefit:'Increases dairy output per pasture worker and herd capacity.'},
 cottages:{name:'New cottages',wood:65,stone:25,gold:40,work:140,limit:3,benefit:'Raises population capacity by 30.'},
 granary:{name:'Granary',wood:65,stone:35,gold:45,work:150,limit:2,benefit:'Raises safe grain storage capacity by 600 sacks.'},
 palisade:{name:'Timber palisade',wood:100,stone:45,gold:65,work:210,limit:1,benefit:'Establishes the county’s first fortification; visual and strategic preparation (tactical use later).'},
 keep:{name:'Stone keep',wood:85,stone:150,gold:120,work:350,limit:1,requires:'palisade',benefit:'Upgrades the fortification to stone; tactical use later.'}
});
export const MARKET={grain:{buy:2,sell:1,lot:20},wood:{buy:3,sell:2,lot:10},stone:{buy:4,sell:2,lot:10}};
export const WEATHER=[{name:'Dry',factor:75},{name:'Cool',factor:90},{name:'Fair',factor:100},{name:'Excellent',factor:115}];
export const MAX=1000000;
export function calendar(turn){return {year:Math.floor(turn/12)+1,season:SEASONS[Math.floor(turn%12/3)],period:PERIODS[turn%3],month:turn%12};}
export function weatherFrom(seed){const n=(Math.imul(seed,1664525)+1013904223)>>>0;return {seed:n,index: n/2**32<.17?0:n/2**32<.4?1:n/2**32<.85?2:3};}
