// CampaignBridge 1.7.1 — generator output, including editable NPC statblocks, to GUI campaign items.

function npcPersonItem(npc,{parent=null,generatedRole=''}={}){
 const item={...structuredClone(npc),id:newId(),type:'Person',parent,name:npc.name,tags:[...(npc.tags||[])],notes:npc.notes||'',
  sourceNpcId:npc.id??null,generatedRole:generatedRole||npc.generatedRole||npc.role||npc.roleLabel||npc.roles?.[0]||'',
  cardTraits:{...(npc.cardTraits||{}),knows:npc.cardTraits?.knows??!!npc.secret,recruit:npc.cardTraits?.recruit??false}};
 if(npc.rules)item.rules=structuredClone(npc.rules);
 if(parent)item.placeCardId=parent;
 return item;
}
function placeStaffCards(staff,parentId){
 return (staff??[]).map(npc=>{
  const person=npcPersonItem(npc,{parent:parentId,generatedRole:npc.roleLabel||npc.roles?.[0]||npc.profession});
  campaignDraft.items.push(person);
  return {...structuredClone(npc),personCardId:person.id};
 });
}
function addToRootDesk(item){
 const layouts=campaignDraft.layouts??={};
 const root=layouts.root??=(layouts.root={hidden:[],extra:[],positions:{},folds:{}});
 root.hidden=(root.hidden??[]).filter(id=>id!==item.id);
 root.extra??=[];
 if(!root.extra.includes(item.id))root.extra.push(item.id);
 visitDesk('root');
 showDeskDetail(item,{toggle:false});
}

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
function optimalSituationForDesk(typedScene){
 const field=typedScene?.fields?.find(item=>item.id==='gm-situation'),raw=field?.text??typedScene?.situation??'';
 const clue=typedScene?.fields?.find(item=>item.id==='clues')?.text??'';
 return [clue,raw&&'Att spela på: '+raw].filter(text=>String(text??'').trim()).join('\n\n');
}
function backgroundText(data,format){
 const parts=data?.delar??[];
 const groups=format==='protector'?[[0],[1],[2,3],[4]]:parts.map((_,index)=>[index]);
 return groups.map(group=>(group[0]===2&&data.methodHead?data.methodHead+"\n\n":"")+group.map(index=>parts[index]?.text).filter(Boolean).join(' ')).filter(Boolean).join('\n\n');
}

window.avbordGeneratorHost={
 addAdventure(out){
  const a=out.adventure, idMap=new Map(), peopleByKey={}, initialCount=campaignDraft.items.length, initialSelected=campaignDraft.selected;
  const resolve=text=>String(text??'');
  const actParent=parentFor('Äventyr');
  const adventure={id:newId(),type:'Äventyr',name:a.title,note:[resolve(a.stakes)?'Insatser: '+resolve(a.stakes):'',resolve(a.secret)?'Spelledarhemlighet: '+resolve(a.secret):''].filter(Boolean).join('\n\n'),parent:actParent,generatedScenario:{...a.generatedScenario,contract:a.scenario.schema},generatedAdventure:structuredClone(a.scenario),backgroundCardId:newId()};
  const summary=a.scenario.slutmal;
  const support=[a.scenario.spelstod,summary?.mal&&'Mål: '+summary.mal,summary?.beloning&&'Belöning: '+summary.beloning,summary?.fortsattning&&'Fortsättning: '+summary.fortsattning].filter(Boolean).join('\n\n');
  if(support)adventure.note+="\n\n"+support;
  campaignDraft.items.push(adventure);
  for(const npc of out.npcs){const slot=a.cast.find(x=>x.npcId===npc.id),item=npcPersonItem(npc,{generatedRole:npc.role||slot?.label||''});idMap.set(npc.id,item.id);campaignDraft.items.push(item);for(const castSlot of a.cast.filter(x=>x.npcId===npc.id))peopleByKey[castSlot.key]=item}
  for(const place of out.places){
   const id=newId();idMap.set(place.id,id);
   const item={id,type:'Plats',parent:null,name:place.name,note:place.description||place.use||'',placeData:{kind:place.kind,description:place.description,use:place.use,staff:[],...(place.geography?{optimalGeography:structuredClone(place.geography),optimalHiddenFacts:structuredClone(place.hiddenFacts),optimalAffordances:structuredClone(place.affordances)}:{})}};
   campaignDraft.items.push(item);
   const staff=placeStaffCards(place.staff,id),businesses=(place.businesses??place.placeContext?.businesses??[]).map(business=>({...structuredClone(business),staff:placeStaffCards(business.staff,id)}));
   item.placeData={...item.placeData,placeContext:place.placeContext?{...structuredClone(place.placeContext),businesses}:place.placeContext,businesses,staff};
  }
  const storyItems=[];
  for(const [key,person] of Object.entries(peopleByKey))if(person.optimalRole)person.storyRelations=(person.optimalRole.relations??[]).map(r=>({...r,targetCardId:peopleByKey[r.to]?.id??null}));
  for(const i of out.items??[]){const id=newId();idMap.set(i.id,id);const card={id,type:'Anteckning',parent:adventure.id,name:i.name,note:[i.appearance,i.history,i.limits&&'Villkor: '+i.limits].filter(Boolean).join('\n\n'),storyItem:{...structuredClone(i),id,sourceItemId:i.id,ownerCardId:peopleByKey[i.owner]?.id??null}};storyItems.push(card);campaignDraft.items.push(card)}
  const opening=a.scenario?.['öppning']??{},openingRead=resolve(opening['läs högt']||a.hook),openingPlaceId=idMap.get(opening.plats?.id);
  const isOpening=source=>source.key==='opening'||source.kind==='opening'||source.opening===true;
  const isEnding=source=>source.key==='ending'||source.kind==='ending'||source.kind==='focus'||source.ending===true||/^(slutscen|avslutning)\b/i.test(resolve(source.title));
  const hasOpeningScene=a.scenes.some(isOpening);
  let openingScene=null;
  if(!hasOpeningScene){openingScene={id:newId(),type:'Scen',name:'Öppningsscen · '+a.title,parent:adventure.id,note:'',scene:{opening:openingRead,stakes:resolve(a.stakes),notes:resolve(opening.uppdrag)?'Uppdrag: '+resolve(opening.uppdrag):'',outcome:'',paths:'',links:openingPlaceId?[openingPlaceId]:[],media:[],openingScene:true}};campaignDraft.items.push(openingScene)}
  for(const source of a.scenes){const typedScene=a.scenario?.scener?.find(item=>item.id===source.id),resolvedTitle=resolve(source.title),resolvedRead=resolve(source.read),openingSource=isOpening(source),endingSource=isEnding(source),handling=typedScene?.handling||source.text,localStakes=a.generatedScenario?.optimal?typedScene?.fields?.find(f=>f.id==='stakes')?.text:null,scene={id:newId(),type:'Scen',name:resolvedTitle,parent:adventure.id,note:'',scene:{opening:resolvedRead,stakes:resolve(localStakes||typedScene?.misslyckande||a.stakes),notes:generatedSceneNotes(source.clue,source.challenge,remainingSceneContext(handling,typedScene?.situation,typedScene?.framgang,typedScene?.misslyckande)),outcome:'',paths:editablePaths(handling),links:[],media:[],...(openingSource?{openingScene:true,alternativeOpening:{read:openingRead,assignment:resolve(opening.uppdrag),placeId:openingPlaceId||''}}:{}),...(endingSource?{endingScene:true}:{})}};
   if(typedScene?.memory)scene.scene.historyKey=source.key;
   if(a.generatedScenario?.optimal){scene.scene.optimalSceneId=source.id;scene.scene.optimalPresentationVersion=2;}
   if(typedScene?.fields){
    delete scene.scene.alternativeOpening;
    const notes=typedScene.fields.filter(f=>!typedScene.trials||f.id!=='success-consequences').filter(f=>!(a.generatedScenario?.optimal&&f.id==='quest'&&typedScene.fields.some(x=>x.id==='gm-situation'&&x.text===f.text))).filter(f=>f.id!=='possible-paths'&&(a.generatedScenario?.optimal||!['failure-consequences','waiting-consequences'].includes(f.id))).map(f=>f.label+': '+f.text);
    if(openingSource&&a.scenario.spelstod)notes.push(a.scenario.spelstod);
    if((endingSource||source===a.scenes.at(-1))&&summary){
     if(summary.mal!==resolvedTitle)notes.push('Mål: '+summary.mal);
     if(summary.beloning&&!typedScene.fields.some(f=>f.id==='reward'))notes.push('Belöning: '+summary.beloning);
     if(summary.fortsattning)notes.push('Fortsättning: '+summary.fortsattning);
    }
    scene.scene.notes=notes.join('\n\n');
    if(a.generatedScenario?.optimal)scene.scene.notes=optimalSituationForDesk(typedScene);
    scene.scene.paths=typedScene.handling;
   }
   if(typedScene?.actions?.length)scene.scene.actions=structuredClone(typedScene.actions);
   if(typedScene?.afterplays?.length)scene.scene.afterplays=structuredClone(typedScene.afterplays);
   if(typedScene?.trials){scene.scene.trialSource=typedScene.id;scene.scene.trialCount=typedScene.trials.filter(t=>!t.methodFor).length;scene.scene.stakes=typedScene.testNote||typedScene.fields?.[1]?.text||scene.scene.stakes}
   const placeId=idMap.get(source.placeId);if(placeId)scene.scene.links.push(placeId);for(const key of source.npcSlots||[]){const person=peopleByKey[key];if(person&&!scene.scene.links.includes(person.id))scene.scene.links.push(person.id)}const meta=a.generatedScenario?.optimal,role=typedScene?.role??(openingSource?'opening':endingSource?'finale':'middle'),refs=meta?.literary?.scenes?.find(x=>x.slot===role)?.refs??[];for(const card of storyItems){const key=card.storyItem.slot,fallback=key==='cargo'?role!=='middle':key==='reserve'?role==='finale':role==='middle';if(refs.includes(key)||(!refs.length&&fallback))scene.scene.links.push(card.id)}campaignDraft.items.push(scene);if(openingSource)openingScene=scene}
  const typed=structuredClone(a.scenario);
  const remapPlace=place=>{if(place?.id&&idMap.has(place.id))place.id=idMap.get(place.id)};
  remapPlace(typed['öppning']?.plats);
  for(const scene of typed.scener??[]){
   remapPlace(scene.plats);
   if(scene.fields)scene.personIds=scene.personIds.map(key=>peopleByKey[key].id);
  }
  const generatedPerson=typed.bakgrund?.fakta?.person;
  if(generatedPerson?.generatorId&&idMap.has(generatedPerson.generatorId))generatedPerson.generatorId=idMap.get(generatedPerson.generatorId);
  adventure.generatedAdventure=typed;
  if(adventure.generatedScenario.optimal){const meta=structuredClone(adventure.generatedScenario.optimal);meta.bindings=Object.fromEntries(Object.entries(meta.bindings).map(([slot,value])=>[slot,idMap.get(value)??value]));if(meta.world?.items)meta.world.items=meta.world.items.map(i=>({...i,id:idMap.get(i.id)??i.id}));adventure.generatedScenario.optimal=meta;}
  adventure.background={contract:'aventyrsbordet.adventure-background',version:'1.0.0',title:typed.bakgrund?.titel||a.title,realm:typed.rike?.namn||a.terrain,format:typed.generator?.format||'custom',text:backgroundText(typed.bakgrund,typed.generator?.format)};
  adventure.openingSceneId=openingScene.id;
  campaignDraft.selected=adventure.id;if(saveCampaign()===false){campaignDraft.items.splice(initialCount);campaignDraft.selected=initialSelected;throw Error('Kunde inte spara äventyret. Lagringen kan vara full eller blockerad. Förhandsvisningen finns kvar; exportera materialet.')}window.dispatchEvent(new CustomEvent('ab:adventure-generated',{detail:{adventureId:adventure.id}}));visitDesk('root');showToast('Äventyret lades till i kampanjen.');
 },
 addPerson(npc){const item=npcPersonItem(npc);campaignDraft.items.push(item);addToRootDesk(item);showToast('Personen lades till på skrivbordet.');},
 addPlace(result){
  const p=result.root,item={id:newId(),type:'Plats',parent:null,name:p.name,note:p.description||'',placeData:{kind:p.type,description:p.description,use:p.operations?.services?.join(', '),population:p.population,descriptionDimensions:structuredClone(p.descriptionDimensions??[]),subplaces:(result.subplaces??p.subplaces??[]).map(part=>({...structuredClone(part),sourceId:part.id,id:newId()})),components:[],businesses:[],staff:[]}};
  const subplaceIds=new Map([[p.id,item.id],...item.placeData.subplaces.map(part=>[part.sourceId,part.id])]);
  item.placeData.subplaces=item.placeData.subplaces.map(part=>({...part,parentId:subplaceIds.get(part.parentId)??item.id,subplaceIds:(part.subplaceIds??[]).map(id=>subplaceIds.get(id)??id)}));
  item.placeData.subplaceIds=item.placeData.subplaces.filter(part=>part.parentId===item.id).map(part=>part.id);
  campaignDraft.items.push(item);
  item.placeData.staff=placeStaffCards(p.staff,item.id);
  const children=result.children.map(c=>({...c,staff:placeStaffCards(c.staff,item.id)}));
  item.placeData.components=children.map(c=>({...structuredClone(c),sourceId:c.id,id:newId(),parentId:item.id}));
  item.placeData.businesses=children.map(c=>({name:c.name,type:c.type,operations:c.operations,links:c.links,staff:c.staff}));
  addToRootDesk(item);showToast('Platsen lades till på skrivbordet.');
 }
};

