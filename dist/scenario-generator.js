import {seededRandom} from './random.js';
import {stories,adventures,realms,realmVariants,templates,heldThreats,seedReadAlouds,priceTemplates,realmSettings} from './scenario-content-v19.js';
import {journeyOptions,journeyRealms,journeyNpcs,journeySideScenes,journeyTemplates,journeyParts,journeySceneTemplates,journeyAdventureParts} from './scenario-journey-content.js';

export const scenarioFormats=Object.freeze({
  protector:{label:'Den bundna beskyddaren'},
  journey:{label:'Färder och upptäckter'}
});
export const scenarioRealms=Object.freeze(Object.fromEntries(Object.entries(realms).map(([id,realm])=>[id,{label:realm.name,ancestry:realmSettings[id].ancestry}])));
export const scenarioStories=Object.freeze(stories.map((story,index)=>({id:`protector-v19-${index+1}`,title:story.title,format:'protector'})));
export const scenarioLengths=Object.freeze([['short','Kort'],['long','Längre'],['mixed','Blandad']]);
export const scenarioStoryLabel=(story)=>story.title;

const contract={id:'aventyrsbordet.adventure',version:'1.0.0'};
const generator={id:'textgenerator-multiformat',version:'19.0.0',dependencies:{text:'Textgenerator multiformat V19',place:'PlaceEngine 0.3',npc:'NPC-generator 0.11.0'}};
const labels=['Kris och följd','Orsak och pris','Utväg','Person','Fiende och fristad'];
const factIds=['kris','orsak','utvag','person','fiende-fristad'];
const createId=()=>globalThis.crypto?.randomUUID?.()??`adventure-${Date.now()}-${Math.random().toString(36).slice(2)}`;
const shortText=(value,count=2)=>String(value??'').split(/(?<=[.!?])\s+/).slice(0,count).join(' ');
const sanitizeId=value=>String(value).toLocaleLowerCase('sv-SE').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function normalizedMode(value){return scenarioLengths.some(([id])=>id===value)?value:'long'}
function newChooser(seed){const random=seededRandom(seed);return items=>items[Math.floor(random()*items.length)]}
function fill(template,data){return String(template).replace(/\{(\w+)\}/g,(_,key)=>{
  if(typeof data[key]!=='string')throw Error('Saknat textfält i äventyrsformatet: '+key);
  return data[key];
})}
function replaceTokens(value,bindings){
  let text=String(value??'');
  for(let pass=0;pass<8;pass++){
    const next=text.replace(/\[([a-zA-Z.\-]+)\]/g,(token,key)=>bindings[key]??token);
    if(next===text)break;text=next;
  }
  return text;
}
function protectorParagraphs(d,mode,seed){
  const short=[`${d.crisis} ${d.consequence}`,`${d.cause} ${d.proof} ${d.price}`,`${d.method} ${d.limit}`,`${d.expert} ${d.skill} ${d.assignment}`,`${d.enemy} ${d.refuge}`];
  const long=Object.keys(templates).map(key=>templates[key][Math.floor(seededRandom(`${seed}|archetype|${key}`)()*templates[key].length)](d));
  return short.map((text,index)=>{
    const useLong=mode==='long'||(mode==='mixed'&&seededRandom(`${seed}|length|${index}`)()>=.5);
    return useLong?long[index]:text;
  });
}
function personRecord(npc,id,role,goal,secret,assignment){
  return {id,generatorId:npc.id,namn:npc.name,roll:role,slakte:npc.ancestry,utseende:npc.appearance,rost:npc.voice,maner:npc.manner,mal:goal,underPress:npc.pressure,hemlighet:secret,replik:npc.line,kompetens:npc.profession,uppdrag:assignment};
}
function publicPlace(place,realmId){
  return {id:place.id,name:place.name,type:place.placeContext?.type??place.kind??'site',description:place.description??'',use:place.use??'',rikeId:realmId,setting:place.placeContext?.setting??realmSettings[realmId].setting,size:place.placeContext?.size??2,generator:'PlaceEngine 0.3'};
}
function generatePlaceCards({realmId,seed,descriptions,uses,nameStyle,makePlace,recent=[]}){
  const cards=[];
  descriptions.forEach((description,index)=>{
    const card=makePlace({profile:{nameKind:'Ort',description,use:uses[index]??uses.at(-1)??'',setting:realmSettings[realmId].setting},nameStyle,seed:`${seed}|place|${index}`,excludeNames:cards.map(p=>p.name)},[...recent,...cards]);
    cards.push(card);
  });
  return cards;
}
function buildPerson({seed,realmId,role,goal,secrets,makePerson,key='expert',nameStyle=realmSettings[realmId].nameStyle}){
  const profile={id:`${sanitizeId(key)}-${sanitizeId(role)}`,name:role,goal:goal||'hjälpa gruppen att hitta en väg framåt',goalVariants:[goal||'hjälpa gruppen att hitta en väg framåt'],tags:['expert','kontakt'],secrets:Array.isArray(secrets)&&secrets.length?secrets:['Har ännu inte berättat allt om det som hänt.']};
  return makePerson({professionProfile:profile,ancestry:realmSettings[realmId].ancestry,nameStyle,seed:`${seed}|npc|${key}`,id:`${seed}|npc|${key}`,statBlock:false});
}
function finishAdventure({payload,npcs,places,sceneKeys,makeId,timestamp,format,seed,seedExplicit,terrain}){
  const expert=payload.bakgrund.fakta.person;
  const personNpc=npcs.find(npc=>npc.id===expert.generatorId)??npcs[0];
  const cast=npcs.map((npc,index)=>({key:index===0?expert.id:`person-${index+1}`,label:npc.profession,tags:[...(npc.tags??[])],need:npc.goal,npcId:npc.id}));
  const scenes=payload.scener.map((scene,index)=>({
    id:scene.id,key:sceneKeys[index]??`scene-${index+1}`,kind:index===0?'entry':index===payload.scener.length-1?'focus':'lead',
    title:scene.title,read:scene['läs högt'],text:scene.handling,clue:scene.framgang,challenge:scene.situation,
    npcSlots:(scene.personIds??[]).filter(key=>cast.some(slot=>slot.key===key)),placeId:scene.plats.id,sessionNotes:''
  }));
  const firstPlace=payload['öppning'].plats;
  const adventure={
    id:makeId(),campaignId:null,title:payload.grundhistoria.namn,terrain:terrain??'Okänt',theme:format,type:scenarioFormats[format].label,
    hook:payload['öppning']['läs högt'],secret:payload.bakgrund.fakta.orsak,stakes:payload.misslyckande,
    reward:payload.slutmal.beloning,notes:'',partyMode:'campaign',partyLevels:[],level:null,partySize:0,
    createdAt:timestamp(),status:'Planerat',cast,scenes,scenario:payload,generatedScenario:{engine:'textgenerator-multiformat',version:19,contract:contract.version,format,story:payload.grundhistoria.id,realm:payload.rike.id,seed,seedExplicit}
  };
  if(!personNpc||!firstPlace)throw Error('Äventyrskontraktet saknar person eller öppningsplats.');
  return {adventure,npcs,places};
}
function protectorPayload(options,deps){
  const {makeId,timestamp,makePerson,makePlace}=deps;
  const format='protector',mode=normalizedMode(options.length),seed=String(options.seed?.trim()||makeId()),realmIds=Object.keys(realms);
  const realmId=options.realm==='Slumpa'||!realms[options.realm]?realmIds[Math.floor(seededRandom(`${seed}|realm`)()*realmIds.length)]:options.realm;
  const choose=newChooser(seed);
  const storyIndex=options.story&&options.story!=='Slumpa'?scenarioStories.findIndex(s=>s.id===options.story):Math.floor(seededRandom(seed+'|story')()*stories.length);
  if(storyIndex<0)throw Error('Grundhistorien hör inte till formatet.');
  const story=stories[storyIndex],sourceAdventure=adventures[storyIndex],realm=realms[realmId],config=realmSettings[realmId],variant=realmVariants[realmId][storyIndex];
  const oldExpert=story.facts.expert.trim().split(/\s+/),role=oldExpert.slice(0,-1).join(' '),expert=buildPerson({seed,realmId,role,goal:story.facts.skill,makePerson,secrets:[story.facts.proof]});
  const descriptions=realm.scenePlaces,uses=['expertens undersökning och förberedelser','rådets vägval','öppningsscenen','huvudutmaningen och dess beslut','fristad eller motståndarnas mötesplats'];
  const places=generatePlaceCards({realmId,seed,descriptions,uses,nameStyle:config.nameStyle,makePlace,recent:options.recentPlaces??[]});
  const siteBindings={'site.entry':places[2].name,'site.refuge':places[4].name,'site.alternate':places[1].name,'site.focus':places[3].name};
  const facts={...story.facts,crisis:variant[0],consequence:variant[1],cause:variant[2]+(variant[2].includes(',')?',':'')+' är bunden '+variant[3]+' och håller '+heldThreats[storyIndex]+' tillbaka.',proof:variant[4],horizon:variant[5],price:priceTemplates[storyIndex](variant[2].split(',')[0]),expert:`${expert.profession} ${expert.name}`};
  const replace=text=>replaceTokens(String(text).replaceAll(oldExpert.at(-1),expert.name),{...siteBindings,expert:expert.name,person:expert.name});
  const background=protectorParagraphs(facts,mode,seed).map((text,index)=>({id:factIds[index],label:labels[index],text:replace(text)}));
  const openingLong=mode==='long'||(mode==='mixed'&&seededRandom(seed+'|opening-length')()>=.5);
  const rawOpening=storyIndex===1?seedReadAlouds[realmId]:`${realm.opening} ${story[mode==='short'?'short':'long']}`;
  const sceneLong=sourceAdventure.scenes.map((_,index)=>mode==='long'||(mode==='mixed'&&seededRandom(`${seed}|scene-length|${index}`)()>=.5));
  const person=personRecord(expert,'expert',expert.profession,replace(facts.skill),replace(facts.proof),replace(facts.assignment));
  const openingPlace=publicPlace(places[2],realmId);
  const scenePayload=sourceAdventure.scenes.map((scene,index)=>({
    id:`${sanitizeId(seed)}-scene-${index+1}`,title:replace(scene.title),plats:publicPlace(places[index],realmId),
    'läs högt':replace(sceneLong[index]?scene.read:shortText(scene.read,2)),situation:replace(scene.situation),handling:replace(scene.action),
    framgang:replace(scene.success),misslyckande:replace(scene.failure),color:scene.color,personIds:index===0?['expert']:[]
  }));
  const payload={schema:{...contract},generator:{...generator,format},grundhistoria:{id:`protector-v19-${storyIndex+1}`,namn:story.title},rike:{id:realmId,namn:realm.name},
    bakgrund:{titel:story.title,delar:background,fakta:{kris:replace(facts.crisis),foljd:replace(facts.consequence),orsak:replace(facts.cause),bevis:replace(facts.proof),pris:replace(facts.price),utvag:replace(facts.method),begransning:replace(facts.limit),person,motstand:replace(facts.enemy),fristad:replace(facts.refuge)}},
    'öppning':{plats:openingPlace,'läs högt':replace(openingLong?rawOpening:shortText(rawOpening,3)),uppdrag:replace(sourceAdventure.assignment)},
    misslyckande:replace(facts.horizon),scener:scenePayload,presentation:{openingLong,sceneLong},
    slutmal:{mal:replace(sourceAdventure.goal),beloning:replace(sourceAdventure.reward),fortsattning:replace(sourceAdventure.continuation)}};
  const npc={...expert,goal:person.mal,secret:person.hemlighet,pressure:person.underPress};
  const result=finishAdventure({payload,npcs:[npc],places,sceneKeys:sourceAdventure.scenes.map((_,i)=>`scene-${i+1}`),makeId,timestamp,format,seed,seedExplicit:options.seedExplicit??Boolean(options.seed?.trim()),terrain:realm.name});
  return result;
}
function journeyPayload(options,deps){
  const {makeId,timestamp,makePerson,makePlace}=deps;
  const format='journey',mode=normalizedMode(options.length),seed=String(options.seed?.trim()||makeId()),realmIds=Object.keys(journeyRealms);
  const realmId=options.realm==='Slumpa'||!journeyRealms[options.realm]?realmIds[Math.floor(seededRandom(`${seed}|realm`)()*realmIds.length)]:options.realm;
  const choose=newChooser(seed),realm=journeyRealms[realmId];
  const lure=choose(journeyOptions.lure),route=choose(journeyOptions.route),discovery=choose(journeyOptions.discovery),sourceNpc=choose(journeyNpcs),extra=choose(journeySideScenes);
  const role=sourceNpc.role,expert=buildPerson({seed,realmId,role,goal:sourceNpc.situation,makePerson,key:'guide',secrets:[sourceNpc.failure],nameStyle:realmSettings[realmId].nameStyle});
  const person=personRecord(expert,'guide',role,sourceNpc.situation,sourceNpc.failure,sourceNpc.action),nameBindings={name:expert.name,role};
  const values={realmOpening:realm.opening,realmName:realm.name,realmRouteEcho:realm.routeEcho,realmDecisionEcho:realm.decisionEcho,
    lureBackground:lure.background,lureCustom:lure.custom,lureEcho:lure.echo,lureSign:lure.sign,lureGoal:lure.goal,lureHorizon:lure.horizon,
    routeBackground:route.background,routeEcho:route.echo,routeCondition:route.condition,routePrice:route.price,routeChoice:route.choice,
    discoveryBackground:discovery.background,discoveryEcho:discovery.echo,discoverySign:discovery.sign,discoveryReveal:discovery.reveal,discoveryDecision:discovery.decision,discoveryCost:discovery.cost};
  const chooseMode=(key)=>mode==='mixed'?(seededRandom(`${seed}|mixed|${key}`)()>.5?'long':'short'):mode;
  const usedMotifs=new Set();
  const background=journeyParts.map((part,index)=>{
    const textChoices=journeyTemplates[part][chooseMode(part)];
    const nonRepeating=textChoices.filter(template=>[...template.matchAll(/\{(lureEcho|routeEcho|discoveryEcho)\}/g)].every(match=>!usedMotifs.has(match[1])));
    const text=choose(nonRepeating.length?nonRepeating:textChoices);
    for(const match of text.matchAll(/\{(lureEcho|routeEcho|discoveryEcho)\}/g))usedMotifs.add(match[1]);
    return {id:part==='lure'?'kris':part==='route'?'utvag':'upptackt',label:part==='lure'?'Lockelse och mål':part==='route'?'Väg och villkor':'Upptäckt och beslut',text:fill(text,values)};
  });
  const rawScenes=[
    {key:'opening',title:`Öppningsscen: ${lure.title}`,place:realm.scenePlaces[2],readAloud:lure.openingReadAloud,situation:lure.openingSituation,action:lure.openingAction,success:lure.openingSuccess,failure:lure.openingFailure},
    {key:'npc',title:`Mötet med ${expert.name}`,place:sourceNpc.place,readAloud:sourceNpc.readAloud,situation:sourceNpc.situation,action:sourceNpc.action,success:sourceNpc.success,failure:sourceNpc.failure,role:sourceNpc.role},
    {key:'extra',...extra,place:realm.scenePlaces[1]},
    {key:'route',title:route.title,place:route.path,readAloud:route.sceneReadAloud,situation:`Följet behöver ta sig igenom leden där ${route.condition.toLocaleLowerCase('sv-SE')}`,action:route.choice,success:`Ni tar er vidare längs vägen. ${route.price}`,failure:route.price,condition:route.condition,price:route.price},
    {key:'realm',...realm.localScene,place:realm.scenePlaces[4]},
    {key:'discovery',title:`Upptäckt: ${discovery.title}`,place:discovery.place,readAloud:discovery.readAloud,situation:discovery.reveal,action:discovery.decision.replace(/^Ni kan /,''),success:discovery.reveal,failure:discovery.cost,reveal:discovery.reveal}
  ];
  const descriptions=rawScenes.map(scene=>scene.place),uses=rawScenes.map(scene=>scene.situation??scene.condition??scene.title);
  const places=generatePlaceCards({realmId,seed,descriptions,uses,nameStyle:realmSettings[realmId].nameStyle,makePlace,recent:options.recentPlaces??[]});
  const scenePayload=rawScenes.map((scene,index)=>{
    const templateList=journeySceneTemplates[scene.key],template=choose(templateList),sceneData={...values,...scene,...nameBindings,place:places[index].name,action:String(scene.action??'').replace(/[.!?…]+$/,'')};
    return {id:`${sanitizeId(seed)}-scene-${index+1}`,title:scene.title.replace(sourceNpc.name??'',expert.name),plats:publicPlace(places[index],realmId),
      'läs högt':fill(template.readAloud,sceneData),situation:scene.situation??scene.condition??'',handling:fill(template.scene,sceneData),
      framgang:scene.success??scene.reveal??'',misslyckande:scene.failure??scene.cost??'',color:scene.key==='opening'?'blue':scene.key==='discovery'?'green':'red',personIds:scene.key==='npc'?['guide']:[]};
  });
  const placeBindings=Object.fromEntries(rawScenes.map((scene,index)=>[`site.${scene.key}`,places[index].name]));
  const openingPlace=publicPlace(places[0],realmId),facts={kris:lure.background,foljd:lure.horizon,orsak:route.background,bevis:discovery.reveal,pris:route.price,utvag:route.choice,begransning:route.condition,person,motstand:discovery.sign,fristad:realm.routeEcho};
  const payload={schema:{...contract},generator:{...generator,format},grundhistoria:{id:`journey-${sanitizeId(lure.title)}-${sanitizeId(route.title)}-${sanitizeId(discovery.title)}`,namn:lure.title},rike:{id:realmId,namn:realm.name},
    bakgrund:{titel:lure.title,delar:background,fakta:facts},'öppning':{plats:openingPlace,'läs högt':fill(lure.openingReadAloud,{...values,...placeBindings}),uppdrag:`Färdas för att ${lure.goal}. ${discovery.question??''}`.trim()},
    misslyckande:lure.horizon,scener:scenePayload,presentation:{openingLong:mode!=='short',sceneLong:scenePayload.map(s=>mode!=='short')},
    slutmal:{mal:lure.goal,beloning:discovery.reveal,fortsattning:discovery.cost}};
  const npc={...expert,goal:person.mal,secret:person.hemlighet,pressure:person.underPress};
  return finishAdventure({payload,npcs:[npc],places,sceneKeys:rawScenes.map(s=>s.key),makeId,timestamp,format,seed,seedExplicit:options.seedExplicit??Boolean(options.seed?.trim()),terrain:realm.name});
}
export function buildScenario(options={},deps={}){
  if(!['makeId','timestamp','makePerson','makePlace'].every(key=>typeof deps[key]==='function'))throw Error('Generatorns person- och platsmoduler saknas.');
  const seedWasExplicit=Boolean(options.seed?.trim()),seed=String(options.seed?.trim()||deps.makeId());
  const validFormat=Object.hasOwn(scenarioFormats,options.format)?options.format:'protector';
  const format=options.format==='Slumpa'
    ?(options.story&&options.story!=='Slumpa'?'protector':Object.keys(scenarioFormats)[Math.floor(seededRandom(`${seed}|format`)()*Object.keys(scenarioFormats).length)])
    :validFormat;
  const resolvedOptions={...options,seed,seedExplicit:seedWasExplicit};
  return format==='journey'?journeyPayload(resolvedOptions,deps):protectorPayload(resolvedOptions,deps);
}

export function validScenario(adventure,allowedPlaces=new Set()){
  const payload=adventure?.scenario;
  if(!payload||payload.schema?.id!==contract.id||payload.schema?.version!==contract.version||payload.generator?.id!==generator.id||payload.generator?.version!==generator.version)return false;
  if(!payload.grundhistoria||typeof payload.grundhistoria.id!=='string'||typeof payload.grundhistoria.namn!=='string')return false;
  if(!payload.rike||!Object.hasOwn(scenarioRealms,payload.rike.id)||typeof payload.rike.namn!=='string')return false;
  if(!payload.bakgrund||!Array.isArray(payload.bakgrund.delar)||payload.bakgrund.delar.length<3||!payload.bakgrund.fakta?.person)return false;
  const placeIds=[payload['öppning']?.plats?.id,...(payload.scener??[]).map(scene=>scene.plats?.id)];
  if(placeIds.some(id=>typeof id!=='string'||!allowedPlaces.has(id)))return false;
  return typeof payload['öppning']?.['läs högt']==='string'&&typeof payload['öppning']?.uppdrag==='string'
    &&typeof payload.misslyckande==='string'&&Array.isArray(payload.scener)&&payload.scener.length>0
    &&payload.scener.every(scene=>typeof scene.id==='string'&&typeof scene.title==='string'&&typeof scene['läs högt']==='string'&&typeof scene.handling==='string')
    &&typeof payload.slutmal?.mal==='string'&&typeof payload.slutmal?.beloning==='string'&&typeof payload.slutmal?.fortsattning==='string'
    &&Array.isArray(adventure.cast)&&adventure.cast.some(slot=>slot.key===payload.bakgrund.fakta.person.id);
}
