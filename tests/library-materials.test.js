import test from 'node:test';
import assert from 'node:assert/strict';
import {withoutLibraryMaterial} from '../dist/library-materials.js';

test('library item removal cleans scene references and all placements without touching other records',()=>{
 const campaign={selected:'image',items:[{id:'image',type:'Bild'},{id:'keep',type:'Bild'},{id:'scene',type:'Scen',scene:{media:['image','keep'],links:['image','keep']}}],layouts:{root:{extra:['image','keep'],hidden:['image'],positions:{image:[2,3],keep:[4,5]},folds:{image:true}},scene:{extra:['image']}}};
 const before=structuredClone(campaign),result=withoutLibraryMaterial(campaign,'image');assert.deepEqual(campaign,before);assert.equal(result.items.length,2);assert.deepEqual(result.items[1].scene,{media:['keep'],links:['keep']});assert.deepEqual(result.layouts.root,{extra:['keep'],hidden:[],positions:{keep:[4,5]},folds:{}});assert.deepEqual(result.layouts.scene.extra,[]);assert.equal(result.selected,null);assert.throws(()=>withoutLibraryMaterial(campaign,'scene'));
});
test('deleting a map template cleans its desk card but preserves saved combat maps',()=>{
 const session={id:'session',type:'Strid',combatState:{map:{templateId:'map',terrain:{'1,1':'wall'},backgroundImage:'saved-snapshot'}}};
 const campaign={items:[session],combatMaps:[{id:'map'},{id:'keep'}],layouts:{scene:{extra:['combat-map-map','other'],positions:{'combat-map-map':[1,1]},folds:{'combat-map-map':true}}}};
 const result=withoutLibraryMaterial(campaign,'map',{kind:'combat-map'});assert.deepEqual(result.items[0],session);assert.deepEqual(result.combatMaps,[{id:'keep'}]);assert.deepEqual(result.layouts.scene,{extra:['other'],positions:{},folds:{}});assert.throws(()=>withoutLibraryMaterial(campaign,'missing',{kind:'combat-map'}));
});
