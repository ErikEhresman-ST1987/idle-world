export const districts={residential:"Residential",industrial:"Industrial",utilities:"Utilities"};
export const facilities={
 hab:{name:"Habitat",district:"residential",cost:600,housing:24,description:"+24 housing"},
 mine:{name:"Regolith mine",district:"industrial",cost:900,jobs:8,ore:8,power:4,water:2,description:"+8 jobs · produces ore"},
 refinery:{name:"Refinery",district:"industrial",cost:1400,jobs:12,oreUse:8,power:6,water:3,description:"Processes ore into higher-value exports"},
 solar:{name:"Solar array",district:"utilities",cost:500,supplyPower:12,description:"+12 power"},
 water:{name:"Water plant",district:"utilities",cost:650,supplyWater:10,description:"+10 water"},
 fabrication:{name:"Fabrication works",district:"industrial",cost:2100,jobs:10,refinedUse:6,power:7,water:4,description:"Turns refined materials into valuable components; opens manufacturing contracts"},
 recycler:{name:"Closed-loop recycler",district:"utilities",cost:1300,supplyWater:24,unlock:"recycle",description:"+24 water · recovered survey technology"},
 relay:{name:"Helio relay",district:"utilities",cost:950,supplyPower:28,unlock:"helio",description:"+28 power · recovered solar technology"}
};
export const KEY="idle-world:space-enterprise:colonial-tycoon:save", RECOVERY_KEY=KEY+":pre-t02";
export const SCALE=1000000n, HOUR=3600000, MINUTE=60000, OFFLINE_CAP=12*HOUR;
export const places={
 lunar:{name:"Lunar Colony",contact:"Mara Venn",role:"Enterprise coordinator",x:70,y:184,description:"Your colony headquarters. Develop facilities and invest the proceeds of your journey."},
 orbit:{name:"Meridian Station",contact:"Ivo Chen",role:"Station dispatcher",x:178,y:55,description:"A busy orbital port supplying research teams and frontier settlements."},
 mine:{name:"Basalt Outpost",contact:"Tessa Rook",role:"Survey supervisor",x:290,y:157,description:"A remote mining camp exchanging industrial supplies and survey data."},
 signal:{name:"Unknown Signal",contact:"",role:"",x:250,y:247,description:"An abandoned experimental solar installation emitting a weak automated beacon."}
};
export const routes=[
 {from:"lunar",to:"orbit",hours:2},
 {from:"lunar",to:"mine",hours:3},
 {from:"orbit",to:"mine",hours:2},
 {from:"mine",to:"signal",hours:2}
];
export function route(from,to){return routes.find(r=>(r.from===from&&r.to===to)||(r.to===from&&r.from===to));}
export const jobs={
 lunarOrbit:{from:"lunar",to:"orbit",name:"Station supply run",kind:"Cargo delivery",cargo:"Water filters",units:4,reward:230},
 lunarMine:{from:"lunar",to:"mine",name:"Outpost equipment",kind:"Cargo delivery",cargo:"Drill components",units:3,reward:340},
 orbitLunar:{from:"orbit",to:"lunar",name:"Colony dispatch",kind:"Courier",cargo:"Engineering records",units:1,reward:220},
 orbitMine:{from:"orbit",to:"mine",name:"Survey instruments",kind:"Cargo delivery",cargo:"Survey kits",units:2,reward:270},
 mineLunar:{from:"mine",to:"lunar",name:"Sample return",kind:"Survey courier",cargo:"Sealed mineral cores",units:3,reward:330},
 mineOrbit:{from:"mine",to:"orbit",name:"Research samples",kind:"Survey courier",cargo:"Geological samples",units:2,reward:260},
 lunarOrbit2:{from:"lunar",to:"orbit",name:"Calibration records",kind:"Courier",cargo:"Relay diagnostics",units:1,reward:285},
 lunarMine2:{from:"lunar",to:"mine",name:"Habitat resupply",kind:"Cargo delivery",cargo:"Habitat seal kits",units:4,reward:310},
 orbitLunar2:{from:"orbit",to:"lunar",name:"Expedited dispatch",kind:"Courier",cargo:"Station certificates",units:1,reward:280},
 orbitMine2:{from:"orbit",to:"mine",name:"Field maintenance kit",kind:"Cargo delivery",cargo:"Maintenance packs",units:4,reward:300},
 mineLunar2:{from:"mine",to:"lunar",name:"Geology archive",kind:"Survey courier",cargo:"Mapped deposits",units:1,reward:380},
 mineOrbit2:{from:"mine",to:"orbit",name:"Instrument return",kind:"Cargo delivery",cargo:"Calibration units",units:3,reward:295}
};
export const encounters=[
 {title:"A drifting sensor buoy",text:"A station beacon has slipped from its designated orbit. The dispatcher requests a quick position report.",choices:[{label:"Collect precise readings",detail:"+45 cr · +1 game hour",hours:1,bonus:45,result:"Your reading helps the station recover its beacon."},{label:"Relay coordinates immediately",detail:"+90 cr · no delay",hours:0,bonus:90,result:"The dispatcher thanks you for the location."}]},
 {title:"A courier's request",text:"A passing merchant asks whether you can relay its navigation log to the next port.",choices:[{label:"Verify and relay the log",detail:"+55 cr · +1 game hour",hours:1,bonus:55,result:"The verified navigation log earns a service payment."},{label:"Send the log as received",detail:"+85 cr · no delay",hours:0,bonus:85,result:"The merchant pays for the quick relay."}]},
 {title:"The quiet corridor",text:"A dust cloud has briefly cleared, revealing unusually clean scanning conditions along your route.",choices:[{label:"Survey the corridor",detail:"+55 cr · +1 game hour",hours:1,bonus:55,result:"You have a valuable set of navigational readings."},{label:"Report the clear route",detail:"+90 cr · no delay",hours:0,bonus:90,result:"The navigation office pays for the timely route report."}]},
 {title:"Unexpected cargo reading",text:"Your diagnostic panel reports a loose cargo restraint. The shipment remains safe, but a detailed inspection would help the supplier.",choices:[{label:"Inspect and submit report",detail:"+45 cr · +1 game hour",hours:1,bonus:45,result:"The supplier compensates you for the inspection."},{label:"Secure and submit quick report",detail:"+90 cr · no delay · cargo safe",hours:0,bonus:90,result:"You secure the load and continue."}]},
 {title:"A rare view",text:"Your ship passes an illuminated ridge on the lunar terminator. The survey office is collecting images of the terrain.",choices:[{label:"Record the ridge",detail:"+50 cr · +1 game hour",hours:1,bonus:50,result:"The survey office purchases your imagery."},{label:"Send a quick snapshot",detail:"+85 cr · no delay",hours:0,bonus:85,result:"The survey office pays for a quick snapshot."}]},
 {title:"Relay maintenance",text:"A communications relay requests a calibration pulse. The station offers payment for assistance.",choices:[{label:"Calibrate the relay",detail:"+45 cr · +1 game hour",hours:1,bonus:45,result:"The relay returns to normal operation."},{label:"Forward the priority request",detail:"+90 cr · no delay",hours:0,bonus:90,result:"A maintenance crew receives the request and pays the relay fee."}]},
 {title:"An interrupted beacon",text:"A faint automated message repeats from an old solar research site. There is no indication of danger.",choices:[{label:"Decode the transmission",detail:"1 additional game hour · +30 cr survey grant",hours:1,bonus:30,result:"The decoded beacon provides the installation's access coordinates."},{label:"Follow the existing coordinates",detail:"+70 cr survey grant · no delay",hours:0,bonus:70,result:"You locate the abandoned research installation."}]}
];
export const SIGNAL_ENCOUNTER=6;

export const T02_RECOVERY_KEY=KEY+":pre-t03";
export const upgrades={
 hold:{name:"Expanded cargo hold",cost:1350,description:"8 cargo units · opens bulk shipments and freight contracts"},
 survey:{name:"Survey instruments",cost:1150,description:"Opens specialist survey work and a new technology discovery"},
 range:{name:"Interplanetary drive",cost:2700,description:"Opens routes from Meridian Station to Mars and Europa"}
};
export const shipCapacity=s=>s.upgrades.includes("hold")?8:4;
Object.assign(jobs,{
 lunarHeavy:{from:"lunar",to:"mine",name:"Heavy construction equipment",kind:"Trusted freight",cargo:"Construction pallets",units:8,reward:720,contact:2,upgrade:"hold"},
 orbitHeavy:{from:"orbit",to:"lunar",name:"Habitat modules",kind:"Trusted freight",cargo:"Habitat modules",units:8,reward:690,contact:2,upgrade:"hold"},
 mineHeavy:{from:"mine",to:"orbit",name:"Industrial freight",kind:"Trusted freight",cargo:"Refined alloys",units:8,reward:740,contact:2,upgrade:"hold"},
 orbitSurvey:{from:"orbit",to:"mine",name:"Closed-loop water research",kind:"Research commission",cargo:"Survey instruments",units:2,reward:790,contact:2,upgrade:"survey",discovery:"recycle"},
 mineSurvey:{from:"mine",to:"lunar",name:"Subsurface resource survey",kind:"Specialist survey",cargo:"Core analysis",units:2,reward:630,contact:2,upgrade:"survey"},
 lunarFabrication:{from:"lunar",to:"orbit",name:"Fabrication certification",kind:"Industrial commission",cargo:"Client-supplied test components",units:4,reward:680,contact:1,facility:"fabrication"}
});
// Each port supplies a different good. Two lot sizes; the trader buys a reserved lot
// and locks its sale quote until delivered. No speculative inventory or hidden fees.
export const goods={lunar:"Water filters",orbit:"Precision electronics",mine:"Raw mineral samples"};
export const marketPrices={lunar:{lunar:55,orbit:118,mine:145},orbit:{lunar:160,orbit:78,mine:175},mine:{lunar:132,orbit:158,mine:62}};
for(const from of Object.keys(goods))for(const to of Object.keys(goods))if(from!==to)for(const units of [2,8]){
 const key="trade_"+from+"_"+to+"_"+units;
 jobs[key]={from,to,name:goods[from]+" · "+units+" units",kind:"Market shipment",cargo:goods[from],units,trade:true,reward:0};
}
export function quote(s,j){
 if(!j.trade)return {cost:0,reward:j.reward};
 const variation=[0,12,-10][(s.completed+Object.keys(goods).indexOf(j.from)+2*Object.keys(goods).indexOf(j.to))%3];
 return {cost:marketPrices[j.from][j.from]*j.units,reward:(marketPrices[j.from][j.to]+variation)*j.units,demand:variation>0?"High demand":variation<0?"Low demand":"Normal demand"};
}
export function eligible(s,j){
 return (!j.frontier||s.upgrades.includes("range"))&&j.units<=shipCapacity(s)&&(!j.contact||s.contacts[j.from]>=j.contact)&&(!j.upgrade||s.upgrades.includes(j.upgrade))&&(!j.facility||s.slots.some(x=>x.type===j.facility))&&(!j.discovery||!s.discoveries.includes(j.discovery));
}
encounters.push(
 {title:"A port demand bulletin",text:"The destination reports a shortage of essential components. A brief inventory report will help coordinate incoming shipments.",choices:[{label:"Prepare full manifest",detail:"+60 cr · +1 game hour",hours:1,bonus:60,result:"Your report helps the port plan its stock."},{label:"Send priority manifest",detail:"+95 cr · no delay",hours:0,bonus:95,result:"Your shipment receives priority handling."}]},
 {title:"A survey marker",text:"A survey team has dropped a marker near an interesting geological formation. They request assistance confirming its position.",choices:[{label:"Map the formation",detail:"+50 cr · +1 game hour",hours:1,bonus:50,result:"The team adds your measurements to the survey."},{label:"Send position fix",detail:"+100 cr · no delay",hours:0,bonus:100,result:"The survey team confirms its marker."}]},
 {title:"A commercial rendezvous",text:"A tug crew is arranging its next cargo exchange. They offer a fee for useful routing information.",choices:[{label:"Plot efficient routes",detail:"+55 cr · +1 game hour",hours:1,bonus:55,result:"The tug crew receives a route plan."},{label:"Forward current routes",detail:"+95 cr · no delay",hours:0,bonus:95,result:"The tug crew pays for the rapid update."}]}
);
export function jobEncounter(m){const j=jobs[m.key];return j.frontier?10+(m.id-1)%3:j.trade||j.contact?7+(m.id-1)%3:(m.id-1)%6;}

export const T03_RECOVERY_KEY=KEY+":pre-t04";
export const contactPorts=["lunar","orbit","mine","mars","europa"];
Object.assign(places,{
 mars:{name:"Ares Haven · Mars",contact:"Leena Ortiz",role:"Frontier development director",x:84,y:310,description:"A red-dust settlement with mineral extraction, greenhouse agriculture and room for your own outpost."},
 europa:{name:"Pelagic Station · Europa",contact:"Ren Sato",role:"Ice research coordinator",x:250,y:386,description:"A research port on a blue-white ice world. Water technology and cryogenic supplies support the frontier."}
});
routes.push({from:"orbit",to:"mars",hours:5,range:true},{from:"mars",to:"europa",hours:6,range:true});
Object.assign(jobs,{
 orbitAres:{from:"orbit",to:"mars",name:"Ares site charter",kind:"Exploration commission",cargo:"Settlement survey dossier",units:2,reward:870,frontier:true,discovery:"ares"},
 orbitMars:{from:"orbit",to:"mars",name:"Mars frontier supplies",kind:"Interplanetary freight",cargo:"Habitat fittings",units:4,reward:720,frontier:true},
 marsOrbit:{from:"mars",to:"orbit",name:"Red planet samples",kind:"Survey courier",cargo:"Iron-rich cores",units:3,reward:730,frontier:true},
 marsEuropa:{from:"mars",to:"europa",name:"Ice station provisions",kind:"Frontier cargo",cargo:"Greenhouse produce",units:4,reward:950,frontier:true},
 marsEuropaHeavy:{from:"mars",to:"europa",name:"Polar infrastructure",kind:"Trusted freight",cargo:"Drill modules",units:8,reward:1450,frontier:true,contact:2,upgrade:"hold"},
 europaMars:{from:"europa",to:"mars",name:"Cryogenic supplies",kind:"Frontier freight",cargo:"Insulated coolant modules",units:4,reward:940,frontier:true},
 europaResearch:{from:"europa",to:"mars",name:"Subsurface ice study",kind:"Research commission",cargo:"Recovered ice analysis",units:2,reward:1100,frontier:true,contact:1,upgrade:"survey",discovery:"cryo"},
 europaHeavy:{from:"europa",to:"mars",name:"Polar processing equipment",kind:"Trusted freight",cargo:"Ice processing modules",units:8,reward:1480,frontier:true,contact:2,upgrade:"hold"}
});
Object.assign(goods,{mars:"Rare-earth concentrates",europa:"Cryogenic coolant"});
Object.assign(marketPrices.orbit,{mars:225});
Object.assign(marketPrices,{mars:{mars:94,orbit:232,europa:265},europa:{europa:98,mars:276}});
for(const [from,to] of [["orbit","mars"],["mars","orbit"],["mars","europa"],["europa","mars"]])for(const units of [2,8]){
 jobs["trade_"+from+"_"+to+"_"+units]={from,to,name:goods[from]+" · "+units+" units",kind:"Interplanetary shipment",cargo:goods[from],units,trade:true,frontier:true,reward:0};
}
encounters.push(
 {title:"The red horizon",text:"A dust front sweeps over the Martian landing corridor. Local navigators request updated terrain readings.",choices:[{label:"Chart the dust boundary",detail:"+70 cr · +1 game hour",hours:1,bonus:70,result:"The landing team receives a detailed chart."},{label:"Report the clear corridor",detail:"+100 cr · no delay",hours:0,bonus:100,result:"The navigator confirms a safe approach."}]},
 {title:"Ice light",text:"Sunlight catches a ridge on Europa. Researchers offer a fee for observations of the unusual surface pattern.",choices:[{label:"Record a spectral scan",detail:"+65 cr · +1 game hour",hours:1,bonus:65,result:"The research team adds the scan to its atlas."},{label:"Send a quick image",detail:"+100 cr · no delay",hours:0,bonus:100,result:"Your image earns a research payment."}]},
 {title:"Deep-space relay",text:"A long-range relay requests a communications check as your ship passes between planets.",choices:[{label:"Verify the signal chain",detail:"+65 cr · +1 game hour",hours:1,bonus:65,result:"The relay network receives your diagnostics."},{label:"Send a priority ping",detail:"+100 cr · no delay",hours:0,bonus:100,result:"The relay confirms a strong link."}]}
);
export const MARS_COST=2400;
export const marsModules={
 habitat:{name:"Habitat module",cost:750,description:"+8 workforce"},
 solar:{name:"Sun-tracking array",cost:650,description:"+14 power"},
 extractor:{name:"Mineral extraction",cost:1100,description:"+8 concentrate output capacity"},
 greenhouse:{name:"Pressurized greenhouse",cost:1200,description:"+5 produce output capacity"},
 cryo:{name:"Ice reclamation plant",cost:1450,description:"+18 water · requires Europa ice technology",unlock:"cryo"}
};
export const charterRoutes={
 ares:{name:"Meridian–Ares supply charter",cost:2200,net:42,location:"mars",contact:2,description:"Contracted carrier supplies independent cargo to Mars; +42 cr/h net."},
 pelagic:{name:"Ares–Pelagic research charter",cost:2800,net:65,location:"europa",contact:2,unlock:"cryo",description:"Contracted carrier transports research supplies; +65 cr/h net."}
};
