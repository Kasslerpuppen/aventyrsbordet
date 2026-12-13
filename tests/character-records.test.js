import test from 'node:test';
import assert from 'node:assert/strict';
import {characterDefaults,parseCharacter} from '../dist/character-model.js';
import {recordEditorMarkup,normalizeRecords} from '../dist/character-records.js';
import {combatAttacksForCharacter} from '../dist/character-attacks.js';
import {WEAPON_ARTWORKS} from '../dist/weapon-artwork.js';

test('features, equipment and spells stay structured across parse, save and reopen',()=>{
 const input={name:'Åsa',resources:JSON.stringify([{id:'mana',name:'Mana',current:4,maximum:4,recovery:'long'}]),featureEntries:JSON.stringify([{id:'arcane',name:'Arkan återhämtning',detail:'Återfå nivåer.',uses:1,maximum:1,recovery:'long'}]),equipmentEntries:JSON.stringify([{id:'sword',name:'Långsvärd',quantity:1,weight:3,notes:'Mångsidig'}]),spellEntries:JSON.stringify([{id:'light',name:'Ljus',level:0,prepared:true,range:'Beröring',notes:'V,S',resourceId:''},{id:'bolt',name:'Magisk stråle',level:1,damage:'2d6',damageType:'fire',resourceId:'mana'}])};
 const created=parseCharacter(input),reopened=parseCharacter(JSON.parse(JSON.stringify(created)));
 assert.deepEqual(reopened.featureEntries,created.featureEntries);assert.deepEqual(reopened.equipmentEntries,created.equipmentEntries);assert.deepEqual(reopened.spellEntries,created.spellEntries);
 assert.equal(reopened.equipmentEntries[0].category,'Utrustning','older entries acquire a default inventory group');
 assert.match(recordEditorMarkup('features',reopened.featureEntries),/Arkan återhämtning/);
 const equipmentForm=recordEditorMarkup('equipment',reopened.equipmentEntries);assert.doesNotMatch(equipmentForm,/class="inventory-edit-group"><h4>Mat/,'empty inventory categories stay hidden');assert.match(equipmentForm,/data-inventory-category="Magi"/,'the SRD catalog is grouped with inventory');assert.match(equipmentForm,/data-category="Utrustning" aria-label="Lägg till föremål i Utrustning"/,'each category has a local add button');assert.match(equipmentForm,/class="equipment-item-remove"[^>]*>×/,'every row has a visible remove button');assert.match(equipmentForm,/class="equipment-item-details"/,'item details start collapsed to keep long inventories compact');assert.doesNotMatch(equipmentForm,/utrustning 1/i,'the item name is not repeated in a generic legend');assert.doesNotMatch(equipmentForm,/data-record-key="category"/);
 const emptyEquipment=recordEditorMarkup('equipment',[]);assert.match(emptyEquipment,/data-inventory-category="Utrustning"/);assert.match(emptyEquipment,/data-add-equipment-list/,'additional category lists can be created on demand');assert.doesNotMatch(emptyEquipment,/class="inventory-edit-group"><h4>Mat/,'an empty inventory shows one category instead of empty cards for every category');
 const spellForm=recordEditorMarkup('spells',reopened.spellEntries,{resources:reopened.resources,spellPoints:{current:3,maximum:5}});assert.match(spellForm,/Spell points · 3\/5/);assert.match(spellForm,/Mana · 4\/4/);assert.match(spellForm,/data-record-key="damage"/);assert.match(spellForm,/data-record-key="damageType"/);assert.match(spellForm,/data-record-key="spellPointCost"/);assert.equal(reopened.spellEntries[1].damageType,'fire');
 assert.equal(reopened.spellEntries[1].resourceId,'mana');
 assert.equal(reopened.spellEntries[1].spellPointCost,1,'legacy leveled spells receive a default editable point cost');
 assert.equal(reopened.spellEntries[0].attackType,'other','legacy spell records default to non-attack');
 assert.equal(combatAttacksForCharacter(reopened).find(attack=>attack.name==='Magisk stråle').damageType,'fire');
 assert.match(spellForm,/Besvärjelseattack/);assert.match(spellForm,/data-record-key="attackType"/);
});
test('weapon editor exposes categorized SRD and original catalogs plus every supplied artwork',()=>{
 const html=recordEditorMarkup('equipment',[{id:'sword',name:'Långsvärd',category:'Utrustning',equipmentSlot:'weapon',weaponId:'longsword'}]);assert.match(html,/Enkla · närstrid/);assert.match(html,/Krigs · distans/);assert.match(html,/Äventyrsbordet · närstrid/);assert.match(html,/SRD-attribution/);
 for(const artwork of WEAPON_ARTWORKS)assert.ok(html.includes(`value="${artwork.key}"`),artwork.key);
 assert.match(html,/data-weapon-image/);assert.match(html,/Vapenförstärkning/);
});
test('structured rows default blank names and still validate counts, recovery labels and duplicate IDs',()=>{
 const nameless=normalizeRecords('features',[{id:'draft',name:' ',uses:0,maximum:0,recovery:'manual'}]);assert.equal(nameless[0].name,'Ny förmåga');assert.equal(nameless[0].id,'draft');
 assert.match(recordEditorMarkup('features',[{id:'draft',name:'',detail:'',uses:0,maximum:0,recovery:'manual'}]),/data-record-key="name"/);
 assert.throws(()=>normalizeRecords('features',[{id:'a',name:'X',uses:2,maximum:1,recovery:'short'}]));
 assert.throws(()=>normalizeRecords('features',[{id:'a',name:'X',uses:0,maximum:1,recovery:'yearly'}]));
 assert.throws(()=>normalizeRecords('equipment',[{id:'same',name:'A',quantity:1},{id:'same',name:'B',quantity:1}]));
 assert.throws(()=>parseCharacter({name:'Åsa',spellEntries:'{broken'}));
});
