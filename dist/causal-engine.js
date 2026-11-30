import {causes,causeFamilyId,conflictFamilies} from './causes.js';
import {supportedCause} from './cause-support.js';
import {situationTypes,focusFor,edgesFor,goalFor,structureFor,approachesFor} from './adventure-types.js';
import {validCreatureReferences} from './bestiary.js';
import {supportsType,supportedTypes} from './type-support.js';
import {seededRandom} from './random.js';
import {chooseModularConfiguration,compileModularSituation,checkModularSituation,modularParts} from './modular-engine.js';
export {seededRandom};
export {threatConsequence} from './modular-engine.js';
export const isSituation=adventure=>[2,3].includes(adventure?.situation?.version);
export const conditionLabelsFor=adventure=>adventure?.situation?.version===3?adventure.situation.conditionLabels:conditionLabels;
export {supportsType,supportedTypes};
export {causes,conflictFamilies,causeFamilyId};
export {situationTypes};
export const pressures=[{id:'time',label:'En tidsgräns närmar sig'},{id:'supply',label:'Reserverna tar slut'},{id:'attention',label:'Växande uppmärksamhet'}];
export const relations=[
  {id:'mutual',label:'Båda behöver en uppgörelse',text:'[guide] behöver tillgången som [opponent] förfogar över. [opponent] behöver i sin tur arbetskraft och lokalt stöd som [guide] kan samla.',offer:'Erbjud arbetskraft och ett bevittnat avtal om hur tillgången ska användas.'},
  {id:'distrust',label:'Förtroendet har brustit',text:'[opponent] lovade [guide] insyn i hur tillgången fördelas men ställde in det mötet. [guide] kräver nu att [witness] bevittnar varje uppgörelse.',offer:'Ordna insyn och låt [witness] bevittna en begränsad första överenskommelse.'},
  {id:'ally',label:'Motparten söker en utväg',text:'[opponent] vill undvika en öppen konflikt och har bett [witness] hitta någon som kan garantera en uppgörelse. [guide] känner ännu inte till förfrågan.',offer:'För fram den redan efterfrågade garantin genom [witness] och be båda parter ange sina minsta villkor.'}
];
export const costs=[{id:'time',label:'Tid och förberedelser'},{id:'resources',label:'Utrustning och arbete'},{id:'promise',label:'Ett framtida åtagande'}];
export const strengths=['Förhandling','Smygande','Hantverk','Kunskap','Rörlighet'];
export const triggerLabels={time:'En tidsperiod går',supply:'Ytterligare reserver förbrukas',attention:'Planen blir känd för fler',plan:'Motparten genomför nästa förberedelse'};
export const conditionLabels={controlHeld:'Tillgången är fortfarande spärrad för orten',pressureActive:'Den valda pressen kvarstår',peopleExposed:'De utsatta saknar säkert skydd'};
const dangerGuidance={Låg:'Låt faran märkas i tid. Ett bakslag kan kosta tid, material eller reträtt innan någon skadas.',Medel:'Visa risken innan någon utsätter sig för den. Skador och förlorad utrustning är möjliga, och en reträttväg ska vara tydlig.',Hög:'Visa den konkreta livsfaran och möjligheten att dra sig undan. Riskfyllda ingrepp kan skada både gruppen och dem den försöker hjälpa.'};
const environment={
  Skog:['Barr och fuktiga löv ligger längs vägen. Rösterna bär mellan träden.','Grenar skuggar öppningarna. På marken fastnar smala strimmor av solljus.','En doft av våt bark dröjer i luften. Rötter lyfter stenarna vid ingången.','Fukt pärlar på kalla järnfästen. Ovanför syns ett stycke skogshimmel.','Mossa täcker de orörda kanterna. Småfåglar tystnar när någon närmar sig.'],
  Stad:['Vagnar tränger sig fram mellan husen. Åskådare samlas vid avspärrningen.','Ett fönster står öppet mot en smal gård. Någon skakar ur en dammig duk.','Steg stannar utanför ingången. Röster från gatan blir till ett dovt mummel.','Ljuset faller ned mellan höga väggar. En avlägsen vagn skramlar över gatstenen.','Bakom ett plank arbetar någon med långa, jämna hammarslag.'],
  Ruin:['Nyare trästöttor håller de gamla murarna uppe. Damm ligger i stenfogarna.','Nya redskap står mot en mur av betydligt äldre sten. Ett lagat tak släpper in en smal ljusstrimma.','Nötta trösklar visar hur många som har passerat här. Kalkdamm följer med varje steg.','Vatten har färgat den gamla stenen mörk. Ett järnfäste sitter kvar efter en tidigare byggnad.','Gräs växer mellan stenar som en gång hörde ihop. Spår av nytt arbete syns bland de gamla lämningarna.'],
  Kust:['Saltvind drar genom öppningarna. Lastlinor slår mot pålarna.','Tjärdoft ligger kvar i träet. En fuktig presenning torkar över en stång.','Ljuset från vattnet rör sig över väggarnas nederkant. Någon ropar långt bort.','Saltet har lagt sig vitt i järnets skarvar. Vinden byter riktning i öppningen.','Sjömärken syns mellan de låga taken. En ensam lina gnisslar mot sitt fäste.']
};
const toneGuidance={Mysterium:'Visa vad som går att undersöka och hur uppgifterna kan jämföras med en annan källa.',Hjältedåd:'Visa vem som behöver hjälp och vilken konkret insats som förbättrar deras läge.',Intrig:'Låt de berörda säga vad de kan avstå och vilket löfte de själva kan uppfylla.'};
const keys=['cause','type','pressure','relation','cost'];
const configurationPools={cause:causes.map(x=>x.id),type:situationTypes,pressure:pressures.map(x=>x.id),relation:relations.map(x=>x.id),cost:costs.map(x=>x.id)};
function configurations(config,freeKeys,legacy=false){
  return keys.reduce((rows,key)=>rows.flatMap(row=>(freeKeys.includes(key)?configurationPools[key]:[config[key]]).map(value=>({...row,[key]:value}))),[{}]).filter(row=>(legacy||supportsType(row.cause,row.type))&&(!config.family||config.family==='Slumpa'||causeFamilyId(row.cause)===config.family));
}
export const fingerprint=config=>keys.map(key=>config[key]).join('|');
function noveltyPenalty(config,history){
  const parts=fingerprint(config).split('|');
  return history.slice(-30).reduce((score,item,index,list)=>{
    const old=(typeof item==='string'?item:item.fingerprint).split('|');
    const overlap=parts.filter((part,i)=>part===old[i]).length;
    const sameFamily=causeFamilyId(config.cause)===causeFamilyId(old[0]);
    return score+((overlap===5?1e9:overlap>=3?overlap*overlap:0)+(sameFamily?(old[1]===config.type?600:100):0))*(index+1)/list.length;
  },0);
}
export function chooseConfiguration(options={},history=[],{legacy=false}={}){
  if(options.engine===3)return chooseModularConfiguration(options,history);
  const seed=String(options.seed??crypto.randomUUID()).trim();if(!seed||seed.length>120)throw Error('Slumptalsfröet behöver 1–120 tecken.');
  const rng=seededRandom(seed),pick=items=>items[Math.floor(rng()*items.length)];
  const family=options.family&&options.family!=='Slumpa'?options.family:null;
  if(family&&!conflictFamilies.some(f=>f.id===family))throw Error('Grundkonflikten saknas.');
  const pools={...configurationPools,cause:configurationPools.cause.filter(id=>!family||causeFamilyId(id)===family)};
  if(family&&options.cause&&options.cause!=='Slumpa'&&!pools.cause.includes(options.cause))throw Error('Orsaken hör till en annan grundkonflikt.');
  for(const key of keys)if(options[key]&&options[key]!=='Slumpa'&&!pools[key].includes(options[key]))throw Error('Okänt val för '+key+'.');
  let best=null,bestScore=Infinity;
  // A supplied seed is reproducible independently of local history. Unseeded
  // requests use bounded history to prefer less recently used situations.
  const eligible=configurations(options,keys.filter(key=>!pools[key].includes(options[key])),legacy);
  if(!eligible.length)throw Error('Äventyrstypen stöds inte av den valda grundsituationen. Välj en annan typ eller grundkonflikt.');
  const candidates=options.seed?[pick(eligible)]:eligible;
  // Score all legal combinations, then use shuffled order to break ties.
  if(!options.seed)for(let i=candidates.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[candidates[i],candidates[j]]=[candidates[j],candidates[i]];}
  for(const candidate of candidates){
    const score=noveltyPenalty(candidate,history);if(score<bestScore){best=candidate;bestScore=score;}
  }
  const terrain=['Skog','Stad','Ruin','Kust'].includes(options.terrain)?options.terrain:pick(Object.keys(environment));
  const theme=['Mysterium','Hjältedåd','Intrig'].includes(options.theme)?options.theme:pick(['Mysterium','Hjältedåd','Intrig']);
  const danger=options.danger??'Medel';if(!Object.hasOwn(dangerGuidance,danger))throw Error('Välj en giltig farlighet.');
  const selectedStrengths=options.strengths??[];if(!Array.isArray(selectedStrengths)||selectedStrengths.some(x=>!strengths.includes(x)))throw Error('Välj giltiga förmågor för gruppen.');
  const length=options.length??'Kort äventyr';if(!['Kort äventyr','Längre äventyr'].includes(length))throw Error('Välj en giltig omfattning.');
  return {...best,...(family?{family}:{}),seed,terrain,theme,danger,length,strengths:[...new Set(selectedStrengths)]};
}
export function compileSituation(config,{legacy=false}={}){
  if(config.engine===3)return compileModularSituation(config);
  if(!legacy&&!supportsType(config.cause,config.type))throw Error('Äventyrstypen stöds inte av grundsituationen.');
  const c=supportedCause(causes.find(x=>x.id===config.cause)),baseRelation=relations.find(x=>x.id===config.relation);
  if(!c||!baseRelation)throw Error('Grundorsak eller relation saknas.');
  const relation={...baseRelation,text:config.relation==='distrust'?'[opponent] lovade [guide] ett möte om '+c.asset+' men ställde in det. [guide] kräver nu att [witness] bevittnar varje uppgörelse.':config.relation==='mutual'?'[guide] behöver hjälp för att '+c.relief+'. [opponent] behöver i sin tur arbetskraft och lokalt stöd för att '+c.roles.opponent.goal+'.':baseRelation.text};
  const longer=config.length==='Längre äventyr',siteKeys=['entry','witness','control','source',...(longer?['reserve']:[])];
  const focus=focusFor(config.type,c);
  const location=k=>'[site.'+k+']';
  const locations=siteKeys.map(key=>({key,...c.sites[key],change:c.sites[key].change,function:key==='entry'?'Ingång och gemensamma resurser':key==='witness'?'Kunskap och förberedelser':key==='control'?'Motpartens resurser och villkor':key==='source'?'Orsak, ingrepp och utsatta personer':'Reservlösning och ny handlingsfrihet'}));
  const facts=c.facts.map(f=>({id:f.id,text:f.text,essential:config.type==='Mysterium'||f.id==='remedy'}));
  const clues=c.facts.flatMap(f=>f.clues.map(([at,channel,text],i)=>({id:f.id+'-'+i,factId:f.id,locationKey:at,channel,text,requiresFacts:[],requiresItems:[],acquire:'Tillgänglig när gruppen undersöker källan eller talar med personen. Inget lyckat slag krävs för grundinformationen.',setback:'Ett misslyckat försök kan kosta tid eller väcka uppmärksamhet. Grundinformationen och andra källor finns kvar.'})));
  const baseEdges=edgesFor(config.type,longer);
  const edges=baseEdges.map(([from,to],i)=>({id:'route-'+i,from,to,bidirectional:true,requiresFacts:[],requiresItems:[],action:'Ta er mellan '+location(from)+' och '+location(to)+'.',gain:c.sites[to].gain,risk:to==='control'?'Besöket kan bli känt för [opponent].':to==='source'?c.rescueRisk:'Förflyttning och förberedelser tar tid.'}));
  const actors=Object.entries(c.roles).map(([key,role])=>({key,...role,knowledge:role.knowledge+'.',goal:role.goal+'.'}));
  const goal=goalFor(config.type,c),structure=structureFor(config.type,c,facts);
  const steps=c.pressure[config.pressure].map((consequence,i)=>({id:'threat-'+i,trigger:config.pressure,requires:i===0?['pressureActive']:['pressureActive','controlHeld'],sign:consequence,consequence,actorKey:config.pressure==='supply'?'guide':'opponent'}));
  const scenes=locations.map(site=>{
    const siteClues=clues.filter(clue=>clue.locationKey===site.key);
    const rescueDetail=site.key===c.rescueAt?' '+c.victimNeed+' '+c.rescueRisk:'';
    const extra=config.type==='Kupp'&&site.key==='control'?' '+c.security.routine+' '+c.security.weakness:config.type==='Mysterium'?' Jämför det ni finner här med andra källor.':'';
    return {key:site.key,kind:site.key===focus?'focus':site.key==='entry'?'entry':'site',title:location(site.key),read:site.see+' '+environment[config.terrain][siteKeys.indexOf(site.key)],text:site.do+' '+site.resistance+rescueDetail+extra,clue:siteClues.map(clue=>clue.text).join(' ')||site.gain,challenge:dangerGuidance[config.danger]+' '+toneGuidance[config.theme]+' Visa vad hindret kräver och låt gruppen använda egna metoder.',npcSlots:site.key==='entry'?['guide']:site.key==='witness'||site.key==='reserve'?['witness']:site.key==='control'?['opponent']:['witness'],done:false,sessionNotes:''};
  });
  const s={version:2,...(legacy?{}:{typeRulesVersion:1}),revision:1,config:{...config,strengths:[...config.strengths]},generation:{mode:'seed',recent:[],freeKeys:[]},locks:[],cause:{id:c.id,label:c.label,conflict:c.conflict,origin:c.cause,whyNow:c.now,visible:c.visible,stakes:c.stakes,relief:c.relief,alternative:c.alternative,rescueRisk:c.rescueRisk},goal,relation,actors,locations,facts,clues,edges,approaches:approachesFor(c,config,relation,focus),structure,focusKey:focus,entryKey:'entry',initialConditions:{controlHeld:true,pressureActive:true,peopleExposed:true},threat:{label:pressures.find(p=>p.id===config.pressure).label,steps,exposure:{requires:['peopleExposed'],consequence:c.exposure}},fingerprint:fingerprint(config),creatures:structuredClone(c.creatures??[])};
  const adventure={title:c.title+' · '+config.type.toLocaleLowerCase('sv-SE'),type:config.type,terrain:config.terrain,theme:config.theme,hook:c.cause+' '+c.now+' '+goal,secret:relation.text,stakes:c.stakes,reward:'Möjlig ersättning: '+c.reward+'. Vem som får tillgång till resurserna avgörs av gruppens uppgörelse.',situation:s,scenes};
  const quality=checkSituation(adventure);if(!quality.passed)throw Error('Situationen höll inte kvalitetskontrollen: '+quality.checks.filter(x=>!x.ok).map(x=>x.label).join(', '));
  return adventure;
}
export function situationParts(adventure){
  if(adventure.situation?.version===3)return modularParts(adventure);
  const s=adventure.situation;if(s?.version!==2)return [];
  const pools={cause:causes,type:situationTypes.map(id=>({id,label:id})),pressure:pressures,relation:relations,cost:costs};
  const labels={cause:'Grundorsak',type:'Äventyrstyp',pressure:'Press',relation:'Relation',cost:'Handlingskostnad'};
  return keys.map(key=>({key,label:labels[key],value:s.config[key],locked:s.locks.includes(key),options:pools[key].map(x=>({id:x.id,label:x.label,compatible:key==='type'?supportsType(s.config.cause,x.id):key==='cause'?supportsType(x.id,s.config.type):true}))}));
}
export function reachSituation(s,removed=null){
  const locations=new Set([s.entryKey]),facts=new Set(),items=new Set();let changed=true;
  while(changed){changed=false;
    for(const clue of s.clues)if(clue.locationKey!==removed&&locations.has(clue.locationKey)&&clue.requiresFacts.every(x=>facts.has(x))&&clue.requiresItems.every(x=>items.has(x))&&!facts.has(clue.factId)){facts.add(clue.factId);changed=true;}
    for(const edge of s.edges){if([edge.from,edge.to].includes(removed)||!edge.requiresFacts.every(x=>facts.has(x))||!edge.requiresItems.every(x=>items.has(x)))continue;
      if(locations.has(edge.from)&&!locations.has(edge.to)){locations.add(edge.to);changed=true;}
      if(edge.bidirectional&&locations.has(edge.to)&&!locations.has(edge.from)){locations.add(edge.from);changed=true;}
    }
  }return {locations,facts};
}
export function checkSituation(adventure){
  if(adventure.situation?.version===3)return checkModularSituation(adventure);
  const s=adventure.situation;const no=[{label:'Giltig situationsmodell',ok:false,detail:'Situationsdata saknas eller är felaktiga.'}];
  try{
    if(s?.version!==2||!s.config||!Array.isArray(s.locations)||!Array.isArray(s.clues)||!Array.isArray(s.edges))return {passed:false,checks:no};
    const legacy=s.typeRulesVersion===undefined,config=chooseConfiguration({...s.config,seed:s.config.seed},[],{legacy});
    const locs=new Set(s.locations.map(x=>x.key)),facts=new Set(s.facts.map(x=>x.id)),roles=new Set(s.actors.map(x=>x.key));
    const unique=items=>new Set(items).size===items.length;
    const strings=(o,fields)=>fields.every(k=>typeof o[k]==='string'&&o[k].trim());
    const shapes=strings(s,['goal','entryKey','focusKey','fingerprint'])&&strings(s.cause,['id','label','conflict','origin','whyNow','visible','stakes','relief','alternative','rescueRisk'])&&strings(s.relation,['id','label','text','offer'])&&s.locations.every(x=>strings(x,['key','name','see','do','resistance','gain','change','function']))&&s.facts.length>=2&&s.facts.every(x=>strings(x,['id','text'])&&typeof x.essential==='boolean')&&s.actors.every(x=>strings(x,['key','label','goal','resources','knowledge','limit','next']))&&s.clues.every(x=>strings(x,['id','channel','text','acquire','setback']))&&s.edges.every(x=>strings(x,['id','from','to','action','gain','risk']))&&strings(s.structure,['label'])&&Array.isArray(s.structure.details)&&s.structure.details.every(x=>Array.isArray(x)&&x.length===2&&x.every(y=>typeof y==='string'))&&strings(s.threat,['label'])&&strings(s.threat.exposure,['consequence'])&&s.threat.exposure.requires.length===1&&s.threat.exposure.requires[0]==='peopleExposed'&&Object.keys(s.initialConditions).length===3&&['seed','history'].includes(s.generation.mode)&&Array.isArray(s.generation.recent)&&s.generation.recent.length<=30&&s.generation.recent.every(x=>typeof x==='string'&&x.length<=300)&&Array.isArray(s.generation.freeKeys)&&unique(s.generation.freeKeys)&&s.generation.freeKeys.every(x=>keys.includes(x));
    const typeSupport=config.type==='Expedition'?Array.isArray(s.structure.routeChoices)&&s.structure.routeChoices.length===2&&s.structure.routeChoices.every(x=>locs.has(x.via)&&strings(x,['pace','action','cost'])):config.type==='Försvar'?Array.isArray(s.structure.priorities)&&s.structure.priorities.length===3&&s.structure.priorities.every(x=>locs.has(x.siteKey)&&strings(x,['label','effect'])):config.type==='Förhandling'?strings(s.structure.terms,['offer','redLine','guarantee']):true;
    const refs=shapes&&typeSupport&&(legacy||s.typeRulesVersion===1&&supportsType(config.cause,config.type))&&locs.size===s.locations.length&&unique(s.facts.map(x=>x.id))&&unique(s.clues.map(x=>x.id))&&unique(s.edges.map(x=>x.id))&&roles.size===3&&['guide','witness','opponent'].every(k=>roles.has(k))&&
      s.clues.every(c=>locs.has(c.locationKey)&&facts.has(c.factId)&&c.requiresFacts.every(f=>facts.has(f))&&Array.isArray(c.requiresItems)&&typeof c.text==='string'&&c.text.length>0)&&
      s.edges.every(e=>locs.has(e.from)&&locs.has(e.to)&&e.requiresFacts.every(f=>facts.has(f))&&Array.isArray(e.requiresItems)&&e.from!==e.to&&typeof e.bidirectional==='boolean')&&
      s.entryKey==='entry'&&s.focusKey===focusFor(config.type,causes.find(x=>x.id===config.cause))&&locs.has(s.entryKey)&&locs.has(s.focusKey)&&adventure.scenes.length===locs.size&&unique(adventure.scenes.map(x=>x.key))&&adventure.scenes.every(x=>locs.has(x.key)&&x.kind===(x.key===s.entryKey?'entry':x.key===s.focusKey?'focus':'site'))&&
      s.approaches.length>=3&&s.approaches.every(x=>locs.has(x.sceneKey)&&['label','action','success','cost','setback'].every(k=>typeof x[k]==='string'&&x[k].length))&&
      unique(s.threat.steps.map(x=>x.id))&&s.threat.steps.length===3&&s.threat.steps.every(x=>roles.has(x.actorKey)&&Object.hasOwn(triggerLabels,x.trigger)&&x.requires.length>0&&x.requires.every(k=>Object.hasOwn(conditionLabels,k))&&typeof x.consequence==='string')&&
      Object.keys(conditionLabels).every(k=>typeof s.initialConditions[k]==='boolean')&&Array.isArray(s.locks)&&unique(s.locks)&&s.locks.every(k=>keys.includes(k))&&typeof s.revision==='number'&&s.revision>=1&&s.fingerprint===fingerprint(config);
    const reachable=reachSituation(s);
    const independent=s.facts.filter(f=>f.essential).every(f=>{const cs=s.clues.filter(c=>c.factId===f.id&&reachable.locations.has(c.locationKey)&&!c.requiresFacts.length&&!c.requiresItems.length);return cs.length>=3&&new Set(cs.map(c=>c.locationKey)).size>=3&&new Set(cs.map(c=>c.channel)).size>=2;});
    const robust=[...locs].filter(k=>![s.entryKey,s.focusKey].includes(k)).every(k=>reachSituation(s,k).locations.has(s.focusKey));
    const c=causes.find(c=>c.id===s.config.cause),causal=c&&s.cause.id===c.id&&s.cause.origin===c.cause&&s.cause.whyNow===c.now&&s.cause.stakes===c.stakes&&s.actors.every(a=>['goal','resources','knowledge','limit','next'].every(k=>typeof a[k]==='string'&&a[k].trim()))&&s.facts.every(f=>c.facts.some(cf=>cf.id===f.id&&cf.text===f.text));
    const exhausted=s.generation.mode==='history'&&configurations(s.config,s.generation.freeKeys,legacy).every(x=>s.generation.recent.includes(fingerprint(x)));
    const checks=[
      {label:'Orsaker och aktörernas motiv',ok:!!causal,detail:'Grundorsak, aktuell utlösare och resurser hämtas från samma faktaunderlag.'},
      {label:'Tydlig ingång och giltiga samband',ok:!!refs,detail:locs.size+' platser är kopplade till samma personer och slutsatser.'},
      {label:'Nåbar information utan cirkelberoenden',ok:reachable.locations.size===locs.size&&s.facts.filter(f=>f.essential).every(f=>reachable.facts.has(f.id)),detail:'Alla centrala platser och nödvändiga slutsatser kan nås från ingången.'},
      {label:'Oberoende ledtrådar',ok:independent,detail:'Varje nödvändig slutsats har minst tre källor på skilda platser och minst två källtyper.'},
      {label:'Flera vägar till målet',ok:robust&&s.approaches.length>=3,detail:'Målet förblir nåbart om en mellanplats faller bort; tre lösningar har olika följder.'},
      {label:'Omfattningen passar ramarna',ok:locs.size===(s.config.length==='Längre äventyr'?5:4),detail:locs.size+' spelbara platser för '+(s.config.length==='Längre äventyr'?'cirka 4–6':'cirka 2–3')+' timmar. Tidsuppskattningen behöver speltestas.'},
      {label:'Monster från D&D 5e',ok:s.creatures===undefined||validCreatureReferences(s.creatures,s.locations),detail:s.creatures?.length?'Alla angivna monster har ett kanoniskt 5e-namn och en fast källreferens. Spelvärden skalas inte om av farlighetsvalet.':'Situationen kan spelas utan tillagda monster.'},
      {label:'Variation mot tidigare genereringar',ok:s.generation.mode==='seed'||!s.generation.recent.includes(s.fingerprint)||exhausted,detail:s.generation.mode==='seed'?'Ett uttryckligt frö eller en deländring bevarar de begärda valen.':exhausted?'Alla kombinationer inom de valda ramarna finns i den senaste historiken. En äldre kombination återanvänds.':s.generation.recent.length?'Kombinationen har jämförts med de '+s.generation.recent.length+' senaste situationerna och upprepar ingen av dem.':'Det finns ännu ingen tidigare situation att jämföra med.'}
    ];return {passed:checks.every(x=>x.ok),checks};
  }catch{return {passed:false,checks:no};}
}
export function newWorldState(adventure){return {revision:adventure.situation.revision,conditions:{...adventure.situation.initialConditions},steps:{},events:[]};}
export function threatEligibility(adventure,world){
  const s=adventure.situation;const step=s.threat.steps.find(step=>!world.steps[step.id])??(s.contentVersion===8&&world.conditions.pressureActive?s.threat.steps.at(-1):null);
  return step?{step,blocked:step.requires.filter(k=>!world.conditions[k])}:null;
}
export function validateWorldState(world,adventure){
  const s=adventure.situation;
  if(!world||world.revision!==s.revision||!world.conditions||!world.steps||!Array.isArray(world.events)||Object.keys(world.conditions).length!==Object.keys(s.initialConditions).length||!Object.keys(s.initialConditions).every(k=>typeof world.conditions[k]==='boolean'))return false;
  if(Object.entries(world.steps).some(([id,status])=>!s.threat.steps.some(step=>step.id===id)||!['happened','averted'].includes(status)))return false;
  // A clock is ordered. Later steps cannot be recorded before earlier ones.
  let gap=false;for(const step of s.threat.steps){if(!world.steps[step.id])gap=true;else if(gap)return false;}
  return world.events.every(e=>e&&typeof e.id==='string'&&Number.isFinite(Date.parse(e.at))&&typeof e.text==='string'&&['condition','happened','averted'].includes(e.kind)&&(e.stepId===undefined||s.threat.steps.some(step=>step.id===e.stepId))&&(e.consequence===undefined||typeof e.consequence==='string'&&e.consequence.length>0));
}

export function situationCreatures(adventure){if(!isSituation(adventure))return [];if(adventure.situation.version===3)return adventure.situation.creatures??[];return adventure.situation.creatures??supportedCause(causes.find(c=>c.id===adventure.situation.config.cause)).creatures??[];}
