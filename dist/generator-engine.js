import {buildScenario,scenarioFormats as legacyFormats,scenarioRealms,scenarioStories as legacyStories,scenarioStoryLabel,scenarioLengths} from './scenario-generator.js';
import {generateNPC as createNPC,professionNames} from './npc-generator/index.js';
import {generateName,nameBatch,nameStyles,nameForms,placeNameKinds} from './names.js';
import {PlaceEngine} from './place-engine.js';
import {generatePlaceStaff} from './place-staff.js';
import {generatePlaceBusinessContent} from './place-business-content.js';
import {generateDesiredAdventure} from './optimal-intent.js';
import {invariant,picker} from './optimal02/world.js';
import {generateOptimal04,optimalStories,rerollOptimal,rerollOptimalWithLocks} from './optimal04/product-entry.js';
import {generateOptimal12,optimal12Stories,optimal12Axes,rerollOptimal12,rerollOptimal12WithLocks} from './optimal12/product-entry.js';
import {axes as optimalAxes,activeAxes as optimalActiveAxes} from './optimal04/api.js';
const scenarioFormats=Object.freeze({...legacyFormats,optimal:{label:'Optimal'}});
const scenarioStories=Object.freeze([...legacyStories,...optimal12Stories,...optimalStories]);

const optimal12Code=/^O12~/i;
const matchesRealm=(story,realm)=>!realm||realm==='Slumpa'||(story.realms??[story.realm]).includes(realm);
const rerollSelectedOptimal=(code,axis,value)=>optimal12Code.test(code)?rerollOptimal12(code,axis,value):rerollOptimal(code,axis,value);
const rerollSelectedOptimalWithLocks=(code,seed,locks)=>optimal12Code.test(code)?rerollOptimal12WithLocks(code,seed,locks):rerollOptimalWithLocks(code,seed,locks);
function generateProductOptimal(options={}){
 const raw=String(options.seed??'').trim();
 if(optimal12Code.test(raw))return generateOptimal12(options,{makePlace:makeScenarioPlace});
 if(raw&&/^O0[2345]~/i.test(raw))return generateOptimal04(options);
 if(options.mode==='intent')return generateDesiredAdventure(options);
 const request=options.story,seed=raw||id();
 const pool=[...optimal12Stories,...optimalStories].filter(s=>(!request||request==='Slumpa'||s.id===request)&&matchesRealm(s,options.realm)&&(!options.cause||!s.causes||s.causes.some(([cause])=>cause===String(options.cause).toLowerCase())));
 invariant(pool.length,'Ingen Optimal-berättelse passar det valda riket och grundhistorien.');
 const chosen=picker(seed+'|product-story')(pool);
 if(chosen.edition==='1.2.0'){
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
const placeTypes=['village','city','inn','shop','smith','farm','fish','mine','bakery','warehouse'];
const placeTypeLabels={village:'By',city:'Stad',district:'Stadsdel',inn:'Värdshus',shop:'Handelsbod',smith:'Smedja',farm:'Gård',fish:'Fiskbod',mine:'Gruvförråd',bakery:'Bageri',warehouse:'Magasin',well:'Brunn',home:'Bostadskvarter'};
const settings=[['farm','Jordbruk'],['trade','Handel'],['coast','Kust'],['mine','Gruvbygd']];

function makeScenarioPlace(options,recent=[]) {
  const profile=options.profile??{};
  const type=profile.business?.type??'site';
  const setting=profile.business?.setting??profile.setting??({Ort:'farm',Värdshus:'trade',Affär:'trade',Skog:'farm',Ruin:'mine',Berg:'mine',Vatten:'coast'}[profile.nameKind]??'farm');
  const seed=String(options.seed??id());
  const prior=recent.flatMap(place=>[place.name,...(place.businesses??[]).flatMap(b=>b.staff.map(p=>p.name))]);
  const engine=PlaceEngine.create(seed,{type,size:2,setting,nameKind:profile.nameKind??'Ort',nameStyle:options.nameStyle??'human',description:profile.description??'',use:profile.use??'',businessLabel:profile.business?.label??'',excludeNames:[...prior,...(options.excludeNames??[])],pick:options.pick},generatePlaceStaff);
  const root=engine.root;
  const businesses=profile.business?[{type,name:root.name,label:profile.business.label??PlaceEngine.labels[type]??root.name,operations:engine.operations(root),staff:engine.staff(root)}]:[];
  return {id:id(),kind:'Äventyrsplats',name:root.name,description:root.description,use:root.use,placeContext:{type:root.type,setting:root.setting,population:root.population,businesses},businesses,createdAt:now()};
}

function makeScenarioPerson(options={}) {
  const {professionProfile,...settings}=options;
  return createNPC({...settings,...(professionProfile?{catalog:[professionProfile],profession:professionProfile.name,strictProfession:true}:{})});
}

export function generateAdventure(options={}) {
  if(options.format==='optimal'||/^O0[2345]~/i.test(String(options.seed??'').trim())||optimal12Code.test(String(options.seed??'').trim()))return generateProductOptimal(options);
  return buildScenario(options,{makeId:id,timestamp:now,
    makePerson:makeScenarioPerson,
    makePlace:makeScenarioPlace,
    makeName:generateName});
}

export function serializeAdventure(out) {
  const {adventure,npcs,places,items=[]}=out;
  return JSON.stringify({adventure,npcs,places,items},null,2)+'\n';
}

export function generatePerson(options={}) {
  const seed=options.seed?.trim();
  return createNPC({...options,seed:seed||undefined});
}

const settlementAreas={farm:'jordbruksbygden',trade:'handelsbygden',coast:'kustbygden',mine:'gruvbygden'};
function settlementDescription(root,engine){
  const area=settlementAreas[root.setting]??'trakten';
  if(root.population){
    const subdivisions=engine.children(root).length;
    const unit=root.type==='city'?'stadsdelar':'verksamheter';
    return `${placeTypeLabels[root.type]??root.type} i ${area} med ${new Intl.NumberFormat('sv-SE').format(root.population)} invånare och ${subdivisions} ${unit}.`;
  }
  const services=engine.operations(root)?.services??[];
  return `${placeTypeLabels[root.type]??root.type} i ${area}.${services.length?` Verksamheten erbjuder ${services.join(', ')}.`:''}`;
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
  const description=[root.description||settlementDescription(root,engine),...(businessContent?.parts??[]).map(part=>`${part.heading}: ${part.text}`)].join('\n');
  const children=engine.children(root).flatMap(place=>place.type==='district'
    ?[{...place,operations:null,links:[],staff:[]},...engine.children(place).map(child=>({...child,district:place.name,operations:engine.operations(child),links:engine.links(child),staff:engine.staff(child)}))]
    :[{...place,operations:engine.operations(place),links:engine.links(place),staff:engine.staff(place)}]);
  return {id:id(),seed,root:{...root,description,...(businessContent?{businessContent}:{}),operations:engine.operations(root),links:engine.links(root),staff:engine.staff(root)},children,economy:engine.economy(root),createdAt:now()};
}

export {scenarioFormats,scenarioRealms,scenarioStories,scenarioStoryLabel,scenarioLengths,professionNames,nameStyles,nameForms,placeNameKinds,placeTypeLabels,settings,nameBatch,optimalAxes,optimalActiveAxes,optimal12Axes,rerollSelectedOptimal as rerollOptimal,rerollSelectedOptimalWithLocks as rerollOptimalWithLocks};
