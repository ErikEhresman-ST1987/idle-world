import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,migrate,apply,validate,quoteIron} from '../production-campaign.js';
import {freshRegion} from '../regional-campaign.js';
import {freshDiplomaticCampaign,applyDiplomaticCampaign} from '../diplomatic-campaign.js';
import {freshProduction,produce,RECIPES} from '../regional-production.js';
import {parseBackup,exportData} from '../production-storage.js';
import {COUNTIES} from '../regional-ownership.js';
let counter=0;
const command=(s,a)=>apply(s,{county:'briarford',id:'test-'+(++counter),revision:s.region.revision,...a});
const prepare=(s,recipe)=>{for(const [job,value] of [['build',0],['quarry',0],['woods',0],['pasture',3]])s=command(s,{type:'labor',job,value});return command(s,{type:'production',mine:recipe==='bows'?0:1,forge:2,recipe});};
test('schema 2 and 3 migration preserves every region and council value',()=>{
 const r=freshRegion(42,'legacy2');assert.deepEqual(migrate(r).region,r);
 let s=freshDiplomaticCampaign(42,'legacy3');s=applyDiplomaticCampaign(s,{type:'end',revision:0,id:'a'});
 const n=migrate(s);assert.deepEqual(n.region,s.region);assert.deepEqual(n.council,s.council);assert.deepEqual(n.production,freshProduction());
 assert.equal(migrate(n),n);assert.deepEqual(parseBackup(JSON.stringify({gameId:'crown-and-county',formatVersion:3,data:s})),n);
 assert.throws(()=>parseBackup(JSON.stringify({gameId:'crown-and-county',formatVersion:2,data:s})));
});
test('labor, deposits, recipe and ownership guards; stale and conflicting requests',()=>{
 let s=fresh(42,'guards');assert.throws(()=>command(s,{type:'production',mine:1,forge:1,recipe:'swords'}));
 s=command(s,{type:'labor',job:'build',value:0});const a={type:'production',county:'briarford',mine:1,forge:1,recipe:'swords',revision:s.region.revision,id:'a'};
 const n=apply(s,a);assert.equal(apply(n,a),n);assert.throws(()=>apply(n,{...a,recipe:'pikes'}));assert.throws(()=>apply(n,{...a,id:'stale'}));
 assert.throws(()=>command(n,{type:'labor',job:'build',value:1}));assert.throws(()=>command(n,{type:'production',county:'westwood',mine:1,forge:0,recipe:'swords'}));
 assert.throws(()=>command(n,{type:'production',mine:0,forge:0,recipe:'invalid'}));
});
test('four equipment recipes consume exactly the stated materials and labor',()=>{
 for(const [recipe,r] of Object.entries(RECIPES)){const s=fresh();const p=s.production.briarford,e=s.region.counties.briarford.economy;
 Object.assign(e.orders,{build:0,quarry:0,woods:0,pasture:2,farm:4});Object.assign(p,{mine:2,forge:2,iron:30,recipe});
 const z=produce(s.production,'briarford',e),made=Math.floor(12/r.work);
 assert.equal(z.mined,6);assert.equal(z.made,made);assert.equal(z.production.briarford.iron,36-made*r.iron);assert.equal(z.economy.resources.wood,85-made*r.wood);assert.equal(z.production.briarford.equipment[recipe],made);assert.equal(p.iron,30);}
});
test('iron manual trade conserves resources and protects other county reserves',()=>{
 let s=fresh();s.production.westwood.iron=18;let q=quoteIron(s,'briarford','westwood');assert.equal(q.reason,'');
 const n=command(s,{type:'iron-trade',buyer:'briarford',seller:'westwood',cost:12});assert.equal(n.production.westwood.iron,12);assert.equal(n.production.briarford.iron,6);assert.equal(n.region.counties.briarford.economy.resources.gold,108);assert.equal(n.region.counties.westwood.economy.resources.gold,132);
 assert.match(quoteIron(n,'briarford','westwood').reason,/reserve/);assert.throws(()=>command(n,{type:'iron-trade',buyer:'briarford',seller:'westwood',cost:12}));assert.throws(()=>quoteIron(n,'briarford','highmere'));
 n.region.counties.westwood.economy.resources.gold=65;assert.match(quoteIron(n,'westwood','briarford').reason,/reserve/);
});
test('rival trade transfers actual stock and reports it, without involving player',()=>{
 let s=fresh();s.production.highmere.iron=35;s.region.counties.highmere.economy.resources.grain=1000;s.region.counties.westwood.economy.resources.grain=1000;s.region.counties.westwood.economy.resources.gold=400;
 const n=command(s,{type:'end'});assert.ok(n.production.westwood.iron>=6);assert.ok(n.production.highmere.iron<35);assert.equal(n.production.briarford.iron,0);assert.match(n.region.counties.westwood.economy.lastReport.lines.join(' '),/Bought 6 iron/);
});
test('matched 80 campaigns, all recipes, 24 turns, exact duplicate and backup replay',()=>{
 const sums={};for(const recipe of Object.keys(RECIPES)){let made=0,short=0;
 for(let seed=1;seed<=20;seed++){let s=prepare(fresh(seed,'sim-'+seed),recipe);
 for(let turn=0;turn<24;turn++){const a={type:'end',id:'turn-'+turn,revision:s.region.revision};const n=apply(s,a);assert.equal(apply(n,a),n);assert.deepEqual(parseBackup(exportData(n)),n);validate(n);assert.ok(COUNTIES.every(id=>n.region.counties[id].economy.turn===n.region.turn));short+=n.region.counties.briarford.economy.lastReport.short;s=n;}
 made+=s.production.briarford.equipment[recipe];}sums[recipe]={meanSets:made/20,meanShortage:short/20};assert.ok(made>0);}
 console.log('80 campaigns / 1920 turns:',JSON.stringify(sums));
});
test('120 turns with rival production preserves valid regional and council state',()=>{let s=fresh(99,'long');for(let i=0;i<120;i++)s=command(s,{type:'end'});assert.equal(s.region.turn,120);assert.deepEqual(parseBackup(exportData(s)),s);});
