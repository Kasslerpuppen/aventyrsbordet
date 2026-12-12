import test from 'node:test';
import assert from 'node:assert/strict';
import {CHARACTER_RULES_VERSION,SRD_SPECIES,PHB_2024_SPECIES,speciesTraitsForName,SRD_CLASSES,SRD_SUBCLASSES,PHB_2024_BACKGROUNDS,backgroundForId,classForName,classSkillRule,normalizeResources} from '../dist/character-rules.js';
import {CHARACTER_REST_VERSION,finishRest} from '../dist/character-rest.js';

test('SRD 5.2.1 character rules include all nine species and twelve classes',()=>{
  assert.equal(CHARACTER_RULES_VERSION,'dnd-2024-character-rules-v9');
  assert.equal(SRD_SPECIES.length,9);assert.equal(new Set(SRD_SPECIES.map(item=>item.id)).size,9);
  assert.equal(PHB_2024_SPECIES.length,10);assert.ok(PHB_2024_SPECIES.some(item=>item.id==='aasimar'));
  assert.ok(PHB_2024_SPECIES.every(item=>item.traitsText.length>0));assert.match(speciesTraitsForName('Aasimar'),/Celestial Revelation/);assert.match(speciesTraitsForName('elf'),/Fey Ancestry/);assert.equal(speciesTraitsForName('Custom folk'),'');
  assert.equal(SRD_CLASSES.length,12);assert.equal(new Set(SRD_CLASSES.map(item=>item.id)).size,12);
  assert.equal(SRD_SUBCLASSES.length,12);
  for(const item of SRD_CLASSES){assert.equal(classForName(item.id),item);assert.equal(classForName(item.label.split(' (')[0]),item);}
  assert.deepEqual(SRD_CLASSES.map(item=>classSkillRule(item.id).count),[2,3,2,2,2,2,2,3,4,2,2,2]);
  assert.equal(classSkillRule('Rogue').options.includes('sleight-of-hand'),true);
  assert.deepEqual(PHB_2024_BACKGROUNDS.map(item=>item.id),['acolyte','artisan','charlatan','criminal','entertainer','farmer','guard','guide','hermit','merchant','noble','sage','sailor','scribe','soldier','wayfarer']);
  assert.deepEqual(PHB_2024_BACKGROUNDS.map(item=>item.skillProficiencies),[
    ['insight','religion'],['investigation','persuasion'],['deception','sleight-of-hand'],['sleight-of-hand','stealth'],
    ['acrobatics','performance'],['animal-handling','nature'],['athletics','perception'],['stealth','survival'],
    ['medicine','religion'],['animal-handling','persuasion'],['history','persuasion'],['arcana','history'],
    ['acrobatics','perception'],['investigation','perception'],['athletics','intimidation'],['insight','stealth']
  ]);
  assert.deepEqual(PHB_2024_BACKGROUNDS.map(item=>item.abilityScores),[
    ['intelligence','wisdom','charisma'],['strength','dexterity','intelligence'],['dexterity','constitution','charisma'],['dexterity','constitution','intelligence'],
    ['strength','dexterity','charisma'],['strength','constitution','wisdom'],['strength','intelligence','wisdom'],['dexterity','constitution','wisdom'],
    ['constitution','wisdom','charisma'],['constitution','intelligence','charisma'],['strength','intelligence','charisma'],['constitution','intelligence','wisdom'],
    ['strength','dexterity','wisdom'],['dexterity','intelligence','wisdom'],['strength','dexterity','constitution'],['dexterity','wisdom','charisma']
  ]);
  assert.deepEqual(PHB_2024_BACKGROUNDS.map(item=>item.originFeat),['Magic Initiate (Cleric)','Crafter','Skilled','Alert','Musician','Tough','Alert','Magic Initiate (Druid)','Healer','Lucky','Skilled','Magic Initiate (Wizard)','Tavern Brawler','Skilled','Savage Attacker','Lucky']);
  assert.deepEqual(backgroundForId('soldier')?.skillProficiencies,['athletics','intimidation']);
  assert.deepEqual(backgroundForId('artisan')?.skillProficiencies,['investigation','persuasion']);
  assert.deepEqual(backgroundForId('wayfarer')?.skillProficiencies,['insight','stealth']);
  assert.equal(backgroundForId('invented'),null);
  assert.equal(classForName('invented'),null);
});

test('short rest spends Hit Dice, restores short-rest resources and preserves other state',()=>{
  assert.equal(CHARACTER_REST_VERSION,'character-rest-v1.1.0');
  const original={hp:4,maxHp:20,tempHp:2,constitution:14,hitDieSize:8,hitDiceRemaining:2,hitDiceTotal:2,exhaustion:2,deathSaves:'1 success',resources:[
    {id:'short',name:'Ki',current:0,maximum:2,recovery:'short'},
    {id:'long',name:'Spell slot',current:0,maximum:2,recovery:'long'},
    {id:'manual',name:'Rage',current:0,maximum:2,recovery:'manual'}
  ]};
  const {character,summary}=finishRest(original,'short',{hitDiceToSpend:1,random:()=>0.5});
  assert.equal(character.hp,11);assert.equal(character.hitDiceRemaining,1);
  assert.deepEqual(character.resources.map(item=>item.current),[2,0,0]);
  assert.equal(character.tempHp,2);assert.equal(character.exhaustion,2);assert.equal(character.deathSaves,'1 success');
  assert.match(summary,/Hit Dice/);assert.equal(original.hp,4);
  assert.throws(()=>finishRest(original,'short',{hitDiceToSpend:3}),/överstiger/);
});

test('long rest restores HP and eligible resources, recovers Hit Dice and clears rest state',()=>{
  const character={hp:1,maxHp:20,tempHp:5,hitDiceRemaining:1,hitDiceTotal:4,exhaustion:2,deathSaves:'2 failures',resources:[
    {id:'short',name:'Ki',current:0,maximum:2,recovery:'short'},
    {id:'long',name:'Spell slot',current:0,maximum:2,recovery:'long'},
    {id:'manual',name:'Rage',current:0,maximum:2,recovery:'manual'}
  ]};
  const {character:rested}=finishRest(character,'long');
  assert.equal(rested.hp,20);assert.equal(rested.tempHp,0);assert.equal(rested.hitDiceRemaining,3);
  assert.equal(rested.exhaustion,1);assert.equal(rested.deathSaves,'');
  assert.deepEqual(rested.resources.map(item=>item.current),[2,2,0]);
});

test('resource data is bounded and validated before save or transfer',()=>{
  const resource={id:'spell-slot-1',name:'Spell slot nivå 1',current:1,maximum:2,recovery:'long'};
  assert.deepEqual(normalizeResources([resource]),[resource]);
  assert.deepEqual(normalizeResources([{...resource,name:' '}]).map(item=>item.name),['Ny resurs']);
  for(const invalid of [[{...resource,current:3}],[{...resource,recovery:'weekly'}],Array.from({length:81},(_,i)=>({...resource,id:'r'+i}))])assert.throws(()=>normalizeResources(invalid));
});
