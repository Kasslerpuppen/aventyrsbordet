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
test('fresh start opens campaign creation and player desk stays attached to the saved character',async()=>{
 const gui=await read('gui.js'),workspace=await read('character-workspace.js');
 assert.match(gui,/else if\(playerPortalMode\)showPage\('players'\);\s*else\{showPage\('campaigns'\);showOverlay\('new-campaign-view'\);\}/);
 assert.match(gui,/playerPortalMode&&!window\.abCharacterDeskCharacter\).*showPage\('players'\)/);
 assert.match(gui,/campaignResume=campaignDraft\?\{id:campaignDraft.id,desk:/);
 assert.match(gui,/name!=='desk'&&!playerPortalMode&&campaignDraft\?\.characterOnly/);
 assert.match(gui,/campaignDraft\.characterOnly\)return \[\.\.\.\(window\.abPlayerDeskCards\?\.\(\)\?\?\[\]\),\.\.\.characterDeskNotes\]/);
 assert.ok(gui.includes("avbord-character-desk-notes-v1"));
 assert.match(workspace,/view=playerMode\?'player':'sl'/);
 assert.match(workspace,/Spelarens skrivbord/);
 assert.match(workspace,/view='player';render\(\);return/,'selecting a saved character opens the player desk');
 assert.match(workspace,/saveTimer=setTimeout/,'edited fields are saved automatically');
 assert.match(workspace,/async function saveCharacter\(values,\{automatic=false,navigate=!automatic/,'automatic saves persist without navigating away from the editor');
 assert.match(workspace,/button\.textContent='Öppna skrivbord'/,'the save action becomes a desk navigation action');
 assert.match(gui,/desk-rest-actions/,'short and long rests are attached to the player character card');
 assert.match(gui,/if\(e\.isPrimary&&touchPoints\.size\)resetTouchGesture\(\)/,'a new primary touch clears any pointer left by an interrupted gesture');
 assert.match(gui,/window\.addEventListener\('pointerup',endTouch,true\).*window\.addEventListener\('pointercancel',endTouch,true\)/,'touch tracking is cleared even when a gesture ends outside the canvas');
 assert.match(gui,/window\.addEventListener\('blur',resetTouchGesture\)/,'switching away from the tab clears stale gesture state');
});
test('generator adapter uses the shared modules and verified dependency revisions',async()=>{
 const manifest=JSON.parse(await read('gui-manifest.json'));
 for(const [file,hash]of Object.entries(manifest.sha256))assert.equal(createHash('sha256').update(await read(file)).digest('hex'),hash,file+' changed: update manifest after review');
 const npc=JSON.parse(await read('npc-generator/package.json'));assert.equal(npc.version,manifest.npcVersion);
 const adapter=await read('generator-engine.js');for(const file of ['scenario-generator.js','npc-generator/index.js','place-engine.js','names.js'])assert.ok(adapter.includes('./'+file));
});
