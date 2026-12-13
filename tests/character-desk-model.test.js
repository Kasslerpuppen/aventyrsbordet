import test from 'node:test';
import assert from 'node:assert/strict';
import {characterDefaults} from '../dist/character-model.js';
import {deriveCharacter} from '../dist/character-progression.js';
import {characterDeskCards,CHARACTER_DESK_CARDS_VERSION} from '../dist/character-desk-model.js';

test('versioned player desk projection creates separate structured cards from character data only',()=>{
  const character=characterDefaults({id:'asa-1',name:'Åsa',portrait:'data:image/jpeg;base64,QQ==',attackEntries:[{id:'sword',source:'custom',name:'Långsvärd',ability:'strength',damageDice:'1d8',damageType:'slashing',proficient:true,attackAdjustment:0,damageAdjustment:0,normalRange:5,longRange:5,reach:5,addAbilityDamage:false,twoHanded:false,versatileDamage:''}],equipmentEntries:[{id:'rope',name:'Rep',quantity:2,weight:1,notes:''}],spellEntries:[{id:'light',name:'Ljus',level:0,prepared:true,range:'30 fot',notes:''}],featureEntries:[{id:'surge',name:'Arkan återhämtning',detail:'Återfå magi',uses:1,maximum:1,recovery:'long'}],resources:[{id:'mana',name:'Mana',current:4,maximum:4,recovery:'long'}],campaigns:['GM-kampanj']});
  const cards=characterDeskCards(character);
  assert.equal(CHARACTER_DESK_CARDS_VERSION,'character-desk-cards-v7');
  assert.deepEqual(cards.map(card=>card.type),['Person','Attack','Inventory','Purse','Spell','Feature','Resource']);
  assert.equal(cards[0].name,'Åsa');assert.equal(cards[0].portrait,'data:image/jpeg;base64,QQ==');
  assert.equal(cards[1].attack.damageDice,'1d8');
  assert.equal(cards[2].entries[0].quantity,2);
  assert.equal(cards[2].entries.length,1,'all inventory entries share a single desk card');
  assert.equal(cards[3].coins.gp,0);
  assert.equal(cards[4].record.name,'Ljus');
  assert.equal(cards[5].record.maximum,1);
  assert.equal(cards[6].record.name,'Mana');
  assert.doesNotMatch(JSON.stringify(cards),/GM-kampanj|campaigns/);
  assert.deepEqual(characterDeskCards(null),[]);
});

test('attack desk cards inherit editable weapon art and modifier from linked equipment',()=>{
  const image={contract:'aventyrsbordet.desk-image',version:1,dataUrl:'data:image/jpeg;base64,QQ==',width:1,height:1};
  const character=characterDefaults({id:'asa-weapon',name:'Åsa',attackEntries:[{id:'sword',source:'srd',name:'Långsvärd',weaponId:'longsword'}],equipmentEntries:[{id:'sword-item',name:'Långsvärd',category:'Utrustning',quantity:1,weight:3,equipmentSlot:'weapon',weaponId:'longsword',weaponArtworkKey:'long-sword',weaponImage:image,weaponModifier:2,weaponMagic:true,linkedAttackId:'sword',equipped:true}]});
  const attack=characterDeskCards(character).find(card=>card.type==='Attack');
  assert.equal(attack.attack.weaponArtworkKey,'long-sword');
  assert.deepEqual(attack.attack.weaponImage,image);
  assert.equal(attack.attack.weaponModifier,2);
  assert.equal(attack.attack.weaponMagic,true);
});

test('derived species spells appear as read-only spell cards and follow species choices',()=>{
  const highElf=deriveCharacter(characterDefaults({id:'elf-1',name:'Testalv',ancestry:'Alv (Elf)',speciesChoices:{lineage:'high-elf',spellAbility:'intelligence',cantrip:'mage-hand'}}));
  const cards=characterDeskCards(highElf),spells=cards.filter(card=>card.type==='Spell');
  assert.equal(spells.length,1);
  assert.equal(spells[0].name,'Mage Hand');
  assert.equal(spells[0].record.speciesSpell,true);
  assert.equal(spells[0].record.level,0);
  assert.match(spells[0].summary,/Artens besvärjelse/);
  assert.equal(spells[0].record.spellAbility,'intelligence');

  const noChoice=deriveCharacter(characterDefaults({id:'elf-2',name:'Testalv två',ancestry:'Alv (Elf)',speciesChoices:{lineage:'high-elf',spellAbility:'intelligence'}}));
  assert.deepEqual(noChoice.speciesSpells,[],'an omitted cantrip must not silently become Prestidigitation');
  assert.deepEqual(characterDeskCards(noChoice).filter(card=>card.type==='Spell'),[]);

  const leveled=deriveCharacter(characterDefaults({id:'elf-3',name:'Testalv tre',ancestry:'Alv (Elf)',experiencePoints:900,speciesChoices:{lineage:'high-elf',spellAbility:'intelligence',cantrip:'mage-hand'}}));
  assert.deepEqual(characterDeskCards(leveled).filter(card=>card.type==='Spell').map(card=>card.name),['Mage Hand','Detect Magic']);
  const drow=deriveCharacter({...highElf,speciesChoices:{lineage:'drow',spellAbility:'wisdom'}});
  assert.deepEqual(characterDeskCards(drow).filter(card=>card.type==='Spell').map(card=>card.name),['Dancing Lights']);
});

test('every configured species spell is present in the desk spell projection',()=>{
  const cases=[
    ['Alv (Elf)',{lineage:'drow'}],['Alv (Elf)',{lineage:'high-elf',spellAbility:'intelligence',cantrip:'light'}],['Alv (Elf)',{lineage:'wood-elf'}],
    ['Gnom (Gnome)',{lineage:'forest-gnome'}],['Gnom (Gnome)',{lineage:'rock-gnome'}],
    ['Tiefling',{lineage:'abyssal',spellAbility:'charisma'}],['Tiefling',{lineage:'chthonic',spellAbility:'charisma'}],['Tiefling',{lineage:'infernal',spellAbility:'charisma'}],
    ['Aasimar',{}]
  ];
  for(const [index,[ancestry,speciesChoices]] of cases.entries()){
    const character=deriveCharacter(characterDefaults({id:`species-${index}`,name:`Species ${index}`,ancestry,speciesChoices}));
    const projected=characterDeskCards(character).filter(card=>card.type==='Spell'&&card.record.speciesSpell).map(card=>card.name);
    assert.deepEqual(projected,character.speciesSpells.map(spell=>spell.name),`${ancestry} ${JSON.stringify(speciesChoices)}`);
  }
});
