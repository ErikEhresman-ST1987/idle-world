// R05a: one source of truth for regional borders, map positions and economic geography.
// The central six counties retain their original road relationships.
const rows = [
 ['northhaven','pinecrest','frostmere','ironfell','ravenhill','greyhaven'],
 ['ashgrove','westwood','highmere','oakridge','redstone','eastmere'],
 ['greenford','briarford','willowbank','eastwatch','goldmeadow','saltmarsh'],
 ['southport','elmstead','wheatvale','stonebrook','copperfield','sunridge']
];
const profiles = {
 northhaven:['Balanced',100,100,110,100,100,1],
 pinecrest:['Timber',95,100,130,90,100,0],
 frostmere:['Dairy',100,125,95,95,100,0],
 ironfell:['Iron',95,100,95,115,100,2],
 ravenhill:['Stone',90,100,100,130,100,1],
 greyhaven:['Balanced',105,105,100,100,100,1],
 ashgrove:['Grain',120,100,95,100,100,0],
 westwood:['Timber',90,100,125,100,100,0],
 highmere:['Stone',90,100,100,125,100,2],
 oakridge:['Dairy',100,120,100,90,100,1],
 redstone:['Iron',95,100,90,115,100,2],
 eastmere:['Grain',120,100,95,90,100,0],
 greenford:['Grain',125,100,90,90,100,0],
 briarford:['Balanced',100,100,100,100,100,1],
 willowbank:['Grain',115,100,90,90,100,0],
 eastwatch:['Commerce',100,100,90,90,115,0],
 goldmeadow:['Grain',120,100,95,90,100,0],
 saltmarsh:['Commerce',100,110,90,90,120,0],
 southport:['Commerce',105,100,105,95,115,1],
 elmstead:['Timber',90,100,130,100,100,0],
 wheatvale:['Grain',125,100,90,90,100,0],
 stonebrook:['Stone',95,100,95,130,100,1],
 copperfield:['Iron',95,100,100,115,100,2],
 sunridge:['Balanced',110,100,100,100,100,1]
};
export const plannedHomes=Object.freeze(['briarford','highmere','eastwatch','northhaven','greyhaven','sunridge']);
export const activeHomes=Object.freeze({player:'briarford',builder:'highmere',merchant:'eastwatch',northern:'northhaven',eastern:'greyhaven',southern:'sunridge'});
export const MAP_WIDTH=1200, MAP_HEIGHT=800;
const core={
 westwood:[[0,0],[200,0],[210,190],[0,200]],
 highmere:[[200,0],[400,0],[380,190],[210,190]],
 oakridge:[[400,0],[600,0],[600,200],[450,220],[380,190]],
 briarford:[[0,200],[210,190],[200,400],[0,400]],
 willowbank:[[210,190],[380,190],[450,220],[400,400],[200,400]],
 eastwatch:[[450,220],[600,200],[600,400],[400,400]]
};
// Boundary vertices are shared exactly. Slightly irregular outer boundaries retain
// contiguous counties without gaps or a fixed rectangular tile appearance.
function vertex(x,y){
 const onCore=x>=1&&x<=4&&y>=1&&y<=3;
 const dx=x===0||x===6||onCore?0:((x*37+y*19)%31)-15;
 const dy=y===0||y===4||onCore?0:((x*17+y*29)%33)-16;
 return [x*200+dx,y*200+dy];
}
const data=rows.flatMap((row,y)=>row.map((id,x)=>{
 const points=(core[id]?core[id].map(([a,b])=>[a+200,b+200]):[vertex(x,y),vertex(x+1,y),vertex(x+1,y+1),vertex(x,y+1)]).map(Object.freeze);
 const center=Object.freeze([Math.round(points.reduce((s,p)=>s+p[0],0)/points.length),Math.round(points.reduce((s,p)=>s+p[1],0)/points.length)]);
 const [specialty,grain,dairy,wood,stone,tax,iron]=profiles[id];
 return Object.freeze({id,specialty,points:Object.freeze(points),center,polygon:points.map(p=>p.join(',')).join(' '),economy:Object.freeze({grain,dairy,wood,stone,tax}),iron});
}));
export const counties=Object.freeze(data);
export const geography=Object.freeze(Object.fromEntries(data.map(c=>[c.id,c])));
const edgeKey=(a,b)=>[a.join(','),b.join(',')].sort().join('|');
const edges=new Map(),roads=[];
for(const c of counties)for(let i=0;i<c.points.length;i++){
 const key=edgeKey(c.points[i],c.points[(i+1)%c.points.length]);
 if(edges.has(key))roads.push(Object.freeze([edges.get(key),c.id]));else edges.set(key,c.id);
}
export const borders=Object.freeze(roads);
export const shapes=Object.freeze(Object.fromEntries(data.map(c=>[c.id,Object.freeze([c.polygon,...c.center,c.specialty])])));
