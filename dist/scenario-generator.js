import {seededRandom} from './random.js';
import {stories,realms,journeyCampaigns,protectionStories,sidequestSeeds} from './scenario-content-v20.js';
import {compose} from './scenario-engine-v20.js';
import {contract,generator} from './scenario-contract.js';
export {validScenario} from './scenario-contract.js';
export const realmSettings =Object.freeze({south:{setting:"coast",nameStyle:"human",ancestry:"Människa"},north:{setting:"farm",nameStyle:"human",ancestry:"Människa"},heartlands:{setting:"trade",nameStyle:"human",ancestry:"Människa"},elves:{setting:"farm",nameStyle:"elf",ancestry:"Alv"},orcs:{setting:"farm",nameStyle:"orc",ancestry:"Orc"},dwarves:{setting:"mine",nameStyle:"dwarf",ancestry:"Dvärg"}});
export const scenarioFormats=Object.freeze({
  protector:{label:'Den bundna beskyddaren'},journey:{label:'Färder och upptäckter'},
  protection:{label:'Skyddet som förfaller'},sidequest:{label:'Små uppdrag'}
});
const catalogs={protector:stories,journey:journeyCampaigns,protection:protectionStories,sidequest:sidequestSeeds};
export const scenarioStories=Object.freeze(Object.entries(catalogs).flatMap(([format,list])=>
 list.map((item,index)=>({id:format+'-'+(index+1),format,title:item.title||'Fri kombination',key:format==='journey'?item.id:index}))));
export const scenarioRealms=Object.freeze(Object.fromEntries(Object.entries(realms).map(([id,realm])=>[id,{label:realm.name,ancestry:realmSettings[id].ancestry}])));
export const scenarioLengths=Object.freeze([['short','Kort'],['long','Längre'],['mixed','Blandad']]);
export const scenarioStoryLabel=(story)=>story.title;
const sanitizeId=value=>String(value).toLocaleLowerCase('sv-SE').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function normalizedMode(value){return scenarioLengths.some(([id])=>id===value)?value:'long'}
function newChooser(seed){const random=seededRandom(seed);return items=>items[Math.floor(random()*items.length)]}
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
  return makePerson({professionProfile:profile,ancestry:realmSettings[realmId].ancestry,nameStyle,seed:`${seed}|npc|${key}`,id:`${seed}|npc|${key}`});
}
function finishAdventure({payload,npcs,places,sceneKeys,makeId,timestamp,format,seed,seedExplicit,terrain}){
  const expert=payload.bakgrund.fakta.person;
  const personNpc=npcs.find(npc=>npc.id===expert.generatorId)??npcs[0];
  const cast=npcs.map((npc,index)=>({key:index===0?expert.id:`person-${index+1}`,label:npc.profession,tags:[...(npc.tags??[])],need:npc.goal,npcId:npc.id}));
  const scenes=payload.scener.map((scene,index)=>({
    id:scene.id,key:sceneKeys[index]??`scene-${index+1}`,kind:scene.role==="opening"?"opening":scene.role==="finale"?"focus":"lead",
    title:scene.title,read:scene['läs högt'],text:scene.handling,clue:scene.framgang,challenge:scene.situation,
    npcSlots:(scene.personIds??[]).filter(key=>cast.some(slot=>slot.key===key)),placeId:scene.plats.id,sessionNotes:''
  }));
  const firstPlace=payload['öppning'].plats;
  const adventure={
    id:makeId(),campaignId:null,title:payload.grundhistoria.namn,terrain:terrain??'Okänt',theme:format,type:scenarioFormats[format].label,
    hook:payload['öppning']['läs högt'],secret:payload.bakgrund.fakta.orsak,stakes:payload.misslyckande,
    reward:payload.slutmal.beloning,notes:'',partyMode:'campaign',partyLevels:[],level:null,partySize:0,
    createdAt:timestamp(),status:'Planerat',cast,scenes,scenario:payload,generatedScenario:{engine:'textgenerator-multiformat',version:20,contract:contract.version,format,story:payload.grundhistoria.id,realm:payload.rike.id,seed,seedExplicit}
  };
  if(!personNpc||!firstPlace)throw Error('Äventyrskontraktet saknar person eller öppningsplats.');
  return {adventure,npcs,places};
}

// Resolve source roles once, before projecting the same text into scene and campaign views.
function castStory(raw,format,seed,realmId,makePerson){
 const people=[],links=raw.scenes.map(()=>new Set());
 const mentions=raw.people.map(([description,goal,secret,profession],i)=>{
   const words=description.split(' '),named=/^\p{Lu}/u.test(words.at(-1))&&words.length>1;
   const role=profession||(named?words.slice(0,-1).join(' '):description);
   const name=profession?description:named?words.at(-1):'';
   return {role,name,description,goal,secret,scene:({journey:[1,4],protector:[1,2],protection:[2,0],sidequest:[0]})[format][i]};
 });
 const body=JSON.stringify([raw.background,raw.scenes]);
 // Only count indefinite people with an article. "Man" on its own is often a pronoun.
 const roles=['vakt/vakten','brovakt/brovakten','väktare/väktaren','byäldste/byäldsten',
  'färjkarl/färjkarlen','budbärare/budbäraren','lots/lotsen','spejare/spejaren',
  'vägvisare/vägvisaren','vårdare/vårdaren','värdshusvärd/värdshusvärden','köpman/köpmannen',
  'smed/smeden','kurir/kuriren','präst/prästen','kapten/kaptenen','flicka/flickan',
  'pojke/pojken','herde/herden','härold/härolden','fyrvakt/fyrvakten','fyrvaktare/fyrvaktaren',
  'lärare/läraren','främling/främlingen','ljusbärare/ljusbäraren','ryttare/ryttaren',
  'skrivare/skrivaren','kvinna/kvinnan','man/mannen','fiskare/fiskaren','vägvakt/vägvakten','portvakt/portvakten'];
 for(const pair of roles){
   const [role,definite]=pair.split('/');
   const article='(?:en|den) (?:(?:ung|äldre|gammal|ensam|äldsta) )?';
   const occurrence=new RegExp('(?<!\\p{L})(?:'+article+role+'|'+definite+')(?!\\p{L})','iu');
   if(!occurrence.test(body))continue;
   const known=mentions.find(m=>m.role.toLowerCase().split(' ').some(w=>w===role||w===definite));
   if(known){known.definite=definite;continue}
   mentions.push({role,definite,description:definite,article,goal:raw.scenes.find(s=>occurrence.test(JSON.stringify(s)))?.title});
 }
 const bindings=new Map();
 for(const [index,m] of mentions.entries()){
   const key=index?'person-'+(index+1):'expert';
   const npc=buildPerson({seed,realmId,role:m.role,goal:m.goal||m.role,secrets:m.secret?[m.secret]:[],makePerson,key});
   people.push(npc);
   if(m.scene!=null)links[m.scene].add(key);
   if(m.article)raw.scenes.forEach((s,i)=>{
     if(JSON.stringify(s).toLowerCase().includes(m.definite))links[i].add(key);
   });
   const bind=(alias,value)=>bindings.set(alias.toLowerCase(),{key,value});
   if(m.name){
     bind(m.name,npc.name);
     if(m.name.includes(' ')){
       const parts=m.name.split(' ');
       bind(/^[a-zåäö]/.test(m.name)||parts[0]==='Broder'?parts.at(-1):parts[0],npc.name);
     }
   }else bind(m.description,m.description+' '+npc.name);
   if(m.definite)bind(m.definite,m.definite+' '+npc.name);
   if(m.article){
     const intro=new RegExp('(?<!\\p{L})'+m.article+m.role+'(?!\\p{L})','giu');
     for(const [phrase] of body.matchAll(intro))bind(phrase,phrase.toLowerCase()+', '+npc.name+',');
   }
   const noun=m.role.split(' ').at(-1);
   if(!m.name&&!m.article&&noun!==m.description)bind(noun,noun+' '+npc.name);
 }
 const pattern=new RegExp('(?<!\\p{L})('+[...bindings.keys()].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(s?)(?!\\p{L})','giu');
 const replace=(text,i)=>text.replace(pattern,(match,word,suffix)=>{
   const {key,value}=bindings.get(word.toLowerCase());
   if(i!=null)links[i].add(key);
   return (word[0]===word[0].toUpperCase()?value[0].toUpperCase()+value.slice(1):value)+suffix;
 });
 const rewrite=(value,i)=>JSON.parse(JSON.stringify(value),(_,v)=>typeof v==='string'?replace(v,i):v);
 const scenes=raw.scenes.map((scene,i)=>({...rewrite(scene,i),personIds:[...links[i]]}));
 for(const npc of people){npc.goal=replace(npc.goal);npc.secret=replace(npc.secret||'')}
 return {people,story:{...rewrite({...raw,scenes:[],people:[]}),scenes}};
}

export function buildScenario(options={},deps={}){
 const {makeId,timestamp,makePerson,makePlace}=deps;
 const seed=String(options.seed?.trim()||makeId()),choose=newChooser(seed),mode=normalizedMode(options.length);
 const requested=scenarioStories.find(s=>s.id===options.story?.replace('protector-v19-','protector-'));
 const format=options.format==='Slumpa'?requested?.format||choose(Object.keys(catalogs)):Object.hasOwn(catalogs,options.format)?options.format:'protector';
 const selected=requested?.format===format?requested:choose(scenarioStories.filter(s=>s.format===format));
 const realmId=Object.hasOwn(realms,options.realm)?options.realm:choose(Object.keys(realms));
 const raw=compose(format,selected.key,realmId,mode,seededRandom(seed+'|v20'));
 const {story,people}=castStory(raw,format,seed,realmId,makePerson);
 const descriptions=[...new Set(story.scenes.map(s=>s.place))];
 const places=generatePlaceCards({realmId,seed,descriptions,uses:descriptions.map(d=>story.scenes.filter(s=>s.place===d).map(s=>s.title).join(' · ')),nameStyle:realmSettings[realmId].nameStyle,makePlace,recent:options.recentPlaces??[]});
 const scener=story.scenes.map((s,i)=>{
   const fields=Object.fromEntries(s.fields.map(f=>[f.id,f.text]));
   return {id:sanitizeId(seed)+'-scene-'+i,title:s.title,role:s.role,fields:s.fields,personIds:s.personIds,
    plats:publicPlace(places[descriptions.indexOf(s.place)],realmId),'läs högt':s.read,
    situation:fields['gm-situation']||fields['scene-flow']||fields.quest||'',
    handling:fields['possible-paths']||'',framgang:fields['success-consequences']||'',misslyckande:fields['failure-consequences']||fields['waiting-consequences']||''};
 });
 const opening=scener[0],npc=people[0],person=personRecord(npc,'expert',npc.profession,npc.goal,npc.secret,npc.goal);
 const payload={schema:{...contract},generator:{...generator,format},grundhistoria:{id:selected.id,namn:story.title},rike:{id:realmId,namn:realms[realmId].name},
   bakgrund:{titel:story.title,methodHead:story.methodHead,delar:story.background.map((text,i)=>({id:'part-'+i,text})),
    fakta:{person,kris:story.background[0],orsak:story.cause||story.background[1],bevis:story.proof||'',utvag:story.background[2]}},
   öppning:{plats:opening.plats,'läs högt':opening['läs högt'],uppdrag:opening.fields.find(f=>f.id==='quest')?.text||story.goal||opening.situation},
   misslyckande:story.stakes,scener,spelstod:story.guidance||'',presentation:{mode},
   slutmal:{mal:story.goal||scener.at(-1).title,beloning:story.reward||'',fortsattning:story.continuation||''}};
 return finishAdventure({payload,npcs:people,places,sceneKeys:scener.map((s,i)=>s.role==='middle'?'scene-'+i:s.role),makeId,timestamp,format,seed,seedExplicit:Boolean(options.seed?.trim()),terrain:payload.rike.namn});
}
