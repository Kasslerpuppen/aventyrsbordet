// L1: permanent physical features and a view from a public approach. Neither
// describes the success of an action or the contents of a guarded evidence area.
import {validateGeography} from '../functional-geography.js';
const profiles=Object.freeze({
 lift:['Malmen har polerat järnet framför hisskorgarna. Lastplanet ligger där människornas väg upp ur berget möter vagnarnas väg ner.','Längs skenorna skrapar sulor mot den blankslitna stenen.'],
 quay:['Trossar löper mellan pollarna längs kajen. Vid lastbommen möts sjöfolk och den långa kön från land.','Repen rör sig mot pollarna när vattnet bär båtarna upp och ned.'],
 caravan:['Vagnshjul har pressat djupa spår kring samlingsplatsen. Läglar och tunnband hör till arbetet här; dricksvattnet och hjulen bestämmer hur fort ett följe kan färdas.','Damm ligger i de gamla hjulspåren kring tunnbanden.'],
 sluice:['Vallen är på en gång väg och vattenverk. Slussens järn ligger tätt intill den våta stenen; på krönet finns plats för arbetsfolk och kärror.','Vattnets ljud studsar tillbaka från slussens stensidor.'],
 hearth:['Mellan vedstaplarna går en gång till härdens arbetsplats. På stenläggningen ligger sot och gammal aska efter arbetet med bränsle och redskap.','Askan ligger kvar i fogarna mellan stenarna.'],
 quietHarbor:['Trossarna delar bryggan i en öppen kö och en arbetsyta för lotsarna. Det är en plats för landstigning, väntan och besked över vatten.','Trossarna spänns och slackar när båtarna rör sig.'],
 shadeOasis:['Vid brunnen möts vattenbärare och lastfolk. Matta dukar skärmar färgarnas arbetsyta från torget; vägarnas öppningar är lika viktiga som själva skuggan.','Ljuset faller matt genom dukarnas väv.'],
 rail:['Malmbanan klättrar mot passet. Vid provplatsen möter spåret för motvagnen arbetslagets last; här avgör vikten och bromsen vad som kan föras vidare.','Järnet i rälsen skiftar färg där hjulen slitit på det.'],
 channel:['Utanför den prövade farleden ligger småbåtarna. Lodningsplatsen markerar övergången mellan känt vatten och den sträcka som måste undersökas före överfart.','Små krusningar bryter vattenytan vid lodningsplatsen.'],
 pasture:['Betets remsor avgränsas av stolpar med knutar. Vagnarna har sin väntplats utanför den vilande marken; själva betet är inte en fri körväg.','Gräset intill stolparna står högre än den upptrampade kanten.'],
 store:['Vid lastplatsen skiljer märkningen reserverna från gods som kan lämnas ut. Räkning och omlastning är en del av det dagliga arbetet, innan något byter ägare.','Märkena på lasten syns tydligare än slitaget under den.'],
 witness:['Den vanliga leden mynnar vid platsen där vittnen får höras. Dokument kan läggas bredvid varandra utan att ett anspråk därmed har godtagits.','Vid vittnesplatsen finns rum för mer än en berättelse om samma sak.'],
 field:['En upptrampad led bryter av mot den öppna arbetsmarken. Ingen permanent byggnad står på själva arbetsytan.','Ljuset faller fritt över marken där leden slutar.'],
 building:['Gatuentrén öppnar mot en fri arbetsyta. Redskapen hålls längs väggen, där de inte hindrar arbetet mitt på golvet.','Ljuset från ingången når redskapen närmast dörren.'],
 coalStore:['Koldamm har svartnat i gallrets fogar. Utanför magasinet står vagnarna med kaminer; innanför skiljs korgarna åt med röda räknebrickor.','Det luktar torrt kol från korgarna bakom järnet.'],
 fishRacks:['Bodarna vilar på pålar vid vattnet. Torkraderna bär fisk och träbrickorna på stolparna håller reda på vem som har rätt till den.','Salt och tjära blandas med lukten av torkad fisk.'],
 cisternStore:['Gruset ligger hårt mot stenlagrets mur. Under det täta locket bevaras vattnet, och märkta kärl gör det möjligt att mäta varje uttag.','Stenmuren kastar skugga över kärlen intill locket.'],
 grainStore:['Vägen från vallen stiger mot det torra magasinet. Kornlådorna står på trästöd ovanför golvets vattenlinje, där de kan hållas åtskilda och räknas.','Trästöden under lådorna lämnar strimmor av ljus mot golvet.'],
 timberYard:['Från bergsbyarna kommer slädarnas spår till vedupplaget. Lassen står under ett utskjutande tak; märkbrickorna skiljer ägarnas ved från varandra.','Det doftar av virke under taket.'],
 stoneRing:['Körspåren böjer av kring ringen av flata stenar. Släkternas märken sitter i stenen; med gemensamma krafter kan hällarna vändas.','De ristade strecken mörknar där damm samlas i dem.'],
 coastalHouse:['Stigen går förbi ringarna som båtarna förtöjs i. Det saltvita fönstret vetter ut mot sjömärkena, så att land och farled kan jämföras från huset.','Salt har mattat glaset mot sjösidan.'],
 tollVault:['Vägen smalnar där det gamla tullvalvet tar vid. Portens äldre sigill finns kvar; vid dem finns plats att undersöka en järnskodd bok utan att blockera hela leden.','Ljudet från vägen blir dovare under valvbågen.'],
 councilYard:['Den öppna gården mynnar mot gatan. Rådets bord står under tecknen som hör till dagens beslut, med plats för berörda att komma fram.','Ljuset på gården skiftar över bordet där besluten ska fattas.'],
 coastLanding:['Stranden sluttar ner mot vattnet. Här möts de som kommer sjövägen och de som bär redskap från land; bryggornas och förtöjningarnas lägen styr arbetet.','Vattnet ritar en våt rand längs den sluttande stranden.'],
 crossroad:['På fast mark vid vägskälet finns plats att vänta med vagnarna. Märkena vid de skilda lederna kan läsas utan att någon port behöver öppnas.','Körspåren skiljs åt som fåror i den hårda jorden.'],
 spring:['Stigen viker av från körvägen till den varma källan. Torr mark intill vattnet ger utrymme för ritningar och gemensamt arbete.','Ångan stiger ur källan och skymmer marken alldeles intill.'],
 campCircle:['Mellan eldringarna finns en öppen samlingsplats. Vagnarna kan vänta utanför ringarna utan att stänga vägen för dem som samlas vid eldarna.','Röster bär över den öppna marken från den ena eldringen till den andra.'],
 archive:['Gatans entré leder till en arbetsyta med plats för anteckningar sida vid sida. Ljuset når bordet där tider och vittnesmål kan jämföras.','Ljuset faller över platsen för listor och anteckningar.'],
 screenedWorkshop:['Brunnstorget ligger utanför färgarnas arbetsplats. Matta dukar skärmar själva provet; från utsidan syns bara platsen där säkra besked kan lämnas.','Dukarna gör ljuset jämnt på den sida som vetter bort från provet.'],
 waterpoint:['Den gemensamma brunnsgården rymmer väntande vattenbärare. Ett täckt brunnskar med två tappställen håller hämtningen skild från gårdens övriga trafik.','Vatten droppar vid tappställena, där kärlen ställs ned.']
});
// A second view of the same physical environment, not a second map. No
// generated weather is allowed to change the actual crossing or test conditions.
const secondView={
 lift:'Från bergets sida kommer ekot av järn mot sten; det dröjer kvar när korgarna står stilla.',
 quay:'Mellan pollarna ligger vatten kvar i träets sprickor, blankt där trossarna har nött kanterna.',
 caravan:'Vid vagnarnas hjul ligger gruset pressat till en hård kant. Tunnbanden blänker där händerna brukar ta i dem.',
 sluice:'Den fuktiga stenens mörka fogar gör de torra stegen ovanför vattnet lätta att urskilja.',
 hearth:'Stenarna kring härden bär en ljus rand där redskapen ställts ned och askan sopats undan.',
 quietHarbor:'Ljud från bryggans öppna sida försvagas vid den tunga avskärmningen; man ser båtarna men behöver inte stå mitt i kön.',
 shadeOasis:'Skuggan ligger på arbetsytan utan de skarpa reflexerna från torget.',
 rail:'På den ena sidan av spåret finns rum att stå utan att själv hamna framför vagnen.',
 channel:'Det ljusare vattnet över grundet skiljer sig från den mörka strimman vid den prövade leden.',
 pasture:'Från kanten syns de äldre knutarna högre upp på stolparna och den mark som inte trampats ned.',
 store:'På lastytan är märkena vända utåt så att godset kan räknas utan att bryta upp det.',
 witness:'Vid den avskilda samtalsplatsen blir rösterna från det vanliga stråket svagare.',
 field:'Spåren på den högre marken är grundare än dem som går rakt ut mot arbetsytan.',
 building:'Golvets mitt är fri; längs väggen tar redskapen emot ljuset från ingången.',
 coalStore:'Det svarta dammet på träräknarna fastnar i järnets kanter.',
 fishRacks:'Fiskens bleka sidor och de mörka förtöjningarna bildar skilda rader längs bryggan.',
 cisternStore:'Locket lämnar en smal skugga över kärlens mätmärken.',
 grainStore:'Under lådorna går det att följa den gamla vattenlinjen längs magasinets golv.',
 timberYard:'Barken på vedlassen har slitits ljus där märkbrickorna fästs.',
 stoneRing:'På de flata stenarna är ristningarna grövre där de möter den öppna körvägen.',
 coastalHouse:'Förtöjningsringarnas järn syns i en rad genom det grumliga glaset.',
 tollVault:'Ute på vägen ligger ljuset öppet; inne i valvet faller det snett över sigillens kanter.',
 councilYard:'På den öppna gården når rösterna fram till bordet utan att de som talar behöver stänga en dörr.',
 coastLanding:'På den torrare delen av stranden kan man stå med redskapen utan att blockera strandlinjen.',
 crossroad:'Från väntplatsen går det att se de skilda körspåren innan de försvinner åt varsitt håll.',
 spring:'I ångan syns den torra arbetsmarken som en mörk rand längs källans kant.',
 campCircle:'Den fria marken mellan ringarna gör att man kan höra den närmaste eldens samtal utan att stå bland vagnarna.',
 archive:'Den fria ytan vid bordet räcker till att lägga två anteckningar bredvid varandra.',
 screenedWorkshop:'Vid dukens kant kan man se var en öppning skulle släppa in ljus från brunnstorget.',
 waterpoint:'Runt tappställena är stenarna nötta av de kärl som ställts ned där.'
};
function viewIndex(key){let h=0;for(const c of String(key))h=(Math.imul(h,31)+c.charCodeAt(0))|0;return h&1;}
export const placeProfiles=Object.freeze(Object.keys(profiles));
export function literaryPlace(place,local=null){
 const g=validateGeography(place.geography),p=profiles[g.domain];if(!p)throw Error('Litterär miljöprofil saknas: '+g.domain);
 const alt=g.edges.find(e=>e.id===g.id+'.approach'),room=g.rooms.find(r=>r.id===alt.from),via=g.rooms.find(r=>r.id===alt.to),shelter=g.rooms.find(r=>r.id===g.id+'.shelter');
 const publicRoute=alt.visible?[room.description,via.id===g.target?'':via.description].filter(Boolean).join(' '):'';
 const stable=[local?.stable??p[0],publicRoute,shelter?.description,place.supplyNetwork?'Hushållen hämtar sitt dricksvatten här; om brunnen eller bärvägen blir obrukbar måste en annan källa ordnas.':''].filter(Boolean).join(' ');
 return {version:'l1',stable,visit:local?.stable??(viewIndex(place.name+'|'+(place.slot??place.type)+'|'+g.domain)?secondView[g.domain]:p[1]),publicRoute,hiddenRoute:alt.visible?'':room.description,refs:{domain:g.domain,focus:g.target,approach:alt.id,publicApproach:alt.visible,shelter:shelter?.id??null}};
}
export function literarySettlement(root,children){const p=literaryPlace(root);const setting={farm:'Här följer arbetet odlingens år och vägen mellan gårdarna.',trade:'Varor och människor kommer längs de vägar som möts här.',coast:'Arbetsdagen följer fisket och de båtar som når kusten.',mine:'Malmen, redskapen och arbetslagens skift håller bygden igång.'};const activities=[...new Set([root,...children].flatMap(c=>c.operations?.services??[]))];const list=activities.slice(0,3);const activitiesText=list.length>1?list.slice(0,-1).join(', ')+' och '+list.at(-1):list[0];const works=root.operations?.resources?.provides??[];const names=[...new Set(children.filter(c=>c.operations).map(c=>c.name))].slice(0,4);return {...root,description:[p.stable,root.population?`${root.population} människor bor här. ${setting[root.setting]}`:'',activities.length?`Det dagliga arbetet rymmer ${activitiesText}.`:'',names.length?`Bland verksamheterna märks ${names.join(', ')}.`:'',works.length?`Härifrån kommer ${works.slice(0,2).join(' och ')}.`:'',p.visit].filter(Boolean).join(' '),literary:p};}
