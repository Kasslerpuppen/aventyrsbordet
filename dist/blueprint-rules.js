import {blueprintCatalog} from './blueprint-content.js';
import {seededRandom} from './random.js';

export const blueprintFamilies=blueprintCatalog.families.map(({id,label,start,goal})=>({id,label,start,goal}));
export const blueprintFamily=(id,catalog)=>catalog?.id===id?catalog:blueprintCatalog.families.find(f=>f.id===id);
const fixed=value=>typeof value==='string'&&value&&value!=='Slumpa';

export function blueprintValues(config){
  const family=blueprintFamily(config.family,config.catalog);
  if(!family)throw Error('Grundhistorien saknas.');
  return Object.fromEntries(family.axes.map(axis=>{
    const value=axis.options.find(item=>item.id===config[axis.key]);
    if(!value)throw Error('Byggdelen saknas: '+axis.label+'.');
    return [axis.key,value];
  }));
}

export function blueprintCompatible(values){
  const facets=new Set(),properties={};
  for(const value of Object.values(values)){
    for(const facet of value.playFacets??[]){if(facets.has(facet))return false;facets.add(facet);}
    Object.assign(properties,value.properties??{});
    if(Object.hasOwn(value,'continuous'))properties.intermittentOperation=!value.continuous;
  }
  return Object.values(values).every(value=>(value.requires??[]).every(cap=>properties[cap])&&(!value.requiresIntermittent||properties.intermittentOperation));
}

export function* blueprintRows(options={}){
  const families=fixed(options.family)?[blueprintFamily(options.family,options.catalog)].filter(Boolean):blueprintCatalog.families;
  for(const family of families){
    function* visit(index,row,values){
      if(index===family.axes.length){if(blueprintCompatible(values))yield {family:family.id,...row};return;}
      const axis=family.axes[index],pool=fixed(options[axis.key])?axis.options.filter(x=>x.id===options[axis.key]):axis.options;
      for(const value of pool)yield* visit(index+1,{...row,[axis.key]:value.id},{...values,[axis.key]:value});
    }
    yield* visit(0,{},{});
  }
}

export const blueprintConfigurations=(options={})=>[...blueprintRows(options)];
export const supportsBlueprint=options=>!blueprintRows(options).next().done;
export const blueprintFingerprint=config=>{
  const family=blueprintFamily(config.family,config.catalog);
  return ['v3.5',config.family,...family.axes.map(axis=>config[axis.key])].join('|');
};

export function chooseBlueprint(options={},history=[]){
  const familyId=fixed(options.family)?options.family:blueprintFamilies[0].id,family=blueprintFamily(familyId,options.catalog);
  if(!family||family.axes?.length!==7||family.axes.some(axis=>!axis.key||!axis.label||!Array.isArray(axis.options)||!axis.options.length||axis.options.length>40))throw Error('Välj en grundhistoria med giltiga byggdelar.');
  const seed=String(options.seed??crypto.randomUUID()).trim();
  if(!seed||seed.length>120)throw Error('Slumptalsfröet behöver 1–120 tecken.');
  const rng=seededRandom(seed),choose=pool=>pool[Math.floor(rng()*pool.length)];
  const rows=blueprintConfigurations({...options,family:familyId,catalog:family});
  if(!rows.length)throw Error('Byggdelarna passar inte ihop. Byt en del eller välj Slumpa.');
  const recent=history.slice(-30).map(x=>typeof x==='string'?x:x.fingerprint);
  const fresh=options.seed?rows:rows.filter(row=>!recent.includes(blueprintFingerprint({...row,catalog:family})));
  const selected=choose(fresh.length?fresh:rows),terrain=fixed(options.terrain)?options.terrain:choose(['Skog','Stad','Ruin','Kust']),theme=fixed(options.theme)?options.theme:choose(['Mysterium','Hjältedåd','Intrig']);
  const length=options.length??'Kort äventyr',danger=options.danger??'Medel',strengths=options.strengths??[];
  if(!['Skog','Stad','Ruin','Kust'].includes(terrain)||!['Mysterium','Hjältedåd','Intrig'].includes(theme)||!['Kort äventyr','Längre äventyr'].includes(length)||!['Låg','Medel','Hög'].includes(danger)||!Array.isArray(strengths)||strengths.some(x=>!['Förhandling','Smygande','Hantverk','Kunskap','Rörlighet'].includes(x)))throw Error('Välj giltiga ramar.');
  return {...selected,engine:3,contentVersion:5,catalog:structuredClone(family),seed,terrain,theme,length,danger,strengths:[...new Set(strengths)],type:'Öppen situation'};
}

export function blueprintParts(adventure){
  const s=adventure.situation;
  return s.config.catalog.axes.map(axis=>({key:axis.key,label:axis.label,value:s.config[axis.key],locked:s.locks.includes(axis.key),options:axis.options.map(item=>({id:item.id,label:item.label,compatible:supportsBlueprint({...s.config,[axis.key]:item.id})}))}));
}
