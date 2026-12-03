import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,readdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {normalizeBars,returns,saveSnapshot} from '../scripts/snapshot-core.mjs';
test('unfinished US session excluded, completed bars sorted and deduplicated',()=>{
 const rows=[{date:'2026-12-03',close:20},{date:'2026-12-02',close:10},{date:'2026-12-01',close:9},{date:'2026-12-02',close:11},{date:'2026-11-30',close:null}];
 assert.deepEqual(normalizeBars(rows,new Date('2026-12-03T18:00:00Z')).map(b=>b.close),[9,11]);
 assert.equal(normalizeBars(rows,new Date('2026-12-03T22:30:00Z')).at(-1).close,20);
});
test('returns require enough observations; no invented zero returns',()=>{
 assert.deepEqual(returns([{close:100}]),{'1D':null,'1W':null,'1M':null});
 assert.equal(returns([{close:100},{close:110}])['1W'],null);
 assert.ok(Math.abs(returns([{close:100},{close:110}])['1D']-10)<1e-10);
});
test('immutable runs and failed collection cannot overwrite valid history',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'silica-archive-'));
 const s={schemaVersion:1,kind:'silica-private-snapshot',collectedAt:'2026-12-03T22:37:00.000Z',quotes:{NVDA:{status:'ok',bars:[{close:10}]}},coverage:{available:1}};
 const name=await saveSnapshot(s,dir);const original=await readFile(join(dir,name),'utf8');
 await assert.rejects(saveSnapshot(s,dir),{code:'EEXIST'});
 await assert.rejects(saveSnapshot({...s,collectedAt:'2026-12-04T22:37:00.000Z',quotes:{}},dir),/No usable/);
 assert.equal(await readFile(join(dir,name),'utf8'),original);
 assert.equal(JSON.parse(await readFile(join(dir,'manifest.json'),'utf8')).snapshots.length,1);
 assert.equal((await readdir(dir)).length,2);
});
