// Bortom den sista horisonten · Manusväv v1 · Optimal 1.2.1
// Cell prose is assembled from explicit entry, axis and realm choices. Every
// emitted cell owns its complete background, opening and four playable scenes.
const action=(label,villkor,via,framgang,bakslag)=>({label,villkor,via,stöd:'',framgång:framgang,bakslag});
const person=(roll,mal,krav)=>({kind:'person',roll,mal,krav,statBlock:'commoner'});

const entries={
 A:{title:'De första sändebuden',place:'den östliga kuststaden',question:'Kan människor mötas som jämlikar när de bär olika minnen av samma historia?',
  event:'Ståthållarens kejserliga standar har fått den västra kaptenen att lämna välkomstceremonin.',
  openingLead:'Efter att den västra kaptenen lämnat välkomstceremonin',
  assignment:'Hindra att det första officiella mötet blir upptakten till en konflikt.',
  clock:'Handelsflottan rustar för att följa expeditionen; om den når västkusten först kan även diplomaterna uppfattas som en förtrupp.',
  people:{captain:person('västlig kapten','öppna en fredlig förbindelse utan att utsätta hemlandet för fara','Hon lämnar ceremonin när standaret bärs fram; besättningen är splittrad.'),envoy:person('östlig diplomat','få expeditionen över havet och säkra ett historiskt genombrott','Hans privata fullmakt kräver handelsprivilegier med hänvisning till kejserliga rättigheter.'),scholar:person('ung språkforskare','förstå monumentens språk och bli hörd av båda delegationerna','Hon kan läsa fragment men inte ensam avgöra vad symbolerna betydde.'),pilot:person('västlig styrman','hålla flottan borta från ett framtida angrepp','Han tolkar standar och fullmakt som tecken på att invasionen redan börjat.')},
  locations:['välkomsthallens sigillarkiv','rådets prövningssal','kartkajens täckta magasin','kustens signaltorn'],
  conflicts:['ceremonins hedersprotokoll','överlämningen av den diplomatiska fullmakten','ankomsten av handelsflottans förtrupp','beslutet om vem som möter den annalkande flottan'],
  purpose:'första mötet',actionOne:'Begär att ceremonins föremål och mandat granskas gemensamt',actionTwo:'Skapa en oberoende kanal mellan västra städer och östliga utsända'},
 B:{title:'Vägen genom den okända oceanen',place:'ögruppen under främmande stjärnor',question:'Vem har rätt att öppna en väg mellan världar – och vem får stänga den?',
  event:'Stjärnorna har bytt plats, kompassen visar två riktningar och ett vrak från utvandrarflottan ligger i viken.',
  openingLead:'När stjärnhimlen bytte plats',
  assignment:'Hitta en säker färdväg utan att överlåta öarnas framtid åt handelsflottan.',
  clock:'Östliga förtruppen håller redan en viktig ankarplats, och den större flottan behöver en tillförlitlig rutt över oceanen.',
  people:{captain:person('västlig kapten','föra expeditionen säkert vidare och hålla ett fredligt löfte','Hon behöver öarnas vägvisare men kan inte lova hur östmakten agerar.'),keeper:person('öarnas väktare','skydda ankarplatsen och sitt folks rätt att styra farvattnen','Väktarna hjälper sjöfarare men delar inte ut hela sin navigationskunskap.'),surveyor:person('östlig lantmätare','kartlägga en väg som handelsförbundet kan använda','Förtruppen har tagit kontroll över en viktig ankarplats.'),navigator:person('skeppsnavigatör','hitta en väg som går att återvända genom','Stjärnbilderna och kompassriktningarna skiftar mellan stränderna.')},
  locations:['öarnas kartarkiv','väktarnas prövningssal','ankarplatsens kajmagasin','farledens signalfort'],
  conflicts:['valet mellan två kompassriktningar','förtruppens kontroll över ankarplatsen','en passage som skiljer två bosättningar åt','handelsflottans försök att följa en okänd rutt'],
  purpose:'färdvägen',actionOne:'Pröva en passage med öarnas vägvisare och expeditionens egna mätningar',actionTwo:'Förhandla om en gemensamt bevakad ankarplats'},
 C:{title:'De som återvände som främlingar',place:'den västra kuststaden',question:'Kan ett folk försvara sig utan att göra historien till ett vapen mot andra?',
  event:'Stadsrådet har gripit återvändande sjöfarare, däribland en kvinna och hennes östliga make.',
  openingLead:'Efter att stadsrådet gripit de återvändande sjöfararna',
  assignment:'Skydda paret och deras vittnesmål innan ett förebyggande angrepp blir en krigsorder.',
  clock:'Handelsflottan närmar sig medan kustförsvaret förbereder ett anfall mot de främmande skeppen.',
  people:{wife:person('återvändande sjöfarare','bygga ett gemensamt liv och få sin egen resa prövad','Rådet anklagar besättningen för att ha avslöjat vägen över havet.'),historian:person('östlig historiker','visa vad familjearkivet säger utan att förneka det gamla förtrycket','Hans släkt tjänade kejsardömet, men dokumenten visar också människor som bröt med dess makt.'),defender:person('västlig försvarsledare','skydda självständigheten och hindra ett överraskningsangrepp','Hans förebyggande mobilisering kan utlösa kriget han fruktar.'),advocate:person('kontaktförespråkare','öppna förbindelser utan att lämna kuststaden oskyddad','Den växande isolationsrörelsen vill stänga varje väg österut.')},
  locations:['rådets bevisarkiv','stadens prövningssal','kustförsvarets kajmagasin','hamnens signalfort'],
  conflicts:['förhöret av de gripna sjöfararna','öppnandet av familjearkivets låsta handlingar','mobiliseringen vid kustförsvaret','mötet med den annalkande handelsflottan'],
  purpose:'parets vittnesmål',actionOne:'Skydda vittnet och pröva arkivhandlingarna inför öppna vittnen',actionTwo:'Förhandla fram en kontaktlinje innan kustförsvaret öppnar eld'}
};

const past={
 mixed:{name:'Delat ansvar',question:'Vad visar den olikartade arvsberättelsen?',
  openingClause:'arkiv och vittnen kan visa både tidigare tjänst hos kejsardömet och människor som hjälpte andra att fly',
  openingByEntry:{
   A:'kan vittnen visa varför samma kejserliga symbol väcker ära hos några och minnen av förtryck hos andra',
   B:'kan vraket och monumentets inskrift kasta ljus över kejsardömets förtryck och utvandringen',
   C:'visar familjearkivet både tidigare tjänst hos kejsardömet och människor som hjälpte andra att fly'},
  claim:'Utvandringen började som motstånd mot ett imperium byggt på tvångsarbete och hård beskattning.',
  turn:'Arkiv och vittnen kan visa att några ledare tidigare tjänade kejsardömet medan andra hjälpte människor att fly.',
  effect:'Berättelsen måste skilja mellan en persons handling, ett ärvt namn och ett nutida politiskt krav.',
  choice:'Lägg fram ett gemensamt vittnesprotokoll där både övergrepp och avhopp dokumenteras.',
  fallback:'Om beläggen inte prövas får den starkaste parten ensam bestämma hur historien tolkas.'},
 imperial:{name:'Kejserliga anspråk',question:'Vad innebär de kvarvarande symbolerna och rättigheterna?',
  openingClause:'kejsardömets symboler ger handelsförbundet ett anspråk på hamnar och egendom',
  openingByEntry:{
   A:'åberopar handelsförbundet gamla hamnrättigheter i sin privata fullmakt',
   B:'bär monumentet kejsardömets symboler som östliga furstehus nu använder i sina anspråk',
   C:'gör historikerns släktnamn att hans familj får bära skuld för kejsardömets övergrepp'},
  claim:'Östliga härskare använder kejsardömets symboler och några gör anspråk på historiska territorier.',
  turn:'Handelsförbundets fullmakt hävdar att väst grundades med kejserlig egendom och därför står i skuld.',
  effect:'Fullmaktens gräns måste prövas mot dagens avtal innan ett historiskt anspråk blir nutida rätt.',
  choice:'Kräv att fullmaktens omfattning styrks separat från dagens handelsavtal.',
  fallback:'Om fullmakten inte prövas kan ett gammalt anspråk behandlas som nutida rätt.'}
};

const passage={
 shared:{name:'Gemensamt farvatten',question:'Vem ska kunna använda vägen?',
  openingClause:'öarnas väktare kan visa en gemensamt bevakad rutt utan att lämna ut all sin navigationskunskap',
  openingByEntry:{
   A:'kan de oberoende städerna öppna direkta förbindelser utan att ge handelshusen ensam rådighet',
   B:'erbjuder öarnas väktare en gemensamt bevakad rutt men håller sin fullständiga navigationskunskap hemlig',
   C:'kan kontaktförespråkarna öppna en samtalslinje innan kustförsvaret angriper'},
  fact:'Öarnas stjärnor och kompasser följer inte vanlig geografi; deras invånare har lärt sig säkra passager.',
  effect:'Öarnas väktare kan visa en gemensamt bevakad rutt, men vill inte lämna ut all sin navigationskunskap.',
  cost:'Delad kontroll kräver tid, vittnen och att handelsflottan väntar utanför ankarplatsen.',
  fallback:'Om förhandlingarna misslyckas kan väktarna stänga rutten och skilja familjer åt.'},
 exclusive:{name:'Stängd eller förvärvad passage',question:'Vem kan stänga eller befästa vägen?',
  openingClause:'den östliga förtruppen får ensam kontroll över ankarplatsen innan handelsflottan anländer',
  openingByEntry:{
   A:'ger den privata fullmakten handelsförbundet rätt att förvärva hamnar och handelsstationer',
   B:'håller den östliga förtruppen ankarplatsen medan handelsflottan söker en väg över havet',
   C:'förbereder kustförsvaret ett anfall som kan stänga farleden före handelsflottans ankomst'},
  fact:'En kontrollerad ankarplats och en tillförlitlig rutt kan avgöra om handelsflottan når den västra kontinenten.',
  effect:'Den som tar ankarplatsen kan styra kontakten mellan världarna.',
  cost:'En stängd passage kan isolera samhällen och göra expeditionens återresa omöjlig.',
  fallback:'Om ankarplatsen tas i besittning kan en ensam makt styra kontakten mellan världarna.'}
};

const realms={
 south:{culture:'Sydrikena',realmPhrase:'Sydrikena',realmIntro:'I Sydrikena',firstRule:'I Sydrikena måste furstens palatsråd och handelspatronerna godkänna mandatet; motförseglade kontrakt och hamnens bokföring väger tyngre än rykten.',authority:'furstens palatsråd och handelspatroner',proof:'motförseglade kontrakt och hamnens bokföring',place:'palatsrådet vid basarens lastgård',rule:'Ett avtal måste bära två handelshus sigill; ett rykte räcker inte för att överföra hamnrätt.',drag1:{category:'Makt och samhällsstruktur',trait:'rikedom och inflytande legitimerar makt',gameplay:'Kalla handelspatronerna till råd; utan deras motförsegling kan ingen ge bort ankarplatsen.'},drag2:{category:'Lag, rättvisa och sociala relationer',trait:'skriftlig lag och kontrakt',gameplay:'Jämför fullmaktens ordalydelse med hamnens bokförda avtal.'}},
 heartlands:{culture:'Hjärtlanden',realmPhrase:'Hjärtlanden',realmIntro:'I Hjärtlanden',firstRule:'I Hjärtlanden prövar kronans fogde mandatet mot stadgan; sigillbrev och två namngivna vittnen styrker vem som fått fullmakt.',authority:'kronans fogde och stadens stadgeråd',proof:'sigillbrev och två namngivna vittnen',place:'stadens lagkammare vid marknadstorget',rule:'Rikslag och kungliga stadgor styr prövningen; en furste kan inte ensam ändra dem.',drag1:{category:'Makt och samhällsstruktur',trait:'börd och lag samt kröning',gameplay:'Fogden kan pausa flottans privata fullmakt tills stadgan prövats.'},drag2:{category:'Lag, rättvisa och sociala relationer',trait:'sigillbrev och rikslag',gameplay:'Två namngivna vittnen måste styrka att fullmakten gäller den aktuella hamnen.'}},
 north:{culture:'Nordlanden',realmPhrase:'Nordlanden',realmIntro:'I Nordlanden',firstRule:'Vid tinget i Nordlanden måste grannarna erkänna anspråket; en ed inför bosättningen väger tyngre än ett främmande släktregister.',authority:'tinget och bosättningens erkända talman',proof:'egen ed inför grannar och öppet vittnesmål',place:'tingplatsen kring en gemensam härd',rule:'Tinget erkänner inget anspråk som den berörda bosättningen inte hört och prövat.',drag1:{category:'Makt och samhällsstruktur',trait:'förtroende och duglighet erkänns vid ting',gameplay:'Talmannen öppnar prövningen men grannarna avgör om mandatet erkänns.'},drag2:{category:'Lag, rättvisa och sociala relationer',trait:'sedvanerätt och muntlig ed',gameplay:'Vittnet avlägger egen ed inför grannarna; en medförd skrivelse räcker inte ensam.'}},
 elves:{culture:'Alviska',realmPhrase:'de alviska husen',realmIntro:'I de alviska husen',firstRule:'I de alviska husen krävs äldsterådets rådslag och minnesvittnen; en ensam regent kan inte binda farleden.',authority:'husets äldsteråd och minnesvittnen',proof:'bevittnad minnesrit i husets arkiv',place:'minnesrådets trädgård vid det öppna arkivet',rule:'Ett rådslag måste pröva både kontinuitet och levande vittnen; en ensam regent kan inte binda huset.',drag1:{category:'Makt och samhällsstruktur',trait:'kunskap och kontinuitet bär legitimitet',gameplay:'Äldsterådet kallar minnesvittnen innan en passage får upplåtas.'},drag2:{category:'Religion och mytologi',trait:'månriter och minneslundar',gameplay:'En bevittnad minnesrit daterar vem som först anförtrodde farleden åt väktarna.'}},
 orcs:{culture:'Orchiska',realmPhrase:'de orchiska klanerna',realmIntro:'I de orchiska klanerna',firstRule:'I de orchiska klanerna krävs klanrådets erkännande och två oberoende vittneseder; en överhövding kan inte binda klanerna ensam.',authority:'klanrådet med stöd av berörda klaner',proof:'två oberoende klanmedlemmars vittnesed',place:'klanrådets fästhall vid bytesplatsen',rule:'Överhövdingen kan inte binda klanerna utan ett uttryckligt rådserkännande.',drag1:{category:'Makt och samhällsstruktur',trait:'klanernas stöd och erkännande',gameplay:'Varje berörd klan skickar vittne innan ankarplatsen får överlåtas.'},drag2:{category:'Kulturella värderingar och konflikter',trait:'lojalitet och handlingskraft; svek mot klanen är tabu',gameplay:'Två klanvittnen kan var för sig bekräfta eller bestrida rådets avtal.'}},
 dwarves:{culture:'Dvärgiska',realmPhrase:'de dvärgiska hallarna',realmIntro:'I de dvärgiska hallarna',firstRule:'I de dvärgiska hallarna måste runmästaren pröva ättens rätt mot ristningen; den ger ingen automatisk rätt över marken ovan jord.',authority:'runmästaren, hallväktarna och ättens råd',proof:'runristad ed och hallens skuldregister',place:'runhallen vid bergapassagens port',rule:'Ristningen binder bara de namngivna ätterna och ger ingen automatisk rätt ovan jord.',drag1:{category:'Makt och samhällsstruktur',trait:'arv och tradition samt ättens arvsrätt',gameplay:'Ättens råd måste bekräfta vem som förvaltar passagen innan porten öppnas.'},drag2:{category:'Lag, rättvisa och sociala relationer',trait:'runristad ed och skuldpost',gameplay:'Runmästaren kan visa om fullmakten innebär en skuld eller en rättighet.'}}
};

const realmReadRules={
 south:'I Sydrikena måste hamnanspråket styrkas med sigill från två handelshus och hamnens bokföring',
 heartlands:'I Hjärtlanden prövas fullmakten mot rikslag och två namngivna vittnen',
 north:'Vid Nordlandens ting krävs grannarnas ed innan någon får lova fri passage',
 elves:'I de alviska husen krävs minnesvittnen innan farleden anförtros främmande skepp',
 orcs:'I de orchiska klanerna måste rådet och berörda klaner erkänna beslutet',
 dwarves:'En runristad ed kan ge färdrätt genom passagen men ger ingen automatisk rätt till marken ovan jord'
};

const openingReadings={
 A:{
  mixed:{shared:'Ståthållarens standar får den västra kaptenen att lämna välkomstceremonin. Symbolen väcker både minnen av kejsardömets förtryck och berättelser om människor som bröt med det. Oberoende städer kan öppna en direkt förbindelse utan att ge handelsförbundet ensam rådighet över hamnarna.',exclusive:'Ståthållarens standar får den västra kaptenen att lämna välkomstceremonin. Symbolen väcker både minnen av kejsardömets förtryck och berättelser om människor som bröt med det. Handelsförbundets privata fullmakt kan ge förbundet rätt att förvärva hamnar och handelsstationer.'},
  imperial:{shared:'Ståthållarens standar får den västra kaptenen att lämna välkomstceremonin. Handelsförbundet åberopar kejsardömets symboler för anspråk på hamnar och egendom. Oberoende städer kan öppna en direkt förbindelse utan att ge handelsförbundet ensam rådighet över hamnarna.',exclusive:'Ståthållarens standar får den västra kaptenen att lämna välkomstceremonin. Handelsförbundet åberopar kejsardömets symboler för anspråk på hamnar och egendom. Dess privata fullmakt kan ge förbundet rätt att förvärva hamnar och handelsstationer.'}
 },
 B:{
  mixed:{shared:'Stjärnorna har bytt plats och utvandrarflottans vrak ligger i viken. Monumentet påminner om ett kejsardöme som vissa minns som storhet och andra som förtryck. Öarnas väktare erbjuder en gemensamt bevakad färdväg men håller sin fullständiga navigationskunskap hemlig.',exclusive:'Stjärnorna har bytt plats och utvandrarflottans vrak ligger i viken. Monumentet påminner om ett kejsardöme som vissa minns som storhet och andra som förtryck. Den östliga förtruppen håller ankarplatsen medan handelsflottan söker en väg över havet.'},
  imperial:{shared:'Stjärnorna har bytt plats och utvandrarflottans vrak ligger i viken. Monumentet bär kejsardömets symboler, som östliga furstehus åberopar för sina anspråk på historiska territorier. Öarnas väktare erbjuder en gemensamt bevakad färdväg men håller sin fullständiga navigationskunskap hemlig.',exclusive:'Stjärnorna har bytt plats och utvandrarflottans vrak ligger i viken. Monumentet bär kejsardömets symboler, som östliga furstehus åberopar för sina anspråk på historiska territorier. Den östliga förtruppen håller ankarplatsen medan handelsflottan söker en väg över havet.'}
 },
 C:{
  mixed:{shared:'Stadsrådet har gripit de återvändande sjöfararna. Familjearkivet visar att några utvandringsledare först tjänade kejsardömet, medan andra hjälpte människor att fly. Kontaktförespråkarna försöker hålla en samtalslinje öppen innan kustförsvaret angriper.',exclusive:'Stadsrådet har gripit de återvändande sjöfararna. Familjearkivet visar att några utvandringsledare först tjänade kejsardömet, medan andra hjälpte människor att fly. Kustförsvaret förbereder ett anfall som kan stänga farleden innan handelsflottan anländer.'},
  imperial:{shared:'Stadsrådet har gripit de återvändande sjöfararna. Historikerns släktnamn används för att göra hans familj ansvarig för kejsardömets övergrepp. Kontaktförespråkarna försöker hålla en samtalslinje öppen innan kustförsvaret angriper.',exclusive:'Stadsrådet har gripit de återvändande sjöfararna. Historikerns släktnamn används för att göra hans familj ansvarig för kejsardömets övergrepp. Kustförsvaret förbereder ett anfall som kan stänga farleden innan handelsflottan anländer.'}
 }
};

// Text in these two invented profiles is visibly marked as writer proposals in
// the accompanying YAML; it never replaces the manuscript's historical facts.
const realmsFixed={south:{decision:'Rådets förseglade kontrakt',route:'hamnens loggbok'},heartlands:{decision:'Fogdens sigillprövning',route:'stadgans vittnesrad'},north:{decision:'Tingets öppna ed',route:'grannarnas ruttminne'},elves:{decision:'Minnesrådets vittnesrit',route:'stjärnkartans daterade minne'},orcs:{decision:'Klanrådets gemensamma ed',route:'väktarnas överlämningssång'},dwarves:{decision:'Runmästarens skuldgranskning',route:'hallens ristade färdregister'}};

function makeScene(entryId,axis,key,index,r,history,way,cast){
 const e=entries[entryId],location=e.locations[index],conflict=e.conflicts[index];
 const isHistory=axis==='history';
 const type=isHistory?(index===0?'archive':'court'):(index===2?'warehouse':'fortress');
 const description={archive:'Ett torrt arkivrum med hyllor längs väggarna, en läspulpet och ett låsbart dokumentfack.',court:'En rådssal med ett långt bord, bänkar längs väggarna och en separat dörr mot gården.',warehouse:'Ett täckt kajmagasin med lastluckor mot vattnet, förtöjningspålar och fri golvyta för kartor.',fortress:'En låg kustbefästning med signalplattform, skyddad trappa och utsikt över farleden.'}[type];
 const signal=isHistory?history.effect:way.effect;
 const people=Object.keys(cast);
 const requirement=isHistory?'ett granskningsbord, två vittnesplatser och ett låsbart dokumentfack':'en skyddad kaj, två tydliga ruttmarkörer och fri väg för civil trafik';
 const situation=isHistory?`${conflict}: ${history.turn} ${r.rule}`:`${conflict}: ${way.fact} ${way.cost}`;
 const read=isHistory
  ? index===0
   ? `På ${location} prövas den historiska bakgrunden. ${history.claim} ${history.turn}`
   : `Vid ${location} granskas följderna av de historiska anspråken. ${history.effect} ${r.rule}`
  : index===2
   ? `Vid ${location} måste sjöfararna finna en väg genom farvattnen. ${way.fact} ${way.effect}`
   : `Vid ${location} prövas vem som får använda eller stänga farleden. ${way.cost} ${way.fallback}`;
 const support=isHistory
  ? `${signal} ${r.rule} ${r.drag2.gameplay} ${history.fallback}`
  : `${signal} ${r.drag1.gameplay} ${way.fallback}`;
 return {place:{description,use:isHistory?'prövning av historiskt mandat':'kontroll av farled och ankarplats',krav:requirement,placeOrder:{baseType:type,type,function:type,requirements:[requirement],storyUse:isHistory?'prövning av mandat':'farledskontroll'}},people,read,support,actions:[
  action(isHistory?e.actionOne:e.actionTwo,`Ett vittne eller en handling måste kunna granskas; ${r.proof} är tillgängligt.`,`Låt parterna lägga fram var sitt belägg inför ${r.authority}.`,`Beslutet skjuts upp till öppen prövning och båda delegationerna får samma protokoll.`,`Motparten hävdar att rollpersonerna valt sida och vägrar lämna över nästa handling.`),
  action(isHistory?e.actionTwo:e.actionOne,`Den andra parten måste få svara innan en bindande åtgärd vidtas.`,`Skapa en bevakad förhandling och skriv ned vad varje sida faktiskt går med på.`,`Ett begränsat avtal görs möjligt utan att någon gammal rätt erkänns automatiskt.`,`Förhandlingen drar ut på tiden och den annalkande flottan får ett försprång.`)
 ],ending:index===3};
}

const functionValues={history:{mixed:{titel:'Delat ansvar',signal:'Historiska belägg prövas utan att förneka förtrycket eller göra skuld ärftlig.'},imperial:{titel:'Kejserliga anspråk',signal:'Ett nutida mandat åberopar kejserliga symboler, territorier eller egendom.'}},passage:{shared:{titel:'Gemensam farled',signal:'Öarnas invånare och båda delegationerna förhandlar om en bevakad färdväg.'},exclusive:{titel:'Stängd eller förvärvad passage',signal:'En aktör försöker stänga, befästa eller ensam kontrollera farleden.'}}};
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
    const first=`${e.event} ${hist.claim} ${way.fact} ${r.realmIntro} ska ${r.authority} pröva mandatet; ${r.proof} ska styrka vem som fått fullmakt.`;
    const background=[first,`${hist.turn} ${hist.effect}`,`${way.effect} ${way.cost} ${e.clock}`,`${hist.fallback} ${way.fallback} Rollpersonerna kan ändå nå ett avgörande genom öppen prövning, valda vittnen och en fungerande kontaktväg.`];
    const openingRead=`${openingReadings[entryId][historyKey][passageKey]} ${realmReadRules[realmId]}.`;
    const openingType=entryId==='B'?'camp':'court';
    const openingDescription=entryId==='B'?'En vindskyddad östrand med fast mark ovanför tidvattnet, en smal landstigning och en torr plats för utrustning.':'En mötessal med ett långt bord, bänkar längs väggarna och en separat utgång mot gården.';
    const opening={scene:{plats:'start',personer:openingPersonIds[entryId]},place:{description:openingDescription,use:`första beslutet om ${e.purpose}`,krav:`öppet beslutsbord, synligt vittnesunderlag och en separat utgång för civila`,placeOrder:{baseType:openingType,type:openingType,function:openingType,requirements:['öppet beslutsbord','synligt vittnesunderlag','separat civil utgång'],storyUse:`första beslutet om ${e.purpose}`}},people:cast,read:openingRead,readAloud:openingRead,choice:`Välj om ni först prövar arvet (${hist.name}) eller säkrar vägen (${way.name}); båda besluten påverkar nästa möte.`,goal:e.assignment,actionId:'opening',actions:[action('Säkra ett öppet första beslut',`${r.authority} måste kunna höra båda sidorna.`,`Begär ett vittne från varje delegation och håll farledens civila passage fri.`,`Första beslutet blir prövbart och delegaterna stannar vid bordet.`,`En part lämnar innan underlaget säkrats och den andra förbereder ett ensidigt drag.`)]};
    const scenesHistory=[0,1].map((n)=>makeScene(entryId,'history',historyKey,n,r,hist,way,cast));
    const scenesPassage=[2,3].map((n)=>makeScene(entryId,'passage',passageKey,n,r,hist,way,cast));
    const functions={history:{titel:functionValues.history[historyKey].titel,signal:`${hist.name}: ${hist.effect}`,scenes:scenesHistory},passage:{titel:functionValues.passage[passageKey].titel,signal:`${way.name}: ${way.effect}`,scenes:scenesPassage}};
    cells[entryId][historyKey][passageKey][realmId]={package:{titel:e.title,orsak:hist.turn,hot:way.fact,hook:e.question,mal:e.assignment,utanIngripande:`${hist.fallback} ${way.fallback}`,avgorande:`Rollpersonerna kan offentliggöra underlaget, få ett lokalt mandat och säkra eller avstå från en passage; ingen viss lösning krävs.`,efterspel:[{villkor:'Om ett avtal sluts utan tvång',fojld:'Delegationerna lämnar ett gemensamt protokoll och en tid för ny prövning.'},{villkor:'Om farleden stängs eller flottan ingriper',fojld:'Öarna behåller eller förlorar kontrollen, medan familjer och expeditioner får bära följden.'}],backgroundParts:background},opening,functions};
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
export default {id:'bortom-sista-horisonten-v1',title:'Bortom den sista horisonten',schema:'optimal-12-function-story/4',randomNames:true,reproducerbarhet:{innehallsversion:'1'},riken:realmProfiles,falt:{historia:''},threadLabels:{history:'Vilken historisk tolkning får bära dagens beslut?',passage:'Vem kontrollerar förbindelsen mellan kontinenterna?'},functionAxesByCause:{A:['history','passage'],B:['history','passage'],C:['history','passage']},functionValues,threadLabelsByCause:Object.fromEntries(Object.entries(entries).map(([id,e])=>[id,{history:e.question,passage:'Kontroll över en väg formar vem som kan handla, återvända eller stänga kontakten.'}])),paket:Object.fromEntries(Object.entries(entries).map(([id,e])=>[id,{titel:e.title}])),cellVariants:cells,personer:{},platser:{},handlingar:{},bindningar:[],tidsforlopp:[]};
