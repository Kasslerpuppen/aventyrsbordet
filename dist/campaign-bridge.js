// CampaignBridge 1.1.0 — generator output to GUI campaign items.

window.avbordGeneratorHost={
 addAdventure(out){
  const a=out.adventure, idMap=new Map(), peopleByKey={};
  const resolve=text=>String(text??'');
  const actParent=parentFor('Äventyr');
  const adventure={id:newId(),type:'Äventyr',name:a.title,note:[resolve(a.hook),resolve(a.stakes)?'Insatser: '+resolve(a.stakes):'',resolve(a.secret)?'Spelledarhemlighet: '+resolve(a.secret):''].filter(Boolean).join('\n\n'),parent:actParent,generatedScenario:{...a.generatedScenario,contract:a.scenario.schema},generatedAdventure:structuredClone(a.scenario)};
  campaignDraft.items.push(adventure);
  for(const npc of out.npcs){const id=newId();idMap.set(npc.id,id);const item={id,type:'Person',parent:null,name:npc.name,tags:[...(npc.tags||[])],ancestry:npc.ancestry,profession:npc.profession,appearance:npc.appearance,voice:npc.voice,manner:npc.manner,line:npc.line,goal:npc.goal,pressure:npc.pressure,secret:npc.secret,notes:npc.notes||'',cardTraits:{knows:!!npc.secret,recruit:false},generatedRole:npc.role||''};campaignDraft.items.push(item);for(const slot of a.cast.filter(x=>x.npcId===npc.id))peopleByKey[slot.key]=item}
  for(const place of out.places){const id=newId();idMap.set(place.id,id);campaignDraft.items.push({id,type:'Plats',parent:null,name:place.name,note:place.description||place.use||'',placeData:{kind:place.kind,description:place.description,use:place.use,placeContext:place.placeContext,businesses:place.businesses,staff:place.staff}})}
  const opening=a.scenario?.['öppning']??{},openingRead=resolve(opening['läs högt']||a.hook),openingPlaceId=idMap.get(opening.plats?.id);
  const openingScene={id:newId(),type:'Scen',name:'Öppning · '+a.title,parent:adventure.id,note:openingRead,scene:{opening:openingRead,stakes:resolve(a.stakes),notes:resolve(opening.uppdrag),outcome:'',paths:resolve(opening.uppdrag),links:openingPlaceId?[openingPlaceId]:[],media:[],openingScene:true,generatedSupport:{read:openingRead,clue:resolve(opening.uppdrag),challenge:resolve(a.stakes)}}};
  campaignDraft.items.push(openingScene);
  for(const source of a.scenes){const resolvedTitle=resolve(source.title),resolvedRead=resolve(source.read),resolvedText=resolve(source.text),scene={id:newId(),type:'Scen',name:resolvedTitle,parent:adventure.id,note:resolvedText,scene:{opening:resolvedRead,stakes:resolve(a.stakes),notes:resolve(source.challenge),outcome:'',paths:[resolve(source.text),resolve(source.clue),resolve(source.challenge)].filter(Boolean).join('\n'),links:[],media:[],generatedSupport:{read:resolvedRead,clue:resolve(source.clue),challenge:resolve(source.challenge)}}};const placeId=idMap.get(source.placeId);if(placeId)scene.scene.links.push(placeId);for(const key of source.npcSlots||[]){const person=peopleByKey[key];if(person&&!scene.scene.links.includes(person.id))scene.scene.links.push(person.id)}campaignDraft.items.push(scene);openingScene.scene.links.push(scene.id)}
  const typed=structuredClone(a.scenario);
  const remapPlace=place=>{if(place?.id&&idMap.has(place.id))place.id=idMap.get(place.id)};
  remapPlace(typed['öppning']?.plats);
  for(const scene of typed.scener??[])remapPlace(scene.plats);
  const generatedPerson=typed.bakgrund?.fakta?.person;
  if(generatedPerson?.generatorId&&idMap.has(generatedPerson.generatorId))generatedPerson.generatorId=idMap.get(generatedPerson.generatorId);
  adventure.generatedAdventure=typed;
  adventure.openingSceneId=openingScene.id;
  const backgroundCard={id:newId(),type:'Äventyrsbakgrund',name:'Bakgrund · '+a.title,parent:null,adventureId:adventure.id,openingSceneId:openingScene.id,contract:'aventyrsbordet.adventure-background',version:'1.0.0',background:{title:typed.bakgrund?.titel||a.title,realm:typed.rike?.namn||a.terrain,format:typed.generator?.format||'protector',parts:structuredClone(typed.bakgrund?.delar||[])}};
  adventure.backgroundCardId=backgroundCard.id;campaignDraft.items.push(backgroundCard);
  campaignDraft.selected=adventure.id;saveCampaign();visitDesk('root');showToast('Äventyret lades till i kampanjen.');
 },
 addPerson(npc){const item={id:newId(),type:'Person',parent:null,name:npc.name,tags:[...(npc.tags||[])],ancestry:npc.ancestry,profession:npc.profession,appearance:npc.appearance,voice:npc.voice,manner:npc.manner,line:npc.line,goal:npc.goal,pressure:npc.pressure,secret:npc.secret,notes:npc.notes||'',cardTraits:{knows:!!npc.secret,recruit:false}};campaignDraft.items.push(item);saveCampaign();selectItem(item.id);showToast('Personen lades till.');},
 addPlace(result){const p=result.root,item={id:newId(),type:'Plats',parent:null,name:p.name,note:p.description||'',placeData:{kind:p.type,description:p.description,use:p.operations?.services?.join(', '),population:p.population,businesses:result.children.map(c=>({name:c.name,type:c.type,operations:c.operations,staff:c.staff})),staff:p.staff}};campaignDraft.items.push(item);saveCampaign();selectItem(item.id);showToast('Platsen lades till.');}
};

