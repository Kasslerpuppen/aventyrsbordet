import test from 'node:test';
import assert from 'node:assert/strict';
import {characterDefaults} from '../dist/character-model.js';
import {deriveCharacter} from '../dist/character-progression.js';
import {CHARACTER_SPECIES_VERSION,normalizeSpeciesChoices,speciesChoiceOptions,speciesEffectsFor} from '../dist/character-species.js';
import {characterFormMarkup} from '../dist/character-sheet.js';
import {sheetArea,sheetField,sheetPair} from '../dist/character-ui.js';
import {PortalStore} from '../dist/portal-store.js';

const storage=()=>{const values=new Map();return {getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)};};
const hero=(extra={})=>characterDefaults({id:'species-test',name:'Test',className:'Fighter',classSkillProficiencies:['athletics','intimidation'],...extra});

test('species choices are stored separately and only the selected species exposes relevant lists',()=>{
  assert.equal(CHARACTER_SPECIES_VERSION,'dnd-2024-character-species-v1');
  assert.deepEqual(speciesChoiceOptions('Elf').lineage.map(([,label])=>label),['Drow','High Elf','Wood Elf']);
  assert.ok(!speciesChoiceOptions('Elf').spellAbility);
  assert.ok(speciesChoiceOptions('Elf',{lineage:'high-elf'}).cantrip.length>0);
  assert.ok(!speciesChoiceOptions('Gnome',{lineage:'rock-gnome'}).cantrip);
  assert.equal(normalizeSpeciesChoices({},'Elf').lineage,'');
  assert.equal(characterFormMarkup(hero({ancestry:'Alv (Elf)'}),{field:sheetField,area:sheetArea,pair:sheetPair}).includes('data-species-choice="lineage"'),true);
  const elfMarkup=characterFormMarkup(hero({ancestry:'Alv (Elf)'}),{field:sheetField,area:sheetArea,pair:sheetPair});
  assert.match(elfMarkup,/Drow/);assert.match(elfMarkup,/High Elf/);assert.match(elfMarkup,/Wood Elf/);assert.doesNotMatch(elfMarkup,/name="lineage"/);
  const gnomeMarkup=characterFormMarkup(hero({ancestry:'Gnom (Gnome)'}),{field:sheetField,area:sheetArea,pair:sheetPair});
  assert.match(gnomeMarkup,/Forest Gnome/);assert.match(gnomeMarkup,/Rock Gnome/);assert.doesNotMatch(gnomeMarkup,/Drow/);
  const aasimarMarkup=characterFormMarkup(hero({ancestry:'Aasimar'}),{field:sheetField,area:sheetArea,pair:sheetPair});
  assert.match(aasimarMarkup,/species-effects-preview/);assert.match(aasimarMarkup,/Light Bearer: Light cantrip/);assert.match(aasimarMarkup,/<strong>Light<\/strong>/,'fixed species spells remain visible even without a level-one choice');
});

test('elf lineage choices grant the selected skills, cantrips and level-gated spells',()=>{
  const drow=hero({ancestry:'Alv (Elf)',experiencePoints:6500,wisdom:14,speciesChoices:{lineage:'drow',spellAbility:'wisdom',skill:'perception'}});
  assert.equal(drow.level,5);assert.equal(drow.speed,30);assert.ok(drow.skillProficiencies.includes('perception'));
  assert.deepEqual(drow.speciesSpells.map(item=>item.name),['Dancing Lights','Faerie Fire','Darkness']);
  assert.equal(drow.speciesSpellAttack,5);assert.equal(drow.speciesSpellSaveDc,13);
  const wood=hero({ancestry:'Alv (Elf)',experiencePoints:900,speciesChoices:{lineage:'wood-elf',spellAbility:'charisma',skill:'insight'}});
  assert.equal(wood.speed,35);assert.deepEqual(wood.speciesSpells.map(item=>item.name),['Druidcraft','Longstrider']);assert.ok(wood.skillProficiencies.includes('insight'));
  const high=hero({ancestry:'Alv (Elf)',speciesChoices:{lineage:'high-elf',spellAbility:'intelligence',cantrip:'mage-hand'}});
  assert.equal(high.speciesSpells[0].name,'Mage Hand');assert.equal(high.speciesSpells.length,1);
  const unselected=hero({ancestry:'Alv (Elf)',speciesChoices:{lineage:'high-elf',spellAbility:'intelligence'}});
  assert.deepEqual(unselected.speciesSpells,[],'High Elf has no implicit cantrip before a choice is saved');
});

test('other ancestry choices apply their derived combat, spell and trait consequences',()=>{
  const tiefling=hero({ancestry:'Tiefling',experiencePoints:6500,speciesChoices:{lineage:'chthonic',spellAbility:'charisma',size:'small'}});
  assert.equal(tiefling.size,'Liten');assert.equal(tiefling.speciesSpellSaveDc,11);
  assert.deepEqual(tiefling.speciesSpells.map(item=>item.name),['Chill Touch','False Life','Ray of Enfeeblement','Thaumaturgy']);
  assert.ok(speciesEffectsFor(tiefling).traits.some(item=>item.includes('nekrotisk')));
  const dragonborn=hero({ancestry:'Drakfödd (Dragonborn)',speciesChoices:{dragon:'blue',breathShape:'line'}});
  assert.ok(dragonborn.speciesTraitsApplied.some(item=>item.toLowerCase().includes('lightning')));
  assert.ok(dragonborn.speciesTraitsApplied.some(item=>item.includes('linje 9 m')));
  const goliath=hero({ancestry:'Goliat (Goliath)',speciesChoices:{giant:'stone'}});
  assert.ok(goliath.speciesTraitsApplied.some(item=>item.includes('Stone’s Endurance')));
  const human=hero({ancestry:'Människa (Human)',experiencePoints:300,speciesChoices:{skill:'arcana',feat:'Alert'}});
  assert.ok(human.skillProficiencies.includes('arcana'));assert.equal(human.initiative,2);
  const toughHuman=hero({ancestry:'Människa (Human)',experiencePoints:300,speciesChoices:{feat:'Tough'}});assert.equal(toughHuman.maxHp,20);
  const dwarf=hero({ancestry:'Dvärg (Dwarf)',experiencePoints:300});
  assert.equal(dwarf.maxHp,18);
  const aasimar=hero({ancestry:'Aasimar',charisma:16});
  assert.deepEqual(aasimar.speciesSpells.map(item=>item.name),['Light'],'Aasimar Light Bearer grants a listed cantrip');
  assert.equal(aasimar.speciesSpellAbility,'charisma');assert.equal(aasimar.speciesSpellAttack,5);assert.equal(aasimar.speciesSpellSaveDc,13);
});

test('selected species choices survive local save and reopening',async()=>{
  const backing=storage(),store=new PortalStore(backing);await store.load();
  const draft=hero({ancestry:'Alv (Elf)',speciesChoices:{lineage:'wood-elf',spellAbility:'wisdom',skill:'survival'}});
  await store.save(draft,null,null);
  const reopened=new PortalStore(backing);await reopened.load();
  const saved=reopened.get('species-test').character;
  assert.deepEqual(saved.speciesChoices,{lineage:'wood-elf',spellAbility:'wisdom',skill:'survival',cantrip:''});
  assert.deepEqual(saved.speciesSpells.map(item=>item.name),['Druidcraft']);
});
