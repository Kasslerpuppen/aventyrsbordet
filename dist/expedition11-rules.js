import {expeditionCatalog} from './expedition11-content.js';
import {seededRandom} from './random.js';
export const expeditionFamily=c=>c?.edition===11?c:expeditionCatalog;
export const expeditionValues=c=>Object.fromEntries(c.catalog.axes.map(a=>[a.key,a.options.find(o=>o.id===c[a.key])]));
const fixed=x=>typeof x==='string'&&x&&x!=='Slumpa';
const shuffle=(xs,rng)=>{const a=[...xs];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
export function* expeditionRows(options={},rng=null){
 const catalog=expeditionFamily(options.catalog),pools=catalog.axes.map(a=>{const p=fixed(options[a.key])?a.options.filter(o=>o.id===options[a.key]):a.options;return rng?shuffle(p,rng):p;});
 function* visit(index,row,values){
  if(index===catalog.axes.length){const caps=new Set(Object.values(values).flatMap(v=>v.provides??[]));if(Object.values(values).every(v=>(v.needs??[]).every(k=>caps.has(k))))yield{family:'expedition',...row};return;}
  const key=catalog.axes[index].key;for(const value of pools[index])yield*visit(index+1,{...row,[key]:value.id},{...values,[key]:value});
 }
 yield*visit(0,{},{});
}
export const supportsExpedition=c=>!expeditionRows(c).next().done;
export const expeditionFingerprint=c=>['v3.11',...c.catalog.axes.map(a=>c[a.key])].join('|');
export function chooseExpedition(options={},history=[]){
 const catalog=structuredClone(expeditionFamily(options.catalog)),seed=String(options.seed??crypto.randomUUID()).trim();
 if(!seed||seed.length>120||catalog.axes.length!==6||new Set(catalog.axes.map(a=>a.key)).size!==6)throw Error('Välj sex giltiga byggdelar och ett frö med 1–120 tecken.');
 const rng=seededRandom(seed),recent=new Set(history.slice(-30).map(x=>typeof x==='string'?x:x.fingerprint));let first,selected;
 for(const row of expeditionRows({...options,catalog},rng)){first??=row;if(options.seed||!recent.has(expeditionFingerprint({...row,catalog}))){selected=row;break;}}
 selected??=first;if(!selected)throw Error('Platsen saknar det som den valda magiska regeln behöver. Ändra ett val.');
 const pick=p=>p[Math.floor(rng()*p.length)],terrain=fixed(options.terrain)?options.terrain:pick(['Skog','Stad','Ruin','Kust']),theme=fixed(options.theme)?options.theme:pick(['Mysterium','Hjältedåd','Intrig']),length=options.length??'Kort äventyr',danger=options.danger??'Medel',strengths=options.strengths??[];
 if(!['Skog','Stad','Ruin','Kust'].includes(terrain)||!['Mysterium','Hjältedåd','Intrig'].includes(theme)||!['Kort äventyr','Längre äventyr'].includes(length)||!['Låg','Medel','Hög'].includes(danger)||!Array.isArray(strengths)||strengths.some(x=>!['Förhandling','Smygande','Hantverk','Kunskap','Rörlighet'].includes(x)))throw Error('Välj giltiga ramar.');
 return{...selected,engine:3,contentVersion:11,catalog,seed,terrain,theme,length,danger,strengths:[...new Set(strengths)],type:'Öppen situation'};
}
export const expeditionParts=a=>a.situation.config.catalog.axes.map(axis=>({key:axis.key,label:axis.label,value:a.situation.config[axis.key],locked:a.situation.locks.includes(axis.key),options:axis.options.map(o=>({id:o.id,label:o.label,compatible:supportsExpedition({...a.situation.config,[axis.key]:o.id})}))}));
