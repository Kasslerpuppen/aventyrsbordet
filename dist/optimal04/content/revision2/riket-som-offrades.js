import {action as a,actor as n,implement as i,scene as s} from '../../contracts.js';
import {bells} from '../order.js';
import {riketSource as source} from './riket-som-offrades-source.js';

const id='riket-som-offrades';
const causes=['a','b','c'];
const slots=['opening','middle','finale'];
const selectors=[['event','encounter','choice'],['incident','dispute','demonstration'],['threshold','claimant','pledge']];
// DEL 5 paths selected for each DEL 2–4 form, in manuscript order.
const pathMap={
 a:[[0,1],[0,1],[0,1],[0,2],[1,2],[0,1],[0,2],[2,0],[1,0]],
 b:[[0,2],[0,2],[0,1],[0,2],[1,2],[0,1],[0,2],[1,0],[2,0]],
 c:[[0,2],[0,2],[0,1],[0,2],[2,1],[0,2],[1,0],[1,0],[2,0]]
};
const operationByPath={
 a:['organize','bargain','witness'],
 b:['organize','witness','bargain'],
 c:['mitigate','witness','bargain']
};
const placeKinds={a:['city','site','site'],b:['mine','site','site'],c:['site','site','site']};
const domains={a:['quay','sluice','building'],b:['lift','building','building'],c:['channel','building','sluice']};
const placeNameKinds={a:['Ort','Vatten','Ruin'],b:['Berg','Ruin','Ruin'],c:['Ort','Ort','Vatten']};
const get=(record,label)=>record?.[label]??'';
const cleanHeading=value=>value.replace(/^(?:Öppningsform|Mittform|Finalform)\s+[A-C]\d+\s+–\s*/,'');
const sourceId=value=>value.match(/\b([ABC]\d+)\s+–/)?.[1]??'';

function actorsFor(c){
 const pack=source[c];
 return Object.fromEntries(['contact','expert','authority'].map(slot=>{
  const f=pack.actors[slot].fields;
  return [slot,n(get(f,'Funktion i konflikten'),get(f,'Mål och personligt motiv'),get(f,'Röst eller kort gestaltande ankare'),get(f,'Lojalitet/berörd grupp'),[get(f,'Kompetens, mandat och resurser'),get(f,'Begränsning eller rädsla som påverkar beslut')].filter(Boolean).join(' '))];
 }));
}

function itemFor(row,index){
 const limit=get(row,'Begränsning och förutsättning');
 return i(row.title,get(row,'Fysisk beskrivning och ursprung'),get(row,'Vad rollpersonerna kan göra med föremålet'),limit,index===0?'survey':'witness',get(row,'Vad rollpersonerna kan göra med föremålet'),get(row,'Scen eller kunskapsprövning som avslöjar det'),get(row,'Vad användningen faktiskt förändrar eller riskerar'),limit);
}

function knowledgeFor(c){
 const questions=source[c].knowledge.map(q=>{
  const raw=get(q,'Två oberoende kriterier som prövas');
  const criteria=raw.split(/;\s*/).map(value=>value.replace(/^\d+[.)]\s*/,'').trim()).filter(Boolean);
  if(criteria.length!==2)throw new Error(`DEL 6 kräver två kriterier: ${c}/${q.title}`);
  return {question:q.title,scope:get(q,'Vad rollpersonerna försöker fastställa'),evidence:get(q,'Belägg och åtkomstväg'),criteria,support:get(q,'Vad som stöder påståendet'),against:get(q,'Verkliga motbelägg'),limit:get(q,'Slutsatsgräns vid otillräckligt eller motsägande fynd'),consequences:get(q,'Vilka handlingar ett styrkt fynd möjliggör eller gör säkrare')};
 });
 const first=questions[0];
 const core=source[c].core;
 const context=[`Omvärldens tro: ${core['Omvärldens tro']}`,`Öppen fråga: ${core['Kvarvarande okänd eller omtvistad fråga']}`,`Svårt val: ${core['Svårt val']}`].join(' ');
 return {name:`${c.toUpperCase()} · Kunskap och belägg`,fact:core['Dold sanning/verklig orsak'],criteria:first.criteria,setup:[context,...questions.map(q=>q.evidence)].join(' '),support:questions.map(q=>q.support).join(' '),against:questions.map(q=>q.against).join(' '),reserve:questions.map(q=>q.limit).join(' '),proposal:questions.map(q=>q.consequences).join(' '),presentation:'adventure',questions};
}

function actionsFor(c,formIndex,slotIndex){
 const pack=source[c],indices=pathMap[c][formIndex];
 return indices.map((globalIndex,pathIndex)=>{
  const row=pack.actions[globalIndex];
  const operation=slotIndex===2?(pathIndex===0?'reform':'withdraw'):operationByPath[c][globalIndex];
  const check=[get(row,'Prövning'),get(row,'Förutsättningar')].filter(Boolean).join(' ');
  return a(operation,row.title,check,get(row,'Framgång'),get(row,'Misslyckande'));
 });
}

function formForeground(row){
 const body=Object.values(row).filter(value=>typeof value==='string').join(' ');
 return ['contact','expert','authority'].filter(slot=>body.includes(`{{${slot}}}`));
}

function makeScenes(c){
 const pack=source[c];
 return slots.map((slot,slotIndex)=>{
  const rows=pack.forms.slice(slotIndex*3,slotIndex*3+3);
  const forms=Object.fromEntries(rows.map((row,formIndex)=>{
   const absoluteIndex=slotIndex*3+formIndex,place=pack.places[slot]?.fields??{};
   const localActions=get(row,'Tillämpliga handlingsvägar'),title=cleanHeading(row.heading);
   const foreground=formForeground(row);
   return [selectors[slotIndex][formIndex],{
    title,sourceId:sourceId(row.heading),place:get(row,'Plats och rumsliga villkor'),
    domain:domains[c][slotIndex],placeType:placeKinds[c][slotIndex],placeSize:2,
    placeUse:[place['Dramatiskt syfte'],place['Vad spelarna kan se, nå och använda'],place['Geografi och alternativa vägar'],place['Resurser och tillträden'],place['Begränsningar och faror'],get(row,'Plats och rumsliga villkor')].filter(Boolean).join(' '),
    placeNameKind:placeNameKinds[c][slotIndex],
    situation:[get(row,'Spelledarsituation'),localActions?`Scenens möjliga handlingar: ${localActions}`:''].filter(Boolean).join(' '),
    clues:get(row,'Ledtrådar och belägg'),waiting:get(row,'Väntan/uteblivet ingripande'),
    readsByLength:{short:get(row,'Läs högt – kort'),long:get(row,'Läs högt – lång')},
    actions:actionsFor(c,absoluteIndex,slotIndex),foreground,access:'open',
    quest:pack.core['Rollpersonernas mål och förändringsutrymme'],
    stakes:pack.core['Insatser och konkret följd av uteblivet ingripande']
   }];
  }));
  const primary=forms[selectors[slotIndex][0]];
  return s(primary.title,primary.place,domains[c][slotIndex],rows.map(row=>get(row,'Läs högt – kort')),primary.situation,primary.clues,primary.waiting,primary.actions,primary.place,{
   placeType:placeKinds[c][slotIndex],placeSize:2,placeUse:primary.placeUse,placeNameKind:primary.placeNameKind,
   foreground:primary.foreground,access:'open',quest:primary.quest,stakes:primary.stakes,forms
  });
 });
}

function afterplaysFor(c){
 return source[c].afterplays.map((row,index)=>({id:`${c}-${String(index+1).padStart(2,'0')}`,title:row.title,condition:get(row,'Villkor som måste vara uppfyllt'),guidance:get(row,'Spelledarstöd när villkoret är uppfyllt'),consequences:get(row,'Omedelbara, mänskliga och större konsekvenser'),conflict:get(row,'Kvarstående konflikt'),continuation:get(row,'Möjlig fortsättning')}));
}

function pack(c){
 const src=source[c],core=src.core,paragraphs=src.background.split(/\n\n/).filter(Boolean);
 const splitAt=paragraphs[0].indexOf('. ');
 const background=splitAt>0?[paragraphs[0].slice(0,splitAt+1),paragraphs[0].slice(splitAt+2),...paragraphs.slice(1)]:[core['Aktuell premiss och kris'],...paragraphs];
 const tones=src.tones.map(x=>`${x.title}: ${x.text}`),motifs=src.motifs.map(x=>`${x.title}: ${x.text}`);
 const scenes=makeScenes(c);
 return {
  id,family:'order',realm:'north',title:'Riket som offrades · '+src.title,
  label:src.title,premise:core['Aktuell premiss och kris'],secret:core['Dold sanning/verklig orsak'],
  goal:core['Rollpersonernas mål och förändringsutrymme'],stakes:core['Insatser och konkret följd av uteblivet ingripande'],
  reward:core['Belöning och möjlig fortsättning'],continuation:src.afterplays.map(x=>get(x,'Möjlig fortsättning')).filter(Boolean).join(' '),
  relations:src.relations,actors:actorsFor(c),scenes,
  implements:src.implements.map(itemFor),
  itemReveals:src.implements.map(row=>`${row.title}: ${get(row,'Vad användningen faktiskt förändrar eller riskerar')}`),
  tones,motifs,knowledge:knowledgeFor(c),afterplays:afterplaysFor(c),
  background,foreground:scenes.map(scene=>scene.foreground),access:['open','open','open'],playProfile:src.playProfile,
  presentation:{label:src.title,background,foreground:scenes.map(scene=>scene.foreground),access:['open','open','open']}
 };
}

export const riketBase={...structuredClone(bells),id,title:'Riket som offrades'};
export const riketVariants=causes.map(c=>pack(c));
