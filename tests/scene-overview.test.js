import test from 'node:test';
import assert from 'node:assert/strict';
import {sceneOverviewFor,SCENE_OVERVIEW_VERSION} from '../dist/scene-overview.js';

test('scene overview projects the full scene content without adventure text or actions',()=>{
 const entry={id:'scene',type:'Scen',name:'Bron',parent:'adventure',scene:{opening:'Läs högt.\nEn andra rad.',stakes:'Bron rasar.',paths:'Prata\nKlättra',notes:'Ledtråd: Märket.\n\nAtt spela på: Vakten.',outcome:'Vakterna ger sig.',alternativeOpening:{read:'En annan ankomst.',assignment:'Hitta vägen.'}}},before=structuredClone(entry),overview=sceneOverviewFor(entry);
 assert.equal(SCENE_OVERVIEW_VERSION,'1.0.0');assert.equal(overview.type,'Scenöversikt');assert.equal(overview.sceneId,'scene');assert.equal(overview.name,'Bron');assert.equal(overview.sections.length,7);assert.equal(overview.sections[0].title,'Läs högt för spelarna');assert.equal(overview.sections[0].text,entry.scene.opening);assert.equal(overview.sections.find(section=>section.title==='Ledtrådar och spelledarstöd').text,entry.scene.notes);assert.deepEqual(entry,before);assert.equal(overview.actions,undefined);assert.equal(overview.adventureId,undefined);
});
test('scene overview handles legacy and empty scenes without inventing content',()=>{
 assert.equal(sceneOverviewFor({id:'s',type:'Scen',name:'Scen',note:'Äldre uppläsning.'}).sections[0].text,'Äldre uppläsning.');assert.deepEqual(sceneOverviewFor({id:'s',type:'Scen',name:'Tom',scene:{opening:'',notes:'  '}}).sections,[]);assert.equal(sceneOverviewFor({type:'Äventyr'}),null);
});
