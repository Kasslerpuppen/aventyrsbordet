// Bortom den sista horisonten · Manusväv v1 · Optimal 1.2.1
// Cell prose is assembled from explicit entry, axis and realm choices. Every
// emitted cell owns its complete background, opening and four playable scenes.
const action=(label,villkor,via,framgang,bakslag)=>({label,villkor,via,stöd:'',framgång:framgang,bakslag});
const person=(roll,mal,krav)=>({kind:'person',roll,mal,krav,statBlock:'commoner'});

const entries={
 A:{title:'De första sändebuden',place:'den östliga kuststaden',question:'Kan människor mötas som jämlikar när de bär olika minnen av samma historia?',
  event:'Ståthållaren visar sitt kejserliga standar vid välkomstceremonin. Den västra kaptenen reser sig och går.',
  assignment:'Hindra att det första officiella mötet blir upptakten till en konflikt.',
  clock:'Handelsförbundet utrustar en stor flotta som ska följa expeditionen. Om den hinner fram först kan väst uppfatta även diplomaterna som en förtrupp till invasionen.',
  people:{captain:person('västlig kapten','öppna en fredlig förbindelse utan att utsätta hemlandet för fara','Hon lämnar ceremonin när standaret bärs fram. Besättningen är splittrad.'),envoy:person('östlig diplomat','föra expeditionen över havet och nå en historisk överenskommelse','Hans fullmakt kräver särskilda handelsprivilegier och hänvisar till gamla kejserliga rättigheter.'),scholar:person('ung språkforskare','förstå monumentens språk och bli hörd av båda delegationerna','Hon kan läsa fragment, men kan inte ensam avgöra vad symbolerna betyder.'),pilot:person('västlig styrman','hålla flottan borta från ett framtida angrepp','Han ser standaret och fullmakten som tecken på att en invasion redan har börjat.')},
  locations:['välkomsthallens sigillarkiv','rådets prövningssal','kartkajens täckta magasin','kustens signaltorn'],
  purpose:'första mötet'},
 B:{title:'Vägen genom den okända oceanen',place:'ögruppen under främmande stjärnor',question:'Vem har rätt att öppna en väg mellan världar – och vem får stänga den?',
  event:'Stjärnorna har bytt plats, kompassen visar två riktningar och ett vrak från utvandrarflottan ligger i viken.',
  assignment:'Hitta en säker väg genom öarna utan att låta handelsflottan ta kontroll över dem.',
  clock:'Handelsflottan närmar sig. Expeditionen har ett litet försprång och måste snart veta om rutten går att använda.',
  people:{captain:person('västlig kapten','föra expeditionen säkert vidare och hålla ett fredligt löfte','Hon behöver öarnas vägvisare, men kan inte lova hur östmakten kommer att agera.'),keeper:person('öarnas väktare','skydda ankarplatsen och sitt folks rätt att styra farvattnen','Väktarna hjälper sjöfarare, men lämnar inte ut all sin navigationskunskap.'),surveyor:person('östlig lantmätare','kartlägga en väg som Handelsförbundet kan använda','Förtruppen har tagit kontroll över en viktig ankarplats.'),navigator:person('skeppsnavigatör','hitta en väg som går att återvända genom','Stjärnbilderna och kompassriktningarna skiftar från strand till strand.')},
  locations:['öarnas kartarkiv','väktarnas prövningssal','ankarplatsens kajmagasin','farledens signalfort'],
  purpose:'färdvägen'},
 C:{title:'De som återvände som främlingar',place:'den västra kuststaden',question:'Kan ett folk försvara sig utan att göra historien till ett vapen mot andra?',
  event:'Stadsrådet har gripit de återvändande sjöfararna, bland dem en kvinna och hennes make från öster.',
  assignment:'Skydda paret och deras vittnesmål innan kustförsvaret ger order om anfall.',
  clock:'Handelsflottan närmar sig. Staden har ont om tid att bestämma hur den ska svara.',
  people:{wife:person('återvändande sjöfarare','bygga ett gemensamt liv och få sitt vittnesmål prövat','Rådet anklagar besättningen för att ha avslöjat vägen över havet.'),historian:person('östlig historiker','visa vad familjearkivet säger utan att förneka det gamla förtrycket','Hans släkt tjänade kejsardömet. Dokumenten visar också att människor bröt med dess makt och hjälpte andra att fly.'),defender:person('västlig försvarsledare','skydda självständigheten och hindra ett överraskningsangrepp','Hans militära förberedelser kan utlösa kriget han vill undvika.'),advocate:person('kontaktförespråkare','öppna förbindelser utan att lämna kuststaden oskyddad','En växande rörelse vill stänga alla vägar österut.')},
  locations:['rådets bevisarkiv','stadens prövningssal','kustförsvarets kajmagasin','hamnens signalfort'],
  purpose:'parets vittnesmål'}
};

const past={
 mixed:{name:'Delat ansvar',question:'Vad visar den olikartade arvsberättelsen?',
  contextByEntry:{
   A:'Standaret väcker två minnen. Några ser kejsardömets storhet, andra minns förtrycket.',
   B:'Monumentet påminner om kejsardömets storhet. Andra ser det som ett minne av förtryck.',
   C:'Familjearkivet visar att några utvandringsledare tjänade kejsardömet. Andra hjälpte människor att fly.'},
  effect:'En persons handling gör inte hela familjen skyldig. Prövningen måste skilja mellan dem som deltog i förtrycket och dem som bröt med det.',
  actions:[
   {label:'Jämför vittnesmål från båda sidor',condition:'Varje vittne ska berätta om sådant det själv har sett.',approach:'Fråga vilka som deltog i förtrycket och vilka som hjälpte människor att fly.',success:'Protokollet skiljer mellan personliga handlingar och ärvda anklagelser.',failure:'Parterna menar att vittnena har valts ut för att stödja bara ena sidan.'},
   {label:'Skilj mellan personers handlingar och dagens anspråk',condition:'Historiska belägg ger inte automatiskt rätt i dag.',approach:'Jämför vittnesmålen med fullmaktens aktuella anspråk.',success:'Prövningen skiljer mellan handlingar i det förflutna och avtal som gäller nu.',failure:'Den ena sidan avvisar prövningen och hänvisar bara till gammal skuld.'}],
  choice:'Lägg fram vittnesmål från båda sidor och skriv ned vad varje belägg faktiskt visar.',
  fallback:'Om beläggen inte prövas får den starkaste parten ensam bestämma hur historien tolkas.'},
 imperial:{name:'Kejserliga anspråk',question:'Vad innebär de kvarvarande symbolerna och rättigheterna?',
  contextByEntry:{
   A:'Handelsförbundet hänvisar till gamla kejserliga rättigheter och kräver särskilda handelsprivilegier.',
   B:'Östliga furstehus använder monumentets symboler för att kräva historiska områden.',
   C:'Handelsförbundet kräver att väst betalar en skuld. Det säger att samhället grundades med kejsardömets egendom.'},
  effect:'En gammal symbol eller ett släktnamn räcker inte. Den som kräver något måste visa vilket avtal som ger rätt i dag.',
  actions:[
   {label:'Ta reda på vem som utfärdade fullmakten',condition:'Fullmakten måste kunna knytas till en namngiven uppdragsgivare.',approach:'Läs dokumentet tillsammans med vittnen från båda sidor.',success:'Parterna får veta vem som gav ordern och vilka rättigheter dokumentet nämner.',failure:'Motparten vägrar visa hela fullmakten.'},
   {label:'Jämför fullmakten med dagens avtal',condition:'Gamla symboler räcker inte ensamma som bevis för dagens rätt.',approach:'Be den som gör anspråket visa vilket gällande avtal som stöder det.',success:'Det blir tydligt var det historiska anspråket slutar och dagens avtal börjar.',failure:'Det gamla anspråket godtas utan att de berörda får svara.'}],
  choice:'Be Handelsförbundet visa exakt vad fullmakten tillåter. Jämför den med dagens avtal.',
  fallback:'Utan granskning kan ett gammalt anspråk godtas som nutida rätt.'}
};

const passage={
 shared:{name:'Gemensam färdväg',question:'Vem ska kunna använda vägen?',
  contextByEntry:{
   A:'Oberoende städer vill öppna direktkontakt utan att ge Handelsförbundet ensam kontroll över hamnarna.',
   B:'Öarnas väktare erbjuder att leda skeppen, men behåller sin navigationskunskap.',
   C:'En grupp vill återuppta kontakten med öster. En annan vill isolera kusten.'},
  actionsByEntry:{
   A:[{label:'Förhandla om direkt kontakt mellan städerna',condition:'Varje berörd stad måste kunna godkänna villkoren.',approach:'Låt de oberoende städerna utse varsin förhandlare.',success:'Städerna öppnar en kontaktväg utan att ge Handelsförbundet ensam kontroll.',failure:'Städerna kan inte enas innan handelsflottan anländer.'},{label:'Låt varje stad granska avtalet',condition:'Ingen stad ska bindas av ett avtal den inte har fått läsa.',approach:'Lägg fram villkoren för stadens råd och skriv ned dess svar.',success:'Varje stad vet vad den har godkänt.',failure:'En stad avbryter kontakten när den ser att andra har förhandlat åt den.'}],
   B:[{label:'Förhandla fram en gemensamt bevakad färdväg',condition:'Öarnas väktare och sjöfararna måste godkänna rutten.',approach:'Be väktarna visa en säker sträcka och låt båda sidor bevaka färden.',success:'Skeppen kan passera medan öarnas invånare behåller sin navigationskunskap.',failure:'Handelsflottan anländer innan parterna enas.'},{label:'Ordna säker passage för civila',condition:'Familjer och lokala båtar måste kunna färdas utan hot.',approach:'Låt lokala vägvisare ange vilka båtar som får passera.',success:'En tillfällig rutt håller samhällena i kontakt.',failure:'Rutten stängs och familjer blir avskurna från varandra.'}],
   C:[{label:'Håll en samtalslinje öppen',condition:'Kustförsvaret måste vänta medan parterna talar.',approach:'Låt kontaktförespråkare och kustförsvar utse varsin företrädare.',success:'Parterna får tid att tala innan någon öppnar eld.',failure:'Försvaret angriper innan handelsflottan har svarat.'},{label:'Skydda vägen för återvändande sjöfarare',condition:'De återvändande måste kunna resa utan att gripas eller tystas.',approach:'Ordna bevakad passage och låt vittnen följa med.',success:'Familjen och andra sjöfarare kan hålla kontakten mellan städerna.',failure:'Kustförsvaret stänger farleden.'}]},
  costByEntry:{
   A:'Varje berörd stad måste själv godkänna avtalet. Handelsförbundet kan inte tala för alla.',
   B:'Förhandlingarna tar tid. Handelsflottan måste vänta utanför ankarplatsen.',
   C:'För att hålla samtalet öppet måste kustförsvaret vänta med anfallet.'},
  fallbackByEntry:{
   A:'Utan avtal kan de oberoende städerna avbryta kontakten.',
   B:'Utan en överenskommelse kan väktarna stänga rutten och skilja familjer åt.',
   C:'Om parterna inte enas kan expeditionen tvingas vända om utan att nå fram.'}},
 exclusive:{name:'Ensam kontroll över farleden',question:'Vem kan stänga eller ta kontroll över vägen?',
  contextByEntry:{
   A:'Handelsförbundet vill köpa hamnar och bygga handelsstationer.',
   B:'Den östliga förtruppen håller ankarplatsen. Handelsflottan behöver den för att hitta vägen över havet.',
   C:'Kustförsvaret förbereder ett anfall. Det kan stänga farleden innan handelsflottan kommer.'},
  actionsByEntry:{
   A:[{label:'Stoppa överlåtelsen av hamnar tills fullmakten har prövats',condition:'Ingen hamn ska säljas innan de berörda städerna har fått svara.',approach:'Jämför fullmakten med varje stads avtal och låt råden yttra sig.',success:'Handelsförbundet får inte ensam kontroll över hamnarna.',failure:'Förbundet köper hamnarna innan städerna hinner invända.'},{label:'Förbered en kontaktväg utanför Handelsförbundet',condition:'Städerna behöver kunna handla även om de säger nej till fullmakten.',approach:'Ordna en direkt överenskommelse mellan oberoende städer.',success:'Städerna kan fortsätta utbytet utan förbundets tillstånd.',failure:'Städer som avvisar förbundets villkor förlorar tillgång till hamnarna.'}],
   B:[{label:'Kräv att förtruppen lämnar ankarplatsen',condition:'Öarnas väktare måste få säga sitt innan någon tar över platsen.',approach:'Förhandla med förtruppen under väktarnas uppsikt.',success:'Ingen sida får ensam bestämma vilka skepp som passerar.',failure:'Förtruppen behåller ankarplatsen och styr tillträdet.'},{label:'Hitta en annan passage',condition:'Expeditionen måste kunna ta sig vidare även om ankarplatsen stängs.',approach:'Låt väktarna visa en mindre känd rutt och pröva den med egna mätningar.',success:'Expeditionen kan fortsätta utan att lämna öarna under främmande kontroll.',failure:'Den okända rutten leder inte fram innan handelsflottan anländer.'}],
   C:[{label:'Stoppa anfallet innan handelsflottan kommer',condition:'Kustförsvaret måste få ett svar innan det öppnar eld.',approach:'Be båda flottornas företrädare mötas under vapenvila.',success:'Staden får tid att avgöra om den kan ta emot skeppen.',failure:'Anfallet utlöser strid innan parterna hinner tala.'},{label:'Hjälp kustförsvaret utan att stänga all kontakt',condition:'Staden måste kunna försvara sig och samtidigt nå de främmande skeppen.',approach:'Skapa en bevakad samtalslinje medan försvaret håller sin position.',success:'Kuststaden kan förhandla utan att lämna sig oskyddad.',failure:'Flottan tolkar försvarets mobilisering som ett angrepp.'}]},
  costByEntry:{
   A:'Med kontroll över hamnarna kan förbundet sätta villkoren för alla skepp.',
   B:'Utan tillträde till ankarplatsen kan expeditionen bli strandsatt på öarna.',
   C:'Ett anfall kan stoppa flottan men också utlösa ett större krig.'},
  fallbackByEntry:{
   A:'Städer som vägrar förbundets villkor kan förlora tillgången till hamnarna.',
   B:'Om förtruppen behåller ankarplatsen kan den bestämma vilka skepp som får passera.',
   C:'Om kustförsvaret anfaller kan handelsflottan svara med våld.'}}
};

const realms={
 south:{culture:'Sydrikena',realmPhrase:'Sydrikena',realmIntro:'I Sydrikena',firstRule:'I Sydrikena måste furstens råd och handelspatronerna godkänna fullmakten. Avtal med två handelshus och hamnens bokföring visar vad som faktiskt har överlåtits.',authority:'furstens råd och handelspatronerna',proof:'Sigill från två handelshus och hamnens bokföring',place:'palatsrådet vid basarens lastgård',rule:'Ett hamnanspråk måste styrkas med sigill från två handelshus och kontrolleras mot hamnens bokföring.',drag1:{category:'Makt och samhällsstruktur',trait:'rikedom och inflytande legitimerar makt',gameplay:'Furstens råd och handelspatronerna måste godkänna avtalet innan någon lämnar över en ankarplats.'},drag2:{category:'Lag, rättvisa och sociala relationer',trait:'skriftlig lag och kontrakt',gameplay:'Jämför fullmakten med de avtal som finns i hamnens bokföring.'}},
 heartlands:{culture:'Hjärtlanden',realmPhrase:'Hjärtlanden',realmIntro:'I Hjärtlanden',firstRule:'I Hjärtlanden prövar kronans fogde fullmakten mot rikslagen. Sigillbrev och två namngivna vittnen ska visa vem som utfärdat den.',authority:'kronans fogde och stadens stadgeråd',proof:'Sigillbrev och två namngivna vittnen',place:'stadens lagkammare vid marknadstorget',rule:'Rikslagen och kungliga stadgor gäller. En furste kan inte ändra dem ensam.',drag1:{category:'Makt och samhällsstruktur',trait:'rätten att styra genom lag och folkets godkännande',gameplay:'Fogden kan stoppa fullmakten tills stadgan har prövats.'},drag2:{category:'Lag, rättvisa och sociala relationer',trait:'sigillbrev och rikslag',gameplay:'Två namngivna vittnen ska styrka att fullmakten gäller den aktuella hamnen.'}},
 north:{culture:'Nordlanden',realmPhrase:'Nordlanden',realmIntro:'I Nordlanden',firstRule:'Vid tinget i Nordlanden måste grannarna få höra anspråket. Den berörda bosättningens ed väger tyngre än ett främmande släktregister.',authority:'tinget och den berörda bosättningens talman',proof:'En ed inför grannarna och öppna vittnesmål',place:'tingplatsen kring en gemensam härd',rule:'Tinget godkänner inget anspråk innan den berörda bosättningen har fått höra och pröva det.',drag1:{category:'Makt och samhällsstruktur',trait:'förtroende och duglighet erkänns vid ting',gameplay:'Talmannen öppnar prövningen. Grannarna avgör om anspråket godtas.'},drag2:{category:'Lag, rättvisa och sociala relationer',trait:'sedvanerätt och muntlig ed',gameplay:'Vittnet ska avlägga ed inför grannarna. En medförd skrivelse räcker inte ensam.'}},
 elves:{culture:'Alviska',realmPhrase:'de alviska husen',realmIntro:'I de alviska husen',firstRule:'I de alviska husen prövar äldsterådet fullmakten tillsammans med minnesvittnen. En ensam regent kan inte lämna över farleden.',authority:'husets äldsteråd och minnesvittnen',proof:'En minnesrit ur husets arkiv, bekräftad av flera vittnen',place:'minnesrådets trädgård vid det öppna arkivet',rule:'Äldsterådet måste höra minnesvittnena innan huset godkänner fullmakten.',drag1:{category:'Makt och samhällsstruktur',trait:'kunskap och lång erfarenhet ger inflytande',gameplay:'Äldsterådet kallar minnesvittnen innan någon får använda passagen.'},drag2:{category:'Religion och mytologi',trait:'månriter och minneslundar',gameplay:'En minnesrit som flera har bevittnat kan visa vem som först anförtrodde farleden åt väktarna.'}},
 orcs:{culture:'Orchiska',realmPhrase:'de orchiska klanerna',realmIntro:'I de orchiska klanerna',firstRule:'I de orchiska klanerna måste klanrådet och de berörda klanerna godkänna fullmakten. En överhövding kan inte fatta beslutet ensam.',authority:'klanrådet och de berörda klanerna',proof:'Vittneseder från två oberoende klanmedlemmar',place:'klanrådets fästhall vid bytesplatsen',rule:'Överhövdingen får inte binda klanerna utan klanrådets godkännande.',drag1:{category:'Makt och samhällsstruktur',trait:'klanernas stöd och erkännande',gameplay:'Varje berörd klan utser ett vittne innan någon lämnar över ankarplatsen.'},drag2:{category:'Kulturella värderingar och konflikter',trait:'lojalitet och handlingskraft, med tabu mot svek inom klanen',gameplay:'Två klanvittnen kan bekräfta eller bestrida rådets avtal.'}},
 dwarves:{culture:'Dvärgiska',realmPhrase:'de dvärgiska hallarna',realmIntro:'I de dvärgiska hallarna',firstRule:'I de dvärgiska hallarna prövar runmästaren fullmakten mot ristningen. En runristad ed kan ge färdrätt genom passagen, men inte äganderätt till marken ovan jord.',authority:'runmästaren, hallväktarna och ättens råd',proof:'En ed ristad i runor och hallens skuldregister',place:'runhallen vid bergapassagens port',rule:'En ristad ed gäller de namngivna ätterna. Den ger ingen automatisk rätt till marken ovan jord.',drag1:{category:'Makt och samhällsstruktur',trait:'ättens släktlinjer och traditioner',gameplay:'Ättens råd ska bekräfta vem som får förvalta passagen innan porten öppnas.'},drag2:{category:'Lag, rättvisa och sociala relationer',trait:'ed ristad i runor och skuldregister',gameplay:'Runmästaren kan jämföra fullmakten med hallens skuldregister.'}}
};

const realmReadRules={
 south:'I Sydrikena prövar furstens råd och handelspatronerna Handelsförbundets fullmakt. Sigill från två handelshus och hamnens bokföring ska visa vad den tillåter.',
 heartlands:'I Hjärtlanden prövar kronans fogde och stadens stadgeråd fullmakten mot rikslagen. Två namngivna vittnen ska bekräfta vem som utfärdat den.',
 north:'Vid Nordlandens ting prövar grannarna Handelsförbundets fullmakt. Den som vill använda farleden måste avlägga ed inför dem.',
 elves:'I de alviska husen prövar äldsterådet Handelsförbundets fullmakt tillsammans med minnesvittnen. En bevittnad minnesrit visar vem som först anförtrodde farleden åt väktarna.',
 orcs:'I de orchiska klanerna prövar klanrådet och de berörda klanerna Handelsförbundets fullmakt. Två klanmedlemmar ska bekräfta beslutet.',
 dwarves:'I de dvärgiska hallarna prövar runmästaren Handelsförbundets fullmakt mot ristningen. En runristad ed kan ge färdrätt genom passagen, men inte äganderätt till marken ovan jord.'
};

const openingReadings={
 A:{
  mixed:{shared:'När ståthållaren visar sitt kejserliga standar lämnar den västra kaptenen välkomstceremonin. Vissa minns kejsardömet som en storhetstid. Andra minns förtrycket och människorna som flydde. Oberoende städer kan öppna en direkt förbindelse utan att ge Handelsförbundet ensam kontroll över hamnarna.',exclusive:'När ståthållaren visar sitt kejserliga standar lämnar den västra kaptenen välkomstceremonin. Vissa minns kejsardömet som en storhetstid. Andra minns förtrycket och människorna som flydde. Handelsförbundets privata fullmakt kan ge det rätt att köpa hamnar och bygga handelsstationer.'},
  imperial:{shared:'När ståthållaren visar sitt kejserliga standar lämnar den västra kaptenen välkomstceremonin. Handelsförbundet hänvisar till gamla kejserliga symboler och rättigheter när det kräver hamnar och egendom. Oberoende städer kan öppna en direkt förbindelse utan att ge Handelsförbundet ensam kontroll över hamnarna.',exclusive:'När ståthållaren visar sitt kejserliga standar lämnar den västra kaptenen välkomstceremonin. Handelsförbundet hänvisar till gamla kejserliga symboler och rättigheter när det kräver hamnar och egendom. Dess privata fullmakt kan ge det rätt att köpa hamnar och bygga handelsstationer.'}
 },
 B:{
  mixed:{shared:'Stjärnorna har bytt plats. Kompassen visar två riktningar och ett vrak från utvandrarflottan ligger i viken. Vissa ser monumentet som ett minne av kejsardömets storhet. Andra ser samma arv som ett minne av förtryck och flykt. Öarnas väktare erbjuder att leda skeppen genom farvattnen, men behåller sina fullständiga sjökort.',exclusive:'Stjärnorna har bytt plats. Kompassen visar två riktningar och ett vrak från utvandrarflottan ligger i viken. Vissa ser monumentet som ett minne av kejsardömets storhet. Andra ser samma arv som ett minne av förtryck och flykt. Den östliga förtruppen har tagit ankarplatsen medan handelsflottan söker en väg över havet.'},
  imperial:{shared:'Stjärnorna har bytt plats. Kompassen visar två riktningar och ett vrak från utvandrarflottan ligger i viken. Monumentet bär kejsardömets symboler. Östliga furstehus använder dem för att kräva historiska områden. Öarnas väktare erbjuder att leda skeppen genom farvattnen, men behåller sina fullständiga sjökort.',exclusive:'Stjärnorna har bytt plats. Kompassen visar två riktningar och ett vrak från utvandrarflottan ligger i viken. Monumentet bär kejsardömets symboler. Östliga furstehus använder dem för att kräva historiska områden. Den östliga förtruppen har tagit ankarplatsen medan handelsflottan söker en väg över havet.'}
 },
 C:{
  mixed:{shared:'Stadsrådet har gripit de återvändande sjöfararna. Familjearkivet visar att några av utvandringens ledare tjänade kejsardömet, medan andra hjälpte människor att fly. De som vill återuppta kontakten försöker hålla en samtalslinje öppen innan kustförsvaret angriper.',exclusive:'Stadsrådet har gripit de återvändande sjöfararna. Familjearkivet visar att några av utvandringens ledare tjänade kejsardömet, medan andra hjälpte människor att fly. Kustförsvaret förbereder ett anfall som kan stänga farleden innan handelsflottan anländer.'},
  imperial:{shared:'Stadsrådet har gripit de återvändande sjöfararna. Handelsförbundet kräver att väst återbetalar en skuld och hänvisar till kejsardömets egendom. Historikerns familj får också bära skulden för förfädernas tjänst hos kejsardömet. De som vill återuppta kontakten försöker hålla en samtalslinje öppen innan kustförsvaret angriper.',exclusive:'Stadsrådet har gripit de återvändande sjöfararna. Handelsförbundet kräver att väst återbetalar en skuld och hänvisar till kejsardömets egendom. Historikerns familj får också bära skulden för förfädernas tjänst hos kejsardömet. Kustförsvaret förbereder ett anfall som kan stänga farleden innan handelsflottan anländer.'}
 }
};

// Text in these two invented profiles is visibly marked as writer proposals in
// the accompanying YAML; it never replaces the manuscript's historical facts.
const realmsFixed={south:{decision:'Rådets förseglade kontrakt',route:'hamnens loggbok'},heartlands:{decision:'Fogdens sigillprövning',route:'stadgans vittnesrad'},north:{decision:'Tingets öppna ed',route:'grannarnas ruttminne'},elves:{decision:'Minnesrådets vittnesrit',route:'stjärnkartans daterade minne'},orcs:{decision:'Klanrådets gemensamma ed',route:'väktarnas överlämningssång'},dwarves:{decision:'Runmästarens skuldgranskning',route:'hallens ristade färdregister'}};

function makeScene(entryId,axis,key,index,r,history,way,cast){
 const e=entries[entryId],location=e.locations[index];
 const isHistory=axis==='history';
 const type=isHistory?(index===0?'archive':'court'):(index===2?'warehouse':'fortress');
 const description={archive:'Ett torrt arkivrum med hyllor, ett läsbord och ett låsbart skåp för handlingar.',court:'En rådssal med ett långt bord, bänkar längs väggarna och en separat dörr mot gården.',warehouse:'Ett täckt kajmagasin med lastluckor mot vattnet, förtöjningspålar och fri golvyta för kartor.',fortress:'En låg kustbefästning med signalplattform, skyddad trappa och utsikt över farleden.'}[type];
 const people=Object.keys(cast);
 const requirement=isHistory?'ett bord för handlingar, plats för två vittnen och ett låsbart skåp':'en skyddad kaj, två tydliga ruttmarkörer och fri passage för civila';
 const read=isHistory
  ? index===0
   ? `I ${location} lägger parterna fram sina belägg. ${history.contextByEntry[entryId]}`
  : `Vid ${location} prövar ${r.authority} Handelsförbundets fullmakt. ${r.rule}`
  : index===2
   ? `Vid ${location} väntar parterna på besked om färdvägen. ${way.contextByEntry[entryId]}`
   : `Vid ${location} avgörs vem som får färdas vidare. ${way.costByEntry[entryId]} ${way.fallbackByEntry[entryId]}`;
 const support=isHistory
  ? `${history.effect} ${r.drag2.gameplay} ${history.fallback}`
  : `${way.costByEntry[entryId]} ${r.drag1.gameplay} ${way.fallbackByEntry[entryId]}`;
 const sceneActions=isHistory?history.actions:way.actionsByEntry[entryId];
 return {place:{description,use:isHistory?'prövning av historiska anspråk':'kontroll av farled och ankarplats',krav:requirement,placeOrder:{baseType:type,type,function:type,requirements:[requirement],storyUse:isHistory?'prövning av fullmakt':'farledskontroll'}},people,read,support,actions:[
  ...sceneActions.map(item=>action(item.label,item.condition,item.approach,item.success,item.failure))
 ],ending:index===3};
}

const functionValues={history:{mixed:{titel:'Delat ansvar',signal:'Pröva både övergrepp och motstånd. Lägg inte skuld på någon enbart på grund av släkten.'},imperial:{titel:'Kejserliga anspråk',signal:'Pröva om gamla symboler och rättigheter ger någon makt i dag.'}},passage:{shared:{titel:'Gemensam farled',signal:'Låt flera parter använda och bevaka färdvägen tillsammans.'},exclusive:{titel:'Ensam kontroll över farleden',signal:'En aktör försöker stänga vägen eller bestämma ensam vem som får passera.'}}};
const openingPersonIds={A:['captain','envoy','scholar','pilot'],B:['captain','keeper','surveyor','navigator'],C:['wife','historian','defender','advocate']};

const cells={};
for(const entryId of Object.keys(entries)){
 cells[entryId]={};
 for(const historyKey of Object.keys(functionValues.history)){
  cells[entryId][historyKey]={};
  for(const passageKey of Object.keys(functionValues.passage)){
   cells[entryId][historyKey][passageKey]={};
   for(const realmId of Object.keys(realms)){
    const e=entries[entryId],r=realms[realmId],hist=past[historyKey],way=passage[passageKey],cast=e.people;
    const first=`${e.event} ${hist.contextByEntry[entryId]} ${way.contextByEntry[entryId]} ${r.realmIntro} ska ${r.authority} pröva Handelsförbundets fullmakt.`;
    const background=[first,`Fullmakten ger Handelsförbundets utsända rätt att köpa hamnar och bygga handelsstationer. ${r.proof} ska visa vem som utfärdade den och vad den tillåter. ${hist.effect}`,`${way.costByEntry[entryId]} ${e.clock}`,`${hist.fallback} ${way.fallbackByEntry[entryId]} Rollpersonerna kan påverka utgången genom att begära en öppen prövning, välja vittnen och hålla en kontaktväg öppen.`];
    const openingRead=`${openingReadings[entryId][historyKey][passageKey]} ${realmReadRules[realmId]}`;
    const openingType=entryId==='B'?'camp':'court';
    const openingDescription=entryId==='B'?'En vindskyddad östrand med fast mark ovanför tidvattnet, en smal landstigning och en torr plats för utrustning.':'En mötessal med ett långt bord, bänkar längs väggarna och en separat utgång mot gården.';
    const opening={scene:{plats:'start',personer:openingPersonIds[entryId]},place:{description:openingDescription,use:`första beslutet om ${e.purpose}`,krav:`öppet beslutsbord, synligt vittnesunderlag och en separat utgång för civila`,placeOrder:{baseType:openingType,type:openingType,function:openingType,requirements:['öppet beslutsbord','synligt vittnesunderlag','separat civil utgång'],storyUse:`första beslutet om ${e.purpose}`}},people:cast,read:openingRead,readAloud:openingRead,choice:`Börja med att pröva de historiska anspråken (${hist.name}) eller avgöra vem som får använda vägen (${way.name}). Valet påverkar nästa möte.`,goal:e.assignment,actionId:'opening',actions:[action('Säkra ett öppet första beslut','Varje delegation måste få lägga fram sina belägg.','Be ett vittne från varje delegation tala. Håll samtidigt farleden öppen för civila.','Båda sidor stannar och samma underlag kan granskas.','En part lämnar innan beläggen har granskats. Den andra förbereder ett ensidigt beslut.')]};
    const scenesHistory=[0,1].map((n)=>makeScene(entryId,'history',historyKey,n,r,hist,way,cast));
    const scenesPassage=[2,3].map((n)=>makeScene(entryId,'passage',passageKey,n,r,hist,way,cast));
    const functions={history:{titel:functionValues.history[historyKey].titel,signal:`${hist.name}: ${hist.effect}`,scenes:scenesHistory},passage:{titel:functionValues.passage[passageKey].titel,signal:`${way.name}: ${way.contextByEntry[entryId]}`,scenes:scenesPassage}};
    cells[entryId][historyKey][passageKey][realmId]={package:{titel:e.title,orsak:hist.effect,hot:`${way.contextByEntry[entryId]} ${way.costByEntry[entryId]}`,hook:e.question,mal:e.assignment,utanIngripande:`${hist.fallback} ${way.fallbackByEntry[entryId]}`,avgorande:'Rollpersonerna kan offentliggöra beläggen, låta berörda grupper pröva fullmakten och förhandla om färdvägen. De behöver inte välja en bestämd lösning.',efterspel:[{villkor:'Om parterna sluter ett avtal utan tvång',fojld:'Delegationerna skriver ett gemensamt protokoll och bestämmer när frågan ska prövas igen.'},{villkor:'Om farleden stängs eller flottan ingriper',fojld:'Öarnas invånare kan förlora kontrollen över farleden. Familjer och expeditioner får bära följderna.'}],backgroundParts:background},opening,functions};
   }
  }
 }
}

// Realm is a separate product dimension. Keep the two-axis cell payload at the
// canonical south profile and bind each profile's institution/rule fields via
// the adapter's supported [[field]] syntax.
const south=realms.south;
const realmTokens=[
 [south.culture,'[[cultureName]]'],[south.realmIntro,'[[realmIntro]]'],[south.authority,'[[decisionBody]]'],
 [south.proof,'[[proofRule]]'],[south.place,'[[decisionPlace]]'],[south.rule,'[[authorityRule]]'],
 [south.drag2.gameplay,'[[sceneHistorySupport]]'],[south.drag1.gameplay,'[[scenePassageSupport]]'],[realmReadRules.south,'[[openingRule]]']
].sort((a,b)=>b[0].length-a[0].length);
function bindable(value){
 if(typeof value==='string')return realmTokens.reduce((text,[from,to])=>text.split(from).join(to),value);
 if(Array.isArray(value))return value.map(bindable);
 if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,bindable(item)]));
 return value;
}
for(const entryId of Object.keys(entries))for(const historyKey of Object.keys(functionValues.history))for(const passageKey of Object.keys(functionValues.passage)){
 cells[entryId][historyKey][passageKey]=bindable(cells[entryId][historyKey][passageKey].south);
}

const sourceAnchors={title:'Bortom den sista horisonten',spine:'Gemensam bakgrund / Den stora utvandringen',civilization:'Civilisationen på andra sidan havet',return:'Återkomsten',legacy:'Arvet efter kejsardömet',fleet:'Den nya expeditionen',islands:'Öarna under främmande stjärnor',entryA:'A – De första sändebuden',entryB:'B – Vägen genom den okända oceanen',entryC:'C – De som återvände som främlingar',culture:'page://page_81e435c790308191a20a10ff94bc5f4f'};
const realmProfiles=Object.fromEntries(Object.entries(realms).map(([id,r])=>[id,{cultureName:r.culture,realmIntro:r.realmIntro,openingRule:realmReadRules[id],decisionBody:r.authority,authorityRule:r.rule,proofRule:r.proof,decisionPlace:r.place,sceneHistorySupport:r.drag2.gameplay,scenePassageSupport:r.drag1.gameplay,routeLabel:realmsFixed[id].route,selectedTraits:[r.drag1,r.drag2]}]));

export const sourceCells=Object.entries(cells).flatMap(([cause,historyRows])=>Object.entries(historyRows).flatMap(([history,passageRows])=>Object.keys(passageRows).map(passage=>({cause,history,passage}))));
export const cultureProfiles=realmProfiles;
export default {id:'bortom-sista-horisonten-v1',title:'Bortom den sista horisonten',schema:'optimal-12-function-story/4',randomNames:true,reproducerbarhet:{innehallsversion:'1'},riken:realmProfiles,falt:{historia:''},threadLabels:{history:'Vilken rätt från det gamla kejsardömet ska gälla i dag?',passage:'Vem får använda farleden, och vem får stänga den?'},functionAxesByCause:{A:['history','passage'],B:['history','passage'],C:['history','passage']},functionValues,threadLabelsByCause:Object.fromEntries(Object.entries(entries).map(([id,e])=>[id,{history:e.question,passage:'Vem får använda vägen mellan världarna?'}])),paket:Object.fromEntries(Object.entries(entries).map(([id,e])=>[id,{titel:e.title}])),cellVariants:cells,personer:{},platser:{},handlingar:{},bindningar:[],tidsforlopp:[]};
