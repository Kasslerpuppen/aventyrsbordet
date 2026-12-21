import {action,actor} from '../../contracts.js';
import {manuscriptSource} from './de-brutna-edarnas-tid-source.js';
import {manuscriptForms} from './de-brutna-edarnas-tid-forms.js';

const id='de-brutna-edarnas-tid';
const mainSlots=['contact','expert','authority'];
const formKeys={opening:['event','encounter','choice'],middle:['incident','dispute','demonstration'],finale:['threshold','claimant','pledge']};
const extraStations={edrik:'middle',elin:'opening',tomas:'finale'};
const byCause=Object.fromEntries(['A','B','C'].map(cause=>[cause,manuscriptForms.filter(form=>form.code[0]===cause)]));

function placeLabel(text){return cleanInternalDel(text.split(';')[0].replace(/\s*\(DEL \d[^)]*\)\.?$/,'').trim());}
function actorGoal(text){return String(text).replace(/^\s*Vill\s+/i,'').replace(/[.!?\s]+$/,'').trim();}
function cleanInternalDel(text){return String(text??'').replace(/\s*\((?:Se\s+)?DEL\s+\d+(?:\.\d+)?[^)]*\)/gi,'').replace(/\s*;\s*se\s+DEL\s+\d+(?:\.\d+)?(?:,\s*[^.!?]+)?\.?/gi,'').replace(/\s*Se\s+DEL\s+\d+(?:\.\d+)?(?:,\s*[^.!?]+)?\./gi,'').replace(/\s*Se\s+DEL\s+\d+(?:\.\d+)?\s*:\s*(?:\*\*[^*]+\*\*(?:\s*(?:och|eller)\s*)?)+\.?/gi,'').replace(/\s*Se\s+DEL\s+\d+(?:\.\d+)?\s+för samlad kunskap och belägg\.?/gi,'').trim();}
function localClues(text){return cleanInternalDel(text)||'Inga särskilda ledtrådar är angivna för den här scenformen.';}
function domainFor(text){
 const t=text.toLocaleLowerCase('sv');
 if(/ränna|vattenverk|damm|lucka|fåra|sluss/.test(t))return 'sluice';
 if(/kaj|flod|färj|hamn|strand|mynning|brygga|pråm/.test(t))return 'quay';
 if(/edshus|sjukstuga|förråd|magasin|bostad|sal|rum|hus|gård/.test(t))return 'building';
 if(/väg|äng|by|fält|mark|stuga/.test(t))return 'field';
 return 'councilYard';
}
function actorSlots(text,p){
 const known=new Set([...mainSlots,...(p.extraActors??[]).map(x=>x.slot)]);
 return [...new Set([...String(text).matchAll(/\{\{([a-z]+)\}\}/g)].map(m=>m[1]).filter(x=>known.has(x)))];
}
function operationFor(form,path,index){
 if(form.stage==='finale')return index===0?'reform':'withdraw';
 const t=`${path.routeTitle??''} ${path.routeGoal??''} ${path.text}`.toLocaleLowerCase('sv');
 if(/undersök|pröva|jämför|vittne|belägg|mät|fynd|granska/.test(t))return 'witness';
 if(/evakuera|eskort|föra|transport|leverans|rädda|korsa/.test(t))return 'carry';
 if(/skydda|vård|bostad|sjuk|skydd/.test(t))return 'access';
 if(/bromsa|hindra|stoppa|vägra|avbryt|tullbygge/.test(t))return 'refuse';
 if(/förhandla|medla|samla|avtal|villkor|mandat/.test(t))return 'bargain';
 return 'organize';
}
function actionFor(form,path,index,p){
 const supportedSlots=(p.extraActors??[]).filter(extra=>extraStations[extra.slot]===form.stage&&path.text.includes(`{{${extra.slot}}}`)).map(extra=>extra.slot);
 return action(
  operationFor(form,path,index),
  cleanInternalDel(path.text),
  cleanInternalDel(path.check||form.clues||form.situation),
  cleanInternalDel(path.success||form.situation),
  cleanInternalDel(path.failure||form.waiting),
  supportedSlots.length?{consent:supportedSlots}:{}
 );
}
function buildForm(source,p,index){
 const paths=source.paths.map((path,i)=>actionFor(source,path,i,p));
 const foreground=actorSlots([source.short,source.long,source.situation,source.clues,source.waiting].join(' '),p);
 return {
  title:source.title,
  place:placeLabel(source.place),
  domain:domainFor(source.place),
  placeType:'site',
  placeUse:cleanInternalDel(source.place),
  placeNameKind:'Ort',
  situation:source.situation,
  clues:localClues(source.clues),
  waiting:source.waiting||source.situation,
  readsByLength:{short:source.short,long:source.long},
  reads:[source.short,source.long,`${source.short} ${source.situation}`],
  actions:paths,
  foreground,
  access:'open',
  atmosphere:p.tones[index]
 };
}
function knowledgeFor(p){
 const [primary,...rest]=p.knowledge;
 const criteriaText=primary.fields['Två oberoende kriterier som prövas']??'';
 const criteria=[criteriaText.replace(/^1\)\s*/,'').split(/\s+2\)\s*/)[0],criteriaText.split(/\s+2\)\s*/)[1]??'Oberoende iakttagelser från berörda personer stämmer överens.'];
 const collect=label=>p.knowledge.map(k=>`${k.question} ${k.fields[label]??''}`).join(' ');
 return {
  display:p.knowledge.map(k=>({
   question:k.question,
   scope:cleanInternalDel(k.fields['Vad rollpersonerna försöker fastställa']),
   evidence:cleanInternalDel(k.fields['Belägg och åtkomstväg']),
   criteria:cleanInternalDel(k.fields['Två oberoende kriterier som prövas']),
   support:cleanInternalDel(k.fields['Vad som stöder påståendet']),
   against:cleanInternalDel(k.fields['Verkliga motbelägg']),
   limit:cleanInternalDel(k.fields['Slutsatsgräns vid otillräckligt eller motsägande fynd']),
   consequences:cleanInternalDel(k.fields['Vilka handlingar ett styrkt fynd möjliggör eller gör säkrare'])
  })),
  name:`Kunskapsunderlag: ${p.title}`,
  fact:p.core['Dold sanning/verklig orsak'],
  criteria,
  setup:collect('Belägg och åtkomstväg')+' '+collect('Två oberoende kriterier som prövas'),
  support:collect('Vad som stöder påståendet'),
  against:collect('Verkliga motbelägg')+' '+collect('Slutsatsgräns vid otillräckligt eller motsägande fynd'),
  reserve:collect('Verkliga motbelägg')+' '+collect('Slutsatsgräns vid otillräckligt eller motsägande fynd'),
  proposal:collect('Vilka handlingar ett styrkt fynd möjliggör eller gör säkrare'),
  sceneClues:false,
  materials:false
 };
}
function buildPack(cause){
 const source=manuscriptSource[cause],allForms=byCause[cause];
 const extraActors=Object.entries(source.actors).filter(([slot])=>!mainSlots.includes(slot)).map(([slot,info])=>({...info,slot,station:extraStations[slot],profession:info.role,goal:actorGoal(info.goal)}));
 const fullSource={...source,extraActors};
 const slots=mainSlots.map(slot=>[slot,source.actors[slot]]);
 const scenes=['opening','middle','finale'].map((stage,index)=>{
  const stageForms=allForms.filter(form=>form.stage===stage);
  const built=stageForms.map(form=>buildForm(form,fullSource,index));
  const base=built[0],forms=Object.fromEntries(formKeys[stage].map((key,i)=>[key,built[i]]));
  return {...base,forms};
 });
 const afterplays=source.afterplays.map((afterplay,i)=>({id:`${cause.toLowerCase()}-afterplay-${i+1}`,title:afterplay.title,condition:cleanInternalDel(afterplay.condition),guidance:cleanInternalDel(afterplay.guidance),consequences:cleanInternalDel(afterplay.consequences),slot:'finale'}));
 return {
  id,family:'order',realm:'heartlands',title:'De brutna edarnas tid',
  premise:source.core['Aktuell premiss och kris'],
  secret:source.core['Dold sanning/verklig orsak'],
  goal:source.core['Rollpersonernas mål och förändringsutrymme'],
  stakes:source.core['Insatser och konkret följd av uteblivet ingripande'],
  reward:source.core['Belöning och möjlig fortsättning'],
  continuation:source.afterplays.map(afterplay=>afterplay.consequences).join(' '),
  relations:source.relations,
  actors:Object.fromEntries(slots.map(([slot,info])=>[slot,actor(info.role,actorGoal(info.goal),info.line,info.loyalty,info.limits,{profession:info.role})])),
  extraActors,
  scenes,
  implements:[],
  tones:source.tones,
  motifs:source.motifs,
  knowledge:knowledgeFor(fullSource),
  afterplays,
  presentation:{label:source.title,background:source.background,foreground:scenes.map(scene=>scene.foreground),access:['open','open','open']}
 };
}

export const deBrutnaEdarnasTidVariants=['A','B','C'].map(buildPack);
export const deBrutnaEdarnasTidBase=deBrutnaEdarnasTidVariants[0];
