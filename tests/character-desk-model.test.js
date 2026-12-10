import test from 'node:test';
import assert from 'node:assert/strict';
import {characterDefaults} from '../dist/character-model.js';
import {characterDeskCards,CHARACTER_DESK_CARDS_VERSION} from '../dist/character-desk-model.js';

test('versioned player desk projection creates separate structured cards from character data only',()=>{
  const character=characterDefaults({id:'asa-1',name:'Åsa',portrait:'data:image/jpeg;base64,QQ==',attackEntries:[{id:'sword',source:'custom',name:'Långsvärd',ability:'strength',damageDice:'1d8',damageType:'slashing',proficient:true,attackAdjustment:0,damageAdjustment:0,normalRange:5,longRange:5,reach:5,addAbilityDamage:false,twoHanded:false,versatileDamage:''}],equipmentEntries:[{id:'rope',name:'Rep',quantity:2,weight:1,notes:''}],spellEntries:[{id:'light',name:'Ljus',level:0,prepared:true,range:'30 fot',notes:''}],featureEntries:[{id:'surge',name:'Arkan återhämtning',detail:'Återfå magi',uses:1,maximum:1,recovery:'long'}],resources:[{id:'mana',name:'Mana',current:4,maximum:4,recovery:'long'}],campaigns:['GM-kampanj']});
  const cards=characterDeskCards(character);
  assert.equal(CHARACTER_DESK_CARDS_VERSION,'character-desk-cards-v4');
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
