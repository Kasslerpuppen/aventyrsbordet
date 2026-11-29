import {sceneGuidance} from './scene-guidance.js';
// Narrative choices hold related facts together. Only independent choices are combined.
const rows=(keys,values)=>values.map(value=>Object.fromEntries(['id','label',...keys].map((key,index)=>[key,value[index]])));
const people=rows(['object','subject','need','reward'],[
  ['travelers','En grupp resenärer','en grupp resenärer','resenärerna','Resenärerna behöver hålla ihop; en av dem kan inte gå utan stöd.','Resenärernas förtroende och tillgång till deras säkra rastplatser.'],
  ['orc-diplomat','En orchisk diplomat','en orchisk diplomat','diplomaten','Diplomaten bär ett fredsförslag som måste komma fram obrutet.','En introduktion till den orchiska delegationen och en framtida gentjänst.'],
  ['school','En lärare med sin skolklass','en lärare med sin skolklass','klassen','Läraren vägrar lämna någon efter sig och vill räkna in alla vid varje stopp.','Bygdens tacksamhet och en trygg bas för kommande utfärder.'],
  ['witnesses','Fångar med avgörande vittnesmål','fångar som kan vittna mot en makthavare','vittnena','Vittnena måste få skydd utan att hamna hos sin tidigare fångvaktare.','Vittnesmål som kan fälla en mäktig person i kampanjen.'],
  ['caravan','En karavan med vinterförråd','en karavan med vinterförråd','karavanen','Karavanen kan lämna vagnarna men behöver hjälp att välja vilken last som räddar flest liv.','Tillgång till förnödenheter och en skuld från ett helt handelslag.'],
  ['forest-spirit','En nyväckt skogsande','en nyväckt skogsande','skogsanden','Anden är bunden till en rotklump som måste bäras varsamt.','En välvillig kontakt bland traktens naturväsen.'],
  ['injured-giant','En skadad jätte','en skadad jätte','jätten','Jätten kan gå med stöd men kommer inte igenom vanliga dörrar eller smala gångar.','Ett löfte om hjälp med något som kräver omänsklig styrka.'],
  ['pilgrims','Pilgrimer med en helig relik','pilgrimer med en helig relik','pilgrimerna','Pilgrimerna vill rädda både varandra och sin relik; gruppen kan behöva hjälpa dem prioritera.','Tillträde till ett annars slutet härbärge och dess kontaktnät.']
]);
const dangers=rows(['event','stakes','signs'],[
  ['flood','Översvämning','en översvämning','Vattnet stiger. Efter tre tydliga förvarningar är den sista säkra vägen avskuren.','Slam i rent vatten, drivved mellan husen och vatten som når den gamla högvattenmarkeringen.'],
  ['volcano','Vulkanutbrott','ett vulkanutbrott','Marken skakar och askan tätnar. När berget öppnar sig går den sista säkra färdvägen förlorad.','Små skalv, svavellukt och stenar som blivit varma utan solljus.'],
  ['snowstorm','Snöstorm','en snöstorm stänger lederna','Sikten försämras och stigmarkeringarna begravs. Till slut går det inte att skilja leden från stupen.','Snödrev över leden, en blek solring och vimplar som står rakt ut i vinden.'],
  ['warband','En annalkande fiendestyrka','en fiendestyrka når området','Spejarna följs av en förtrupp. När huvudstyrkan anländer spärras de sista utvägarna.','Nysläckta spaningseldar, övergivna vägposter och stövelspår i raka led.'],
  ['wildfire','Magisk brand','en okontrollerad magisk brand sprider sig','Branden hoppar mellan märkta föremål. När den når vägvisarna blir färdvägen en del av elden.','Blå glöd i ristningar, kall rök och trä som brinner utan att förkolna.'],
  ['freeze','En köldförbannelse','en förbannelse fryser trakten till is','Rimfrosten når först marken, sedan dörrarna och till sist allt som rör sig.','Andedräkt som fryser till kristaller, stela löv och fotspår som fylls med is.'],
  ['surge','Stormflod','en stormflod sveper in','Vind och vatten pressas mot färdvägen. När den stora vågen kommer finns ingen tid för en andra passage.','Fåglar som flyr inåt land, sjunkande vattenstånd och ett ihållande dån.'],
  ['quarantine','Stängda karantänportar','portarna stängs för en lång karantän','De sista tillstånden dras in ett efter ett. När stängningssignalen ljuder släpps ingen längre förbi.','Vakter som byter skyltar, återkallade passersedlar och klockor vid varje vägpost.']
]);
const routes=rows(['knowledge','trial','clue','final','place'],[
  ['machinery','Gammalt maskineri','vet var det gamla maskineriet som öppnar vägen finns','Passagen drivs av ett gammalt maskineri. Reglagen sitter på varsin sida om avspärrningen.','Instruktionerna visar vilka två reglage som måste hållas samtidigt.','Någon behöver hålla reglaget medan de andra tar sig igenom passagen.','det gamla maskineriet'],
  ['mountain-pass','Ett bergspass','vet vägen genom bergspasset','Leden delar sig under en rasbrant. Den ena stigen når passet, den andra slutar vid ett stup.','En gammal ledmarkering visar vilken stig som fortsätter ovanför raset.','Gruppen behöver säkra den smala leden och få alla över passets utsatta del.','bergspasset'],
  ['ferry','En undangömd färja','känner till en färja som ännu kan ta sig över','Färjan ligger förtöjd på motsatta sidan. Draglinan är slak men fortfarande hel.','Märken på bryggan visar hur draglinan kan spännas utan att någon behöver simma.','Någon behöver sköta draglinan medan de andra tar sig över med färjan.','färjeläget'],
  ['tunnel','En gammal servicetunnel','känner en servicetunnel under avspärrningen','En smal tunnel går förbi avspärrningen. En sidolucka har fastnat i ett gammalt rälsfäste.','En serviceskiss visar var luckan kan lyftas ur sitt fäste.','Gruppen behöver öppna sidoluckan och leda alla genom tunneln.','servicetunneln'],
  ['ropeway','En lastbana','vet hur den gamla lastbanan kan sättas i rörelse','En lastkorg hänger stilla mellan två stolpar. Motvikten har låsts fast avsiktligt.','Slitmärken visar vilken sprint som frigör motvikten utan att lastkorgen faller.','Gruppen behöver säkra lasten och bestämma vem som sköter bromsen under överfarten.','lastbanan'],
  ['root-path','En stig bland levande rötter','kan be de levande rötterna att öppna en stig','Täta rötter spärrar vägen men drar sig undan när någon nynnar en enkel melodi.','Melodin är ristad som ett mönster av långa och korta märken i barken.','Någon behöver hålla melodin vid liv medan de andra går mellan rötterna.','rotstigen'],
  ['hidden-stairs','En dold trappa','vet var en dold trappa leder förbi spärren','En trappa går bakom stödmuren. De tre nedersta stegen har lyfts bort.','Fästena i muren visar att en stadig ramp kan ersätta de saknade stegen.','Gruppen behöver ordna en ramp och hålla den på plats under passagen.','den dolda trappan'],
  ['gate-papers','Ett glömt genomresetillstånd','vet var ett fortfarande giltigt genomresetillstånd förvaras','Vägposten godtar bara ett särskilt tillstånd. Originalet ligger i ett stängt tjänsterum.','Registret visar vilket sigill som fortfarande ger rätt till genomresa.','Gruppen behöver visa rätt tillstånd och övertyga den som håller spärren.','vägposten']
]);
routes.find(r=>r.id==='ferry').blocksThreats=['flood','surge','freeze'];
routes.find(r=>r.id==='tunnel').blocksThreats=['flood','volcano'];
for(const r of routes.filter(r=>['ferry','tunnel','ropeway'].includes(r.id)))r.blocksTargets=['injured-giant'];
const gateMotives=rows(['action'],[
  ['guard','Håller plundrare borta','har spärrat passagen för att hålla plundrare borta och vill att [guide] styrker syftet med genomresan'],
  ['family','Vill rädda sin familj','vill bara öppna vägen om någon först hjälper en instängd familj'],
  ['oath','Bunden av ett löfte','har lovat att hålla vägen stängd tills en passersedel med traktens treuddiga sigill visas'],
  ['supplies','Rädda begränsade förråd','tror att för många nyanlända gör att förråden inte räcker och vill se en fördelningsplan'],
  ['afraid','Rädd för en infiltratör','misstänker att någon utnyttjar nödläget för att ta sig förbi spärren'],
  ['debt','Kräver en gammal skuld','har en gammal skuld att kräva in av uppdragsgivaren och använder passagen som påtryckning']
]);
const artifacts=rows(['object','subject','detail','need','reward'],[
  ['lantern','En skyddslykta','en skyddslykta','lyktan','Ett varmt, blått ljus rör sig inuti glaset.','Ljuset behöver skyddas från häftiga stötar tills föremålet når fram.','En väktares tacksamhet och en mindre del av det återställda skyddet.'],
  ['mask','En ceremonimask','en ceremonimask','masken','Inuti finns namn som bara framträder i sidoljus.','Ingen bör ta på sig föremålet innan villkoren för löftet är kända.','Tillträde till en sluten ceremoni och ett löfte om en framtida tjänst.'],
  ['seed','Ett förstenat frö','ett förstenat frö','fröet','Det knäpper svagt som ett långsamt hjärtslag.','Föremålet måste hållas fuktigt tills det når sin bestämda plats.','En ovanlig naturallierad och en plats där gruppen alltid får vila.'],
  ['banner','Ett uråldrigt baner','ett uråldrigt baner','baneret','Tyget rör sig som i vind trots att luften är stilla.','Föremålet får inte vikas över det broderade mittsigillet.','En fraktions förtroende och rätten att åberopa dess gamla löfte.'],
  ['bell','En namnklocka','en namnklocka','klockan','Varje klang följs av ett knappt hörbart namn.','Föremålet bör bäras tyst tills rätt person kan tolka klangen.','Namnet på en bortglömd allierad och hjälp att finna den personen.'],
  ['key','En nyckel av salt','en nyckel av salt','nyckeln','Kristallerna växer långsamt runt handen som håller den.','Föremålet måste hållas torrt och kräver en varsam förvaring.','Tillgång till en säker förvaringsplats och dess innehavares hjälp.'],
  ['astrolabe','Ett trasigt stjärninstrument','ett trasigt stjärninstrument','instrumentet','En visare pekar alltid mot en punkt under marken.','Föremålets lösa ring måste hållas i rätt läge under färden.','En stjärnkarta som pekar mot nästa plats i kampanjen.'],
  ['mirror','En täckt spegel','en täckt spegel','spegeln','Under tyget syns ljus från ett annat rum.','Föremålet måste hållas täckt tills dess rätta placering kan säkras.','Möjlighet att en gång skicka ett budskap till en avlägsen plats.']
]);
const signs=rows(['object','pattern','stakes','risk'],[
  ['bell','En klocka','en klocka','ringer strax innan någon försvinner','Vid nästa gryning kommer ännu en klang. Då avslöjas gömstället.','Klangen som skulle varna lockar nu en farlig förföljare närmare.'],
  ['blue-fires','Blå bloss','blå bloss','tänds på platser där någon sedan försvinner','När det sista blosset tänds kan gömstället ses från hela trakten.','Blossen lämnar ett spår som även andra kan följa.'],
  ['song','En vandrande visa','en vandrande visa','hörs i sömnen före varje försvinnande','Nästa natt får ännu en sovande höra den sista versen.','Visan förmedlar vägen till gömstället till alla som lär sig hela melodin.'],
  ['footprints','Spegelvända fotspår','spegelvända fotspår','dyker upp före varje försvinnande','När spåren når traktens mitt blir nästa försvinnande synligt för alla.','Spåren kan följas i båda riktningarna och röjer till sist skyddsplatsen.'],
  ['wax-marks','Märken av svart vax','märken av svart vax','sätts på dörrar före varje försvinnande','När det sista märket smälter öppnas en väg som inte går att stänga igen.','Vaxet skulle skydda men låter nu en främmande vilja följa varje märkt person.'],
  ['weather','Regn inne i hus','regn inne i hus','börjar falla där någon snart ska försvinna','När dropparna når marken utanför huset blir hela vägen till gömstället synlig.','Regnet avslöjar den hemliga förbindelsen mellan de drabbade platserna.']
]);
const evidence=rows(['knowledge','trial','clue','final','place'],[
  ['map','En ofullständig karta','har två kartdelar som tillsammans kan visa vart spåret efter [fl.target.subject] leder','[ctx.mapSource] Kartan är riven mitt genom den sista vägvisningen; [witness] har den andra halvan.','Tre gemensamma vägkorsningar visar hur kartdelarna ska läggas. Tillsammans visar de vägen till [placeEnd]. [ctx.evidenceLead]','Gruppen kan följa den återställda kartan till [placeEnd]. Där kan gruppen [ctx.followup].','kartans sista markering'],
  ['witness','Ett ögonvittne','såg [ctx.witnessEvent] och vet var gruppen kan söka vidare','[witness] vill berätta om [ctx.witnessEvent], men vågar inte säga namnet inför andra. Gruppen kan ordna ett ostört samtal.','I avskildhet berättar [witness]: ”[ctx.witnessAnswer]” [ctx.evidenceLead]','Gruppen kan följa upp vittnesmålet vid [placeEnd]. Där kan gruppen [ctx.followup].','vittnets mötesplats'],
  ['seal','Ett äkta sigill','kan spåra [fl.target.subject] genom sigillet på [ctx.sealCarrier]','[ctx.sealSetup] Ett äkta sigillavtryck och en senare kopia ser nästan likadana ut. [witness] har ett äldre kontrollavtryck att jämföra med.','Kontrollavtrycket har ett litet hack i vänstra udden. Det matchar kvittot för [ctx.registerEntry], undertecknat av [opponent] med adressen [placeEnd]. [ctx.evidenceLead]','Gruppen kan visa det matchande kvittot vid [placeEnd]. Där kan gruppen [ctx.followup].','sigillets ursprung'],
  ['ledger','Ett borttaget registerblad','vet hur den borttagna registerposten om [ctx.registerEntry] kan hittas','I registret över [ctx.registerKind] fattas bladet med [ctx.registerEntry]. En hänvisning på föregående blad pekar mot en annan volym.','Hänvisningen 14B leder till reservvolymen. Posten om [ctx.registerEntry] är signerad av [opponent] och anger [placeEnd] som destination. [ctx.evidenceLead]','Gruppen kan följa registerposten till [placeEnd]. Där kan gruppen [ctx.followup].','det ofullständiga registret'],
  ['craft','Ett särskilt hantverksspår','känner igen hantverksmärket på [ctx.craftObject] och kan spåra lagningen','[ctx.craftSetup] Lagningen har ett treflikigt verktygsspår som [witness] känner igen från en lokal verkstad.','Verkstadens arbetsbok anger att [ctx.craftRecord]. Arbetsordern anger [placeEnd] som leveransadress. [ctx.evidenceLead]','Gruppen kan ta med arbetsordern till [placeEnd]. Där kan gruppen [ctx.followup].','verkstaden bakom spåret'],
  ['echo','Ett bundet minneseko','kan väcka [ctx.echoSource] som visar [ctx.echoPurpose]','Minnesekot är bundet till [ctx.echoAnchor] och bevarar [ctx.echoEvent]. Det kan visa svaret på en fråga innan det bleknar.','Fråga: ”[ctx.echoQuestion]” Ekot visar: [ctx.echoAnswer] [ctx.evidenceLead]','Gruppen kan följa minnesbildens spår till [placeEnd]. Där kan gruppen [ctx.followup].','platsen i minnesekot']
]);
const hideMotives=rows(['action'],[
  ['protect','Skyddar de försvunna','gömmer de försvunna undan en verklig förföljare'],
  ['promise','Fullföljer en överenskommelse','hjälper de försvunna att lämna ett gammalt liv men har lovat att inte avslöja varför'],
  ['cure','Försöker bryta en förbannelse','håller de försvunna avskilda medan en förbannelse undersöks'],
  ['blackmail','Utpressas av någon annan','har ordnat gömstället under hot och vill hitta en säker utväg'],
  ['shelter','Gömmer vittnen','skyddar dem som vet för mycket om en inflytelserik person'],
  ['mistake','Försöker reparera ett misstag','har orsakat faran av misstag och försöker skydda de drabbade utan att erkänna det']
]);
const contactMotives=rows(['action'],[
  ['protect','Vill varna utan att röja sig','vill överlämna en varning men fruktar att en öppen kontakt skulle röja gömstället'],
  ['promise','Bunden av ett förtroende','har lovat att bara förklara ärendet för någon som kan tala utan åhörare'],
  ['cure','Söker hjälp med en förbannelse','söker hjälp med en förbannelse och vill först veta om budskapets mottagare kan hjälpa'],
  ['blackmail','Försöker undgå utpressning','utpressas av någon som bevakar vanliga budvägar och behöver en säker kontakt'],
  ['shelter','Förmedlar ett skyddat vittnesmål','vill överlämna ett vittnesmål utan att röja vem som lämnade det'],
  ['mistake','Vill rätta ett dolt misstag','behöver hjälp att rätta ett eget misstag innan följderna blir offentliga']
]);
const protectionEffects={
  lantern:'Ljuset kan tända skyddsplatsens gamla sigill och skapa en avskärmad tillflykt.',
  mask:'Masken låter bäraren tala skyddslöftet som öppnar den förseglade tillflykten.',
  seed:'Fröet ska sättas i skyddsplatsens stenbädd; där växer en tät rotvägg runt tillflykten.',
  banner:'Baneret ska resas över skyddsplatsen så att dess gamla värn kan väckas.',
  bell:'Klockans rätta namnföljd kan öppna skyddsplatsens förseglade portar.',
  key:'Nyckeln öppnar den gamla tillflyktens sista lås och löses sedan upp.',
  astrolabe:'Instrumentet visar hur skyddsplatsens värn ska riktas för att sluta tätt.',
  mirror:'Spegeln kan ställas i skyddsplatsens ram och öppna en väg till ett avskärmat rum.'
};
const messages=rows(['object','subject','detail'],[
  ['letter','Ett brev','ett brev','brevet','Handstilen tillhör en person som varit försvunnen i flera år.'],
  ['whisper','En viskande snäcka','en viskande snäcka','snäckan','Rösten som hörs ur snäckan säger ett namn som ingen längre använder.'],
  ['rubbing','En avbildad gravinskrift','en avbildad gravinskrift','avbildningen','Inskriften nämner en händelse som ännu inte har inträffat.'],
  ['woven','Ett vävt budskap','ett vävt budskap','väven','Ett mönster i tyget anger en exakt mötesplats.'],
  ['clockwork','En uppdragen budfågel','en uppdragen budfågel','budfågeln','Mekanismen upprepar en försvunnen väns sista mening.'],
  ['dream','En delad drömbild','en delad drömbild','drömbilden','Flera personer minns samma rum men olika människor i det.']
]);
const deadlines=rows(['event','stakes','signs'],[
  ['council','Ett rådsmöte','rådet samlas','När rådet samlas får en berättelse officiell tyngd. En ofullständig sanning blir svårare att rätta efteråt.','Vittnen kallas in, dokument kopieras och rådets sigill ställs fram.'],
  ['auction','En offentlig auktion','en offentlig auktion börjar','När det första giltiga budet antas sprids anspråken till nya ägare som inte känner bakgrunden.','Budgivare anländer, föremål märks upp och auktionsförrättaren räknar in ombuden.'],
  ['ceremony','En förpliktande ceremoni','kvällens ceremoni inleds','När ceremonin börjar binds någon av ett löfte vars fulla villkor ännu inte är kända.','Gäster samlas, löftesorden övas och ceremoniplatsen spärras av.'],
  ['departure','Ett sista avresande sällskap','det sista sällskapet lämnar trakten','Efter avfärden försvinner både en avgörande person och möjligheten att ställa följdfrågor.','Packning lastas, följet räknas in och sista avresesignalen förbereds.'],
  ['fading','Ett bleknande bevis','ett avgörande bevis vittrar bort','Spåren bleknar steg för steg. När det sista märket försvinner går ursprunget inte längre att styrka.','Bokstäver lossnar, färg flyter ut och bara djupa avtryck går ännu att tyda.'],
  ['envoy','Ett sändebuds ankomst','ett sändebud kommer för att fastställa saken','Sändebudet får bara ta emot ett färdigt underlag. Efter ankomsten behandlas tvekan som att ett anspråk överges.','En förryttare anländer, mottagningsrummet ställs i ordning och kallelsen läses upp.']
]);
const documents=rows(['object','subject','detail'],[
  ['border','En gränsöverenskommelse','en gränsöverenskommelse','överenskommelsen','Två giltiga gränser ger olika hushåll rätt till samma mark.'],
  ['debt','En skuldbok','en skuldbok','skuldboken','Samma skuld har lovats bort som säkerhet till två olika parter.'],
  ['water','Ett avtal om vatten','ett avtal om vatten','vattenavtalet','Två samhällen har varsin giltig rätt att använda samma flöde först.'],
  ['inheritance','Ett arvsbrev','ett arvsbrev','arvsbrevet','Två arvingar har fått olika men äkta tillägg till samma testamente.'],
  ['charter','Ett gammalt fribrev','ett gammalt fribrev','fribrevet','En gammal befrielse från en skyldighet krockar med ett senare löfte om hjälp.'],
  ['sanctuary','Ett fristadsbrev','ett fristadsbrev','fristadsbrevet','En giltig rätt till skydd krockar med ett lika gammalt krav på utlämning.']
]);
const claimMotives=rows(['action'],[
  ['home','Försvarar sitt hem','försvarar ett giltigt anspråk som skyddar ett hem och kan inte ge upp det utan en annan trygg lösning'],
  ['workers','Skyddar sina arbetare','har lovat att inte släppa ett anspråk förrän de berörda arbetarna får en garanti'],
  ['expose','Vill avslöja en mellanhand','vill få fram vem som tjänat på att de två giltiga anspråken aldrig jämförts'],
  ['family','Håller en familjeöverenskommelse','försöker hålla ett ärvt löfte vars pris aldrig blev tydligt för nästa generation'],
  ['peace','Vill undvika öppen konflikt','kan acceptera en kompromiss men behöver ett sätt att göra det utan att utlösa en större konflikt'],
  ['witness','Kräver att bli trodd','kräver ett offentligt vittnesmål innan ett anspråk kan lämnas ifrån sig']
]);
const borrowedMotives=rows(['action'],[
  ['permission','Har faktiskt tillstånd','har fått låna föremålet med ägarens tillstånd, men ägaren förnekar nu överenskommelsen'],
  ['repair','Försöker reparera föremålet','har tagit emot föremålet för reparation och vägrar lämna ifrån sig det i farligt skick'],
  ['safekeeping','Skyddar föremålet','förvarar föremålet åt någon som är rädd att det ska missbrukas'],
  ['payment','Håller det som pant','har fått föremålet som giltig pant för en skuld som uppdragsgivaren inte nämner'],
  ['promise','Bunden av ett löfte','har lovat att bara återlämna föremålet när dess rätta villkor är kända'],
  ['frame','Har blivit utsedd till syndabock','har ett äkta mottagningsbevis och inser först nu att någon försöker lägga skulden här']
]);

const obstacles=rows(['hook','setup','clue','solution'],[
  ['papers','Ett tillstånd saknas','[opponent] kräver ett skriftligt tillstånd för att [ctx.request].','[guide] har bara fått ett muntligt besked. Utan intyg vägrar [opponent] godkänna [ctx.agreement].','[witness] hittar en instruktion: [guide] får styrka begäran tillsammans med ett oberoende vittne. Intyget måste ange vem som ansvarar och att syftet är att [ctx.goal].','Gruppen kan bevittna intyget och lägga fram det för [opponent], eller förhandla fram motsvarande garanti muntligt.'],
  ['broken','Färdvägen eller underlaget har skadats','[ctx.fault] Det hindrar försöket att [ctx.goal].','[ctx.fault]','[ctx.damageClue]','[ctx.repair]'],
  ['two-crews','Parterna måste agera samtidigt','För att [ctx.goal] måste [guide] och [opponent] samordna sina insatser.','[ctx.cooperation] Ingen vill börja utan att se att den andra håller sin del.','[witness] föreslår två lyktor: var och en tänder sin när den är redo. Först när båda lyser börjar arbetet.','Gruppen kan fördela folk mellan [guide] och [opponent], bevittna förberedelserna och ge den gemensamma startsignalen.'],
  ['language','En begäran misstolkas','[guide] ber att få [ctx.request], men [opponent] säger nej efter att ha tolkat ordet ”[ctx.term]” på ett annat sätt.','Med ordet ”[ctx.term]” menar [guide] [ctx.intended]. I det lokala förhandlingsspråket betyder ordet [ctx.heard]. [opponent] [ctx.refusal].','[witness] har den ursprungliga begäran om [ctx.agreement]. En lokal ordlista visar de två betydelserna av ”[ctx.term]”.','Gruppen kan förtydliga begäran inför [opponent]: ”[ctx.plainRequest]” Det undanröjer missförståndet; [opponent] behöver fortfarande få sitt egentliga behov tillgodosett.'],
  ['watchers','Gruppens väg rapporteras till motparten','En spejare följer [guide] och skickar ljussignaler till [opponent]. Det försvårar försöket att [ctx.goal].','[ctx.watched] Spejaren signalerar från samma utsiktsplats varje gång gruppen lämnar skydd.','[witness] känner igen signalen: tre korta blinkningar betyder att [guide] är på väg. Mellan signalerna går spejaren ner för att byta lykta.','Gruppen kan använda pausen för att ta sig fram eller ordna ett öppet möte med [opponent]. Spejaren kan också få förmedla begäran: ”[ctx.plainRequest]”'],
  ['identity','Någon använder vittnets namn','[guide] har fått två motstridiga svar från personer som båda säger sig vara [witness].','Gruppen behöver rätt [witness] för att [ctx.goal]. En bedragare försöker i stället leda dem bort från spåret via [ctx.site].','[guide] skickade den ena halvan av en ituriven kvittolapp till [witness] när hjälpen med att [ctx.goal] beställdes. Den riktiga [witness] kan visa sin halva; [guide] har den andra och kan jämföra rivkanterna.','Gruppen kan jämföra kvittohalvorna och sedan be den utpekade [witness] visa sin kunskap vid [ctx.site] innan den följer anvisningarna.'],
  ['price','Vittnet måste först få avlösning','[witness] kan hjälpa gruppen att [ctx.goal], men kan inte lämna sin nuvarande uppgift obevakad.','[witness] [ctx.duty]. En pålitlig avlösare behövs under tiden hjälpen med [ctx.site] pågår.','[witness] visar arbetslistan och utrustningen. En person kan ta över uppgiften om [guide] går i god för avlösningen.','Gruppen kan själva avlösa [witness], hitta en ersättare som [guide] kan garantera, eller dela upp sig så att hjälpen inte behöver vänta.'],
  ['warden','En väktare kräver rätt besked','[opponent] har satt en bunden väktare att bevaka [ctx.site]. Gruppen måste få tillträde för att [ctx.goal].','Väktaren frågar: ”Vad ska ni göra här, och vem ansvarar?” Den släpper bara fram den som kan ange ett tydligt syfte och en namngiven ansvarig.','[witness] hittar väktarens instruktion: [opponent] kan ge tillträde och utse en ansvarig inför väktaren. Ingen hemlig lösenfras krävs.','Gruppen kan be [opponent] intyga följande inför väktaren: ”[ctx.plainRequest] [guide] ansvarar för att villkoren följs.”']
]);
const complications=rows(['reveal','choice'],[
  ['guide-debt','Uppdragsgivaren har en skuld','[guide] har en gammal skuld till [opponent]: betalning för tre matleveranser. [opponent] vill få en betalningsplan innan parterna kan enas om [ctx.agreement].','Gruppen kan kräva att [guide] skriver en betalningsplan, erbjuda en annan säkerhet eller förhandla om att skulden hanteras efter försöket att [ctx.goal].'],
  ['third-party','En mellanhand tjänar på konflikten','[witness] visar två besked om [ctx.agreement], skrivna av samma mellanhand. Till [guide] skrev mellanhanden att [opponent] sagt nej; till [opponent] att [guide] vägrar förhandla. Mellanhanden [ctx.profit].','Gruppen kan jämföra beskeden inför [guide] och [opponent], eller be mellanhanden ordna [ctx.agreement] och avslöja lögnen när båda parter är på plats.'],
  ['witness-price','Vittnets hjälp har ett pris','[witness] har lovat [opponent] att hålla uppgifterna om [ctx.site] för sig själv i utbyte mot mat och husrum. Att hjälpa gruppen att [ctx.goal] kan kosta den tryggheten.','Gruppen kan ordna annat husrum åt [witness] eller be [opponent] lösa vittnet från tystnadslöftet som en del av uppgörelsen om [ctx.agreement].'],
  ['public-truth','Att lägga fram beviset utsätter någon','[ctx.publicCost]','Gruppen kan lägga fram underlaget enbart för [guide] och [opponent], skydda den känsliga uppgiften i en offentlig redogörelse eller erbjuda [witness] skydd innan allt berättas.'],
  ['rival-help','Motparten vill också nå målet','[opponent] vill också [ctx.goal], men har lovat sina anhängare att inte hjälpa [guide] utan en tydlig garanti. Ett öppet medgivande utan villkor skulle kosta deras stöd.','Gruppen kan låta [opponent] formulera en kontrollerbar garanti för [ctx.agreement] och ge båda parter en synlig roll när planen genomförs.'],
  ['old-rule','En bestämd regel har ett användbart undantag','[opponent] hänvisar till regeln: ”[ctx.rule]” [witness] hittar ett tillägg: ”[ctx.exception]”','Gruppen kan åberopa tillägget inför [opponent] och erbjuda sig att uppfylla dess villkor för [ctx.agreement].'],
  ['limited-help','Parterna behöver välja en ordning','[ctx.capacity]','Gruppen kan föreslå en gemensam turordning för [guide] och [opponent], med [witness] som vittne till att båda får den utlovade hjälpen.'],
  ['changed-promise','Ett preciserat löfte har blivit svårt att hålla','[guide] lovade [opponent] att [ctx.promise]. Nu [ctx.change].','Gruppen kan hålla det ursprungliga löftet trots kostnaden, eller förhandla om ett nytt löfte som gör det möjligt att [ctx.goal].']
]);
const rewards=rows(['text'],[
  ['safe-haven','En återkommande fristad','En trygg plats att återvända till, med logi och lokala kontakter.'],
  ['introduction','En värdefull introduktion','En introduktion till en fraktion som hittills varit svår att nå.'],
  ['favor','En namngiven gentjänst','Ett tydligt löfte om hjälp från någon som har skäl att hålla sitt ord.'],
  ['map','En karta till nästa äventyr','En karta som avslöjar en bortglömd färdväg och en plats att undersöka härnäst.'],
  ['truth','Ett svar om kampanjens större gåta','Ett trovärdigt vittnesmål som kastar nytt ljus över en större hemlighet i kampanjen.'],
  ['workshop','Tillgång till en verkstad','Rätt att använda en kunnig hantverkares verkstad och kontaktnät.'],
  ['supplies','Utrustning och förnödenheter','Valfria praktiska förnödenheter ur ett lokalt förråd, anpassade av DM till kampanjen.'],
  ['public-name','Ett offentligt förtroende','Ett offentligt erkännande som ger gruppen en röst när nästa lokala beslut ska fattas.']
]);
obstacles.unshift({id:'none',label:'Inget extra hinder',hook:'',setup:'',clue:'',solution:''});
complications.unshift({id:'none',label:'Ingen extra komplikation',reveal:'',choice:''});

export const objectiveProfiles=[
  {key:'signal',theme:'Mysterium',type:'Undersökning',title:'Tecknet före försvinnandet',axes:{target:{label:'Vem som försvinner',options:people},threat:{label:'Det märkliga tecknet',options:signs},method:{label:'Hur sanningen kan nås',options:evidence},motive:{label:'Motpartens dolda motiv',options:hideMotives}},defaults:{target:'travelers',threat:'bell',method:'seal',motive:'protect'}},
  {key:'message',theme:'Mysterium',type:'Utforskning',title:'Budskapet som inte borde finnas',axes:{target:{label:'Budskapets form',options:messages},threat:{label:'Tidspress',options:deadlines},method:{label:'Vägen till avsändaren',options:routes},motive:{label:'Varför någon vill ha kontakt',options:contactMotives}},defaults:{target:'letter',threat:'fading',method:'hidden-stairs',motive:'promise'}},
  {key:'restore',theme:'Hjältedåd',type:'Räddningsuppdrag',title:'Skyddet måste fram',axes:{target:{label:'Vad som måste föras fram',options:artifacts.map(item=>({...item,effect:protectionEffects[item.id]}))},threat:{label:'Vad som hotar platsen',options:dangers},method:{label:'Vägen till skyddsplatsen',options:routes},motive:{label:'Varför vägen blockeras',options:gateMotives}},defaults:{target:'lantern',threat:'freeze',method:'gate-papers',motive:'family'}},
  {key:'escape',theme:'Hjältedåd',type:'Räddningsuppdrag',title:'Den sista passagen',axes:{target:{label:'Vem som ska räddas',options:people},threat:{label:'Faran som närmar sig',options:dangers},method:{label:'Vägen till säkerhet',options:routes},motive:{label:'Varför vägen blockeras',options:gateMotives}},defaults:{target:'travelers',threat:'flood',method:'machinery',motive:'guard'}},
  {key:'claims',theme:'Intrig',type:'Förhandling',title:'Två giltiga anspråk',axes:{target:{label:'Vad tvisten gäller',options:documents},threat:{label:'Vad som sätter tidsgränsen',options:deadlines},method:{label:'Det avgörande underlaget',options:evidence},motive:{label:'Motpartens drivkraft',options:claimMotives}},defaults:{target:'border',threat:'council',method:'ledger',motive:'expose'}},
  {key:'borrowed',theme:'Intrig',type:'Hämtuppdrag',title:'Det omstridda lånet',axes:{target:{label:'Föremålet som söks',options:artifacts},threat:{label:'Vad som sätter tidsgränsen',options:deadlines},method:{label:'Hur rätt innehavare hittas',options:evidence},motive:{label:'Varför föremålet hålls kvar',options:borrowedMotives}},defaults:{target:'mask',threat:'ceremony',method:'ledger',motive:'permission'}}
];
// Presentation templates are retained to recognise and render older saved adventures.
const legacyStories={
  signal:{legacyIndex:0,hook:'[guide] ber gruppen undersöka [fl.threat.object], som [fl.threat.pattern]. [witness] såg [fl.target.subject] strax innan spåret upphörde.',secret:'[opponent] [fl.motive.action]. [fl.threat.risk]',stakes:'[fl.threat.stakes]',reward:'[fl.target.reward]',clue:'[fl.method.clue]',travel:'[fl.method.trial] [witness] [fl.method.knowledge].',final:'[opponent] vill veta om gruppen går att lita på innan gömstället visas. [fl.method.final] [fl.target.need]'},
  message:{legacyIndex:1,hook:'[guide] har fått [fl.target.object]. [fl.target.detail] [witness] [fl.method.knowledge].',secret:'[opponent] [fl.motive.action] och försöker nå någon som kan hjälpa till utan att röja gömstället.',stakes:'[fl.threat.stakes]',reward:'En säker kontakt på andra sidan förbindelsen och ett nytt spår till kampanjens större hemlighet.',clue:'[fl.method.clue]',travel:'[fl.method.trial] Spåret efter [fl.target.subject] fortsätter på andra sidan.',final:'[opponent] erbjuder en förklaring i utbyte mot hjälp. [fl.method.final] Gruppen behöver avgöra vem som får veta hur förbindelsen fungerar.'},
  restore:{legacyIndex:2,hook:'[guide] behöver föra [fl.target.object] till en gammal skyddsplats innan [fl.threat.event]. [witness] [fl.method.knowledge].',secret:'[opponent] [fl.motive.action].',stakes:'[fl.threat.stakes]',reward:'[fl.target.reward]',clue:'[fl.method.clue] [fl.target.detail]',travel:'[fl.method.trial] [fl.target.need]',final:'[opponent] kräver att gruppen tar hänsyn till dem som redan söker skydd här. [fl.method.final] När föremålet nått fram kan skyddet återställas.'},
  escape:{legacyIndex:3,hook:'[guide] försöker få [fl.target.object] i säkerhet innan [fl.threat.event]. [witness] [fl.method.knowledge].',secret:'[opponent] [fl.motive.action].',stakes:'[fl.threat.stakes]',reward:'[fl.target.reward]',clue:'[fl.method.clue]',travel:'[fl.method.trial] [fl.target.need]',travelTitle:'Vägen via [fl.method.place]',finalTitle:'Passagen till säkerheten',readFinal:'Den sista vägen ut går via [fl.method.place]. Från andra sidan kommer ett tecken på att någon väntar.',final:'[opponent] kräver ett tecken på att gruppen talar sanning. [fl.method.final] [fl.target.need]'},
  claims:{legacyIndex:4,hook:'[guide] vill att gruppen hämtar [fl.target.object] innan [fl.threat.event]. [witness] [fl.method.knowledge].',secret:'[fl.target.detail] [opponent] [fl.motive.action].',stakes:'[fl.threat.stakes]',reward:'En inflytelserik allierad och möjlighet att formulera villkoren för en ny uppgörelse.',clue:'[fl.method.clue]',travel:'[fl.method.trial] Underlaget behövs för att jämföra båda parternas anspråk.',final:'[opponent] går med på ett möte där båda sidor får lägga fram sin sak. [fl.method.final] Gruppen kan föreslå en kompromiss eller välja vilket anspråk den stödjer.'},
  borrowed:{legacyIndex:5,hook:'[guide] söker [fl.target.object] som måste återfinnas innan [fl.threat.event]. [witness] [fl.method.knowledge].',secret:'[opponent] [fl.motive.action]. [fl.target.detail]',stakes:'[fl.threat.stakes]',reward:'[fl.target.reward]',clue:'[fl.method.clue]',travel:'[fl.method.trial] Spåret leder till den som nu håller föremålet.',final:'[opponent] visar föremålet men kräver att det egna anspråket blir hört. [fl.method.final] Gruppen behöver avgöra hur saken ska lösas och vem som ska skyddas när sanningen blir offentlig.'}
};

// Evidence describes a relevant event, a way to examine it and a concrete next lead.
// The same clue type can still combine freely with every target in its objective.
const evidenceContext={
  signal:{
    mapSource:'En kartbit hittades där [fl.target.subject] sist sågs. Den visar en markerad flyktväg från platsen.',
    witnessEvent:'vem som ledsagade [fl.target.subject] från platsen',
    witnessAnswer:'Jag såg [opponent] gå framför [fl.target.subject] och peka ut vägen mot [placeEnd].',
    sealCarrier:'en passersedel som hittades där [fl.target.subject] sist sågs',
    sealSetup:'Passersedeln gäller [fl.target.subject] och har stämplats vid den sista bevakade passagen.',
    registerEntry:'passagen för [fl.target.subject]',registerKind:'in- och utpassager',
    craftObject:'en lagad lykta som lämnades där [fl.target.subject] sist sågs',
    craftSetup:'En lagad lykta hittades där [fl.target.subject] sist sågs.',
    craftRecord:'[opponent] beställde lyktan som vägvisarljus för [fl.target.subject]',
    echoSource:'minnesekot vid den sista iakttagelsen av [fl.target.subject]',echoPurpose:'vem som ledde [fl.target.subject] därifrån',
    echoAnchor:'en minnessten vid platsen där [fl.target.subject] sist sågs',echoEvent:'stunden då [fl.target.subject] lämnade platsen',
    echoQuestion:'Vem ledde [fl.target.subject] härifrån?',
    echoAnswer:'[opponent] går framför [fl.target.subject]. Vid vägskälet pekar [opponent] mot skylten med namnet [placeEnd].',
    evidenceLead:'Spåret leder till [opponent] vid [placeEnd], där [fl.target.subject] har fått skydd.',
    followup:'be [opponent] ordna ett möte med [fl.target.subject] och förklara sambandet med [fl.threat.object]'
  },
  claims:{
    mapSource:'Arkivets transportkarta visar vart [fl.target.subject] flyttades när handlingarna lämnades ut.',
    witnessEvent:'vem som hämtade [fl.target.subject] från arkivet',
    witnessAnswer:'Jag såg [opponent] kvittera ut [fl.target.subject]. På följesedeln stod [placeEnd].',
    sealCarrier:'utlämningskvittot för [fl.target.subject]',
    sealSetup:'Utlämningskvittot för [fl.target.subject] saknar mottagarens namn på framsidan. Sigillet kan knyta det till rätt kvittokopia.',
    registerEntry:'utlämningen av [fl.target.subject]',registerKind:'arkivlån',
    craftObject:'det lagade fodralet till [fl.target.subject]',
    craftSetup:'Det tomma fodralet till [fl.target.subject] har skickats tillbaka till arkivet efter leveransen. En nylig lagning kan visa vem som beställde transporten.',
    craftRecord:'[opponent] lät laga fodralet inför transporten av [fl.target.subject]',
    echoSource:'arkivets minneseko',echoPurpose:'vem som senast hämtade [fl.target.subject]',
    echoAnchor:'en minnessten i arkivets utlämningsdisk',echoEvent:'utlämningen av [fl.target.subject]',
    echoQuestion:'Vem hämtade [fl.target.subject] från arkivet?',
    echoAnswer:'[opponent] tar emot [fl.target.subject] över disken. Följesedeln i handen anger [placeEnd] som destination.',
    evidenceLead:'Spåret leder till [opponent] vid [placeEnd], där [fl.target.subject] nu förvaras.',
    followup:'hämta [fl.target.subject] hos [opponent] och jämföra båda parternas anspråk'
  },
  borrowed:{
    mapSource:'En transportkarta som hör till [fl.target.subject] visar färden från förvaringen till den senaste mottagaren.',
    witnessEvent:'vem som senast tog emot [fl.target.subject]',
    witnessAnswer:'Jag såg [opponent] ta emot [fl.target.subject]. Fraktsedeln angav [placeEnd] som destination.',
    sealCarrier:'mottagningsbeviset för [fl.target.subject]',
    sealSetup:'Mottagningsbeviset för [fl.target.subject] har lossnat från fraktsedeln. Sigillet kan para ihop det med rätt kopia.',
    registerEntry:'överlämningen av [fl.target.subject]',registerKind:'deponerade föremål',
    craftObject:'det lagade transportfodralet till [fl.target.subject]',
    craftSetup:'Det tomma transportfodralet till [fl.target.subject] har skickats tillbaka till [placeStart] efter leveransen. En lagning kan spåras till den som tog emot innehållet.',
    craftRecord:'[opponent] betalade för lagningen av transportfodralet till [fl.target.subject]',
    echoSource:'förvaringens minneseko',echoPurpose:'vem som senast tog emot [fl.target.subject]',
    echoAnchor:'en minnessten i förvaringens utlämningsdisk',echoEvent:'överlämningen av [fl.target.subject]',
    echoQuestion:'Vem tog senast emot [fl.target.subject] här?',
    echoAnswer:'[opponent] tar emot [fl.target.subject] och kvitterar leveransen. Fraktsedeln anger [placeEnd] som destination.',
    evidenceLead:'Spåret leder till [opponent] vid [placeEnd], där [fl.target.subject] nu förvaras. Villkoren för överlämningen är ännu okända.',
    followup:'granska [fl.target.subject] och be [opponent] visa på vilka villkor föremålet togs emot'
  }
};

// Shared obstacles need the transaction of this objective, not just a generic conflict.
// These bindings follow the selected target, route/evidence and cast on every reroll.
const objectiveContext={
  escape:{
    goal:'föra [fl.target.subject] i säkerhet',
    request:'föra [fl.target.subject] i säkerhet via [fl.method.place]',
    agreement:'passagen för [fl.target.subject] via [fl.method.place]',
    term:'följe',intended:'ledsagare som hjälper [fl.target.subject] genom passagen',heard:'en beväpnad trupp som vill ta kontroll över vägen',
    refusal:'håller därför vägen via [fl.method.place] stängd för [fl.target.subject]',
    plainRequest:'Vi ber om passage för [fl.target.subject] och ledsagarna. Ni behåller kontrollen över [fl.method.place].',
    cooperation:'[guide] måste samla [fl.target.subject] vid infarten samtidigt som [opponent] håller utfarten via [fl.method.place] fri.',
    watched:'När signalen kommer flyttar [opponent] vakterna till infarten vid [fl.method.place] och stoppar [fl.target.subject].',
    duty:'vakar över två skadade vid infarten och hjälper dem med vatten och förband',
    profit:'säljer dyra platser på en annan flyktväg så länge passagen via [fl.method.place] hålls stängd',
    publicCost:'[witness] har ritat den exakta flyktvägen för [fl.target.subject]. Kartan styrker planen inför [opponent], men om den anslås offentligt kan även plundrare följa efter.',
    rule:'Ingen får passera utan ett personligt genomresebrev.',exception:'Vid omedelbar fara får en namngiven ledsagare gå i god för hela sitt sällskap.',
    capacity:'Vägen via [fl.method.place] kan bara släppa fram ett sällskap i taget. [guide] vill börja med [fl.target.subject]; [opponent] vill först släppa fram de skadade som redan väntar vid spärren.',
    promise:'låta dem som redan väntar gå först via [fl.method.place]',change:'måste [fl.target.subject] hinna igenom innan [fl.threat.event]'
  },
  restore:{
    goal:'föra [fl.target.subject] till skyddsplatsen',
    request:'föra [fl.target.subject] till skyddsplatsen via [fl.method.place]',
    agreement:'transporten av [fl.target.subject] till skyddsplatsen',
    term:'bärare',intended:'den som transporterar [fl.target.subject]',heard:'den som gör anspråk på att äga [fl.target.subject]',
    refusal:'tror därför att [guide] kräver äganderätten till [fl.target.subject] och stoppar transporten',
    plainRequest:'Vi ber att få transportera [fl.target.subject] via [fl.method.place] för att återställa skyddet. Äganderätten ska förbli oförändrad.',
    cooperation:'[guide] måste föra fram [fl.target.subject] samtidigt som [opponent] gör plats för transporten på andra sidan av [fl.method.place].',
    watched:'Efter varje signal låter [opponent] genomsöka transporterna vid [fl.method.place]. Transporten av [fl.target.subject] riskerar att bli kvar i kön.',
    duty:'håller uppsikt över ett tillfälligt sjukläger och måste räkna in alla innan lägret kan flyttas',
    profit:'tar betalt för tillfälliga skyddsplatser och förlorar sina kunder när [fl.target.subject] har återställt skyddet',
    publicCost:'[witness] har en skiss som visar var [fl.target.subject] ska placeras för att återställa skyddet. Skissen visar också skyddsplatsens obevakade ingång; en offentlig kopia skulle hjälpa plundrare in.',
    rule:'Bara den rätta ägaren får föra ett skyddsföremål genom spärren.',exception:'En utsedd bärare får föra fram föremålet om två vittnen intygar att det ska återställa skyddet.',
    capacity:'Passagen via [fl.method.place] kan bara användas i en riktning åt gången. [guide] vill få fram [fl.target.subject]; [opponent] vill först föra ut de skadade från skyddsplatsen.',
    promise:'vänta med transporten av [fl.target.subject] tills den ordinarie vakten kom tillbaka',change:'måste skyddet återställas innan [fl.threat.event]'
  },
  signal:{
    goal:'ta reda på varför [fl.target.subject] försvann och hur tecknet hänger ihop med det',
    request:'träffa [fl.target.subject] i avskildhet utan att röja gömstället',
    agreement:'ett skyddat möte med [fl.target.subject]',
    term:'överlämna',intended:'att ordna ett privat möte med [fl.target.subject]',heard:'att lämna [fl.target.subject] i fångenskap',
    refusal:'vägrar därför avslöja var [fl.target.subject] finns',
    plainRequest:'Vi ber att få tala med [fl.target.subject] på en trygg mötesplats. Ni får utse platsen och närvara.',
    cooperation:'[guide] måste föra gruppen till den avtalade mötesplatsen samtidigt som [opponent] ledsagar [fl.target.subject] dit utan att röja gömstället.',
    watched:'När [opponent] får signalen flyttas [fl.target.subject] till ett nytt gömställe, så gruppens spår blir inaktuellt.',
    duty:'håller vakt vid mötesplatsen så att ingen följer efter dem som söker skydd',
    profit:'tar betalt av de försvunnas anhöriga för nya ledtrådar och skulle förlora inkomsten om [fl.target.subject] fick tala fritt',
    publicCost:'[witness] kan styrka sambandet mellan tecknet och [fl.target.subject] genom att visa vägen till gömstället. Om vägen blir offentlig kan även den som förföljer de försvunna hitta dit.',
    rule:'Ingen utomstående får veta var de försvunna finns.',exception:'Ett möte får hållas på neutral plats om båda sidor kommer utan förföljare.',
    capacity:'[opponent] kan bara ordna en skyddad transport åt gången. [guide] vill träffa [fl.target.subject] nu, men [opponent] behöver först flytta en skadad person som gömts på samma plats.',
    promise:'inte söka upp [fl.target.subject] igen',change:'gör [fl.threat.object] gömstället osäkert och ett nytt möte behövs för att ordna hjälp'
  },
  message:{
    goal:'nå avsändaren bakom [fl.target.subject]',
    request:'träffa avsändaren bakom [fl.target.subject] under diskreta former',
    agreement:'mötet med avsändaren bakom [fl.target.subject]',
    term:'vittna',intended:'att berätta enskilt om det som [fl.target.subject] förmedlar',heard:'att framträda som offentligt vittne',
    refusal:'undviker därför kontakt för att avsändaren inte ska bli offentligt utpekad',
    plainRequest:'Vi vill tala enskilt om det som [fl.target.subject] förmedlar. Avsändarens namn ska hållas inom mötet.',
    cooperation:'[guide] måste lämna en bekräftelse vid [fl.method.place] samtidigt som [opponent] håller vägen till avsändarens möte öppen.',
    watched:'När signalen når [opponent] avbryts avsändarens möte och vägen via [fl.method.place] bevakas.',
    duty:'bevakar platsen där avsändarens svar ska lämnas och måste se vem som hämtar det',
    profit:'tar betalt för att förmedla svar till [guide] och skulle förlora inkomsten om gruppen träffade avsändaren direkt',
    publicCost:'[witness] kan visa varifrån [fl.target.subject] kom. Det leder till avsändaren, men en offentlig redogörelse skulle också avslöja var de försvunna hålls gömda.',
    rule:'Den som söker avsändaren måste först uppge sitt namn inför alla vid vägposten.',exception:'Den som bär ett förtroligt budskap får i stället styrka sin identitet inför två utsedda vittnen.',
    capacity:'Avsändaren kan bara ta emot en besökare innan [fl.threat.event]. [guide] vill skicka en förhandlare; [opponent] vill att [witness] använder tiden till att kontrollera budskapets ursprung.',
    promise:'inte försöka kontakta avsändaren igen',change:'har [fl.target.subject] nått fram med en ny begäran om hjälp som måste besvaras innan [fl.threat.event]'
  },
  claims:{
    goal:'reda ut de motstridiga anspråken i [fl.target.subject]',
    request:'granska underlaget till [fl.target.subject] utan att någon avstår från sitt anspråk',
    agreement:'granskningen av [fl.target.subject]',
    term:'pröva',intended:'att undersöka vilket anspråk underlaget stöder',heard:'att erkänna motpartens anspråk som giltigt',
    refusal:'vägrar därför lämna ut underlaget av rädsla för att förlora sin rätt',
    plainRequest:'Vi ber att få jämföra underlaget till [fl.target.subject]. Granskningen i sig ändrar ingens rättigheter.',
    cooperation:'[guide] och [opponent] måste lägga fram sina underlag om [fl.target.subject] samtidigt, så att ingen kan ändra sin version efter att ha sett den andras.',
    watched:'[opponent] tar signalen som ett tecken på att [guide] försöker komma åt underlaget och låser in handlingarna om [fl.target.subject].',
    duty:'bevakar handlingarna åt båda parter och får inte lämna dem utan en avlösare som båda godtar',
    profit:'tar betalt för att driva båda sidors anspråk om [fl.target.subject] och förlorar uppdragen om parterna jämför underlagen direkt',
    publicCost:'[witness] har kopierat [fl.target.subject] utan arkivets tillstånd för att båda anspråken ska kunna granskas. Visas kopian offentligt förlorar [witness] sin anställning och tillgången till resten av underlaget.',
    rule:'Originalhandlingar får inte lämna förvaringen innan tvisten är avgjord.',exception:'Båda parter får låta oberoende vittnen granska handlingarna på plats och bestyrka en gemensam kopia.',
    capacity:'[witness] hinner bara bestyrka en uppsättning underlag innan [fl.threat.event]. [guide] och [opponent] vill båda börja med sin egen version av [fl.target.subject].',
    promise:'vänta med att pröva [fl.target.subject] tills båda hade läst allt underlag',change:'närmar sig tidsgränsen: [fl.threat.event], och båda har ännu inte fått läsa handlingarna'
  },
  borrowed:{
    goal:'fastställa vem som har rätt att förfoga över [fl.target.subject]',
    request:'ta emot [fl.target.subject] tillfälligt för en gemensam granskning',
    agreement:'den tillfälliga granskningen av [fl.target.subject]',
    term:'lämna',intended:'att överlåta förvaringen av [fl.target.subject] under granskningen',heard:'att permanent ge upp äganderätten till [fl.target.subject]',
    refusal:'vägrar därför lämna ifrån sig [fl.target.subject] ens för en undersökning',
    plainRequest:'Vi ber att få undersöka [fl.target.subject] medan ni är närvarande. Föremålet ska sedan återgå till er tills parterna har enats om vem som har rätt till det.',
    cooperation:'[guide] måste visa sitt anspråk på [fl.target.subject] samtidigt som [opponent] visar föremålet och sitt mottagningsbevis.',
    watched:'Efter spejarens signal flyttar [opponent] [fl.target.subject] till en låst förvaring, vilket gör en gemensam granskning svårare att ordna.',
    duty:'bevakar föremålen i förvaringen och måste få varje lån kvitterat innan bevakningen kan lämnas över',
    profit:'kräver förvaringsavgifter av båda parter för [fl.target.subject] och vill skjuta upp varje granskning som kan avsluta tvisten',
    publicCost:'[witness] har i hemlighet kopierat mottagningsbeviset för [fl.target.subject]. Kopian gör innehavet möjligt att kontrollera, men publiceras den blir [witness] utpekad som den som brutit förvaringens tystnadslöfte.',
    rule:'Bara den som lämnade in föremålet får hämta ut det för granskning.',exception:'Nuvarande innehavare får låta två oberoende vittnen granska föremålet på plats utan att äganderätten ändras.',
    capacity:'[witness] hinner bara genomföra en granskning innan [fl.threat.event]. [guide] vill först styrka sitt anspråk på [fl.target.subject]; [opponent] vill börja med att kontrollera föremålets skick.',
    promise:'låta [opponent] behålla [fl.target.subject] tills saken kunde prövas i lugn och ro',change:'måste rätten till [fl.target.subject] klaras ut innan [fl.threat.event]'
  }
};

// Damage refers to the actual chosen means of progress. An evidence trail need not
// acquire a random machine, and the living roots retain their own kind of obstacle.
const methodContext=Object.fromEntries(rows(['fault','damageClue','repair'],[
  ['machinery','', 'Maskineriets manöverstång har kilats fast av en böjd sprint; passagen går inte att öppna.', 'En blank nötning visar var sprinten ska dras ut medan stången avlastas.', 'Gruppen kan avlasta stången, dra ut sprinten och ersätta den med en stadig bult innan reglagen används.'],
  ['mountain-pass','', 'Säkringsrepets fäste har lossnat vid bergspassets smalaste del. Utan ett nytt fäste är övergången osäker.', 'Gamla järnklamrar i berget sitter kvar ovanför raset och kan bära ett nytt rep.', 'Gruppen kan nå järnklamrarna från den breda delen av leden och fästa ett nytt säkringsrep.'],
  ['ferry','', 'En stump av ett gammalt rep har fastnat i färjans vinsch. Draglinan går inte att spänna.', 'Vinschens sidolucka går att öppna om någon först håller draglinan avlastad.', 'Gruppen kan avlasta draglinan, öppna vinschen och ta bort repstumpen innan färjan dras över.'],
  ['tunnel','', 'Handtaget till servicetunnelns sidolucka har brutits av. Luckan sitter kvar i rälsfästet.', 'Bakom det trasiga handtaget finns ett fyrkantigt fäste; en lös rälsbult passar som hävarm.', 'Gruppen kan sätta rälsbulten i fästet och använda den för att lyfta sidoluckan ur rälsen.'],
  ['ropeway','', 'Lastbanans bromsband har spruckit. Lastkorgen kan inte användas säkert ens när motvikten frigörs.', 'Det oskadade bandet visar hur ett extra läderband kan fästas runt bromstrumman.', 'Gruppen kan förstärka bromsen med ett nytt band och prova den med tom korg innan någon åker.'],
  ['root-path','', 'Regn har suddat ut de sista tonerna i anteckningen till rotstigens melodi. Rötterna öppnar bara halva vägen.', 'De bevarade tonerna stämmer med märken i barken; längre fram finns samma mönster komplett.', 'Gruppen kan jämföra anteckningen med barkmönstret och nynna hela melodin medan de andra går.'],
  ['hidden-stairs','', 'En stötta till rampen vid den dolda trappan har knäckts. Rampen tippar när någon belastar den.', 'Två oskadade väggfästen sitter på samma höjd som den knäckta stöttan.', 'Gruppen kan spänna en ny stötta mellan väggfästena och säkra rampen innan den används.'],
  ['gate-papers','', 'Genomresetillståndets sigill har spruckit. Vakten vid vägposten kan inte avgöra om dokumentet är giltigt.', 'Registrets kontrollavtryck visar hur de bevarade bitarna av sigillet ska passa ihop.', 'Gruppen kan passa ihop sigillbitarna inför vakten och låta [witness] styrka jämförelsen med registret.'],
  ['map','', 'Fukt har fått bläcket att flyta ut på den ena kartdelen. Passagens sträckning är svår att läsa.', 'Kartornas oskadade vägkorsningar ger tre gemensamma punkter som visar hur delarna ska överlagras.', 'Gruppen kan passa ihop de tre punkterna och återskapa den oläsliga sträckan från den andra kartdelen.'],
  ['witness','', 'Ögonvittnets skrivtavla har spruckit. Skissen över händelsen ligger i två delar och pennan är borta.', 'En linje fortsätter över brottet och visar hur tavlans delar ska läggas. Vittnet kan peka ut de återstående detaljerna.', 'Gruppen kan lägga ihop tavlan, ordna något att skriva med och låta ögonvittnet komplettera skissen på den säkra mötesplatsen.'],
  ['seal','', 'Sigillavtrycket har spruckit genom det lilla fel som skiljer originalet från kopian.', 'Brottytorna passar ihop. I sidoljus går det dokumenterade felet att följa över båda bitarna.', 'Gruppen kan lägga bitarna på ett plant underlag och visa det sammanhängande felet i sidoljus.'],
  ['ledger','', 'Registerbandets rygg har spruckit. Flera blad har lossnat, så den saknade posten ser ut att ha flera möjliga platser.', 'Sidornas löpnummer och hänvisningar till nästa uppslag visar deras ursprungliga ordning.', 'Gruppen kan ordna bladen efter löpnummer och hänvisningar innan den följer spåret till den andra volymen.'],
  ['craft','', 'Den lagade detaljen har brutits i två delar. Verktygsspåret blir missvisande om bara ena delen undersöks.', 'Ett karakteristiskt snitt fortsätter över båda brottytorna och visar hur delarna hör ihop.', 'Gruppen kan lägga samman delarna och jämföra hela verktygsspåret med verkstadens bevarade arbetsprover.'],
  ['echo','', 'Stenen som binder minnesekot har spruckit. Ekot bryts innan den avgörande delen av minnet visas.', 'Ristningen löper över båda halvorna; när linjerna möts blir rösten tydligare.', 'Gruppen kan fixera stenhalvorna med ristningen i linje innan ekot ställs sin enda fråga.']
]).map(({id,label,...context})=>[id,context]));
const evidenceSites={map:'kartkammaren',witness:'vittnets mötesplats',seal:'rummet där sigillen förvaras',ledger:'arkivet med registret',craft:'verkstaden bakom spåret',echo:'rummet med minnesekot'};

// These blocks cross every objective; they are not tied to a particular authored adventure.
for(const frame of objectiveProfiles){
  frame.axes.obstacle={label:'Huvudmotstånd',options:obstacles};
  frame.axes.complication={label:'Komplikation / vändning',options:complications};
  frame.axes.reward={label:'Belöning / fortsättning',options:rewards};
  Object.assign(frame.defaults,{obstacle:'papers',complication:'third-party',reward:'favor'});
}

export const storyFrames=objectiveProfiles.map(profile=>({...profile,...legacyStories[profile.key],axes:{...profile.axes,...(profile.key==='message'?{motive:{...profile.axes.motive,options:hideMotives}}:profile.key==='restore'?{target:{...profile.axes.target,options:artifacts}}:{})}}));
export const frameFor=adventure=>(adventure.situation?objectiveProfiles:storyFrames).find(frame=>frame.key===adventure.storyKey);
export function flavourProfiles(frame,values,custom={}){return Object.fromEntries(Object.entries(frame.axes).map(([key,axis])=>[key,custom[key]?.id===values[key]?custom[key]:axis.options.find(option=>option.id===values[key])]));}
export function flavourCompatible(frame,values,custom={}){
  const p=flavourProfiles(frame,values,custom);
  return Object.keys(frame.axes).every(key=>!!p[key])&&!p.method?.blocksThreats?.includes(values.threat)&&!p.method?.blocksTargets?.includes(values.target);
}
export function sampleFlavour(frame,current={},keys=Object.keys(frame.axes),locked=[],pick=items=>items[Math.floor(Math.random()*items.length)],custom={},recent={}){
  const changed=keys.filter(key=>Object.hasOwn(frame.axes,key)&&!locked.includes(key));
  const candidates=Object.fromEntries(Object.entries(frame.axes).map(([key,axis])=>[key,changed.includes(key)?axis.options.filter(o=>o.id!==current[key]):[...axis.options,...(custom[key]?[custom[key]]:[])].filter(o=>o.id===(current[key]??frame.defaults[key]))]));
  const entries=Object.entries(candidates);
  function search(index,values){
    const method=frame.axes.method.options.find(option=>option.id===values.method)??custom.method;
    if(method&&(method.blocksThreats?.includes(values.threat)||method.blocksTargets?.includes(values.target)))return null;
    if(index===entries.length)return flavourCompatible(frame,values,custom)?values:null;
    const [key,options]=entries[index],remaining=[...options];
    while(remaining.length){const preferred=remaining.filter(candidate=>!(recent[key]??[]).includes(candidate.id)),candidate=pick(preferred.length?preferred:remaining);remaining.splice(remaining.indexOf(candidate),1);const result=search(index+1,{...values,[key]:candidate.id});if(result)return result;}
    return null;
  }
  const result=search(0,{});if(!result)throw Error('De låsta detaljerna lämnar ingen annan sammanhängande kombination. Lås upp en detalj till.');return result;
}
export function flavourTokens(adventure){
  const frame=frameFor(adventure);if(!frame)return {};
  const profiles=flavourProfiles(frame,adventure.flavour,adventure.customFlavour);
  const tokens=Object.fromEntries(Object.entries(profiles).flatMap(([key,profile])=>Object.entries(profile??{}).filter(([,value])=>typeof value==='string').map(([field,value])=>['fl.'+key+'.'+field,value])));
  const method=profiles.method;
  const context={...objectiveContext[frame.key],...evidenceContext[frame.key],...sceneGuidance(frame,method),site:evidenceSites[method?.id]??'[fl.method.place]',
    fault:'[fl.method.trial]',damageClue:'[fl.method.clue]',repair:'Gruppen kan be [witness] visa hur ledtråden vid [fl.method.place] kan användas och ordna den hjälp som beskrivits.',
    ...methodContext[method?.id]};
  return {...tokens,...Object.fromEntries(Object.entries(context).filter(([,value])=>typeof value==='string').map(([key,value])=>['ctx.'+key,value]))};
}
