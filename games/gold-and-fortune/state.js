export const KEY='gold-and-fortune.save';
export const sites=[{id:'gravel',name:'Shallow gravel',ms:5000,chance:.85,max:4,description:'Frequent small finds.'},{id:'bend',name:'River bend',ms:8000,chance:.65,max:10,description:'Variable, richer deposits.'},{id:'bedrock',name:'Exposed bedrock',ms:12000,chance:.4,max:25,description:'Rare but substantial finds.'}];
export const price=65;
export const destinations=[{id:'town',name:'Fortune Creek',description:'Commerce and employment'},{id:'creek',name:'Willow Creek',description:'Gold prospecting'},{id:'pine',name:'Pine Valley',description:'Woodland trails and old camps'},{id:'eagle',name:'Eagle Pass',description:'Mountain trails and old workings'},{id:'dry',name:'Dry Gulch',description:'Abandoned frontier settlement'}];
export const equipment=[{id:'pan',name:'Improved gold pan',cost:3500,description:'+10 percentage points recovery chance'},{id:'shovel',name:'Prospecting shovel',cost:5000,description:'+50% maximum recovery'},{id:'screen',name:'Classifier screen',cost:8500,description:'20% shorter panning'},{id:'sluice',name:'Sluice box',cost:15000,description:'Double maximum recovery'},{id:'kit',name:'Advanced prospecting kit',cost:27500,description:'+10 points chance, +50% maximum, 20% shorter'}];
export const jobs=[{id:'unload',name:'Unload supplies',ms:15000,pay:250},{id:'wood',name:'Chop firewood',ms:20000,pay:400},{id:'fence',name:'Repair fencing',ms:30000,pay:650},{id:'deliver',name:'Deliver supplies',ms:45000,pay:1000}];
export const discoveries=[
  {
    "id": "pine-resource-0",
    "region": "pine",
    "category": "resource",
    "name": "Creek flecks",
    "unique": false,
    "gold": 2,
    "cash": 0
  },
  {
    "id": "pine-resource-1",
    "region": "pine",
    "category": "resource",
    "name": "Quartz fragments",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-resource-2",
    "region": "pine",
    "category": "resource",
    "name": "Loose gold dust",
    "unique": false,
    "gold": 3,
    "cash": 0
  },
  {
    "id": "pine-resource-3",
    "region": "pine",
    "category": "resource",
    "name": "Fallen cedar",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-resource-4",
    "region": "pine",
    "category": "resource",
    "name": "Wild berries",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-resource-5",
    "region": "pine",
    "category": "resource",
    "name": "Pine resin",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-object-0",
    "region": "pine",
    "category": "object",
    "name": "Pocketknife",
    "unique": false,
    "gold": 0,
    "cash": 25
  },
  {
    "id": "pine-object-1",
    "region": "pine",
    "category": "object",
    "name": "Canvas bundle",
    "unique": false,
    "gold": 0,
    "cash": 40
  },
  {
    "id": "pine-object-2",
    "region": "pine",
    "category": "object",
    "name": "Tin cup",
    "unique": false,
    "gold": 0,
    "cash": 15
  },
  {
    "id": "pine-object-3",
    "region": "pine",
    "category": "object",
    "name": "Old lantern",
    "unique": false,
    "gold": 0,
    "cash": 60
  },
  {
    "id": "pine-object-4",
    "region": "pine",
    "category": "object",
    "name": "Abandoned shovel",
    "unique": false,
    "gold": 0,
    "cash": 35
  },
  {
    "id": "pine-environment-0",
    "region": "pine",
    "category": "environment",
    "name": "Deer tracks",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-environment-1",
    "region": "pine",
    "category": "environment",
    "name": "Woodpecker calls",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-environment-2",
    "region": "pine",
    "category": "environment",
    "name": "Bear tracks",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-environment-3",
    "region": "pine",
    "category": "environment",
    "name": "Windfallen tree",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-environment-4",
    "region": "pine",
    "category": "environment",
    "name": "Forest spring",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-traveler-0",
    "region": "pine",
    "category": "traveler",
    "name": "Timber cutter",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-traveler-1",
    "region": "pine",
    "category": "traveler",
    "name": "Surveyor",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-traveler-2",
    "region": "pine",
    "category": "traveler",
    "name": "Camp cook",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-traveler-3",
    "region": "pine",
    "category": "traveler",
    "name": "Trapper",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-clue-0",
    "region": "pine",
    "category": "clue",
    "name": "Marked pine",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-clue-1",
    "region": "pine",
    "category": "clue",
    "name": "Timber map",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-clue-2",
    "region": "pine",
    "category": "clue",
    "name": "Campfire rumor",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-clue-3",
    "region": "pine",
    "category": "clue",
    "name": "Survey stake",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-permanent-0",
    "region": "pine",
    "category": "permanent",
    "name": "Hidden spring",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-permanent-1",
    "region": "pine",
    "category": "permanent",
    "name": "Forgotten logging camp",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "pine-permanent-2",
    "region": "pine",
    "category": "permanent",
    "name": "Upper creek gravel bar",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-resource-0",
    "region": "eagle",
    "category": "resource",
    "name": "Gold-bearing gravel",
    "unique": false,
    "gold": 2,
    "cash": 0
  },
  {
    "id": "eagle-resource-1",
    "region": "eagle",
    "category": "resource",
    "name": "Quartz fragments",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-resource-2",
    "region": "eagle",
    "category": "resource",
    "name": "Gold flakes",
    "unique": false,
    "gold": 3,
    "cash": 0
  },
  {
    "id": "eagle-resource-3",
    "region": "eagle",
    "category": "resource",
    "name": "Copper stone",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-resource-4",
    "region": "eagle",
    "category": "resource",
    "name": "Iron rock",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-resource-5",
    "region": "eagle",
    "category": "resource",
    "name": "Silver-colored ore",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-object-0",
    "region": "eagle",
    "category": "object",
    "name": "Bent pickaxe",
    "unique": false,
    "gold": 0,
    "cash": 25
  },
  {
    "id": "eagle-object-1",
    "region": "eagle",
    "category": "object",
    "name": "Lost compass",
    "unique": false,
    "gold": 0,
    "cash": 40
  },
  {
    "id": "eagle-object-2",
    "region": "eagle",
    "category": "object",
    "name": "Ore sack",
    "unique": false,
    "gold": 0,
    "cash": 15
  },
  {
    "id": "eagle-object-3",
    "region": "eagle",
    "category": "object",
    "name": "Mining lantern",
    "unique": false,
    "gold": 0,
    "cash": 60
  },
  {
    "id": "eagle-object-4",
    "region": "eagle",
    "category": "object",
    "name": "Rope coil",
    "unique": false,
    "gold": 0,
    "cash": 35
  },
  {
    "id": "eagle-environment-0",
    "region": "eagle",
    "category": "environment",
    "name": "Mountain goats",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-environment-1",
    "region": "eagle",
    "category": "environment",
    "name": "Falling pebbles",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-environment-2",
    "region": "eagle",
    "category": "environment",
    "name": "Cold wind",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-environment-3",
    "region": "eagle",
    "category": "environment",
    "name": "Eagle overhead",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-environment-4",
    "region": "eagle",
    "category": "environment",
    "name": "Snowmelt stream",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-traveler-0",
    "region": "eagle",
    "category": "traveler",
    "name": "Retired miner",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-traveler-1",
    "region": "eagle",
    "category": "traveler",
    "name": "Mule driver",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-traveler-2",
    "region": "eagle",
    "category": "traveler",
    "name": "Claim surveyor",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-traveler-3",
    "region": "eagle",
    "category": "traveler",
    "name": "Mountain guide",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-clue-0",
    "region": "eagle",
    "category": "clue",
    "name": "Claim notice",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-clue-1",
    "region": "eagle",
    "category": "clue",
    "name": "Ledger fragment",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-clue-2",
    "region": "eagle",
    "category": "clue",
    "name": "Trail cairn",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-clue-3",
    "region": "eagle",
    "category": "clue",
    "name": "Prospector rumor",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-permanent-0",
    "region": "eagle",
    "category": "permanent",
    "name": "Forgotten adit",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-permanent-1",
    "region": "eagle",
    "category": "permanent",
    "name": "High saddle claim",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "eagle-permanent-2",
    "region": "eagle",
    "category": "permanent",
    "name": "Hidden mountain stream",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-resource-0",
    "region": "dry",
    "category": "resource",
    "name": "Gold dust",
    "unique": false,
    "gold": 2,
    "cash": 0
  },
  {
    "id": "dry-resource-1",
    "region": "dry",
    "category": "resource",
    "name": "Copper fragments",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-resource-2",
    "region": "dry",
    "category": "resource",
    "name": "Gold-bearing wash gravel",
    "unique": false,
    "gold": 3,
    "cash": 0
  },
  {
    "id": "dry-resource-3",
    "region": "dry",
    "category": "resource",
    "name": "Scrap iron",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-resource-4",
    "region": "dry",
    "category": "resource",
    "name": "Salt crust",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-resource-5",
    "region": "dry",
    "category": "resource",
    "name": "Quartz chips",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-object-0",
    "region": "dry",
    "category": "object",
    "name": "Assay weights",
    "unique": false,
    "gold": 0,
    "cash": 25
  },
  {
    "id": "dry-object-1",
    "region": "dry",
    "category": "object",
    "name": "Canteen",
    "unique": false,
    "gold": 0,
    "cash": 40
  },
  {
    "id": "dry-object-2",
    "region": "dry",
    "category": "object",
    "name": "Wagon tool",
    "unique": false,
    "gold": 0,
    "cash": 15
  },
  {
    "id": "dry-object-3",
    "region": "dry",
    "category": "object",
    "name": "Tin strongbox",
    "unique": false,
    "gold": 0,
    "cash": 60
  },
  {
    "id": "dry-object-4",
    "region": "dry",
    "category": "object",
    "name": "Abandoned sieve",
    "unique": false,
    "gold": 0,
    "cash": 35
  },
  {
    "id": "dry-environment-0",
    "region": "dry",
    "category": "environment",
    "name": "Dust devil",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-environment-1",
    "region": "dry",
    "category": "environment",
    "name": "Lizard tracks",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-environment-2",
    "region": "dry",
    "category": "environment",
    "name": "Raven",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-environment-3",
    "region": "dry",
    "category": "environment",
    "name": "Collapsed porch",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-environment-4",
    "region": "dry",
    "category": "environment",
    "name": "Dry thunder",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-traveler-0",
    "region": "dry",
    "category": "traveler",
    "name": "Teamster",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-traveler-1",
    "region": "dry",
    "category": "traveler",
    "name": "Merchant",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-traveler-2",
    "region": "dry",
    "category": "traveler",
    "name": "Former resident",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-traveler-3",
    "region": "dry",
    "category": "traveler",
    "name": "Water hauler",
    "unique": false,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-clue-0",
    "region": "dry",
    "category": "clue",
    "name": "Assay receipt",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-clue-1",
    "region": "dry",
    "category": "clue",
    "name": "Street map",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-clue-2",
    "region": "dry",
    "category": "clue",
    "name": "Boundary note",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-clue-3",
    "region": "dry",
    "category": "clue",
    "name": "Stagecoach rumor",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-permanent-0",
    "region": "dry",
    "category": "permanent",
    "name": "Buried cellar",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-permanent-1",
    "region": "dry",
    "category": "permanent",
    "name": "Dry wash claim",
    "unique": true,
    "gold": 0,
    "cash": 0
  },
  {
    "id": "dry-permanent-2",
    "region": "dry",
    "category": "permanent",
    "name": "Old stagecoach stop",
    "unique": true,
    "gold": 0,
    "cash": 0
  }
];
export const exploration=[{"id":"survey","name":"Survey the surroundings","ms":5000,"weights":[22,8,45,15,8,2]},{"id":"trail","name":"Explore a trail","ms":15000,"weights":[25,12,25,20,14,4]},{"id":"search","name":"Search the area","ms":20000,"weights":[30,25,15,8,17,5]},{"id":"extended","name":"Extended exploration","ms":60000,"weights":[30,22,10,12,16,10]}];
const categories=["resource","object","environment","traveler","clue","permanent"];
const wild=id=>['pine','eagle','dry','cedar','silver','red'].includes(id);
export function explore(s,id,now=Date.now(),random=Math.random){const a=exploration.find(x=>x.id===id);if(!a||!wild(s.location)||s.pending||!effort(s))return s;const pool=discoveries.filter(d=>d.region===s.location&&!d.contractOnly&&(!d.unique||!s.discovered.includes(d.id)));if(['cedar','silver','red'].includes(s.location)){const candidates=pool.filter(d=>d.unique);if(candidates.length&&random()<.35){const d=candidates[Math.floor(random()*candidates.length)];return {...spend(s),pending:{kind:'explore',site:id,start:now,end:now+a.ms,discovery:d.id},last:a.name+'…'}}}const groups=categories.map((c,i)=>({items:pool.filter(d=>d.category===c),weight:a.weights[i]})).filter(g=>g.items.length);let roll=random()*groups.reduce((n,g)=>n+g.weight,0);const group=groups.find(g=>(roll-=g.weight)<0)||groups.at(-1);const d=group.items[Math.min(group.items.length-1,Math.floor(random()*group.items.length))];return {...spend(s),pending:{kind:'explore',site:id,start:now,end:now+a.ms,discovery:d.id},last:a.name+'…'}}
export function fresh(){return {schemaVersion:4,hours:0,food:12,energy:100,encounter:null,reputation:0,encounterCooldown:0,reviewed:[],claims:{},discovered:[],explorations:0,gameId:'gold-and-fortune',cash:2500,gold:0,location:'town',pending:null,last:'Welcome to Fortune Creek.',pans:0,owned:[],jobsDone:0}}
const integer=(v,max=1000000000)=>Number.isSafeInteger(v)&&v>=0&&v<=max;
export function stats(s,t){const has=id=>s.owned.includes(id);return {...t,chance:Math.min(.98,t.chance+.1*Number(has('pan'))+.1*Number(has('kit'))),max:Math.floor(t.max*(has('shovel')?1.5:1)*(has('sluice')?2:1)*(has('kit')?1.5:1)),ms:Math.round(t.ms*(has('screen')?.8:1)*(has('kit')?.8:1))}}
export function validate(s){if(!s||![1,2,3,4].includes(s.schemaVersion)||s.gameId!=='gold-and-fortune'||!integer(s.cash)||!integer(s.gold)||!integer(s.pans)||!destinations.some(d=>d.id===s.location)||typeof s.last!=='string'||s.last.length>300)throw Error('Invalid or unsupported save');
if(s.schemaVersion===1){if(s.pending!==null){const p=s.pending,t=sites.find(x=>x.id===p?.site);if(!t||s.location!=='creek'||!integer(p.start,8640000000000000)||!integer(p.end,8640000000000000)||p.end-p.start!==t.ms||!integer(p.reward,t.max))throw Error('Invalid legacy activity')}s={...s,schemaVersion:2,owned:[],jobsDone:0,pending:s.pending?{...s.pending,kind:'pan'}:null}}
if(!Array.isArray(s.owned)||new Set(s.owned).size!==s.owned.length||s.owned.some(id=>!equipment.some(e=>e.id===id))||!integer(s.jobsDone))throw Error('Invalid equipment or jobs');
if(s.schemaVersion!==4)s={...s,schemaVersion:4,discovered:[],explorations:0};
if(!Array.isArray(s.discovered)||new Set(s.discovered).size!==s.discovered.length||s.discovered.some(id=>!discoveries.some(d=>d.id===id&&d.unique))||!integer(s.explorations))throw Error('Invalid discoveries');
if(s.pending?.kind==='special'){const p=s.pending,d=discoveries.find(x=>x.id===p.site);const v=d&&specialStats(s,d.id);if(!d||!v||!specialSites(s).some(x=>x.id===d.id)||!integer(p.start,8640000000000000)||!integer(p.end,8640000000000000)||p.end-p.start!==v.ms||!integer(p.reward,v.max)||p.reward<v.min)throw Error('Invalid special prospecting')}
else if(s.pending?.kind==='explore'){const p=s.pending,a=exploration.find(x=>x.id===p.site),d=discoveries.find(x=>x.id===p.discovery);if(!a||!d||d.region!==s.location||!wild(s.location)||!integer(p.start,8640000000000000)||!integer(p.end,8640000000000000)||p.end-p.start!==a.ms||(d.unique&&s.discovered.includes(d.id)))throw Error('Invalid exploration')}
else if(s.pending!==null){const p=s.pending,t=p?.kind==='pan'?sites.find(x=>x.id===p.site):p?.kind==='job'?jobs.find(x=>x.id===p.site):null;if(!t||!integer(p.start,8640000000000000)||!integer(p.end,8640000000000000))throw Error('Invalid activity');if(p.kind==='pan'){const v=stats(s,t);if(s.location==='town'||p.end-p.start!==v.ms||!integer(p.reward,v.max))throw Error('Invalid pan')}else if(s.location!=='town'||p.end-p.start!==t.ms||p.reward!==t.pay)throw Error('Invalid job')}
if(s.hours===undefined)s={...s,hours:0,food:12,energy:100};if(!integer(s.hours)||!integer(s.food,40)||!integer(s.energy,100))throw Error('Invalid trail supplies');if(s.reviewed===undefined)s={...s,reviewed:[]};if(!Array.isArray(s.reviewed)||new Set(s.reviewed).size!==s.reviewed.length||s.reviewed.some(id=>!s.discovered.includes(id)))throw Error('Invalid claim records');if(s.claims===undefined)s={...s,claims:{}};if(!s.claims||typeof s.claims!=='object'||Array.isArray(s.claims)||Object.entries(s.claims).some(([id,l])=>!claimIds.includes(id)||!s.reviewed.includes(id)||!integer(l,3)||l<1))throw Error('Invalid claim development');if(s.encounter===undefined)s={...s,encounter:null,reputation:0,encounterCooldown:0};if(!integer(s.reputation)||!integer(s.encounterCooldown,3)||(s.encounter!==null&&(!integer(s.encounter,23)||s.pending||s.location==='town')))throw Error('Invalid encounter');if(s.properties===undefined)s={...s,properties:{}};if(!s.properties||typeof s.properties!=='object'||Array.isArray(s.properties)||Object.entries(s.properties).some(([id,t])=>!properties.some(p=>p.id===id)||!integer(t)||t>s.hours))throw Error('Invalid property records');if(s.extracted===undefined)s={...s,extracted:{}};if(!s.extracted||typeof s.extracted!=='object'||Array.isArray(s.extracted)||Object.entries(s.extracted).some(([id,n])=>!s.reviewed.includes(id)||!integer(n,reserve(s,id))))throw Error('Invalid deposit records');if(s.expeditions===undefined)s={...s,expeditions:{}};if(!s.expeditions||typeof s.expeditions!=='object'||Array.isArray(s.expeditions)||Object.entries(s.expeditions).some(([id,n])=>!expeditions.some(e=>e.id===id&&integer(n,e.steps.length+1))))throw Error('Invalid expedition records');return s}
export function load(storage){const raw=storage.getItem(KEY);return raw===null?fresh():validate(JSON.parse(raw))}
export function save(storage,s){s=validate(s);storage.setItem(KEY,JSON.stringify(s));return s}
export const trails={town:{creek:4,pine:6},creek:{town:4,pine:4,dry:6},pine:{town:6,creek:4,eagle:8},eagle:{pine:8,dry:8},dry:{creek:6,eagle:8}};
export function travel(s,location,random=Math.random){const h=availableTrails(s)[s.location]?.[location];if(s.pending||s.encounter!=null||!h)return s;const cost=travelCost(s,h);if(s.food<cost||s.energy<h*3)return {...s,last:'Not enough provisions or energy. Rest or seek relief.'};return maybeEncounter({...s,location,hours:s.hours+h,food:s.food-cost,energy:s.energy-h*3,last:'Arrived at '+destinations.find(d=>d.id===location).name+'.'},random)}
export function rest(s){if(s.pending)return s;if(s.location==='town')return {...s,hours:s.hours+8,energy:100,last:'Rested in town.'};if(s.food<1)return {...s,last:'No food. Seek emergency relief.'};return {...s,hours:s.hours+8,food:s.food-1,energy:100,last:'Camped overnight and recovered energy.'}}
export function provisions(s){if(s.pending||s.location!=='town'||s.cash<100||s.food>36)return s;return {...s,cash:s.cash-100,food:s.food+4,last:'Purchased four provisions.'}}
export function relief(s){if(s.pending)return s;return {...s,location:'town',hours:s.hours+24,energy:100,food:4,gold:0,last:'Returned with help from travelers. Lost carried gold; received emergency provisions.'}}
export function effort(s){return s.food>=1&&s.energy>=10}
function spend(s){return {...s,hours:s.hours+2,food:s.food-1,energy:s.energy-10}}
export function begin(s,id,now=Date.now(),random=Math.random){const t=sites.find(x=>x.id===id);if(!t||s.location==='town'||s.pending||!effort(s))return s;const v=stats(s,t),reward=random()<v.chance?1+Math.floor(random()*v.max):0;return {...spend(s),pending:{kind:'pan',site:id,start:now,end:now+v.ms,reward},last:'Panning at '+t.name+'…'}}
export function work(s,id,now=Date.now()){const t=jobs.find(x=>x.id===id);if(!t||s.location!=='town'||s.pending)return s;return {...s,pending:{kind:'job',site:id,start:now,end:now+t.ms,reward:t.pay},last:t.name+'…'}}
export function buy(s,id){const e=equipment.find(x=>x.id===id);if(!e||s.location!=='town'||s.pending||s.owned.includes(id)||s.cash<e.cost)return s;return {...s,cash:s.cash-e.cost,owned:[...s.owned,id],last:'Purchased '+e.name+'.'}}
export function settle(s,now=Date.now(),random=Math.random){if(!s.pending||now<s.pending.end)return s;if(s.pending.kind==='explore'){const d=discoveries.find(x=>x.id===s.pending.discovery);let last='Discovered: '+d.name+'.';if(d.gold)last+=' Recovered '+d.gold+' grains of gold.';if(d.cash)last+=' Salvage value $'+(d.cash/100).toFixed(2)+'.';if(d.unique)last+=' Recorded in journal. Consult the Claims & Survey Office in Fortune Creek.';return maybeEncounter({...s,pending:null,explorations:s.explorations+1,discovered:d.unique?[...s.discovered,d.id]:s.discovered,cash:s.cash+d.cash,gold:s.gold+d.gold,last},random);}const n=s.pending.reward;if(s.pending.kind==='special')return {...s,pending:null,gold:s.gold+n,pans:s.pans+1,extracted:{...s.extracted,[s.pending.site]:(s.extracted?.[s.pending.site]||0)+n},last:'Special site recovered '+n+' grains of gold.'+(remaining(s,s.pending.site)<=n?' Deposit exhausted.':'')};if(s.pending.kind==='job')return {...s,pending:null,cash:s.cash+n,jobsDone:s.jobsDone+1,last:'Job completed. Earned $'+(n/100).toFixed(2)+'.'};return {...s,pending:null,gold:s.gold+n,pans:s.pans+1,last:n?'Recovered '+n+' grain'+(n===1?'':'s')+' of gold.':'No gold this time. Try another spot.'}}
export function sell(s){if(s.location!=='town'||s.pending||!s.gold)return s;return {...s,cash:s.cash+s.gold*price,gold:0,last:'Sold gold for $'+(s.gold*price/100).toFixed(2)+'.'}}

export function homeRoute(location,energy=100,s=null){let best=null;function visit(at,e,food,hours,path){if(at==='town'){if(!best||food<best.food||food===best.food&&hours<best.hours)best={food,hours,path};return}for(const [next,h] of Object.entries((s?availableTrails(s):trails)[at]||{})){if(path.includes(next))continue;const camp=e<h*3;visit(next,(camp?100:e)-h*3,food+(s?travelCost(s,h):Math.ceil(h/4))+Number(camp),hours+h+(camp?8:0),[...path,next])}}visit(location,energy,0,0,[location]);return best}
export function review(s,id){if(s.pending||s.location!=='town'||!s.discovered.includes(id)||s.reviewed.includes(id))return s;const d=discoveries.find(x=>x.id===id);return {...s,reviewed:[...s.reviewed,id],last:'Survey office recorded '+d.name+'. '+claimNote(d)}}
export function claimNote(d){if(claimIds.includes(d.id))return 'Claim available for purchase at the survey office.';if(d.id==='pine-clue-1')return 'Shortcut between Pine Valley and Dry Gulch revealed.';if(d.id==='pine-clue-2'||d.id==='eagle-clue-3'||d.id==='dry-clue-3')return 'Promising deposit revealed in this region.';if(d.id==='pine-clue-3'||d.id==='dry-clue-2'||d.id==='eagle-clue-0')return 'Survey evidence reduces local claim purchase cost.';if(d.category==='permanent')return 'Registered site: special prospecting available in '+destinations.find(x=>x.id===d.region).name+'.';return 'Records point to '+destinations.find(x=>x.id===d.region).name+'. Search the region for a related permanent site.'}

export const claimIds=['dry-permanent-1','eagle-permanent-1'];
export function availableTrails(s){return s.reviewed.includes('pine-clue-1')?{...trails,pine:{...trails.pine,dry:4},dry:{...trails.dry,pine:4}}:trails}
export function claimCost(s,id){const d=discoveries.find(x=>x.id===id);return s.reviewed.some(x=>['pine-clue-3','dry-clue-2','eagle-clue-0'].includes(x)&&discoveries.find(y=>y.id===x).region===d.region)?1500:2000}
export function acquire(s,id){if(s.pending||s.location!=='town'||!claimIds.includes(id)||!s.reviewed.includes(id)||s.claims[id]||s.cash<claimCost(s,id))return s;return {...s,cash:s.cash-claimCost(s,id),claims:{...s.claims,[id]:1},last:'Claim purchased.'}}
export function develop(s,id){const d=discoveries.find(x=>x.id===id),l=s.claims[id];if(s.pending||!l||l>=3||s.location!==d.region||s.cash<l*1000||!effort(s))return s;return {...spend(s),cash:s.cash-l*1000,claims:{...s.claims,[id]:l+1},last:'Claim developed to level '+(l+1)+'.'}}
export function specialSites(s){return discoveries.filter(d=>d.region===s.location&&s.reviewed.includes(d.id)&&(d.category==='permanent'||/rumor/i.test(d.name))&&remaining(s,d.id)>0)}
export function specialStats(s,id){const d=discoveries.find(x=>x.id===id);if(!d)return null;const l=s.claims?.[id]||0,range=[[10,25],[20,40],[35,65],[50,100]][l],rich={pine:1,dry:1.15,eagle:1.3}[d.region]||1;const v=stats(s,{max:range[1],chance:1,ms:10000+l*2000});const bonus=v.max/range[1];const left=remaining(s,id);return {min:Math.min(left,Math.floor(range[0]*rich*bonus)),max:Math.min(left,Math.floor(v.max*rich)),ms:v.ms}}
export function sample(s,id,now=Date.now(),random=Math.random){if(s.pending||s.encounter!=null||!effort(s)||!specialSites(s).some(d=>d.id===id))return s;const v=specialStats(s,id),n=v.min+Math.floor(random()*(v.max-v.min+1));return {...spend(s),pending:{kind:'special',site:id,start:now,end:now+v.ms,reward:n},last:'Prospecting at '+discoveries.find(d=>d.id===id).name+'…'}}

export const encounters=[["Injured prospector","A traveler needs food and help.","Help traveler","2 provisions",2,0,2,0,2],["Lost surveyor","A surveyor offers payment for directions.","Guide surveyor","2 hours",0,0,2,150,1],["Stranded merchant","A merchant offers cash for food.","Share supplies","2 provisions",2,0,0,250,1],["Broken cart","A wheel has come loose.","Help repair cart","10 energy",0,10,2,200,1],["Cold rain","A storm threatens your supplies.","Shelter and wait","2 hours",0,0,2,0,0],["Swollen creek","The crossing looks dangerous.","Wait for water to fall","3 hours",0,0,3,0,0],["Fallen tree","A tree blocks the trail.","Clear the trail","15 energy",0,15,2,0,1],["Loose pack","A traveler dropped a bundle.","Return bundle","1 hour",0,0,1,100,2],["Hungry miner","A miner offers gold for a meal.","Trade food","1 provision",1,0,0,0,1,5],["Abandoned pan","An old pan lies beside the trail.","Search nearby","10 energy",0,10,1,0,0,3],["Quartz outcrop","Quartz glints in the sun.","Sample outcrop","10 energy",0,10,1,0,0,4],["Old campsite","A deserted camp may contain salvage.","Inspect camp","1 hour",0,0,1,75,0],["Trail washout","Rain has damaged the trail.","Take a detour","2 hours",0,0,2,0,0],["Dust storm","Dust obscures the route.","Wait in shelter","2 hours",0,0,2,0,0],["Cold night","Temperatures are falling.","Make a warm camp","1 provision",1,0,3,0,0],["Lost mule","A pack animal wanders alone.","Lead it to travelers","10 energy",0,10,2,150,2],["Tired courier","A courier needs a meal.","Offer food","1 provision",1,0,0,100,1],["Broken shovel","A miner needs help fixing a tool.","Repair tool","10 energy",0,10,1,125,1],["Gravel deposit","A fresh gravel bank looks promising.","Sample gravel","10 energy",0,10,1,0,0,5],["Discarded crate","A crate lies beside the trail.","Inspect crate","1 hour",0,0,1,100,0],["Fellow prospector","A miner offers to exchange supplies.","Trade a meal","1 provision",1,0,0,0,1,4],["Trail marker","A faded sign needs repair.","Restore marker","10 energy",0,10,1,0,2],["Exhausted traveler","A traveler asks for assistance.","Share provisions","2 provisions",2,0,1,0,2],["Abandoned diggings","Old workings show signs of gold.","Inspect diggings","10 energy",0,10,2,0,0,6]];
function maybeEncounter(s,random){if(s.location==='town')return s;if(s.encounterCooldown>0)return {...s,encounterCooldown:s.encounterCooldown-1};return random()<.18?{...s,encounter:Math.min(23,Math.floor(random()*24)),encounterCooldown:3}:s}
export function resolveEncounter(s,accept){if(s.encounter==null)return s;const e=encounters[s.encounter];if(accept&&(s.food<e[4]||s.energy<e[5]))return s;return {...s,encounter:null,food:s.food-(accept?e[4]:0),energy:s.energy-(accept?e[5]:0),hours:s.hours+(accept?e[6]:0),cash:s.cash+(accept?e[7]:0),reputation:s.reputation+(accept?e[8]:0),gold:s.gold+(accept?(e[9]||0):0),last:accept?e[2]+' completed. '+(e[7]?'Earned '+(e[7]/100).toFixed(2)+' dollars. ':'')+(e[9]?'Recovered '+e[9]+' grains. ':'')+(e[8]?'Reputation improved.':''):'Continued the journey.'}}

export const properties=[{id:'cabin',name:'Frontier cabin',cost:25000,rate:0,rep:0,detail:'Permanent home; homestead milestone'},{id:'pack',name:'Pack mule',cost:15000,rate:0,rep:0,detail:'Reduces travel provision cost by one, minimum one'},{id:'store',name:'General store partnership',cost:50000,rate:250,rep:3,detail:'Trading income'},{id:'freight',name:'Freight partnership',cost:90000,rate:450,rep:6,detail:'Transport income'},{id:'land',name:'Homestead land',cost:75000,rate:0,rep:0,detail:'Requires frontier cabin; settlement milestone'}];
export function travelCost(s,h){return Math.max(1,Math.ceil(h/4)-(Object.hasOwn(s.properties||{},'pack')?1:0))}
export function propertyIncome(s,id){const p=properties.find(x=>x.id===id),t=s.properties?.[id];return p&&t!==undefined?Math.min(14,Math.floor((s.hours-t)/24))*p.rate:0}
export function propertyEligible(s,p){return s.location==='town'&&!s.pending&&s.encounter==null&&!Object.hasOwn(s.properties||{},p.id)&&s.cash>=p.cost&&s.reputation>=p.rep&&(p.id!=='land'||Object.hasOwn(s.properties||{},'cabin'))}
export function purchaseProperty(s,id){const p=properties.find(x=>x.id===id);if(!p||!propertyEligible(s,p))return s;return {...s,cash:s.cash-p.cost,properties:{...s.properties,[id]:s.hours},last:'Acquired '+p.name+'.'}}
export function collectProperty(s,id){const n=propertyIncome(s,id);if(s.location!=='town'||s.pending||s.encounter!=null||!n)return s;const t=s.properties[id],days=Math.floor((s.hours-t)/24);return {...s,cash:s.cash+n,properties:{...s.properties,[id]:t+days*24},last:'Collected '+(n/100).toFixed(2)+' dollars in partnership income.'}}

export function reserve(s,id){const d=discoveries.find(x=>x.id===id);if(!d)return 0;const hash=[...id].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,0);return d.major?3000+hash%2001:claimIds.includes(id)?1000+hash%1001+((s.claims?.[id]||1)-1)*250:d.category==='permanent'?300+hash%301:100+hash%151}
export function remaining(s,id){return Math.max(0,reserve(s,id)-(s.extracted?.[id]||0))}
export function depositCondition(s,id){const f=remaining(s,id)/reserve(s,id);return f===0?'Exhausted':f<.15?'Nearly exhausted':f<.4?'Diminishing':f<.75?'Productive':'Rich deposit'}

const frontier=[["cedar","Cedar Basin","pine",8],["silver","Silver Ridge","eagle",8],["red","Red Canyon","dry",8]];for(const [id,name,parent,h] of frontier){destinations.push({id,name,description:'Remote prospecting territory'});trails[id]={[parent]:h};trails[parent][id]=h;for(let i=0;i<48;i++){const major=i%12===11;discoveries.push({id:id+'-deposit-'+i,region:id,category:'permanent',name:(major?'Major lode':'Prospect '+['Creek','Ridge','Bench','Wash','Gully','Quartz'][i%6])+' '+(i+1),unique:true,gold:0,cash:0,major});}discoveries.push({id:id+'-trace',region:id,category:'resource',name:'Mineral traces',unique:false,gold:2,cash:0});}

export const expeditions=[
{id:'survey',name:'Frontier survey',cost:0,rep:0,reward:18000,steps:[['pine','Survey the timber trail'],['cedar','Record the basin boundary']]},
{id:'recovery',name:'Lost freight',cost:0,rep:2,reward:25000,steps:[['dry','Inspect the abandoned freight stop'],['red','Recover the missing freight records']]},
{id:'lead',name:'Prospector’s lead',cost:5000,rep:0,reward:0,deposit:'lead-lode',steps:[['eagle','Examine the old survey marker'],['silver','Trace the quartz seam']]},
{id:'major',name:'The forgotten lode',cost:15000,rep:4,reward:10000,deposit:'forgotten-lode',steps:[['pine','Locate the old timber map'],['dry','Check the assay records'],['red','Locate the forgotten lode']]},
{id:'community',name:'Fortune Creek trail fund',cost:50000,rep:3,reward:0,steps:[['pine','Inspect the damaged trail'],['cedar','Mark the repaired route'],['town','Report to the town committee']]}
];
for(const e of expeditions.filter(e=>e.deposit))discoveries.push({id:e.deposit,region:e.steps.at(-1)[0],category:'permanent',name:e.name+' deposit',unique:true,gold:0,cash:0,major:true,contractOnly:true});
export function expeditionStart(s,id){const e=expeditions.find(x=>x.id===id);if(!e||s.location!=='town'||s.pending||s.encounter!=null||Object.hasOwn(s.expeditions||{},id)||s.cash<e.cost||s.reputation<e.rep)return s;return {...s,cash:s.cash-e.cost,expeditions:{...s.expeditions,[id]:0},last:'Accepted: '+e.name+'.'}}
export function expeditionStep(s,id){const e=expeditions.find(x=>x.id===id),n=s.expeditions?.[id];if(!e||n===undefined||n>=e.steps.length||s.location!==e.steps[n][0]||s.pending||s.encounter!=null||!effort(s))return s;return {...spend(s),expeditions:{...s.expeditions,[id]:n+1},last:e.steps[n][1]+'. '+(n+1===e.steps.length?'Return to the expedition office.':'Next: '+destinations.find(d=>d.id===e.steps[n+1][0]).name+'.')}}
export function expeditionFinish(s,id){const e=expeditions.find(x=>x.id===id);if(!e||s.location!=='town'||s.pending||s.encounter!=null||s.expeditions?.[id]!==e.steps.length)return s;const d=e.deposit;return {...s,cash:s.cash+e.reward,reputation:s.reputation+2,discovered:d&&!s.discovered.includes(d)?[...s.discovered,d]:s.discovered,reviewed:d&&!s.reviewed.includes(d)?[...s.reviewed,d]:s.reviewed,expeditions:{...s.expeditions,[id]:e.steps.length+1},last:'Completed '+e.name+'. '+(d?'Registered a major deposit.':'')+(e.reward?' Earned $'+e.reward/100+'.':'')}}
