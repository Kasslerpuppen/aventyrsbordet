import {action as a,actor as n,scene as s} from '../../contracts.js';
import {roots} from '../established.js';
import {deSistaArvtagarnaSource as source} from './de-sista-arvtagarna-source.js';

const id='de-sista-arvtagarna';
const causes=['a','b','c'];
const slots=['opening','middle','finale'];
const selectors=[['event','encounter','choice'],['incident','dispute','demonstration'],['threshold','claimant','pledge']];
const operationByPath={a:['recognize','organize','access'],b:['survey','repair','bargain'],c:['organize','bargain','allocate']};
const domains={a:['field','field','councilYard'],b:['field','building','campCircle'],c:['campCircle','field','field']};
const placeTypes={a:['site','site','site'],b:['site','site','site'],c:['site','site','site']};
const placeNameKinds={a:['Ort','Ort','Ort'],b:['Ort','Ort','Ort'],c:['Ort','Ort','Ort']};
const get=(record,label)=>record?.[label]??'';
const getStarting=(record,label)=>Object.entries(record??{}).find(([key])=>key.startsWith(label))?.[1]??'';
const motivation=record=>get(record,'Mål och personligt motiv').replace(/^Vill\s+/i,'').replace(/^./,letter=>letter.toLocaleLowerCase('sv-SE')).replace(/[.!?]+$/,'');
const voice=record=>get(record,'Röst eller kort gestaltande ankare').replace(/^[\s"“”«»]+|[\s"“”«»]+$/g,'');
const cleanHeading=value=>value.replace(/^(?:Öppningsform|Mittform|Finalform)\s+[A-C]\d+\s+–\s*/,'');
const sourceId=value=>value.match(/\b([ABC]\d+)\s+–/)?.[1]??'';

function actorsFor(c){
 const pack=source[c];
 return Object.fromEntries(['contact','expert','authority'].map(slot=>{
  const f=pack.actors[slot].fields;
  return [slot,n(pack.actors[slot].title,motivation(f),voice(f),get(f,'Lojalitet/berörd grupp'),[`Funktion i konflikten: ${get(f,'Funktion i konflikten')}`,get(f,'Kompetens, mandat och resurser'),get(f,'Begränsning eller rädsla som påverkar beslut')].filter(Boolean).join(' '))];
 }));
}

function splitCriteria(value,title){
 const raw=String(value??'');
 const source=raw.includes(';')?raw:raw.replace(/ och /,'; ');
 return source.split(/;\s*|\n(?=\s*\d+[.)]\s*)/).map(x=>x.replace(/^\s*\d+[.)]\s*/,'').trim()).filter(Boolean);
}
function knowledgeFor(c){
 const questions=source[c].knowledge.map(q=>{
  const criteria=splitCriteria(get(q,'Två oberoende kriterier som prövas'),q.title);
  if(criteria.length!==2)throw new Error(`DEL 6 kräver två kriterier: ${c}/${q.title} (${criteria.length})`);
  return {question:q.title,scope:get(q,'Vad rollpersonerna försöker fastställa'),evidence:get(q,'Belägg och åtkomstväg'),criteria,support:get(q,'Vad som stöder påståendet'),against:get(q,'Verkliga motbelägg'),limit:get(q,'Slutsatsgräns vid otillräckligt eller motsägande fynd'),consequences:get(q,'Vilka handlingar ett styrkt fynd möjliggör eller gör säkrare')};
 });
 const first=questions[0],core=source[c].core;
 const context=[`Omvärldens tro: ${getStarting(core,'Omvärldens tro')}`,`Öppen fråga: ${core['Kvarvarande okänd eller omtvistad fråga']}`,`Svårt val: ${core['Svårt val']}`].join(' ');
 return {name:`${c.toUpperCase()} · Kunskap och belägg`,fact:core['Dold sanning/verklig orsak'],criteria:first.criteria,setup:[context,...questions.map(q=>q.evidence)].join(' '),support:questions.map(q=>q.support).join(' '),against:questions.map(q=>q.against).join(' '),reserve:questions.map(q=>q.limit).join(' '),proposal:questions.map(q=>q.consequences).join(' '),presentation:'adventure',materials:false,questions};
}

function actionsFor(c,formIndex,slotIndex){
 const pack=source[c],local=get(pack.forms[formIndex],'Tillämpliga handlingsvägar').toLocaleLowerCase('sv-SE');
 const indices=pack.actions.flatMap((row,index)=>local.includes(row.title.toLocaleLowerCase('sv-SE'))?[index]:[]);
 return indices.map((globalIndex,pathIndex)=>{
  const row=pack.actions[globalIndex];
  const operation=slotIndex===2?(pathIndex%2===0?'settle':'disperse'):operationByPath[c][globalIndex];
  const check=[get(row,'Prövning'),get(row,'Förutsättningar')].filter(Boolean).join(' ');
  return a(operation,row.title,check,get(row,'Framgång'),get(row,'Misslyckande'));
 });
}
function foreground(row){
 const body=Object.values(row).filter(value=>typeof value==='string').join(' ');
 return ['contact','expert','authority'].filter(slot=>body.includes(`{{${slot}}}`));
}
function makeScenes(c){
 const pack=source[c];
 return slots.map((slot,slotIndex)=>{
  const rows=pack.forms.slice(slotIndex*3,slotIndex*3+3);
  const forms=Object.fromEntries(rows.map((row,formIndex)=>{
   const absoluteIndex=slotIndex*3+formIndex,place=pack.places[slot]?.fields??{};
   const localActions=get(row,'Tillämpliga handlingsvägar'),title=cleanHeading(row.heading),actors=foreground(row);
   return [selectors[slotIndex][formIndex],{
    title,sourceId:sourceId(row.heading),place:get(row,'Plats och rumsliga villkor'),
    domain:domains[c][slotIndex],placeType:placeTypes[c][slotIndex],placeSize:2,
    placeUse:[place['Dramatiskt syfte'],place['Vad rollpersonerna kan se, nå och använda'],place['Geografi och alternativa vägar'],place['Resurser och tillträden'],place['Begränsningar och faror'],get(row,'Plats och rumsliga villkor')].filter(Boolean).join(' '),
    placeNameKind:placeNameKinds[c][slotIndex],
    situation:[get(row,'Spelledarsituation'),localActions?`Scenens möjliga handlingar: ${localActions}`:''].filter(Boolean).join(' '),
    clues:get(row,'Ledtrådar och belägg'),waiting:get(row,'Väntan/uteblivet ingripande'),
    readsByLength:{short:get(row,'Läs högt – kort'),long:get(row,'Läs högt – lång')},
    actions:actionsFor(c,absoluteIndex,slotIndex),foreground:actors,access:'open',
    quest:pack.core['Rollpersonernas mål och förändringsutrymme'],
    stakes:pack.core['Insatser och konkret följd av uteblivet ingripande']
   }];
  }));
  const primary=forms[selectors[slotIndex][0]];
  return s(primary.title,primary.place,domains[c][slotIndex],rows.map(row=>get(row,'Läs högt – kort')),primary.situation,primary.clues,primary.waiting,primary.actions,primary.place,{
   placeType:placeTypes[c][slotIndex],placeSize:2,placeUse:primary.placeUse,placeNameKind:primary.placeNameKind,
   foreground:primary.foreground,access:'open',quest:primary.quest,stakes:primary.stakes,forms
  });
 });
}
function afterplaysFor(c){
 return source[c].afterplays.map((row,index)=>({id:`${c}-${String(index+1).padStart(2,'0')}`,title:row.title,condition:get(row,'Villkor som måste vara uppfyllt'),guidance:get(row,'Spelledarstöd när villkoret är uppfyllt'),consequences:get(row,'Omedelbara, mänskliga och större konsekvenser'),conflict:get(row,'Kvarstående konflikt'),continuation:get(row,'Möjlig fortsättning')}));
}
function pack(c){
 const src=source[c],core=src.core,backgroundParts=src.background.split(/\n\n/).filter(Boolean),scenes=makeScenes(c);
 if(backgroundParts.length<3){const first=backgroundParts.shift().split(/(?<=[.!?])\s+/);backgroundParts.unshift(first[0],first[1],first.slice(2).join(' '));}
 const background=backgroundParts;
 return {
  id,family:'departure',realm:'north',title:'De sista arvtagarna · '+src.title,
  label:src.title,premise:core['Aktuell premiss och kris'],
  goal:core['Rollpersonernas mål och förändringsutrymme'],secret:core['Dold sanning/verklig orsak'],stakes:core['Insatser och konkret följd av uteblivet ingripande'],
  reward:core['Belöning och möjlig fortsättning'],continuation:source[c].afterplays.map(x=>get(x,'Möjlig fortsättning')).filter(Boolean).join(' '),
  relations:src.relations,actors:actorsFor(c),scenes,
  // The manuscript defines one record item. The shared catalog contract only accepts zero or two implements.
  implements:[],itemReveals:[],
  tones:src.tones.map(x=>`${x.title}: ${x.text}`),motifs:src.motifs.map(x=>`${x.title}: ${x.text}`),knowledge:knowledgeFor(c),afterplays:afterplaysFor(c),
  background,foreground:scenes.map(scene=>scene.foreground),access:['open','open','open'],playProfile:src.playProfile,
  presentation:{label:src.title,background,foreground:scenes.map(scene=>scene.foreground),access:['open','open','open']}
 };
}
const {stock:unusedStock,...departureBase}=structuredClone(roots);
export const deSistaArvtagarnaBase={...departureBase,...pack('a'),id,title:'De sista arvtagarna'};
export const deSistaArvtagarnaVariants=causes.map(c=>pack(c));
