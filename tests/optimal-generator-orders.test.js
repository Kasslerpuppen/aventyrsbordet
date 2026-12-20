import test from 'node:test';
import assert from 'node:assert/strict';
import {generateNPC} from '../dist/npc-generator/index.js';
import {PlaceEngine,placeTypes} from '../dist/place-engine.js';
import {generateFunctionalItem,validStoryItem} from '../dist/items.js';
import {picker} from '../dist/optimal02/world.js';
import {optimal04} from '../dist/optimal04/api.js';
import {generateOptimal04} from '../dist/optimal04/product-entry.js';

const story='nar-huvudstaden-fick-hjul';
const fixedSelection={story,cause:'a',layout:'court',person:'keeper',entrance:'event',middle:'incident',finale:'threshold',tone:'human',length:'long',item:'first',portrait:'first',motif:'care'};

test('NPC-kontraktet bevarar beställning och varierar fria egenskaper',()=>{
 const functional={station:'opening',mandates:[{resource:'opening.stock',verbs:['permit']}],knowledge:[],goals:['samordna ett säkert arbetslag'],loyalty:'kvarterens arbetslag',limits:'Kan inte beslagta kronans egendom.',relations:[{to:'authority',kind:'negotiates-with'}]};
 const order={id:'contract-npc',ancestry:'Människa',nameStyle:'human',catalog:[{id:'wheelwright',name:'hjulmakare',goal:'samordna ett säkert arbetslag',tags:['hantverk'],secrets:['Kan inte beslagta kronans egendom.']}],professionId:'wheelwright',strictProfession:true,functional,work:{placeId:'opening',workplace:'Videköping',workplaceType:'warehouse',workplaceSize:2,setting:'trade',roleLabel:'kvarterens hjulmakare',duties:['samordna bärare','avlasta vagnar']}};
 const make=seed=>generateNPC({...order,id:'contract-npc',seed});
 const first=make('npc-contract-same'),again=make('npc-contract-same');
 assert.deepEqual({profession:first.profession,ancestry:first.ancestry,functional:first.functional,placeId:first.placeId,workplace:first.workplace,workplaceType:first.workplaceType,duties:first.duties},{profession:'hjulmakare',ancestry:'Människa',functional,placeId:'opening',workplace:'Videköping',workplaceType:'warehouse',duties:['samordna bärare','avlasta vagnar']});
 assert.deepEqual({name:first.name,appearance:first.appearance,voice:first.voice,manner:first.manner}, {name:again.name,appearance:again.appearance,voice:again.voice,manner:again.manner});
 const variants=Array.from({length:16},(_,i)=>make('npc-contract-'+i));
 assert.ok(new Set(variants.map(x=>x.name)).size>1,'fria NPC-namn varierar inte');
 assert.ok(new Set(variants.map(x=>x.appearance)).size>1,'fri NPC-gestaltning varierar inte');
 assert.ok(variants.every(x=>x.profession==='hjulmakare'&&x.functional.station==='opening'),'beställda NPC-egenskaper ändrades');
});

test('platskontraktet bevarar faktisk platstyp och fysisk geografi',()=>{
 const make=seed=>{
  const engine=PlaceEngine.create(seed,{type:'warehouse',size:2,setting:'trade',nameKind:'Ort',nameStyle:'human',use:'Omlastning och förvaring.',functional:{id:'opening',domain:'building',variant:0,requirements:[{kind:'independent-entrances'}]},pick:picker(seed)});
  return {root:engine.root,operations:engine.operations(engine.root),staff:engine.staff(engine.root)};
 };
 assert.ok(placeTypes.includes('warehouse'));
 const first=make('place-contract-0');
 assert.equal(first.root.type,'warehouse');
 assert.equal(first.root.setting,'trade');
 assert.equal(first.root.geography.domain,'building');
 assert.equal(first.root.geography.variant,0);
 assert.ok(first.operations.services.includes('torr lagring'));
 assert.ok(first.staff.length>0);
 const variants=Array.from({length:16},(_,i)=>make('place-contract-'+i));
 assert.ok(new Set(variants.map(x=>x.root.name)).size>1,'fria platsnamn varierar inte');
 assert.ok(new Set(variants.flatMap(x=>x.staff.map(n=>n.name))).size>1,'fri platsbemanning varierar inte');
 assert.ok(variants.every(x=>x.root.type==='warehouse'&&x.root.geography.domain==='building'&&x.root.geography.variant===0),'beställd platsprofil ändrades');
});

test('föremålskontraktet bevarar exakt funktion och varierar kompatibla fria profiler',()=>{
 const exact=generateFunctionalItem({slot:'implement',owner:'expert',name:'Märkta provredskap',appearance:'Märkta kontrollpunkter.',history:'Avgränsat prov.',limits:'Löser inte uppgiften själv.',function:'method',functionalProfile:'method-tool',require:[{type:'enable-method',method:'test-method'}]},picker('item-exact'));
 assert.equal(exact.functionalProfile,'method-tool');
 assert.deepEqual(exact.effects,[{type:'enable-method',method:'test-method'}]);
 assert.equal(exact.owner,'expert');
 assert.ok(validStoryItem(exact));
 const free=Array.from({length:16},(_,i)=>generateFunctionalItem({slot:'record',owner:'expert',name:'Belägg',appearance:'Tavla.',history:'Jämförelse.',limits:'Kräver oberoende kontroll.',function:'record',require:[{type:'provide-evidence',fact:'fact-'+i}]},picker('item-free-'+i)));
 assert.ok(new Set(free.map(x=>x.functionalProfile)).size>1,'kompatibla fria föremålsprofiler varierar inte');
 assert.ok(free.every(x=>x.effects[0].type==='provide-evidence'&&x.effects[0].fact.startsWith('fact-')),'beställd föremålseffekt ändrades');
});

test('Huvudstadsintegrationen använder beställda roller, arbetsplatser och faktiska platstyper',()=>{
 const base=optimal04.selectPolished({...fixedSelection,seed:'order-integration'});
 const generated=optimal04.generate(base),world=generated.world;
 assert.deepEqual(world.places.map(x=>x.placeContext.type),['warehouse','site','farm']);
 assert.ok(world.places.some(x=>x.businesses.length>0));
 const expected={contact:'hjulmakare',expert:'väg- och vattenkunnig',authority:'skattförvaltare'};
 for(const [slot,profession] of Object.entries(expected)){
  const npc=world.people.find(x=>x.slot===slot),place=world.places.find(x=>x.slot===npc.placeId);
  assert.equal(npc.profession,profession,`${slot} fick fel yrke`);
  assert.notEqual(npc.generatedRole,npc.profession,`${slot} blandar berättelseroll och yrke`);
  assert.equal(npc.workplace,place.name,`${slot} använder inte den genererade platsen`);
  assert.equal(npc.workplaceType,place.placeContext.type,`${slot} har inkonsekvent arbetsplatstyp`);
  assert.equal(npc.workplaceSize,place.placeContext.size,`${slot} har inkonsekvent arbetsplatsstorlek`);
  assert.equal(npc.setting,place.placeContext.setting,`${slot} har inkonsekvent verksamhetsmiljö`);
 }
 assert.ok(world.places.every(x=>x.name!==x.use),'ett manusnamn används som platsnamn');
 assert.ok(world.items.every(x=>validStoryItem(x)));
});

test('Huvudstadens personreferenser använder genererade namn',()=>{
 const legacyNames=['Sira','Teren','Neral','Mara','Edda','Runa','Iven'];
 for(const cause of ['a','b','c']){
  const code=optimal04.selectPolished({...fixedSelection,story,cause,seed:'generated-name-'+cause});
  const generated=optimal04.generate(code),text=JSON.stringify(generated.v20);
  assert.ok(generated.world.people.every(person=>person.name&&!legacyNames.includes(person.name)));
  for(const name of legacyNames)assert.ok(!text.includes(name),`${name} finns kvar som fast personreferens`);
 }
});

test('ordinarie produktväg återanvänder identiteter och varierar fria namn',()=>{
 const outputs=Array.from({length:8},(_,i)=>generateOptimal04({format:'optimal',...fixedSelection,story:'optimal-'+story,seed:'identity-variation-'+i}));
 const first=outputs[0].adventure,bindings=first.generatedScenario.optimal.bindings;
 assert.ok(new Set(outputs.map(x=>x.places.find(p=>p.placeContext.type==='warehouse')?.name)).size>1,'ordinarie platsnamn varierar inte');
 assert.ok(new Set(outputs.map(x=>x.npcs.find(n=>n.generatedRole==='kvarterens hjulmakare')?.name)).size>1,'ordinarie personnamn varierar inte');
 for(const scene of first.scenario.scener){
  const slot=Object.entries(bindings).find(([,id])=>id===scene.plats.id)?.[0];
  assert.ok(slot,'scenen saknar world-slot');
  const place=outputs[0].places.find(x=>x.id===scene.plats.id);
  assert.equal(first.scenes.find(x=>x.placeId===scene.plats.id)?.placeId,scene.plats.id);
  assert.equal(scene.plats.name,place?.name,'scenen använder inte samma platsnamn som platskortet');
 }
 for(const scene of first.scenario.scener)for(const slot of scene.personIds){
  const cast=first.cast.find(x=>x.key===slot);
  assert.equal(cast?.npcId,bindings[slot],`personen ${slot} byter identitet`);
 }
 const same=generateOptimal04({format:'optimal',...fixedSelection,story:'optimal-'+story,seed:'identity-repro'}),again=generateOptimal04({format:'optimal',...fixedSelection,story:'optimal-'+story,seed:'identity-repro'});
 assert.deepEqual(same.npcs.map(x=>[x.name,x.profession,x.placeId]),again.npcs.map(x=>[x.name,x.profession,x.placeId]));
 assert.deepEqual(same.places.map(x=>[x.name,x.placeContext.type,x.placeContext.setting]),again.places.map(x=>[x.name,x.placeContext.type,x.placeContext.setting]));
});
