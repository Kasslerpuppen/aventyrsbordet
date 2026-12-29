const job=(id,name,tags,goal,duties)=>({id,name,tags,goal,duties});
const profilesByWorkplace={
  inn:{
    'Värdshusvärd':job('vardshusvard','värdshusvärd',['kontakter','lokalkännedom','rykten'],'ha nöjda gäster och ordning på rummen',['Ta emot gäster','Sköta bokningar och inköp']),
    'Kock':job('kock','kock',['matlagning','hushållning'],'laga god mat med det som finns att köpa',['Planera måltider','Laga mat']),
    'Serveringspersonal':job('servitor','servitör',['kontakter','servering'],'ge gästerna ett gott bemötande',['Servera mat och dryck','Hålla ordning i matsalen']),
    'Stallskötare':job('stallskotare','stallskötare',['djurhållning','transport'],'hålla gästers riddjur välskötta',['Utfodra och vattna djur','Sköta stallet'])
  },
  shop:{
    'Handlare':job('handlare','handlare',['förhandling','kontakter'],'hålla varulagret i skick och få handeln att löna sig',['Köpa in och sälja varor','Sköta räkenskaper']),
    'Biträde':job('butiksbitrade','butiksbiträde',['handel','kontakter'],'bli skicklig på att hjälpa kunder',['Betjäna kunder','Fylla på varulagret'])
  },
  smith:{
    'Smed':job('smed','smed',['hantverk','metallarbete'],'leverera hållbara verktyg i tid',['Smida och reparera metallföremål','Sköta ässjan']),
    'Lärling':job('smedslarling','smedslärling',['hantverk','metallarbete'],'lära sig smedens hantverk',['Förbereda material','Hjälpa till vid enklare smidesarbeten'])
  },
  farm:{
    'Jordbrukare':job('jordbrukare','jordbrukare',['odling','natur'],'få en tillräcklig skörd för hushållet och försäljning',['Planera sådd och skörd','Sköta mark och förråd']),
    'Gårdsarbetare':job('gardsarbetare','gårdsarbetare',['odling','natur'],'göra gårdens arbete väl och trygga sin försörjning',['Arbeta på åkrarna','Underhålla gården'])
  },
  fish:{
    'Fiskhandlare':job('fiskhandlare','fiskhandlare',['handel','lokalkännedom'],'sälja färsk fisk och minska svinnet',['Köpa in och sälja fisk','Kontrollera färskhet']),
    'Biträde':job('fiskbodbitrade','fiskbodbiträde',['handel','matberedning'],'lära sig ta vara på dagens fångst',['Rensa och förvara fisk','Hjälpa kunder'])
  },
  mine:{
    'Förrådsförvaltare':job('forradsforvaltare','förrådsförvaltare',['logistik','kontakter'],'se till att gruvarbetet har rätt utrustning',['Hålla reda på verktyg och material','Lämna ut utrustning']),
    'Arbetare':job('forradsarbetare','förrådsarbetare',['logistik','transport'],'hålla materialet i ordning',['Ta emot och flytta material','Kontrollera förrådet'])
  },
  bakery:{
    'Bagare':job('bagare','bagare',['matlagning','hantverk'],'baka bröd av jämn kvalitet',['Baka bröd','Planera inköp av mjöl']),
    'Lärling':job('bagarlarling','bagarlärling',['matlagning','hantverk'],'lära sig baka självständigt',['Förbereda deg','Sköta bakredskap'])
  },
  court:{
    'Hovmästare':job('hovmastare','hovmästare',['hov','förhandling','organisation'],'hålla hovets mottagningar och gästernas vistelse i ordning',['Samordna mottagningar och måltider','Förmedla besked mellan hovets rum']),
    'Portvakt':job('portvakt','portvakt',['bevakning','skydd','lokalkännedom'],'skydda hovet utan att stänga ute behöriga gäster',['Kontrollera besökare och följen','Hålla uppsikt över gård och portar']),
    'Kammartjänare':job('kammartjanare','kammartjänare',['hushållning','diskretion','hov'],'sköta gästrummen och veta när gäster behöver hjälp',['Förbereda rum och sängkläder','Bära meddelanden och hjälpa gäster']),
  },
  camp:{
    'Lägeransvarig':job('lageransvarig','lägeransvarig',['logistik','ledarskap','läger'],'hålla lägret fungerande och veta vilka som kommer och går',['Fördela sysslor och sovplatser','Samordna förråd och vaktschema']),
    'Vakt':job('lagervakt','vakt',['bevakning','skydd','läger'],'hålla uppsikt över lägret och märka när något inte stämmer',['Bevaka lägrets gräns','Rapportera besökare och rörelser']),
    'Eldvakt':job('eldvakt','eldvakt',['läger','hushållning','skydd'],'hålla elden säker och se till att lägret klarar natten',['Hålla uppsikt över elden','Väcka rätt personer vid fara']),
  },
  warehouse:{
    'Magasinsförvaltare':job('magasinsforvaltare','magasinsförvaltare',['logistik','handel'],'hålla varorna torra och leveranserna i ordning',['Registrera varor','Planera lagring']),
    'Lastare':job('lastare','lastare',['logistik','transport'],'få varorna säkert till rätt plats',['Lasta och lossa','Flytta varor i magasinet']),
    'Magasinsvakt':job('magasinsvakt','magasinsvakt',['bevakning','skydd','logistik'],'hålla magasinet tryggt och bara lämna ut varor till behöriga',['Kontrollera tillträde till magasinet','Anteckna vem som hämtar varor efter stängning'])
  }
};

const storyOptionsById = {
  vardshusvard: {
    goalVariants: ['finna vem som lämnar märken på gästernas dörrar','reda ut nattens dubbelbokningar innan gästerna anländer'],
    secrets: ['Har gett en resande ett rum under ett namn som saknas i liggaren.','Vet att två gäster betalar för samma rum.','Har låtit en obetald skuld stå kvar för att skydda en stamgäst.'],
  },
  kock: {
    goalVariants: ['hitta ersättning för leveransen som uteblev','rädda kvällens måltid när ugnen börjar krångla'],
    secrets: ['Har bytt ut en dyr ingrediens utan att berätta det för värden.','Vet att den senaste mjölsäcken var fuktig redan vid leveransen.','Sparar en portion varje kväll åt någon som inte står på gästlistan.'],
  },
  servitor: {
    goalVariants: ['finna vem som lämnar anonyma lappar i matsalen','hålla två gäster från att mötas innan värden hunnit tala med dem'],
    secrets: ['Såg en gäst lämna värdshuset innan namnet ropades upp.','Har fått dricks med en lapp gömd under mynten.','Skrev fel bord på en nota för att skydda en gäst.'],
  },
  stallskotare: {
    goalVariants: ['ta reda på vad som skrämmer djuren om nätterna','hitta den saknade sadeln innan ryttaren frågar efter den'],
    secrets: ['Har bytt plats på två riddjur utan att skriva in det.','Vet att en häst i stallet inte tillhör gästen som uppger sig äga den.','Har behållit en trasig betseldel för att slippa få skulden för skadan.'],
  },
  handlare: {
    goalVariants: ['få leverantören att hålla det avtalade priset','ta reda på vem som blandar kopior bland de äkta varorna'],
    secrets: ['Har lagt undan de bästa varorna åt en köpare som ännu inte betalat.','Är skyldig en leverantör mer än räkenskaperna visar.','För två varulistor med olika inköpspriser.'],
  },
  butiksbitrade: {
    goalVariants: ['hitta varorna som saknas från dagens leverans','hjälpa en kund få tag på en beställd vara före stängning'],
    secrets: ['Har lagt undan ett paket bakom disken åt någon som bad om att få vara anonym.','Känner igen en kund som handlar under lånat namn.','Bytte plats på två beställningar efter ett misstänkt ärende.'],
  },
  smed: {
    goalVariants: ['reparera portens gångjärn innan den måste stängas för natten','avgöra vilket av två brådskande beställningar som måste gå först'],
    secrets: ['Vet att ett verktyg sprack vid första användningen efter leverans.','Har gjort en nyckel utan att föra in arbetet i liggaren.','Bytte ut en bit undermåligt järn innan kunden hann se den.'],
  },
  smedslarling: {
    goalVariants: ['slutföra sin första beställning på egen hand','få smedens förtroende att arbeta med det finare stålet'],
    secrets: ['Övar på en trasig metallbit efter arbetstid.','Ändrade en detalj i beställningen för att visa sin skicklighet.','Vet att ett av lärlingsproven bedömdes på fel mått.'],
  },
  jordbrukare: {
    goalVariants: ['skydda åkern mot översvämning innan nästa regn','rädda utsädet som behövs för nästa sådd'],
    secrets: ['Har hittat mögel i ett hörn av spannmålsförrådet.','Sådde en del av åkern med fröer från en okänd givare.','Gav bort en del av skörden utan att föra in det i räkenskaperna.'],
  },
  gardsarbetare: {
    goalVariants: ['få en fastare arbetsfördelning innan skörden börjar','ta reda på vem som flyttar gårdens gränsmarkeringar'],
    secrets: ['Har inte berättat att ett av redskapen gått sönder.','Vet att ett stängsel öppnas varje natt från samma sida.','Har tagit betalt för ett extra arbetspass som aldrig blev av.'],
  },
  fiskhandlare: {
    goalVariants: ['spåra den märkliga smaken i dagens fångst','möta köparen innan fisken blir för gammal'],
    secrets: ['Har gömt en dålig fångst för att undvika att förlora hela dagens försäljning.','Vet att någon släpper ut något i vattnet uppströms.','Har använt en annan vikt än den som står i prislistan.'],
  },
  fiskbodbitrade: {
    goalVariants: ['rädda dagens leverans från att bli förstörd','reda ut varför två beställningar har fått fel innehåll'],
    secrets: ['Märkte en låda med fel fångstdag.','Vet att isen i ett av karen smälte före öppning.','Tog med sig fiskrens hem utan att fråga fiskhandlaren.'],
  },
  forradsforvaltare: {
    goalVariants: ['hitta den saknade lampan innan nästa arbetsskift börjar','få gruvarbetarna att lämna tillbaka verktygen efter varje skift'],
    secrets: ['Har flyttat utrustning från en osäker gång utan att skriva upp det.','Vet att en lampa lämnades tillbaka tom på olja men noterades som full.','Har lånat ut en reservnyckel utan att registrera det.'],
  },
  forradsarbetare: {
    goalVariants: ['få ordning på redskapen innan nästa leverans kommer','ta reda på vem som tar verktyg utan att skriva upp dem'],
    secrets: ['Har gömt ett verktyg för att hindra en annan arbetare från att använda det.','Vet var en del av materialet tog vägen efter nattpasset.','Har behållit en gammal nyckel efter att låset byttes.'],
  },
  bagare: {
    goalVariants: ['hinna baka till en stor beställning före gryningen','få ugnen att hålla jämn värme igen'],
    secrets: ['Har dolt att den senaste degen jäste för länge.','Vet att mjölet från en leverantör blandats ut med sämre vara.','Lämnar ett bröd utanför bageriet varje morgon utan att säga till vem.'],
  },
  bagarlarling: {
    goalVariants: ['klara morgonens bak utan hjälp för första gången','lära sig receptet som bagaren aldrig skriver ner'],
    secrets: ['Har tagit hem en bit av surdegen för att öva.','Brände en plåt men gömde den bakom ugnen.','Kan läsa anteckningarna som bagaren trodde var oläsliga.'],
  },
  magasinsforvaltare: {
    goalVariants: ['reda ut en skillnad mellan leveranslistan och lagret','frigöra den gång som blockerats av en felplacerad last'],
    secrets: ['Rättade en skadad leverans i liggaren utan att skriva varför.','Har reserverat ett hörn av magasinet för varor som inte står i listan.','Vet vem som kvitterade ut den saknade varan men har inte sagt det.'],
  },
  lastare: {
    goalVariants: ['få iväg en brådskande last innan vädret slår om','ta ner en tung låda utan att bryta förseglingen'],
    secrets: ['Flyttade en låda för att skydda den från ett läckande tak.','Såg att en försegling var bruten redan före lossningen.','Lät bli att räkna ett lass efter att någon bett om en tjänst.'],
  },
  magasinsvakt: {
    goalVariants: ['ta reda på vem som kommer in efter stängning','hitta varan som saknas utan att stoppa dagens leveranser'],
    secrets: ['Lät sidodörren stå olåst under ett nattpass.','Har skrivit in fel tid för en utpassering i vaktboken.','Känner igen märket på förseglingen som satt på den saknade varan.'],
  },
};

export const placeProfessions = Object.entries(profilesByWorkplace).flatMap(
  ([workplaceType, profiles]) => Object.entries(profiles).map(
    ([roleLabel, profile]) => ({...profile, ...storyOptionsById[profile.id], workplaceType, roleLabel}),
  ),
);
