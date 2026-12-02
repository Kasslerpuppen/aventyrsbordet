import test from 'node:test';
import assert from 'node:assert/strict';
import {nameStyles,nameBatch,generateName,styleForAncestry,npcAncestries} from '../dist/names.js';
import {magicItems,weapons,itemProfile,itemDisplayName,allowedWeapons,eligibleItems,generateMagicItem,validMagicItem,itemSource} from '../dist/items.js';
import {causes,conflictFamilies,causeFamilyId,chooseConfiguration,seededRandom,checkSituation,situationTypes,supportsType,supportedTypes,compileSituation,situationParts} from '../dist/causal-engine.js';
import {createInitialState,generateNPC,generateRoleNPC,generateSituationAdventure,recentNamesFor,rememberNames,saveItem,validateState,clone,saveDraft,beginScene,rerollSituationAdventure} from '../dist/model.js';
import {namesMarkup,itemsMarkup,itemCardMarkup} from '../dist/toolbox-view.js';
import {causalStoryMarkup} from '../dist/causal-view.js';
const picker=seed=>{const rng=seededRandom(seed);return xs=>xs[Math.floor(rng()*xs.length)];};

test('all ten traditions generate pronounceable components, multiple name forms, and distinct batches even with a constant picker',()=>{
  assert.equal(nameStyles.length,10);
  for(const style of nameStyles){
    const choose=picker(style.id),history=[];
    for(let i=0;i<200;i++){const n=generateName({style:style.id,pick:choose,exclude:history});assert.ok(!history.includes(n.name));assert.match(n.name,/^[\p{L} '\-]+$/u);assert.doesNotMatch(n.name,/undefined|null/);history.push(n.name);}
    const lowEntropy=nameBatch({style:style.id,pick:xs=>xs[0]},20);assert.equal(new Set(lowEntropy.map(n=>n.name)).size,20);
  }
  const chosen=picker('weighted-names'),forms=[];for(let i=0;i<1200;i++)forms.push(generateName({pick:chosen}).name);
  const epithets=forms.filter(n=>nameStyles[0].titles.some(t=>n.endsWith(' '+t))).length,alone=forms.filter(n=>!n.includes(' ')).length;
  assert.ok(epithets>350&&epithets<700);assert.ok(alone>60&&alone<210);
  for(const kind of ['Ort','Värdshus','Affär','Skog','Ruin','Berg','Vatten'])assert.equal(new Set(nameBatch({kind:'place',placeKind:kind,pick:picker(kind)},20).map(n=>n.name)).size,20);
});

test('NPC generation, role generation and seeded adventure casting share traditions and avoid recent identities',()=>{
  const state=createInitialState({engine:2});
  for(const ancestry of npcAncestries){const n=generateNPC({ancestry,pick:picker(ancestry)});assert.equal(n.ancestry,ancestry);assert.ok(nameStyles.some(s=>s.id===styleForAncestry(ancestry)&&s.starts.some(start=>n.name.toLowerCase().startsWith(start.toLowerCase()))));}
  for(let i=0;i<80;i++){
    const excluded=recentNamesFor(state),draft=generateSituationAdventure({cause:'water',seed:'cast-'+i,recentNames:excluded});
    assert.equal(new Set(draft.npcs.map(n=>n.name)).size,3);assert.ok(draft.npcs.every(n=>!excluded.includes(n.name)));
    assert.ok(draft.npcs.every(n=>n.voice&&n.manner&&n.appearance&&n.line&&n.memories.length===0));
    rememberNames(state,draft.npcs.map(n=>n.name));state.draft=draft;
  }
  const slot={tags:['kunskap']},n=generateRoleNPC(slot,recentNamesFor(state),{ancestry:'Alv'});assert.equal(n.ancestry,'Alv');assert.ok(n.tags.includes('kunskap'));assert.ok(!recentNamesFor(state).includes(n.name));
  assert.equal(state.recentNames.length,100);assert.doesNotThrow(()=>validateState(clone(state)));
});

test('magic item selection honors every eligible rarity and base weapon and preserves official profiles',()=>{
  assert.equal(magicItems.length,55);assert.equal(weapons.length,38);
  assert.equal(new Set(magicItems.map(p=>p.id)).size,magicItems.length);
  for(const profile of magicItems){assert.equal(profile.source,itemSource);assert.match(profile.rules,/[.!?)]$/);assert.ok(profile.summary&&profile.rarity);if(profile.category==='Weapon')assert.ok(allowedWeapons(profile).length);}
  assert.equal(allowedWeapons(itemProfile('frost-brand')).length,6);
  assert.equal(allowedWeapons(itemProfile('flame-tongue')).some(w=>w.id==='longbow'),false);
  assert.equal(allowedWeapons(itemProfile('dragon-slayer')).some(w=>w.id==='longbow'),true);
  assert.match(itemProfile('wand-of-magic-missiles').rules,/destroyed\.$/);
  assert.match(itemProfile('ring-of-protection').rules,/saving throws while wearing this ring\.$/);
  const original=clone(magicItems),choose=picker('all-item-filters');
  for(const weapon of [null,...weapons])for(const rarity of ['Slumpa','Common','Uncommon','Rare','Very Rare','Legendary']){
    const opts={kind:weapon?'weapon':'item',weaponId:weapon?.id??'Slumpa',rarity},pool=eligibleItems(opts);
    if(!pool.length){assert.throws(()=>generateMagicItem(opts,[],choose));continue;}
    const item=generateMagicItem(opts,[],choose),profile=itemProfile(item.profileId);
    assert.ok(validMagicItem(item));assert.ok(pool.includes(profile));if(weapon)assert.equal(item.weaponId,weapon.id);if(rarity!=='Slumpa')assert.equal(profile.rarity,rarity);
  }
  assert.deepEqual(magicItems,original);
});

test('item history avoids recent profiles; saved items and generated names survive backups without renaming existing NPCs',()=>{
  const state=createInitialState({engine:2}),oldNames=state.npcs.map(n=>n.name),history=[],choose=picker('treasure-history');
  for(let i=0;i<20;i++){const item=generateMagicItem({kind:'item',rarity:'Uncommon'},history,choose);assert.ok(!history.slice(-8).includes(item.profileId));history.push(item.profileId);state.itemDraft=item;}
  const saved=saveItem(state);saved.notes='Lovad till färjeföraren.';assert.equal(saveItem(state).id,saved.id);assert.equal(state.items.length,1);
  state.itemHistory=history;state.nameDraft=nameBatch({style:'demon'});rememberNames(state,state.nameDraft.map(n=>n.name));
  const restored=validateState(clone(state));assert.deepEqual(restored,state);assert.deepEqual(restored.npcs.map(n=>n.name),oldNames);
  for(const bad of [{profileId:'invented-sword'},{weaponId:'longbow',profileId:'frost-brand'},{weaponId:'mace',profileId:'bag-of-holding'},{campaignId:'missing'}]){const raw=clone(state);Object.assign(raw.items[0],bad);assert.throws(()=>validateState(raw));}
  const old=clone(state);delete old.items;delete old.itemDraft;delete old.itemHistory;delete old.nameDraft;delete old.recentNames;assert.doesNotThrow(()=>validateState(old));assert.deepEqual(old.npcs.map(n=>n.name),oldNames);
});

test('conflict families select coherent causes and re-use physical facts without reusing evidence or motives',()=>{
  assert.equal(conflictFamilies.length,16);assert.equal(causes.length,24);
  for(const family of conflictFamilies.filter(f=>f.causes.length>1)){
    const origins=family.causes.map(id=>causes.find(c=>c.id===id));assert.equal(origins.length,3);
    for(const field of ['cause','now'])assert.equal(new Set(origins.map(o=>o[field])).size,3);
    assert.equal(new Set(origins.map(o=>o.roles.opponent.goal)).size,3);
    assert.equal(new Set(origins.map(o=>JSON.stringify(o.facts[0].clues))).size,3);
    const history=[];
    for(let i=0;i<3;i++){const d=generateSituationAdventure({family:family.id,type:'Mysterium',pressure:'time',relation:'ally',cost:'time'},history);assert.ok(family.causes.includes(d.adventure.situation.config.cause));assert.ok(!history.includes(d.adventure.situation.fingerprint));history.push(d.adventure.situation.fingerprint);}
    const exhausted=generateSituationAdventure({family:family.id,type:'Mysterium',pressure:'time',relation:'ally',cost:'time'},history);assert.ok(checkSituation(exhausted.adventure).passed);
    for(const type of situationTypes){if(!family.causes.some(id=>supportsType(id,type))){assert.throws(()=>chooseConfiguration({family:family.id,type,seed:type}));continue;}const c=chooseConfiguration({family:family.id,type,seed:type});assert.equal(causeFamilyId(c.cause),family.id);}
  }
  assert.throws(()=>chooseConfiguration({family:'border-alarm',cause:'water'}));
});

test('changing an origin rebuilds its facts and places while preserving a played original and shared people',()=>{
  const state=createInitialState({engine:2});state.draft=generateSituationAdventure({family:'border-alarm',cause:'alarm-code',seed:'original'});
  const a=saveDraft(state,state.activeCampaignId);beginScene(state,state.activeCampaignId,a.id,a.scenes[0].id);const original=clone(a),npcNames=state.npcs.map(n=>n.name);
  const changed=rerollSituationAdventure(state,a,{values:{cause:'alarm-forgery'},copy:true});
  assert.deepEqual(a,original);assert.deepEqual(changed.cast.map(s=>s.npcId),a.cast.map(s=>s.npcId));assert.deepEqual(state.npcs.map(n=>n.name),npcNames);
  assert.notDeepEqual(changed.situation.facts,a.situation.facts);assert.ok(changed.scenes.every(s=>!a.scenes.some(old=>old.placeId===s.placeId)));assert.ok(checkSituation(changed).passed);assert.doesNotThrow(()=>validateState(clone(state)));
});

test('name and item views escape authored text and expose canonical rules with no invented properties',()=>{
  const state=createInitialState({engine:2});state.itemDraft=generateMagicItem({kind:'weapon'},[],picker('view'));state.itemDraft.history='<script>bad()</script>';
  state.nameDraft=nameBatch({style:'elf'});state.nameDraft[0].name='<img src=x>';
  const html=namesMarkup({},state.nameDraft)+itemsMarkup({},state)+itemCardMarkup({...state.itemDraft,notes:'<script>bad()</script>'});
  assert.doesNotMatch(html,/<script|<img|undefined|\[object Object\]/);assert.match(html,/&lt;script/);assert.match(html,/&lt;img/);assert.match(html,/5e-regler/);assert.ok(html.includes(itemSource));assert.ok(itemDisplayName(state.itemDraft));
});

test('defense remains the play structure while investigative tone is explicitly labelled and the defense has an end condition',()=>{
  const a=generateSituationAdventure({seed:'clear-type',cause:'bell',type:'Försvar',theme:'Mysterium'}).adventure;
  assert.equal(a.type,'Försvar');assert.equal(a.theme,'Mysterium');assert.match(a.situation.goal,/tills klockan/);
  assert.ok(a.situation.structure.details.some(([label,value])=>label==='Håll tills'&&value.includes('gränstecken')));
  assert.ok(a.situation.structure.details.some(([label,value])=>label==='Om försvaret brister'&&value.includes('Andarna')));
  const html=causalStoryMarkup(a,{esc:x=>String(x),text:x=>String(x),btn:()=>'',parts:'',footer:'',party:'Grupp',displayDate:()=>'',sceneOptions:()=>''});
  assert.match(html,/Äventyrstyp: Försvar/);assert.match(html,/Spelton: Undersökande/);assert.doesNotMatch(html,/Stad · Mysterium/);
});

test('unsupported type combinations cannot enter new generation, manual changes, locked rerolls or seeded selection',()=>{
  for(const cause of causes)for(const type of situationTypes)if(!supportsType(cause.id,type))assert.throws(()=>generateSituationAdventure({cause:cause.id,type,seed:'no-false-types'}));
  assert.equal(supportsType('treaty','Försvar'),false);assert.equal(supportsType('bridge','Försvar'),false);
  const defensive=new Set();for(let i=0;i<80;i++){const c=chooseConfiguration({type:'Försvar',seed:'supported-'+i});assert.ok(supportsType(c.cause,c.type));defensive.add(c.cause);}assert.deepEqual([...defensive].sort(),['bell','fire','owlbear','rust']);
  const state=createInitialState({engine:2});state.draft=generateSituationAdventure({cause:'treaty',type:'Förhandling',seed:'strict'});const a=state.draft.adventure,before=clone(state);
  assert.equal(situationParts(a).find(p=>p.key==='type').options.find(o=>o.id==='Försvar').compatible,false);
  assert.throws(()=>rerollSituationAdventure(state,a,{values:{type:'Försvar'}},state.draft));assert.deepEqual(state,before);
  for(let i=0;i<12;i++){rerollSituationAdventure(state,a,{keys:['cause','type']},state.draft);assert.ok(supportsType(a.situation.config.cause,a.type));}
});

test('earlier saved type combinations remain readable without being silently converted or losing played history',()=>{
  const state=createInitialState({engine:2});state.draft=generateSituationAdventure({cause:'treaty',type:'Förhandling',seed:'older-draft'});
  const a=state.draft.adventure,old=compileSituation(chooseConfiguration({cause:'treaty',type:'Försvar',seed:'older-draft'},[],{legacy:true}),{legacy:true});
  const scenes=old.scenes.map((s,i)=>({...s,id:a.scenes[i].id,placeId:a.scenes[i].placeId}));Object.assign(a,old,{scenes,notes:'Spelledarens egen fortsättning.'});
  delete a.situation.threat.exposure;delete a.situation.locations[0].change;
  const restored=validateState(clone(state));assert.equal(restored.draft.adventure.type,'Försvar');assert.equal(restored.draft.adventure.notes,a.notes);assert.equal(restored.draft.adventure.situation.typeRulesVersion,undefined);
  assert.ok(checkSituation(restored.draft.adventure).passed);assert.deepEqual(restored.npcs,state.npcs);
  const html=causalStoryMarkup(restored.draft.adventure,{esc:x=>String(x),text:x=>String(x),btn:()=>'',parts:'',footer:'',party:'Grupp',displayDate:()=>'',sceneOptions:()=>''});assert.match(html,/sparade typvalet behöver ses över/);
});


