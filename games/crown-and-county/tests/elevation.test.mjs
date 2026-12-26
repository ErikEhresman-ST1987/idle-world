import test from 'node:test';
import assert from 'node:assert/strict';
import {freshSiege,legal,attackReason,odds} from '../tactical.js';
for(const kind of ['palisade','keep'])test(kind+' elevated archery in both directions',()=>{
 const s=freshSiege(kind+'-defend',123,'test');
 for(const u of s.units)u.resolve=0;
 const a=s.units.find(u=>u.side===0&&u.type==='archer'),b=s.units.find(u=>u.side===1&&u.type==='archer'),r=s.units.find(u=>u.type==='ram');
 a.resolve=b.resolve=3;r.resolve=4;a.pos=18;b.pos=34;r.pos=35;
 assert.equal(attackReason(s,a,b),null);assert.equal(attackReason(s,a,r),null);
 assert.ok(legal(s).some(o=>o.unit===a.id&&o.target===r.id));
 s.turn=1;assert.equal(attackReason(s,b,a),null);assert.equal(odds(s,b,a).threshold,5);
 s.turn=0;a.pos=19;assert.match(attackReason(s,a,r),/blocked/);
 s.structures[27]=0;assert.equal(attackReason(s,a,r),null);
});
