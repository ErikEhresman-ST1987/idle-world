export const districts={residential:"Residential",industrial:"Industrial",utilities:"Utilities"};
export const facilities={
 hab:{name:"Habitat",district:"residential",cost:600,housing:24,description:"+24 housing"},
 mine:{name:"Regolith mine",district:"industrial",cost:900,jobs:8,ore:8,power:4,water:2,description:"+8 jobs · produces ore"},
 refinery:{name:"Refinery",district:"industrial",cost:1400,jobs:12,oreUse:8,power:6,water:3,description:"Processes ore into higher-value exports"},
 solar:{name:"Solar array",district:"utilities",cost:500,supplyPower:12,description:"+12 power"},
 water:{name:"Water plant",district:"utilities",cost:650,supplyWater:10,description:"+10 water"},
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
