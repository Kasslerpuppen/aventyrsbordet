import {spreadCatalog} from './spread-content.js';
import {seededRandom} from './random.js';
export const spreadFamily=catalog=>catalog?.id==='spread'&&[8,9].includes(catalog.edition)?catalog:spreadCatalog;
export const spreadValues=c=>Object.fromEntries(c.catalog.axes.map(a=>[a.key,a.options.find(x=>x.id===c[a.key])]));
const fixed=x=>typeof x==='string'&&x&&x!=='Slumpa';
export function supportsSpreadValues(v){
  if(v.effect&&v.carrier&&!v.carrier.recipients.includes(v.effect.recipient))return false;
  if(v.network&&v.carrier&&(v.network.rejectCarrierCaps??[]).some(x=>v.carrier.properties?.[x]))return false;
  const facets=Object.values(v).flatMap(x=>x.playFacets??[]);return new Set(facets).size===facets.length;
}
export function* spreadRows(options={}){
  const catalog=spreadFamily(options.catalog);
  function* visit(i,row,v){if(i===catalog.axes.length){yield {family:'spread',...row};return;}const a=catalog.axes[i];for(const x of a.options.filter(x=>!fixed(options[a.key])||x.id===options[a.key])){const next={...v,[a.key]:x};if(supportsSpreadValues(next))yield* visit(i+1,{...row,[a.key]:x.id},next);}}
  yield* visit(0,{},{});
}
export const supportsSpread=options=>!spreadRows(options).next().done;
export const spreadFingerprint=c=>[spreadFamily(c.catalog).edition===9?'v3.9':'v3.8','spread',...spreadFamily(c.catalog).axes.map(a=>c[a.key])].join('|');
export function chooseSpread(options={},history=[]){
  const catalog=spreadFamily(options.catalog);if(catalog.axes.length!==7||new Set(catalog.axes.map(a=>a.key)).size!==7||catalog.axes.some(a=>!a.options.length||a.options.length>40))throw Error('Välj sju giltiga byggdelar.');
  const seed=String(options.seed??crypto.randomUUID()).trim();if(!seed||seed.length>120)throw Error('Fröet behöver 1–120 tecken.');
  const rng=seededRandom(seed),pick=p=>p[Math.floor(rng()*p.length)],rows=[...spreadRows(options)],recent=new Set(history.slice(-30).map(x=>typeof x==='string'?x:x.fingerprint));
  if(!rows.length)throw Error('De valda byggdelarna passar inte ihop. Byt en del eller välj Slumpa.');
  const fresh=options.seed?rows:rows.filter(c=>!recent.has(spreadFingerprint({...c,catalog}))),chosen=pick(fresh.length?fresh:rows),terrain=fixed(options.terrain)?options.terrain:pick(['Skog','Stad','Ruin','Kust']),theme=fixed(options.theme)?options.theme:pick(['Mysterium','Hjältedåd','Intrig']),length=options.length??'Kort äventyr',danger=options.danger??'Medel',strengths=options.strengths??[];
  if(!['Skog','Stad','Ruin','Kust'].includes(terrain)||!['Mysterium','Hjältedåd','Intrig'].includes(theme)||!['Kort äventyr','Längre äventyr'].includes(length)||!['Låg','Medel','Hög'].includes(danger)||!Array.isArray(strengths)||strengths.some(x=>!['Förhandling','Smygande','Hantverk','Kunskap','Rörlighet'].includes(x)))throw Error('Välj giltiga ramar.');
  return {...chosen,engine:3,contentVersion:8,catalog:structuredClone(catalog),seed,terrain,theme,length,danger,strengths:[...new Set(strengths)],type:'Öppen situation'};
}
export const spreadParts=a=>a.situation.config.catalog.axes.map(axis=>({key:axis.key,label:axis.label,value:a.situation.config[axis.key],locked:a.situation.locks.includes(axis.key),options:axis.options.map(x=>({id:x.id,label:x.label,compatible:supportsSpread({...a.situation.config,[axis.key]:x.id})}))}));
