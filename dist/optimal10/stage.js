import {disputesByStory,rooms} from './desk.js';
import {voices,endings} from './voices.js';
import {books,origins} from './shelf.js';
import {conflicts} from './conflicts.js';
import {returns,disputes} from './returns.js';
import {bindText} from '../optimal04/compile.js';
export {endings};
// Keep the place in view when the entrance, stakes or register changes.
const stage={
 salo:['En resenär har sytt fast sin husnyckel i rockfodret.','Isen skaver mot utsidan av den sista färjan.','Mellan öarna syns en enda ränna av svart vatten.','Ge de sista öborna plats på en färja innan isen sluter sig.','Vill få iväg den sista båten medan rännan är öppen.','Jag tänker räkna dem som står kvar också.'],
 keld:['En bärare värmer händerna på sitt yngsta barn.','Stenflisor faller genom hisschaktet.','Ända nerifrån djupet hörs folket ropa efter korgen.','Få upp dem som väntar i djupet medan hissen ännu går.','Vill ha en tom korg kvar åt sista skiftet.','Vem kör upp hisskötaren?'],
 vindex:['En herde fuktar mulen på ett föl med sin ärm.','Damm täpper till spåren bakom sista vagnen.','Hjordarna bildar ett enda långt stråk över slätten.','För följet till vatten och håll vägen öppen för de sista ryttarna.','Vill att den sista hjorden också ska nå vatten.','Jag kan visa vägen. Hur mycket har ni kvar att dricka?'],
 lyrhamn:['En pojke har skrivit sitt namn på handryggen för att slippa säga det.','I ett stängt båthus börjar någon ta ton.','Utanför vågbrytaren väntar en hel rad segel.','Hjälp fartygen in utan att fler hör sången.','Vill få in skeppen utan att ringa.','Visa mig med händerna. Jag hörde tillräckligt i går.'],
 mahr:['En kvinna har hängt en duk över sin hand.','Bakom ett förhänge hörs en nagel skrapa mot stenen.','I hettan har hela karavanen stannat.','Visa de resande vägen till vatten utan att fler ser hela tecknet.','Vill att även de som gömmer sig ska få vatten.','Skriv hur många ni är. Jag hämtar vatten åt er här.'],
 asktronen:['En kvinna bär en varm tegelsten innanför kappan.','När någon öppnar en dörr ser ni hur alla drar efter andan.','Rökpelarna över staden slocknar en efter en.','Hjälp folket att välja var den sista glöden behövs mest.','Vill få värme till sjukstugan före natten.','Min mor ligger där inne. Jag känner hennes händer genom vantarna.'],
 rorkrona:['Ett barn bär två skålar vatten och aktar sig för att spilla.','På trappsteget där vattnet sjunkit undan ligger en vit skorpa.','Älven har vänt. Skummet driver upp mot städerna.','Skydda dem som lever av älven när saltvattnet tränger in.','Vill rädda det som går innan tidvattnet vänder.','Smaka på vattnet här och sedan ett steg längre upp.'],
 rotvandrarna:['Ett barn har knutit sitt täcke till ett bylte.','Det knakar djupt nere i marken.','Trädkronorna rör sig åt samma håll trots motvinden.'],
 brojatten:['Någon har virat en halsduk om en av Stenfars fingrar.','Grus sipprar ner mellan plankorna.','Båda dalarna ekar när Stenfar drar efter andan.'],
 tennskulden:['Ett barn bär fram en pall till den som väntat längst.','Ingen vid disken vågar lägga händerna på bordet.','Ända ut på torget står folk i kö för sin lön.'],
 'klockans-arvingar':['I verkstaden delar två lärlingar på ett äpple.','Varje slag från tornet får glaset i fönstret att darra.','I hela staden lyfter arbetarna blicken mot tornet.'],
 'namn-vid-brunnen':['Två barn turas om att bära en tom hink.','En droppe faller på stenen och försvinner genast.','Kön till brunnen slingrar sig runt torget.'],
 'den-tysta-fanan':['En kvinna tar av sig handskarna för att känna på tyget.','Det luktar fukt och gammal kalk.','Längs hela muren tystnar folk när tyget vecklas ut.'],
 'de-andra-gravarna':['En besökare har lagt en liten bukett på trappan.','Lågorna i väggens lyktor böjer sig åt samma håll.','I gravhallen hörs varje fotsteg två gånger.'],
 'frostens-sista-fro':['Någon har bäddat med en vante i botten av korgen.','Det knäpper i isen runt vattenkaret.','Bortom trädgårdsmuren ligger bergen vita ända ner till dalen.'],
 'den-sista-tonen':['En bärare gnider liv i fingrarna.','Ett rep sträcks så hårt att det börjar humma.','Från höjden skymtar havet mellan molnbankarna.'],
 'nasta-vinter':['Två barn med samma glugg i tandraden jämför sina mössor.','Ur glipan under dörren kryper snö in över golvet.','Sju slädspår går samman framför vinterhuset.'],
 'fjarde-fyren':['Ett barn ute på en pråm vinkar med en strumpa.','Under vattenytan skymtar ett kyrktak.','Utanför piren ligger pråmarna sida vid sida från udde till udde.'],
 'himlen-under-marken':['Någon sträcker fram en lykta som ingen längre behöver.','Små bitar av berget lossnar och faller ljudlöst.','Under era fötter välver sig en andra himmel.'],
 'landet-som-svarar':['En fiskare drar in sin rev, långsamt för att inte störa vattnet.','Ett dovt ljud går genom båtens botten.','Bortom viken tycks hela horisonten häva sig.']
};
const oldMiddle={
 salo:{loan:'”Ta en fisk om ni är hungriga. Men fråga först vem som väntar på den i vinter.”',bypass:'”Längs linorna gick jag till skolan”, säger roddaren. ”Hur djupt sticker er färja?”',witness:'”Peka på den vik ni vill ha så läser jag upp vilka som bor där.”'},
 keld:{loan:'”Korgen här ska räcka till den sista smältan. Vad ger ni mig i stället?”',bypass:'”Vill ni pröva med sten innan ni sätter någon i vagnen?”',witness:'”Jag kan visa er var vi satte våra märken när porten byggdes.”'},
 vindex:{loan:'”Den som tänker ta ur de här tunnorna får gärna berätta vad vi ska så i vår.”',bypass:'”Jag ser knuten”, säger en herde. ”Nu vill jag se vad marken bär.”',witness:'”Lägg er hand här. Känner ni vad de högg in under sanden?”'},
 asktronen:{loan:'”Säg vilken by jag ska skriva till om ni tar deras ved.”',trial:'”Ställ er så att ni ser båda stenarna. Jag håller vakt vid gallret.”',witness:'”Vilken av de sju städerna tänker ni höra först?”'},
 rorkrona:{loan:'”Vi kan bryta sigillet. Men då vill jag att ni är här när byarna kommer för sin säd.”',trial:'”Titta på vattnet när jag ger tecken. Säg till så snart ni ser det vända.”',witness:'”När porten byggdes stod folk på båda stränderna. Vilka har ni hört?”'}
};
const oldEnd={
 salo:'En flicka lägger en våt sko på kartan. ”Här bor vi.” En av redarna flyttar försiktigt skon. ”Där ska färjan lägga till.”',
 keld:'En smed breder ut sin rock på golvet framför härden. ”Här sov vi när vi byggde den. Var vill ni att vi sover i vinter?”',
 vindex:'En herde håller ett rep spänt över stigen till brunnen. ”Jag vill veta en sak innan jag flyttar det. Vem får gå här när det blir torrt?”',
 lyrhamn:'En lots håller ett ljus i fönstret. Långt ute på redden tänds ett till. Bredvid er står ringaren med handen om repet. ”Och om det börjar brinna?”',
 mahr:'En flicka knyter en duk på staven. ”Min bror kan se den från brunnen.” Hon pekar ut i soldiset. ”Hur gör vi med dem som är längre bort?”',
 asktronen:'En av väktarna håller upp en slocknad lykta. ”Min dotter vaktar muren i natt. Kommer ni att kunna se hennes eld härifrån?”',
 rorkrona:'En fiskare fyller en skål i strömmen och smakar. Sedan skickar han skålen vidare till dem som bor högre upp. ”Nu vet ni vad vi dricker. Vad vill ni öppna först?”'
};
const initial=t=>t.split(/(?<=[.!?])\s/)[0];
export const origin=id=>origins[id]||id;
export function direction(m){
 const id=m.story,idx='abc'.indexOf(m.selection.cause);
 const authored=conflicts[origin(id)]?.[idx]||conflicts[origin(id)]?.[0];
 const firstStrategy=m.plan?.strategies?.find(s=>s.id?.startsWith('opening-')&&s.id.endsWith('/main'))||m.plan?.strategies?.[0];
 const pair=authored||[firstStrategy?.label||'Hjälp de berörda att hantera situationen.', 'Vad vill de berörda själva avgöra innan ni går vidare?'];
 if(origins[id])return [id==='nasta-vinter'?['Håll värmen i huset utan att räkna samma ved två gånger.','Hitta plats för de båda kvinnorna och barnet.','Stoppa rivningen tills de sjuka fått någonstans att ta vägen.'][idx]:pair[0],id==='nasta-vinter'?['Vem fryser om veden tar slut ett år för tidigt?','Vilken av två gäster med samma namn får sova här?','Hur får barnen sin skola utan att de sjuka förlorar sitt hem?'][idx]:['Var ska pråmarna ligga när isen kommer?','Vem tar emot familjerna om bara en hamn svarar?','Hur betalar ni roddarna om väktarna får behålla sin lön?'][idx]];
 return [stage[id]?.[3]||pair[0],pair[1]];
}
export function readScene(r,i,name){
 const {story:id,selection:o}=r;
 if(!stage[id])return r.render.scenes[i]['read-aloud'];
 const local=books[id]?.[o.cause],slot=['contact','expert','authority'][i],person=name(slot);
 const idx='abc'.indexOf(o.cause),tone=['human','dark','epic'].indexOf(o.tone);
 const full=o.length==='long'||(o.length==='mixed'&&i!==1);
 const form=[o.entrance,o.middle,o.finale][i];
 const light=stage[id]?.[tone]||'';
 const motif=motifs[id]?.[['care','duty','inheritance'].indexOf(o.motif)];
 let text=voices[id]?.[idx]?.[i];
 if(!text){
  const first=r.render.scenes[i]['read-aloud'].split('\n\n')[0].replace('Ett kök glider förbi ute på isen. Ur en vält gryta rinner ännu soppa. ','');
  const code=r.code.split('~')[2].split('.');
  const trail=code.at(-3);
  const middle=oldMiddle[id]?.[trail]||(id==='lyrhamn'?(code.includes('observe')?'”Jag kan höra er där inne. Hur ska jag visa er när det börjar?”':'”Jag stängde dörren mitt i visan. Vill ni veta vilka som blev kvar?”'):(code.includes('observe')?'”Håll ögonen på min hand. Titta bort om jag börjar rita.”':'”Var stod ni när det sista strecket drogs?”'));
  text=i===0?(first.includes('”')?first.slice(0,first.lastIndexOf('”')+1):first.split(/(?<=[.!?])\s/).slice(0,2).join(' ')):i===1?initial(first)+' '+middle:oldEnd[id];
 }
 text=text.replace('@',person).replaceAll('@',person.split(' ')[0]).replace('säger: ”','säger ”');
 const lines=[];
 if(!i&&!text.includes('”')){
  const option=r.code.split('~')[2].split('.');

  const localCall={
    salo:{debt:'De vill ha bodnyckeln för en plats ombord. Var ska vi bo när vi kommer hem?',priority:'Hjälp mig få ner lasten så får skolbarnen plats.',return:'Om den sista båten går nu, vem hämtar fyrvaktarna?'},
    keld:{debt:'Måste jag verkligen skriva på för att få åka upp?',priority:'Fyra tackor väger lika mycket som en bädd. Vill ni väga dem?',return:'Vem skickar ner korgen efter sista skiftet?'},
    vindex:{debt:'Måste jag sälja fölet för att få ge det vatten?',priority:'Hon kan inte rida. Får ni rum med båren?',return:'Vad ska de sista ryttarna dricka?'}
  };
  const appeal=localCall[id]?.[option.at(-4)]||({
    asktronen:option.includes('advance')?'Tar vi lyktan till skeppet, hur får vi då värme till sjukstugan?':'',
    rorkrona:option.includes('advance')?'Öppnar vi luckan förlorar vi saltet. Kan vi rädda något först?':'Kan ni få bort den tyngsta lasten från porten?',
    lyrhamn:option.includes('signal')?'Hur varnar vi fartygen om vi inte får ringa?':'Följ mig undan innan jag börjar sjunga igen.',
    mahr:option.includes('signal')?'Hur når vi nästa post utan en spegel?':'Skym handen innan någon ser hela tecknet.'
  })[id];
  if(appeal)text+=' ”'+appeal+'”';
 }

 if(!i&&id==='asktronen'&&r.code.includes('.strain.')&&!text.includes('”'))text+=' ”Vi kan ge bagarna en kort stund om sjukstugan tar halva värmen”, säger '+person+'. ”Vem ordnar kol åt smederna?”';
 if(i===1&&form==='demonstration'&&rooms[id])lines.push(initial(rooms[id][idx][1]));

 if(!i&&full&&light)lines.push(light);
 if(!i&&motif)lines.push(motif);
 const call=calls[id];
 if(call&&form==='encounter')lines.push(person+' '+call[0]);
 if(call&&form==='choice'&&!text.includes('?'))lines.push(person+' säger '+call[1]);
 if(i===1&&form==='dispute')lines.push(disputesByStory[id]);
 if(i===1&&form==='demonstration'&&!local&&!text.includes(person)&&!text.includes('säger ')&&!text.includes('frågar ')&&!text.includes('ropar '))text=text.replace(/\. ”/, '. '+person+' säger ”');
 if(i===2&&form==='claimant'&&call&&!text.includes('?'))lines.push('”'+direction(r)[1]+'” frågar '+person+'.');
 if(i===2&&form==='pledge'&&call)lines.push(person+' '+call[2]);
 lines.push(text);
 return lines.join('\n\n');
}
export function reviseCast(out,m){
 const d=stage[m.story];
 for(const n of out.npcs){
  const slot=Object.keys(m.bindings).find(k=>m.bindings[k]===n.id);
  if(d?.[4]&&slot==='contact'){n.goal=d[4];n.line=d[5];}
  if(d?.[4]&&slot==='authority')n.goal='Vill ha svar på en fråga. '+direction(m)[1];
  n.goal=n.goal.replace('Vill låt ','Vill låta ').replace('Vill ge de berörda','Vill ge dem som berörs').replace(/Vill låta de berörda nå ett rättvist beslut inom det lokala mandatet\./,'Vill höra dem som får bära kostnaden.');
  if(n.optimalRole?.limits.includes('avgränsat förhandlingsmandat'))n.optimalRole.limits='Kan tala för sin egen grupp. Övriga får svara själva.';
 }
}
// A different point of entry for each place. Keep the speaker's request local.
const calls={
 salo:['tar spjärn mot en pollare.','”Hur många står kvar på kajen?”','lyfter lyktan över vattnet.'],
 keld:['fångar den svängande linan.','”Hör ni dem där nere?”','håller hissgrinden öppen.'],
 vindex:['skakar sand ur sadelväskan.','”Har ni räknat de sista ryttarna?”','pekar ut den sista vagnen i dammet.'],
 lyrhamn:['täcker öronen.','”Kan ni läsa flaggorna?”','drar er bort från klockan.'],
 mahr:['ställer sig i skuggan.','”Har någon av er sett var de ställt vattnet?”','skymmer solen med en bit tyg.'],
 asktronen:['sträcker händerna mot den sista värmen.','”Hur länge tror ni att den räcker?”','tar upp en kolbit och ritar de kalla husen på väggen.'],
 rorkrona:['drar upp ett strå ur vattnet.','”Hur långt har saltet nått?”','visar er var det var torrt i morse.'],
 rotvandrarna:['hoppar undan för en rot.','”Vilka är kvar där uppe?”','ställer sig mitt i hjulspåren.'],
 brojatten:['går ner på knä vid broskarven.','”Vem vågar gå ut och prata med honom?”','vinkar undan nästa vagn.'],
 tennskulden:['håller upp en tom börs.','”Kan ni få dem att vänta med nästa lön?”','ställer sig mellan kön och disken.'],
 'klockans-arvingar':['väntar ut det sista slaget.','”Hör ni när hela verkstaden tystnar?”','fångar er blick genom verkstadsfönstret.'],
 'namn-vid-brunnen':['flyttar sig en plats bakåt i kön.','”Ska vi räkna namnen eller de törstiga?”','ställer ett tomt kärl i vägen för vakten.'],
 'den-tysta-fanan':['sträcker ut armarna under tyget.','”Vem mer har sett märkena?”','ber er hålla i den lösa kanten.'],
 'de-andra-gravarna':['sopar dammet från nedersta steget.','”Är det någon av er som kan läsa de gamla tecknen?”','räcker er en lykta och ber er lysa nedåt.'],
 'frostens-sista-fro':['drar igen grinden mot vinden.','”Hur långt hinner ni gå på en natt?”','lossar remmen på en bärkorg.'],
 'den-sista-tonen':['lägger ett öra mot bronset.','”Vet ni vad den väger?”','ställer sig på tvären framför släden.'],
 'nasta-vinter':['skrapar bort is från dörrens insida.','”Vilket år är det där ni kommer ifrån?”','öppnar de båda dörrarna på vid gavel.'],
 'fjarde-fyren':['skuggar ögonen mot sjön.','”Räknar ni också till fyra?”','visar er den överstrukna raden i vaktboken.'],
 'himlen-under-marken':['släcker sin lykta.','”Hur långt tror ni att de ser?”','håller undan repet från öppningen.'],
 'landet-som-svarar':['fångar en lös tamp.','”Var låg stranden när ni kom?”','pekar på skummet där sanden nyss låg.']
};

// The motif is an observable detail, not a second explanation of the crisis.
const motifs={
 salo:['En resenär håller en torr filt över sin grannes barn.','Färjkarlen räknar flytvästarna en gång till.','En gårdsnyckel går från far till dotter innan de stiger ombord.'],
 keld:['En bärare har bäddat åt ett barn i sin tomma malmkorg.','Vid hissgrinden räknar en vakt dem som ännu är nere.','En gammal gruvarbetare stryker dammet från sin fars hacka.'],
 vindex:['En ryttare delar sin sista klunk med en hund.','Vagnsföraren känner efter att varje tunnlock sitter fast.','En herde har ristat sin gamla brunn på sadelns trä.'],
 lyrhamn:['En förälder visar sitt barn hur man ber om vatten utan ord.','Lotsen håller den röda flaggan inom räckhåll.','En gammal skeppare viker ihop sin fars signalbok.'],
 mahr:['En vävare håller duken över grannens ansikte när solen bryter fram.','Vattenbäraren ställer kärlen i skuggan innan han går.','En son packar ner sin mors spegel i flera lager tyg.'],
 asktronen:['En förälder håller barnets händer mellan sina egna.','En sotare känner på röret vid varje förgrening.','På ett gammalt eldfat syns märken efter sju kröningar.'],
 rorkrona:['En kvinna sparar det sista söta vattnet åt en sjuk granne.','Portvakten stryker nästa flodmärke med krita.','En fiskare viker ihop sin fars karta över de gamla stränderna.'],
 rotvandrarna:['En flicka håller en repända åt sin mormor.','En kusk slår en knut om den sista lösa packningen.','På en lös dörrstolpe finns tre generationers längdmärken.'],
 brojatten:['En resenär räcker Stenfar vatten ur sin lägel.','Färjkarlen räknar årorna på bryggan.','I brofästet är den förste byggarens namn nästan bortnött.'],
 tennskulden:['En arbetare för en kopp till grannens mun.','Lönebudet ställer en tom korg bredvid disken.','En änka håller ett gammalt lönekvitto vikt kring vigselringen.'],
 'klockans-arvingar':['En lärling sparar halva brödet åt sin kamrat.','En gesäll har fört en egen bok över timmarna vid bänken.','I bänkens kant sitter mästarens fars bomärke.'],
 'namn-vid-brunnen':['En kvinna håller sitt kärl stadigt åt en skakande hand.','Brunnsvakten känner på repet där fibrerna har börjat lossna.','I brunnskaret syns spåren efter generationers hinkar.'],
 'den-tysta-fanan':['En äldre kvinna låter ett barn hålla hennes hand.','En vakt håller lyktan så att tyget inte kommer nära lågan.','På stången sitter ett äldre tyghölje under den nya knoppen.'],
 'de-andra-gravarna':['En besökare hjälper en annan nerför trappan.','En vårdare sätter en kil under det lösa trappsteget.','På väggen syns hålen efter en skylt som sedan länge är borta.'],
 'frostens-sista-fro':['En bärare knyter kamratens stövel innan de går.','En odlare känner på locket till färdkärlet.','På korgens kant sitter en torr kvist från det sista trädet.'],
 'den-sista-tonen':['En bärare sträcker fram sin vante åt den som fryser om handen.','Körsvennen känner efter att remmen inte har vridit sig.','På bronsen syns gruvarbetarnas slitna bomärken.'],
 'nasta-vinter':['En flicka håller upp vantar åt ett barn på andra sidan dörren.','Värden för två kolumner i sin gästbok.','En gammal kvinna känner igen lagningen på en rock hon ännu inte har sytt.'],
 'fjarde-fyren':['En roddare räcker en filt ner till en blöt passagerare.','En utkik tar fram ett torrt exemplar av signalboken.','Vid piren står en sten med den försvunna stadens bomärke.'],
 'himlen-under-marken':['En gruvarbetare räcker sin kamrat handen vid kanten.','En arbetsledare ställer en pall framför öppningen.','På en gammal gruvlampa syns ett namn ingen i skiftet känner igen.'],
 'landet-som-svarar':['En fiskare hjälper sin granne dra upp den lösa båten.','Lotsen tar ett nytt lodkast från båten.','En sjöman håller gårdagens sjökort bredvid sin farfars.']
};
