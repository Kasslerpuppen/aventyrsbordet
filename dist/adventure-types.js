// Types choose a play structure. Causes supply the concrete facts and resources.
export const typeDefinitions={
  Mysterium:{focus:'control',edges:[['entry','witness'],['entry','control'],['witness','source'],['witness','control'],['control','source']]},
  Kupp:{focus:'control',edges:[['entry','witness'],['entry','source'],['witness','control'],['source','control']]},
  Räddning:{focus:'source',edges:[['entry','witness'],['entry','control'],['witness','source'],['control','source'],['entry','source']]},
  Expedition:{focus:'source',edges:[['entry','witness'],['entry','control'],['witness','source'],['control','source']]},
  Försvar:{focus:'source',edges:[['entry','witness'],['entry','control'],['entry','source'],['witness','source'],['witness','control']]},
  Förhandling:{focus:'control',edges:[['entry','witness'],['entry','control'],['entry','source'],['witness','source'],['witness','control'],['control','source']]}
};
export const situationTypes=Object.keys(typeDefinitions);
export const focusFor=(type,cause)=>type==='Räddning'?cause.rescueAt:typeDefinitions[type]?.focus;
export function edgesFor(type,longer){
  const edges=typeDefinitions[type]?.edges.map(edge=>[...edge]);if(!edges)throw Error('Äventyrstypen saknas.');
  if(longer)edges.push(['entry','reserve'],['reserve','witness'],['reserve','source']);return edges;
}
export function goalFor(type,c){
  const goals={
    Mysterium:'Klargör varför situationen har uppstått och gör det möjligt för orten att agera på sanningen.',
    Kupp:'Skaffa tillgång till '+c.asset+' och bestäm hur tillgången ska användas.',
    Räddning:'Få '+c.victims+' från [site.'+c.rescueAt+'] till säkerhet.',
    Expedition:'Undersök [site.source] och kartlägg '+c.expedition.discovery+'. För tillbaka upptäckterna till [site.entry].',
    Försvar:'Skydda '+c.defense.protect+' tills '+c.defense.holdUntil+'.',
    Förhandling:'Få fram genomförbara villkor mellan [guide] och [opponent], med ett första åtagande som båda kan kontrollera.'
  };return goals[type];
}
export function structureFor(type,c,facts){
  const structures={
    Mysterium:{label:'Oberoende undersökningsspår',details:[['Det som behöver förstås',facts.map(f=>f.text).join(' ')],['Öppna spår','Börja med vittnen, dokument eller själva anläggningen. Varje nödvändig slutsats har belägg på minst tre platser.'],['När underlag saknas','Låt gruppen jämföra andra källor eller pröva fakta på plats; en enskild person eller undersökning är aldrig enda vägen.']]},
    Kupp:{label:'Mål, bevakning och vägar ut',details:[['Målet',c.asset+' vid [site.control].'],['Vaktens rutin',c.security.routine],['En fysisk svaghet',c.security.weakness],['Tillträde med förevändning',c.security.cover],['Vägen ut',c.security.exit]]},
    Räddning:{label:'De utsatta och räddningens villkor',details:[['Vilka och var',c.victims+' vid [site.'+c.rescueAt+'].'],['Vad de behöver',c.victimNeed],['Det som måste säkras',c.rescueRisk],['Två resursspår','[witness] kan bidra med utrustning. [opponent] förfogar över en tillgång som kan göra räddningen lättare. Båda kan nås direkt från ingången.'],['Ett räddat läge','Alla utsatta är räknade och har nått mottagningsplatsen vid [site.entry]. Skyddet eller försörjningen kan fortfarande behöva lösas.']]},
    Expedition:{label:'Vägval, upptäckter och återfärd',details:[['Det som ska kartläggas',c.expedition.discovery+'.'],['Den förberedda vägen',c.expedition.slow],['Den snabbare vägen',c.expedition.fast],['Det gruppen måste bära',c.expedition.burden],['Förbrukning och reserv','Planera proviant för både ut- och återfärd. En extra tidsperiod för undersökning förbrukar också en del av färdreserven; ange vad gruppen avstår innan den fortsätter.'],['Vägen tillbaka','Återvänd med kartor, belägg eller räddade personer till [site.entry]. En undersökt plats kan också öppna en annan hemväg.']],routeChoices:[{via:'witness',pace:'Långsammare, med förberedelser',action:c.expedition.slow,cost:'Tar en extra tidsperiod; ger kunskap och utrustning för nästa etapp.'},{via:'control',pace:'Snabbare, med större beroende',action:c.expedition.fast,cost:'Sparar en etapp men binder gruppen till tillträde, uppmärksamhet eller ett löfte.'}]},
    Försvar:{label:'Hotets framryckning och försvarets prioriteringar',details:[['Det som ska skyddas',c.defense.protect+'.'],['Håll tills',c.defense.holdUntil+'.'],['Om försvaret brister',c.defense.failure],['Hotets förberedelse',c.defense.advance],['Var utvecklingen kan brytas',c.defense.weakness],['Det räcker inte till allt',c.defense.tradeoff],['Reservplanen','Bestäm en säker mottagningsplats vid [site.entry]. Om en position överges ska människor och kvarvarande resurser kunna flyttas dit.']],priorities:[{siteKey:'entry',label:'Skydda människor',effect:c.victimNeed},{siteKey:'witness',label:'Bygg handlingsutrymme',effect:c.sites.witness.change},{siteKey:'source',label:'Bryt hotets förutsättning',effect:c.defense.weakness}]},
    Förhandling:{label:'Parternas villkor och ett prövbart avtal',details:[['[guide] vill',c.roles.guide.goal+'.'],['[opponent] vill',c.roles.opponent.goal+'.'],['En möjlig bytesaffär',c.negotiation.offer],['Gränsen för en uppgörelse',c.negotiation.redLine],['Vem kan kontrollera löftet?',c.negotiation.guarantee],['Om samtalet bryter samman','Parterna behåller sina faktiska resurser och handlingsmöjligheter. Gruppen kan söka mer underlag vid [site.witness], hjälpa de utsatta eller välja en lösning som minskar beroendet av avtalet.']],terms:{offer:c.negotiation.offer,redLine:c.negotiation.redLine,guarantee:c.negotiation.guarantee}}
  };return structures[type];
}
export function approachesFor(c,config,relation,focus){
  const price={time:'Förberedelserna tar en extra tidsperiod. Visa nästa hotsteg och låt gruppen välja om den vill ta den tiden.',resources:'Utrustning, bärhjälp eller reservmaterial binds i lösningen. Bestäm den konkreta resursen och vem som behöver få tillbaka den.',promise:'Gruppen gör ett framtida åtagande gentemot en namngiven part. Skriv vad som ska vara uppfyllt och när.'}[config.cost];
  const plan=(id,label,action,success,setback,cost=success+' '+price)=>({id,label,action,success,cost,setback,sceneKey:focus});
  if(config.type==='Expedition')return [
    plan('survey','Mät den förberedda vägen',c.expedition.slow+' Dokumentera vägvalen för återfärden.','Gruppen får en kontrollerad färdväg och belägg om '+c.expedition.discovery+'.','Ett hinder stoppar etappen. Gruppen kan återvända med delresultat eller söka den snabbare vägen genom [site.control].'),
    plan('shortcut','Pröva den snabba förbindelsen',c.expedition.fast+' Bestäm hur gruppen kommer tillbaka om tillträdet ändras.','Gruppen når undersökningsplatsen snabbare men behöver säkra återfärden.','Tillträdet eller faran stoppar genvägen. Spåret genom [site.witness] finns kvar.'),
    plan('relay','Lägg upp en färd med avlösning','Låt [guide] ordna mottagning och reserv vid [site.entry] medan [witness] förbereder nästa etapp. '+c.expedition.burden,'Fynd och personer kan föras hem i omgångar och en fri reserv finns för ett nytt försök.','Avlösningen hinner inte fram. Gruppen kan vända medan den ännu har färdreserv, eller uttryckligen avstå en del av lasten.')
  ];
  if(config.type==='Försvar')return [
    plan('hold','Håll den viktigaste skyddspunkten','Samla resurser från [guide] för att skydda '+c.defense.protect+'. '+c.defense.tradeoff,'Den valda skyddspunkten håller och de människor eller resurser som prioriterats finns kvar. Andra behov kan återstå.','Skyddspunkten kan inte hållas. Flytta folk och kvarvarande resurser till [site.entry] eller byt till en åtgärd mot orsaken.'),
    plan('interrupt','Bryt hotets förutsättning',c.defense.weakness+' Ta hjälp av [witness] och använd det som faktiskt finns att tillgå.','Den brutna förutsättningen hindrar det berörda hotsteget; DM anger vilka världsvillkor som faktiskt ändrats.','Ingreppet stannar vid hindret. De förberedda skyddspunkterna och förhandlingen om resurser finns kvar.'),
    plan('withdraw','Rädda det som kan föras undan','Ordna en skyddad väg för '+c.victims+' och andra utsatta till [site.entry]. '+c.victimNeed,'De prioriterade personerna är i säkerhet. Försvaret kan ge upp mark eller lämna andra resurser åt hotets utveckling.','Återvägen är inte säkrad. Håll ett tillfälligt skydd vid [site.witness] och begär konkret hjälp från [opponent].')
  ];
  if(config.type==='Förhandling')return [
    plan('exchange','Byt konkreta åtaganden',c.negotiation.offer+' '+relation.offer,'Parterna har ett avgränsat avtal där båda kan ange vad de får och vad de ska göra. '+c.negotiation.guarantee,'Någon part kan inte uppfylla sitt löfte. Återgå till dess verkliga resurser och sök en mindre uppgörelse.'),
    plan('trial','Börja med ett kontrollerat första steg','Pröva en begränsad del av uppgörelsen innan större resurser överlåts. '+c.negotiation.guarantee,'Ett första åtagande har genomförts inför vittnen. Det ger grund för fortsatt samarbete utan att avgöra alla anspråk.','Prövningen visar att villkoren inte håller. Underlaget finns kvar och parterna kan ändra omfattningen.'),
    plan('separate','Minska beroendet av avtalet','Förbered en egen lösning med [witness]: '+c.alternative+'. Redovisa vilken fråga parterna fortfarande behöver avgöra.','Ett konkret behov kan tillgodoses medan de kvarvarande anspråken hålls öppna.','Den oberoende lösningen räcker inte. Gruppen kan återvända till en mindre bytesaffär med tydligare kunskap om det som saknas.')
  ];
  const rescue=config.type==='Räddning',mystery=config.type==='Mysterium';
  const result=rescue?c.victims+' når en säker mottagningsplats.':mystery?'Orsaken kan beläggas inför parterna och en konkret åtgärd kan påbörjas.':'Gruppen får avtalad tillgång till '+c.asset+'.';
  return [
    plan('agreement',rescue?'Ordna en gemensam räddning':'Förhandla om tillgången',relation.offer+' Använd resurserna för att '+(rescue?'hämta '+c.victims:c.relief)+'.',result+' [opponent] får ett konkret åtagande som går att följa upp.','Parterna godtar inte villkoren. Spåren och hjälpen vid [site.witness] finns kvar.'),
    plan('practical',rescue?'Säkra en egen väg ut':mystery?'Pröva en oberoende lösning':'Skapa ett alternativ till kuppen','Ta hjälp av [witness] för att '+(rescue?'säkra platsen och flytta '+c.victims:c.alternative)+'. '+(rescue?c.victimNeed:''),rescue?result:'Ett konkret behov kan tillgodoses utan att gruppen först måste ta kontroll över '+c.asset+'.','Arbetet stannar vid hindret. Gruppen kan återvända med utrustning eller söka en uppgörelse.'),
    plan('direct',mystery?'Lägg fram underlaget öppet':rescue?'Begär omedelbar hjälp på plats':'Ta kontroll över tillgången',mystery?'Jämför oberoende belägg och be [guide] och [opponent] svara på samma konkreta uppgifter.':rescue?'Visa vilka som är utsatta och begär att tillgängliga resurser används till räddningen. '+c.rescueRisk:'Använd den observerade rutinen eller en annan tillträdesväg för att komma åt '+c.asset+'. Planera hur tillgången lämnar platsen.',rescue?result:mystery?'De jämförda beläggen gör att parterna kan bedöma orsaken utifrån samma underlag.':'Gruppen har tagit kontroll över '+c.asset+'. Parterna vet vilken lösning den driver.','Motståndet skärps och gruppens plan kan bli känd. Det går fortfarande att dra sig tillbaka och pröva ett annat angreppssätt.')
  ];
}
