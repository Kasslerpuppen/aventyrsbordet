// Bortom den sista horisonten · Manusväv v1 · Optimal 1.2.1
// Cell prose is assembled from explicit entry, axis and realm choices. Every
// emitted cell owns its complete background, opening and four playable scenes.
const action=(label,villkor,via,framgang,bakslag)=>({label,villkor,via,stöd:'',framgång:framgang,bakslag});
const person=(roll,mal,krav)=>({kind:'person',roll,mal,krav,statBlock:'commoner'});

const entries={
 A:{title:'De första sändebuden',place:'den östliga kuststaden',question:'Kan människor mötas som jämlikar när de bär olika minnen av samma historia?',
  event:'Ståthållarens kejserliga standar har fått den västra kaptenen att lämna välkomstceremonin.',
  assignment:'Hindra att det första officiella mötet blir upptakten till en konflikt.',
  people:{captain:person('västlig kapten','öppna en fredlig förbindelse utan att utsätta hemlandet för fara','Hon lämnar ceremonin när standaret bärs fram; besättningen är splittrad.'),envoy:person('östlig diplomat','få expeditionen över havet och säkra ett historiskt genombrott','Hans privata fullmakt kräver handelsprivilegier med hänvisning till kejserliga rättigheter.'),scholar:person('ung språkforskare','förstå monumentens språk och bli hörd av båda delegationerna','Hon kan läsa fragment men inte ensam avgöra vad symbolerna betydde.'),pilot:person('västlig styrman','hålla flottan borta från ett framtida angrepp','Han tolkar standar och fullmakt som tecken på att invasionen redan börjat.')},
  locations:['välkomsthallens sigillgalleri','expeditionens kartkaj','västra huvudstadens minneshall','kustens signaltorn'],
  conflicts:['ceremonins hedersprotokoll','överlämningen av den diplomatiska fullmakten','ankomsten av handelsflottans förtrupp','beslutet om vem som möter den annalkande flottan'],
  purpose:'första mötet',actionOne:'Begär att ceremonins föremål och mandat granskas gemensamt',actionTwo:'Skapa en oberoende kanal mellan västra städer och östliga utsända'},
 B:{title:'Vägen genom den okända oceanen',place:'ögruppen under främmande stjärnor',question:'Vem har rätt att öppna en väg mellan världar – och vem får stänga den?',
  event:'Stjärnorna har bytt plats, kompassen visar två riktningar och ett vrak från utvandrarflottan ligger i viken.',
  assignment:'Hitta en säker färdväg utan att överlåta öarnas framtid åt handelsflottan.',
  people:{captain:person('västlig kapten','föra expeditionen säkert vidare och hålla ett fredligt löfte','Hon behöver öarnas vägvisare men kan inte lova hur östmakten agerar.'),keeper:person('öarnas väktare','skydda ankarplatsen och sitt folks rätt att styra farvattnen','Väktarna hjälper sjöfarare men delar inte ut hela sin navigationskunskap.'),surveyor:person('östlig lantmätare','kartlägga en väg som handelsförbundet kan använda','Förtruppen har tagit kontroll över en viktig ankarplats.'),navigator:person('skeppsnavigatör','hitta en väg som går att återvända genom','Stjärnbilderna och kompassriktningarna skiftar mellan stränderna.')},
  locations:['den främmande stjärnans strand','vrakets skyddade vik','monumentets skuggkammare','öarnas gemensamma ankarplats'],
  conflicts:['valet mellan två kompassriktningar','förtruppens kontroll över ankarplatsen','en passage som skiljer två bosättningar åt','handelsflottans försök att följa en okänd rutt'],
  purpose:'färdvägen',actionOne:'Pröva en passage med öarnas vägvisare och expeditionens egna mätningar',actionTwo:'Förhandla om en gemensamt bevakad ankarplats'},
 C:{title:'De som återvände som främlingar',place:'den västra kuststaden',question:'Kan ett folk försvara sig utan att göra historien till ett vapen mot andra?',
  event:'Stadsrådet har gripit återvändande sjöfarare, däribland en kvinna och hennes östliga make.',
  assignment:'Skydda paret och deras vittnesmål innan ett förebyggande angrepp blir en krigsorder.',
  people:{wife:person('återvändande sjöfarare','bygga ett gemensamt liv och få sin egen resa prövad','Rådet anklagar besättningen för att ha avslöjat vägen över havet.'),historian:person('östlig historiker','visa vad familjearkivet säger utan att förneka det gamla förtrycket','Hans släkt tjänade kejsardömet, men dokumenten visar också människor som bröt med dess makt.'),defender:person('västlig försvarsledare','skydda självständigheten och hindra ett överraskningsangrepp','Hans förebyggande mobilisering kan utlösa kriget han fruktar.'),advocate:person('kontaktförespråkare','öppna förbindelser utan att lämna kuststaden oskyddad','Den växande isolationsrörelsen vill stänga varje väg österut.')},
  locations:['rådets förvarshall','familjearkivets läsesal','kustförsvarets signaltorn','hamnens möteskaj'],
  conflicts:['förhöret av de gripna sjöfararna','öppnandet av familjearkivets låsta handlingar','mobiliseringen vid kustförsvaret','mötet med den annalkande handelsflottan'],
  purpose:'parets vittnesmål',actionOne:'Skydda vittnet och pröva arkivhandlingarna inför öppna vittnen',actionTwo:'Förhandla fram en kontaktlinje innan kustförsvaret öppnar eld'}
};

const past={
 mixed:{name:'Delat ansvar',question:'Vad visar den olikartade arvsberättelsen?',
  claim:'Utvandringen började som motstånd mot ett imperium byggt på tvångsarbete och hård beskattning.',
  turn:'Arkiv och vittnen kan visa att några ledare tidigare tjänade kejsardömet medan andra hjälpte människor att fly.',
  effect:'Skilj mellan en persons handling, ett ärvt namn och ett nutida politiskt krav.',
  choice:'Lägg fram ett gemensamt vittnesprotokoll där både övergrepp och avhopp dokumenteras.',
  fallback:'Om handlingarna inte prövas får den starkaste sidan ensam bestämma vilken historia som räknas.'},
 imperial:{name:'Kejserliga anspråk',question:'Vad innebär de kvarvarande symbolerna och rättigheterna?',
  claim:'Östliga härskare använder kejsardömets symboler och några gör anspråk på historiska territorier.',
  turn:'Handelsförbundets fullmakt hävdar att väst grundades med kejserlig egendom och därför står i skuld.',
  effect:'Pröva om en symbol, släktlinje eller gammal rätt faktiskt ger mandat att bestämma över andra.',
  choice:'Kräv att fullmaktens omfattning styrks separat från dagens handelsavtal.',
  fallback:'Om anspråket behandlas som självklar rätt omvandlas historiskt arv till nutida tvång.'}
};

const passage={
 shared:{name:'Gemensamt farvatten',question:'Vem ska kunna använda vägen?',
  fact:'Öarnas stjärnor och kompasser följer inte vanlig geografi; deras invånare har lärt sig säkra passager.',
  effect:'Dela färdplanen under väktarnas tillsyn och låt varje passage prövas med lokala vägvisare.',
  cost:'Delad kontroll kräver tid, vittnen och att handelsflottan väntar utanför ankarplatsen.',
  fallback:'Om en gemensam ordning inte byggs kan öarna stänga rutten och skilja familjer åt.'},
 exclusive:{name:'Stängd eller förvärvad passage',question:'Vem kan stänga eller befästa vägen?',
  fact:'En kontrollerad ankarplats och en tillförlitlig rutt kan avgöra om handelsflottan når den västra kontinenten.',
  effect:'Säkra väktarnas rätt att spärra farleden eller ta bort ett monopol innan fler skepp kommer.',
  cost:'En stängd passage kan isolera samhällen och göra expeditionens återresa omöjlig.',
  fallback:'Om flottan tar ankarplatsen kan en ensam makt styra kontakten mellan världarna.'}
};

const realms={
 south:{culture:'Sydrikena',authority:'furstens palatsråd och handelspatroner',proof:'motförseglade kontrakt och hamnens bokföring',place:'ett palatsråd vid basarens lastgård',rule:'Ett avtal måste bära två handelshus sigill; ett rykte räcker inte för att överföra hamnrätt.',drag1:{category:'Makt och samhällsstruktur',trait:'rikedom och inflytande legitimerar makt',gameplay:'Kalla handelspatronerna till råd; utan deras motförsegling kan ingen ge bort ankarplatsen.'},drag2:{category:'Lag, rättvisa och sociala relationer',trait:'skriftlig lag och kontrakt',gameplay:'Jämför fullmaktens ordalydelse med hamnens bokförda avtal.'}},
 heartlands:{culture:'Hjärtlanden',authority:'kronans fogde ja stadens stadgeråd',proof:'sigillbrev och två namngivna vittnen',place:'stadens lagkammare vid marknadstorget',rule:'Rikslag och kungliga stadgor styr prövningen; en furste kan inte ensam ändra dem.',drag1:{category:'Makt och samhällsstruktur',trait:'börd och lag samt kröning',gameplay:'Fogden kan pausa flottans privata fullmakt tills stadgan prövats.'},drag2:{category:'Lag, rättvisa och sociala relationer',trait:'sigillbrev och rikslag',gameplay:'Två namngivna vittnen måste styrka att fullmakten gäller den aktuella hamnen.'}},
 north:{culture:'Nordlanden',authority:'tinget och bosättningens erkända talman',proof:'egen ed inför grannar och öppet vittnesmål',place:'tingplatsen kring en gemensam härd',rule:'Tinget erkänner inget anspråk som den berörda bosättningen inte hört och prövat.',drag1:{category:'Makt och samhällsstruktur',trait:'förtroende och duglighet erkänns vid ting',gameplay:'Talmannen öppnar prövningen men grannarna avgör om mandatet erkänns.'},drag2:{category:'Lag, rättvisa och sociala relationer',trait:'sedvanerätt och muntlig ed',gameplay:'Vittnet avlägger egen ed inför grannarna; en medförd skrivelse räcker inte ensam.'}},
 elves:{culture:'Alviska',authority:'husets äldsteråd och minnesvittnen',proof:'bevittnad minnesrit i husets arkiv',place:'minnesrådets trädgård vid det öppna arkivet',rule:'Ett rådslag måste pröva både kontinuitet och levande vittnen; en ensam regent kan inte binda huset.',drag1:{category:'Makt och samhällsstruktur',trait:'kunskap och kontinuitet bär legitimitet',gameplay:'Äldsterådet kallar minnesvittnen innan en passage får upplåtas.'},drag2:{category:'Religion och mytologi',trait:'månriter och minneslundar',gameplay:'En bevittnad minnesrit daterar vem som först anförtrodde farleden åt väktarna.'}},
 orcs:{culture:'Orchiska',authority:'klanrådet och klanernas erkännande',proof:'två oberoende klanmedlemmars vittnesed',place:'klanrådets fästhall vid bytesplatsen',rule:'Överhövdingen kan inte binda klanerna utan ett uttryckligt rådserkännande.',drag1:{category:'Makt och samhällsstruktur',trait:'klanernas stöd och erkännande',gameplay:'Varje berörd klan skickar vittne innan ankarplatsen får överlåtas.'},drag2:{category:'Kulturella värderingar och konflikter',trait:'lojalitet och handlingskraft; svek mot klanen är tabu',gameplay:'Två klanvittnen kan var för sig bekräfta eller bestrida rådets avtal.'}},
 dwarves:{culture:'Dvärgiska',authority:'runmästaren, hallväktarna och ättens råd',proof:'runristad ed och hallens skuldregister',place:'runhallen vid bergapassagens port',rule:'Hallens ristning binder de namngivna ätterna men ger ingen automatisk rätt ovan jord.',drag1:{category:'Makt och samhällsstruktur',trait:'arv och tradition samt ättens arvsrätt',gameplay:'Ättens råd måste bekräfta vem som förvaltar passagen innan porten öppnas.'},drag2:{category:'Lag, rättvisa och sociala relationer',trait:'runristad ed och skuldpost',gameplay:'Runmästaren kan visa om fullmakten innebär en skuld eller en rättighet.'}}
};

// Text in these two invented profiles is visibly marked as writer proposals in
// the accompanying YAML; it never replaces the manuscript's historical facts.
const realmsFixed={south:{decision:'Rådets förseglade kontrakt',route:'hamnens loggbok'},heartlands:{decision:'Fogdens sigillprövning',route:'stadgans vittnesrad'},north:{decision:'Tingets öppna ed',route:'grannarnas ruttminne'},elves:{decision:'Minnesrådets vittnesrit',route:'stjärnkartans daterade minne'},orcs:{decision:'Klanrådets gemensamma ed',route:'väktarnas överlämningssång'},dwarves:{decision:'Runmästarens skuldgranskning',route:'hallens ristade färdregister'}};

function makeScene(entryId,axis,key,index,r,history,way,cast){
 const e=entries[entryId],location=e.locations[index],conflict=e.conflicts[index];
 const isHistory=axis==='history';
 const type=isHistory?(index===0?'archive':'court'):(index===2?'warehouse':'fortress');
 const signal=isHistory?history.effect:way.effect;
 const people=Object.keys(cast);
 const requirement=isHistory?'ett granskningsbord, två vittnesplatser och ett låsbart dokumentfack':'en skyddad kaj, två tydliga ruttmarkörer och fri väg för civil trafik';
 const situation=isHistory?`${conflict}: ${history.turn} ${r.rule}`:`${conflict}: ${way.fact} ${way.cost}`;
 return {place:{use:isHistory?'prövning av historiskt mandat':'kontroll av farled och ankarplats',krav:requirement,placeOrder:{baseType:type,type,function:type,requirements:[requirement],storyUse:isHistory?'prövning av mandat':'farledskontroll'}},people,read:`${location} är i bruk för ${isHistory?'prövningen av historiska anspråk':'beslutet om farleden'}. ${situation} Rollpersonerna kan säkra ett vittne eller påverka beslutet innan ${conflict} går vidare.`,support:`${signal} ${r.rule} Om ingen ingriper: ${isHistory?history.fallback:way.fallback}`,actions:[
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
    const first=`${e.event} ${hist.claim} ${way.fact} I rikeprofilen ${r.culture} ska ${r.authority} först pröva situationen, med ${r.proof} som konkret belägg.`;
    const background=[first,`${hist.turn} ${hist.effect} ${r.rule}`,`${way.effect} ${way.cost} ${e.assignment}`,`Om ingen griper in: ${hist.fallback} ${way.fallback} Ett avgörande kan ändå nås genom att rollpersonerna kräver öppen prövning, väljer vilka som får vittna och lämnar en fungerande kontaktväg.`];
    const openingRead=`${e.event.replace(/[.!?]+$/u,'')}; ${hist.claim.replace(/[.!?]+$/u,'')}; ${way.fact.replace(/[.!?]+$/u,'')}; ${r.place} öppnar nu en prövning av historiskt mandat och farledskontroll. ${hist.question} ${way.question} ${r.proof} måste vägas mot den omedelbara risken att ${way.fallback.toLocaleLowerCase('sv-SE')}`;
    const openingType=entryId==='B'?'camp':'court';
    const opening={scene:{plats:'start',personer:openingPersonIds[entryId]},place:{use:`första beslutet om ${e.purpose}`,krav:`öppet beslutsbord, synligt vittnesunderlag och en separat utgång för civila`,placeOrder:{baseType:openingType,type:openingType,function:openingType,requirements:['öppet beslutsbord','synligt vittnesunderlag','separat civil utgång'],storyUse:`första beslutet om ${e.purpose}`}},people:cast,read:openingRead,choice:`Välj om ni först prövar arvet (${hist.name}) eller säkrar vägen (${way.name}); båda besluten påverkar nästa möte.`,goal:e.assignment,actionId:'opening',actions:[action('Säkra ett öppet första beslut',`${r.authority} måste kunna höra båda sidorna.`,`Begär ett vittne från varje delegation och håll farledens civila passage fri.`,`Första beslutet blir prövbart och delegaterna stannar vid bordet.`,`En part lämnar innan underlaget säkrats och den andra förbereder ett ensidigt drag.`)]};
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
 [south.culture,'[[cultureName]]'],[south.authority,'[[decisionBody]]'],
 [south.proof,'[[proofRule]]'],[south.place,'[[decisionPlace]]'],[south.rule,'[[authorityRule]]']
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
const realmProfiles=Object.fromEntries(Object.entries(realms).map(([id,r])=>[id,{cultureName:r.culture,decisionBody:r.authority,authorityRule:r.rule,proofRule:r.proof,decisionPlace:r.place,routeLabel:realmsFixed[id].route,selectedTraits:[r.drag1,r.drag2]}]));

export const sourceCells=Object.entries(cells).flatMap(([cause,historyRows])=>Object.entries(historyRows).flatMap(([history,passageRows])=>Object.keys(passageRows).map(passage=>({cause,history,passage}))));
export const cultureProfiles=realmProfiles;
export default {id:'bortom-sista-horisonten-v1',title:'Bortom den sista horisonten',schema:'optimal-12-function-story/4',randomNames:true,reproducerbarhet:{innehallsversion:'1'},riken:realmProfiles,falt:{historia:''},threadLabels:{history:'Vilken historisk tolkning får bära dagens beslut?',passage:'Vem kontrollerar förbindelsen mellan kontinenterna?'},functionAxesByCause:{A:['history','passage'],B:['history','passage'],C:['history','passage']},functionValues,threadLabelsByCause:Object.fromEntries(Object.entries(entries).map(([id,e])=>[id,{history:e.question,passage:'Kontroll över en väg formar vem som kan handla, återvända eller stänga kontakten.'}])),paket:Object.fromEntries(Object.entries(entries).map(([id,e])=>[id,{titel:e.title}])),cellVariants:cells,personer:{},platser:{},handlingar:{},bindningar:[],tidsforlopp:[]};
