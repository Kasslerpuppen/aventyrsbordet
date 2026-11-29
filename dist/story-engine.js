import {seededRandom} from './random.js';
import {stories,skins,storyKeys,supportsStory} from './story-content.js';
export {stories,skins,storyKeys,supportsStory};

const terrains=['Skog','Stad','Ruin','Kust'],themes=['Mysterium','Hjältedåd','Intrig'];
const strengths=['Förhandling','Smygande','Hantverk','Kunskap','Rörlighet'];
const atmosphere={Skog:'Fuktig bark doftar längs vägen och grenarna dämpar rösterna.',Stad:'Vagnar skramlar på vägen och folk stannar för att lyssna.',Ruin:'Nya trästöttor står mot gammal sten. Kalkdamm ligger på redskapen.',Kust:'Saltvinden drar i presenningarna och lastlinor gnisslar mot sina fästen.'};
const toneGuidance={Mysterium:'Låt gruppen jämföra underlag från flera håll och få grunduppgifter utan ett avgörande slag.',Hjältedåd:'Visa vem en konkret insats hjälper och vad hjälpen faktiskt förändrar.',Intrig:'Låt parterna ange vad de kan lova och vad de behöver för att fullfölja det.'};
const pools={story:stories,skin:skins};
const copy=value=>structuredClone(value);
const fingerprint=config=>['v3.3',config.story,config.skin].join('|');
export const storyFingerprint=fingerprint;

export function storyConfigurations(options={}){
  return storyKeys.reduce((rows,key)=>{
    const choices=!options[key]||options[key]==='Slumpa'?pools[key]:pools[key].filter(x=>x.id===options[key]);
    if(!choices.length)throw Error('Okänt val för '+(key==='story'?'grundhistoria':'gestaltning')+'.');
    return rows.flatMap(row=>choices.map(x=>({...row,[key]:x.id})));
  },[{}]).filter(supportsStory);
}

export function chooseStoryConfiguration(options={},history=[]){
  const seed=String(options.seed??crypto.randomUUID()).trim();
  if(!seed||seed.length>120)throw Error('Slumptalsfröet behöver 1–120 tecken.');
  const rng=seededRandom(seed),pick=items=>items[Math.floor(rng()*items.length)];
  const candidates=storyConfigurations(options);
  if(!candidates.length)throw Error('Grundhistorien passar inte gestaltningens egenskaper. Välj en annan kombination eller Slumpa.');
  const recent=history.slice(-30).map(x=>typeof x==='string'?x:x.fingerprint);
  const score=row=>recent.reduce((sum,old,index)=>sum+(old===fingerprint(row)?10000:old.startsWith('v3.3|')?(old.split('|')[1]===row.story?6:0)+(old.split('|')[2]===row.skin?3:0):0)*(index+1),0);
  const best=options.seed?0:Math.min(...candidates.map(score));
  const chosen=pick(options.seed?candidates:candidates.filter(row=>score(row)===best));
  const terrain=!options.terrain||options.terrain==='Slumpa'?pick(terrains):options.terrain;
  const theme=!options.theme||options.theme==='Slumpa'?pick(themes):options.theme;
  const length=options.length??'Kort äventyr',danger=options.danger??'Medel',selectedStrengths=options.strengths??[];
  if(!terrains.includes(terrain)||!themes.includes(theme)||!['Kort äventyr','Längre äventyr'].includes(length)||!['Låg','Medel','Hög'].includes(danger)||!Array.isArray(selectedStrengths)||selectedStrengths.some(x=>!strengths.includes(x)))throw Error('Välj giltiga ramar för äventyret.');
  return {...chosen,engine:3,contentVersion:3,seed,terrain,theme,length,danger,strengths:[...new Set(selectedStrengths)],type:'Öppen situation'};
}

const method=(id,label,sceneKey,siteKeys,action,success,cost,setback,effects)=>
  ({id,label,sceneKey,siteKeys,action,success,cost,setback,effects,requiresCapabilities:[]});

function buildStory(config){
  if(!supportsStory(config))throw Error('Grundhistorien passar inte gestaltningen.');
  const story=stories.find(x=>x.id===config.story),skin=skins.find(x=>x.id===config.skin),binding=skin.cases[story.id];
  const dependency=story.id==='dependency',missing=story.id==='missing',accusation=story.id==='accusation';
  const goal=skin.goal+(dependency?' '+binding.partnerGoal:accusation?' Pröva anklagelsen och stoppa den felaktiga sanktionen.':'');
  const relationText=missing?binding.truth:dependency?'[opponent] kan '+binding.offer+', men behöver först '+binding.need+'. '+skin.guide.limit:'[opponent] vill '+binding.need+'. '+skin.guide.limit+' [witness] kan bidra med '+skin.witness.resources+'.';
  const goalConditions={peopleExposed:false,...(dependency?{partnerWaiting:false}:{}),...(accusation?{pressureActive:false}:{})};
  const locations=Object.entries(skin.sites).map(([key,value])=>({key,...copy(value)}));
  if(config.length==='Längre äventyr')locations.push({key:'extension',...copy(skin.extension)});
  if(missing){
    const source=locations.find(x=>x.key==='source');
    source.see=binding.sign;source.do='Undersök spåren och jämför dem med uppgifter vid [site.entry] och [site.witness].';
    source.resistance='En saknad tillgång kan inte användas här. '+binding.trace;
    source.gain=binding.trace;source.change='Ett kontrollerbart spår kan leda direkt till [site.refuge].';
    locations.push({key:'refuge',...copy(skin.sites.source),name:binding.where,function:'Den återfunna tillgången',see:binding.foundSee});
  }
  const focusKey=missing?'refuge':'source';
  const target=value=>missing?value.replaceAll('[site.source]','[site.refuge]'):value;
  const control=locations.find(x=>x.key==='control');
  control.resistance+=' [opponent] behöver '+binding.need+'.';
  if(!missing)locations.find(x=>x.key==='source').resistance+=' '+(dependency?'En första insats behöver täckning i verklig arbetskraft eller en reserv.':story.id==='access'?'[opponent] kontrollerar tillträdet och vill '+binding.need+'.':accusation?'Den anklagade tillgången kan undersökas här innan sanktionen genomförs.':'Ett förberett ingrepp hotar den tillgång som behövs här.');
  const actors=[
    {key:'guide',...copy(skin.guide),...(missing?{next:'samlar de sista säkra iakttagelserna och jämför dem med [witness].'}:{})},
    {key:'witness',...copy(skin.witness)},
    {key:'opponent',label:dependency?skin.partner.label:missing?'Efterspaningsansvarig':accusation?'Anklagelsens företrädare':skin.partner.label,goal:binding.need+'.',resources:skin.partner.resources,knowledge:'Känner de egna resursernas begränsningar. '+skin.partner.limit,limit:skin.partner.limit+' Kan '+binding.offer+'.',next:dependency?'kräver besked om den första insatsen innan resurser avvaras.':missing?'samlar sökarna och förbereder att ta tillbaka utrustningen.':accusation?'samlar folk för den planerade sanktionen och väntar på det sista beskedet.':'förbereder det egna åtagandet och fördelar de återstående resurserna.'}
  ];
  const conditionLabels={
    controlHeld:missing?'Tillgångens läge är ännu inte bekräftat':'Den ursprungliga tillgången är ännu inte säkrad för hjälpen',
    pressureActive:dependency?'Parterna håller fast vid sina startvillkor':missing?'Efterspaningens resursgräns gäller fortfarande':accusation?'Anklagelsen används fortfarande för att motivera sanktionen':'Motpartens plan kan fortfarande genomföras',
    peopleExposed:'Det huvudsakliga målet är ännu inte uppnått',
    needSecured:'En fungerande ersättning eller oberoende väg har ordnats',
    ...(dependency?{partnerWaiting:'Den andra partens konkreta behov återstår'}:{})
  };
  const effectDescriptions={
    controlHeld:missing?'Tillgångens verkliga läge har bekräftats.':'Den ursprungliga tillgången kan användas för hjälpen.',
    pressureActive:dependency?'Startvillkoren hindrar inte längre arbetet.':'Den aktuella utvecklingen är avbruten.',
    peopleExposed:skin.goal,
    needSecured:'En fungerande ersättning eller oberoende väg finns.',
    ...(dependency?{partnerWaiting:binding.partnerGoal}:{})
  };
  const approaches=[
    method(skin.direct.id,skin.direct.label,focusKey,[focusKey,'entry','witness'],target(skin.direct.action),skin.direct.success,skin.direct.cost,skin.direct.setback,{peopleExposed:false,controlHeld:false}),
    method('alternative',skin.alternative.label,'reserve',['reserve','entry'],skin.alternative.action,skin.alternative.success,skin.alternative.cost,skin.alternative.setback,{peopleExposed:false,needSecured:true}),
    method('interrupt',dependency?'Ordna en verklig första reserv':missing?'Ge sökandet mer tid':'Ta bort skälet till det aktuella ingreppet','control',['control','witness','reserve'],
      dependency?'Minska den första risken med faktisk avlösning, en reserv eller en avgränsad insats. [opponent] behöver '+binding.need+'. Ange vem som bidrar och vad som då kan börja.':missing?'Visa ett kontrollerbart spår eller ta över sökarnas andra uppgifter. Ange resurserna som gör en extra sökperiod möjlig.':'Ta reda på varför [opponent] behöver '+binding.need+'. Ordna en verklig lösning på det behovet eller hindra det planerade ingreppets nödvändiga förberedelser.',
      dependency?'Arbetet kan börja. Inget av parternas konkreta behov räknas som uppfyllt av enbart förberedelsen.':'Den aktuella utvecklingen är avbruten. Det huvudsakliga målet återstår.',
      'Reserven eller uppskovet binder verklig tid, arbetskraft eller ersättning.','Förutsättningen kvarstår. En annan insats kan fortfarande genomföras.',{pressureActive:false})
  ];
  if(dependency)approaches.push(method('partner','Tillgodose den andra partens behov','control',['control','source','reserve'],binding.partnerAction,binding.partnerSuccess,
    'De resurser som används här kan inte samtidigt utföra den andra insatsen.','Behovet är bara delvis tillgodosett. Behåll den hjälp som redan genomförts och ordna det som saknas.',{partnerWaiting:false,pressureActive:false,controlHeld:false}));
  if(missing)approaches.push(method('locate','Bekräfta tillgångens verkliga läge','refuge',['refuge'],
    'Följ ett belagt spår till [site.refuge]. Kontrollera att rätt tillgång finns där och bedöm hur den kan användas. '+binding.truth,
    'Tillgången är återfunnen. Det huvudsakliga målet återstår tills hjälpen faktiskt genomförts.',
    'Vägen och kontakten behöver hållas säkra.','Följ en annan källa eller undersök spåret på plats. Ett bakslag raderar inte tidigare belägg.',{controlHeld:false}));
  if(accusation)approaches.push(method('prove','Pröva det avgörande påståendet','witness',['witness','control','source'],
    'Pröva påståendet att '+binding.claim+'. Jämför oberoende källor: '+binding.trace+' Visa vad de faktiskt belägger för [opponent].',
    'Anklagelsen har prövats mot oberoende belägg och den felaktiga sanktionen är stoppad. Det praktiska hjälpbehovet räknas separat.',
    'Källorna behöver träda fram eller underlaget visas öppet.','Underlaget är ofullständigt. En annan källa eller en undersökning på plats kan fortfarande ge besked.',{pressureActive:false}));
  approaches.push(method('agreement',dependency?'Samordna båda insatserna':'Ordna tillgång och genomför hjälpen','control',['control','entry',focusKey],
    (accusation?'Pröva påståendet att '+binding.claim+'. Jämför '+binding.trace+' ':missing?'Följ ett belagt spår till [site.refuge] och bekräfta tillgångens läge. ':'')+'Avgränsa ett genomförbart åtagande med [opponent], som kan '+binding.offer+'. '+(dependency?binding.partnerAction+' ':'')+target(skin.direct.action)+' Kontrollera de verkliga resultaten.',
    dependency?'Båda parternas konkreta behov är uppfyllda och väntan är bruten.':'Hjälpen är genomförd och den aktuella utvecklingen är avbruten.',
    'Ange vilka resurser och löften som faktiskt har använts.','Ett åtagande återstår. Notera det som redan lyckats och välj nästa insats utifrån läget.',
    {peopleExposed:false,pressureActive:false,controlHeld:false,...(dependency?{partnerWaiting:false}:{})}));

  const facts=[{id:'need',text:goal+' '+skin.proof,essential:true},{id:'constraint',text:binding.start,essential:true}];
  if(missing)facts.push({id:'where',text:binding.truth+' '+binding.trace,essential:true});
  if(accusation)facts.push({id:'truth',text:binding.truth+' '+binding.trace,essential:true});
  const clues=facts.flatMap(fact=>['entry','witness','source'].map((locationKey,index)=>({id:fact.id+'-'+locationKey,factId:fact.id,locationKey,
    channel:['vittnesuppgift','arbetsunderlag','undersökning på plats'][index],
    text:fact.id==='where'?[binding.trace,binding.truth,binding.sign+' '+binding.trace][index]:fact.id==='truth'?[binding.trace,binding.truth,binding.truth+' '+binding.trace][index]:index===0?fact.text:index===1?skin.witness.knowledge+' '+fact.text:skin.properties+' '+fact.text,
    acquire:'Grunduppgiften kommer fram när gruppen talar med källan eller undersöker underlaget. Ett slag kan påverka tid eller ytterligare detaljer.',
    setback:'Ett bakslag kostar tid eller gör avsikten känd. Grunduppgiften och andra källor finns kvar.'})));
  const pairs=[['entry','witness'],['entry','control'],['entry','source'],['witness','source'],['control','source'],['entry','reserve'],['witness','reserve'],...(config.length==='Längre äventyr'?[['witness','extension'],['reserve','extension'],['extension','source']]:[]),...(missing?[['entry','refuge'],['witness','refuge'],['source','refuge']]:[])];
  const edges=pairs.map(([from,to],index)=>({id:'path-'+index,from,to,bidirectional:true,requiresFacts:to==='refuge'?['where']:[],
    action:'Ta vägen mellan [site.'+from+'] och [site.'+to+'].',gain:'Gruppen kan besöka platsen, återvända eller använda dess resurser.',
    risk:skin.sites[to]?.resistance??'Bedöm vägen och det återfunna målets läge innan transporten börjar.'}));
  const afterHelp='Det huvudsakliga målet är redan uppnått. '+(dependency?'Den andra partens kvarvarande behov och åtaganden behöver bedömas för sig.':'Redan genomförd hjälp och fungerande ersättningar består.');
  const threat={label:dependency?'Vad väntan kostar':missing?'Sökandets återstående resurser':accusation?'Sanktionen förbereds':'Motpartens förberedelser',
    steps:[
      {id:'warning',actorKey:'opponent',trigger:'plan',triggerText:'När gruppen får klart för sig startproblemet',requires:['pressureActive'],consequence:binding.whyNow,consequenceAfterHelp:afterHelp},
      {id:'commit',actorKey:'opponent',trigger:'time',triggerText:'När en arbetsperiod går utan att förutsättningen ändras',requires:['pressureActive'],consequence:'[opponent] börjar binda sina återstående resurser till nästa åtagande. Behovet är att '+binding.need+'.',consequenceAfterHelp:afterHelp},
      {id:'deadline',actorKey:'opponent',trigger:'plan',triggerText:'När den angivna tidsgränsen faktiskt nås',requires:['pressureActive'],consequence:binding.final,consequenceAfterHelp:afterHelp}
    ],exposure:{requires:['peopleExposed'],consequence:binding.final}};
  const endings=[
    {id:'settled',label:'Målet är uppnått och konflikten hanterad',all:{...goalConditions,pressureActive:false},text:goal+' Behoven har kontrollerats i spel. Notera använda resurser, löften och följder.'},
    {id:'independent',label:'Målet är uppnått genom en annan väg',all:{...goalConditions,needSecured:true},text:skin.alternative.success+' Motpartens återstående planer och löften bedöms separat.'},
    ...(!dependency&&!accusation?[{id:'achieved',label:'Målet är uppnått, följder återstår',all:goalConditions,text:skin.direct.success+' Motpartens plan kan fortfarande behöva hanteras.'}]:[]),
    ...(dependency?[{id:'helped',label:'En part har fått hjälp',all:{peopleExposed:false,partnerWaiting:true},text:skin.direct.success+' '+binding.partnerGoal+' Det andra behovet återstår.'}]:accusation?[{id:'helped',label:'Praktisk hjälp genomförd, anklagelsen återstår',all:{peopleExposed:false,pressureActive:true},text:skin.direct.success+' Den felaktiga anklagelsen behöver fortfarande prövas.'}]:[]),
    {id:'lost',label:'Tidsgränsen nåddes med ett olöst behov',all:{peopleExposed:true},finalStepHappened:true,text:binding.final+' Notera även delinsatser som redan lyckats.'}
  ];
  const initialConditions={controlHeld:true,pressureActive:true,peopleExposed:true,needSecured:false,...(dependency?{partnerWaiting:true}:{})};
  const situation={version:3,contentVersion:3,revision:1,config:copy(config),locks:[],fingerprint:fingerprint(config),generation:{mode:'seed',recent:[],freeKeys:[]},
    story:{id:story.id,label:story.label,start:story.start,goal:story.goal,goalConditions},skin:{id:skin.id,label:skin.label},
    pattern:{id:story.id,label:story.label,premise:story.start},focus:{id:skin.id,kind:skin.kind,label:skin.label,subject:skin.subject,function:skin.goal,properties:skin.properties,capabilities:[...skin.capabilities],actorKey:null},
    cause:{id:story.id,label:story.label,conflict:story.start,origin:binding.start,whyNow:binding.whyNow,visible:missing?binding.sign:skin.hook,stakes:binding.final,relief:skin.goal,alternative:skin.alternative.action,rescueRisk:skin.sites.source.resistance},
    goal,actors,locations,facts,clues,edges,approaches,entryKey:'entry',focusKey,
    relation:{id:story.id,label:dependency?'Två behov, samma låsning':story.label,text:relationText,offer:'[opponent] kan '+binding.offer+'.',connections:[{label:dependency?'Hjälp och motprestation':'Behov och motstridiga mål'},{label:'Kunskap och resurser'},{label:'Villkor och praktisk hjälp'}]},
    structure:{id:'world',label:'Platser, människor och hinder',details:[['Det som håller ihop historien',story.start+' '+story.goal],['Spelarnas väg','Platserna kan besökas i olika ordning. Använd, kombinera eller ersätt möjligheterna med gruppens egna lösningar.'],['Ett kontrollerbart mål',skin.proof],...(dependency?[['Det andra behovet',binding.partnerGoal]]:[]),...(config.length==='Längre äventyr'?[['Mer att spela på','Fördjupa reservens motkrav och följ upp hur använda resurser påverkar de andra arbetsuppgifterna.']]:[])]},
    initialConditions,conditionLabels,effectDescriptions,threat,endings,creatures:[]};
  const scenes=locations.map(site=>({key:site.key,kind:site.key==='entry'?'entry':site.key===focusKey?'focus':'site',title:'[site.'+site.key+']',read:site.see+(site.key==='entry'?' '+atmosphere[config.terrain]:''),text:site.do+' '+site.resistance,
    clue:clues.filter(x=>x.locationKey===site.key).map(x=>x.text).join(' ')||site.gain,
    challenge:(config.danger==='Hög'?'Visa livsfara och möjlighet att dra sig undan innan gruppen tar risken.':config.danger==='Låg'?'Visa hindret före följden. Ett bakslag kan kosta tid eller resurser.':'Visa vilka skador som kan uppstå och vad som går att säkra innan arbetet börjar.')+' '+toneGuidance[config.theme],
    npcSlots:[...site.npcSlots],done:false,sessionNotes:''}));
  return {title:skin.title+' · '+story.label.toLocaleLowerCase('sv-SE'),type:config.type,terrain:config.terrain,theme:config.theme,hook:binding.start,secret:relationText+(accusation?' Bakom anklagelsen: '+binding.truth:''),stakes:binding.final,
    reward:'De hjälptas stöd och överenskommen ersättning från [guide]. Låt använda resurser och kvarvarande löften påverka fortsättningen.',situation,scenes};
}

export function compileStorySituation(config){
  const data=buildStory(config),report=checkStorySituation(data);
  if(!report.passed)throw Error('Äventyret höll inte kontrollen: '+report.checks.filter(x=>!x.ok).map(x=>x.label).join(', '));
  return data;
}

export function storyParts(adventure){
  const s=adventure.situation;
  return storyKeys.map(key=>({key,label:key==='story'?'Grundhistoria':'Gestaltning',value:s.config[key],locked:s.locks.includes(key),options:pools[key].map(item=>({id:item.id,label:item.label,compatible:supportsStory({...s.config,[key]:item.id})}))}));
}

export function checkStorySituation(adventure){
  const invalid=()=>({passed:false,checks:[{label:'Sammanhängande grundhistoria och gestaltning',ok:false,detail:'Startläge, mål eller kopplingar är felaktiga.'}]});
  try{
    const s=adventure.situation;
    if(s?.version!==3||s.contentVersion!==3)return invalid();
    const config=chooseStoryConfiguration(s.config),expected=buildStory(config).situation;
    const same=key=>JSON.stringify(s[key])===JSON.stringify(expected[key]);
    const unique=values=>new Set(values).size===values.length;
    const configOK=Object.keys(config).every(key=>JSON.stringify(config[key])===JSON.stringify(s.config[key]));
    const shape=configOK&&s.revision>=1&&Number.isInteger(s.revision)&&Array.isArray(s.locks)&&unique(s.locks)&&s.locks.every(x=>storyKeys.includes(x))&&s.fingerprint===fingerprint(config)&&
      ['seed','history'].includes(s.generation.mode)&&Array.isArray(s.generation.recent)&&s.generation.recent.length<=30&&s.generation.recent.every(x=>typeof x==='string'&&x.length<=300)&&Array.isArray(s.generation.freeKeys)&&unique(s.generation.freeKeys)&&s.generation.freeKeys.every(x=>storyKeys.includes(x))&&
      adventure.type===config.type&&adventure.terrain===config.terrain&&adventure.theme===config.theme;
    const canonical=['story','skin','pattern','focus','cause','goal','actors','locations','facts','clues','edges','approaches','entryKey','focusKey','relation','structure','initialConditions','conditionLabels','effectDescriptions','threat','endings','creatures'].every(same);
    const sceneRefs=adventure.scenes.length===s.locations.length&&unique(adventure.scenes.map(x=>x.key))&&s.locations.every(site=>adventure.scenes.some(scene=>scene.key===site.key&&['title','read','text','clue','challenge'].every(key=>typeof scene[key]==='string')&&scene.npcSlots.every(key=>s.actors.some(actor=>actor.key===key))));
    const reachable=removed=>{const found=new Set(['entry']);let changed=true;while(changed){changed=false;for(const edge of s.edges){if([edge.from,edge.to].includes(removed))continue;for(const [from,to]of [[edge.from,edge.to],[edge.to,edge.from]])if(found.has(from)&&!found.has(to)){found.add(to);changed=true;}}}return found;};
    const open=s.locations.filter(x=>!['entry',s.focusKey].includes(x.key)).every(x=>reachable(x.key).has(s.focusKey));
    const evidence=s.facts.every(fact=>{const clues=s.clues.filter(x=>x.factId===fact.id);return new Set(clues.map(x=>x.locationKey)).size>=3&&new Set(clues.map(x=>x.channel)).size>=2;});
    const separate=config.story!=='dependency'||s.approaches.find(x=>x.id==='partner').effects.peopleExposed===undefined&&s.approaches.find(x=>x.id===skins.find(x=>x.id===config.skin).direct.id).effects.partnerWaiting===undefined;
    const checks=[
      {label:'Startläge och mål följer grundhistorien',ok:shape&&canonical,detail:'Mål och slutvillkor bevaras när den konkreta situationen byts.'},
      {label:'Spelbara platser och människor hänger ihop',ok:shape&&canonical&&sceneRefs,detail:'Resurser, hinder och insatser kommer från samma gestaltning.'},
      {label:'Flera vägar genom situationen',ok:open,detail:'Ingen mellanplats måste besökas för att nå huvudplatsen. Gruppen kan återvända och använda egna lösningar.'},
      {label:'Oberoende underlag',ok:evidence,detail:'Viktiga fakta har tre källplatser och flera källtyper. Grunduppgifterna kräver inget lyckat slag.'},
      {label:'Behov och följder räknas var för sig',ok:canonical&&separate,detail:'Förberedelser är inte genomförd hjälp. Vid ett ömsesidigt beroende följs båda behoven separat.'}
    ];
    return {passed:checks.every(x=>x.ok),checks};
  }catch{return invalid();}
}
