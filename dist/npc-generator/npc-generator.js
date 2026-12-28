import {generateName,styleForAncestry,npcAncestries} from './names.js';
import {seededRandom} from './random.js';
import {withDnd5eProfile} from './dnd5e.js';
const uid = () => crypto.randomUUID();
function roll(sides) {
  const value = new Uint32Array(1), limit = 2**32 - 2**32 % sides;
  do { crypto.getRandomValues(value); } while (value[0] >= limit);
  return value[0] % sides + 1;
}
const pick = items => items[roll(items.length)-1];

const commonAncestries = [...npcAncestries, ...Array(11).fill('Människa')];
const defaultSecrets = [
  'Har lovat någon att tiga och vill hitta ett sätt att hålla löftet utan att ljuga.',
  'Vet vem som kom tillbaka ensam förra natten.',
  'Har en skuld till en person som gruppen ännu inte träffat.',
  'Bär på en halv karta och vet inte vem som har den andra halvan.',
];

function npcPicker({pick: customPick, seed}) {
  if (customPick != null) return customPick;
  if (seed == null) return pick;
  const random = seededRandom(seed);
  return items => items[Math.floor(random() * items.length)];
}

const professions = [
  {
    name:'färjevakt', tags:['vägvisare','lokalkännedom','transport'],
    goal:'få hem en lärling som inte kom tillbaka från sitt senaste uppdrag',
    goalVariants:['hålla nattfärjan i gång tills bron går att använda igen','ta reda på vem som har flyttat utprickningen vid norra stranden'],
    secrets:['Har fört en resande över sundet utan att skriva in namnet i liggaren.','Vet att lärlingen bytte arbetspass kvällen då försvinnandet skedde.','Har upptäckt märken på färjelinan som tyder på att någon försökt skära av den.'],
  },
  {
    name:'örtmästare', tags:['läkekonst','natur','kunskap'],
    goal:'säkra en sällsynt ört innan den enda växtplatsen förstörs',
    goalVariants:['finna ett sätt att rädda plantorna i växthuset','bevara fröerna innan vintern gör dem obrukbara'],
    secrets:['Har en stickling från den sällsynta örten gömd bland vanliga plantor.','Vet att en odlare i trakten säljer frön som inte går att gro.','Har märkt om två burkar för att dölja vem som lämnade in dem.'],
  },
  {
    name:'arkivarie', tags:['kunskap','historia','hemligheter'],
    goal:'återfå ett utlånat dokument innan någon upptäcker att det saknas',
    goalVariants:['hitta den som lägger till falska uppgifter i kartoteket','förhindra att ett känsligt register lämnar arkivet'],
    secrets:['Gjorde en avskrift av dokumentet innan det lånades ut.','Har lagt tillbaka en handling på fel hylla för att skydda låntagaren.','Vet vem som har tillgång till arkivnyckeln utan att stå i listan.'],
  },
  {
    name:'värdshusvärd', tags:['lokalkännedom','kontakter','rykten'],
    goal:'hålla gästerna trygga utan att förlora sitt värdshus',
    goalVariants:['finna vem som lämnar märken på gästernas dörrar','reda ut nattens dubbelbokningar innan gästerna anländer'],
    secrets:['Har gett någon husrum under ett falskt namn.','Vet att två gäster använder samma namn vid bokning.','Har låtit en obetald skuld stå kvar i bokföringen för att skydda en stamgäst.'],
  },
  {
    name:'kurir', tags:['transport','kontakter','hemligheter'],
    goal:'leverera ett brev till rätt person utan att avslöja avsändaren',
    goalVariants:['hitta rätt mottagare till en försändelse med ofullständig adress','få fram ett brådskande paket innan färdvägen stängs'],
    secrets:['Känner igen avsändarens sigill men har lovat att inte nämna namnet.','Har två försändelser till samma mottagare och vet inte varför.','Märkte att någon följde efter den senaste leveransen men såg aldrig vem.'],
  },
  {
    name:'stigfinnare', tags:['vägvisare','natur','lokalkännedom'],
    goal:'hitta en försvunnen följeslagare innan spåren kallnar',
    goalVariants:['hitta en säker väg genom myren innan regnet fyller leden','återställa vägmarkeringarna längs den gamla vägen'],
    secrets:['Har flyttat en vägmarkering för att leda folk bort från en farlig plats.','Känner till en genväg som går förbi ett övergivet läger.','Såg följeslagarens packning nära en stig som saknas på kartan.'],
  },
  {
    name:'handelsombud', tags:['förhandling','kontakter','inflytande'],
    goal:'rädda ett avtal som annars lämnar hela byn utan vinterförråd',
    goalVariants:['få leverantören att hålla det avtalade priset','hitta en ny köpare innan byns vinterförråd tar slut'],
    secrets:['Har lovat samma last till två olika köpare.','Undanhöll en förändring i prislistan för att hålla avtalet vid liv.','Vet att ett avtal bygger på felaktiga vikter.'],
  },
  {
    name:'tidigare vakt', tags:['strid','lokalkännedom','skydd'],
    goal:'skydda ett vittne utan att dra in sin gamla arbetsgivare',
    goalVariants:['få vittnet tryggt till förhöret utan att den gamla arbetsgivaren hittar er','ta reda på vem som läcker patrullernas färdvägar'],
    secrets:['Har kvar en gammal signal från vaktstyrkan.','Lät en grind stå öppen under ett tidigare uppdrag.','Vet att vittnet tackade nej till skydd en gång tidigare.'],
  },
  {
    name:'reliksamlare', tags:['historia','hemligheter','inflytande'],
    goal:'komma över en släktklenod innan en rival säljer den vidare',
    goalVariants:['hitta en köpare som inte säljer släktklenoden vidare','avgöra om släktklenoden är äkta före auktionen'],
    secrets:['Har redan köpt en kopia men inte vågat jämföra den med originalet.','Känner till en släkting som också påstår sig äga originalet.','Har fått ett bud från rivalens mellanhand.'],
  },
  {
    name:'tempelvakt', tags:['skydd','historia','kunskap'],
    goal:'bryta ett gammalt löfte utan att någon annan behöver betala priset',
    goalVariants:['skydda helgedomens besökare medan löftet utreds','finna vem som öppnade det förseglade sidokapellet'],
    secrets:['Känner till ett undantag i löftet som ingen vill tala om.','Lät en pilgrim stanna i helgedomen efter stängning.','Vet att nyckeln till sidokapellet bytte ägare nyligen.'],
  },
];
const builds = [
  'kortväxt', 'lång', 'bredaxlad', 'spenslig', 'senig',
  'kraftigt byggd', 'långbent', 'smalaxlad',
];

const lifeStages = [
  {id:'young',text:build=>'En ung, '+build+' vuxen'},
  {id:'adult',text:build=>'En '+build+' vuxen'},
  {id:'middle',text:build=>'En '+build+' person i medelåldern'},
  {id:'old',text:build=>'En äldre, '+build+' person'},
];
const hairStyles=['kortklippt hår','lockigt hår','en fläta','rakat huvud','rufsigt hår','hår samlat i nacken','långt hår','en lugg'];
const hairColors=[
  {name:'brunt',hex:'#60432f'},{name:'svart',hex:'#292522'},{name:'kopparrött',hex:'#a84d38'},
  {name:'ljust',hex:'#d8c99e'},{name:'grått',hex:'#969792'},{name:'ljusbrunt',hex:'#93612d'},
  {name:'rödbrunt',hex:'#91412f'},
];
const eyeColors=[
  {name:'bruna',hex:'#75563a'},{name:'grå',hex:'#6f726e'},{name:'mörkblå',hex:'#3d5d75'},
  {name:'ljusgröna',hex:'#536b42'},{name:'hasselbruna',hex:'#8b7447'},{name:'grågröna',hex:'#668c76'},
];
const clothingColors=[
  {name:'grön',hex:'#526b4c'},{name:'blå',hex:'#465d78'},{name:'brun',hex:'#70533d'},
  {name:'röd',hex:'#8a4c45'},{name:'grå',hex:'#6e7070'},{name:'gul',hex:'#a18343'},
];
export const looks=lifeStages.flatMap(stage=>builds.flatMap(build=>hairStyles.flatMap(hair=>eyeColors.map(eyes=>
  `${stage.text(build)} med ${hair} och ${eyes.name} ögon.`,
))));
function appearanceFor(choose,ancestry,portraitClass='civil'){
  const stage=choose(lifeStages),build=choose(builds),hair=choose(hairStyles),hairColor=choose(hairColors),eyes=choose(eyeColors),clothesColor=choose(clothingColors),garment=choose(clothes);
  const ageText=stage.id==='young'?'ung':stage.id==='adult'?'vuxen':stage.id==='middle'?'medelålders':'äldre';
  const neutralGarment=garment.replace(/\bi dämpade jordfärger\b/gi,'').replace(/\bi naturfärger\b/gi,'').replace(/\b(grå|mörkgrön|grön|brun|rostbrun|blå|svart|ljus|mörka|mörk|färgstark)\b/gi,'').replace(/\s+/g,' ').replace(/,\s*,/g,',').trim();
  const appearance=[stage.text(build)+` med ${hairColor.name} ${hair} och ${eyes.name} ögon. Folkslag: ${ancestry}.`,`${neutralGarment} Klädfärg: ${clothesColor.name}.`].join(' ');
  return {appearance,appearanceDetails:{ageGroup:stage.id,ageText,hairStyle:hair,hairColor:hairColor.name,hairColorHex:hairColor.hex,eyeColor:eyes.name,eyeColorHex:eyes.hex,clothesColor:clothesColor.name,clothesColorHex:clothesColor.hex,portraitClass}};
}

const clothes = [
  'Bär en grå yllejacka med ärmarna uppvikta.',
  'Bär en mörkgrön väst över en enkel linneskjorta.',
  'Har en brun mantel knäppt tätt om axlarna.',
  'Bär en ljus tunika med smala, blå band vid ärmsluten.',
  'Har ett tvättat linneförkläde över en mörk skjorta.',
  'Bär en rymlig oljerock och höga stövlar.',
  'Har en rostbrun sjal över en sliten väst.',
  'Bär en mörk yllerock med blanknötta armbågar.',
  'Har en blå skjorta med ärmarna kavlade till armbågarna.',
  'Bär en knälång, svart rock och en ljus halsduk.',
  'Kläderna är enkla och omsorgsfullt lagade, i dämpade jordfärger.',
  'Bär en välskött rock med hög krage och små, mörka knappar.',
  'Klädd i lager av grovt ylle och mjukt linne, med en sliten sjal över axlarna.',
  'En slät, mörk väst och rena manschetter ger klädseln ett prydligt intryck.',
  'Bär en grov jacka med förstärkta armbågar och väl använda sömmar.',
  'Den lediga skjortan och den korta jackan ger gott om rörelsefrihet.',
  'Kläderna är välskräddade men diskreta, med en lång rock över skjortan.',
  'Bär rymliga plagg i naturfärger som ser ut att tåla både väder och arbete.',
  'En färgstark väst bryter av mot den mörka, väderbitna manteln.',
  'Har ett enkelt linneförkläde över en prydlig, högknäppt skjorta.',
];

const accessories = [
  'En knuten tygpåse vid bältet doftar svagt av rosmarin.',
  'Runt halsen hänger en liten kopparbricka i ett snöre.',
  'Ett litet silverörhänge sitter i vänster öra.',
  'Från bältet hänger en ensam mässingsnyckel.',
  'Ett grönt tygband är knutet runt ena handleden.',
  'Ett vikt brev sticker upp ur rockfickan.',
];

function portrayal(voice, manner, pressure, lines, parts) {
  return {voice, manner, pressure, line: lines[0], lines, parts};
}

function dialogueOptions(style) {
  const composedLines = style.parts.openers.flatMap(opening =>
    style.parts.questions.map(question => `${opening}. ${question}?`),
  );
  return [...style.lines, ...composedLines];
}

export const portrayals = [
  portrayal(
    'Tala lågt och bestämt. Låt varje svar följas av en kort paus.',
    'Kontrollera en tänkt knop medan andra pratar.',
    'Vid hot söker personen närmaste utgång. Konkret hjälp gör svaren raka och generösa.',
    [
      'Börja med vad ni behöver. Resten tar vi när jag vet om jag kan hjälpa.',
      'En i taget. Jag vill höra vem som faktiskt var där.',
      'Lägg fram det ni vet. Jag säger till när det räcker.',
      'Om ni vill att jag följer med behöver jag veta vart.',
      'Jag kan ge er ett svar nu. Ett löfte får vänta.',
      'Berätta var det började. Ni kan hoppa över vad folk säger om det.',
      'Jag hörde vad ni sa. Ge mig en stund att tänka.',
      'Säg vad ni behöver gjort före mörkret. Då kan jag ge er besked.',
    ],
    {
      openers: ['Börja där ni är säkra', 'Ta en sak i taget', 'Säg vad som hände först', 'Ge mig det viktigaste'],
      questions: ['Vilken del såg ni själva', 'Vad behöver ni av mig', 'Vem mer var där', 'Vad måste göras före mörkret'],
    },
  ),
  portrayal(
    'Tala snabbt och vänligt. Ställ en motfråga innan du svarar.',
    'Räkna upp detaljer på fingrarna och börja sedan om.',
    'Under press rabblas praktiska invändningar. En tydlig arbetsfördelning lugnar personen.',
    [
      'En snabb fråga först. Vem av er ska jag söka upp om jag kommer på något mer?',
      'Visst kan jag höra efter. Vad ska jag säga att ni letar efter?',
      'Det borde gå. Men när behöver ni ha svar?',
      'Ursäkta, jag tappade tråden. Kom ni hit tillsammans?',
      'Får jag börja med en fråga? Hur långt har ni hunnit själva?',
      'Vad bra att ni frågar. Vem har ni hunnit tala med?',
      'Ska vi hjälpas åt? Jag behöver bara veta vem som tar första steget.',
      'Vill ni att jag börjar från början? Jag har nog hoppat över halva historien.',
    ],
    {
      openers: ['Jag kan gärna höra efter', 'Det borde gå att ordna', 'Visst kan jag hjälpa er', 'Bra att ni frågar'],
      questions: ['Vad ska jag leta efter', 'När behöver ni svar', 'Vem av er ska jag söka upp sedan', 'Vad har ni redan fått veta'],
    },
  ),
  portrayal(
    'Använd få ord, med torr humor och jämnt tonfall.',
    'Vrid på en tänkt ring när samtalet blir personligt.',
    'Vid anklagelser blir personen tyst. Respekt för ett löfte får samtalet att öppna sig.',
    [
      'Vill ni ha den korta versionen eller den jag står för?',
      'Har ni en reservplan? Jag brukar tycka bäst om den.',
      'Det där låter enkelt. Det brukar vara då jag blir orolig.',
      'Jag kan gissa. Det har folk gjort hela dagen.',
      'Ett fint löfte. När tänker ni hålla det?',
      'Säg det där en gång till, utan den del där allt går som ni vill.',
      'Jag ställer gärna upp. Det retar säkert någon.',
      'Oväsen hörde jag. Det var därför jag gick åt andra hållet.',
    ],
    {
      openers: ['Det där låter enkelt', 'Jag har hört värre planer', 'Ni har åtminstone en plan', 'Det kan jag undersöka'],
      questions: ['Vad kan gå snett', 'Vad har ni själva hunnit prova', 'Vem mer har en åsikt', 'Vad har ni redan hunnit undersöka'],
    },
  ),
  portrayal(
    'Tala varmt, långsamt och med noggrant uttalade namn.',
    'Skjut fram en tänkt kopp till den som verkar mest orolig.',
    'Skydda först den mest utsatta. Erbjuder gruppen trygghet delas även obekväma sanningar.',
    [
      'Ta den tid ni behöver. Jag är kvar en stund till.',
      'Ni kan börja med den bit som är lättast att berätta.',
      'Om någon behöver vila först kan resten vänta.',
      'Vad ska jag kalla er? Jag hörde inte namnet ordentligt förut.',
      'Vem av er behöver hjälp först? Vi tar resten efteråt.',
      'Kom lite närmare så slipper ni höja rösten.',
      'Stanna en stund om ni vill. Det finns plats.',
      'Jag följer gärna med en bit. Vart ska ni härnäst?',
    ],
    {
      openers: ['Ni behöver inte skynda', 'Vi tar det i er takt', 'Jag stannar en stund till', 'Det finns tid att berätta'],
      questions: ['Vad känns lättast att börja med', 'Vem behöver hjälp först', 'Vad behöver ni mest just nu', 'Vill ni berätta vad som oroar er mest'],
    },
  ),
  portrayal(
    'Tala formellt och precist. Rätta dina egna ord mitt i meningen.',
    'Räta ut ett tänkt papper mot bordskanten.',
    'Kräv konkreta bevis vid press. Ett kontrollerbart faktum väger tyngre än smicker.',
    [
      'Jag kan lova att undersöka saken. Ett besked får ni när jag vet mer.',
      'Vilken del såg ni själva? Den behöver jag kunna fråga om senare.',
      'Vem kan jag tala med om jag behöver få det bekräftat?',
      'Låt mig läsa upp vad jag har skrivit. Rätta mig där jag har missförstått.',
      'När säger ni att det hände? Ungefärlig tid duger tills vidare.',
      'Ge mig era namn, så vet jag vem jag ska lämna besked till.',
      'Jag behöver höra vad ni faktiskt kom överens om.',
      'Om jag ska hjälpa er behöver vi först bestämma vad jag får berätta vidare.',
    ],
    {
      openers: ['Jag antecknar gärna det ni vet', 'Vi tar uppgifterna i tur och ordning', 'Låt mig kontrollera att jag förstått', 'Jag vill precisera en sak'],
      questions: ['Vilken del såg ni själva', 'När inträffade det', 'Vem kan bekräfta uppgiften', 'Vilket besked väntar ni er av mig'],
    },
  ),
  portrayal(
    'Tala mjukt och en aning förtroligt, som om ni redan delar en hemlighet.',
    'Luta dig fram och kasta en snabb blick över axeln.',
    'Försök byta information mot en utväg. Ställ en lojalitetsfråga innan något känsligt avslöjas.',
    [
      'Håll mitt namn utanför det här, så ska jag berätta vad jag vet.',
      'Vem mer har ni frågat? Jag vill veta vem som kan ha hört er.',
      'Om ni kommer tillbaka i kväll kan vi tala ostört.',
      'Innan jag svarar vill jag veta vem ni tänker gå till sedan.',
      'Jag kan säga var jag skulle börja leta. Mer än så blir svårt.',
      'Det går att ordna. Vad kan ni göra för mig om någon börjar ställa frågor?',
      'Jag säger det gärna till en av er. Låt den personen komma tillbaka ensam.',
      'Folk lägger märke till vilka som kommer hit. Ska vi ta en promenad?',
    ],
    {
      openers: ['Jag kan berätta lite', 'Vi kan tala ostört', 'Jag säger gärna vad jag vet', 'Sänk rösten en aning'],
      questions: ['Vem mer känner till det här', 'Vad gör ni om någon frågar', 'Vem går ni till sedan', 'Kan jag lita på att det stannar mellan oss'],
    },
  ),
  portrayal(
    'Tala sakligt och lugnt. Ge ett tydligt svar innan du ställer nästa fråga.',
    'Ordna småsaker i prydliga högar medan du tänker.',
    'När andra stressar håller personen fast vid ett steg i taget. Ett konkret val hjälper.',
    [
      'Jag tar en sak i taget. Vad behöver ni först?',
      'Det här går att reda ut. Vad vet ni säkert?',
      'Vi börjar med det som går att kontrollera.',
      'Jag ska inte gissa. Visa mig vad ni har.',
      'En sak i taget. Vem ansvarar för nästa steg?',
      'Jag kan ge besked när jag har kontrollerat uppgifterna.',
      'Skriv ner vad som saknas, så går vi igenom det.',
      'Det finns en lösning. Vi behöver bara hitta rätt ordning.',
    ],
    {
      openers: ['Vi tar det steg för steg', 'Låt oss reda ut det', 'Jag ska hålla ordning på uppgifterna', 'Börja med det vi kan kontrollera'],
      questions: ['Vad vet ni säkert', 'Vad är mest brådskande', 'Vad saknas ännu', 'Vem tar nästa steg'],
    },
  ),
  portrayal(
    'Prata livligt och nyfiket. Följ gärna upp med en ny fråga när något väcker en tanke.',
    'Vänd dig mot den som nämner något oväntat.',
    'Personen börjar tänka i flera riktningar. Hjälp hen välja vilken fråga som är viktigast just nu.',
    [
      'Vänta, det där hänger ihop med något jag hört. Vem nämnde platsen?',
      'Och vad hände precis innan dess?',
      'Det här kan leda åt flera håll. Vilket spår är mest brådskande?',
      'Har ni frågat någon som arbetar där?',
      'Om det stämmer förändras allt. Vad mer vet ni?',
      'Jag vill gärna se den där kartan. Var fick ni tag på den?',
      'Det påminner om en annan sak. Ska jag berätta?',
      'Så ni har två ledtrådar? Vilken kom först?',
    ],
    {
      openers: ['Det där väcker en fråga', 'Jag känner igen en del av det här', 'Vänta, det kan höra ihop', 'Jag vill förstå hela bilden'],
      questions: ['Vad hände precis innan', 'Vilket spår verkar mest brådskande', 'Vem mer har ni frågat', 'Var fick ni tag på det'],
    },
  ),
  portrayal(
    'Tala prövande och återhållsamt. Skilj på det ni själva sett och det ni hört.',
    'Gör en kort paus innan du ber om källan till ett påstående.',
    'Blir mer motsträvig vid starka påståenden. En källa eller bekräftelse öppnar samtalet.',
    [
      'Det är en uppgift. Vem kan bekräfta den?',
      'Jag tänker inte kalla det sant innan vi vet varifrån det kommer.',
      'Vem såg det med egna ögon?',
      'Det låter möjligt. Vad stöder den versionen?',
      'Jag vill höra det från någon som var där.',
      'Vad vet ni själva, utan att gissa?',
      'Har den personen något skäl att ljuga?',
      'Det går att kontrollera. Vem börjar vi med?',
    ],
    {
      openers: ['Jag hör vad ni säger', 'Det kan stämma', 'Jag vill vara säker först', 'Vi skiljer på rykte och iakttagelse'],
      questions: ['Vem såg det själv', 'Vad kan ni bekräfta', 'Varifrån kommer uppgiften', 'Vem kan vi fråga'],
    },
  ),
  portrayal(
    'Tala öppet och rakt. Erbjud hjälp och be om tydliga svar.',
    'Håll blicken på den som fått frågan.',
    'Blir mer pådrivande under press. Ett tydligt villkor eller förslag hjälper personen att välja.',
    [
      'Jag hjälper er gärna. Vad behöver ni av mig?',
      'Säg vad ni vill ha, så säger jag vad det kostar.',
      'Vi kan lösa det tillsammans. Vad kan ni bidra med?',
      'Jag har en idé. Säg till om ni vill höra den.',
      'Det kan ordnas. När behöver ni det?',
      'Jag följer med, om ni säger vart vi ska.',
      'Jag kan göra det. Vad lovar ni i gengäld?',
      'Låt oss bestämma vem som gör vad.',
    ],
    {
      openers: ['Jag kan ta mig an det', 'Jag tar gärna min del', 'Det går att ordna', 'Jag vill gärna hjälpa'],
      questions: ['Vad behöver ni av mig', 'Vad kan ni bidra med', 'När behöver ni det', 'Vem gör vad'],
    },
  ),

];

export function generateNPC(options={}) {
  const choose=npcPicker(options);
  const catalog=options.catalog??professions;
  if(!Array.isArray(catalog)||!catalog.length)throw Error('Yrkeslistan är tom.');
  const {professionId,profession}=options;
  const exact=professionId==null
    ? catalog.find(profile=>profile.name===profession)
    : catalog.find(profile=>profile.id===professionId);
  if(!exact&&(professionId!=null||options.strictProfession)){
    throw Error('Yrket finns inte i vald katalog: '+(professionId??profession));
  }
  const job=exact??choose(catalog);
  const style = choose(portrayals);
  const goal = choose([job.goal, ...(job.goalVariants ?? [])]);
  const secretOptions = options.secrets ?? job.secrets ?? defaultSecrets;
  const ancestry=options.ancestry||choose(commonAncestries);
  const name=generateName({style:options.nameStyle??styleForAncestry(ancestry),form:options.nameForm??'Blandat',pick:choose,exclude:options.excludeNames??[],fixedName:options.fixedName??null}).name;
  const portraitClass=['civil','adventurer'].includes(options.portraitClass)?options.portraitClass:'civil';
  const look=appearanceFor(choose,ancestry,portraitClass);
  const npc={id:options.id??uid(),name,ancestry,profession:job.name,...(job.id!=null?{professionId:job.id}:{}),tags:[...job.tags],appearance:look.appearance,appearanceDetails:look.appearanceDetails,voice:style.voice,manner:style.manner,goal:'Vill '+goal+'.',pressure:style.pressure,secret:choose(secretOptions),notes:'',memories:[],reactions:[],archived:false,...(options.work?{placeId:options.work.placeId,workplace:options.work.workplace,workplaceType:options.work.workplaceType,workplaceSize:options.work.workplaceSize,setting:options.work.setting,roleLabel:options.work.roleLabel,duties:[...options.work.duties]}:{})};
  if(options.functional){const f=structuredClone(options.functional);if(typeof f.station!=='string'||!Array.isArray(f.mandates)||!Array.isArray(f.knowledge)||!Array.isArray(f.goals)||!f.goals.length||!Array.isArray(f.relations)||!f.loyalty||!f.limits||f.mandates.some(m=>!m.resource||!Array.isArray(m.verbs)||!m.verbs.length)||f.knowledge.some(k=>!k.kind||!k.place||!Array.isArray(k.references)||!k.references.length))throw Error('Ogiltig funktionell personroll');npc.functional=f;}
  npc.line=options.line??choose(dialogueOptions(style));
  if(choose([false,false,false,false,true]))npc.appearance+=' '+choose(accessories);
  return options.statBlock===false?npc:withDnd5eProfile(npc,options.statBlock,options.seed??npc.id);
}
export const professionNames = professions.map(p=>p.name);
export function generateRoleNPC(slot,excludedNames=[],options={}){
  const choose=npcPicker(options);
  const jobs=(options.catalog??professions).filter(job=>job.tags.some(tag=>slot.tags.includes(tag)));
  const job=options.professionId==null&&jobs.length?choose(jobs):null;
  const selection=job?.id!=null?{professionId:job.id}:job?{profession:job.name}:{};
  const npc=generateNPC({...options,...selection,pick:choose,excludeNames:excludedNames});
  const actor=options.actor;
  // A functional assignment is not a profession. Let the NPC generator choose
  // a compatible person; the adventure retains the assignment and its facts.
  if(actor?.form)npc.manifestation=actor.form;
  if(actor?.functional)return npc;
  if(actor){
    delete npc.professionId;
    Object.assign(npc,{profession:actor.label.toLocaleLowerCase('sv-SE'),tags:[...slot.tags],goal:'Vill '+actor.goal,secret:'Vet att '+actor.knowledge,pressure:actor.limit+'.'});
  }
  return npc;
}
