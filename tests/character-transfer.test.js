import test from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {makeTransfer,encodeTransfer,decodeTransfer,validateTransfer,parseTransferJSON,characterRevision,importStatus,transferLink,MAX_LINK_LENGTH,playerCharacter} from '../dist/character-transfer.js';
import {PortalStore,PORTAL_KEY} from '../dist/portal-store.js';
import {srdSpecies,characterDefaults,parseCharacter,numericFields,textFields} from '../dist/character-sheet.js';
import {transferFromInput,escapeHTML} from '../dist/character-ui.js';
const hero=()=>characterDefaults({id:crypto.randomUUID(),name:'Åsa Älvfot 🐉',inventory:'2 rep\n1 lykta',notes:'Spelarens anteckningar'});
function storage(){const map=new Map();return {getItem:key=>map.get(key)??null,setItem:(key,value)=>map.set(key,value)};}
function legacyV1(transfer){
  const character={...transfer.character};delete character.attackEntries;
  const keys=['id','name','player','ancestry','lineage','size','className','background','skills','features','languages','defenses','attacks','spells','spellSlots','equipment','inventory','notes','hitDice','deathSaves','level','ac','initiative','hp','maxHp','tempHp','speed','proficiency','strength','dexterity','constitution','intelligence','wisdom','charisma','cp','sp','ep','gp','pp'];
  const revision=createHash('sha256').update(JSON.stringify(keys.map(key=>[key,character[key]]))).digest('hex');
  return {...transfer,version:1,revision,baseRevision:revision,character};
}
function legacyV4(transfer){
  const character={...transfer.character};delete character.portrait;
  const keys=['id',...textFields,...Object.keys(numericFields),'attackEntries','resources','featureEntries','equipmentEntries','spellEntries'];
  const revision=createHash('sha256').update(JSON.stringify(keys.map(key=>[key,character[key]]))).digest('hex');
  return {...transfer,version:4,revision,baseRevision:revision,character};
}
function legacyV8BeforeSpellCombatFields(transfer){
  const character=structuredClone(transfer.character);
  character.spellEntries=character.spellEntries.map(({attackType,saveAbility,...spell})=>spell);
  const keys=['id',...textFields,...Object.keys(numericFields),'portrait','attackEntries','resources','featureEntries','equipmentEntries','spellEntries','skillProficiencies','skillExpertise','classSkillProficiencies','backgroundSkillProficiencies','backgroundAbilityChoice','speciesChoices','expertiseChoices','advancementChoices','baseAbilityScores','shieldEquipped','calculationMode','manualSkillBonuses','manualSaveBonuses','automaticBaseAbilityScores'];
  const revision=createHash('sha256').update(JSON.stringify(keys.map(key=>[key,character[key]]))).digest('hex');
  return {...transfer,version:8,revision,baseRevision:revision,character};
}
test('create, save, reopen and rename an unnamed character without changing its identity or linked records',async()=>{
  const backing=storage(),store=new PortalStore(backing);await store.load();
  const draft=characterDefaults({id:'nameless-pc',name:'',equipmentEntries:[{id:'linked-rope',name:'',quantity:1,category:'Utrustning'}],resources:[{id:'linked-mana',name:'',current:0,maximum:2,recovery:'long'}]});
  await store.save(draft,null,null);
  const reopened=new PortalStore(backing);await reopened.load();const saved=reopened.get('nameless-pc');
  assert.equal(saved.character.name,'Ny rollperson');assert.equal(saved.character.equipmentEntries[0].name,'Nytt föremål');assert.equal(saved.character.resources[0].name,'Ny resurs');
  const renamed={...saved.character,name:'Aster',equipmentEntries:saved.character.equipmentEntries.map(item=>({...item,name:'Replängd'}))};
  await reopened.save(renamed,saved.revision,saved.baseRevision);
  const afterRename=new PortalStore(backing);await afterRename.load();const result=afterRename.get('nameless-pc');
  assert.equal(result.character.name,'Aster');assert.equal(result.character.id,'nameless-pc');assert.equal(result.character.equipmentEntries[0].id,'linked-rope');assert.equal(result.character.equipmentEntries[0].name,'Replängd');assert.equal(result.character.resources[0].id,'linked-mana');
});

test('compressed fragment and JSON roundtrip preserve Unicode and only player fields',async()=>{
  const character={...hero(),secret:'GM_SECRET',campaigns:[{notes:'GM_CAMPAIGN'}],npc:{secret:'GM_NPC'}};
  const original=structuredClone(character),transfer=await makeTransfer(character);
  const encoded=await encodeTransfer(transfer),decoded=await decodeTransfer(encoded);
  assert.deepEqual(decoded.character,playerCharacter(character));assert.deepEqual(character,original);
  assert.doesNotMatch(JSON.stringify(decoded),/GM_SECRET|GM_CAMPAIGN|GM_NPC|campaigns/);
  assert.deepEqual(await parseTransferJSON(JSON.stringify(transfer)),transfer);
  assert.deepEqual(await transferFromInput('https://example.test/aventyrsbordet/portal.html#character='+encoded),transfer);
  assert.deepEqual(await transferFromInput(JSON.stringify(transfer)),transfer);
  assert.match(escapeHTML('<img onerror="x">'),/&lt;img/);
});
test('manual homebrew values survive share transfer and legacy v6/v7 imports upgrade to v10',async()=>{
  const manual=parseCharacter({name:'Hemvävd',calculationMode:'manual',className:'Witchblade',level:'27',proficiency:'8',ac:'29',maxHp:'72',hitDiceTotal:'27',hitDiceRemaining:'22',hitDieSize:'20',armorId:'Moonsteel',manualSkillBonuses:{arcana:11},manualSaveBonuses:{wisdom:7}},{id:'homebrew-pc'});
  const shared=await makeTransfer(manual),reopened=await parseTransferJSON(JSON.stringify(shared));
  assert.equal(reopened.character.calculationMode,'manual');assert.equal(reopened.character.level,27);assert.equal(reopened.character.ac,29);assert.equal(reopened.character.manualSkillBonuses.arcana,11);assert.equal(reopened.character.armorId,'Moonsteel');
  const current=await makeTransfer(hero()),legacyKeys=['id',...textFields,...Object.keys(numericFields),'portrait','attackEntries','resources','featureEntries','equipmentEntries','spellEntries','skillProficiencies','skillExpertise','classSkillProficiencies','backgroundSkillProficiencies','backgroundAbilityChoice','expertiseChoices','advancementChoices','baseAbilityScores','shieldEquipped'],legacyCharacter=Object.fromEntries(legacyKeys.map(key=>[key,current.character[key]])),legacyRevision=createHash('sha256').update(JSON.stringify(legacyKeys.map(key=>[key,legacyCharacter[key]]))).digest('hex');
  const upgraded=await validateTransfer({...current,version:6,revision:legacyRevision,baseRevision:legacyRevision,character:legacyCharacter});
  assert.equal(upgraded.version,10);assert.equal(upgraded.character.calculationMode,'automatic');assert.equal(upgraded.character.id,current.character.id);
  const legacyV7Keys=['id',...textFields,...Object.keys(numericFields),'portrait','attackEntries','resources','featureEntries','equipmentEntries','spellEntries','skillProficiencies','skillExpertise','classSkillProficiencies','backgroundSkillProficiencies','backgroundAbilityChoice','expertiseChoices','advancementChoices','baseAbilityScores','shieldEquipped','calculationMode','manualSkillBonuses','manualSaveBonuses','automaticBaseAbilityScores'];
  const legacyV7Character=Object.fromEntries(legacyV7Keys.map(key=>[key,current.character[key]])),legacyV7Revision=createHash('sha256').update(JSON.stringify(legacyV7Keys.map(key=>[key,legacyV7Character[key]]))).digest('hex');
  const upgradedV7=await validateTransfer({...current,version:7,revision:legacyV7Revision,baseRevision:legacyV7Revision,character:legacyV7Character});
  assert.equal(upgradedV7.version,10);assert.equal(upgradedV7.character.id,current.character.id);
});
test('pre-PR25 v8 libraries and JSON imports retain saved spells and unrelated characters',async()=>{
  const spellCharacter={...hero(),id:'legacy-spell-pc',name:'Legacy spell',spellEntries:[{id:'legacy-magic-missile',name:'Magic Missile',level:1,prepared:false,range:'120 fot',damage:'3d4+3 kraftskada',spellPointCost:1,notes:'V,S',resourceId:''}]};
  const plainCharacter={...hero(),id:'legacy-plain-pc',name:'Legacy utan spell',spellEntries:[]};
  const legacySpell=legacyV8BeforeSpellCombatFields(await makeTransfer(spellCharacter));
  const legacyPlain=legacyV8BeforeSpellCombatFields(await makeTransfer(plainCharacter));
  const key='aventyrsbordet-character-desk-v3',legacyRaw=JSON.stringify({version:3,characters:[legacySpell,legacyPlain],activeId:plainCharacter.id});
  const legacyBacking=storage();legacyBacking.setItem(key,legacyRaw);
  const upgradedLibrary=new PortalStore(legacyBacking,key);await upgradedLibrary.load();
  assert.equal(upgradedLibrary.records.length,2);
  assert.equal(upgradedLibrary.get(spellCharacter.id).character.spellEntries[0].name,'Magic Missile');
  assert.equal(upgradedLibrary.get(spellCharacter.id).character.spellEntries[0].attackType,'other');
  assert.equal(upgradedLibrary.get(plainCharacter.id).character.spellEntries.length,0);
  assert.equal(legacyBacking.getItem(key),legacyRaw,'opening the library does not rewrite or discard the original saved bytes');

  const existing={...hero(),id:'newer-existing-pc',name:'Existing upgraded save',notes:'Preserve me.'};
  const importBacking=storage(),importStore=new PortalStore(importBacking,key);await importStore.load();
  await importStore.save(existing,null,null);
  await importStore.import({incoming:legacySpell,expectedRevision:null,copy:false});
  const reopened=new PortalStore(importBacking,key);await reopened.load();
  assert.deepEqual(reopened.records.map(record=>record.character.id).sort(),[existing.id,spellCharacter.id].sort());
  assert.equal(reopened.get(existing.id).character.notes,'Preserve me.');
  assert.equal(reopened.get(spellCharacter.id).character.spellEntries[0].name,'Magic Missile');
});
test('v4 local save wrappers reopen and upgrade to the current v5 format',async()=>{
  const character={...hero(),id:'legacy-v4-wrapper',equipmentEntries:[{id:'chainmail',name:'Ringbrynja',slot:'armor',equipped:true,baseArmorId:'chain-mail'}]};
  const transfer=await makeTransfer(character),key='aventyrsbordet-character-desk-v3',backing=storage();
  backing.setItem(key,JSON.stringify({version:4,characters:[transfer],activeId:character.id}));
  const store=new PortalStore(backing,key);await store.load();
  assert.equal(store.get(character.id).character.equipmentEntries[0].equipped,true);
  await store.save(store.get(character.id).character,store.get(character.id).revision,store.get(character.id).baseRevision);
  assert.equal(JSON.parse(backing.getItem(key)).version,5);
  const reopened=new PortalStore(backing,key);await reopened.load();
  assert.equal(reopened.get(character.id).character.equipmentEntries[0].baseArmorId,'chain-mail');
});
test('DM to separate player storage, edit, reload and return retains the base version',async()=>{
  const dm=hero(),initial=await makeTransfer(dm),playerStorage=storage(),store=new PortalStore(playerStorage);await store.load();
  await store.import({incoming:await decodeTransfer(await encodeTransfer(initial)),expectedRevision:null,copy:false});
  assert.equal(await importStatus(initial,dm),'same');
  const edited={...store.get(dm.id).character,hp:3,tempHp:8,gp:14,inventory:'1 rep',spells:'Ljus',spellSlots:'Nivå 1: 1 kvar'};
  await store.save(edited,initial.revision,initial.baseRevision);
  const reopened=new PortalStore(playerStorage);await reopened.load();
  const returned=await parseTransferJSON(JSON.stringify(reopened.get(dm.id)));
  assert.equal(returned.baseRevision,initial.revision);assert.equal(returned.character.hp,3);
  assert.equal(await importStatus(returned,dm),'update');
  assert.equal(await importStatus(returned,{...dm,hp:9}),'conflict');
  assert.equal(await importStatus(initial,returned.character),'conflict');
  assert.equal(await importStatus(returned,null),'new');
  assert.equal(dm.hp,10); // No shared storage or live update.
});
test('all nine SRD species remain manual selections and survive transfer',async()=>{
  assert.equal(srdSpecies.length,9);assert.equal(new Set(srdSpecies).size,9);
  for(const ancestry of srdSpecies){const value=await makeTransfer({...hero(),ancestry});assert.equal((await decodeTransfer(await encodeTransfer(value))).character.ancestry,ancestry);}
});
test('unsupported earlier transfer versions fail closed',async()=>{
  const transfer=await makeTransfer(hero());
  for(const version of [1,2,3,4,5])await assert.rejects(()=>validateTransfer({...transfer,version}));
});
test('portraits remain in JSON exports and use the long-link JSON fallback',async()=>{
  const portrait='data:image/jpeg;base64,'+randomBytes(45000).toString('base64');
  const value=await makeTransfer({...hero(),portrait});
  const json=JSON.stringify(value);assert.ok(json.length<300000);
  assert.equal((await parseTransferJSON(json)).character.portrait,portrait);
  assert.equal((await decodeTransfer(await encodeTransfer(value))).character.portrait,portrait);
  const result=await transferLink(value,'https://example.test/aventyrsbordet/portal.html');
  assert.equal(result.tooLong,true,'an image that makes the link too long uses the existing JSON fallback');
});
test('long links signal JSON fallback and preserve exact data',async()=>{
  const value=await makeTransfer({...hero(),notes:randomBytes(7000).toString('base64')});
  const result=await transferLink(value,'https://example.test/aventyrsbordet/portal.html');
  assert.ok(result.link.length>MAX_LINK_LENGTH);assert.equal(result.tooLong,true);
  assert.deepEqual(await parseTransferJSON(JSON.stringify(value)),value);
  const short=await transferLink(await makeTransfer(hero()),'https://example.test/aventyrsbordet/portal.html');assert.equal(short.tooLong,false);
});
test('malformed, incomplete, future and tampered transfers fail closed',async()=>{
  const valid=await makeTransfer(hero());
  for(const change of [{version:11},{ruleset:'srd-5.1'},{baseRevision:'yesterday'},{exportedAt:'no date'},{character:{...valid.character,hp:9999}},{character:{...valid.character,tempHp:true}},{character:{...valid.character,name:''}},{character:{...valid.character,attackEntries:[{id:'bad',source:'custom',name:'broken',damageDice:'fire'}]}},{revision:'f'.repeat(64)}])await assert.rejects(()=>validateTransfer({...valid,...change}));
  const incomplete=structuredClone(valid);delete incomplete.character.backgroundAbilityChoice;await assert.rejects(()=>validateTransfer(incomplete));
  await assert.rejects(()=>parseTransferJSON('{broken'));
  await assert.rejects(()=>parseTransferJSON(' '.repeat(300001)));
  for(const text of ['%','abc','a'.repeat(600001)])await assert.rejects(()=>decodeTransfer(text));
  await assert.rejects(()=>decodeTransfer(gzipSync('x'.repeat(300001)).toString('base64url')));
  await assert.rejects(()=>transferFromInput('javascript:alert(1)'));
  await assert.rejects(()=>transferFromInput('https://example.test/portal.html#broken'));
});
test('stale tab, changed review, and storage failure never replace saved data',async()=>{
  const backing=storage(),one=new PortalStore(backing),two=new PortalStore(backing);await one.load();await two.load();
  const initial=await makeTransfer(hero());await one.import({incoming:initial,expectedRevision:null,copy:false});
  await assert.rejects(()=>two.import({incoming:initial,expectedRevision:null,copy:false}),/annan flik/);
  const previous=backing.getItem(PORTAL_KEY);
  await one.save({...initial.character,hp:4},initial.revision,initial.revision);
  const changed=backing.getItem(PORTAL_KEY);
  await assert.rejects(()=>one.import({incoming:initial,expectedRevision:initial.revision,copy:false}),/ändrats/);
  assert.equal(backing.getItem(PORTAL_KEY),changed);assert.notEqual(changed,previous);
  const reopened=new PortalStore(backing);await reopened.load();const record=reopened.get(initial.character.id);
  const before=structuredClone(reopened.records);backing.setItem=()=>{throw Error('QuotaExceededError');};
  await assert.rejects(()=>reopened.save({...record.character,hp:2},record.revision,record.baseRevision),/Kunde inte spara/);
  assert.deepEqual(reopened.records,before);
});
test('explicit conflict copy gets a new identity and preserves the existing sheet',async()=>{
  const store=new PortalStore(storage());await store.load();const incoming=await makeTransfer(hero());
  await store.import({incoming,expectedRevision:null,copy:false});
  await store.import({incoming,expectedRevision:incoming.revision,copy:true});
  assert.equal(store.records.length,2);assert.equal(new Set(store.records.map(r=>r.character.id)).size,2);
  assert.equal(store.get(incoming.character.id).revision,incoming.revision);
  assert.equal(store.records.find(r=>r.character.id!==incoming.character.id).baseRevision,null);
});
test('unsupported saved format and damaged storage preserve the raw original',async()=>{
  for(const raw of ['{broken',JSON.stringify({version:1,characters:[]})]){
    const backing=storage();backing.setItem(PORTAL_KEY,raw);const store=new PortalStore(backing);
    await assert.rejects(()=>store.load());assert.equal(backing.getItem(PORTAL_KEY),raw);
  }
});
test('revision includes combat and every projected field, independent of property order and export time',async()=>{
  const p=hero(),first=await characterRevision(p);
  assert.equal(await characterRevision(Object.fromEntries(Object.entries(p).reverse())),first);
  assert.equal(await characterRevision({...p,secret:'changed'}),first);
  assert.equal(await characterRevision({...p,proficiency:20}),first);
  for(const [key,value]of Object.entries(playerCharacter(p))){if(['id','level','proficiency','skillProficiencies','speciesSkillProficiencies','speciesTraitsApplied','speciesSpells','speciesSpellAbility','speciesSpellAttack','speciesSpellSaveDc','skillExpertise','subclass','className','backgroundId','classSkillProficiencies','backgroundSkillProficiencies','expertiseChoices','initiative','ac','maxHp','speed','hitDiceTotal','hitDiceRemaining','hitDieSize','spellAttack','spellSaveDc','strength','dexterity','constitution','intelligence','wisdom','charisma'].includes(key))continue;let changed,candidate;if(key==='attackEntries')changed=[{id:'sword',source:'custom',name:'Långsvärd',ability:'strength',damageDice:'1d8',damageType:'slashing'}];else if(key==='resources')changed=[{id:'resource-test',name:'Test',current:0,maximum:1,recovery:'long'}];else if(key==='featureEntries')changed=[{name:'Ny förmåga',detail:'Ändrad',uses:1,maximum:1,recovery:'long'}];else if(key==='equipmentEntries')changed=[{name:'Nytt föremål',quantity:1,weight:1}];else if(key==='spellEntries')changed=[{name:'Ny besvärjelse',level:1,prepared:true}];else if(key==='speciesChoices'){candidate={...p,ancestry:'Alv (Elf)',speciesChoices:{lineage:'wood-elf',spellAbility:'wisdom',skill:'perception'}};assert.notEqual(await characterRevision(candidate),first,key);continue;}else if(key==='hitDiceRemaining')changed=Math.max(0,value-1);else if(key==='hitDiceTotal')changed=value+1;else if(key==='hitDieSize')changed=([4,6,8,10,12].find(size=>size!==value));else if(key==='portrait')changed='data:image/jpeg;base64,'+Buffer.from('different portrait').toString('base64');else if(key==='backgroundAbilityChoice')changed={...value,plus2:'strength'};else if(key==='advancementChoices')changed=[{level:4,choice:'asi',scores:{strength:2}}];else if(key==='baseAbilityScores')changed={...value,strength:value.strength+1};else if(key==='armorId')changed='leather';else if(key==='shieldEquipped')changed=!value;else if(key==='manualSkillBonuses')changed={athletics:1};else if(key==='manualSaveBonuses')changed={strength:1};else if(key==='automaticBaseAbilityScores')changed={strength:15,dexterity:10,constitution:10,intelligence:10,wisdom:10,charisma:10};else if(key==='calculationMode')changed='manual';else if(key==='backgroundSkillProficiencies'||key==='expertiseChoices')continue;else changed=typeof value==='number'?(key==='hp'?value-1:value+1):typeof value==='string'?value+'x':value;if(key==='spellPointsCurrent')candidate={...p,spellPointsCurrent:value+1,spellPointsMax:Math.max(p.spellPointsMax,value+1)};else candidate={...p,[key]:changed};try{assert.notEqual(await characterRevision(candidate),first,key);}catch(error){if(!/Nivåval|egenskapshöjning|Egenskapshöjning/.test(error.message))throw error;}}
});
