import {realms as scenarioRealms} from './scenario-content-v20.js';
export const contract={id:'aventyrsbordet.adventure',version:'2.0.0'};
export const generator={id:'textgenerator-multiformat',version:'20.0.0',dependencies:{text:'Textgenerator multiformat V20',place:'PlaceEngine 0.3',npc:'NPC-generator 0.11.0'}};
export function validScenario(adventure,allowedPlaces=new Set()){
  const payload=adventure?.scenario;
  if(!payload||payload.schema?.id!==contract.id||payload.generator?.id!==generator.id||![[contract.version,generator.version],['1.0.0','19.0.0']].some(([schema,engine])=>payload.schema.version===schema&&payload.generator.version===engine))return false;
  if(!payload.grundhistoria||typeof payload.grundhistoria.id!=='string'||typeof payload.grundhistoria.namn!=='string')return false;
  if(!payload.rike||!Object.hasOwn(scenarioRealms,payload.rike.id)||typeof payload.rike.namn!=='string')return false;
  if(!Array.isArray(payload.scener))return false;
  if(!payload.bakgrund||!Array.isArray(payload.bakgrund.delar)||payload.bakgrund.delar.length<3||!payload.bakgrund.fakta?.person)return false;
  const placeIds=[payload['öppning']?.plats?.id,...(payload.scener??[]).map(scene=>scene.plats?.id)];
  if(placeIds.some(id=>typeof id!=='string'||!allowedPlaces.has(id)))return false;
  return typeof payload['öppning']?.['läs högt']==='string'&&typeof payload['öppning']?.uppdrag==='string'
    &&typeof payload.misslyckande==='string'&&payload.scener.length>0
    &&payload.scener.every(scene=>typeof scene.id==='string'&&typeof scene.title==='string'&&typeof scene['läs högt']==='string'&&typeof scene.handling==='string')
    &&typeof payload.slutmal?.mal==='string'&&typeof payload.slutmal?.beloning==='string'&&typeof payload.slutmal?.fortsattning==='string'
    &&Array.isArray(adventure.cast)&&adventure.cast.some(slot=>slot.key===payload.bakgrund.fakta.person.id);
}
