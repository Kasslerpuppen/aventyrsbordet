import {moreCauses} from './more-causes.js';
import {familyCauses} from './conflict-families.js';
// Each cause supplies consistent world facts. Adventure types compose these facts
// into different playable networks; this file never prescribes a sequence of scenes.
export const causes = [
  {
    id:'water', label:'Vattnet leds undan', conflict:'Resursbrist', title:'Det vatten som finns kvar',
    cause:'Fördelningsluckan har ställts om för att fylla en privat cistern. Därför får de gemensamma brunnarna inget nytt vatten.',
    now:'En handelskaravan ska hämta cisternens vatten. När den lämnar orten försvinner den sista reserven.',
    visible:'Vid den gemensamma brunnen skrapar hinken mot sten. En kärra med fulla vattentunnor passerar kön.',
    stakes:'Hushållen blir utan dricksvatten, verkstäder stänger och de som har råd köper upp den återstående reserven.',
    relief:'ställa om fördelningsluckan och släppa fram vatten till de gemensamma brunnarna',
    alternative:'koppla den äldre förbiledningen till brunnarna med rör och arbetskraft från verkstaden',
    asset:'cisternens vatten och nyckeln till fördelningsluckan', reward:'fri tillgång till vatten, verkstadshjälp och ortsbornas förtroende',
    victims:'två reparatörer', victimNeed:'Reparatörerna sitter på en avsats i den tömda fördelningsbrunnen. De behöver rep och en förankring ovanför luckan innan vatten släpps på.',
    rescueAt:'source', rescueRisk:'Om luckan öppnas innan reparatörerna kommit upp fylls deras avsats med vatten.',
    roles:{
      guide:{label:'Brunnarnas företrädare',goal:'återställa en gemensam vattenranson',resources:'bärare, tomma tunnor och stöd från hushållen',knowledge:'brunnarna sinade samtidigt som cisternleveranserna började',limit:'kan samla folk men äger varken luckan eller cisternen',next:'organiserar en vattenutdelning för de mest utsatta'},
      witness:{label:'Vattenbyggare',goal:'få upp reparatörerna och få anläggningen i säkert bruk',resources:'verktyg, rördelar och en ritning av förbiledningen',knowledge:'luckan kan ställas tillbaka; den äldre förbiledningen kan avlasta systemet',limit:'saknar tillräckligt många händer för arbete och räddning samtidigt',next:'samlar rep och märker ut säkra fästpunkter'},
      opponent:{label:'Cisternens innehavare',goal:'fullfölja en betald vattenleverans utan att bli ruinerad',resources:'cisternen, två vaktposter och kontraktet med karavanen',knowledge:'leveransen binder reserven; hushållen får mindre vatten än utlovat',limit:'behöver både betalningen och ortens framtida handel',next:'förbereder lastningen av de sista tunnorna'}
    },
    sites:{
      entry:{name:'Brunnstorget',see:'Tomma hinkar står i en kö som inte längre rör sig.',do:'Tala med hushållen, ordna utdelning eller följ tunnkärran.',resistance:'Varje familj vill bli betjänad först.',gain:'Bärare, tunnor och ett offentligt mandat att tala om vattnet.'},
      witness:{name:'Rörmakarens gård',see:'Kopparrör ligger bredvid en kritritning av vattensystemet.',do:'Låna rep, granska ritningen eller bygg en provisorisk förbiledning.',resistance:'Verktyg och händer räcker till ett större arbete i taget.',gain:'Rördelar, förankringsutrustning och kunskap om luckan.'},
      control:{name:'Den låsta cisternen',see:'Fyllda tunnor väntar innanför ett galler. En vakt räknar lasten.',do:'Begär insyn i leveransen, förhandla om en ranson eller ta er till lucknyckeln.',resistance:'Vaktposterna vill se ett leveransbevis innan de släpper någon till tunnorna.',gain:'Tillgång till reserven, nyckeln och leveranskontraktet.'},
      source:{name:'Fördelningsbrunnen',see:'En järnlucka håller hela vattenflödet riktat mot en enda kanal.',do:'Undersök luckans läge, säkra reparatörerna eller led om flödet.',resistance:'Luckan står under tryck och måste säkras innan den flyttas.',gain:'Kontroll över vart vattnet rinner och en varaktig lösning.'},
      reserve:{name:'Den gamla vattenrännan',see:'Torra rännor löper under en gångbro. Flera rörfästen är hela.',do:'Pröva den äldre ledningen eller samla material till en omkoppling.',resistance:'En sprucken koppling måste tätas.',gain:'En oberoende vattenväg som kan byggas med verkstadens material.'}
    },
    facts:[
      {id:'cause',text:'Vattnet saknas inte i tillflödet; luckan leder det till den privata cisternen.',clues:[['entry','spår','Följ tunnkärrans öppna färdväg: den kör fulla tunnor från cisternen medan torgets brunn är torr.'],['witness','dokument','Ritningens flödespilar visar att luckans nuvarande läge stänger brunnarnas kanal.'],['source','undersökning','Jämför flödet på luckans båda sidor: tillflödet är fullt och endast cisternkanalen får vatten.']]},
      {id:'remedy',text:'En säkrad lucka kan återställa flödet. En förbiledning är ett alternativ; reparatörerna måste upp före en omställning.',clues:[['entry','vittne','En bärare hörde reparatörerna ropa från avsatsen innan luckan stängdes; de beskrev också de gamla rörfästena.'],['witness','ritning','Arbetsritningen visar fästpunkter, avsatsen och den äldre förbiledningens anslutning.'],['source','undersökning','Från brunnskanten syns reparatörerna, fästjärnen och den märkta anslutningen för en förbiledning.']]}
    ],
    security:{routine:'Vaktposterna byter plats när en fylld kärra körs ut.',weakness:'Tunnor lämnas vid sidogrinden för att räknas av bärarna.',cover:'En bärare kan öppet be om hjälp med lastningen.',exit:'Följ lastgården tillbaka till torget eller använd servicegången till fördelningsbrunnen.'},
    pressure:{
      time:['Karavanen börjar lasta; kön får se tunnorna lämna cisternen.','De sista fria tunnorna binds till leveransen.','Karavanen lämnar orten och tar den återstående vattenreserven med sig.'],
      supply:['Den fria utdelningens reserv börjar sina.','Hushållen måste välja vilka verksamheter som får vatten.','Den fria reserven är slut; hushållen blir helt beroende av cisternens villkor.'],
      attention:['Vaktposterna får veta att leveransen ifrågasätts.','Cisternens innehavare kallar in kontraktets ombud.','Tunnorna förs till karavanens bevakade uppställning; utdelningen blir svårare.']
    }
  },
  {
    id:'bell',label:'Skyddsklockan har beslagtagits',conflict:'Oförenliga skyldigheter',title:'Klockan före mörkret',
    cause:'Fogdens folk har fört skyddsklockan till magasinet som säkerhet för soldaternas lön. Utan klockans kvällsklang kan de dödas andar lämna gravfältet.',
    now:'Soldaternas löneombud ska hämta säkerheten före kvällsvakten. Fogden betraktar skyddsriten som vidskepelse.',
    visible:'Klocktornets rep slutar i tomma luften. Från gravfältet kommer fuktiga fotspår som ingen levande har gjort.',
    stakes:'Gravfältets väktare blir isolerade och husen närmast gravarna förlorar sitt skydd. Soldaternas obetalda lön gör samtidigt försvaret osäkert.',
    relief:'återföra klockan till tornet och ringa in kvällsskyddet',
    alternative:'förnya de gamla gränsmarkeringarna med hjälp av väktarna; det kräver en nattlig vakt vid gravfältet',
    asset:'den beslagtagna skyddsklockan',reward:'väktarnas beskydd, logi och en tjänst från dem vars hem skyddas',
    victims:'gravfältets tre väktare',victimNeed:'Väktarna stannar vid gränsstenarna för att hålla andarna tillbaka. De måste hämtas tillsammans med den sårade väktare som inte kan gå själv.',rescueAt:'source',rescueRisk:'Om väktarna lämnar utan ersättande skydd följer andarna efter mot de närmaste husen.',
    roles:{
      guide:{label:'Tornets förvaltare',goal:'återställa kvällsskyddet och få hem väktarna',resources:'tornnyckeln, rep och frivilliga klockbärare',knowledge:'skyddet försvagades samma kväll som klockan fördes bort',limit:'kan inte betala soldaternas hela lön',next:'samlar bärhjälp vid tornet'},
      witness:{label:'Klockgjutare',goal:'skydda väktarna utan att skada den gamla klockan',resources:'transportvagga och kunskap om gränsstenarnas tecken',knowledge:'klockan förstärker gränsstenarna, som också kan förnyas för hand',limit:'transportvaggan kräver flera bärare',next:'gör en bår och kontrollerar transportvaggan'},
      opponent:{label:'Fogdens löneansvariga',goal:'säkra soldaternas betalning inför kvällsvakten',resources:'magasinet, vaktposter och kvittot på den beslagtagna klockan',knowledge:'klockan är säkerhet för lönen men kan bytas mot annan säkerhet',limit:'kan inte lämna soldaterna utan betalning eller en trovärdig garanti',next:'förbereder överlämningen till löneombudet'}
    },
    sites:{
      entry:{name:'Det tysta klocktornet',see:'Ett avskuret rep vajar över en tom klockställning.',do:'Undersök fästena, samla bärare eller fråga vem som tog klockan.',resistance:'Frivilliga vågar inte gå till gravfältet utan en plan.',gain:'Tornnyckel, rep och bärhjälp.'},
      witness:{name:'Klockgjutarens verkstad',see:'En transportvagga står på medar. En teckning visar gränsstenarnas märken.',do:'Ordna en bår, låna vaggan eller lär er hur markeringarna förnyas.',resistance:'Vaggan och båren behöver olika bärare.',gain:'Säker klocktransport och ett sätt att förstärka skyddet utan klockan.'},
      control:{name:'Fogdens magasin',see:'Klockan står på halm under ett märkt lönekvitto.',do:'Granska kvittot, erbjud annan säkerhet eller flytta klockan.',resistance:'Vaktposterna ansvarar personligen för att säkerheten finns kvar.',gain:'Klockan, fogdens villkor och en möjlig överenskommelse om lönen.'},
      source:{name:'Gravfältets gränsstenar',see:'Tre lyktor lyser bland gravarna. Fuktiga fotspår stannar vid slitna tecken.',do:'Hämta väktarna, stärk stenarnas tecken eller pröva vad som håller andarna tillbaka.',resistance:'En väktare behöver bäras; de andra lämnar inte sin följeslagare.',gain:'Förstahandskunskap om skyddet och möjlighet att säkra gravfältets gräns.'},
      reserve:{name:'Den övergivna vaktstugan',see:'Färg och stenverktyg ligger kvar i en torr kista.',do:'Hämta material till gränsstenarna eller ordna en skyddad samlingsplats.',resistance:'Takbjälkarna behöver stöttas för att stugan ska kunna användas över natten.',gain:'Material och en rastplats för väktarna.'}
    },
    facts:[
      {id:'cause',text:'Beslaget har försvagat ett verkligt skydd. Fogden tog klockan för lönen och förstår inte följderna.',clues:[['entry','vittne','Tornets förvaltare såg fogdens vagn hämta klockan; samma kväll dök fotspåren upp.'],['control','dokument','Beslagskvittot anger klockan som lönesäkerhet. Fogdens marginalnotering kallar skyddsriten vidskepelse.'],['source','undersökning','En väktare slår an en liten stämgaffel med klockans ton: fotspåren drar sig genast tillbaka från stenen.']]},
      {id:'remedy',text:'Klockans ton kan återställa skyddet. Förnyade gränsmarkeringar kan också hålla andarna inne om någon håller nattvakt.',clues:[['entry','inskrift','Under klockställningen finns instruktioner för kvällsklangen och en hänvisning till gränsstenarnas reservrit.'],['witness','ritning','Verkstadens arbetsbok visar både klockupphängningen och hur gränstecknen förnyas med en nattvakt.'],['source','vittne','Väktarna visar en nyligen målad sten där inga spår har passerat och förklarar nattvaktens uppgift.']]}
    ],
    security:{routine:'Magasinsvakten räknar varorna när kvällspatrullen kommer.',weakness:'Lastporten står öppen medan löneombudets kärra körs fram.',cover:'Klockgjutarens transportvagga kan föras in för att kontrollera lastsäkringen.',exit:'Kör vaggan till tornet via den öppna gården eller genom verkstadens bakgata.'},
    pressure:{time:['Löneombudet kommer till magasinet.','Kvällspatrullen börjar spärra vägen för transporten.','Ombudet för bort klockan; väktarna måste förlita sig på gränsstenarna.'],supply:['Väktarnas färg och lampolja börjar ta slut.','Väktarna överger en yttre gränssten för att kunna hålla den inre.','De sista oförnyade gränstecknen slocknar och husen närmast gravarna utsätts.'],attention:['Magasinsvakten hör att någon vill flytta klockan.','Löneombudet kräver ett bevittnat beslut före varje överlämning.','Klockan kedjas vid transportvagnen; en obemärkt flytt blir svårare.']}
  },
  {
    id:'bridge',label:'Bron har rasat',conflict:'Olycka och konkurrerande behov',title:'På andra sidan brottet',
    cause:'En eftersatt bropelare har gett vika. Den enda fungerande färjan är bokad för malmtransport, så resenärerna på andra stranden kommer inte över.',
    now:'Malmköparens pråm lämnar vid nästa skiftbyte. Färjeföraren förlorar sin betalning om lasten inte hinner fram.',
    visible:'Mittspannet ligger i vattnet. På andra stranden ropar en grupp resenärer medan färjan tar ombord malmlådor.',
    stakes:'Resenärerna blir kvar vid ett ostadigt brofäste. Verkstadsfolket riskerar sin lön om malmen inte når pråmen.',
    relief:'frigöra färjan för resenärerna och ordna en ny plats för malmlasten',alternative:'säkra den gamla linbanan mellan brofästena med rep och en motvikt från verkstaden',
    asset:'färjan och dess bokade lastutrymme',reward:'fri överfart, hjälp från resenärerna och en kontakt bland verkstadsfolket',
    victims:'en strandad handelsfamilj och deras bärare',victimNeed:'En av resenärerna har skadat benet. Familjen kan gå ombord på färjan men behöver en sittsele om linbanan används.',rescueAt:'source',rescueRisk:'Det lösa brofästet måste stöttas innan flera personer samlas på kanten.',
    roles:{
      guide:{label:'Resenärernas kontakt',goal:'få hem de strandade innan brofästet blir obrukbart',resources:'frivilliga bärare och ett förråd av plank',knowledge:'resenärerna väntar vid det yttre brofästet',limit:'har ingen egen båt och kan inte ensam lösa fraktkontraktet',next:'samlar folk till en säker mottagningsplats'},
      witness:{label:'Repslagare',goal:'ersätta den trasiga bron med en säker tillfällig passage',resources:'grovt rep, en sittsele och en tung verkstadsvagn',knowledge:'linbanans fästen är hela, men brofästets kant behöver stöd',limit:'kan inte spänna linan och stötta brofästet utan hjälp',next:'provar fästena och räknar hur många som kan flyttas åt gången'},
      opponent:{label:'Färjans fraktansvariga',goal:'leverera malmen i tid så verkstaden får sin betalning',resources:'färjan, besättningen och malmkontraktet',knowledge:'malmköparen kan godta ett säkrat upplag om någon garanterar senare transport',limit:'har lovat besättningen en betald arbetsdag',next:'lastar färjan för den sista malmturen'}
    },
    sites:{
      entry:{name:'Västra färjeläget',see:'En lina med meddelanden hänger över vattnet. Plankorna ligger i en växande hög.',do:'Samla hjälp, tala med de strandade eller stäm av färjans nästa tur.',resistance:'Alla vill över först och mottagningsbryggan är trång.',gain:'Plank, bärare och direkt kontakt över vattnet.'},
      witness:{name:'Repslagarens verkstad',see:'Ett grovt rep ligger upprullat bredvid en sittsele och en tung vagn.',do:'Låna sele och rep, pröva en motvikt eller granska brofästets ritning.',resistance:'Vagnen måste flyttas av flera personer.',gain:'Utrustning för en andra överfart och kunskap om bropelarens brott.'},
      control:{name:'Malmkajen',see:'Märkta malmlådor täcker färjans däck. Besättningen väntar på lastordern.',do:'Förhandla om en persontransport, säkra ett upplag eller använd fraktlastningen som täckmantel.',resistance:'Besättningen vill ha betalt och en säker plan för malmen.',gain:'Färja, besättning och kontakt med malmköparen.'},
      source:{name:'Östra brofästet',see:'Resenärerna sitter bakom en spricka i stenkanten. Ovanför dem finns ett helt linfäste.',do:'Stötta kanten, för över utrustning eller flytta resenärerna.',resistance:'En person behöver sele och kan inte bära sin egen packning.',gain:'De strandade kan räddas och linbanan kan öppnas för fler.'},
      reserve:{name:'Den gamla lastbryggan',see:'Bryggan står torr och har plats för ett täckt malmupplag.',do:'Skydda malmen här eller bygg en extra mottagningspunkt.',resistance:'Ett räcke och två golvplank måste ersättas.',gain:'En konkret ersättning för färjans lastutrymme.'}
    },
    facts:[
      {id:'cause',text:'Bron föll av eftersatt underhåll. Färjans bokning gäller malmen och är möjlig att omförhandla.',clues:[['entry','vittne','En tidigare brovakt beskriver samma spricka som anmäldes förra vintern och visar färjans offentliga bokning och undantag för säkrat upplag.'],['witness','dokument','Underhållslistan visar att bropelarens lagning sköts upp; intill ligger en kopia av fraktvillkoren som tillåter säkert upplag med en garant.'],['control','undersökning','Färjans besättning visar den ruttna bropelardel de bärgat och sina obesvarade felanmälningar. De visar även att fraktkontraktet tillåter säkert upplag med en garant.']]},
      {id:'remedy',text:'Färjan kan frigöras genom ett säkrat malmupplag. Linbanan fungerar med rep, motvikt och sittsele, sedan kanten stöttats.',clues:[['entry','vittne','En strandad bärare ropar över att linfästet är helt och ber om en sittsele och stödplank till kanten.'],['witness','ritning','Verkstadsritningen visar linbanans lastgräns, motvikt och sittsele; fraktvillkoren beskriver ett säkrat upplag.'],['source','undersökning','Det oskadade fästet och de gamla spåren efter en motvikt syns från kanten; resenärerna pekar ut var stödet behövs.']]}
    ],
    security:{routine:'Besättningen räknar lasten vid varje arbetsskifte.',weakness:'En servicebåt ligger förtöjd bakom färjan och kan nås från den öppna kajen.',cover:'Lastbärare tas emot under uppsikt för att säkra malmlådorna.',exit:'Lägg till vid västra färjeläget eller för tillbaka båten till servicebryggan.'},
    pressure:{time:['Pråmen signalerar att sista lastningen har börjat.','Färjan bokas för sin sista malmtur.','Färjan följer med pråmen till nästa hamn; en annan passage behövs.'],supply:['Stödplank binds till andra arbeten vid kajen.','Repslagarens reservrep behövs till pråmens förtöjning.','De strandades provisoriska läger måste utrymmas från det lösa brofästet.'],attention:['Fraktansvariga får höra att lastordern ifrågasätts.','Besättningen kräver att en garant namnges före ändrad lastning.','En extra vakt sätts på färjan; tillträde under förevändning blir svårare.']}
  },
  {
    id:'grain',label:'Säden är förseglad',conflict:'Makt över en livsviktig resurs',title:'Brödet bakom sigillet',
    cause:'Sädeshandlaren har förseglat magasinet sedan kvarnens drivaxel brustit. Rådet betalar bara för malt mjöl, och handlaren håller säden som säkerhet för sin fordran.',
    now:'Ett fraktlag har erbjudit kontant betalning för den omalda säden och vill lasta innan nästa marknadsdag.',
    visible:'Bagarna visar tomma mjölsäckar. Bakom magasinets galler syns staplade sädespåsar.',
    stakes:'Ortens bröd tar slut samtidigt som säden säljs bort. Kvarnfolket blir utan arbete om rådet och handlaren fortsätter vänta på varandra.',
    relief:'få loss säd och ersätta kvarnens brutna drivaxel så att mjöl kan levereras',alternative:'fördela säd till hushållens handkvarnar medan drivaxeln repareras; det kräver många arbetstimmar',
    asset:'den förseglade säden och magasinets utlämningssigill',reward:'matförråd, fri malning och bagarnas hjälp på kommande resor',
    victims:'kvarnmästaren och en lärling',victimNeed:'De sitter på loftet sedan den trasiga axeln drog med sig trappan. En stege kan resas från gården om hjulet säkras först.',rescueAt:'source',rescueRisk:'Hjulet vrider sig fortfarande i ryck. Om ingen säkrar det kan loftets stötta dras undan.',
    roles:{
      guide:{label:'Bagarnas företrädare',goal:'hålla hushållen med bröd tills kvarnen fungerar',resources:'bagare, handkvarnar och ett litet reservförråd',knowledge:'magasinet är fullt men ingen säd lämnas ut',limit:'kan betala en första ranson men inte köpa hela lagret',next:'samlar hushållens handkvarnar'},
      witness:{label:'Kvarnbyggare',goal:'säkra hjulet, få ned kvarnfolket och ersätta axeln',resources:'spärrkilar, stege och en reservaxel som behöver passas in',knowledge:'en tillfällig låsning av hjulet gör både räddning och reparation möjliga',limit:'behöver hjälp med att lyfta och passa in reservaxeln',next:'ställer fram stegen och väljer kilar till hjulspärren'},
      opponent:{label:'Sädeshandlare',goal:'få betalt för säden innan skulderna förfaller',resources:'magasinets nyckel, vakter och rådets skuldebrev',knowledge:'betalningen kräver mjöl; en bevittnad ranson kan lämnas ut mot garanti',limit:'kan inte både förlora säden och stå utan betalningslöfte',next:'förbereder försäljningen till fraktlaget'}
    },
    sites:{
      entry:{name:'Bagarnas gård',see:'Bagarna mäter upp de sista mjölskoporna i var sin skål.',do:'Fördela reservmjölet, samla handkvarnar eller tala med hushållen.',resistance:'Många väntar redan på dagens bröd.',gain:'Handkvarnar, arbetskraft och pengar till en första ranson.'},
      witness:{name:'Kvarnbyggarens skjul',see:'En reservaxel ligger på bockar. Stegen och spärrkilarna står vid dörren.',do:'Låna utrustning, passa in axeln eller studera hur hjulet säkras.',resistance:'Reservaxeln måste bäras och bearbetas av flera personer.',gain:'En stege, hjulspärr och material för en fungerande kvarn.'},
      control:{name:'Sigillmagasinet',see:'Ett stort vaxsigill håller dörrbommen på plats. Säd syns genom gallret.',do:'Läs skuldebrevet, begär en första ranson eller öppna en väg till säden.',resistance:'Vakter släpper bara ut last som finns antecknad i utlämningsboken.',gain:'Säd, utlämningssigill och ett tillfälle att omförhandla säkerheten.'},
      source:{name:'Den stillnande kvarnen',see:'Hjulet rycker till och en sprucken bjälke svarar. Från loftet hörs två röster.',do:'Spärra hjulet, res stegen eller passa in reservaxeln.',resistance:'Rörliga delar måste säkras innan någon går under loftet.',gain:'Kvarnfolket kan nås och mjölproduktionen återställas.'},
      reserve:{name:'Hushållens malstuga',see:'Små handkvarnar står kring ett långt bord.',do:'Samordna malning, förvara ransoner eller avlasta bageriet.',resistance:'Handmalningen tar folk från reparation och andra sysslor.',gain:'En tillfällig mjölproduktion som är oberoende av den stora kvarnen.'}
    },
    facts:[
      {id:'cause',text:'Säden hålls som säkerhet eftersom en trasig kvarn hindrar den avtalade mjölleveransen.',clues:[['entry','dokument','Bagarnas orderkopia säger att rådet betalar vid leverans av mjöl; ingen ny leverans har skett efter axelbrottet.'],['control','dokument','Skuldebrevet och förseglingsordern anger kvarnens haveri och obetald leverans som skäl till spärren.'],['source','undersökning','Den brutna axeln ligger synlig under hjulet. Kvarnmästaren visar den ej fullgjorda mjölordern.']]},
      {id:'remedy',text:'En första ranson kan frisläppas mot garanti och malas för hand. En säkrad kvarn kan repareras med verkstadens reservaxel.',clues:[['entry','vittne','Bagarna visar sina handkvarnar och ett tidigare ransonkvitto med plats för en garant.'],['witness','ritning','Arbetsbladet visar spärrkilar, reservaxel och hur stegen når loftet när hjulet står stilla.'],['control','dokument','Utlämningsbokens öppna ransonssida tillåter ett bevittnat uttag mot garanti och noterar kvarnbyggarens reservaxel.']]}
    ],
    security:{routine:'Vakterna räknar säckar tillsammans vid varje lastbyte.',weakness:'Gallerluckan på baksidan saknar sigill och används för att vädra lagret.',cover:'En beställd kontroll av säckarnas fukt ger tillträde under uppsikt.',exit:'Använd den öppna lastgården eller för säckarna genom bakluckan till bagarnas gård.'},
    pressure:{time:['Fraktlaget anländer med tomma vagnar.','Säden märks för avhämtning.','Fraktlaget för bort det bundna lagret; orten måste ordna en ny leverans.'],supply:['Bagarnas reservmjöl räcker bara till en mindre sats.','Nästa brödsats kräver att hushållen delar sina egna reserver.','Reservmjölet är slut och utdelningen stannar.'],attention:['Handlaren hör att någon tänker bryta förseglingen.','Vaktposterna får en lista över godkända lastare.','Säden flyttas till en bevakad lastgård och tillträdet skärps.']}
  },
  ...moreCauses,
  ...familyCauses
];
export const causeFamilyId=id=>{const c=causes.find(c=>c.id===id);return c?.familyId??c?.id;};
export const conflictFamilies=[...new Set(causes.map(c=>causeFamilyId(c.id)))].map(id=>({id,label:causes.find(c=>causeFamilyId(c.id)===id).familyLabel??causes.find(c=>c.id===id).label,causes:causes.filter(c=>causeFamilyId(c.id)===id).map(c=>c.id)}));
