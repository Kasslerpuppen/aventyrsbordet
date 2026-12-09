import test from 'node:test';
import assert from 'node:assert/strict';
import {characterDefaults,parseCharacter} from '../dist/character-model.js';
import {recordEditorMarkup,normalizeRecords} from '../dist/character-records.js';

test('features, equipment and spells stay structured across parse, save and reopen',()=>{
 const input={name:'Åsa',featureEntries:JSON.stringify([{id:'arcane',name:'Arkan återhämtning',detail:'Återfå nivåer.',uses:1,maximum:1,recovery:'long'}]),equipmentEntries:JSON.stringify([{id:'sword',name:'Långsvärd',quantity:1,weight:3,notes:'Mångsidig'}]),spellEntries:JSON.stringify([{id:'light',name:'Ljus',level:0,prepared:true,range:'Beröring',notes:'V,S'}])};
 const created=parseCharacter(input),reopened=parseCharacter(JSON.parse(JSON.stringify(created)));
 assert.deepEqual(reopened.featureEntries,created.featureEntries);assert.deepEqual(reopened.equipmentEntries,created.equipmentEntries);assert.deepEqual(reopened.spellEntries,created.spellEntries);
 assert.match(recordEditorMarkup('features',reopened.featureEntries),/Arkan återhämtning/);
});
test('structured rows reject malformed names, counts, recovery labels and duplicate IDs',()=>{
 assert.throws(()=>normalizeRecords('features',[{name:' ',uses:0,maximum:0,recovery:'manual'}]));
 assert.match(recordEditorMarkup('features',[{id:'draft',name:'',detail:'',uses:0,maximum:0,recovery:'manual'}]),/data-record-key="name"/);
 assert.throws(()=>normalizeRecords('features',[{id:'a',name:'X',uses:2,maximum:1,recovery:'short'}]));
 assert.throws(()=>normalizeRecords('features',[{id:'a',name:'X',uses:0,maximum:1,recovery:'yearly'}]));
 assert.throws(()=>normalizeRecords('equipment',[{id:'same',name:'A',quantity:1},{id:'same',name:'B',quantity:1}]));
 assert.throws(()=>parseCharacter({name:'Åsa',spellEntries:'{broken'}));
});
