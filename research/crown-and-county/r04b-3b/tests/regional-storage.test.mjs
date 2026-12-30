import test from 'node:test';
import assert from 'node:assert/strict';
import {freshRegion,applyRegion} from '../regional-campaign.js';
import {exportData,parseBackup} from '../regional-storage.js';
import {fresh} from '../campaign.js';
import {GAME} from '../definitions.js';
test('regional backup round trip after 120 turns',()=>{let s=freshRegion(42,'test');for(let i=0;i<120;i++)s=applyRegion(s,{type:'end',id:'a'+i,revision:s.revision});assert.deepEqual(parseBackup(exportData(s)),s);});
test('reject wrong version, invalid state and oversized backup',()=>{for(const raw of ['{}',JSON.stringify({gameId:GAME,formatVersion:1,data:fresh()}),JSON.stringify({gameId:GAME,formatVersion:2,data:{...freshRegion(),turn:99}}),'x'.repeat(2000001)])assert.throws(()=>parseBackup(raw));});
