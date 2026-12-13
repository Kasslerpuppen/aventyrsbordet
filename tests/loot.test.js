import test from 'node:test';
import assert from 'node:assert/strict';
import {generateLoot,generateQuest,difficulty,LOOT_VERSION,levels,quests} from '../dist/loot-generator.js';
import {gift,parseGift,linkFor} from '../dist/loot-transfer.js';
import {receive,emptyDesk,debit,sentCard} from '../dist/loot-model.js';
import {characterDefaults} from '../dist/character-model.js';

const location=new URL('https://example.org/bord/?private=1');
const hero=()=>characterDefaults({id:crypto.randomUUID(),gp:10,name:'Mira',equipmentEntries:[{id:'one',name:'Älvklinga',quantity:2,weaponId:'dagger',weaponMagic:true,weaponModifier:2,weaponArtworkKey:'dagger',equipped:true,linkedAttackId:'private',secret:'hemligt'}]});

test('Fyra stridsnivåer och tre uppdragsstorlekar har sex profiler och giltigt loot',()=>{
 assert.deepEqual([1,2,5,12].map(n=>difficulty(1,n)),[0,1,2,3]);
 assert.throws(()=>generateLoot(1,0));
 for(const [build,profiles] of [...[1,2,5,12].map(n=>[p=>generateLoot(1,n,p),levels[difficulty(1,n)].profiles]),...[0,1,2].map(n=>[p=>generateQuest(n,p),quests[n].profiles])]){
  assert.equal(profiles.length,6);
  const chests=profiles.map((_,i)=>build(i));
  assert.equal(new Set(chests.map(c=>c.name)).size,6);
  for(const chest of chests){assert.equal(chest.version,LOOT_VERSION);gift({coins:chest.coins});for(const item of chest.items)gift({item});}
 }
 assert.equal(generateLoot(1,1,1,()=>0).items[0].name,'Rep (10 m)');
 assert.equal(generateLoot(1,1,2,()=>0).items[0].name,'Bryne');
 assert.ok(generateQuest(2,0).items.some(i=>i.weaponMagic&&i.weaponModifier>0));
 assert.ok(generateQuest(0).coins.gp<generateQuest(1).coins.gp);
});

test('Överföring innehåller bara vald mängd och hindrar lokal dubbelinlösen',()=>{
 const source=hero(),{character,value}=debit(source,{itemId:'one',quantity:1});
 assert.equal(source.equipmentEntries[0].quantity,2);assert.equal(character.equipmentEntries[0].quantity,1);
 const link=linkFor(value,location);assert.ok(link.startsWith('https://example.org/bord/?view=player#gift='));
 const incoming=parseGift(link);assert.ok(!JSON.stringify(incoming).includes('hemligt'));
 const {character:c,desk}=receive(character,emptyDesk(),incoming),item=c.equipmentEntries[1];
 assert.notEqual(item.id,'one');assert.deepEqual([item.name,item.weaponModifier,item.equipped,item.linkedAttackId,item.weaponArtworkKey],['Älvklinga',2,false,'','dagger']);
 assert.throws(()=>receive(hero(),desk,incoming),/redan/);
 assert.equal(debit(character,{itemId:'one',quantity:1}).character.equipmentEntries.length,0);
 assert.throws(()=>debit(character,{itemId:'one',quantity:2}));
});

test('Valörer valideras och delningsformatet avvisar blandade eller felversionerade kort',()=>{
 const c=hero();for(const gp of [0,-1,1.1,11,NaN])assert.throws(()=>debit(c,{coins:{gp}}));
 const value=gift({coins:{gp:7,sp:5}});assert.throws(()=>parseGift(linkFor({...value,version:'v2'},location)));
 assert.throws(()=>parseGift(linkFor({...value,item:c.equipmentEntries[0]},location)));
 assert.throws(()=>receive({...c,gp:999999999},emptyDesk(),value));assert.equal(receive(c,emptyDesk(),value).character.gp,17);
});
