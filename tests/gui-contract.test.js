import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const read=name=>readFile(new URL('../dist/'+name,import.meta.url),'utf8');
test('canonical entry loads original GUI, campaign bridge and module bootstrap without embedded engines',async()=>{
 const html=await read('index.html');
 assert.match(html,/src="\.\/gui.js"/);assert.match(html,/src="\.\/campaign-bridge.js"/);assert.match(html,/type="module" src="\.\/app.js"/);
 for(const id of ['dice-grid','dice-stage','dice-formula','canvas','campaign-detail-page','open-generators'])assert.ok(html.includes('id="'+id+'"'));
 assert.doesNotMatch(html,/type="importmap"|data:text\/javascript|id="adventure-generator"/);
 assert.equal((await read('app.js')).trim(),"// Canonical GUI entry point. Do not restore the retired application renderer.\nimport './generator-ui.js';\nimport './character-workspace.js';");
 assert.ok(html.includes('id="characters-app"')); assert.ok(html.includes('data-page-nav="players"'));
 for(const file of ['character-model.js','character-rules.js','character-sheet.js','character-records.js','portal-store.js','character-transfer.js'])assert.ok((await read(file)).length>0,file);
});
test('generator adapter uses the shared modules and verified dependency revisions',async()=>{
 const manifest=JSON.parse(await read('gui-manifest.json'));
 for(const [file,hash]of Object.entries(manifest.sha256))assert.equal(createHash('sha256').update(await read(file)).digest('hex'),hash,file+' changed: update manifest after review');
 const npc=JSON.parse(await read('npc-generator/package.json'));assert.equal(npc.version,manifest.npcVersion);
 const adapter=await read('generator-engine.js');for(const file of ['scenario-generator.js','npc-generator/index.js','place-engine.js','names.js'])assert.ok(adapter.includes('./'+file));
});
