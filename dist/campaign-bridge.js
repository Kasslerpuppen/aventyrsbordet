// CampaignBridge 1.4.0 — generator output to editable GUI campaign items.

function generatedSceneNotes(clue,situation,context=''){
 return [[clue,'Ledtråd'],[situation,'Att spela på'],[context,'Scenstöd']].filter(([text])=>String(text??'').trim()).map(([text,label])=>label+': '+text).join('\n\n');
}
function editablePaths(handling){
 const text=String(handling??'');
 const choices=text.match(/(?:Rollpersonerna|De) kan\s+([\s\S]*?)(?=\.?\s*(?:Då händer detta:|Om de lyckas:|Framgång:?|Om de misslyckas:|Misslyckande:?|Bakslag:?|$))/i);
 return (choices?.[1]??text).trim().replace(/[.!?…]+$/,'');
}
function remainingSceneContext(handling,situation,success,failure){
 let text=String(handling??'');
 for(const value of [situation,success,failure])if(String(value??'').trim())text=text.split(String(value)).join(' ');
 text=text.replace(/(?:Rollpersonerna|De) kan\s+[\s\S]*?(?=\.?\s*(?:Då händer detta:|Om de lyckas:|Framgång:?|Om de misslyckas:|Misslyckande:?|Bakslag:?|$))/i,' ');
 text=text.replace(/(?:Situationen kräver ett val:|Vid .*? möter rollpersonerna följande:)\s*/i,' ')
  .replace(/(?:Då händer detta:|Om de lyckas:|Framgång:?|Om de misslyckas:|Misslyckande:?|Bakslag:?)/gi,' ')
  .replace(/\s*[.!?…]+\s*/g,' ').replace(/\s+/g,' ').trim();
 return text;
}
function backgroundText(data,format){
 const parts=data?.delar??[];
 const groups=format==='protector'?[[0],[1],[2,3],[4]]:parts.map((_,index)=>[index]);
 return groups.map(group=>group.map(index=>parts[index]?.text).filter(Boolean).join(' ')).filter(Boolean).join('\n\n');
}

window.avbordGeneratorHost={
 addAdventure(out){
  const a=out.adventure, idMap=new Map(), peopleByKey={};
  const resolve=text=>String(text??'');
  const actParent=parentFor('Äventyr');
  const adventure={id:newId(),type:'Äventyr',name:a.title,note:[resolve(a.stakes)?'Insatser: '+resolve(a.stakes):'',resolve(a.secret)?'Spelledarhemlighet: '+resolve(a.secret):''].filter(Boolean).join('\n\n'),parent:actParent,generatedScenario:{...a.generatedScenario,contract:a.scenario.schema},generatedAdventure:structuredClone(a.scenario),backgroundCardId:newId()};
  campaignDraft.items.push(adventure);
  for(const npc of out.npcs){const id=newId();idMap.set(npc.id,id);const item={id,type:'Person',parent:null,name:npc.name,tags:[...(npc.tags||[])],ancestry:npc.ancestry,profession:npc.profession,appearance:npc.appearance,voice:npc.voice,manner:npc.manner,line:npc.line,goal:npc.goal,pressure:npc.pressure,secret:npc.secret,notes:npc.notes||'',cardTraits:{knows:!!npc.secret,recruit:false},generatedRole:npc.role||''};campaignDraft.items.push(item);for(const slot of a.cast.filter(x=>x.npcId===npc.id))peopleByKey[slot.key]=item}
  for(const place of out.places){const id=newId();idMap.set(place.id,id);campaignDraft.items.push({id,type:'Plats',parent:null,name:place.name,note:place.description||place.use||'',placeData:{kind:place.kind,description:place.description,use:place.use,placeContext:place.placeContext,businesses:place.businesses,staff:place.staff}})}
  const opening=a.scenario?.['öppning']??{},openingRead=resolve(opening['läs högt']||a.hook),openingPlaceId=idMap.get(opening.plats?.id);
  const isOpening=source=>source.key==='opening'||source.kind==='opening'||source.opening===true;
  const isEnding=source=>source.key==='ending'||source.kind==='ending'||source.kind==='focus'||source.ending===true||/^(slutscen|avslutning)\b/i.test(resolve(source.title));
  const hasOpeningScene=a.scenes.some(isOpening);
  let openingScene=null;
  if(!hasOpeningScene){openingScene={id:newId(),type:'Scen',name:'Öppningsscen · '+a.title,parent:adventure.id,note:'',scene:{opening:openingRead,stakes:resolve(a.stakes),notes:resolve(opening.uppdrag)?'Uppdrag: '+resolve(opening.uppdrag):'',outcome:'',paths:'',links:openingPlaceId?[openingPlaceId]:[],media:[],openingScene:true}};campaignDraft.items.push(openingScene)}
  for(const source of a.scenes){const typedScene=a.scenario?.scener?.find(item=>item.id===source.id),resolvedTitle=resolve(source.title),resolvedRead=resolve(source.read),openingSource=isOpening(source),endingSource=isEnding(source),handling=typedScene?.handling||source.text,scene={id:newId(),type:'Scen',name:resolvedTitle,parent:adventure.id,note:'',scene:{opening:resolvedRead,stakes:resolve(typedScene?.misslyckande||a.stakes),notes:generatedSceneNotes(source.clue,source.challenge,remainingSceneContext(handling,typedScene?.situation,typedScene?.framgang,typedScene?.misslyckande)),outcome:'',paths:editablePaths(handling),links:[],media:[],...(openingSource?{openingScene:true,alternativeOpening:{read:openingRead,assignment:resolve(opening.uppdrag),placeId:openingPlaceId||''}}:{}),...(endingSource?{endingScene:true}:{})}};const placeId=idMap.get(source.placeId);if(placeId)scene.scene.links.push(placeId);for(const key of source.npcSlots||[]){const person=peopleByKey[key];if(person&&!scene.scene.links.includes(person.id))scene.scene.links.push(person.id)}campaignDraft.items.push(scene);if(openingSource)openingScene=scene}
  const typed=structuredClone(a.scenario);
  const remapPlace=place=>{if(place?.id&&idMap.has(place.id))place.id=idMap.get(place.id)};
  remapPlace(typed['öppning']?.plats);
  for(const scene of typed.scener??[])remapPlace(scene.plats);
  const generatedPerson=typed.bakgrund?.fakta?.person;
  if(generatedPerson?.generatorId&&idMap.has(generatedPerson.generatorId))generatedPerson.generatorId=idMap.get(generatedPerson.generatorId);
  adventure.generatedAdventure=typed;
  adventure.background={contract:'aventyrsbordet.adventure-background',version:'1.0.0',title:typed.bakgrund?.titel||a.title,realm:typed.rike?.namn||a.terrain,format:typed.generator?.format||'custom',text:backgroundText(typed.bakgrund,typed.generator?.format)};
  adventure.openingSceneId=openingScene.id;
  campaignDraft.selected=adventure.id;saveCampaign();visitDesk('root');showToast('Äventyret lades till i kampanjen.');
 },
 addPerson(npc){const item={id:newId(),type:'Person',parent:null,name:npc.name,tags:[...(npc.tags||[])],ancestry:npc.ancestry,profession:npc.profession,appearance:npc.appearance,voice:npc.voice,manner:npc.manner,line:npc.line,goal:npc.goal,pressure:npc.pressure,secret:npc.secret,notes:npc.notes||'',cardTraits:{knows:!!npc.secret,recruit:false}};campaignDraft.items.push(item);saveCampaign();selectItem(item.id);showToast('Personen lades till.');},
 addPlace(result){const p=result.root,item={id:newId(),type:'Plats',parent:null,name:p.name,note:p.description||'',placeData:{kind:p.type,description:p.description,use:p.operations?.services?.join(', '),population:p.population,businesses:result.children.map(c=>({name:c.name,type:c.type,operations:c.operations,staff:c.staff})),staff:p.staff}};campaignDraft.items.push(item);saveCampaign();selectItem(item.id);showToast('Platsen lades till.');}
};

