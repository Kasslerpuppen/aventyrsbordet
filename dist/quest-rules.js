import {questCatalog} from './quest-content.js';
import {seededRandom} from './random.js';
export const questFamilies=questCatalog.families.map(({id,label,start})=>({id,label,start}));
export const questFamily=(id,catalog)=>catalog?.id===id?catalog:questCatalog.families.find(f=>f.id===id);
const fixed=value=>typeof value==='string'&&value&&value!=='Slumpa';
const capabilities=values=>new Set(Object.values(values).flatMap(value=>[...(value.provides??[]),...Object.entries(value.properties??{}).filter(([,v])=>v).map(([key])=>key)]));
const validNeeds=(values,available)=>Object.values(values).every(value=>(value.requires??[]).every(key=>available.has(key))&&(!value.asset||available.has(value.asset)));
export const questCompatible=values=>validNeeds(values,capabilities(values));
export function questValues(config){
  const family=questFamily(config.family,config.catalog);
  if(!family)throw Error('Grundhistorien saknas.');
  return Object.fromEntries(family.axes.map(axis=>{const value=axis.options.find(option=>option.id===config[axis.key]);if(!value)throw Error('Ett val saknas: '+axis.label+'.');return [axis.key,value];}));
}
const shuffled=(values,rng)=>{const result=[...values];for(let i=result.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;};
export function* questRows(options={},rng=null){
  const family=questFamily(options.family,options.catalog);if(!family)return;
  const pools=family.axes.map(axis=>fixed(options[axis.key])?axis.options.filter(x=>x.id===options[axis.key]):rng?shuffled(axis.options,rng):axis.options);
  function* visit(index,row,values){
    const possible=capabilities({...values,...Object.fromEntries(pools.slice(index).flat().map((v,i)=>['remaining'+i,v]))});
    if(!validNeeds(values,possible))return;
    if(index===family.axes.length){if(questCompatible(values))yield {family:family.id,...row};return;}
    const key=family.axes[index].key;for(const value of pools[index])yield* visit(index+1,{...row,[key]:value.id},{...values,[key]:value});
  }
  yield* visit(0,{},{});
}
export const supportsQuest=options=>!questRows(options).next().done;
export const questConfigurations=options=>[...questRows(options)];
export const questFingerprint=config=>['v3.6',config.family,...questFamily(config.family,config.catalog).axes.map(a=>config[a.key])].join('|');
export function chooseQuest(options={},history=[]){
  const family=questFamily(options.family,options.catalog);
  if(!family||family.axes.length!==7||new Set(family.axes.map(a=>a.key)).size!==7||family.axes.some(a=>!Array.isArray(a.options)||!a.options.length||a.options.length>30))throw Error('Grundhistorien har ogiltiga byggdelar.');
  const seed=String(options.seed??crypto.randomUUID()).trim();if(!seed||seed.length>120)throw Error('Fröet behöver vara 1–120 tecken.');
  const rng=seededRandom(seed),rows=questRows(options,rng),recent=new Set(history.slice(-30).map(x=>typeof x==='string'?x:x.fingerprint));let selected=null,first=null;
  for(const row of rows){first??=row;if(options.seed||!recent.has(questFingerprint({...row,catalog:family}))){selected=row;break;}}
  selected??=first;if(!selected)throw Error('Byggdelarna passar inte ihop. Byt ett val eller välj Slumpa.');
  const pick=pool=>pool[Math.floor(rng()*pool.length)],terrain=fixed(options.terrain)?options.terrain:pick(['Skog','Stad','Ruin','Kust']),theme=fixed(options.theme)?options.theme:pick(['Mysterium','Hjältedåd','Intrig']);
  const length=options.length??'Kort äventyr',danger=options.danger??'Medel',strengths=options.strengths??[];
  if(!['Skog','Stad','Ruin','Kust'].includes(terrain)||!['Mysterium','Hjältedåd','Intrig'].includes(theme)||!['Kort äventyr','Längre äventyr'].includes(length)||!['Låg','Medel','Hög'].includes(danger)||!Array.isArray(strengths)||strengths.some(x=>!['Förhandling','Smygande','Hantverk','Kunskap','Rörlighet'].includes(x)))throw Error('Välj giltiga ramar.');
  return {...selected,engine:3,contentVersion:6,seed,catalog:structuredClone(family),terrain,theme,length,danger,strengths:[...new Set(strengths)],type:'Öppen situation'};
}
export const questParts=a=>a.situation.config.catalog.axes.map(axis=>({key:axis.key,label:axis.label,value:a.situation.config[axis.key],locked:a.situation.locks.includes(axis.key),options:axis.options.map(o=>({id:o.id,label:o.label,compatible:supportsQuest({...a.situation.config,[axis.key]:o.id})}))}));
