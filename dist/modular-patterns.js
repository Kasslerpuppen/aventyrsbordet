// Bind intentions and evidence to the focus's actual function. A relationship
// never dictates a scene order or a compulsory solution.
export function patternContext(p, f) {
  const access=p.id==='access', pursuit=p.id==='pursuit';
  const original=access||pursuit;
  const person=f.kind==='person';
  let pattern={...p};
  let opponentPlan=f[access?'accessPlan':'pursuitPlan'];
  let final=f[access?'accessFinal':'pursuitFinal'];
  let afterHelp=f[access?'accessAfterHelp':'pursuitAfterHelp'];
  let preparation=f[access?'accessPreparation':'pursuitPreparation'];
  let leverage=access?f.exchange:p.leverage;
  let relationText=person&&access?'[guide] behöver hjälp med passagen. [opponent] har förbjudit [witness] att arbeta åt andra båtlag. [witness] ställer dessutom ett eget villkor: familjen ska först föras till säkerhet.':p.relation;
  let origin='[opponent] tänker '+opponentPlan+'. [guide] behöver samtidigt hjälp med att '+f.function+'.';
  let sourceSee=f.sourceSee,sourceDo=f.sourceDo;
  let sourceResistance=access?'Vakterna visar ordern om ensamrätt och stoppar obehöriga ingrepp. '+f.sourceRisk:'Det förberedda ingreppet hotar platsen. '+f.sourceRisk;
  let firstStep=p.firstStep;
  let progressLabel='Motpartens genomförande';
  let agreementAction=p.offer+' '+leverage+' Be [opponent] återkalla ordern och genomför sedan hjälpen åt de berörda.';
  let agreementSuccess='Ordern är återkallad, de berördas behov har tillgodosetts och motparten har fått den ersättande lösning som faktiskt avtalades.';
  let interruptAction=p.weakness+' Ordna att manskapet avstår, återkalla ordern eller gör de nödvändiga resurserna otillgängliga.';
  let interruptSuccess='Det planerade ingreppet kan inte fullföljas. De berörda behöver fortfarande få sin konkreta hjälp.';
  let controlLimit='Planen behöver resurser, tillträde och ett beslut som fortfarande kan genomföras. '+p.weakness;
  let planEvidence=access?f.accessEvidence:f.pursuitEvidence;
  let extraFact=null;
  if(p.id==='missing'){
    opponentPlan='avsluta den organiserade efterspaningen om inget kontrollerbart spår kommer fram';
    origin=f.subject+' saknas från [site.source]. [guide] behöver hjälp med att '+f.function+'. [opponent] har förberett en förlustrapport, men vet inte var målet finns.';
    relationText='[guide] behöver ett återfunnet mål. [opponent] behöver avgränsa sökandet och undvika att binda sina sista resurser vid obekräftade uppgifter. '+(person?'Den försvunna personen har egna skäl och kan inte lovas bort som ersättning.':'[witness] kan hjälpa till att jämföra spår och vad som faktiskt har försvunnit.');
    leverage=f.missing.reason;
    sourceSee=f.missing.sign;sourceDo='Undersök det sista säkra spåret, jämför journalen och välj vilken källa som ska följas upp.';
    sourceResistance='En ofullständig anteckning säger inte ensam vad som hänt. Grundinformationen finns också vid [site.entry] och [site.witness].';
    preparation='Sökpatrullerna återvänder från sina sista områden och utrustningen görs klar att föras bort.';
    final='Den organiserade efterspaningen avslutas utan att målet återfunnits. De berörda står utan den hjälp som behövs.';
    afterHelp='Den organiserade efterspaningen avslutas. Hjälpen som redan genomförts och de belägg som gruppen samlat finns kvar.';
    progressLabel='Efterspaningens sista resurser';
    agreementAction='Lägg fram ett kontrollerbart spår för [opponent] och avgränsa nästa sökområde. '+f.missing.request+'. Genomför sedan hjälpen åt de berörda.';
    agreementSuccess='Målet har återfunnits, hjälpen är genomförd och efterspaningen kan avslutas med ett riktigt besked.';
    interruptAction='Ordna en extra arbetsperiod för sökandet eller ta över patrullens andra uppgifter. Ange vilka resurser som faktiskt gör uppskovet möjligt.';
    interruptSuccess='Resursgränsen har skjutits undan för denna efterspaning. Målet behöver fortfarande återfinnas och hjälpen genomföras.';
    controlLimit='Ett uppgivet fynd behöver kunna kontrolleras. Sökpatrullerna kan inte stanna enbart på ett löfte om att något kanske finns.';
    planEvidence=f.missing.trace;
    extraFact={id:'where',text:f.missing.trace+' Målet finns vid [site.refuge].',clues:[
      ['entry','vittne','Ett oberoende vittne kan ange riktningen. '+f.missing.trace],
      ['witness','journal','Den sparade journalen anger de fasta landmärkena på vägen till [site.refuge]. '+f.missing.reason],
      ['source','fysiskt spår',f.missing.sign+' '+f.missing.trace]
    ]};
  }else if(p.id==='accusation'){
    opponentPlan=f.accusation.sanction;
    origin='[opponent] hävdar att '+f.accusation.claim+' och tänker '+opponentPlan+'. [guide] behöver samtidigt hjälp med att '+f.function+'.';
    relationText='[guide] behöver hjälp och vill hindra en sanktion på felaktig grund. [opponent] tror på anklagelsen och vill visa att en verklig fara tas på allvar. [witness] kan hjälpa till att pröva underlaget.';
    leverage=f.accusation.truth[0].toLocaleUpperCase('sv-SE')+f.accusation.truth.slice(1)+'.';
    sourceResistance='Anklagelsens följder märks här. Det finns tid att undersöka platsen innan uppbådet når fram. '+f.sourceRisk;
    preparation='Uppbådet får verkställighetsordern och tar med sig de redskap som sanktionen kräver.';
    final=f.accusation.final;afterHelp=f.accusation.afterHelp;
    agreementAction='Jämför oberoende belägg om anklagelsen: '+f.accusation.proof+'. Låt [opponent] pröva huvuduppgiften, återkalla den felaktiga sanktionen och genomför hjälpen åt de berörda.';
    agreementSuccess='Den avgörande anklagelsen har vederlagts, sanktionen är återkallad och hjälpen åt de berörda är genomförd. Bestäm hur det riktiga felet ska hanteras.';
    interruptAction='Ordna ett uppskov med ett kontrollerbart motbevis eller få uppbådet att avstå från den aktuella sanktionen. Den verkliga orsaken kan fortfarande behöva redas ut.';
    interruptSuccess='Sanktionen kan inte genomföras i sitt nuvarande skick. De berörda behöver fortfarande sin konkreta hjälp och ett klart besked om orsaken.';
    controlLimit='Kan skjuta upp sanktionen när ett avgörande påstående har motsagts. Enbart allmänna försäkringar förändrar inte underlaget.';
    planEvidence='Sanktionens avsedda redskap och den publicerade anklagelsen går att jämföra här.';
    extraFact={id:'truth',text:f.accusation.truth+'.',clues:[
      ['entry','vittne','De berörda återger vad de själva såg och när det hände. Jämför uppgifterna med '+f.accusation.proof+'.'],
      ['witness','arbetsunderlag','Det sparade arbetsunderlaget belägger följande: '+f.accusation.truth+'.'],
      ['source','undersökning','En undersökning på plats går att jämföra med '+f.accusation.proof+'. Den visar att '+f.accusation.truth+'.']
    ]};
  }else if(p.id==='dependency'){
    opponentPlan=f.dependency.need+' innan den egna delen av insatsen påbörjas';
    origin='[guide] behöver hjälp med att '+f.function+'. [opponent] vill först '+f.dependency.need+'. '+f.dependency.risk+'. Båda väntar på att den andra ska börja.';
    relationText='[guide] och [opponent] behöver olika delar av samma arbete. [opponent] kan '+f.dependency.pledge+', men vill inte bära hela risken för det första steget. '+f.dependency.risk+'.';
    leverage=f.dependency.risk+'. Ett begränsat och kontrollerbart utbyte kan minska den första risken.';
    preparation='Parterna börjar frigöra de resurser som ännu inte fått en genomförbar uppgift.';
    final='De fria resurserna används till andra uppgifter och den gemensamma insatsen stannar. De berörda behöver en annan lösning.';
    afterHelp='Parterna avvecklar sin ursprungliga gemensamma plan. Redan genomförd hjälp och fungerande ersättningar finns kvar.';
    progressLabel='Vad väntan kostar parterna';
    sourceResistance='Det som saknas är en överenskommen första insats med faktiska resurser. '+f.sourceRisk;
    agreementAction=p.offer+' [opponent] kan '+f.dependency.pledge+'. '+f.dependency.risk+'. Genomför utbytet och hjälpen i den ordning eller samordning gruppen väljer.';
    agreementSuccess='Båda har genomfört sina avgränsade åtaganden och de berörda har fått hjälp. Den ursprungliga väntan är bruten.';
    interruptAction=p.weakness+' Ordna den reserv eller begränsade första insats som faktiskt gör att arbetet kan börja.';
    interruptSuccess='Startvillkoret har undanröjts. Det gemensamma arbetet kan börja, men hjälpen räknas först när det är genomfört.';
    controlLimit='Kan genomföra sin del när den egna konkreta risken har minskat. Har inte resurser att göra båda delarna själv.';
    planEvidence='De ofullbordade arbetslistorna visar vad vardera parten väntar på. '+f.dependency.risk+'.';
  }
  pattern={...pattern,relation:relationText,leverage,firstStep};
  return {pattern,opponentPlan,final,afterHelp,preparation,leverage,relationText,origin,sourceSee,sourceDo,sourceResistance,
    firstStep,progressLabel,agreementAction,agreementSuccess,interruptAction,interruptSuccess,controlLimit,planEvidence,extraFact,original};
}
