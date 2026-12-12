import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

test('initial HTML and active GUI contain no sample campaign or static example cards',async()=>{
 const html=await readFile(new URL('../dist/index.html',import.meta.url),'utf8'),gui=await readFile(new URL('../dist/gui.js',import.meta.url),'utf8'),workspace=await readFile(new URL('../dist/character-workspace.js',import.meta.url),'utf8');
 for(const source of [html,gui,workspace])assert.doesNotMatch(source,/Flodvägen|Skymningslanden|Genljudets portar|Portarna sjunger|Noro den långväga|Stengården|demo-noro|demo-place|avbord-ui-demo-campaign/i);
 assert.doesNotMatch(html,/id="card-(?:npc|place|scene|map|photo|note|battle)"|id="(?:map-view|scene-view|full-card)"/);
 assert.match(html,/<div class="board" id="board"><svg/);assert.match(html,/id="asset-grid"/);assert.match(gui,/if\(Array\.isArray\(saved\)\) campaigns=saved/,'existing user campaigns are read without a sample replacement');
});
