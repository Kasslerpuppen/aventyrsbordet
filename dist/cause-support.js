// Type-specific preparation for the first four published causes. Later causes
// keep the same fields with their authored content in more-causes.js.
const originalSupport={
  water:{
    expedition:{discovery:'vattenflödets fördelning och en brukbar förbiledning',slow:'Ta ritning och rep från rörmakaren och följ de torra rännorna till fördelningsbrunnen.',fast:'Sök tillträde genom cisternens servicegång; det går snabbare men kräver att vakternas tillträdesfråga löses.',burden:'Rördelar och klätterutrustning kräver bärare som annars skulle kunna frakta vatten.'},
    defense:{protect:'hushållens gemensamma vattenutdelning',advance:'Cisternens vatten binds till karavanens leverans medan ortens reserver sinar.',weakness:'En frisläppt ranson eller en återöppnad ledning bryter beroendet av cisternen.',tradeoff:'Bärare kan dela ut vatten eller flytta rördelar; vattenbyggaren kan förbereda luckan eller leda räddningen först.'},
    negotiation:{offer:'En begränsad cisternranson lämnas ut direkt medan hushållen hjälper till att ordna en ersättande leverans.',redLine:'Hushållen behöver en faktisk vattenranson; cisternens innehavare kräver en trovärdig lösning för den betalda leveransen.',guarantee:'Två utsedda bärare mäter både den fria ransonen och karavanens återstående leverans.'},
    exposure:'Reparatörerna behöver hjälp upp från avsatsen innan vatten släpps på.',
    creatures:[{monsterId:'guard',siteKey:'control',count:2,role:'Guard används för cisternens två vaktposter när spelvärden behövs.',signs:'Vakterna kontrollerar leveransbevis och räknar tunnor.',approach:'Förhandla om tillträde, visa ett leveransbevis eller använd en annan vattenväg.'}],
    changes:{entry:'En ordnad utdelning hjälper hushållen direkt och ger arbetsro för en varaktig lösning.',witness:'En färdig förbiledning öppnar ett vattenflöde som inte beror på cisternens villkor.',control:'En fri cisternranson ger hushållen andrum. Ändrade leveransvillkor kan frigöra reserven.',source:'När reparatörerna säkrats kan luckan ställas tillbaka så brunnarna får vatten igen.',reserve:'En tätad vattenränna gör förbiledningen brukbar.'}
  },
  bell:{
    expedition:{discovery:'gränsstenarnas skick och en framkomlig väg för väktare och skyddsklocka',slow:'Hämta bår och kunskap om gränstecknen från klockgjutaren och följ den markerade gränsen.',fast:'Gå från magasinet genom gravfältets korta väg; utan återställt skydd kan spöken röra sig i stråket.',burden:'Klockans transportvagga och den sårade väktarens bår kräver olika bärare.'},
    defense:{protect:'de bebodda husen närmast gravfältet',advance:'Skyddet försvagas medan klockan förbereds för överlämning och väktarnas material används.',weakness:'En återförd klocka eller förnyade gränstecken kan hålla skyddet verksamt.',tradeoff:'Frivilliga kan bära klockan, hämta den sårade eller hålla nattvakt; varje uppgift binder samma begränsade händer.'},
    negotiation:{offer:'Klockan lämnas tillbaka mot annan bevittnad säkerhet för soldaternas lön.',redLine:'Tornets förvaltare behöver fungerande skydd; den löneansvariga kräver en faktisk garanti för betalningen.',guarantee:'Klockgjutaren bevittnar återställningen och en namngiven garant skriver under den ersättande säkerheten.'},
    exposure:'En sårad väktare behöver bärhjälp och de andra stannar hos sin följeslagare.',
    creatures:[{monsterId:'ghost',siteKey:'source',count:1,role:'Ghost är 5e-referensen för de dödas andar när en varelse behöver spelvärden.',signs:'Fuktiga fotspår och rörelser på andra sidan gränsstenarna.',approach:'Undersök orsaken till det brutna skyddet och återställ ritens förutsättningar. Rit och klocka är äventyrets lokala skydd; spöket använder sin ordinarie 5e-profil.'}],
    changes:{entry:'När klockan återförs hit och ljuder kan kvällsskyddet återställas.',witness:'En färdig bår gör den sårade väktaren flyttbar. Transportvaggan gör klockan möjlig att återföra oskadad.',control:'Annan säkerhet för lönen kan frigöra klockan. En olovlig flytt lämnar soldaternas lönekrav olöst.',source:'Förnyade gränstecken och en nattvakt kan hålla andarna inne medan väktarna får hjälp.',reserve:'Materialet räcker till nya gränstecken och stugan kan ge de räddade skydd.'}
  },
  bridge:{
    expedition:{discovery:'en säker överfart och brofästenas faktiska bärighet',slow:'Samla rep och sittsele i verkstaden och kontrollera den gamla linbanan före överfarten.',fast:'Förhandla om en omedelbar färjetur från malmkajen; turen kräver en lösning för den bokade lasten.',burden:'Stödplank och resenärernas packning konkurrerar om bärarnas och färjans utrymme.'},
    defense:{protect:'resenärernas läger och en fortsatt överfart mellan stränderna',advance:'Den sista malmturen förbereds medan det lösa brofästet belastas.',weakness:'Ett säkrat malmupplag frigör färjan; en fungerande linbana ger en andra förbindelse.',tradeoff:'Verkstadsfolket kan säkra malmen eller bygga linbanan, och mottagningsbryggan behöver också folk.'},
    negotiation:{offer:'Malmen läggs i ett säkrat upplag mot en namngiven transportgaranti så att färjan kan föra över resenärerna.',redLine:'Resenärerna måste få en säker överfart och besättningen behöver ett hållbart betalningslöfte.',guarantee:'Malmköparens ombud bevittnar upplaget och kvitterar vem som ansvarar för nästa transport.'},
    exposure:'Resenärerna väntar vid den lösa kanten. En skadad person behöver sittsele eller färjetransport.',creatures:[],
    changes:{entry:'En säkrad mottagningsbrygga gör att resenärerna kan tas om hand utan en ny olycka.',witness:'Rep, sittsele och motvikt öppnar en passage oberoende av färjans bokning.',control:'Ett säkrat malmupplag frigör plats på färjan utan att malmen behöver gå förlorad.',source:'Stöttad kant och en färdig överfart gör det möjligt att få resenärerna över vattnet.',reserve:'Ett täckt upplag ger färjeföraren något konkret att erbjuda malmköparen.'}
  },
  grain:{
    expedition:{discovery:'kvarnens säkra arbetsvägar och ett sätt att återuppta malningen',slow:'Ta spärrkilar och stege från kvarnbyggaren och kontrollera hjulets låsning innan loftet nås.',fast:'Sök säd och hjälp vid magasinet och gå till kvarnen via lastgången; tillträdet kan kräva en garanti.',burden:'Reservaxeln behöver bärare som annars kan flytta sädesransoner eller hjälpa kvarnfolket ned.'},
    defense:{protect:'ortens matutdelning och kvarnens återstående funktion',advance:'Reservmjölet används medan fraktlaget förbereder att föra bort säden.',weakness:'En första frisläppt ranson och hushållens handkvarnar kan ge mat utan att invänta en full reparation.',tradeoff:'Händer behövs till handmalning, axeltransport och räddning, och samma hushåll står för hjälpen.'},
    negotiation:{offer:'En bevittnad första ranson lämnas ut mot garanti medan kvarnfolket får arbetskraft och material för reparationen.',redLine:'Bagarna behöver faktiskt mjöl till dagens bröd; handlaren vill inte förlora både säd och betalningslöfte.',guarantee:'Ransonen kvitteras av två bagare och en namngiven garant svarar för rådets första betalning.'},
    exposure:'Kvarnfolket sitter på ett skadat loft och behöver en säkrad väg ned.',
    creatures:[{monsterId:'guard',siteKey:'control',count:2,role:'Guard används för magasinets vaktposter när spelvärden behövs.',signs:'Vakterna jämför varje uttag med utlämningsboken.',approach:'Ordna ett kvitterat uttag, förhandla om ranson eller välj en annan väg till försörjningen.'}],
    changes:{entry:'En ranson och samordnad handmalning ger bröd medan kvarnen repareras.',witness:'Den inpassade reservaxeln gör en reparation möjlig när kvarnen säkrats.',control:'En bevittnad garanti kan frigöra en första ranson och skjuta upp försäljningen.',source:'När hjulet spärrats kan kvarnfolket hämtas ned. En ny axel kan sedan återställa mjölproduktionen.',reserve:'Samordnade handkvarnar ger mjöl även när den stora kvarnen står stilla.'}
  }
};
const defenseEnds={
  water:['en fri vattenranson eller en fungerande förbiledning har säkrats','Den gemensamma utdelningen bryter samman och hushållen blir helt beroende av cisternens villkor.'],
  bell:['klockan åter ljuder eller förnyade gränstecken och nattvakt håller skyddet','Andarna når husen närmast gravfältet och väktarna måste lämna sin skyddslinje.'],
  bridge:['en säker överfart kan hållas öppen för resenärerna','Det lösa brofästet måste överges innan en säker överfart finns; gruppen får rädda människor genom en brådskande reträtt.'],
  grain:['handmalning och en första sädleverans håller hushållen med bröd','Matutdelningen upphör och kvarnens återstående funktion riskeras vid osäkrat arbete.'],
  waymarks:['den riktiga leden är märkt och nästa färdsällskap har passerat säkert','Nästa sällskap följer fel skyltar och fler personer fastnar vid stenbrottet.'],
  guardian:['en säker utgång hålls öppen eller väktarens order har ändrats','Den spruckna balkongen kan inte längre skyddas och arbetarna måste flyttas akut.'],
  owlbear:['arbetarna har en säker väg och äggtransportens stråk går förbi bostäderna','Varelsens stråk når den oskyddade vägen och mottagningsplatsen måste överges.'],
  records:['de omtvistade tilldelningarna har fått ett bevittnat uppskov','Familjernas hem lämnas ut på den felaktiga kopians grund.'],
  rust:['en passage med trästöd håller och människorna kan röra sig utan att belasta järnet','Återstående järnförankringar försvagas och arbetsgolvet måste överges.'],
  impostor:['det verkliga sändebudet kan höras och överlämningen hålls pausad','Den falska överlämningen genomförs och de som skyddat originalet förlorar handlingsutrymme.'],
  fire:['de utsatta nåtts och branden inte längre kan spridas till grannhusen','Brandgränsen kan inte hållas och grannhusen måste utrymmas.'],
  treaty:['en bevittnad avlösning håller nattpassagen öppen','Nästa skift nekas passage och fler arbetare blir kvar mellan luckorna.'],
  'border-alarm':['båda posteringarna har kvitterat ett uppskov och slutat förstärka larmet','En patrull går över gränsen och hotet om en verklig väpnad konflikt förverkligas.'],
  'missing-witness':['en skyddad utsaga är tagen eller ett bevittnat uppskov har vunnits','Förhandlingen avgörs utan vittnet eller en oskyddad förflyttning utsätter vittnet för nya påtryckningar.'],
  'unstable-excavation':['lyftet står still och en fristående stödrad bär grunden','Husens grund och arbetsbryggan förlorar stöd och en akut utrymning krävs.'],
  'stranded-convoy':['en bemannad räddningsväg och mottagning håller tills besättningen är inne','Räddningsvägen försvinner under vattnet eller skrovet glider mot den oskyddade besättningen.']
};
export function supportedCause(cause){
  if(!cause)throw Error('Grundorsaken saknas.');
  const extra=originalSupport[cause.id]??{};
  const base={...extra,...cause},end=defenseEnds[cause.familyId??cause.id];
  return {...base,defense:{...base.defense,holdUntil:end[0],failure:end[1]},sites:Object.fromEntries(Object.entries(cause.sites).map(([key,site])=>[key,{...site,change:site.change??extra.changes?.[key]}]))};
}
