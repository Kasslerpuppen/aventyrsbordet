import test, {after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {generateWildLab} from '../dist/wild-lab-engine.js';
import {loadHTML,normalize,inspect,structureOf,hash} from '../scripts/test-adapter.mjs';

const directory=mkdtempSync(join(tmpdir(),'wild-adapter-build-'));
const candidateHTML=join(directory,'candidate.html');
execFileSync(process.execPath,[fileURLToPath(new URL('../scripts/build-axis-lab.mjs',import.meta.url)),candidateHTML,'wild-lab']);
const {api,source}=loadHTML(candidateHTML);
after(()=>rmSync(directory,{recursive:true,force:true}));
const options={seed:'skugga-1',skeleton:'missing_person',environment:'canal',cause:'collapse',resistance:'profiteer',identifier:'wine_scarf',trail:'footprints',object:'copper_lantern'};
const make=changes=>api.generateWildLab({...options,...changes});
const canonical=x=>JSON.stringify(normalize(x));

test('the adapter executes a freshly built candidate, matching source modules for both skeletons',()=>{
  assert.equal(source.sha256,hash(readFileSync(candidateHTML)));
  for(const config of [options,{skeleton:'dependency',seed:'baseline-01',environment:'road',resistance:'storm'}])assert.equal(canonical(api.generateWildLab(config)),canonical(generateWildLab(config)));
});

test('complete normalized outputs repeat with identical input, while another seed varies the NPCs',()=>{
  assert.equal(canonical(make()),canonical(make()));
  assert.notEqual(canonical(make().npcs),canonical(make({seed:'baseline-02'}).npcs));
  assert.deepEqual(normalize({id:'person-id',atMinutes:30,timestamp:'volatile'}),{atMinutes:30,id:'person-id'});
});

test('the reported coat regression updates start and clues while retaining the generated people',()=>{
  const scarf=make(),coat=make({identifier:'green_coat'});
  const review=inspect(api,coat);assert.deepEqual(review.errors,[]);
  assert.match(review.start,/grön rock/);assert.doesNotMatch(review.start,/vinröd halsduk/);
  assert.equal(canonical(scarf.names),canonical(coat.names));assert.equal(coat.npcs.length,4);
  assert.ok(coat.npcs.every(n=>n.voice&&n.manner&&n.pressure));
});

test('independent checks detect broken cast references, absent NPC fields and unresolved displayed text',()=>{
  const lab=make();lab.adventure.cast[0].npcId='missing';lab.npcs[0].voice='';lab.adventure.hook+=' [site.unknown]';
  const {errors}=inspect(api,lab);
  for(const code of ['NPC_REFERENCE','NPC_FIELD','UNRESOLVED_TEXT'])assert.ok(errors.includes(code));
});

test('structural signatures ignore identities and skins but distinguish causes and opposition effects',()=>{
  const signature=lab=>canonical(structureOf(lab));
  assert.equal(signature(make()),signature(make({identifier:'green_coat',object:'silver_lantern',seed:'another-person'})));
  assert.notEqual(signature(make()),signature(make({cause:'lost'})));
  assert.notEqual(signature(make()),signature(make({resistance:'storm'})));
});

test('an unsupported bundle fails explicitly instead of falling back to another engine',()=>{
  const directory=mkdtempSync(join(tmpdir(),'wild-adapter-'));
  try{
    const path=join(directory,'wrong.html');writeFileSync(path,'<script>globalThis.notTheEngine=true;</script>');
    assert.throws(()=>loadHTML(path),/Okänt HTML-paketformat/);
  }finally{rmSync(directory,{recursive:true});}
});
