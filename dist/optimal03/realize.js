// Literal version L1. The input is a bound semantic world; the output is a
// V20 projection, with typed provenance separate from the public narration.
import {clone,invariant} from '../optimal02/world.js';
import {departureOpen,protectorOpen,transmissionOpen,middleImages,finalImages} from './content.js';
import {persona,introduce,quote,dialogue,cap,alternatePortrait} from './people.js';
import {literaryPlace} from './places.js';
const join=(...parts)=>parts.flat(Infinity).filter(Boolean).join(' ');
const paras=(...parts)=>parts.flat().filter(Boolean).join('\n\n');
const period=s=>/[.!?]$/.test(s)?s:s+'.';
const get=(xs,slot)=>{const x=xs.find(x=>x.slot===slot);invariant(x,'Obunden litterär referens: '+slot);return x;};
const long=(selection,slot)=>selection.length==='long'||selection.length==='mixed'&&slot!=='middle';
const recordKits=Object.freeze({
 slate:{name:'en skrivtavla med två skrivytor',appearance:'En skrivtavla med två skrivytor, en för varje oberoende iakttagelse.',history:'Används för att hålla de båda iakttagelserna isär under ett prov.',instruction:'Låt uppgifterna stå på varsin sida tills vi kan jämföra dem.',action:'lägger en skrivtavla med två skrivytor mellan er'},
 folio:{name:'ett provhäfte med numrerade blad',appearance:'Ett häfte med numrerade blad där olika vittnen och prov får egna sidor.',history:'Förs med vid lokala kontroller så att det går att se vilken iakttagelse som hör till vilket försök.',instruction:'Skriv vem som såg vad och när, på ett eget blad för varje uppgift.',action:'slår upp ett provhäfte på ett nytt numrerat blad'}
});
// Add an actual documentation implement to the evidence kit. The original
// material and its proof conditions are not replaced by a notebook or a clue.
export function bindLiteraryWorld(world,selection,source){
 const w=clone(world);for(const place of w.places){const l=literaryPlace(place);place.literary=l;place.description=l.stable;}
 w.people=w.people.map(n=>{const actor=selection.portrait==='second'&&n.slot==='contact'?alternatePortrait(n,selection.seed):n;return {...actor,literary:persona(actor)};});
 const record=get(w.items,'record'),baseKit=recordKits[selection.item];invariant(baseKit,'Okänd dokumentationsprofil');
 const kind=source.format==='transmission'?source.ctx.k.id:source.ctx.r.id,fields={bypass:['provlast eller första mätning','den oberoende kontrollen'],loan:['det som måste stanna','det som faktiskt kan lämnas ut'],witness:['det första vittnets uppgift','det andra vittnets uppgift'],trial:['det första provvillkoret','det jämförbara andra provvillkoret'],observe:['det första provet','det andra provet efter vilan'],records:['originalets tid och plats','vittnets oberoende uppgift']}[kind];
 invariant(fields,'Okänd dokumentationsuppgift');const kit={...baseKit,fields,instruction:selection.item==='slate'?`På den här sidan skriver vi ${fields[0]}, på den andra ${fields[1]}.`:`På första bladet skriver vi ${fields[0]}; ${fields[1]} får ett eget blad med tid och namn.`};
 record.proofNote=record.appearance;record.noteKit=clone(kit);record.appearance=kit.appearance+' Själva beläggsmaterialet är fortfarande '+record.name+'.';record.history=join(record.history,kit.history);
 return w;
}
function contactLine(c,p,request=''){
 const n=c.contact,g=p.geography,alt=g.edges.find(e=>e.id===g.id+'.approach');
 const knows=n.story.knowledge.some(k=>k.kind==='route'&&k.references.includes(alt.id));
 const loc=g.rooms.find(r=>r.id===alt.from);
 const line=knows?`Jag kan visa er ${loc.label}. Vi kan pröva den vägen innan någon använder den.`:n.line;
 return dialogue(n,join(line,request),{gesture:true,register:c.o.tone==='human'});
}
function departureOpening(c){
 const {s,w,o}=c,{K,T}=s.ctx,p=get(w.places,'opening'),a=get(w.people,'affected'),guide=get(w.people,'local-guide'),b=departureOpen[s.story][s.ctx.k.id];
 const lead=o.entrance==='event'?join(T.sign,b.event,`${introduce(a)} söker er blick.`):o.entrance==='encounter'?`${introduce(a)} ${b.encounter}.`: `${introduce(a)} ${b.choice}.`;
 const context=join(s.crisis,s.premise,T.limit,period(s.conflict));
 const full=long(o,'opening');
 const middle=o.tone==='epic'?join(s.premise,s.crisis,T.limit,period(s.conflict),o.entrance==='event'?'':T.sign):join(o.entrance==='event'?'':T.sign,context);
 const request=dialogue(guide,`Jag kan ${T.option}. Priset är att ${T.price}.`,{gesture:o.entrance==='choice',register:false});
 const focus=o.tone==='human'?b.echo:o.tone==='dark'?T.clock:'';
 return {read:paras(lead,middle,join(full?p.literary.visit:'',p.literary.publicRoute,full&&o.tone==='dark'?focus:''),join(o.entrance==='choice'?'':contactLine(c,p),request,o.entrance==='choice'?contactLine(c,p):'',dialogue(a,b.request,{gesture:false,register:false}))),refs:['opening','affected','local-guide','contact','opening.stock'],motif:b.motif};
}
function protectorOpening(c){
 const {s,w,o}=c,{K,T}=s.ctx,p=get(w.places,'opening'),b=protectorOpen[s.story][s.ctx.t.id];
 const full=long(o,'opening'),lead=b[o.entrance];
 return {read:paras(lead,join(o.tone==='epic'?b.scale:'',b.fact,K.omen,T.clock),join(full?p.literary.visit:'',p.literary.publicRoute,full&&o.tone==='human'?b.human:'',full&&o.tone==='dark'?T.omen:''),contactLine(c,p,b.request)),refs:['opening','contact','opening.stock'],motif:s.story==='rorkrona'?'vatten som fördelas':'värme som fördelas'};
}
function transmissionOpening(c){
 const {s,w,o}=c,p=get(w.places,'opening'),b=transmissionOpen[s.story],t=s.ctx.t.id;
 const witness=s.story==='lyrhamn'?'En resande står alldeles stilla. ”Jag gick innan sista raden i går.”':'En pojke håller händerna stilla. ”Jag gick innan målningen var färdig.”';
 return {read:paras(b[o.entrance],join(o.tone==='epic'?b.scale:'',b.fact,witness),join(long(o,'opening')?p.literary.visit:'',p.literary.publicRoute,long(o,'opening')&&o.tone==='human'?b.human:'',long(o,'opening')&&o.tone==='dark'?s.stakes:''),contactLine(c,p,b[t])),refs:['opening','contact','opening.stock'],motif:s.story==='lyrhamn'?'rösten':'handen'};
}
function stockSpeech(stock){return `Vi har ${stock.available} ${stock.unit}. Minst ${stock.minimum} måste stanna, inklusive vår buffert. Högst ${stock.maximum} kan vi låna ut om vi kommer överens.`;}
function middle(c){
 const {s,w,o,expert}=c,p=get(w.places,'middle'),record=get(w.items,'record'),kit=record.noteKit,axis=s.format==='transmission'?s.ctx.k.id:s.ctx.r.id,full=long(o,'middle');
 const physical=middleImages[s.story][axis];invariant(physical,'Saknad undersökningsgestaltning');
 const stock=w.resources.find(x=>x.place==='middle'&&x.kind==='loan');
 let setup,request;
 if(s.format==='departure'){
  const R=s.ctx.R;setup=stock?stockSpeech(stock):axis==='bypass'?`Vi måste ${R.test}. Ingen får ge sig över innan vi har kontrollerat att vägen bär.`:`Vi måste ${R.test}. Det är inte säkert att märkena betyder vad vi tror.`;
  request=stock?'Kan ni hjälpa oss räkna innan någon lovar bort något?':axis==='bypass'?'Vill ni hjälpa till med provet?':'Vill ni höra vittnena var för sig innan vi jämför deras uppgifter?';
 }else if(s.format==='protector'){
  const {R,K}=s.ctx;
  setup=axis==='trial'?({rorkrona:{seal:'Dykarna kan slacka en enda länk vid ebb. Någon behöver iaktta Flodmoderns hand, en annan den svarta strömmen; länken måste spännas igen innan floden vänder.',diversion:'Jag kan visa er fördelningsluckan på krönet. En källvakt får följa Flodmoderns rörelse, en bonde mäta nivån i diket. Med flaggan kan vi stänga luckan efter det korta provet.'},asktronen:{seal:'Jag kan visa provglasen genom härdens galler utan att föra ut någon ny glöd. Jämför en ny gnista från Asktronens härd med en från en fristående vanlig vedeld.',diversion:'Be gränsbudet lägga den lånade provlyktan vid en gammal härdsten. Jämför den med stenen vid den tomma tronen och läs båda glödjournalerna inför rådet.'}}[s.story][s.ctx.k.id]):stock?stockSpeech(stock):'Hör vittnena var för sig och jämför deras uppgifter med märkena på stadgan.';
  request=axis==='trial'?'Vill ni hjälpa mig pröva detta innan någon försöker ändra själva beskyddet?':stock?'Kan ni hjälpa oss räkna och jämföra de gamla anteckningarna utan att ta byarnas reserv?':'Vill ni lyssna på båda grupperna innan rådet fattar beslut?';
 }else{
  setup=axis==='observe'?(s.story==='lyrhamn'?'Samma man, två jämförbara ljud, vila emellan. Läs hans svar genom glaset.':'Samma man, två jämförbara ljus, vila emellan. Se endast handen och respektera hans begäran att avbryta.'):(s.story==='lyrhamn'?'Jämför originalens tider och oberoende skrivna vittnesmål. Vi måste veta vem som hörde hela omkvädet.':'Jämför plats, sikt och tid med vittnena. Vi måste veta vem som verkligen såg hela figuren.');
  request=axis==='observe'?'Kan ni hjälpa mig göra provet utan att utsätta någon ny?':'Kan ni reda ut vilka som verkligen var där när det hände?';
 }
 const itemScene=`${introduce(expert)} ${kit.action}. ${quote(kit.instruction)}`;
 const response=dialogue(expert,join(period(setup),request),{gesture:false,register:o.tone==='human'});
 // Focus varies by tone: a human starts the discussion, an ominous event
 // puts the uncertainty first, an epic narrator shows the place in use.
 const read=o.tone==='human'?paras(itemScene,physical,response,full?p.literary.visit:''):o.tone==='dark'?paras(physical,join(itemScene,response),full?p.literary.visit:''):paras(join(full?p.literary.visit:'',physical),itemScene,response);
 return {read,refs:['middle','expert','record',...(stock?['middle.stock']:[])],motif:s.format==='departure'?s.ctx.R.asset:'oberoende belägg'};
}
function departureFinal(c){
 const {s,w,o,authority,expert}=c,p=get(w.places,'finale'),{F,K,R}=s.ctx,b=departureOpen[s.story][s.ctx.k.id],image=finalImages[s.story][s.ctx.f.id],full=long(o,'finale');
 const proposal=dialogue(authority,`Ett förslag är att ${F.local}. Priset är att ${F.cost}.`,{register:false});
 const question=dialogue(authority,authority.line,{gesture:true,register:o.tone==='human'});
 const conditional=`${R.bridge??'Om den lokala upptäckten kan styrkas får den bli ett underlag för beslutet.'}`;
 // R.bridge can disclose the content of evidence. It is GM-only; the
 // narration only asks for proof if someone brings it to the decision point.
 const closing=dialogue(authority,(s.ctx.r.id==='loan'?'Vad är vi skyldiga dem som kan avvara något åt oss, och vad har vi faktiskt lovat?':s.ctx.r.id==='witness'?'Om det finns ett äldre löfte om tillträde, låt oss höra dem som kan styrka det.':'Om det finns en ny väg, visa vad den verkligen tål och vad vi behöver lova dem som bor där.')+(full?` Har ${expert.name} något underlag som vi kan granska här?`:''),{register:false});
 const a=get(w.people,'affected');const human=join(K.claimText,full?`${authority.name} söker efter ${a.name} bland dem som kan föra gruppens talan.`:'');const scale=F.decision;
 const scene=o.tone==='human'?paras(image,question,human,join(F.decision,proposal),join(full?p.literary.visit:'',closing)):o.tone==='dark'?paras(image,F.decision,join(question,human),join(proposal,full?p.literary.visit:'',closing)):paras(join(image,scale),join(question,proposal),human,join(full?p.literary.visit:'',closing));
 return {read:scene,refs:['finale','authority','affected','expert'],motif:b.motif,gmBridge:conditional};
}
function protectorFinal(c){
 const {s,w,o,authority,expert}=c,{F,T}=s.ctx,p=get(w.places,'finale'),method=get(w.items,'method'),speaker=w.people.find(n=>n.slot==='method-speaker')??expert,b=protectorOpen[s.story][s.ctx.t.id],image=finalImages[s.story][s.ctx.f.id],full=long(o,'finale');
 const object=`${introduce(speaker)} visar vad som lagts fram inför beslutet: ${method.appearance.charAt(0).toLowerCase()+method.appearance.slice(1)}`;
 const offer=dialogue(speaker,join(F.offer,F.price),{gesture:false,register:false});
 const authorityAsk=dialogue(authority,s.ctx.f.id==='distribute'?(s.story==='rorkrona'?'Vem kan svara för gårdarna som ligger i fåran?':'Vem kan avvara sina ugnar utan att de som arbetar där blir utan bröd?'):authority.line,{gesture:true,register:false});
 const conditional=dialogue(authority,`Vad kan vi faktiskt pröva innan vi binder oss vid den här lösningen? Har ${expert.name} belägg för den gamla svikten vill jag höra dem först.`,{register:false});
 return {read:o.tone==='human'?paras(image,authorityAsk,b.echo,join(object,offer),full?conditional:''):o.tone==='dark'?paras(image,join(object,offer),join(b.echo,authorityAsk),full?conditional:''):paras(join(full?p.literary.visit:'',image),join(object,offer),authorityAsk,full?join(b.echo,conditional):b.echo),refs:['finale','authority',speaker.slot,'expert','method'],motif:s.story==='rorkrona'?'vatten som fördelas':'värme som fördelas'};
}
function transmissionFinal(c){
 const {s,w,o,authority,expert}=c,b=transmissionOpen[s.story],p=get(w.places,'finale'),signal=get(w.items,'signal'),t=s.ctx.t.id,full=long(o,'finale');
 const image=finalImages[s.story][t],prop=`På bordet har rådet lagt fram ${signal.appearance.charAt(0).toLowerCase()+signal.appearance.slice(1)}`,ask=dialogue(authority,authority.line,{gesture:true,register:false});
 const concern=s.story==='lyrhamn'?'En sångare ställer ned sin väska vid porten. ”Jag vill kunna vila, men jag vill också kunna gå hem när jag själv bestämmer det.”':'En tecknare ställer sin vattenkruka vid rådets bord. ”Får vi hämta vatten själva när speglarna öppnas igen?”';
 const pending=s.story==='lyrhamn'?'Om skeppen ska vänta behöver de besked och kunniga lotsar. Även små fiskelägen måste kunna varna för brand.':'Om karavanerna ska vänta måste reservvattnet räcka även åt dem som redan är vid brunnen.';
 const decision=dialogue(authority,(t==='signal'?'Vilka har förstått det nya tecknet, och vilka behöver fortfarande ett bud?':'Hur gör vi plats för dem som vill vila utan att ta ifrån dem friheten?')+(full?` Om ${expert.name} har undersökt det som hände behöver vi höra vad som verkligen kunnat beläggas.`:''),{register:false});
 const read=o.tone==='human'?paras(concern,join(image,prop,ask),pending,join(full?b.echo:'',decision)):o.tone==='dark'?paras(image,pending,join(prop,ask),concern,join(full?b.echo:'',decision)):paras(join(b.scale,image),join(prop,ask),join(pending,concern),join(full?b.echo:'',decision));
 return {read,refs:['finale','authority','expert','signal'],motif:s.story==='lyrhamn'?'rösten':'handen'};
}
function background(c){
 const {s,w,o,contact,expert,authority}=c,opening=get(w.places,'opening'),middle=get(w.places,'middle'),finale=get(w.places,'finale');
 const persons=`${introduce(contact)} arbetar vid ${opening.name}. ${contact.goal} ${introduce(expert)} ansvarar för undersökningen vid ${middle.name}. ${expert.goal}`;
 const local=`${introduce(authority)} har mandat vid avgörandet i ${finale.name}. ${authority.goal}`;
 if(s.format==='departure'){
  const {T,K,R,F}=s.ctx,b=departureOpen[s.story][s.ctx.k.id],g=get(w.people,'local-guide');
  const crisis=join(s.crisis,s.premise,T.clock,T.limit),conflict=join(K.fact,`${introduce(g)} kan ${T.option}; priset är att ${T.price}.`,K.claimText);
  const travel=join(`Vid ${middle.name} finns ${R.asset}.`,R.proof,`En möjlighet måste prövas: ${period(R.test)} Priset är att ${R.cost}.`);
  const end=join(F.decision,`En annan ordning är att ${period(F.local)} Priset är att ${F.cost}.`,b.echo);
  return o.tone==='human'?[join(conflict,crisis),persons,travel,join(local,end)]:o.tone==='dark'?[crisis,conflict,join(persons,travel),join(end,local)]:[crisis,join(conflict,persons),travel,join(local,end)];
 }
 if(s.format==='protector'){
  const {T,K,F}=s.ctx,b=protectorOpen[s.story][s.ctx.t.id];
  const crisis=join(s.premise,s.crisis,T.clock),cause=join(K.secret,`En direkt utväg: ${K.direct}`,K.whyAlt);
  const end=join(F.offer,F.price,b.echo);
  return o.tone==='human'?[join(b.echo,crisis),persons,cause,join(local,end)]:o.tone==='dark'?[join(crisis,K.omen),cause,persons,join(end,local)]:[crisis,cause,persons,join(local,end)];
 }
 const b=transmissionOpen[s.story];
 return o.tone==='human'?[join(b.echo,s.premise,s.conflict),persons,s.hiddenFact,join(local,s.claim,s.stakes)]:o.tone==='dark'?[join(s.premise,s.stakes),s.hiddenFact,join(persons,s.conflict),join(local,s.claim)]:[join(b.scale,s.premise),s.hiddenFact,join(s.conflict,persons),join(local,s.claim,s.stakes)];
}
// GM fields retain actual source rules, checks and consequences. Do not copy
// the read-aloud into them; supplementary notes clarify newly narrated props.
export function realize03(s,w,old,o){
 const c={s,w,o,contact:get(w.people,'contact'),expert:get(w.people,'expert'),authority:get(w.people,'authority')};
 const opening=s.format==='departure'?departureOpening(c):s.format==='protector'?protectorOpening(c):transmissionOpening(c);
 const mid=middle(c),final=s.format==='departure'?departureFinal(c):s.format==='protector'?protectorFinal(c):transmissionFinal(c);
 const texts=[opening,mid,final],record=get(w.items,'record');
 const scenes=old.scenes.map((scene,i)=>{const t=texts[i],gm=clone(scene['gm-support']),slot=scene.slot,place=get(w.places,slot);
  // O02 technical approach strings remain on GM side. New details here are
  // limited to material use and portrayal rather than repeating the narration.
  const active=i===0?c.contact:i===1?c.expert:c.authority;
  gm['gm-situation']=paras(gm['gm-situation'],`${active.name}: ${active.literary.habit} ${active.pressure}`);
  if(i===1)gm.clues=paras(gm.clues,`Dokumentation: ${record.noteKit.appearance} Den ersätter inte originalmaterial, samtycke, provvillkor eller oberoende belägg.`);
  if(i===2&&t.gmBridge&&!gm['possible-paths'].includes(t.gmBridge))gm['possible-paths']=paras(gm['possible-paths'],t.gmBridge);
  const personSlots=[...new Set([...scene.personSlots,...t.refs.filter(ref=>w.people.some(n=>n.slot===ref))])];
  return {...scene,place:scene.place,'read-aloud':t.read,'gm-support':gm,personSlots};
 });
 const v20={background:{'adventure-name':s.title,background:background(c)},adventure:scenes.map(({slot,personSlots,...scene})=>scene)};
 const literary={schema:'aventyrsbordet.optimal.literary/0.3.0',selection:clone(o),scenes:texts.map((t,i)=>({slot:scenes[i].slot,refs:t.refs,motif:t.motif,phase:'available',audience:'players',view:get(w.places,scenes[i].slot).literary.refs})),privateFacts:s.plan.knowledge.map(k=>k.factId)};
 return {...old,v20,scenes,literary};
}
