import {scenarioRealms} from './adventure-realms.js';
import {generateNPC as createNPC,professionNames} from './npc-generator/index.js';
import {generateName,nameBatch,nameStyles,nameForms,placeNameKinds} from './names.js';
import {PlaceEngine} from './place-engine.js';
import {generatePlaceStaff} from './place-staff.js';
import {generatePlaceBusinessContent} from './place-business-content.js';
import {generateDesiredAdventure} from './optimal-intent.js';
import {invariant,picker} from './optimal02/world.js';
import {generateOptimal04,newStories as optimal11Stories,archivedOptimal11Stories,rerollOptimal,rerollOptimalWithLocks} from './optimal04/product-entry.js';
import {generateOptimal12,optimal12Stories,archivedOptimal12Stories,optimal12Axes,rerollOptimal12,rerollOptimal12WithLocks} from './optimal12/product-entry.js';
import {axes as optimalAxes,activeAxes as optimalActiveAxes} from './optimal04/api.js';
import {activeOptimal11Ids,activeOptimal12Ids} from './optimal-catalog.js';
const scenarioFormats=Object.freeze({optimal:{label:'Optimal'}});
const registeredStories=Object.freeze([...archivedOptimal11Stories,...archivedOptimal12Stories]);
function registeredSubset(stories,ids){
 invariant(new Set(ids).size===ids.length&&ids.every(id=>stories.some(story=>story.id===id)),'Okänd eller dubblerad Optimal-registrering.');
 return stories.filter(story=>ids.includes(story.id));
}
const scenarioStories=Object.freeze([...registeredSubset(optimal11Stories,activeOptimal11Ids),...registeredSubset(optimal12Stories,activeOptimal12Ids)]);
export const emptyAdventureCatalogMessage='Inga äventyr finns i katalogen ännu.';
const scenarioLengths=Object.freeze([['short','Kort'],['long','Lång'],['mixed','Blandad']]);
const scenarioStoryLabel=story=>story.title;

const optimal12Code=/^O12~/i;
const matchesRealm=(story,realm)=>!realm||realm==='Slumpa'||(story.realms??[story.realm]).includes(realm);
const rerollSelectedOptimal=(code,axis,value)=>optimal12Code.test(code)?rerollOptimal12(code,axis,value):rerollOptimal(code,axis,value);
const rerollSelectedOptimalWithLocks=(code,seed,locks)=>optimal12Code.test(code)?rerollOptimal12WithLocks(code,seed,locks):rerollOptimalWithLocks(code,seed,locks);
function generateProductOptimal(options={},stories){
 const raw=String(options.seed??'').trim();
 if(optimal12Code.test(raw))return generateOptimal12(options,{makePlace:makeScenarioPlace});
 if(raw&&/^O0[2345]~/i.test(raw))return generateOptimal04(options);
 if(options.mode==='intent')return generateDesiredAdventure(options,stories.map(story=>story.key));
 const request=options.story,seed=raw||id();
 const pool=[...stories].sort((a,b)=>Number(b.edition?.startsWith('1.2.')??false)-Number(a.edition?.startsWith('1.2.')??false)).filter(s=>(!request||request==='Slumpa'||s.id===request)&&matchesRealm(s,options.realm)&&(!options.cause||!s.causes||s.causes.some(([cause])=>cause===String(options.cause).toLowerCase())));
 invariant(pool.length,'Ingen Optimal-berättelse passar det valda riket och grundhistorien.');
 const chosen=picker(seed+'|product-story')(pool);
 if(chosen.edition?.startsWith('1.2.')){
  const out=generateOptimal12({...options,story:chosen.id,seed},{makePlace:makeScenarioPlace});
  out.adventure.generatedScenario.seedExplicit=!!raw;
  return out;
 }
 const out=generateOptimal04({...options,story:chosen.id,seed});
 out.adventure.generatedScenario.seedExplicit=!!raw;
 return out;
}

const id=()=>crypto.randomUUID();
const now=()=>new Date().toISOString();
const placeTypes=['village','city','inn','shop','smith','farm','fish','mine','bakery','warehouse','fortress','court','house','archive','library','camp','barn','workshop','animal-house'];
const placeTypeLabels={village:'By',city:'Stad',district:'Stadsdel',inn:'Värdshus',shop:'Handelsbod',smith:'Smedja',farm:'Gård',fish:'Fiskbod',mine:'Gruvförråd',bakery:'Bageri',warehouse:'Lager',fortress:'Borg',court:'Palats',house:'Hus',archive:'Arkiv',library:'Bibliotek',camp:'Läger',barn:'Lada',workshop:'Verkstad','animal-house':'Djurhus',well:'Brunn',home:'Bostadshus'};
const settings=[['farm','Jordbruk'],['trade','Handel'],['coast','Kust'],['mine','Gruvbygd']];

function makeScenarioPlace(options,recent=[]) {
  const profile=options.profile??{};
  const type=profile.business?.type??'site';
  const setting=profile.business?.setting??profile.setting??({Ort:'farm',Värdshus:'trade',Affär:'trade',Skog:'farm',Ruin:'mine',Berg:'mine',Vatten:'coast'}[profile.nameKind]??'farm');
  const seed=String(options.seed??id());
  const prior=recent.flatMap(place=>[place.name,...(place.businesses??[]).flatMap(b=>b.staff.map(p=>p.name))]);
  const placeOrder=profile.placeOrder??(profile.function?{slot:profile.slot??options.slot??'place',function:profile.function,type:profile.type,requirements:profile.requirements??[],storyUse:profile.use}:null);
  const orderedType=String(placeOrder?.type??'').toLocaleLowerCase('sv-SE');
  const typeAliases={borg:'fortress',butik:'shop',handelbod:'shop',handelsbod:'shop',värdshus:'inn',värdhus:'inn',hov:'court',palats:'court',hus:'house',arkiv:'archive',bibliotek:'library',läger:'camp',lada:'barn',verkstad:'workshop'};
  const normalizedType=typeAliases[orderedType]??orderedType;
  const contentType=normalizedType==='shop'||normalizedType==='inn'?normalizedType:null;
  const businessContent=placeOrder&&contentType?generatePlaceBusinessContent({seed,type:contentType,size:placeOrder.size??2,shopKind:placeOrder.shopKind??profile.shopKind??'general',excludeNames:options.excludeNames??[]}):null;
  const customDimensions=placeOrder?.dimensions??profile.dimensions??[];
  const contentDimensions=businessContent?[
    {id:'exterior',label:'Exteriör',text:businessContent.parts.find(part=>part.heading==='Utsida')?.text??''},
    {id:'interior',label:'Interiör',text:businessContent.parts.find(part=>part.heading==='Interiör')?.text??''},
    ...(contentType==='inn'?[{id:'menu',label:'Meny',text:businessContent.parts.filter(part=>part.heading.startsWith('Meny')).map(part=>part.text).join(' ')}]:[{id:'stock',label:'Utbud',text:businessContent.parts.find(part=>part.heading==='Exempel på varor')?.text??''}]),
  ]:[];
  const defaultDimensions=normalizedType?structureDimensions(normalizedType,seed,{businessContent,animalKind:placeOrder?.animalKind??profile.animalKind}):[];
  const mergedDimensions=[...defaultDimensions];
  for(const dimension of customDimensions){const index=mergedDimensions.findIndex(item=>item.id===dimension.id);if(index<0)mergedDimensions.push(dimension);else mergedDimensions[index]={...mergedDimensions[index],...dimension};}
  const autoRooms=roomSubplaces(normalizedType,seed,businessContent?.roomCount??1);
  const orderForEngine=placeOrder?{...placeOrder,baseType:placeOrder.baseType??(placeTypes.includes(normalizedType)?normalizedType:'site'),dimensions:mergedDimensions,subplaces:placeOrder.subplaces??autoRooms,name:placeOrder.name??businessContent?.name}:null;
  const engine=placeOrder?PlaceEngine.createOrdered(seed,{...orderForEngine,setting:placeOrder.setting??setting,nameKind:placeOrder.nameKind??profile.nameKind??(contentType==='inn'?'Värdshus':'Ort'),nameStyle:options.nameStyle??'human',description:placeOrder.description??profile.description??'',use:placeOrder.use??profile.use??'',locationDescription:placeOrder.locationDescription??profile.locationDescription??'',exteriorDescription:placeOrder.exteriorDescription??profile.exteriorDescription??'',interiorDescription:placeOrder.interiorDescription??profile.interiorDescription??'',requirements:placeOrder.requirements??[]},generatePlaceStaff):PlaceEngine.create(seed,{type,size:2,setting,nameKind:profile.nameKind??'Ort',nameStyle:options.nameStyle??'human',description:profile.description??'',use:profile.use??'',businessLabel:profile.business?.label??'',excludeNames:[...prior,...(options.excludeNames??[])],pick:options.pick},generatePlaceStaff);
  const root=engine.root;
  if(placeOrder){const description=root.description||root.descriptionDimensions?.map(dimension=>dimension.text).filter(Boolean).join(' ')||'';return {id:id(),slot:placeOrder.slot??placeOrder.id,kind:'Äventyrsplats',name:root.name,type:placeOrder.type??placeOrder.function,description,use:root.use,locationDescription:root.locationDescription,exteriorDescription:root.exteriorDescription,interiorDescription:root.interiorDescription,descriptionDimensions:root.descriptionDimensions??[],...(businessContent?{businessContent}:{}),placeContext:{type:root.type,siteType:root.siteType,setting:root.setting,placeFunction:root.placeFunction,requirements:root.requirements??[],parentId:root.parentId,relationships:root.relationships,subplaceIds:root.subplaceIds,businessIds:root.businessIds,staffIds:root.staffIds},subplaces:engine.subplaces,businesses:engine.businesses,staff:engine.orderedStaff,createdAt:now()};}
  const businesses=profile.business?[{type,name:root.name,label:profile.business.label??PlaceEngine.labels[type]??root.name,operations:engine.operations(root),staff:engine.staff(root)}]:[];
  return {id:id(),kind:'Äventyrsplats',name:root.name,description:root.description,use:root.use,locationDescription:root.locationDescription,exteriorDescription:root.exteriorDescription,interiorDescription:root.interiorDescription,descriptionDimensions:root.descriptionDimensions??[],placeContext:{type:root.type,setting:root.setting,population:root.population,businesses},businesses,createdAt:now()};
}

// A catalogue can be supplied explicitly for regression tests. The ordinary
// application always uses the production registrations above, never the archive.
export function createAdventureGenerator(storyIds){
 const stories=Object.freeze(registeredSubset(registeredStories,storyIds));
 const hasStory=id=>stories.some(story=>story.id===id);
 const available=id=>invariant(hasStory(id),`Grundhistorien "${id}" är inte tillgänglig. Välj en aktiv Optimal-grundhistoria.`);
 const requireCatalog=()=>invariant(stories.length,emptyAdventureCatalogMessage);
 function checkCode(code){
  const parts=String(code).trim().split('~');
  if(parts[0].toUpperCase()==='O05')parts.splice(0,2);
  const tag=parts[0].toUpperCase();
  if(tag==='O12'||tag==='O04')available('optimal-'+parts[tag==='O12'?1:2]);
  else if(['O02','O03'].includes(tag))throw Error('Den äldre äventyrskoden är inte tillgänglig. Välj en aktiv Optimal-grundhistoria.');
 }
 function generate(options={}){
  const format=options.format??'Slumpa',legacyFormats=new Set(['protector','journey','protection','sidequest']);
  if(legacyFormats.has(format))throw Error(`Äventyrsformatet "${format}" har avvecklats. Välj Optimal.`);
  if(!['Slumpa','optimal'].includes(format))throw Error(`Okänt äventyrsformat "${format}". Välj Optimal.`);
  const raw=String(options.seed??'').trim(),story=String(options.story??'').trim();
  if(/^(?:F39|V19)(?=[:~-])/i.test(raw))throw Error('Den äldre äventyrskoden har avvecklats. Välj en aktiv Optimal-grundhistoria.');
  if(story&&story!=='Slumpa')available(story);
  requireCatalog();checkCode(raw);
  const result=generateProductOptimal({...options,format:'optimal'},stories);
  available(result.adventure.scenario.grundhistoria.id);
  return result;
 }
 return Object.freeze({stories,generateAdventure:generate,
  rerollOptimal(code,axis,value){requireCatalog();checkCode(code);return rerollSelectedOptimal(code,axis,value);},
  rerollOptimalWithLocks(code,seed,locks){requireCatalog();checkCode(code);return rerollSelectedOptimalWithLocks(code,seed,locks);}
 });
}
const productGenerator=createAdventureGenerator(scenarioStories.map(story=>story.id));
export const {generateAdventure,rerollOptimal:rerollProductOptimal,rerollOptimalWithLocks:rerollProductOptimalWithLocks}=productGenerator;

export function serializeAdventure(out) {
  const {adventure,npcs,places,items=[]}=out;
  return JSON.stringify({adventure,npcs,places,items},null,2)+'\n';
}

export function generatePerson(options={}) {
  const seed=options.seed?.trim();
  return createNPC({...options,seed:seed||undefined});
}

const settlementAreas={farm:'jordbruksbygden',trade:'handelsbygden',coast:'kustbygden',mine:'gruvbygden'};
function seededPick(seed,items){let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);return items[(h>>>0)%items.length];}
const placeSubjects={village:'Byn',city:'Staden',district:'Stadsdelen',inn:'Värdshuset',shop:'Handelsboden',smith:'Smedjan',farm:'Gården',fish:'Fiskboden',mine:'Gruvförrådet',bakery:'Bageriet',warehouse:'Lagret',fortress:'Borgen',court:'Palatset',house:'Huset',archive:'Arkivet',library:'Biblioteket',camp:'Lägret',barn:'Ladan',workshop:'Verkstaden','animal-house':'Djurhuset',well:'Brunnen',home:'Bostadshuset'};
const settingLocationOptions={
  farm:['längs byvägen mellan gårdarna','vid kanten av åkrarna nära en gemensam brunn','på vägen mellan gårdarna och betesmarkerna'],
  trade:['där två handelsleder möts','intill det gamla tullhuset vid vägen','bakom marknadstorget där vagnarna stannar','längs den väl använda handelsvägen'],
  coast:['ovanför den skyddade viken','vid vägen mellan stranden och fiskeläget','bakom hamnens gamla förråd'],
  mine:['vid vägen mellan gruvan och malmplatsen','intill den gamla lastningsrampen','under sluttningen där gruvvägen vänder'],
};
const locationOptions={
  village:['vid en bäck där vägen delar sig mot gårdarna','runt en gemensam brunn mellan åkrarna','på en låg höjd med utsikt över betesmarkerna'],
  city:['innanför den gamla muren nära en trafikerad port','där tre huvudgator möts vid torget','längs en kanal som leder varor genom staden'],
  inn:['vid landsvägens brofäste','intill torgets västra sida','där två handelsleder möts','på vägen ner mot hamnbryggorna'],
  shop:['vid marknadsgrändens öppna ända','bredvid stadsportens tullstig','bland gårdarna närmast torget','på vägen mot bryggorna'],
  farm:['vid åkerns södra kant','på en höjd ovanför bäcken','intill betesmarken där stigen lämnar byn'],
  court:['på höjden ovanför floden','innanför den äldre stadsmurens östra port','runt en skyddad gård mellan rikets rådshus och gästhuset'],
  fortress:['på en höjd som bevakar landsvägen','där floden smalnar av under den gamla bron','ovanför dalgångens enda farbara väg'],
};
function locationDescription(type,setting,seed){const options=locationOptions[type]??settingLocationOptions[setting]??settingLocationOptions.farm;return seededPick(`${seed}|${type}|${setting}|location`,options);}
function seededSample(seed,values,min=1,max=values.length){const random=()=>{let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0)/4294967296};const pool=[...values];let state=random(),count=min+Math.floor(state*(Math.min(max,values.length)-min+1));for(let i=pool.length-1;i>0;i--){state=(Math.imul(Math.floor(state*4294967295)^i,16777619)>>>0)/4294967296;const j=Math.floor(state*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}return pool.slice(0,count);}
const commonExteriors=['En låg byggnad med en bred ytterdörr vetter mot gården.','En stenfot bär en träbyggnad med ett skyddande takutsprång.','Två smala fönster och en stadig port vänder sig mot vägen.'];
const commonInteriors=['En öppen mittgång delar rummet från väggfasta hyllor.','Bänkar och förvaringskistor står längs rummets väggar.','En central arbetsyta lämnar fri gång mellan dörrarna.'];
const archiveCollections=['Förseglade brev, kartor och rådets äldre protokoll.','Räkenskaper, släktregister och bundna vittnesmål.','Gränskartor, edsböcker och handlingar från tidigare förhandlingar.'];
const libraryCollections=['Lokala krönikor, reseberättelser och handskrivna kartor.','Läroböcker, kopior av äldre verk och en liten samling sagor.','Öppna hyllor med historia, läkekonst och lokala lagar.'];
const accessRules=['Besökare skriver upp namn och ärende vid disken.','En skrivare hämtar material ur de låsta hyllorna.','Läsrummet är öppet; förseglat material kräver värdens tillstånd.'];
const campThings=['tält','hyddor','stugor','sängrullar','hängmattor','eldgrop','lägereld','stenspis','säckar','vagnar','lårar','kistor'];
const campPerimeters=['pallisad','fackverk','metalltråd','gärsgård','rishögar','sandsäckar'];
const campGuards=['eldvakt','vakter','vakttorn','patruller'];
function structureDimensions(type,seed,{businessContent=null,staff=[],animalKind='stall',name='',setting='farm'}={}){
 const subject=type==='camp'?`Lägret vid ${name}`:[placeSubjects[type]??placeTypeLabels[type]??type,name].filter(Boolean).join(' ');
 const location={id:'location',label:'Plats',text:`${subject} ligger ${locationDescription(type,setting,seed)}.`};
 const exterior={id:'exterior',label:'Exteriör',text:seededPick(seed+'|exterior',commonExteriors)};
 const interior={id:'interior',label:'Interiör',text:seededPick(seed+'|interior',commonInteriors)};
 if(businessContent){const parts=businessContent.parts;return [location,{...exterior,text:parts.find(part=>part.heading==='Utsida')?.text??exterior.text},{...interior,text:parts.find(part=>part.heading==='Interiör')?.text??interior.text},...(type==='inn'?[{id:'menu',label:'Meny',text:parts.filter(part=>part.heading.startsWith('Meny')).map(part=>part.text).join(' ')}]:[{id:'stock',label:'Utbud',text:parts.find(part=>part.heading==='Exempel på varor')?.text??''}]),{id:'staff',label:'Personal',text:staff.map(person=>`${person.name} (${person.roleLabel})`).join(', ')|| (type==='inn'?'Värd, kök och servering; stallhjälp efter behov.':'Handlare och biträde vid behov.')}];}
 if(type==='archive'||type==='library')return [location,exterior,interior,{id:'collection',label:'Samling',text:seededPick(seed+'|collection',type==='archive'?archiveCollections:libraryCollections)},{id:'access',label:'Tillträde',text:seededPick(seed+'|access',accessRules)}];
 if(type==='court')return [location,exterior,interior,{id:'staff',label:'Personal',text:staff.map(person=>`${person.name} (${person.roleLabel})`).join(', ')}];
 if(type==='camp')return [location,{id:'contents',label:'Innehåll',text:seededSample(seed+'|contents',campThings,4,8).join(', ')},{id:'perimeter',label:'Skydd / perimeter',text:seededSample(seed+'|perimeter',campPerimeters,1,3).join(', ')},{id:'guarding',label:'Bevakning',text:seededSample(seed+'|guarding',campGuards,1,3).join(', ')},{id:'staff',label:'Personal',text:staff.map(person=>`${person.name} (${person.roleLabel})`).join(', ')}];
 if(['village','city'].includes(type))return [location];
 return [location,exterior,interior,...(type==='animal-house'?[{id:'animal-kind',label:'Djurhus',text:({stall:'Stall för hästar och dragdjur.',cowshed:'Kohus med foderplats och mjölkningsbås.',sheepfold:'Fårhus med inhägnad nattfålla.','goat-house':'Gethus med upphöjda liggplatser.',pigsty:'Svinhus med torr ströbädd och stia.'}[animalKind]??'Djurhus med skyddad nattplats.')}]:[])];
}
function roomSubplaces(type,seed,roomCount=1){const definitions=type==='court'?[['guest-room','Gästrum'],['throne-room','Tronrum'],['reception-room','Mottagningsrum'],['chamber','Kammare']]:type==='inn'?Array.from({length:roomCount},(_,i)=>[`inn-room-${i+1}`,`Värdshusrum ${i+1}`]):type==='archive'?[['archive-room','Arkivrum']]:type==='library'?[['library-room','Biblioteksrum']]:[];return definitions.map(([slot,name])=>({id:`root/${slot}`,slot,parentId:'root',relation:'contains',type:'room',roomType:slot,name,description:'',requirements:[]}));}
function settlementDescription(root,engine,seed){
  const location=locationDescription(root.type,root.setting,seed);
  if(root.population){
    const subdivisions=engine.children(root).length;
    const unit=root.type==='city'?'stadsdelar':'verksamheter';
    return `${placeSubjects[root.type]??placeTypeLabels[root.type]??root.type} ${root.name} ligger ${location} och har ${new Intl.NumberFormat('sv-SE').format(root.population)} invånare fördelade på ${subdivisions} ${unit}.`;
  }
  const services=engine.operations(root)?.services??[];
  const subject=root.type==='camp'?`Lägret vid ${root.name}`:`${placeSubjects[root.type]??placeTypeLabels[root.type]??root.type} ${root.name}`;
  return `${subject} ligger ${location}.${services.length?` Här finns ${services.join(', ')}.`:''}`;
}

export function generateSettlement(options={}) {
  const seed=String(options.seed?.trim()||id());
  const type=placeTypes.includes(options.type)?options.type:'village';
  const size=Number(options.size)||2;
  const setting=settings.some(([key])=>key===options.setting)?options.setting:'farm';
  const nameKind=type==='inn'?'Värdshus':type==='shop'?'Affär':'Ort';
  const businessContent=type==='inn'||type==='shop'?generatePlaceBusinessContent({seed,type,size,shopKind:options.shopKind,excludeNames:options.excludeNames??[]}):null;
  const engine=PlaceEngine.create(seed,{type,size,setting,nameKind,nameStyle:options.nameStyle??'human',fixedName:businessContent?.name??null,excludeNames:options.excludeNames??[]},generatePlaceStaff);
  const root=engine.root;
  const description=[root.description||settlementDescription(root,engine,seed),...(businessContent?.parts??[]).map(part=>`${part.heading}: ${part.text}`)].join('\n');
  const settlementStaff=engine.staff(root);
  const descriptionDimensions=structureDimensions(type,seed,{businessContent,staff:settlementStaff,animalKind:options.animalKind,name:root.name,setting});
  const subplaces=roomSubplaces(type,seed,businessContent?.roomCount??1);
  const children=engine.children(root).flatMap(place=>place.type==='district'
    ?[{...place,descriptionDimensions:structureDimensions('village',seed+'|'+place.id,{name:place.name,setting:place.setting}),operations:null,links:[],staff:[]},...engine.children(place).map(child=>({...child,descriptionDimensions:structureDimensions(child.type,seed+'|'+child.id,{staff:engine.staff(child),name:child.name,setting:child.setting}),operations:engine.operations(child),links:engine.links(child),staff:engine.staff(child)}))]
    :[{...place,descriptionDimensions:structureDimensions(place.type,seed+'|'+place.id,{staff:engine.staff(place),name:place.name,setting:place.setting}),operations:engine.operations(place),links:engine.links(place),staff:engine.staff(place)}]);
  return {id:id(),seed,root:{...root,description,descriptionDimensions,subplaces,...(businessContent?{businessContent}:{}),operations:engine.operations(root),links:engine.links(root),staff:settlementStaff},children,economy:engine.economy(root),createdAt:now()};
}

export {scenarioFormats,scenarioRealms,scenarioStories,scenarioStoryLabel,scenarioLengths,professionNames,nameStyles,nameForms,placeNameKinds,placeTypeLabels,settings,nameBatch,optimalAxes,optimalActiveAxes,optimal12Axes,rerollProductOptimal as rerollOptimal,rerollProductOptimalWithLocks as rerollOptimalWithLocks};
