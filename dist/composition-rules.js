import {operations,defaultCatalog} from './composition-content.js';
import {seededRandom} from './random.js';
export const compositionKeys=['first','second','reserve','passage','obstacle'];
const pools={first:'activities',second:'activities',reserve:'reserves',passage:'passages',obstacle:'obstacles'};
const modes=['person','pack','cart','boat'],caps=['carry','hands','handling','craft'];
const str=x=>typeof x==='string'&&x.trim().length>0&&x.length<=1200;
const id=x=>typeof x==='string'&&/^[a-z][a-z0-9_-]{0,60}$/.test(x);
const unique=items=>new Set(items).size===items.length;

export function validateCatalog(catalog){
  const fail=()=>{throw Error('Byggdelarna behöver giltiga arbetsuppgifter, resurser och platsegenskaper.');};
  if(!catalog||Object.keys(pools).some(key=>!Array.isArray(catalog[pools[key]])))fail();
  for(const key of ['activities','reserves','passages','obstacles'])if(!catalog[key].length||catalog[key].length>30||!unique(catalog[key].map(x=>x.id))||catalog[key].some(x=>!id(x.id)))fail();
  // A component may describe its own work, but cannot smuggle in a pairing table.
  const independent=value=>{if(!value||typeof value!=='object')return;for(const [key,item]of Object.entries(value)){if(['cases','pairings','partner','story','start'].includes(key))fail();independent(item);}};
  independent(catalog);
  const resource=r=>{
    if(!r||!id(r.id)||!['label','track','limit'].every(key=>str(r[key]))||!modes.includes(r.mode)||typeof r.mobile!=='boolean'||typeof r.reusable!=='boolean'||typeof r.consent!=='boolean'||!r.capacity||!Object.keys(r.capacity).length||Object.entries(r.capacity).some(([key,value])=>!caps.includes(key)||!Number.isInteger(value)||value<1||value>20))fail();
  };
  for(const a of catalog.activities){
    if(!['label','role','site','local'].every(key=>str(a[key]))||!Array.isArray(a.offers)||!a.offers.length||a.offers.length>6||!unique(a.offers.map(x=>x.id)))fail();
    a.offers.forEach(resource);
    const t=a.task,op=operations[t?.operation],n=t?.need;
    if(!op||!op.accepts.includes(t.kind)||!t.params||op.fields.some(key=>!str(t.params[key]))||!(t.stock===null||str(t.stock))||!n||!caps.includes(n.capability)||!Number.isInteger(n.amount)||n.amount<1||n.amount>20||!str(n.label)||!Array.isArray(n.modes)||!n.modes.length||n.modes.some(x=>!modes.includes(x)))fail();
    if(/\[(guide|opponent|witness|site\.)/.test(JSON.stringify(a)))fail();
  }
  for(const r of catalog.reserves){resource(r);if(!['owner','site','terms'].every(key=>str(r[key])))fail();}
  for(const p of catalog.passages)if(!['label','tools','detour'].every(key=>str(p[key]))||!Array.isArray(p.modes)||!p.modes.length||p.modes.some(x=>!modes.includes(x))||!p.features||!Object.keys(p.features).length||Object.values(p.features).some(x=>!str(x)))fail();
  for(const o of catalog.obstacles)if(!['label','feature','cause','effect','clear','sign'].every(key=>str(o[key])))fail();
  return catalog;
}

export function satisfies(resource,need){
  return resource.mobile&&resource.reusable&&resource.consent&&need.modes.includes(resource.mode)&&(resource.capacity[need.capability]??0)>=need.amount;
}

export function dependencyBindings(catalog=defaultCatalog){
  validateCatalog(catalog);
  const result=[];
  for(const a of catalog.activities)for(const b of catalog.activities){
    if(a.id===b.id)continue;
    for(const aOffer of a.offers)for(const bOffer of b.offers)if(satisfies(bOffer,a.task.need)&&satisfies(aOffer,b.task.need))result.push({first:a.id,second:b.id,aOffer:aOffer.id,bOffer:bOffer.id});
  }
  return result;
}

const hasChoice=value=>Boolean(value&&value!=='Slumpa');
export function compositionConfigurations(options={}){
  const catalog=validateCatalog(options.catalog??defaultCatalog);
  for(const key of compositionKeys)if(hasChoice(options[key])&&!catalog[pools[key]].some(x=>x.id===options[key]))throw Error('Okänd byggdel: '+key+'.');
  const cycles=dependencyBindings(catalog).filter(row=>['first','second','aOffer','bOffer'].every(key=>!hasChoice(options[key])||row[key]===options[key]));
  const rows=[];
  for(const cycle of cycles){
    const a=catalog.activities.find(x=>x.id===cycle.first),b=catalog.activities.find(x=>x.id===cycle.second);
    for(const reserve of catalog.reserves){
      if(hasChoice(options.reserve)&&options.reserve!==reserve.id||!satisfies(reserve,a.task.need)&&!satisfies(reserve,b.task.need))continue;
      for(const passage of catalog.passages){
        if(hasChoice(options.passage)&&options.passage!==passage.id||!passage.modes.includes(reserve.mode))continue;
        for(const obstacle of catalog.obstacles)if((!hasChoice(options.obstacle)||options.obstacle===obstacle.id)&&Object.hasOwn(passage.features,obstacle.feature)){rows.push({...cycle,reserve:reserve.id,passage:passage.id,obstacle:obstacle.id});if(rows.length>10000)throw Error('För många fria byggdelar. Begränsa minst ett val.');}
      }
    }
  }
  return rows;
}

export const compositionFingerprint=config=>['v3.4',...compositionKeys.map(key=>config[key]),config.aOffer,config.bOffer].join('|');

export function chooseComposition(options={},history=[]){
  if(options.story&&options.story!=='dependency'&&options.story!=='Slumpa')throw Error('Den här motorn bygger ömsesidiga beroenden.');
  const catalog=structuredClone(validateCatalog(options.catalog??defaultCatalog)),seed=String(options.seed??crypto.randomUUID()).trim();
  if(!seed||seed.length>120)throw Error('Slumptalsfröet behöver 1–120 tecken.');
  const rng=seededRandom(seed),pick=list=>list[Math.floor(rng()*list.length)],rows=compositionConfigurations({...options,catalog});
  if(!rows.length)throw Error('Resurserna kan inte fylla varandras behov med de valda byggdelarna. Välj Slumpa eller byt en del.');
  const recent=history.slice(-30).map(x=>typeof x==='string'?x:x.fingerprint);
  const score=row=>recent.reduce((sum,old,index)=>sum+(old===compositionFingerprint(row)?10000:old.startsWith('v3.4|')?(old.split('|')[1]===row.first?8:0)+(old.split('|')[2]===row.second?8:0)+(old.split('|')[3]===row.reserve?2:0):0)*(index+1),0);
  const best=options.seed?0:Math.min(...rows.map(score)),selected=pick(options.seed?rows:rows.filter(row=>score(row)===best));
  const terrain=hasChoice(options.terrain)?options.terrain:pick(['Skog','Stad','Ruin','Kust']),theme=hasChoice(options.theme)?options.theme:pick(['Mysterium','Hjältedåd','Intrig']);
  const length=options.length??'Kort äventyr',danger=options.danger??'Medel',strengths=options.strengths??[];
  if(!['Skog','Stad','Ruin','Kust'].includes(terrain)||!['Mysterium','Hjältedåd','Intrig'].includes(theme)||!['Kort äventyr','Längre äventyr'].includes(length)||!['Låg','Medel','Hög'].includes(danger)||!Array.isArray(strengths)||strengths.some(x=>!['Förhandling','Smygande','Hantverk','Kunskap','Rörlighet'].includes(x)))throw Error('Välj giltiga ramar för äventyret.');
  return {...selected,story:'dependency',engine:3,contentVersion:4,catalog,seed,terrain,theme,length,danger,strengths:[...new Set(strengths)],type:'Öppen situation'};
}

export function compositionParts(adventure){
  const {config,locks}=adventure.situation;
  const labels={first:'Första verksamheten',second:'Andra verksamheten',reserve:'Hjälp utifrån',passage:'Reservens passage',obstacle:'Hinder vid passagen'};
  const base={...config};delete base.aOffer;delete base.bOffer;
  return compositionKeys.map(key=>({key,label:labels[key],value:config[key],locked:locks.includes(key),options:config.catalog[pools[key]].map(x=>({id:x.id,label:x.label,compatible:compositionConfigurations({...base,[key]:x.id}).length>0}))}));
}

export function compositionPlanEligibility(adventure,plan,world){
  const labels=adventure.situation.conditionLabels,missing=Object.entries(plan.requires??{}).filter(([key,value])=>world.conditions[key]!==value);
  return {ready:missing.length===0,missing:missing.map(([key,value])=>value?(labels[key]??key):'Villkoret behöver vara avslutat: '+(labels[key]??key))};
}
