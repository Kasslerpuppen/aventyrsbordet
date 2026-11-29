// Scene presentation follows the selected way forward. Clue scenes and journeys
// have different things to show and different decisions for the DM to support.
const openings={
  signal:{openingText:'Vid [placeStart] går [guide] igenom de senaste uppgifterna om [fl.target.subject]. [witness] skiljer sina egna iakttagelser från ryktena. Gruppen kan fråga vad som faktiskt sågs, välja ett spår och bestämma vilka som ska få veta att undersökningen har börjat.',openingClue:'[witness] kan visa var spåret börjar: [ctx.site]. Den som undersöker där kan få fram nästa person eller plats att följa upp.'},
  message:{openingText:'Vid [placeStart] låter [guide] gruppen undersöka [fl.target.subject]. Gruppen kan lyssna, granska detaljerna och fråga hur budskapet kom hit. [witness] hjälper dem planera den första etappen mot avsändaren och vad de behöver för att ta sig vidare.',openingClue:'Budskapets särdrag: [fl.target.detail] [witness] kan visa var färden börjar vid [fl.method.place]. Avsändarens läge är ännu okänt.'},
  restore:{openingText:'[guide] har förberett [fl.target.subject] vid [placeStart] och vill att gruppen bestämmer färdsätt och förvaring. Låt dem undersöka föremålet, ordna bärhjälp och förvaring samt fördela ansvaret för färden. [witness] visar var vägen till skyddsplatsen börjar.',openingClue:'[fl.target.detail] [fl.target.need] [witness] pekar ut första etappen via [fl.method.place].'},
  escape:{openingText:'Vid [placeStart] försöker [guide] samla [fl.target.subject] inför avfärden. Gruppen behöver kontrollera vilka som kan gå själva, fördela bärhjälp och välja vad som måste följa med. [witness] går igenom den första etappen och väntar på deras plan.',openingClue:'[fl.target.need] Vägen till säkerhet går via [fl.method.place]. [witness] kan hjälpa gruppen att förbereda passagen.'},
  claims:{openingText:'Vid [placeStart] lägger [guide] fram sin beställning och väntar på gruppens villkor. Gruppen kan fråga vad [fl.target.subject] ska styrka, vem som kan lämna ut handlingen och vilken rätt [guide] själv gör anspråk på. [witness] visar var undersökningen kan börja.',openingClue:'[fl.target.detail] [witness] pekar ut [ctx.site] som första spår till handlingen. Gruppen kan välja hur öppet den vill söka efter originalet.'},
  borrowed:{openingText:'Vid [placeStart] beskriver [guide] [fl.target.subject] och var det brukade förvaras. Gruppen kan be om ett låne- eller mottagningsbevis innan den lovar att hämta tillbaka föremålet. [witness] visar var spåret till den senaste innehavaren börjar.',openingClue:'Så känns föremålet igen: [fl.target.detail] Första spåret finns vid [ctx.site]. Vem som har rätt att förfoga över föremålet behöver fortfarande undersökas.'}
};
const evidence={
  map:{title:'Kartans saknade vägvisning',read:'Två nötta kartbitar läggs bredvid varandra. Samma vägskäl syns på båda, men den sista vägvisningen är avbruten.',challenge:'Låt gruppen jämföra kartdelarna och hitta de gemensamma punkterna. När delarna passas ihop får de nästa plats att söka på. Tidspressen avgör hur noggrant de hinner förbereda färden.'},
  witness:{title:'Samtalet med [witness]',read:'[witness] ser sig omkring innan samtalet börjar och ber att få tala utan åhörare.',challenge:'Låt gruppen ordna ett ostört samtal och fråga vad [witness] faktiskt såg. Trygghet öppnar samtalet; ge vittnesmålet när gruppen löst den praktiska situationen.'},
  seal:{title:'Sigillet på kvittot',read:'Två sigillavtryck ligger på bordet. I det sneda ljuset syns en liten ojämnhet i den ena kanten.',challenge:'Låt gruppen jämföra avtrycken med kontrollavtrycket. När hacket hittas blir det tydligt vilket kvitto som leder vidare. Låt jämförelsen ge ett namn och en destination; de inblandade får sedan förklara vad som hände.'},
  ledger:{title:'Luckan i registret',read:'En rad sidnummer avbryts mitt i följden. I marginalen på föregående blad finns en hänvisning till en annan volym.',challenge:'Låt gruppen följa hänvisningen och få fram registerposten. Ge dess namn och destination som tydlig information; ett slag kan avgöra tidsåtgång eller om någon märker undersökningen.'},
  craft:{title:'Spåret till verkstaden',read:'En äldre yta bryts av en ljusare lagning. Verktyget som användes har lämnat ett ovanligt treflikigt märke.',challenge:'Låt gruppen undersöka lagningen och följa märket till verkstadens arbetsbok. Arbetsordern ska ge en person och en leveransadress som går att följa upp.'},
  echo:{title:'Minnet av [fl.target.subject]',read:'I stenen rör sig en blek bild av en tidigare händelse. Rösterna stannar upp som om de väntar på en fråga.',challenge:'Låt spelarna välja vad de vill få veta. En fråga om [ctx.echoPurpose] visar ledtråden även om ordvalet skiljer sig från förslaget. Beskriv att ekot bleknar efter svaret.'}
};
const routes={
  machinery:'Ett gammalt maskineri står stilla. Ett reglage syns på var sida om avspärrningen.',
  'mountain-pass':'Under rasbranten delar sig leden. Löst grus rinner från den smalare stigen.',
  ferry:'Färjan ligger på den motsatta stranden. Den slaka draglinan skär en mörk båge över vattnet.',
  tunnel:'En smal servicetunnel fortsätter under avspärrningen. Längre in sticker en sidolucka ut ur väggen.',
  ropeway:'En lastkorg hänger orörlig mellan stolparna. Den låsta motvikten vilar nära marken.',
  'root-path':'Täta rötter ligger tvärs över stigen. När någon nynnar rör de sig svagt åt sidan.',
  'hidden-stairs':'Bakom stödmuren fortsätter en trappa uppåt. De nedersta tre stegen saknas.',
  'gate-papers':'Vid vägposten väntar en vakt med ett register. Dörren till tjänsterummet är stängd.'
};
export function sceneGuidance(frame,method){
  const clue=evidence[method?.id];
  const investigation=['signal','claims','borrowed'].includes(frame.key);
  const travel=clue?{travelTitle:clue.title,travelRead:clue.read,travelChallenge:clue.challenge}:investigation?{
    travelTitle:'Undersökningen av [fl.target.subject]',travelRead:'Vid [fl.method.place] väntar nästa del av undersökningen.',travelChallenge:'Låt gruppen undersöka spåret vid [fl.method.place]. Ge den beskrivna ledtråden när de undersöker rätt sak och låt den visa hur de kan [ctx.goal].'
  }:{
    travelTitle:'Vägen via [fl.method.place]',
    travelRead:routes[method?.id]??'Vid [fl.method.place] finns den väg eller ledtråd ni söker.',
    travelChallenge:'Låt gruppen beskriva hur den vill ta sig vidare via [fl.method.place]. Använd ledtråden för att visa en möjlig lösning och låt tidsåtgång, arbetsfördelning och risk påverka valet.'
  };
  return {...openings[frame.key],...travel,finalTitle:frame.key==='escape'?'Passagen till säkerheten':frame.key==='restore'?'Skyddet vid [placeEnd]':'Mötet vid [placeEnd]',
    finalRead:frame.key==='escape'?'Vägen till [placeEnd] går via [fl.method.place]. På andra sidan finns den skyddade samlingsplatsen.':'[placeEndDetail]'};
}
