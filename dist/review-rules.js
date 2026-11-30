import {reviewCatalogs,dependencyCatalog} from './review-content.js';
import {blueprintCompatible} from './blueprint-rules.js';
import {questCompatible} from './quest-rules.js';
import {chooseComposition,compositionConfigurations,compositionParts} from './composition-rules.js';
import {seededRandom} from './random.js';
const fixed=x=>typeof x==='string'&&x&&x!=='Slumpa';
export const isReviewedQuest=f=>['menace','expedition'].includes(f);
export const reviewFamily=(id,catalog)=>catalog?.id===id?catalog:reviewCatalogs[id];
export const reviewValues=c=>Object.fromEntries(c.catalog.axes.map(a=>[a.key,a.options.find(o=>o.id===c[a.key])]));
const shuffle=(xs,rng)=>{const a=[...xs];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
export function* reviewRows(options={},rng=null){
 if(options.family==='dependency'){
  const catalog=options.catalog??dependencyCatalog;
  for(const row of compositionConfigurations({...options,catalog}))for(const pressure of catalog.pressures??dependencyCatalog.pressures)if(!fixed(options.pressure)||pressure.id===options.pressure)yield{family:'dependency',...row,pressure:pressure.id};
  return;
 }
 const catalog=reviewFamily(options.family,options.catalog);if(!catalog)return;
 const pools=catalog.axes.map(a=>{const p=fixed(options[a.key])?a.options.filter(o=>o.id===options[a.key]):a.options;return rng?shuffle(p,rng):p;});
 function* visit(index,row,values){
  if(index===catalog.axes.length){if((isReviewedQuest(catalog.id)?questCompatible:blueprintCompatible)(values))yield{family:catalog.id,...row};return;}
  const key=catalog.axes[index].key;for(const value of pools[index])yield*visit(index+1,{...row,[key]:value.id},{...values,[key]:value});
 }
 yield*visit(0,{},{});
}
export const supportsReview=options=>!reviewRows(options).next().done;
export const reviewConfigurations=options=>[...reviewRows(options)];
export const reviewFingerprint=c=>['v3.9',c.family,...(c.family==='dependency'?['first','second','reserve','passage','obstacle','aOffer','bOffer','pressure']:c.catalog.axes.map(a=>a.key)).map(k=>c[k])].join('|');
export function chooseReview(options={},history=[]){
 const seed=String(options.seed??crypto.randomUUID()).trim();if(!seed||seed.length>120)throw Error('Fröet behöver vara 1–120 tecken.');
 const catalog=structuredClone(options.family==='dependency'?(options.catalog??dependencyCatalog):reviewFamily(options.family,options.catalog));
 if(!catalog)throw Error('Grundhistorien saknas.');
 const rng=seededRandom(seed),recent=new Set(history.slice(-30).map(x=>typeof x==='string'?x:x.fingerprint));let first,selected;
 const rows=reviewRows({...options,catalog},rng);
 // Dependency rows are finite; randomize them too rather than always selecting the first cycle.
 const sequence=options.family==='dependency'?shuffle([...rows],rng):rows;
 for(const row of sequence){first??=row;if(options.seed||!recent.has(reviewFingerprint({...row,catalog}))){selected=row;break;}}
 selected??=first;if(!selected)throw Error('Byggdelarna passar inte ihop. Byt fler delar tillsammans.');
 if(options.family==='dependency')return {...chooseComposition({...options,...selected,catalog,seed}),family:'dependency',pressure:selected.pressure,contentVersion:9};
 const pick=p=>p[Math.floor(rng()*p.length)],terrain=fixed(options.terrain)?options.terrain:pick(['Skog','Stad','Ruin','Kust']),theme=fixed(options.theme)?options.theme:pick(['Mysterium','Hjältedåd','Intrig']),length=options.length??'Kort äventyr',danger=options.danger??'Medel',strengths=options.strengths??[];
 if(!['Skog','Stad','Ruin','Kust'].includes(terrain)||!['Mysterium','Hjältedåd','Intrig'].includes(theme)||!['Kort äventyr','Längre äventyr'].includes(length)||!['Låg','Medel','Hög'].includes(danger)||!Array.isArray(strengths)||strengths.some(x=>!['Förhandling','Smygande','Hantverk','Kunskap','Rörlighet'].includes(x)))throw Error('Välj giltiga ramar.');
 return {...selected,engine:3,contentVersion:9,catalog,seed,terrain,theme,length,danger,strengths:[...new Set(strengths)],type:'Öppen situation'};
}
export function reviewParts(a){
 const s=a.situation,c=s.config;
 if(c.family==='dependency')return [...compositionParts(a).map(p=>({...p,options:p.options.map(o=>({...o,compatible:supportsReview({...c,[p.key]:o.id,aOffer:undefined,bOffer:undefined})}))})),{key:'pressure',label:'Motståndets utveckling',value:c.pressure,locked:s.locks.includes('pressure'),options:c.catalog.pressures.map(p=>({id:p.id,label:p.label,compatible:true}))}];
 return c.catalog.axes.map(axis=>({key:axis.key,label:axis.label,value:c[axis.key],locked:s.locks.includes(axis.key),options:axis.options.map(o=>({id:o.id,label:o.label,compatible:supportsReview({...c,[axis.key]:o.id})}))}));
}
