import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext,Script} from 'node:vm';
import {generateNPC,generateRoleNPC,professionNames,professionCatalog} from '../src/npc-generator.js';
import {generateNPCFromSeed,generateNPCVariants} from '../src/seeded-npc.js';
import * as legacy from './legacy-npc.fixture.js';
import {seededRandom} from '../src/random.js';

const pick=seed=>{const random=seededRandom(seed);return items=>items[Math.floor(random()*items.length)];};
const withoutId=({id,...npc})=>npc;

test('default NPC and adventure-role output preserve the verified legacy contract',()=>{
  assert.deepEqual(professionNames,legacy.professionNames);
  for(let i=0;i<20;i++){
    for(const profession of [undefined,'unknown',...professionNames]){
      const options={profession,excludeNames:['Ala','Belo Askmark']};
      assert.deepEqual(withoutId(generateNPC({...options,pick:pick(`npc-${i}`)})),withoutId(legacy.generateNPC({...options,pick:pick(`npc-${i}`)})));
    }
    for(const tags of [['transport'],['kunskap'],['nonexistent']])for(const actor of [undefined,{functional:true,form:'person'},{label:'Företrädare',goal:'hjälpa grannen.',knowledge:'vägen är öppen.',limit:'Ont om tid'}]){
      const options={actor};
      assert.deepEqual(withoutId(generateRoleNPC({tags},[],{...options,pick:pick(`role-${i}`)})),withoutId(legacy.generateRoleNPC({tags},[],{...options,pick:pick(`role-${i}`)})));
    }
  }
});

test('catalog can be extended and strict profession selection rejects unknown entries',()=>{
  assert.equal(professionCatalog.length,professionNames.length);
  assert.throws(()=>generateNPC({profession:'smed',strictProfession:true}),/Yrket finns inte/);
  assert.throws(()=>generateNPC({catalog:[]}),/Yrkeslistan är tom/);
  const extended=[...professionCatalog,{name:'smed',tags:['hantverk','metall'],goal:'laga byns enda bro.'}];
  const npc=generateNPC({catalog:extended,profession:'smed',strictProfession:true,id:'custom-1',pick:pick('custom')});
  assert.equal(npc.id,'custom-1');assert.equal(npc.profession,'smed');assert.deepEqual(npc.tags,['hantverk','metall']);
  const punctuated=generateNPC({catalog:[{name:'smed',tags:['hantverk'],goal:'laga en trasig plog.'}],profession:'smed',strictProfession:true,id:'custom-2',pick:pick('custom')});
  assert.equal(punctuated.goal,'Vill laga en trasig plog.');
  assert.ok(professionNames.includes(generateNPC({profession:'smed',pick:pick('fallback')}).profession));
});

test('seeded NPC identities and full data reproduce; variants receive independent seeds',()=>{
  const a=generateNPCFromSeed('torget/7'),b=generateNPCFromSeed('torget/7');
  assert.deepEqual(a,b);assert.notEqual(a.id,generateNPCFromSeed('torget/8').id);
  const variants=generateNPCVariants('torget',3),repeat=generateNPCVariants('torget',3);
  assert.deepEqual(variants,repeat);assert.equal(new Set(variants.map(x=>x.id)).size,3);
  assert.equal(new Set(variants.map(x=>x.name)).size,3);
  assert.throws(()=>generateNPCVariants('x',0),/mellan 1 och 20/);
});

test('standalone HTML bundle exposes the same deterministic API as source',()=>{
  const html=readFileSync(new URL('../dist/npc-generator.html',import.meta.url),'utf8');
  assert.doesNotMatch(html,/<script[^>]+src=|https?:\/\//i);
  const source=html.match(/<script id="engine">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(source,'embedded engine script exists');
  const module={exports:{}};runInNewContext(source,{module});
  const ui=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(ui,'embedded UI script exists');new Script(ui);
  assert.match(ui,/NPC-varianter skapade från seed/);
  assert.match(ui,/1 NPC skapad från seed/);
  assert.doesNotMatch(ui,/NPC\$\{results\.length===1\?'':':er'\}/);
  assert.equal(JSON.stringify(module.exports.generateNPCFromSeed('html-seed')),JSON.stringify(generateNPCFromSeed('html-seed')));
  assert.equal(JSON.stringify(module.exports.generateNPCVariants('html-seed',2)),JSON.stringify(generateNPCVariants('html-seed',2)));
});
