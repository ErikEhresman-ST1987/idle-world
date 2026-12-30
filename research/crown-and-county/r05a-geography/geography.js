// R05a provisional geography: six planned home positions, 24 connected counties.
export const counties = Object.freeze(Array.from({length:24},(_,i)=>Object.freeze({id:"county-"+(i+1),column:i%6,row:Math.floor(i/6),specialty:["grain","timber","stone","iron","dairy","trade"][(i+Math.floor(i/6))%6]})));
export const borders = Object.freeze(counties.flatMap((c,i)=>[...(c.column<5?[[c.id,counties[i+1].id]]:[]),...(c.row<3?[[c.id,counties[i+6].id]]:[])]));
export const plannedHomes = Object.freeze([0,5,8,15,18,23].map(i=>counties[i].id));
