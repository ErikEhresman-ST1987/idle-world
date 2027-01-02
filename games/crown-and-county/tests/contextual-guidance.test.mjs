import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh} from '../army-campaign.js';
import {foodForecast,territoryPanel} from '../army-panel.js';
import {diplomacyPanel} from '../diplomacy-panel.js';
import {advance} from '../economy.js';
import {GEOGRAPHY} from '../regional-campaign.js';
import {order,resolveMarches,homeSoldiers,localSoldiers} from '../regional-army.js';
const button=(label,type,attrs,disabled)=>'<button '+attrs+(disabled?' disabled':'')+'>'+label+'</button>';
test('food forecast is pure and uses seasonal geography and legal march provisioning',()=>{
 const s=fresh(42,'forecast');const id='briarford';s.production[id].equipment.swords=12;
 order(s,{type:'recruit',county:id,kind:'infantry',count:2},'player');
 const a=s.military.armies[0];order(s,{type:'march',army:a.id,target:'westwood'},'player');
 const c=s.region.counties[id];c.economy.resources.grain=0;c.economy.orders.pasture=0;
 const before=structuredClone(s);const copy=structuredClone(s);resolveMarches(copy);
 const expected=advance(c.economy,GEOGRAPHY[id],{...c.carry},{home:homeSoldiers(copy.military,id),local:localSoldiers(copy.military,id)});
 assert.deepEqual(foodForecast(s,id),expected);assert.equal(expected.army.need,0);assert.ok(expected.report.short>0);
 assert.equal(foodForecast(s,'westwood'),null);assert.deepEqual(s,before);
 a.destination=null;const stationed=foodForecast(s,id);assert.equal(stationed.army.need,12);assert.equal(stationed.army.short,12);
});
test('territorial and Court guidance reflects current rules',()=>{
 const s=fresh(42,'guidance');const before=structuredClone(s);
 const territory=territoryPanel(s,'westwood',button);assert.match(territory,/Your goodwill: 0\/8/);assert.match(territory,/Requested protection/);
 const court=diplomacyPanel(s,button,'builder');assert.match(court,/Both affect treaty acceptance/);assert.match(court,/Nonaggression prevents assaults/);assert.doesNotMatch(court,/Military enforcement and trade treaty benefits are not yet implemented/);
 assert.deepEqual(s,before);
});
