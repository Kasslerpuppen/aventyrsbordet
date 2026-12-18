import {buildScenario,scenarioFormats as legacyFormats,scenarioRealms,scenarioStories as legacyStories,scenarioStoryLabel,scenarioLengths} from './scenario-generator.js';
import {generateNPC as createNPC,professionNames} from './npc-generator/index.js';
import {generateName,nameBatch,nameStyles,nameForms,placeNameKinds} from './names.js';
import {PlaceEngine} from './place-engine.js';
import {generatePlaceStaff} from './place-staff.js';
import {generateDesiredAdventure} from './optimal-intent.js';
import {generateOptimal04,optimalStories,rerollOptimal,rerollOptimalWithLocks} from './optimal04/product-entry.js';
import {axes as optimalAxes,activeAxes as optimalActiveAxes} from './optimal04/api.js';
const scenarioFormats=Object.freeze({...legacyFormats,optimal:{label:'Optimal'}});
const scenarioStories=Object.freeze([...legacyStories,...optimalStories]);

const id=()=>crypto.randomUUID();
const now=()=>new Date().toISOString();
const placeTypes=['village','city','district','inn','shop','smith','farm','fish','mine','bakery','warehouse'];
const placeTypeLabels={village:'By',city:'Stad',district:'Stadsdel',inn:'Värdshus',shop:'Handelsbod',smith:'Smedja',farm:'Gård',fish:'Fiskbod',mine:'Gruvförråd',bakery:'Bageri',warehouse:'Magasin'};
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
  if(options.format==='optimal'&&options.mode==='intent'&&!/^O0[2345]~/i.test(String(options.seed??'').trim()))return generateDesiredAdventure(options);
  if(options.format==='optimal'||/^O0[2345]~/i.test(String(options.seed??'').trim()))return generateOptimal04(options);
  return buildScenario(options,{makeId:id,timestamp:now,
    makePerson:makeScenarioPerson,
    makePlace:makeScenarioPlace,
    makeName:generateName});
}

export function generatePerson(options={}) {
  return createNPC(options);
}

export function generateSettlement(options={}) {
  const seed=String(options.seed?.trim()||id());
  const type=placeTypes.includes(options.type)?options.type:'village';
  const size=Number(options.size)||2;
  const setting=settings.some(([key])=>key===options.setting)?options.setting:'farm';
  const nameKind=type==='inn'?'Värdshus':type==='shop'?'Affär':'Ort';
  const engine=PlaceEngine.create(seed,{type,size,setting,nameKind,nameStyle:options.nameStyle??'human',excludeNames:options.excludeNames??[]},generatePlaceStaff);
  const root=engine.root;
  const children=engine.children(root).flatMap(place=>place.type==='district'
    ?[{...place,operations:null,links:[],staff:[]},...engine.children(place).map(child=>({...child,district:place.name,operations:engine.operations(child),links:engine.links(child),staff:engine.staff(child)}))]
    :[{...place,operations:engine.operations(place),links:engine.links(place),staff:engine.staff(place)}]);
  return {id:id(),seed,root:{...root,operations:engine.operations(root),links:engine.links(root),staff:engine.staff(root)},children,economy:engine.economy(root),createdAt:now()};
}

export {scenarioFormats,scenarioRealms,scenarioStories,scenarioStoryLabel,scenarioLengths,professionNames,nameStyles,nameForms,placeNameKinds,placeTypeLabels,settings,nameBatch,optimalAxes,optimalActiveAxes,rerollOptimal,rerollOptimalWithLocks};
