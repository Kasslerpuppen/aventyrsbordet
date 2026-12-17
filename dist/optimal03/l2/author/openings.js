// Authored opening blocks. Every key is a real semantic choice in O02;
// only name/role/route references are interpolated. No legacy text is edited.
import {departureOpen,protectorOpen,transmissionOpen} from '../../content.js';
import {introduce,quote} from '../../people.js';
export const paras=(...v)=>v.flat(Infinity).filter(Boolean).join('\n\n');
export const join=(...v)=>v.flat(Infinity).filter(Boolean).join(' ');
export const named=(n,line)=>`${n.name}: ${quote(line)}`;
// Each local request has three independently written attitudes. These are
// selection buckets of actual NPC portrayal profiles, not generic prefaces.
export function voice(n,lines){const i=n.literary.index;return lines[[0,2,1,1,0,2,0,2,0,1][i]];}
export const say=(n,line)=>`${n.name} säger: ${quote(line)}`;
const depFrames={
 keld:{advance:'En levande öring slår mot stenläggningen. Sjön har brutit in genom gruvgångarna. Åtta tusen dvärgar ska ut ur berget och de som inte klarar trappan måste åka i de sex hisskorgarna. Vattnet står en handsbredd under hisspelets röda märke.',strain:'En järnnit studsar över golvet. Där uppe buktar bågen som bär hisspelet. Myntrådets folk har huggit bort det sista silvret ur pelarna under Keld. Åtta tusen dvärgar ska ut; järnet håller bara för två omgångar med alla sex hissar i gång samtidigt.'},
 salo:{advance:'En äppelgren flyter förbi kajen; stammen sitter kvar under ytan. Efter skalvet sjunker öarna. Vågorna går redan över kajkanten. Om en timme är kajen borta; bara en gemensam färjeavgång återstår.',strain:'Ett kök glider förbi ute på isen. Ur en vält gryta rinner ännu soppa. Nordanvinden driver isen mot den enda rännan. Om en tung färja fastnar före ytterfyren stänger den vägen för alla som följer.'},
 vindex:{advance:'En hare rusar förbi vagnarna med glöd i pälsen. Hela sommarbetet brinner och nio vandrande släkter måste över stenöknen med sina hjordar. Den första vägstenen är redan borta i röken.',strain:'Ett barn lyfter ett stycke gräsmatta; under rötterna faller jorden som mjöl. Efter tre torra somrar sinade den sista brunnen i morse. Nio släkter måste nå nästa vattenhål före middagstid. Vattenvagnarna bär bara nog för en överfart.'}
};
// The offer is a concrete alternative, independent of the particular claim.
const timeOffers={
 keld:{advance:'Öppnar vi rådets valv kan vattnet ledas bort från spelet. Hela silverförrådet hamnar under vatten.',strain:'Tre hissar åt gången. Vi kan ta stöttorna ur myntpressen, men då måste rådets press plockas isär.'},
 salo:{advance:'Lägger vi färjorna längs lastbommen kan fler komma ombord från tullhuset. Spannmålen på vinden får vi lämna.',strain:'Vi kan gå ut med halv last och ta ombord de andra från lastbommen. Vinterförråden får stå kvar på kajen.'},
 vindex:{advance:'Sätt de sista plogskären bakom hjulen. Då får herdarna en fåra att följa när röken tar sikten. Skären får vi aldrig med oss hela.',strain:'Lånar gillet ut tävlingsstona kan de bära vattnet i täta sadelsäckar. Då får vi plats på flaken.'}
};
const claims={
 keld:{
  priority:['En bädd! Det är vad de fyra tackorna väger. Lägg dem på vågen med mig så får de själva se.','Håll kvar båren här. Om de lyfter ut oss igen, vem tar hand om patienten på vägen upp?','Säg åt myntarna att välja fyra tackor. Jag vill se en enda bädd få plats innan de fyller nästa korg.'],
  return:['Dra inte ur fästet! Håll i returlinan medan vi prövar motvikten.','Min plats är inte där uppe än. Hisskötarna står kvar vid spelet. Vem ska lyfta dem när vi har kommit upp?','De andra får åka före. Men be vakten låta den sista linan sitta, så att vi kan skicka korgen tillbaka.'],
  debt:['Vänd på biljetten. Sju år för varje vuxen! Läs också beslutet på hissdörren.','Barnen kan gå uppför trappan. De gamla kan inte. Ska vi sälja sju år av våra liv för att få dem i säkerhet?','Jag vill arbeta för min lön, inte för rätten att leva. Kan ni få skrivaren att erbjuda oss fri uppfart?']},
 salo:{
  priority:['Under pärlorna ligger sand. Hjälp oss väga ballast mot barnens vikt innan vi öppnar tunnorna.','Jag kan inte hålla barnen här ute länge till. Kan ni ordna plats på färjan utan att göra den farlig?','Be lastarna lätta en enda tunna och visa hur mycket som kan ersättas av passagerare lågt i skrovet.'],
  return:['Vi har en lina längs piren. Håll den sträckt medan vi ser om båten kan gå där.','De håller fyren tänd åt hela flottan. Jag vill se deras båt komma tillbaka också.','Be redarnas folk vänta här. Tjänstebåten måste kunna gå till fyrvaktarna innan någon lovar bort den.'],
  debt:['Se på kvittot, inte på nyckeln. Det gäller till och med boden vi ska få på fastlandet. Läs det mot sjöbrevet.','Den här nyckeln öppnar det min familj byggde. Ska jag lämna ifrån mig allt för att få gå ombord?','Vi kan ro och arbeta i hamnen när vi kommer fram. Men säg åt tullaren att räddningen inte är till salu.']},
 vindex:{
  priority:['Väg fodret. Det går att bära en del på de friska hästarna; visa hur mycket som måste av flaket.','Den som ligger på båren kan inte sitta till häst. Vem ska bära henne om säckarna ligger kvar?','Be gillets ryttare ta varsin fodersäck. Hjälp oss pröva lastningen så att de skadade får plats.'],
  return:['Under kalkstensvalven finns reservvatten. Hjälp oss hämta det innan efterryttarna kommer.','De håller fållorna öppna tills vi är ute. Ska deras hästar törsta för att spejarna redan har gett sig av?','Låt någon räkna kärlen med mig och ordna hämtning åt dem som rider sist.'],
  debt:['Det där är gillets ägarmärke, inte ett brunnsmärke. Låt herdarna räkna sina djur inför vittnen.','Mitt föl behöver vatten. Jag tänker inte ge bort det för att det ska få dricka.','Vi kan hjälpa till vid brunnen. Men kan ni få gillet att låta våra märken sitta kvar på djuren?']}
};
const openingEcho={
 keld:{care:'En sjukbärare håller en filt färdig över armen.',duty:'Från spelet hörs hisskötarnas rop; ingen har ännu fått avlösning.',inheritance:'En smed har bundit fast sin mästares hammare vid bältet. Resten av verktygen ligger i byltet.'},
 salo:{care:'En kvinna lyfter ett barns skor undan vattnet.',duty:'En båtkarl vägrar släppa tampen förrän nästa hand tagit emot den.',inheritance:'En äldre fiskare har hängt bodnyckeln om halsen, utanför den blöta rocken.'},
 vindex:{care:'En flicka ger det minsta barnet i kön en klunk ur sin lägel.',duty:'En ryttare väntar vid den sista öppna fållan i stället för att ta genvägen förbi vagnarna.',inheritance:'På en sadel sitter ett gammalt släktmärke, blankslitet där flera generationer hållit sig fast.'}
};
// These are specific to the route actually present in the generated geography.
const guideReplies={
 'klättra längs inspektionsstegen':['Inspektionsstegen når spelet. Låt mig gå först; den bär inte en bår.','De som väntar på hissarna ska inte behöva klättra. Men vi kan nå spelet längs inspektionsstegen.','Jag går upp längs stegen. Kan en av er stanna nedanför och ropa om vattnet stiger?'],
 'växla in en tom malmvagn':['Ta den tomma malmvagnen till växeln. Vi får se var den går fri innan vi lägger någon last på den.','Jag vill inte ha en sjuk människa till provlast. Låt oss ta den tomma vagnen genom växeln först.','Håll utkik vid växeln medan jag hämtar en tom malmvagn. Vi behöver se var den kan gå.'],
 'ro en eka längs kajens utsida':['Ekan kan gå på kajens utsida. Jag ror dit med er om någon håller i linan.','Barnen ska inte ut i en båt som vi inte har prövat. Låt mig ro runt kajen med en av er.','Ta en lina vid fören. Jag ror ekan runt kajen så vi ser var vi kan lägga till.'],
 'säkra landgången vid lastbommen':['Fäst landgången vid lastbommen och pröva den utan last. Jag vet var den brukar glida.','Jag har sett folk halka där. Säkra landgången vid lastbommen innan någon bär ut ett barn.','Ge mig en lina till lastbommen. En av er får se efter landgångens bortre fäste.'],
 'följ stenryggen till fots':['Stenryggen går ända fram. Vi kan gå där till fots och se var hjulen behöver hjälp.','Låt herdarna stå kvar med djuren en stund. Jag går längs stenryggen med er och ser vad som finns där.','Följ mina steg längs stenryggen. En av er får sedan visa de andra vägen.'],
 'led en kärra genom fåran':['Här går en gammal fåra. Ta en kärra och pröva hur hjulen går innan vi leder in hela följet.','Vi kan inte trampa ner det sista gräset. Låt oss se om en kärra kan gå i fåran.','Låt mig leda en kärra i fåran. Håll efter den bakre hjulaxeln där marken ger vika.'],
 'ta sig ned till inspektionshyllan':['Jag kan visa er inspektionshyllan. Vi behöver en lina innan någon går ned dit.','De som står nedanför vallen har inte mycket tid. Följ mig till inspektionshyllan.','En går ned till hyllan, en håller linan. Jag visar var vi kan sätta foten.'],
 'för redskap längs arbetsvägen':['Arbetsvägen når luckan. Låt oss bära dit redskapen innan vi flyttar spärren.','Det finns folk vid luckan som väntar på redskapen. Vi kan bära dem längs arbetsvägen.','Ta den ena änden av stången. Jag visar arbetsvägen dit den behövs.'],
 'säkra räcket och ta trappan':['Säkra räcket innan vi går i trappan. Jag vill se vad vi kan bära den vägen.','De sjuka ska inte behöva ta trappan. Vi kan säkra räcket och nå dem som sköter värmen.','Håll räcket medan jag kontrollerar fästet. Sedan kan vi gå uppför trappan.'],
 'dra fram en släde längs bränsleleden':['En släde får plats på bränsleleden. Låt oss se hur långt vi kommer med den.','Jag vill få fram bränslet till dem som väntar. Hjälp mig pröva släden längs leden.','Ta draglinan till släden. Jag går före längs bränsleleden.'],
 'för frivilliga i avskild lotsbåt':['Lotsbåten kan gå avskild från de andra. Jag ror dem som själva vill följa med om ljudet hålls borta från folk.','Den som vill bort från visan kan få låna vår lotsbåt. Fråga först vem som faktiskt vill med.','Vi kan pröva lotsbåtens ljudavskärmning tom. Sedan får var och en själv välja om de vill åka.'],
 'flytta kärror och skärma sidogången':['Flytta kärrorna. Vi kan skärma sidogången, men ingen ska hindras från att gå tillbaka.','Jag kan visa en sidogång åt dem som vill vila. Hjälp mig flytta kärrorna och skärma den från ljudet.','Ta tag i kärrorna från den tysta sidan. Vi prövar ljudavskärmningen och lämnar gången fri.'],
 'följ dukarnas skugga till fots':['Följ den matta dukens skugga till fots. Vi måste se att det inte blänker längs vägen.','Vi kan gå med dem till vattnet genom skuggan. Ingen får behöva se vad någon ritar.','Jag går längs dukarna och ser efter blänk. Följ mig när vägen är skärmad.'],
 'bygg ett avskärmat stråk åt vagnarna':['Spänn matt duk längs vagnarnas väg. Kontrollera att inte någon del av målningen kan ses.','De måste få nå vattnet utan att möta ett blänk. Hjälp mig få dukarna runt vagnstråket.','Håll upp en matt duk vid varje vagn. Låt oss pröva hela stråket utan att någon ny ser figuren.']
};
function contactLine(c){const {contact,w,o}=c;if(o.person==='guide'){const p=w.places.find(p=>p.slot==='opening'),edge=p.geography.edges.find(e=>e.id==='opening.approach'),lines=guideReplies[edge.label];if(!lines)throw Error('Saknar författad vägvisarreplik: '+edge.label);return join(say(contact,voice(contact,lines)),p.literary.publicRoute);}return say(contact,contact.line);}
// Authored local tasks for the two other families. The first is a physical
// appeal; the second involves someone who bears the other side of the price;
// the third gives players a material choice before an operation.
const protectorRequests={
 rorkrona:{advance:[['Ta stången, men dra inte än. Vi har en flodvåg på oss. Kan vi få vattnet förbi källan?','Saltfolket har lön för hela vintern i de gårdarna. Hjälp oss bära undan säckarna om vi måste öppna luckan.','Pröva den smala rännan först. Någon måste hålla ögonen på källgallret medan vi arbetar.']],strain:[['Låt oss få ut två båtar innan porten lyfts. Hjälp mig med linan vid pollaren.','Jag vill ha säden innanför vallen lika mycket som skepparna. Men inte saltvatten i magasinen. Kan vi lossa till sidokajen?','En båt i taget. Eller stänger vi porten och bär säden landvägen? Visa vad vi hinner innan floden.']]},
 asktronen:{advance:[['Ge mig en hand med vinschen. Om repet håller kanske vi får säden i land utan att flytta lyktan.','Tänk på patienterna innan ni tar lyktan ut på isen. Finns det någon som kan hålla sjukstugan varm?','Vi kan dra in skeppet, föra ut lyktan eller lossa lasten i småbåtar. Men vi måste välja innan råken stängs.']],strain:[['Håll i spjället! Tre öppna rör tar all glöd vi har kvar. Hjälp oss pröva ett i taget.','Bagarna och smederna står här. De sjuka ligger i sina sängar. Låt inte deras rör bli det första som stängs bara för att de inte kan komma hit.','Om bagarna får en kort het omgång kan vi hålla sjukstugans rör halvöppet. Men vem ordnar kol åt smederna?']]}
};
const transferTasks={
 lyrhamn:{
  access:['En lastare släpper skalmen och visar den ljudavskilda dörren bakom kärrorna.','Folk från färjan står i vägen för dem som försöker komma undan. En man har tagit sin väska; han vill gå till vilorummet, inte bli kvar där för gott.','Flytta kärrorna och ge dem som själva vill vila en fri väg, utan att låta omkvädet nå fler.'],
  signal:['En flagga vecklas ut. På den bortre udden väntar utkiken ännu på ett begripligt tecken.','Vid kajen håller två lastare på att göra vägen till vilorummet fri; ute på redden måste skeppen fortfarande få sitt besked.','Få utkiken och skeppen att förstå tecknet och sända svar. Vi får inte ringa dem rätt.']},
 mahr:{
  access:['En saltsäck står på tvären framför skuggrummets port. En kvinna håller filten framför sina händer.','Borta vid tornet väntar vakten på sandpostens svar. Vid lastgången vill de drabbade få dricka och vila utan att passera ännu en spegel.','Öppna en skärmad väg med vatten och fri utgång åt dem som själva vill gå.'],
  signal:['Karavanvakten vecklar ut den vita duken för Nadirbrunnen och den röda för den stängda Kharakällan. Inget svar kommer från den bortre posten.','Lastarna försöker göra gång till färgarnas skuggrum medan nio karavaner väntar på nattens vattenbesked.','Låt sandposten och karavanerna svara med rätt brunn, inte bara med en duk. Ingen spegel får användas för att rätta dem.']}
};
const transferVoices={lyrhamn:{access:['Öppna gången, inte rummet med våld. De som går in måste också kunna gå ut.','Låt dem själva komma till dörren. Jag vill inte att någon ska behöva sjunga för att få vila.','Hjälp lastarna få kärrorna ur vägen och lämna en fri utgång.'],signal:['Udden har inte svarat. Få dem att visa vilket besked de verkligen uppfattat.','Det är människor ombord som ska hem. Låt ingen båt gå in förrän den förstår flaggan.','Ta en flagga var. Få svar från udden och skeppen innan någon börjar ro.']},mahr:{access:['Se till att det inte blänker längs vägen. Den som vill gå ut måste kunna göra det.','De behöver vatten, inte fångvaktare. Kan ni ge dem en skuggad väg dit?','Ta bort lasten och håll duken matt. Låt var och en välja om de vill gå in.'],signal:['Fråga posten vilken brunn som är öppen. Jag vill inte ha ett svar som bara betyder att de sett duken.','Om de går mot Kharakällan får barnen inget vatten i natt. Se till att beskedet blir förstått.','Få ut dukarna till vakterna och vänta på svar från både posten och karavanerna.']}};
export function opening(c){
 const {s,w,o,contact,expert,affected,guide}=c,form=o.entrance,full=c.full(0),mot=c.motif(0),id=s.story,k=s.ctx.k.id,t=s.ctx.t.id;let text,refs=['opening','contact'],blocks=[];
 if(s.format==='departure'){
  const b=departureOpen[id][k],frame=depFrames[id][t],claim=say(affected,voice(affected,claims[id][k])),offer=say(guide,timeOffers[id][t]);refs.push('affected','local-guide');blocks=[`${id}.hazard.${t}`,`${id}.claim.${k}.${form}`,`${id}.time-offer.${t}`];
  const encounter=`${introduce(affected)} ${b.encounter}.`,choice=`${introduce(affected)} ${b.choice}.`,echo=openingEcho[id][o.motif];
  if(form==='event')text=paras(frame,join(b.event,echo,claim),join(t==='advance'&&id==='salo'?'':s.ctx.T.clock,contactLine(c),offer));
  else if(form==='encounter')text=paras(join(encounter,claim,echo),frame,join(t==='advance'&&id==='salo'?'':s.ctx.T.clock,contactLine(c),offer));
  else text=paras(join(choice,claim),frame,join(echo,t==='advance'&&id==='salo'?'':s.ctx.T.clock,contactLine(c),offer));
 }else if(s.format==='protector'){
  const b=protectorOpen[id][t],request=voice(contact,protectorRequests[id][t][0]),line=say(contact,request),clock=s.ctx.T.clock;blocks=[`${id}.threat.${t}.${form}`,`${id}.request.${t}`,`${id}.omen.${k}`];
  // The guide cannot claim the authority to sacrifice other people's goods.
  const local=o.person==='guide'?contactLine(c):'';
  if(form==='event')text=paras(join(b.event,b.fact),join(mot,line),join(clock,full?s.ctx.K.omen:'',local));
  else if(form==='encounter')text=paras(join(b.encounter,mot),join(b.fact,clock),join(line,local,full?s.ctx.K.omen:''));
  else text=paras(join(b.choice,line),join(b.fact,clock),join(mot,local,full?s.ctx.K.omen:''));
 }else{
  const b=transmissionOpen[id],task=transferTasks[id][t],line=say(expert,voice(expert,transferVoices[id][t])),other=task[1];refs.push('expert');blocks=[`${id}.phenomenon.${form}`,`${id}.task.${t}`,`${id}.parallel-task`];
  const observation=id==='lyrhamn'?'En man som gick innan sista raden i går står alldeles tyst.':'En pojke som gick innan det sista strecket i går håller händerna stilla.';
  if(form==='event')text=paras(join(b.event,observation),join(task[0],other,full?b.scale:''),join(mot,line,contactLine(c)));
  else if(form==='encounter')text=paras(join(b.encounter,mot),join(observation,other,b.fact),join(line,contactLine(c),full?b.scale:''));
  else text=paras(join(task[0],line),join(b.choice,observation),join(other,mot,contactLine(c),full?b.scale:''));
 }
 // Public route and visit are generated place facts, never hidden geometry.
 const p=w.places.find(p=>p.slot==='opening');const [first,...rest]=text.split('\n\n');
 const route=o.person!=='guide'?p.literary.publicRoute:'';
 const dark=s.format==='departure'?s.ctx.T.limit:s.format==='protector'?s.ctx.T.clock:s.stakes;
 text=paras(join(first,route,o.tone==='epic'?p.literary.visit:'',o.tone==='dark'&&dark!==s.ctx.T?.clock&&!(id==='salo'&&t==='advance')?dark:''),...rest);
 return {read:text,refs,form,event:{event:'urgent-intervention',encounter:'personal-appeal',choice:'choice-before-action'}[form],object:null,blocks};
}
