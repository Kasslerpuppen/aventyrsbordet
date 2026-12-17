// Version L2. Event composition, encounter response and recurring motif are
// independent choices over the same O02 plan. Public text is constructed from
// visible material and proposed actions; private evidence stays in GM fields.
import {clone,invariant} from '../../optimal02/world.js';
import {departureOpen,protectorOpen,transmissionOpen} from '../content.js';
import {persona,introduce,quote,alternatePortrait} from '../people.js';
import {literaryPlace} from '../places.js';
import {investigations,conclusions,trials} from './episodes.js';
import {motifFor} from './motifs.js';
import {bindObjectLiterature} from './objects.js';
import {closures} from './closures.js';
const join=(...v)=>v.flat(Infinity).filter(Boolean).join(' ');
const paras=(...v)=>v.flat(Infinity).filter(Boolean).join('\n\n');
const dot=v=>/[.!?]$/.test(v)?v:v+'.';
const get=(a,k)=>{const v=a.find(x=>x.slot===k);invariant(v,'Saknad L2-bindning: '+k);return v;};
const long=(o,i)=>o.length==='long'||o.length==='mixed'&&i!==1;
const speak=(n,t)=>`${n.name} säger: ${quote(t)}`;
const styles=['bound','delegate','promise','protect','verify','reciprocity','sequence','inquire','doubt','act'];
export function bindL2World(base,s,o){
 const w=clone(base);
 w.places=w.places.map(p=>{const l=literaryPlace(p);return {...p,literary:l,description:l.stable};});
 w.people=w.people.map(n=>{const a=o.portrait==='second'?alternatePortrait(n,o.seed+'|'+n.slot):n,p=persona(a);return {...a,literary:{...p,strategy:styles[p.index]}};});
 bindObjectLiterature(w,s,o);return w;
}
// Content, not filler, selected by the portrayed person's response to the
// situation. The role provides the questions/limits; temperament determines
// who speaks first, what they ask for and how they organize cooperation.
function response(n,{ask,work,guard,care,exchange,verify,answer},full,actual=''){
 const name=introduce(n),style=n.literary.strategy;
 const words=(...v)=>quote(join(...v));
 switch(style){
  case 'bound':return `${name} talar lågt. ${words(actual,ask,full?guard:'')}`;
  case 'delegate':return `${name} vänder sig till er innan arbetet fortsätter. ${words(work,actual,ask)}`;
  case 'promise':return `${name} väntar på ett svar från den som står närmast. ${words(actual,full?exchange:'',ask)}`;
  case 'protect':return `${name} låter den som riskerar att drabbas komma till tals. ${words(care,actual,ask)}`;
  case 'verify':return `${name} vill inte ge ett besked för tidigt. ${words(verify,actual,ask)}`;
  case 'reciprocity':return `${name} ställer ett villkor för det fortsatta arbetet. ${words(exchange,actual,ask)}`;
  case 'sequence':return `${name} pekar på arbetet som väntar. ${words(guard,actual,ask)}`;
  case 'inquire':return `${name} frågar den som ännu inte yttrat sig: ${words(answer,actual,ask)}`;
  case 'doubt':return `${name} håller inne med sitt svar. ${words(verify,actual,full?guard:'',ask)}`;
  case 'act':return `${name} går fram mot arbetsplatsen. ${words(actual,ask,full?work:'')}`;
 }
 throw Error('Okänd L2-röst');
}
const roleQuestions=(kind,ask)=>({ask,...({
 crossing:{work:'Vem av er vill följa mätningen medan vi håller arbetsplatsen fri?',guard:'Ingen resande får använda vägen innan den prövats.',care:'Låt dem som inte kan gå vänta på säker mark.',exchange:'Om ni hjälper arbetslaget med provet kan vi tala om vad den nya vägen kostar.',verify:'Vad skulle visa att passagen inte håller?',answer:'Vad kräver den tyngsta lasten som ska fram?'},
 loan:{work:'Vem räknar det som redan är lovat medan vi mäter resten?',guard:'Inget förs bort förrän ägarna samtyckt.',care:'Fråga dem vars vinterförråd vi står vid vad de själva behöver.',exchange:'Ett lån behöver en återleverans som någon faktiskt kan ordna.',verify:'Räkna det som måste stanna, inklusive reserven, innan vi talar om ett överskott.',answer:'Finns det hjälp att ge som inte tömmer förrådet?'},
 witness:{work:'Vem hör det första vittnet medan någon annan granskar originalet?',guard:'Hör vittnena var för sig innan uppgifterna jämförs.',care:'Låt också den som saknar ett eget märke tala för sig själv.',exchange:'Ingen ska behöva lämna ifrån sig sitt anspråk för att få sin berättelse hörd.',verify:'Vilken uppgift kan någon av dem ha fått i andra hand?',answer:'Vem stod där när det hände, men har ännu inte fått tala?'},
 trial:{work:'Vem iakttar den ena sidan och vem följer den andra?',guard:'Börja inte förrän försöket går att avbryta.',care:'Ingen får behöva betala för att vi vill ha ett snabbt svar.',exchange:'Vi kan pröva det som går att återställa; resten får vänta.',verify:'Vad skulle motsäga det vi tror när villkoren är jämförbara?',answer:'Vad kan ändras här utan att ändra beskyddet för hela riket?'},
 observe:{work:'Vem kontrollerar avskärmningen och vem bevakar deltagarens stoppsignal?',guard:'Samma deltagare, jämförbara prov och vila emellan. Avbryt om han vill.',care:'Det är hans försök. Han får säga nej även när vi nästan har ett svar.',exchange:'Vi kan be honom delta, inte kräva att han gör det.',verify:'Kan vi skilja på det som utlöser tvånget och det som överför det?',answer:'Hur får vi ett svar utan att någon ny utsätts?'},
 records:{work:'Vem granskar originalets tid medan en annan hör vittnet?',guard:'Ingen behöver återge det som kan utsätta en ny människa.',care:'Vi behöver inte be någon genomlida detta ännu en gång.',exchange:'Vi kan be om vittnesmål utan att kräva en ny exponering.',verify:'Vilken uppgift skulle motsäga vår förklaring?',answer:'Var stod den som inte såg eller hörde hela förloppet?'},
 opening:{work:'Vem kan hjälpa arbetslaget här och vem kan tala med dem som väntar?',guard:'Pröva vägen och villkoren innan ni lovar att alla kan komma fram.',care:'Fråga dem som själva behöver hjälpen vad de vill ha.',exchange:'Lova inte bort andras egendom eller arbete för att lösa det som händer här.',verify:'Vad kan vi verkligen kontrollera här innan någon tar nästa steg?',answer:'Vilka behöver fortfarande komma fram om vi gör så?'},
 threshold:{work:'Vem kan kontrollera själva arbetet medan någon annan talar med dem som betalar priset?',guard:'Inget avgörs genom att vi bara sätter i gång arbetet.',care:'Låt den som får bära priset säga vad som behövs.',exchange:'Den som erbjuder hjälp måste veta vad de andra verkligen åtar sig.',verify:'Vad måste vara sant för att vi ska våga genomföra det?',answer:'Vem står ännu utan en väg som fungerar?'},
 claimant:{work:'Kan någon av er höra dem som väntar medan vi talar med dem som får avstå?',guard:'Ett löfte gäller inte förrän de som berörs kan ta ställning till det.',care:'Låt dem som får avstå tala först.',exchange:'Vilken ersättning kan vi verkligen ordna, inte bara lova?',verify:'Vilka resurser finns faktiskt för det vi föreslår?',answer:'Vem har vi ännu inte hört som skulle behöva leva med beslutet?'},
 pledge:{work:'Fördela uppgifterna och se vem som tar vid om någon saknas.',guard:'Pröva åtagandet innan vi gör beslutet oåterkalleligt.',care:'Räkna också med dem som inte kan ge lika mycket tillbaka.',exchange:'Vem kan ta ansvar för nästa led om den första inte orkar?',verify:'Vad händer om en av dem som lovat hjälp inte kan hålla sitt löfte?',answer:'Hur vet vi att också den sista får del av det här?'}
 })[kind]});
function opening(c){
 const {s,w,o,contact}=c,p=get(w.places,'opening'),mot=c.motif(0),full=long(o,0),route=p.literary.publicRoute;
 let event,encounter,choice,context,ask,other,affected,refs=['opening','contact','opening.stock'],focus;
 if(s.format==='departure'){
  const {T,K}=s.ctx,a=get(w.people,'affected'),g=get(w.people,'local-guide'),b=departureOpen[s.story][s.ctx.k.id];
  event=join(T.sign,b.event);encounter=`${introduce(a)} ${s.story==='keld'&&s.ctx.k.id==='return'?'visar en träbricka med namnet på en av hisskötarna medan rådets familjer går mot sista korgen':b.encounter}.`;choice=`${introduce(a)} ${b.choice}.`;
  context=join(s.crisis,s.premise,T.limit,dot(K.fact));affected=a;ask=b.request;other=join(speak(g,`Vi kan ${T.option}. Priset är att ${T.price}.`));refs.push('affected','local-guide');focus=T.clock;
 }else if(s.format==='protector'){
  const {K,T}=s.ctx,b=protectorOpen[s.story][s.ctx.t.id];event=b.event;encounter=b.encounter;choice=b.choice;context=join(b.fact,K.omen,T.clock);ask=b.request;other='';focus=o.tone==='epic'?b.scale:T.omen;
 }else{
  const b=transmissionOpen[s.story];event=b.event;encounter=b.encounter;choice=b.choice;context=join(b.fact,s.story==='lyrhamn'?'En resande säger att han gick innan sista raden i går.':'En pojke säger att han gick innan målningen var färdig.');ask=b[s.ctx.t.id];other='';focus=o.tone==='epic'?b.scale:s.stakes;
 }
 const line=affected?speak(affected,ask):'',q=response(contact,roleQuestions('opening',affected?'Visa vilket av alternativen ni vill hjälpa till med.':ask),full,contact.line);
 let read;
 if(o.entrance==='event')read=paras(event,join(context,full&&o.tone!=='human'?focus:''),join(mot,other),join(full?p.literary.visit:'',route,line,q));
 else if(o.entrance==='encounter')read=paras(encounter,join(mot,other),join(context,full&&o.tone!=='human'?focus:''),join(route,line,q));
 else read=paras(choice,join(line,q),join(context,other),join(full?p.literary.visit:'',mot,route,full&&o.tone!=='human'?focus:''));
 return {read,refs,form:o.entrance,event:o.entrance==='event'?'urgent-intervention':o.entrance==='encounter'?'personal-appeal':'choice-before-action',object:null};
}
function middle(c){
 const {s,w,o,expert}=c,p=get(w.places,'middle'),record=get(w.items,'record'),axis=s.format==='transmission'?s.ctx.k.id:s.ctx.r.id,form=o.middle,index=['incident','dispute','demonstration'].indexOf(form),full=long(o,1),episode=(axis==='trial'?trials[s.story][s.ctx.k.id]:investigations[s.story][axis])[index];
 const [lead,condition,ask]=episode,mot=c.motif(1),visible=record.literary.visible,stock=w.resources.find(x=>x.place==='middle'&&x.kind==='loan');
 const count=stock?`Vi har ${stock.available} ${stock.unit}. Minst ${stock.minimum} måste stanna, inklusive reserven. Högst ${stock.maximum} kan lånas ut om de berörda samtycker.`:'';
 let extra='';
 if(s.story==='asktronen'&&axis==='trial'&&s.ctx.k.id==='seal')extra='I det ena förseglade glaset finns en ny gnista från Asktronens härd, i det andra en lika varm gnista från vanlig vedeld. Ingen av dem behöver öppnas för att jämföras.';
 if(s.format==='protector'&&axis==='loan')extra=s.story==='rorkrona'?'De gamla slussböckerna förvaras torrt här. Jämför deras tider med dagens vattenjournal.':'De gamla glödjournalerna förvaras här. Jämför dem med de ursprungliga färd- eller vednoterna och oberoende uppgifter.';
 if(s.format==='protector'&&axis==='witness')extra=s.story==='rorkrona'?'Jämför källvakternas eller dykarnas egna uppgifter med böndernas respektive slussbyggarnas.':'Jämför eldväktarnas egna uppgifter med kronans vittnen och de ursprungliga anteckningarna.';
 const kind=axis==='bypass'?'crossing':axis;
 const q=response(expert,roleQuestions(kind,ask),full);
 // Form determines which action prompts are brought into the foreground. Tone
 // only adds optional human/scale detail; does not move facts across scenes.
 const read=form==='incident'?paras(lead,join(visible,condition),join(mot,full?p.literary.visit:''),join(count?speak(expert,count):'',extra,q)):form==='dispute'?paras(lead,join(mot,q),join(condition,visible,count?speak(expert,count):'',extra),full?p.literary.visit:''):paras(join(lead,visible),join(condition,count?speak(expert,count):'',extra),join(full?p.literary.visit:'',mot,q));
 return {read,refs:['middle','expert','record',...(stock?['middle.stock']:[])],form,event:form==='incident'?'material-interruption':form==='dispute'?'independent-claims':'bounded-test',object:'record'};
}
const protectorOffers={
 rorkrona:{regulate:'Skarva den spruckna regeln med järnhylsan. Vid ebb kan den gamla luckan leda havet tillbaka ut. Men strömmen går genom den nedre handelshamnen; dess kajer kan aldrig mer användas. Vi måste få plats åt skeppen i den övre hamnen.',distribute:'Vi kan ge havet den gamla flodarmen. Men tre sädesgårdar ligger i fåran. De som brukar jorden måste få annan jord innan vi öppnar banken.'},
 asktronen:{regulate:'Lös städerna från kröningseden. Sju vanliga vedeldar kan genom den gamla härdeden förnya sin egen glöd, om eden avläggs samtidigt. Kronan måste avstå sin makt över härdarna; varje stad måste hålla en reserv åt de andra, också när det egna folket fryser.',distribute:'Sju sådana härdstenar kan bära vintern utan Asktronens glöd. Stämpeln väcker elden i rätt tegel och räcker till en enda bränning. Men kustens glasugnar måste plockas ned för att vi ska få det teglet. Glasmästarna mister sitt levebröd tills nya ugnar byggts.'}
};
const guardianMoment={
 asktronen:{seal:['Bakom gallret sitter drottningen vid den stora härden. Aska faller från hennes klänning när hon rör sig. En lykta för var och en av de sju städerna väntar utanför.','Drottningen lägger handen mot den stängda härden. ”Om jag öppnar den kan jag ge er elden igen. Men ni måste veta vad ni släpper in med den.”','Drottningen lägger kronan på stenen vid gallret. ”Jag vill veta vilka som får bära priset innan ni ber mig göra detta.”'],diversion:['På väggen sitter en karta över härdar som ännu brinner. Flera stadsmärken har vänts med baksidan ut. Drottningen ser mot de sju tomma lyktorna.','Drottningen stannar vid kronans återkallelseklocka. ”Ringer vi hem glöden får vi värme här. Vilka ska vakta gränsen när värnen blir kalla?”','Drottningen tar kronan i händerna. ”Jag har hållit städerna vid liv med en enda eld. Måste vi binda nästa vinter vid samma löfte?”']},
 rorkrona:{seal:['Nedanför Vallhuset reser sig bottenkungens krona av svart tång. Flodmoderns ansikte syns ett ögonblick mellan slussarna.','En vallvakt visar var kedjan fortfarande håller mot havets drag. ”Hugger vi av den får vi mer än Flodmodern fri.”','Nedanför står Flodmodern ännu vid kedjan. En vallvakt håller kvar handen på spärren.'],diversion:['Sädesfälten ligger som en grön ö mellan de stigande vattenytorna. Nedanför syns Flodmodern vid de gamla rännorna.','En källvakt pekar mot högländernas bevattningsdike. En bonde ser bort mot städerna som måste ha sötvatten.','Nedanför Vallhuset syns de torra gamla rännorna. En källvakt väntar på besked om vilket vatten som ska ledas vart.']}
};
function final(c){
 const {s,w,o,authority,expert}=c,p=get(w.places,'finale'),axis=s.ctx.f?.id??s.ctx.t.id,form=o.finale,index=['threshold','claimant','pledge'].indexOf(form),full=long(o,2),[lead,stakes,ask]=conclusions[s.story][axis][index],mot=c.motif(2),close=closures[s.story][axis][index];
 let read,refs=['finale','authority'],object=null,gmBridge='';
 if(s.format==='protector'){
  const {K,F}=s.ctx,method=get(w.items,'method'),speaker=w.people.find(n=>n.slot==='method-speaker')??expert,guardian=guardianMoment[s.story][s.ctx.k.id][index],visible=method.literary.visible;
  // The direct alternative is an explicitly offered possibility (as in O02),
  // not a claim that proof has already been found. Method and cost are spoken
  // by a party who actually has this role. No new successful test is narrated.
  const bridge=s.story==='asktronen'?(s.ctx.k.id==='seal'?'Om elden förnyas i egna härdar behöver den aldrig gå genom Asktronens gamla härdsten.':'En eld som förnyas här behöver inte tas tillbaka från gränsvärnen.'):(s.ctx.k.id==='seal'?'Om havet får en annan väg kan vi hålla kedjan hel.':'Om havet får en annan väg behöver vi inte ta allt vatten från högländerna.');
  const gesture=s.story==='asktronen'?(axis==='regulate'?'ställer en av edslyktorna på bänken':'vänder brännstämpeln så att sigillet syns'):(axis==='regulate'?'håller järnhylsan mot den spruckna regeln':'lägger en mätstav längs fåran på kartan');
  const offer=`${speaker.name} ${gesture}. ${quote(join(protectorOffers[s.story][axis],bridge))}`,direct=speak(authority,K.direct);
  const invitation=response(authority,roleQuestions(form,ask),full);
  if(form==='threshold')read=paras(guardian,direct,join(lead,visible),join(offer,mot),join(stakes,invitation),close);
  else if(form==='claimant')read=paras(lead,join(stakes,mot),invitation,join(guardian,direct),join(visible,offer),close);
  else read=paras(join(lead,visible),offer,join(guardian,direct),join(stakes,mot,invitation),close);
  refs.push(speaker.slot,'method');object='method';gmBridge=K.backup+' Om tidigare belägg saknas: pröva dem här eller erbjud de tillgängliga oberoende vägarna. Ingen tidigare framgång förutsätts.';
 }else if(s.format==='departure'){
  const {F,K,R}=s.ctx,a=get(w.people,'affected');const proposal=`Vi kan ${F.local}. Priset är att ${F.cost}.`,claim=`${introduce(a)} säger: ${quote(K.voice)}`;const reply=response(authority,roleQuestions(form,ask),full,proposal);
  const proof= s.ctx.r.id==='loan'?'Ett lån får inte skrivas in som en redan gjord överlämning.':'Om det finns ett styrkt fynd från vägen kan det förändra vilka löften som ska gälla.';
  if(form==='threshold')read=paras(lead,F.decision,join(stakes,claim,mot),reply,close);
  else if(form==='claimant')read=paras(lead,join(claim,mot),join(F.decision,stakes),reply,close);
  else read=paras(join(lead,stakes),join(F.decision,claim),reply,join(mot,close));
  refs.push('affected');gmBridge=join(R.bridge,proof,`Om ${a.name} är närvarande kan personen föra talan för ${K.group}; annars får ett ombud göra det. Låt ${expert.name} styrka lokala fynd endast om rollpersonerna skaffat belägg eller väljer att pröva dem här.`);
 }else{
  const signal=get(w.items,'signal'),visible=signal.literary.visible,t=s.ctx.t.id,claim=s.ctx.T.proposal;
  const pending=s.story==='lyrhamn'?'På redden ligger skepp som behöver lotsar; också små fiskelägen måste kunna varna för brand.':'På vattenlistan finns nattens brunnar. Om karavanerna ska vänta måste reservvattnet räcka även åt dem som redan är här.';
  const proposal=response(authority,roleQuestions(form,ask),full,claim);
  if(form==='threshold')read=paras(lead,join(stakes,visible,pending),join(mot,proposal),close);
  else if(form==='claimant')read=paras(lead,join(stakes,mot),join(pending,visible),proposal,close);
  else read=paras(join(lead,visible),join(stakes,proposal),join(pending,mot),close);
  refs.push('signal');object='signal';gmBridge=`${expert.name} kan hjälpa till att pröva de oberoende beläggen om någon väljer det. Ett besked eller en avskärmning är inte ett botemedel.`;
 }
 if(full&&o.tone==='epic')read=paras(p.literary.visit,read);
 if(full&&o.tone==='dark'){const cost={keld:'En släckt kamin står intill dem som väntar på besked om vintervärmen.',salo:'Vid vattenbrynet ligger en dörr med en nyckel kvar i låset. Ingen vet vilken dörr familjen kan låsa i natt.',vindex:'En människa sitter vid ett tomt vattenkärl. I kön intill väntar människor med egna hjordar.',rorkrona:'En kvinna bär en säck med sädeskorn som hon inte vågar offra åt vattnet.',asktronen:'En lyktbärare håller de nakna händerna om den kalla lyktan.',lyrhamn:'En sångare försöker gäspa utan att rösten börjar om.',mahr:'En vattenbärare håller händerna dolda i ärmarna medan kärlen går från hand till hand.'}[s.story];read=paras(cost,read);}
 return {read,refs:[...new Set(refs)],form,event:form==='threshold'?'intervene-before-operation':form==='claimant'?'competing-human-costs':'rehearse-commitment',object,gmBridge};
}
function background(c){
 const {s,w,o,contact,expert,authority}=c,openingPlace=get(w.places,'opening'),middlePlace=get(w.places,'middle'),finalPlace=get(w.places,'finale');
 const contactText=`${introduce(contact)} arbetar vid ${openingPlace.name}. ${contact.goal}`;
 const expertText=`Vid ${middlePlace.name} finns ${expert.naming.introduction}. ${expert.goal}`;
 const endText=`${introduce(authority)} har mandat vid avgörandet i ${finalPlace.name}.`;
 let facts;
 if(s.format==='departure'){
  const {T,K,R,F}=s.ctx;
  facts=[join(s.crisis,s.premise,T.clock,K.fact),join(contactText,`En möjlighet är att ${T.option}. Priset är att ${T.price}.`,K.claimText),join(expertText,`Här finns ${R.asset}.`,R.proof,`En väg att pröva är att ${R.test}. Priset är att ${R.cost}.`),join(endText,F.decision,`En möjlighet är att ${F.local}. Priset är att ${F.cost}.`,R.bridge)];
 }else if(s.format==='protector'){
  const {K,T,F}=s.ctx;
  facts=[join(s.premise,s.crisis,T.clock),join(contactText,s.conflict,K.secret),join(expertText,K.whyAlt),join(endText,`Den direkta utvägen: ${K.direct}`,F.offer,F.price)];
 }else facts=[join(s.premise,s.crisis),join(contactText,s.conflict,s.hiddenFact),join(expertText,`Undersökningen kan skilja mellan tvångets utlösare och själva överföringen.`,s.claim),join(endText,s.finalIssue,s.stakes)];
 if(o.tone==='human')return [facts[1],facts[0],...facts.slice(2)];
 if(o.tone==='dark')return [facts[0],facts[2],facts[1],facts[3]];
 return facts;
}
export function realizeL2(s,w,old,o){
 const c={s,w,o,contact:get(w.people,'contact'),expert:get(w.people,'expert'),authority:get(w.people,'authority'),motif:i=>motifFor(s.story,o.motif,i,s.ctx.f?.id??s.ctx.t.id)};
 const texts=[opening(c),middle(c),final(c)],scenes=old.scenes.map((scene,i)=>{const t=texts[i],gm=clone(scene['gm-support']),n=i===0?c.contact:i===1?c.expert:c.authority;
  gm['gm-situation']=paras(gm['gm-situation'],`${n.name}: ${n.voice} ${n.pressure}`);
  if(i===2&&t.gmBridge)gm['possible-paths']=paras(gm['possible-paths'],t.gmBridge);
  const personSlots=[...new Set([...scene.personSlots,...t.refs.filter(ref=>w.people.some(n=>n.slot===ref))])];
  return {...scene,'read-aloud':t.read,'gm-support':gm,personSlots};
 });
 const v20={background:{'adventure-name':s.title,background:background(c)},adventure:scenes.map(({slot,personSlots,...scene})=>scene)};
 const literary={schema:'aventyrsbordet.optimal.literary/0.3.1',selection:clone(o),motif:{id:o.motif,world:s.story,relation:s.format==='departure'?s.ctx.k.id:s.format==='protector'?s.ctx.f.id:s.ctx.t.id,phase:'available',scope:['opening','middle','finale']},scenes:texts.map((t,i)=>({slot:scenes[i].slot,refs:t.refs,form:t.form,event:t.event,object:t.object,motif:o.motif,phase:'available',audience:'players',view:get(w.places,scenes[i].slot).literary.refs})),privateFacts:s.plan.knowledge.map(k=>k.factId)};
 return {...old,v20,scenes,literary};
}
