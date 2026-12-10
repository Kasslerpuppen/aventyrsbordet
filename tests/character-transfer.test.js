import test from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {makeTransfer,encodeTransfer,decodeTransfer,validateTransfer,parseTransferJSON,characterRevision,importStatus,transferLink,MAX_LINK_LENGTH,playerCharacter} from '../dist/character-transfer.js';
import {PortalStore,PORTAL_KEY} from '../dist/portal-store.js';
import {srdSpecies,playableSpecies,characterDefaults,numericFields,textFields} from '../dist/character-sheet.js';
import {transferFromInput,escapeHTML} from '../dist/character-ui.js';
const hero=()=>characterDefaults({id:crypto.randomUUID(),name:'Åsa Älvfot 🐉',inventory:'2 rep\n1 lykta',notes:'Spelarens anteckningar'});
function storage(){const map=new Map();return {getItem:key=>map.get(key)??null,setItem:(key,value)=>map.set(key,value)};}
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
test('all ten 2024 Player’s Handbook species are available in the picker and survive transfer',async()=>{
  assert.equal(playableSpecies.length,10);assert.ok(playableSpecies.includes('Aasimar'));
  for(const ancestry of playableSpecies){const value=await makeTransfer({...hero(),ancestry});assert.equal((await decodeTransfer(await encodeTransfer(value))).character.ancestry,ancestry);}
});
test('new character transfer v10 preserves origin choices, traits, advancement and skills',async()=>{
  const transfer=await makeTransfer({...hero(),className:'Rogue',experiencePoints:2700,ancestry:'Goliat (Goliath)',backgroundId:'sage',baseAbilityScores:{...hero().baseAbilityScores,strength:16},advancementChoices:[{level:4,choice:'asi',scores:{strength:2}}],classSkillProficiencies:['athletics','stealth','perception','acrobatics'],expertiseChoices:[{level:1,skills:['athletics','stealth']}]});
  assert.equal(transfer.version,10);assert.equal(transfer.character.level,4);assert.equal(transfer.character.proficiency,2);
  assert.equal(transfer.character.strength,18);assert.equal(transfer.character.baseAbilityScores.strength,16);assert.deepEqual(transfer.character.advancementChoices,[{level:4,choice:'asi',scores:{strength:2}}]);
  assert.equal(transfer.character.speed,35);assert.equal(transfer.character.backgroundId,'sage');assert.equal(transfer.character.backgroundFeat,'Magic Initiate (Wizard)');assert.deepEqual(transfer.character.backgroundAbilityChoice.abilities,['constitution','intelligence','wisdom']);assert.deepEqual(transfer.character.backgroundSkillProficiencies,['arcana','history']);assert.deepEqual(transfer.character.skillProficiencies,['athletics','stealth','perception','acrobatics','arcana','history']);assert.deepEqual(transfer.character.skillExpertise,['athletics','stealth']);
  assert.equal(await importStatus(transfer,transfer.character),'same');
  for(const version of [1,2,3,4,5,6,7,8,9])await assert.rejects(()=>validateTransfer({...transfer,version}));
  const saved=await parseTransferJSON(JSON.stringify(transfer));assert.deepEqual(saved,transfer);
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
  for(const change of [{version:9},{version:11},{ruleset:'srd-5.1'},{baseRevision:'yesterday'},{exportedAt:'no date'},{character:{...valid.character,hp:9999}},{character:{...valid.character,tempHp:true}},{character:{...valid.character,name:''}},{character:{...valid.character,advancementChoices:null}},{character:{...valid.character,attackEntries:[{id:'bad',source:'custom',name:'broken',damageDice:'fire'}]}},{revision:'f'.repeat(64)}])await assert.rejects(()=>validateTransfer({...valid,...change}));
  const incomplete=structuredClone(valid);delete incomplete.character.inventory;await assert.rejects(()=>validateTransfer(incomplete));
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
  for(const raw of ['{broken',JSON.stringify({version:1,characters:[]}),JSON.stringify({version:2,characters:[]})]){
    const backing=storage();backing.setItem(PORTAL_KEY,raw);const store=new PortalStore(backing);
    await assert.rejects(()=>store.load());assert.equal(backing.getItem(PORTAL_KEY),raw);
  }
});
test('revision includes combat and every projected field, independent of property order and export time',async()=>{
  const p=characterDefaults({...hero(),className:'Rogue',experiencePoints:900,subclass:'Thief',backgroundId:'sage',background:'En elev från ett kloster.',classSkillProficiencies:['athletics','stealth','perception','acrobatics'],expertiseChoices:[{level:1,skills:['athletics','stealth']}]}),first=await characterRevision(p);
  assert.equal(await characterRevision(Object.fromEntries(Object.entries(p).reverse())),first);
  assert.equal(await characterRevision({...p,secret:'changed'}),first);
  const calculatedFields=new Set(['level','ac','initiative','maxHp','speed','proficiency','hitDiceTotal','hitDieSize','spellcastingAbility','spellAttack','spellSaveDc','strength','dexterity','constitution','intelligence','wisdom','charisma','skillProficiencies','skillExpertise','backgroundSkillProficiencies','backgroundFeat']);
  for(const [key,value]of Object.entries(playerCharacter(p))){if(key==='id'||calculatedFields.has(key))continue;let changed;if(key==='attackEntries')changed=[{id:'sword',source:'custom',name:'Långsvärd',ability:'strength',damageDice:'1d8',damageType:'slashing'}];else if(key==='resources')changed=[{id:'resource-test',name:'Test',current:0,maximum:1,recovery:'long'}];else if(key==='classSkillProficiencies')changed=['investigation','stealth','perception','acrobatics'];else if(key==='expertiseChoices')changed=[{level:1,skills:['perception','stealth']}];else if(key==='backgroundId')changed='criminal';else if(key==='backgroundAbilityChoice')changed={...value,plus2:'intelligence',plus1:'constitution',mode:'two-one'};else if(key==='baseAbilityScores')changed={...value,strength:value.strength+1};else if(key==='advancementChoices')changed=[{level:4,choice:'feat',featName:'Alert'}];else if(key==='shieldEquipped')changed=!value;else if(key==='armorId')changed='leather';else if(key==='hitDiceRemaining')changed=Math.max(0,value-1);else changed=typeof value==='number'?(key==='hp'?value-1:value+1):value+'x';const candidate={...p,[key]:changed};if(key==='className'){candidate.classSkillProficiencies=[];candidate.expertiseChoices=[];}if(key==='classSkillProficiencies')candidate.expertiseChoices=[{level:1,skills:['investigation','stealth']}];if(key==='backgroundId'){candidate.classSkillProficiencies=['deception','investigation','perception','acrobatics'];candidate.expertiseChoices=[{level:1,skills:['deception','investigation']}];}assert.notEqual(await characterRevision(candidate),first,key);}
});
