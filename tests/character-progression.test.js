import test from 'node:test';
import assert from 'node:assert/strict';
import {characterDefaults,parseCharacter} from '../dist/character-sheet.js';
import {CHARACTER_PROGRESSION_VERSION,EXPERIENCE_THRESHOLDS,abilityModifier,experienceForLevel,levelForExperience,progressionSummary,proficiencyForLevel,savingThrowValues,skillValues} from '../dist/character-progression.js';
import {CHARACTER_ADVANCEMENT_VERSION,advancementOpportunities,asiLevelsForClass,expertiseSlotsForClass} from '../dist/character-advancement.js';

test('SRD XP thresholds determine level and proficiency, including deleveling',()=>{
  assert.equal(CHARACTER_PROGRESSION_VERSION,'dnd-2024-character-progression-v10');
  assert.deepEqual(EXPERIENCE_THRESHOLDS,[0,300,900,2700,6500,14000,23000,34000,48000,64000,85000,100000,120000,140000,165000,195000,225000,265000,305000,355000]);
  assert.equal(levelForExperience(299),1);assert.equal(levelForExperience(300),2);assert.equal(levelForExperience(355000),20);
  assert.equal(proficiencyForLevel(1),2);assert.equal(proficiencyForLevel(5),3);assert.equal(proficiencyForLevel(17),6);
  assert.equal(experienceForLevel(4),2700);assert.deepEqual(progressionSummary({experiencePoints:899}),{level:2,current:300,next:900,remaining:1,progress:599/6});
  const hero=characterDefaults({name:'Test',className:'Fighter',classSkillProficiencies:['athletics','perception']});
  const advanced=parseCharacter({experiencePoints:'300',hp:String(hero.hp)},hero);assert.equal(advanced.level,2);assert.equal(advanced.hitDiceTotal,2);assert.equal(advanced.hitDiceRemaining,2);assert.equal(advanced.maxHp,16);assert.equal(advanced.hp,advanced.maxHp);
  const undone=parseCharacter({experiencePoints:'0',hp:String(advanced.hp)},advanced);assert.equal(undone.level,1);assert.equal(undone.maxHp,10);assert.equal(undone.hp,10);
});

test('class level choices are capped and ability increases apply and reverse with XP',()=>{
  assert.equal(CHARACTER_ADVANCEMENT_VERSION,'srd-5.2.1-class-advancement-v3');
  assert.deepEqual(asiLevelsForClass('Fighter'),[4,6,8,12,14,16]);
  assert.deepEqual(asiLevelsForClass('Rogue'),[4,8,10,12,16]);
  assert.deepEqual(expertiseSlotsForClass('Rogue',6),[{level:1,count:2},{level:6,count:2}]);
  assert.deepEqual(expertiseSlotsForClass('Bard',9),[{level:2,count:2},{level:9,count:2}]);
  assert.deepEqual(expertiseSlotsForClass('Ranger',9),[{level:2,count:1},{level:9,count:2}]);
  assert.deepEqual(expertiseSlotsForClass('Wizard',2),[{level:2,count:1}]);
  assert.deepEqual(advancementOpportunities('Wizard',3),[]);
  assert.deepEqual(advancementOpportunities('Wizard',20),[
    {level:4,type:'asi'},{level:8,type:'asi'},{level:12,type:'asi'},{level:16,type:'asi'},{level:19,type:'epic-boon'}
  ]);
  const hero=characterDefaults({name:'Test',className:'Fighter',strength:16,experiencePoints:2700,classSkillProficiencies:['athletics','perception'],advancementChoices:[{level:4,choice:'asi',scores:{strength:2}}]});
  assert.equal(hero.level,4);assert.equal(hero.strength,18);assert.equal(hero.baseAbilityScores.strength,16);
  const undone=parseCharacter({experiencePoints:'0',strength:'16',hp:String(hero.hp)},hero);
  assert.equal(undone.level,1);assert.equal(undone.strength,16);assert.equal(undone.advancementChoices.length,1);
  assert.throws(()=>characterDefaults({name:'Test',className:'Fighter',strength:19,advancementChoices:[{level:4,choice:'asi',scores:{strength:2}}]}),/över 20/);
  assert.throws(()=>parseCharacter({name:'Test',className:'Wizard',experiencePoints:'0',advancementChoices:JSON.stringify([{level:1,choice:'feat',featName:'Extra'}])}),/nivåval/);
  assert.throws(()=>parseCharacter({name:'Test',className:'Fighter',classSkillProficiencies:JSON.stringify(['athletics'])}),/Välj 2 färdigheter/);
  assert.throws(()=>parseCharacter({name:'Test',className:'Wizard',classSkillProficiencies:JSON.stringify(['arcana','history']),expertiseChoices:JSON.stringify([{level:1,skills:['arcana']}])}),/expertis/);
});

test('SRD background choices grant their fixed skills and custom backgrounds allow two selections',()=>{
  const sage=characterDefaults({name:'Test',className:'Wizard',backgroundId:'sage',classSkillProficiencies:['investigation','medicine']});
  assert.deepEqual(sage.backgroundSkillProficiencies,['arcana','history']);
  assert.deepEqual(sage.skillProficiencies,['investigation','medicine','arcana','history']);
  const custom=parseCharacter({name:'Test',className:'Fighter',classSkillProficiencies:JSON.stringify(['athletics','perception']),backgroundId:'custom',backgroundName:'Sjöfarare',backgroundSkillProficiencies:JSON.stringify(['insight','survival'])});
  assert.deepEqual(custom.backgroundSkillProficiencies,['insight','survival']);
  assert.equal(custom.backgroundName,'Sjöfarare');
  assert.throws(()=>characterDefaults({name:'Test',className:'Wizard',backgroundId:'sage',classSkillProficiencies:['arcana','history']}),/endast en gång/);
});

test('2024 background ability choices, origin feats and supported feat bonuses are applied and reversible',()=>{
  const alert=characterDefaults({name:'Test',className:'Fighter',backgroundId:'guard',dexterity:14,classSkillProficiencies:['intimidation','insight']});
  assert.deepEqual(alert.backgroundAbilityChoice,{mode:'three-one',abilities:['strength','intelligence','wisdom'],plus2:'',plus1:''});
  assert.equal(alert.backgroundFeat,'Alert');assert.equal(alert.strength,11);assert.equal(alert.intelligence,11);assert.equal(alert.dexterity,14);
  assert.equal(alert.initiative,4); // DEX +2 and proficiency +2 from Alert.
  const custom=parseCharacter({name:'Test',className:'Fighter',backgroundId:'soldier',backgroundAbilityChoice:JSON.stringify({mode:'two-one',plus2:'strength',plus1:'constitution'}),classSkillProficiencies:JSON.stringify(['insight','perception'])});
  assert.equal(custom.strength,12);assert.equal(custom.constitution,11);assert.equal(custom.backgroundFeat,'Savage Attacker');
  const farmer=characterDefaults({name:'Test',className:'Fighter',backgroundId:'farmer',experiencePoints:300,classSkillProficiencies:['athletics','perception']});
  assert.equal(farmer.backgroundFeat,'Tough');assert.equal(farmer.maxHp,20);
  const undone=parseCharacter({experiencePoints:'0',hp:String(farmer.hp)},farmer);assert.equal(undone.level,1);assert.equal(undone.maxHp,12);
  assert.throws(()=>characterDefaults({name:'Test',className:'Wizard',backgroundId:'sage',intelligence:20}),/över 20/);
});

test('class, ability, species and equipment choices recalculate rules fields',()=>{
  const hero=characterDefaults({name:'Test',className:'Wizard',ancestry:'Goliat (Goliath)',strength:14,dexterity:16,constitution:14,intelligence:18,wisdom:12,charisma:8,experiencePoints:6500,armorId:'unarmored',classSkillProficiencies:['arcana','history'],expertiseChoices:[{level:2,skills:['arcana']}],advancementChoices:[{level:4,choice:'feat',featName:'Alert'}]});
  assert.equal(hero.level,5);assert.equal(hero.proficiency,3);assert.equal(hero.speed,35);assert.equal(hero.initiative,3);
  assert.equal(hero.maxHp,32);assert.equal(hero.hitDieSize,6);assert.equal(hero.ac,13);assert.equal(hero.spellAttack,7);assert.equal(hero.spellSaveDc,15);
  assert.equal(abilityModifier(9),-1);assert.equal(abilityModifier(18),4);
  assert.deepEqual(savingThrowValues(hero).filter(item=>item.proficient).map(item=>item.ability),['intelligence','wisdom']);
  assert.deepEqual(skillValues(hero).find(item=>item.id==='arcana'),{id:'arcana',label:'Arkana',ability:'intelligence',proficient:true,expertise:true,baseBonus:10,equipmentBonus:0,bonus:10});
  const armored=parseCharacter({armorId:'half-plate',shieldEquipped:'true'},hero);assert.equal(armored.ac,19);
  const barbarian=parseCharacter({className:'Barbarian',classSkillProficiencies:JSON.stringify(['athletics','survival']),expertiseChoices:'[]',armorId:'unarmored',shieldEquipped:'false',constitution:'16',wisdom:'12',dexterity:'14',experiencePoints:'0',hp:String(armored.hp)},armored);
  assert.equal(barbarian.ac,15);assert.equal(barbarian.hitDieSize,12);assert.equal(barbarian.spellAttack,0);assert.equal(barbarian.spellSaveDc,0);
  assert.equal(parseCharacter({shieldEquipped:'true'},barbarian).ac,17);
  assert.equal(characterDefaults({name:'Test',ancestry:'Aasimar'}).speed,30);
});

test('an omitted character name gets an editable default and derived fields cannot be overridden',()=>{
  assert.equal(parseCharacter({name:'  ',experiencePoints:'300',proficiency:'20',initiative:'10'}).name,'Ny rollperson');
  const result=parseCharacter({name:'Test',classSkillProficiencies:JSON.stringify(['athletics','perception']),advancementChoices:JSON.stringify([{level:4,choice:'asi',scores:{strength:2}}]),experiencePoints:'6500',proficiency:'20',maxHp:'9999',initiative:'-9',spellSaveDc:'99'}, {className:'Fighter',constitution:12});
  assert.equal(result.level,5);assert.equal(result.proficiency,3);assert.equal(result.maxHp,39);assert.equal(result.initiative,0);assert.equal(result.spellSaveDc,0);
  const custom=parseCharacter({name:'Test',className:'Egen klass',experiencePoints:'300',maxHp:'17',hitDieSize:'10',speed:'40',wisdom:'14',spellcastingAbility:'Wisdom'},{});
  assert.equal(custom.level,2);assert.equal(custom.maxHp,17);assert.equal(custom.hitDieSize,10);assert.equal(custom.speed,40);assert.equal(custom.spellAttack,4);assert.equal(custom.spellSaveDc,12);
});

test('manual calculation mode preserves homebrew values instead of applying SRD automation',()=>{
  const manual=parseCharacter({calculationMode:'manual',className:'Hexblade Homebrew',backgroundId:'custom',level:'37',experiencePoints:'300',proficiency:'9',ac:'31',initiative:'12',hp:'42',maxHp:'80',speed:'55',hitDiceTotal:'37',hitDiceRemaining:'22',hitDieSize:'20',strength:'24',dexterity:'18',constitution:'21',intelligence:'16',wisdom:'14',charisma:'27',armorId:'Obsidian plate',spellcastingAbility:'Charisma',spellAttack:'15',spellSaveDc:'23',manualSkillBonuses:{arcana:12,stealth:-2},manualSaveBonuses:{charisma:14}});
  assert.equal(manual.level,37);assert.equal(manual.proficiency,9);assert.equal(manual.ac,31);assert.equal(manual.maxHp,80);assert.equal(manual.hitDieSize,20);assert.equal(manual.strength,24);assert.equal(manual.spellAttack,15);assert.equal(manual.manualSkillBonuses.arcana,12);assert.equal(manual.manualSaveBonuses.charisma,14);
  const reopened=parseCharacter(manual,manual);assert.equal(reopened.level,37);assert.equal(reopened.ac,31);assert.equal(reopened.manualSkillBonuses.stealth,-2);
});
