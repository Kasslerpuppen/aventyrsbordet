# 1 · De stulna skuggorna · Björkhed
Frö: Expeditionsprov-before-01
Val: {"family":"expedition","target":"release","foe":"raiders","barrier":"watch","asset":"passage","lair":"buried","twist":"captives","clock":"reinforcements","engine":3,"contentVersion":9,"seed":"Expeditionsprov-before-01","terrain":"Skog","theme":"Mysterium","length":"Kort äventyr","danger":"Medel","type":"Öppen situation"}

Start
Människorna vid Björkhed har förlorat sina skuggor och kan inte lämna platsen. Skuggklockan vid Jättesalen kan kalla skuggorna tillbaka. De plundrande soldaterna förvarar fyndet bland sitt byte och släpper det inte frivilligt.

Mål
Hämta skuggklockan och befria dem som blivit kvar innan förstärkningarna når fram i kväll.

Bakom kulisserna
De plundrande soldaterna förvarar fyndet bland sitt byte och släpper det inte frivilligt. Vägen in bevakas. Larmtrådar löper genom bjällror och vidare till spända fjädrar. En avskuren tråd löser ut larmet.

Situation
Vad som väntar inne på platsen: De plundrande soldaterna förvarar fyndet bland sitt byte och släpper det inte frivilligt. Vägen in bevakas. Larmtrådar löper genom bjällror och vidare till spända fjädrar. En avskuren tråd löser ut larmet.
En möjlig väg: Daeis har sett gångmärken vid Gångmynningen. De visar var en gammal väg mot Jättesalen börjar. Gången mynnar bakom första salen. Tre lösa stenblock täpper till den sista metern. Dra ut blocken ett i taget och staga valvet ovanför.
Platsen: En låg öppning i höjden leder ner till salar som är byggda för varelser större än människor.
Det som kan ändra läget: Vid Jättesalen finns också andra fångar. De kan inte ta sig därifrån själva och vet att fienden kommer tillbaka.
Om gruppen dröjer: Eldar tänds som signaler längs vägen mot Jättesalen. Fienden väntar fler av sina egna.

Personer
Den som ber om hjälp: hämta skuggklockan och befria dem som blivit kvar | Människorna vid Björkhed har förlorat sina skuggor och kan inte lämna platsen. Skuggklockan vid Jättesalen kan kalla skuggorna tillbaka. | hjälper dem som stannat hemma men har aldrig varit inne på den farliga platsen
Den som känner en möjlig väg in: hjälpa gruppen att komma förbi fienden | Gången mynnar bakom första salen. Tre lösa stenblock täpper till den sista metern. Dra ut blocken ett i taget och staga valvet ovanför. | vet hur hjälpmedlet används men vågar inte gå till gömstället ensam
Den som har varit inne på platsen: hjälpa gruppen att hitta fyndet och komma levande tillbaka | Spjutspetsar, sönderskurna seldon och spår efter ett tungt följe ligger kvar efter angreppet. | är skadad efter mötet med fienden och kan inte leda ett anfall

Platser
Björkhed: Solen lyser över gården, men människorna kastar inga skuggor. En av dem försöker gå ut genom grinden och stannar tvärt som inför en osynlig vägg. | Tala med Oriara Vägvisaren, hjälp dem som har flytt hit och följ spåret mot Jättesalen. | De som väntar här kan berätta vad de sett men vet inte hur läget inne på platsen har förändrats.
Överfallsplatsen: Spjutspetsar, sönderskurna seldon och spår efter ett tungt följe ligger kvar efter angreppet. | Undersök spåren och det som blivit kvar. Låt Durik Rostskägg visa vad som hände vid mötet med fienden. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Gångmynningen: Tempelvakten Daeis visar var den ristade tunnelkartan finns. Daeis har sett gångmärken vid Gångmynningen. De visar var en gammal väg mot Jättesalen börjar. | Följ med Daeis till Gångmynningen. Leta fram den ristade tunnelkartan i stenkistan vid gångens början och jämför ristningarna med höjderna runt gömstället. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Jättesalen: En låg öppning i höjden leder ner till salar som är byggda för varelser större än människor. | Ta er förbi vaktposterna, lägg om larmtrådarna eller dra bort bevakningen från ingången. | Vaktposterna står vid öppningen och där den stora trappan når ner till första salen. Brunnsschaktet ligger utanför deras sikt. Vägen in bevakas. Larmtrådar löper genom bjällror och vidare till spända fjädrar. En avskuren tråd löser ut larmet.

Möjligheter
learn: Undersök vägen in — Spana på platsen från skydd. Vaktposterna står vid öppningen och där den stora trappan når ner till första salen. Brunnsschaktet ligger utanför deras sikt. | {"informationKnown":false} => {"informationKnown":true}
get-counter: Hämta det som kan hjälpa er — Följ med Daeis till Gångmynningen. Leta fram den ristade tunnelkartan i stenkistan vid gångens början och jämför ristningarna med höjderna runt gömstället. | {"counterHeld":false} => {"counterHeld":true}
enter: Ta er förbi hindret — Gången mynnar bakom första salen. Tre lösa stenblock täpper till den sista metern. Dra ut blocken ett i taget och staga valvet ovanför. | {"informationKnown":true,"counterHeld":true,"barrierCleared":false} => {"barrierCleared":true}
escape-route: Öppna en väg tillbaka — Stötta valvet med bjälkar från första salen och dra ner de lösa blocken medan ingen står i passagen. Prova vägen innan någon bär ut ett tungt fynd eller för de befriade genom den. | {"routeReady":false} => {"routeReady":true}
face-foe: Möt fienden — Anfall, fånga eller driv bort de plundrande soldaterna. Använd platsen, överraska fienden eller dra bort den från de människor ni vill skydda. | {"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false,"barrierCleared":true}
other-captives: Befria de andra fångarna — Lossa fångarnas bojor, ge dem något att försvara sig med och hitta en samlingsplats bortom gömstället. | {"barrierCleared":true,"othersFree":false} => {"othersFree":true}
take: Hämta fyndet — Ta skuggklockan ur gömstället. Undersök hur föremålet sitter fast och vad som kan hända när det flyttas. | {"barrierCleared":true,"focusTaken":false,"targetLost":false} => {"focusTaken":true}
return: Ta er tillbaka med fyndet — För skuggklockan till Björkhed. Ta också med dem som har följt er in. | {"focusTaken":true,"routeReady":true,"returned":false} => {"returned":true}
finish: Använd det ni har hämtat — Använd skuggklockan vid Björkhed och för skuggorna tillbaka till sina ägare. | {"returned":true,"peopleExposed":true} => {"peopleExposed":false}
divert: Dra bort bevakningen — Skapa en avledning bortom ingången. Ta er in först när vakterna faktiskt lämnat en lucka i bevakningen. | {"informationKnown":true,"barrierCleared":false} => {"barrierCleared":true}
contain-foe: Stäng fienden inne — Få ut dem som behöver räddas. Spärra sedan gömställets utgångar med sten och bjälkar och håll de andra öppningarna bevakade. Fienden måste verkligen vara förhindrad att ta sig ut eller angripa bygden. | {"barrierCleared":true,"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}

Utveckling
När de första tecknen visar sig: Eldar tänds som signaler längs vägen mot Jättesalen. Fienden väntar fler av sina egna.
När faran faktiskt tilltar: Förtruppen når gömstället. Nya vaktposter sätts ut vid de vägar som tidigare låg öppna.
När den sista förändringen inträffar: Förstärkningarna slår läger runt Jättesalen. Gruppen kan fortfarande försöka ta sig in, men vägen tillbaka är nu bevakad.

# 2 · Den onaturliga vintern · Askköping
Frö: Expeditionsprov-before-02
Val: {"family":"expedition","target":"warmth","foe":"raiders","barrier":"watch","asset":"ropes","lair":"ruin","twist":"rival","clock":"hunt","engine":3,"contentVersion":9,"seed":"Expeditionsprov-before-02","terrain":"Ruin","theme":"Mysterium","length":"Kort äventyr","danger":"Medel","type":"Öppen situation"}

Start
Frosten lämnar inte Askköping, trots att det är sommar. Matförråden är snart slut. Vid Klockruinen finns sommarhjärtat, som kan driva vintern tillbaka. Orcernas rövarband förvarar fyndet bland sitt byte och släpper det inte frivilligt.

Mål
Hämta sommarhjärtat och bryt vinterns grepp före gryningen.

Bakom kulisserna
Orcernas rövarband förvarar fyndet bland sitt byte och släpper det inte frivilligt. Vägen in bevakas. Larmtrådar löper genom bjällror och vidare till spända fjädrar. En avskuren tråd löser ut larmet.

Situation
Vad som väntar inne på platsen: Orcernas rövarband förvarar fyndet bland sitt byte och släpper det inte frivilligt. Vägen in bevakas. Larmtrådar löper genom bjällror och vidare till spända fjädrar. En avskuren tråd löser ut larmet.
En möjlig väg: Teis Slaktardotter känner till klätterutrustning vid Klätterlägret. Den kan förankras vid en öppning som går att nå från utsidan av Klockruinen. Säkra klätterutrustningen vid fönstrets stenpost och ta er ner i tornet bakom vaktposten.
Platsen: Den yttre gården syns från stigen. En dörr under det trasiga tornet leder ner till de inre rummen.
Det som kan ändra läget: Ett annat äventyrarfölje följer samma spår. De tänker nå gömstället först och låta någon annan ta den farliga striden.
Om gruppen dröjer: Spår visar att fienden har börjat ringa in nästa jaktmark.

Personer
Den som ber om hjälp: hämta sommarhjärtat och bryta vinterns grepp | Frosten lämnar inte Askköping, trots att det är sommar. Matförråden är snart slut. Vid Klockruinen finns sommarhjärtat, som kan driva vintern tillbaka. | hjälper dem som stannat hemma men har aldrig varit inne på den farliga platsen
Den som känner en möjlig väg in: hjälpa gruppen att komma förbi fienden | Säkra klätterutrustningen vid fönstrets stenpost och ta er ner i tornet bakom vaktposten. | vet hur hjälpmedlet används men vågar inte gå till gömstället ensam
Den som har varit inne på platsen: hjälpa gruppen att hitta fyndet och komma levande tillbaka | Spjutspetsar, sönderskurna seldon och spår efter ett tungt följe ligger kvar efter angreppet. | är skadad efter mötet med fienden och kan inte leda ett anfall

Platser
Askköping: Frost knastrar under skorna trots sommarvärmen i luften. Flia visar en korg med svartfrusna plantor. | Tala med Flia, hjälp dem som har flytt hit och följ spåret mot Klockruinen. | De som väntar här kan berätta vad de sett men vet inte hur läget inne på platsen har förändrats.
Överfallsplatsen: Spjutspetsar, sönderskurna seldon och spår efter ett tungt följe ligger kvar efter angreppet. | Undersök spåren och det som blivit kvar. Låt Erda Askvik visa vad som hände vid mötet med fienden. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Klätterlägret: Stigfinnaren Teis Slaktardotter visar var de långa klätterrepen finns. Teis Slaktardotter känner till klätterutrustning vid Klätterlägret. Den kan förankras vid en öppning som går att nå från utsidan av Klockruinen. | Hämta de långa klätterrepen ur packkistan på den låga klipphyllan vid Klätterlägret. Kontrollera fästen och linor innan ni tar utrustningen med er. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Klockruinen: Den yttre gården syns från stigen. En dörr under det trasiga tornet leder ner till de inre rummen. | Ta er förbi vaktposterna, lägg om larmtrådarna eller dra bort bevakningen från ingången. | Vaktposterna står på gården och vid dörren under tornet. Den raka vägen går genom båda posterna. Vägen in bevakas. Larmtrådar löper genom bjällror och vidare till spända fjädrar. En avskuren tråd löser ut larmet.

Möjligheter
learn: Undersök vägen in — Spana på platsen från skydd. Vaktposterna står på gården och vid dörren under tornet. Den raka vägen går genom båda posterna. | {"informationKnown":false} => {"informationKnown":true}
get-counter: Hämta det som kan hjälpa er — Hämta de långa klätterrepen ur packkistan på den låga klipphyllan vid Klätterlägret. Kontrollera fästen och linor innan ni tar utrustningen med er. | {"counterHeld":false} => {"counterHeld":true}
enter: Ta er förbi hindret — Säkra klätterutrustningen vid fönstrets stenpost och ta er ner i tornet bakom vaktposten. | {"informationKnown":true,"counterHeld":true,"barrierCleared":false} => {"barrierCleared":true}
escape-route: Öppna en väg tillbaka — Stötta trappan underifrån med bjälkar från gården och fäst en ledlina längs väggen. Prova vägen innan någon bär ut ett tungt fynd eller för de befriade genom den. | {"routeReady":false} => {"routeReady":true}
face-foe: Möt fienden — Anfall, fånga eller driv bort orcernas rövarband. Använd platsen, överraska fienden eller dra bort den från de människor ni vill skydda. | {"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false,"barrierCleared":true}
rivals: Möt det andra följet — Möt konkurrenterna innan de når fram. Dela på uppgifterna, vilseled dem eller nå fram före dem. | {"rivalSettled":false} => {"rivalSettled":true}
take: Hämta fyndet — Ta sommarhjärtat ur gömstället. Undersök hur föremålet sitter fast och vad som kan hända när det flyttas. | {"barrierCleared":true,"focusTaken":false,"targetLost":false} => {"focusTaken":true}
return: Ta er tillbaka med fyndet — För sommarhjärtat till Askköping. Ta också med dem som har följt er in. | {"focusTaken":true,"routeReady":true,"returned":false} => {"returned":true}
finish: Använd det ni har hämtat — För sommarhjärtat till Askköping och använd dess kraft för att väcka marken ur kölden. | {"returned":true,"peopleExposed":true} => {"peopleExposed":false}
divert: Dra bort bevakningen — Skapa en avledning bortom ingången. Ta er in först när vakterna faktiskt lämnat en lucka i bevakningen. | {"informationKnown":true,"barrierCleared":false} => {"barrierCleared":true}
contain-foe: Stäng fienden inne — Få ut dem som behöver räddas. Spärra sedan gömställets utgångar med sten och bjälkar och håll de andra öppningarna bevakade. Fienden måste verkligen vara förhindrad att ta sig ut eller angripa bygden. | {"barrierCleared":true,"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}

Utveckling
När de första tecknen visar sig: Spår visar att fienden har börjat ringa in nästa jaktmark.
När faran faktiskt tilltar: Vakter och spejare försvinner från gömstället. En del av bevakningen är borta, men människor utanför gömstället är nu i fara.
När den sista förändringen inträffar: I gryningen når jakten Askköping. De som inte hinner undan tas eller dödas.

# 3 · De stulna skuggorna · Allund
Frö: Expeditionsprov-before-03
Val: {"family":"expedition","target":"release","foe":"predator","barrier":"chasm","asset":"passage","lair":"ravine","twist":"seal","clock":"storm","engine":3,"contentVersion":9,"seed":"Expeditionsprov-before-03","terrain":"Stad","theme":"Mysterium","length":"Kort äventyr","danger":"Medel","type":"Öppen situation"}

Start
Människorna vid Allund har förlorat sina skuggor och kan inte lämna platsen. Skuggklockan vid Klippborgen kan kalla skuggorna tillbaka. Glödspindeln har släpat fyndet till sitt bo. Det ligger bland sönderriven packning och benrester.

Mål
Hämta skuggklockan och befria dem som blivit kvar innan ovädret bryter ut i natt.

Bakom kulisserna
Glödspindeln har släpat fyndet till sitt bo. Det ligger bland sönderriven packning och benrester. Den vanliga vägen har rasat. Den som försöker ta sig över utan rep eller annat fäste riskerar att dras ner bland de vassa stenarna.

Situation
Vad som väntar inne på platsen: Glödspindeln har släpat fyndet till sitt bo. Det ligger bland sönderriven packning och benrester. Den vanliga vägen har rasat. Den som försöker ta sig över utan rep eller annat fäste riskerar att dras ner bland de vassa stenarna.
En möjlig väg: Halna Hasselsteg har sett gångmärken vid Gångmynningen. De visar var en gammal väg mot Klippborgen börjar. Den gamla gången mynnar i en förrådskammare bakom bron. Lossa de tre översta stenarna i den igensatta öppningen; resten av muren står kvar.
Platsen: Ett tillhåll ligger på en klipphylla ovanför ravinen. En smal bro leder till ingången.
Det som kan ändra läget: Under gömstället finns en spricka där något rör sig i mörkret. En tung kedja håller stenlocket på plats. Fästet står oskyddat där striden kan bryta ut.
Om gruppen dröjer: Vattnet i ravinerna stiger. Gamla stigar försvinner under ras och drivande grenar.

Personer
Den som ber om hjälp: hämta skuggklockan och befria dem som blivit kvar | Människorna vid Allund har förlorat sina skuggor och kan inte lämna platsen. Skuggklockan vid Klippborgen kan kalla skuggorna tillbaka. | hjälper dem som stannat hemma men har aldrig varit inne på den farliga platsen
Den som känner en möjlig väg in: hjälpa gruppen att komma förbi fienden | Den gamla gången mynnar i en förrådskammare bakom bron. Lossa de tre översta stenarna i den igensatta öppningen; resten av muren står kvar. | vet hur hjälpmedlet används men vågar inte gå till gömstället ensam
Den som har varit inne på platsen: hjälpa gruppen att hitta fyndet och komma levande tillbaka | Djupa kloavtryck och släpspår leder bort från den sönderrivna packningen. | är skadad efter mötet med fienden och kan inte leda ett anfall

Platser
Allund: Solen lyser över gården, men människorna kastar inga skuggor. En av dem försöker gå ut genom grinden och stannar tvärt som inför en osynlig vägg. | Tala med Zaraxis Saltvinge, hjälp dem som har flytt hit och följ spåret mot Klippborgen. | De som väntar här kan berätta vad de sett men vet inte hur läget inne på platsen har förändrats.
Överfallsplatsen: Djupa kloavtryck och släpspår leder bort från den sönderrivna packningen. | Undersök spåren och det som blivit kvar. Låt Lueriel Daggvandrare visa vad som hände vid mötet med fienden. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Gångmynningen: Arkivarien Halna Hasselsteg visar var den ristade tunnelkartan finns. Halna Hasselsteg har sett gångmärken vid Gångmynningen. De visar var en gammal väg mot Klippborgen börjar. | Följ med Halna till Gångmynningen. Leta fram den ristade tunnelkartan i stenkistan vid gångens början och jämför ristningarna med höjderna runt gömstället. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Klippborgen: Ett tillhåll ligger på en klipphylla ovanför ravinen. En smal bro leder till ingången. | Bygg en övergång eller hitta en väg som också går att använda på återvägen. | De mittersta plankorna i bron har brutits loss. Det är flera meter till andra brofästet och ett långt fall ner till ravinens botten. Den vanliga vägen har rasat. Den som försöker ta sig över utan rep eller annat fäste riskerar att dras ner bland de vassa stenarna.

Möjligheter
learn: Undersök vägen in — Spana på platsen från skydd. De mittersta plankorna i bron har brutits loss. Det är flera meter till andra brofästet och ett långt fall ner till ravinens botten. | {"informationKnown":false} => {"informationKnown":true}
get-counter: Hämta det som kan hjälpa er — Följ med Halna till Gångmynningen. Leta fram den ristade tunnelkartan i stenkistan vid gångens början och jämför ristningarna med höjderna runt gömstället. | {"counterHeld":false} => {"counterHeld":true}
enter: Ta er förbi hindret — Den gamla gången mynnar i en förrådskammare bakom bron. Lossa de tre översta stenarna i den igensatta öppningen; resten av muren står kvar. | {"informationKnown":true,"counterHeld":true,"barrierCleared":false} => {"barrierCleared":true,"routeReady":true}
escape-route: Öppna en väg tillbaka — Rensa bort lösgruset och fäst en ledlina i de fasta bergsprickorna längs hyllan. Märk ut en väg på höjden där vatten och ras inte når fram. Prova vägen innan någon bär ut ett tungt fynd eller för de befriade genom den. | {"routeReady":false} => {"routeReady":true}
face-foe: Möt fienden — Anfall, fånga eller driv bort glödspindeln. Använd platsen, överraska fienden eller dra bort den från de människor ni vill skydda. | {"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}
close-rift: Stäng sprickan mot djupet — Slå in järnkilar i sprickans kanter och kila fast tunga stenblock över öppningen innan ni bryter fiendens makt. | {"barrierCleared":true,"riftClosed":false} => {"riftClosed":true,"riftOpen":false}
take: Hämta fyndet — Ta skuggklockan ur gömstället. Undersök hur föremålet sitter fast och vad som kan hända när det flyttas. | {"barrierCleared":true,"focusTaken":false,"targetLost":false} => {"focusTaken":true}
return: Ta er tillbaka med fyndet — För skuggklockan till Allund. Ta också med dem som har följt er in. | {"focusTaken":true,"routeReady":true,"returned":false} => {"returned":true}
finish: Använd det ni har hämtat — Använd skuggklockan vid Allund och för skuggorna tillbaka till sina ägare. | {"returned":true,"peopleExposed":true} => {"peopleExposed":false}
contain-foe: Stäng fienden inne — Få ut dem som behöver räddas. Spärra sedan gömställets utgångar med sten och bjälkar och håll de andra öppningarna bevakade. Fienden måste verkligen vara förhindrad att ta sig ut eller angripa bygden. | {"barrierCleared":true,"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}
break-seal: Slå sönder kedjefästet — Slå sönder fästet för att få det tunga stenlocket att falla mot fiendens plats. Om sprickan inte redan spärrats öppnas den när kedjan släpper. | {"barrierCleared":true,"sealDamaged":false} => {"sealDamaged":true}

Utveckling
När de första tecknen visar sig: Vattnet i ravinerna stiger. Gamla stigar försvinner under ras och drivande grenar.
När faran faktiskt tilltar: Huvudvägen blir ofarbar. Bara en utväg som gruppen själv har ordnat går fortfarande att använda.
När den sista förändringen inträffar: Ovädret stänger de sista oskyddade vägarna. Den som är kvar vid Klippborgen får söka skydd där tillsammans med fienden.

# 4 · Ljuset i dimman · Järnhed
Frö: Expeditionsprov-before-04
Val: {"family":"expedition","target":"beacon","foe":"raiders","barrier":"watch","asset":"ropes","lair":"ravine","twist":"captives","clock":"alarm","engine":3,"contentVersion":9,"seed":"Expeditionsprov-before-04","terrain":"Ruin","theme":"Hjältedåd","length":"Kort äventyr","danger":"Medel","type":"Öppen situation"}

Start
Skepp och resande har försvunnit i dimman runt Järnhed. Stormlyktan kan visa dem vägen tillbaka men finns vid Klippborgen. De plundrande soldaterna förvarar fyndet bland sitt byte och släpper det inte frivilligt.

Mål
Hämta stormlyktan och led de vilsekomna hem.

Bakom kulisserna
De plundrande soldaterna förvarar fyndet bland sitt byte och släpper det inte frivilligt. Vägen in bevakas. Larmtrådar löper genom bjällror och vidare till spända fjädrar. En avskuren tråd löser ut larmet.

Situation
Vad som väntar inne på platsen: De plundrande soldaterna förvarar fyndet bland sitt byte och släpper det inte frivilligt. Vägen in bevakas. Larmtrådar löper genom bjällror och vidare till spända fjädrar. En avskuren tråd löser ut larmet.
En möjlig väg: Malen Sotbrand känner till klätterutrustning vid Klätterlägret. Den kan förankras vid en öppning som går att nå från utsidan av Klippborgen. Fäst utrustningen i bergssprickan ovanför klipphyllan och klättra runt till öppningen bakom vaktposten.
Platsen: Ett tillhåll ligger på en klipphylla ovanför ravinen. En smal bro leder till ingången.
Det som kan ändra läget: Vid Klippborgen finns också andra fångar. De kan inte ta sig därifrån själva och vet att fienden kommer tillbaka.
Om gruppen dröjer: Den som upptäcker intrång slår larm.

Personer
Den som ber om hjälp: hämta stormlyktan och leda de vilsekomna hem | Skepp och resande har försvunnit i dimman runt Järnhed. Stormlyktan kan visa dem vägen tillbaka men finns vid Klippborgen. | hjälper dem som stannat hemma men har aldrig varit inne på den farliga platsen
Den som känner en möjlig väg in: hjälpa gruppen att komma förbi fienden | Fäst utrustningen i bergssprickan ovanför klipphyllan och klättra runt till öppningen bakom vaktposten. | vet hur hjälpmedlet används men vågar inte gå till gömstället ensam
Den som har varit inne på platsen: hjälpa gruppen att hitta fyndet och komma levande tillbaka | Spjutspetsar, sönderskurna seldon och spår efter ett tungt följe ligger kvar efter angreppet. | är skadad efter mötet med fienden och kan inte leda ett anfall

Platser
Järnhed: Dimman ligger tät över vägen. Kragrak har hängt en släckt signallykta utanför dörren och lyssnar efter dem som inte kommit hem. | Tala med Kragrak, hjälp dem som har flytt hit och följ spåret mot Klippborgen. | De som väntar här kan berätta vad de sett men vet inte hur läget inne på platsen har förändrats.
Överfallsplatsen: Spjutspetsar, sönderskurna seldon och spår efter ett tungt följe ligger kvar efter angreppet. | Undersök spåren och det som blivit kvar. Låt Malah Askvind visa vad som hände vid mötet med fienden. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Klätterlägret: Tempelvakten Malen Sotbrand visar var repstegen med järnkrokarna finns. Malen Sotbrand känner till klätterutrustning vid Klätterlägret. Den kan förankras vid en öppning som går att nå från utsidan av Klippborgen. | Hämta repstegen med järnkrokarna ur packkistan på den låga klipphyllan vid Klätterlägret. Kontrollera fästen och linor innan ni tar utrustningen med er. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Klippborgen: Ett tillhåll ligger på en klipphylla ovanför ravinen. En smal bro leder till ingången. | Ta er förbi vaktposterna, lägg om larmtrådarna eller dra bort bevakningen från ingången. | Två vaktposter kan se bron, men ingen av dem ser den smala hyllan under tillhållet. Vägen in bevakas. Larmtrådar löper genom bjällror och vidare till spända fjädrar. En avskuren tråd löser ut larmet.

Möjligheter
learn: Undersök vägen in — Spana på platsen från skydd. Två vaktposter kan se bron, men ingen av dem ser den smala hyllan under tillhållet. | {"informationKnown":false} => {"informationKnown":true}
get-counter: Hämta det som kan hjälpa er — Hämta repstegen med järnkrokarna ur packkistan på den låga klipphyllan vid Klätterlägret. Kontrollera fästen och linor innan ni tar utrustningen med er. | {"counterHeld":false} => {"counterHeld":true}
enter: Ta er förbi hindret — Fäst utrustningen i bergssprickan ovanför klipphyllan och klättra runt till öppningen bakom vaktposten. | {"informationKnown":true,"counterHeld":true,"barrierCleared":false} => {"barrierCleared":true}
escape-route: Öppna en väg tillbaka — Rensa bort lösgruset och fäst en ledlina i de fasta bergsprickorna längs hyllan. Prova vägen innan någon bär ut ett tungt fynd eller för de befriade genom den. | {"routeReady":false} => {"routeReady":true}
face-foe: Möt fienden — Anfall, fånga eller driv bort de plundrande soldaterna. Använd platsen, överraska fienden eller dra bort den från de människor ni vill skydda. | {"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false,"barrierCleared":true}
other-captives: Befria de andra fångarna — Lossa fångarnas bojor, ge dem något att försvara sig med och hitta en samlingsplats bortom gömstället. | {"barrierCleared":true,"othersFree":false} => {"othersFree":true}
take: Hämta fyndet — Ta stormlyktan ur gömstället. Undersök hur föremålet sitter fast och vad som kan hända när det flyttas. | {"barrierCleared":true,"focusTaken":false,"targetLost":false} => {"focusTaken":true}
return: Ta er tillbaka med fyndet — För stormlyktan till Järnhed. Ta också med dem som har följt er in. | {"focusTaken":true,"routeReady":true,"returned":false} => {"returned":true}
finish: Använd det ni har hämtat — Tänd stormlyktan vid Järnhed och följ ljuset ut i dimman. | {"returned":true,"peopleExposed":true} => {"peopleExposed":false}
divert: Dra bort bevakningen — Skapa en avledning bortom ingången. Ta er in först när vakterna faktiskt lämnat en lucka i bevakningen. | {"informationKnown":true,"barrierCleared":false} => {"barrierCleared":true}
contain-foe: Stäng fienden inne — Få ut dem som behöver räddas. Spärra sedan gömställets utgångar med sten och bjälkar och håll de andra öppningarna bevakade. Fienden måste verkligen vara förhindrad att ta sig ut eller angripa bygden. | {"barrierCleared":true,"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}

Utveckling
När de första tecknen visar sig: Den som upptäcker intrång slår larm.
När faran faktiskt tilltar: Fienden flyttar sin bevakning mot ljudet. Andra delar av gömstället blir tillfälligt tomma.
När den sista förändringen inträffar: Fienden genomsöker platsen. Gruppen behöver gömma sig, avleda sökandet eller ta sig ut.

# 5 · Skatten på den förbjudna platsen · Brunhed
Frö: Expeditionsprov-before-05
Val: {"family":"expedition","target":"treasure","foe":"conclave","barrier":"chasm","asset":"ropes","lair":"buried","twist":"captives","clock":"none","engine":3,"contentVersion":9,"seed":"Expeditionsprov-before-05","terrain":"Stad","theme":"Hjältedåd","length":"Kort äventyr","danger":"Medel","type":"Öppen situation"}

Start
Glimip Ljusfångare har hittat ingången till Jättesalen. Där finns de gyllene maskerna, som ingen ännu har lyckats föra därifrån. Något håller vakt över skatten. Besvärjarna förvarar fyndet bland beslagtagna föremål och bevakar rummen där de ligger.

Mål
Nå skatten och ta er levande därifrån med de gyllene maskerna.

Bakom kulisserna
Besvärjarna förvarar fyndet bland beslagtagna föremål och bevakar rummen där de ligger. Den vanliga vägen har rasat. Den som försöker ta sig över utan rep eller annat fäste riskerar att dras ner bland de vassa stenarna.

Situation
Vad som väntar inne på platsen: Besvärjarna förvarar fyndet bland beslagtagna föremål och bevakar rummen där de ligger. Den vanliga vägen har rasat. Den som försöker ta sig över utan rep eller annat fäste riskerar att dras ner bland de vassa stenarna.
En möjlig väg: Nimith Senvår känner till klätterutrustning vid Klätterlägret. Den kan förankras vid en öppning som går att nå från utsidan av Jättesalen. Förankra en lina över hålet i trappan och bygg en gångbrygga till den nedre avsatsen. Fäst bryggan så att den också bär på återvägen.
Platsen: En låg öppning i höjden leder ner till salar som är byggda för varelser större än människor.
Det som kan ändra läget: Vid Jättesalen finns också andra fångar. De kan inte ta sig därifrån själva och vet att fienden kommer tillbaka.
Om gruppen dröjer: Ingen bestämd tidsgräns. Låt platsens invånare reagera på gruppen.

Personer
Den som ber om hjälp: nå skatten och ta er levande därifrån med de gyllene maskerna | Glimip Ljusfångare har hittat ingången till Jättesalen. Där finns de gyllene maskerna, som ingen ännu har lyckats föra därifrån. Något håller vakt över skatten. | hjälper dem som stannat hemma men har aldrig varit inne på den farliga platsen
Den som känner en möjlig väg in: hjälpa gruppen att komma förbi fienden | Förankra en lina över hålet i trappan och bygg en gångbrygga till den nedre avsatsen. Fäst bryggan så att den också bär på återvägen. | vet hur hjälpmedlet används men vågar inte gå till gömstället ensam
Den som har varit inne på platsen: hjälpa gruppen att hitta fyndet och komma levande tillbaka | Brända cirklar syns på marken. Mitt i varje cirkel ligger föremål som svävar en handsbredd över jorden. | är skadad efter mötet med fienden och kan inte leda ett anfall

Platser
Brunhed: Glimip Ljusfångare breder ut en smutsig skiss över bordet och pekar på ingången till Jättesalen. Spåren efter den senaste färden är fortfarande färska på stövlarna. | Tala med Glimip Ljusfångare, hjälp dem som har flytt hit och följ spåret mot Jättesalen. | De som väntar här kan berätta vad de sett men vet inte hur läget inne på platsen har förändrats.
Överfallsplatsen: Brända cirklar syns på marken. Mitt i varje cirkel ligger föremål som svävar en handsbredd över jorden. | Undersök spåren och det som blivit kvar. Låt Flibo Fjäderverk visa vad som hände vid mötet med fienden. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Klätterlägret: Örtmästaren Nimith Senvår visar var repstegen med järnkrokarna finns. Nimith Senvår känner till klätterutrustning vid Klätterlägret. Den kan förankras vid en öppning som går att nå från utsidan av Jättesalen. | Hämta repstegen med järnkrokarna ur packkistan på den låga klipphyllan vid Klätterlägret. Kontrollera fästen och linor innan ni tar utrustningen med er. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Jättesalen: En låg öppning i höjden leder ner till salar som är byggda för varelser större än människor. | Bygg en övergång eller hitta en väg som också går att använda på återvägen. | Stentrappan ner till första salen har rasat. Ett brett hål skiljer de översta stegen från den nedre avsatsen, flera meter ovanför golvet. Den vanliga vägen har rasat. Den som försöker ta sig över utan rep eller annat fäste riskerar att dras ner bland de vassa stenarna.

Möjligheter
learn: Undersök vägen in — Spana på platsen från skydd. Stentrappan ner till första salen har rasat. Ett brett hål skiljer de översta stegen från den nedre avsatsen, flera meter ovanför golvet. | {"informationKnown":false} => {"informationKnown":true}
get-counter: Hämta det som kan hjälpa er — Hämta repstegen med järnkrokarna ur packkistan på den låga klipphyllan vid Klätterlägret. Kontrollera fästen och linor innan ni tar utrustningen med er. | {"counterHeld":false} => {"counterHeld":true}
enter: Ta er förbi hindret — Förankra en lina över hålet i trappan och bygg en gångbrygga till den nedre avsatsen. Fäst bryggan så att den också bär på återvägen. | {"informationKnown":true,"counterHeld":true,"barrierCleared":false} => {"barrierCleared":true,"routeReady":true}
escape-route: Öppna en väg tillbaka — Stötta valvet med bjälkar från första salen och dra ner de lösa blocken medan ingen står i passagen. Prova vägen innan någon bär ut ett tungt fynd eller för de befriade genom den. | {"routeReady":false} => {"routeReady":true}
face-foe: Möt fienden — Anfall, fånga eller driv bort besvärjarna. Använd platsen, överraska fienden eller dra bort den från de människor ni vill skydda. | {"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}
other-captives: Befria de andra fångarna — Lossa fångarnas bojor, ge dem något att försvara sig med och hitta en samlingsplats bortom gömstället. | {"barrierCleared":true,"othersFree":false} => {"othersFree":true}
take: Hämta fyndet — Ta de gyllene maskerna ur gömstället. Undersök hur föremålet sitter fast och vad som kan hända när det flyttas. | {"barrierCleared":true,"focusTaken":false,"targetLost":false} => {"focusTaken":true}
return: Ta er tillbaka med fyndet — För de gyllene maskerna till Brunhed. Ta också med dem som har följt er in. | {"focusTaken":true,"routeReady":true,"returned":false} => {"returned":true}
finish: Använd det ni har hämtat — För de gyllene maskerna till Brunhed utan att lämna någon i gömstället. | {"returned":true,"peopleExposed":true} => {"peopleExposed":false}
contain-foe: Stäng fienden inne — Få ut dem som behöver räddas. Spärra sedan gömställets utgångar med sten och bjälkar och håll de andra öppningarna bevakade. Fienden måste verkligen vara förhindrad att ta sig ut eller angripa bygden. | {"barrierCleared":true,"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}

Utveckling


# 6 · Den onaturliga vintern · Havtorp
Frö: Expeditionsprov-before-06
Val: {"family":"expedition","target":"warmth","foe":"conclave","barrier":"watch","asset":"passage","lair":"ravine","twist":"rival","clock":"hunt","engine":3,"contentVersion":9,"seed":"Expeditionsprov-before-06","terrain":"Skog","theme":"Intrig","length":"Kort äventyr","danger":"Medel","type":"Öppen situation"}

Start
Frosten lämnar inte Havtorp, trots att det är sommar. Matförråden är snart slut. Vid Klippborgen finns solglöden, som kan driva vintern tillbaka. Besvärjarna förvarar fyndet bland beslagtagna föremål och bevakar rummen där de ligger.

Mål
Hämta solglöden och bryt vinterns grepp före gryningen.

Bakom kulisserna
Besvärjarna förvarar fyndet bland beslagtagna föremål och bevakar rummen där de ligger. Vägen in bevakas. Larmtrådar löper genom bjällror och vidare till spända fjädrar. En avskuren tråd löser ut larmet.

Situation
Vad som väntar inne på platsen: Besvärjarna förvarar fyndet bland beslagtagna föremål och bevakar rummen där de ligger. Vägen in bevakas. Larmtrådar löper genom bjällror och vidare till spända fjädrar. En avskuren tråd löser ut larmet.
En möjlig väg: Snikla den vaksamma har sett gångmärken vid Gångmynningen. De visar var en gammal väg mot Klippborgen börjar. Den gamla gången mynnar i en förrådskammare bakom bron. Lossa de tre översta stenarna i den igensatta öppningen; resten av muren står kvar.
Platsen: Ett tillhåll ligger på en klipphylla ovanför ravinen. En smal bro leder till ingången.
Det som kan ändra läget: Ett annat äventyrarfölje följer samma spår. De tänker nå gömstället först och låta någon annan ta den farliga striden.
Om gruppen dröjer: Spår visar att fienden har börjat ringa in nästa jaktmark.

Personer
Den som ber om hjälp: hämta solglöden och bryta vinterns grepp | Frosten lämnar inte Havtorp, trots att det är sommar. Matförråden är snart slut. Vid Klippborgen finns solglöden, som kan driva vintern tillbaka. | hjälper dem som stannat hemma men har aldrig varit inne på den farliga platsen
Den som känner en möjlig väg in: hjälpa gruppen att komma förbi fienden | Den gamla gången mynnar i en förrådskammare bakom bron. Lossa de tre översta stenarna i den igensatta öppningen; resten av muren står kvar. | vet hur hjälpmedlet används men vågar inte gå till gömstället ensam
Den som har varit inne på platsen: hjälpa gruppen att hitta fyndet och komma levande tillbaka | Brända cirklar syns på marken. Mitt i varje cirkel ligger föremål som svävar en handsbredd över jorden. | är skadad efter mötet med fienden och kan inte leda ett anfall

Platser
Havtorp: Frost knastrar under skorna trots sommarvärmen i luften. Lera Rökvind visar en korg med svartfrusna plantor. | Tala med Lera Rökvind, hjälp dem som har flytt hit och följ spåret mot Klippborgen. | De som väntar här kan berätta vad de sett men vet inte hur läget inne på platsen har förändrats.
Överfallsplatsen: Brända cirklar syns på marken. Mitt i varje cirkel ligger föremål som svävar en handsbredd över jorden. | Undersök spåren och det som blivit kvar. Låt Ilda Ravnmark visa vad som hände vid mötet med fienden. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Gångmynningen: Örtmästaren Snikla den vaksamma visar var den ristade tunnelkartan finns. Snikla den vaksamma har sett gångmärken vid Gångmynningen. De visar var en gammal väg mot Klippborgen börjar. | Följ med Snikla till Gångmynningen. Leta fram den ristade tunnelkartan i stenkistan vid gångens början och jämför ristningarna med höjderna runt gömstället. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Klippborgen: Ett tillhåll ligger på en klipphylla ovanför ravinen. En smal bro leder till ingången. | Ta er förbi vaktposterna, lägg om larmtrådarna eller dra bort bevakningen från ingången. | Två vaktposter kan se bron, men ingen av dem ser den smala hyllan under tillhållet. Vägen in bevakas. Larmtrådar löper genom bjällror och vidare till spända fjädrar. En avskuren tråd löser ut larmet.

Möjligheter
learn: Undersök vägen in — Spana på platsen från skydd. Två vaktposter kan se bron, men ingen av dem ser den smala hyllan under tillhållet. | {"informationKnown":false} => {"informationKnown":true}
get-counter: Hämta det som kan hjälpa er — Följ med Snikla till Gångmynningen. Leta fram den ristade tunnelkartan i stenkistan vid gångens början och jämför ristningarna med höjderna runt gömstället. | {"counterHeld":false} => {"counterHeld":true}
enter: Ta er förbi hindret — Den gamla gången mynnar i en förrådskammare bakom bron. Lossa de tre översta stenarna i den igensatta öppningen; resten av muren står kvar. | {"informationKnown":true,"counterHeld":true,"barrierCleared":false} => {"barrierCleared":true}
escape-route: Öppna en väg tillbaka — Rensa bort lösgruset och fäst en ledlina i de fasta bergsprickorna längs hyllan. Prova vägen innan någon bär ut ett tungt fynd eller för de befriade genom den. | {"routeReady":false} => {"routeReady":true}
face-foe: Möt fienden — Anfall, fånga eller driv bort besvärjarna. Använd platsen, överraska fienden eller dra bort den från de människor ni vill skydda. | {"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false,"barrierCleared":true}
rivals: Möt det andra följet — Möt konkurrenterna innan de når fram. Dela på uppgifterna, vilseled dem eller nå fram före dem. | {"rivalSettled":false} => {"rivalSettled":true}
take: Hämta fyndet — Ta solglöden ur gömstället. Undersök hur föremålet sitter fast och vad som kan hända när det flyttas. | {"barrierCleared":true,"focusTaken":false,"targetLost":false} => {"focusTaken":true}
return: Ta er tillbaka med fyndet — För solglöden till Havtorp. Ta också med dem som har följt er in. | {"focusTaken":true,"routeReady":true,"returned":false} => {"returned":true}
finish: Använd det ni har hämtat — För solglöden till Havtorp och använd dess kraft för att väcka marken ur kölden. | {"returned":true,"peopleExposed":true} => {"peopleExposed":false}
divert: Dra bort bevakningen — Skapa en avledning bortom ingången. Ta er in först när vakterna faktiskt lämnat en lucka i bevakningen. | {"informationKnown":true,"barrierCleared":false} => {"barrierCleared":true}
contain-foe: Stäng fienden inne — Få ut dem som behöver räddas. Spärra sedan gömställets utgångar med sten och bjälkar och håll de andra öppningarna bevakade. Fienden måste verkligen vara förhindrad att ta sig ut eller angripa bygden. | {"barrierCleared":true,"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}

Utveckling
När de första tecknen visar sig: Spår visar att fienden har börjat ringa in nästa jaktmark.
När faran faktiskt tilltar: Vakter och spejare försvinner från gömstället. En del av bevakningen är borta, men människor utanför gömstället är nu i fara.
När den sista förändringen inträffar: I gryningen når jakten Havtorp. De som inte hinner undan tas eller dödas.

# 7 · Ljuset i dimman · Hasseltorp
Frö: Expeditionsprov-before-07
Val: {"family":"expedition","target":"beacon","foe":"undying","barrier":"ward","asset":"tuning","lair":"buried","twist":"captives","clock":"storm","engine":3,"contentVersion":9,"seed":"Expeditionsprov-before-07","terrain":"Ruin","theme":"Hjältedåd","length":"Kort äventyr","danger":"Medel","type":"Öppen situation"}

Start
Skepp och resande har försvunnit i dimman runt Hasseltorp. Stormlyktan kan visa dem vägen tillbaka men finns vid Stenvalven. Lichen i askmasken har lagt fyndet bland sina skatter och låter de döda vaka över det.

Mål
Hämta stormlyktan och led de vilsekomna hem innan ovädret bryter ut i natt.

Bakom kulisserna
Lichen i askmasken har lagt fyndet bland sina skatter och låter de döda vaka över det. Ett glödande tecken skyddar fienden och ingången. Vanliga vapen studsar mot skyddet. Tecknet måste suddas ut eller brytas innan vapen kan göra skada.

Situation
Vad som väntar inne på platsen: Lichen i askmasken har lagt fyndet bland sina skatter och låter de döda vaka över det. Ett glödande tecken skyddar fienden och ingången. Vanliga vapen studsar mot skyddet. Tecknet måste suddas ut eller brytas innan vapen kan göra skada.
En möjlig väg: Farrun Bergsdotter har hört silverpipan ljuda vid Ödestapeln. Tonen får magiska tecken att spricka. Spela tonen vid tecknet och håll den stadig tills de glödande linjerna slocknar. Ljudet kan röja var gruppen finns.
Platsen: En låg öppning i höjden leder ner till salar som är byggda för varelser större än människor.
Det som kan ändra läget: Vid Stenvalven finns också andra fångar. De kan inte ta sig därifrån själva och vet att fienden kommer tillbaka.
Om gruppen dröjer: Vattnet i ravinerna stiger. Gamla stigar försvinner under ras och drivande grenar.

Personer
Den som ber om hjälp: hämta stormlyktan och leda de vilsekomna hem | Skepp och resande har försvunnit i dimman runt Hasseltorp. Stormlyktan kan visa dem vägen tillbaka men finns vid Stenvalven. | hjälper dem som stannat hemma men har aldrig varit inne på den farliga platsen
Den som känner en möjlig väg in: hjälpa gruppen att komma förbi fienden | Spela tonen vid tecknet och håll den stadig tills de glödande linjerna slocknar. Ljudet kan röja var gruppen finns. | vet hur hjälpmedlet används men vågar inte gå till gömstället ensam
Den som har varit inne på platsen: hjälpa gruppen att hitta fyndet och komma levande tillbaka | Gravjord och avbrutna ben ligger i fotspåren. De som såg anfallet hörde de döda ropa sina gamla namn. | är skadad efter mötet med fienden och kan inte leda ett anfall

Platser
Hasseltorp: Dimman ligger tät över vägen. Drar Glimnäve har hängt en släckt signallykta utanför dörren och lyssnar efter dem som inte kommit hem. | Tala med Drar Glimnäve, hjälp dem som har flytt hit och följ spåret mot Stenvalven. | De som väntar här kan berätta vad de sett men vet inte hur läget inne på platsen har förändrats.
Överfallsplatsen: Gravjord och avbrutna ben ligger i fotspåren. De som såg anfallet hörde de döda ropa sina gamla namn. | Undersök spåren och det som blivit kvar. Låt Izza visa vad som hände vid mötet med fienden. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Ödestapeln: Tempelvakten Farrun Bergsdotter visar var silverpipan finns. Farrun Bergsdotter har hört silverpipan ljuda vid Ödestapeln. Tonen får magiska tecken att spricka. | Leta upp silverpipan i förrådet under klockrummet vid Ödestapeln. Kontrollera att redskapet kan ge en stadig ton innan ni lämnar platsen. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Stenvalven: En låg öppning i höjden leder ner till salar som är byggda för varelser större än människor. | Bryt skyddet med det hjälpmedel ni hittat. Ge er sedan på fienden eller ta er in medan skyddet är borta. | Ett band av glödande runor täcker gallerdörren till den inre salen. En gnista hoppar mellan stängerna när någon går nära. Ett glödande tecken skyddar fienden och ingången. Vanliga vapen studsar mot skyddet. Tecknet måste suddas ut eller brytas innan vapen kan göra skada.

Möjligheter
learn: Undersök vägen in — Spana på platsen från skydd. Ett band av glödande runor täcker gallerdörren till den inre salen. En gnista hoppar mellan stängerna när någon går nära. | {"informationKnown":false} => {"informationKnown":true}
get-counter: Hämta det som kan hjälpa er — Leta upp silverpipan i förrådet under klockrummet vid Ödestapeln. Kontrollera att redskapet kan ge en stadig ton innan ni lämnar platsen. | {"counterHeld":false} => {"counterHeld":true}
enter: Ta er förbi hindret — Spela tonen vid tecknet och håll den stadig tills de glödande linjerna slocknar. Ljudet kan röja var gruppen finns. | {"informationKnown":true,"counterHeld":true,"barrierCleared":false} => {"barrierCleared":true}
escape-route: Öppna en väg tillbaka — Stötta valvet med bjälkar från första salen och dra ner de lösa blocken medan ingen står i passagen. Märk ut en väg på höjden där vatten och ras inte når fram. Prova vägen innan någon bär ut ett tungt fynd eller för de befriade genom den. | {"routeReady":false} => {"routeReady":true}
face-foe: Förgör den odöda fienden — Besegra lichen i askmasken i strid. När själens gömställe redan är förstört kan kroppen inte resa sig igen. | {"foeStopped":false,"barrierCleared":true,"anchorBroken":true} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}
other-captives: Befria de andra fångarna — Lossa fångarnas bojor, ge dem något att försvara sig med och hitta en samlingsplats bortom gömstället. | {"barrierCleared":true,"othersFree":false} => {"othersFree":true}
take: Hämta fyndet — Ta stormlyktan ur gömstället. Undersök hur föremålet sitter fast och vad som kan hända när det flyttas. | {"barrierCleared":true,"focusTaken":false,"targetLost":false} => {"focusTaken":true}
return: Ta er tillbaka med fyndet — För stormlyktan till Hasseltorp. Ta också med dem som har följt er in. | {"focusTaken":true,"routeReady":true,"returned":false} => {"returned":true}
finish: Använd det ni har hämtat — Tänd stormlyktan vid Hasseltorp och följ ljuset ut i dimman. | {"returned":true,"peopleExposed":true} => {"peopleExposed":false}
find-anchor: Leta efter den bundna själen — Undersök de dödas spår och de rum fienden håller mest välbevakade. Själens gömställe finns i ett litet sidorum bakom den inre salen. Här ligger benkistan. | {"barrierCleared":true,"anchorKnown":false} => {"anchorKnown":true}
break-anchor: Förstör själens gömställe — Ta er fram till benkistan och krossa det som håller själen kvar. Fiendens kropp måste fortfarande övervinnas. | {"anchorKnown":true,"anchorBroken":false} => {"anchorBroken":true}
contain-foe: Stäng fienden inne — Få ut dem som behöver räddas. Spärra sedan gömställets utgångar med sten och bjälkar och håll de andra öppningarna bevakade. Fienden måste verkligen vara förhindrad att ta sig ut eller angripa bygden. | {"barrierCleared":true,"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}

Utveckling
När de första tecknen visar sig: Vattnet i ravinerna stiger. Gamla stigar försvinner under ras och drivande grenar.
När faran faktiskt tilltar: Huvudvägen blir ofarbar. Bara en utväg som gruppen själv har ordnat går fortfarande att använda.
När den sista förändringen inträffar: Ovädret stänger de sista oskyddade vägarna. Den som är kvar vid Stenvalven får söka skydd där tillsammans med fienden.

# 8 · Den onaturliga vintern · Askdal
Frö: Expeditionsprov-before-08
Val: {"family":"expedition","target":"warmth","foe":"undying","barrier":"ward","asset":"tuning","lair":"buried","twist":"collapse","clock":"night","engine":3,"contentVersion":9,"seed":"Expeditionsprov-before-08","terrain":"Ruin","theme":"Intrig","length":"Kort äventyr","danger":"Medel","type":"Öppen situation"}

Start
Frosten lämnar inte Askdal, trots att det är sommar. Matförråden är snart slut. Vid Stenvalven finns solglöden, som kan driva vintern tillbaka. Den benkrönta lichen har lagt fyndet bland sina skatter och låter de döda vaka över det.

Mål
Hämta solglöden och bryt vinterns grepp före midnatt.

Bakom kulisserna
Den benkrönta lichen har lagt fyndet bland sina skatter och låter de döda vaka över det. Ett glödande tecken skyddar fienden och ingången. Vanliga vapen studsar mot skyddet. Tecknet måste suddas ut eller brytas innan vapen kan göra skada.

Situation
Vad som väntar inne på platsen: Den benkrönta lichen har lagt fyndet bland sina skatter och låter de döda vaka över det. Ett glödande tecken skyddar fienden och ingången. Vanliga vapen studsar mot skyddet. Tecknet måste suddas ut eller brytas innan vapen kan göra skada.
En möjlig väg: Shaen Glödljus har hört silverpipan ljuda vid Ödestapeln. Tonen får magiska tecken att spricka. Spela tonen vid tecknet och håll den stadig tills de glödande linjerna slocknar. Ljudet kan röja var gruppen finns.
Platsen: En låg öppning i höjden leder ner till salar som är byggda för varelser större än människor.
Det som kan ändra läget: Takbjälkar och trappfästen har ruttnat. Tunga steg och strid kan få återvägen att rasa.
Om gruppen dröjer: Från Stenvalven stiger ett lodrätt band av ljus. Ritualen har börjat.

Personer
Den som ber om hjälp: hämta solglöden och bryta vinterns grepp | Frosten lämnar inte Askdal, trots att det är sommar. Matförråden är snart slut. Vid Stenvalven finns solglöden, som kan driva vintern tillbaka. | hjälper dem som stannat hemma men har aldrig varit inne på den farliga platsen
Den som känner en möjlig väg in: hjälpa gruppen att komma förbi fienden | Spela tonen vid tecknet och håll den stadig tills de glödande linjerna slocknar. Ljudet kan röja var gruppen finns. | vet hur hjälpmedlet används men vågar inte gå till gömstället ensam
Den som har varit inne på platsen: hjälpa gruppen att hitta fyndet och komma levande tillbaka | Gravjord och avbrutna ben ligger i fotspåren. De som såg anfallet hörde de döda ropa sina gamla namn. | är skadad efter mötet med fienden och kan inte leda ett anfall

Platser
Askdal: Frost knastrar under skorna trots sommarvärmen i luften. Iggbo Klick visar en korg med svartfrusna plantor. | Tala med Iggbo Klick, hjälp dem som har flytt hit och följ spåret mot Stenvalven. | De som väntar här kan berätta vad de sett men vet inte hur läget inne på platsen har förändrats.
Överfallsplatsen: Gravjord och avbrutna ben ligger i fotspåren. De som såg anfallet hörde de döda ropa sina gamla namn. | Undersök spåren och det som blivit kvar. Låt Kalira Nattspegel visa vad som hände vid mötet med fienden. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Ödestapeln: Den före detta vakten Shaen Glödljus visar var silverpipan finns. Shaen Glödljus har hört silverpipan ljuda vid Ödestapeln. Tonen får magiska tecken att spricka. | Leta upp silverpipan i förrådet under klockrummet vid Ödestapeln. Kontrollera att redskapet kan ge en stadig ton innan ni lämnar platsen. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Stenvalven: En låg öppning i höjden leder ner till salar som är byggda för varelser större än människor. | Bryt skyddet med det hjälpmedel ni hittat. Ge er sedan på fienden eller ta er in medan skyddet är borta. | Ett band av glödande runor täcker gallerdörren till den inre salen. En gnista hoppar mellan stängerna när någon går nära. Ett glödande tecken skyddar fienden och ingången. Vanliga vapen studsar mot skyddet. Tecknet måste suddas ut eller brytas innan vapen kan göra skada.

Möjligheter
learn: Undersök vägen in — Spana på platsen från skydd. Ett band av glödande runor täcker gallerdörren till den inre salen. En gnista hoppar mellan stängerna när någon går nära. | {"informationKnown":false} => {"informationKnown":true}
get-counter: Hämta det som kan hjälpa er — Leta upp silverpipan i förrådet under klockrummet vid Ödestapeln. Kontrollera att redskapet kan ge en stadig ton innan ni lämnar platsen. | {"counterHeld":false} => {"counterHeld":true}
enter: Ta er förbi hindret — Spela tonen vid tecknet och håll den stadig tills de glödande linjerna slocknar. Ljudet kan röja var gruppen finns. | {"informationKnown":true,"counterHeld":true,"barrierCleared":false} => {"barrierCleared":true}
escape-route: Öppna en väg tillbaka — Stötta valvet med bjälkar från första salen och dra ner de lösa blocken medan ingen står i passagen. Prova vägen innan någon bär ut ett tungt fynd eller för de befriade genom den. | {"routeReady":false} => {"routeReady":true}
face-foe: Förgör den odöda fienden — Besegra den benkrönta lichen i strid. När själens gömställe redan är förstört kan kroppen inte resa sig igen. | {"foeStopped":false,"barrierCleared":true,"anchorBroken":true} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}
take: Hämta fyndet — Ta solglöden ur gömstället. Undersök hur föremålet sitter fast och vad som kan hända när det flyttas. | {"barrierCleared":true,"focusTaken":false,"targetLost":false} => {"focusTaken":true}
return: Ta er tillbaka med fyndet — För solglöden till Askdal. Ta också med dem som har följt er in. | {"focusTaken":true,"routeReady":true,"returned":false} => {"returned":true}
finish: Använd det ni har hämtat — För solglöden till Askdal och använd dess kraft för att väcka marken ur kölden. | {"returned":true,"peopleExposed":true} => {"peopleExposed":false}
find-anchor: Leta efter den bundna själen — Undersök de dödas spår och de rum fienden håller mest välbevakade. Själens gömställe finns i ett litet sidorum bakom den inre salen. Här ligger benkistan. | {"barrierCleared":true,"anchorKnown":false} => {"anchorKnown":true}
break-anchor: Förstör själens gömställe — Ta er fram till benkistan och krossa det som håller själen kvar. Fiendens kropp måste fortfarande övervinnas. | {"anchorKnown":true,"anchorBroken":false} => {"anchorBroken":true}
contain-foe: Stäng fienden inne — Få ut dem som behöver räddas. Spärra sedan gömställets utgångar med sten och bjälkar och håll de andra öppningarna bevakade. Fienden måste verkligen vara förhindrad att ta sig ut eller angripa bygden. | {"barrierCleared":true,"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}

Utveckling
När de första tecknen visar sig: Från Stenvalven stiger ett lodrätt band av ljus. Ritualen har börjat.
När faran faktiskt tilltar: Fienden för fångar och kraftföremål till ritualplatsen. Röster ropar inne i ljuset.
När den sista förändringen inträffar: Vid midnatt sluts cirkeln. De som blir kvar försvinner genom den, och något på andra sidan släpps ut.

# 9 · Skatten på den förbjudna platsen · Gråtorp
Frö: Expeditionsprov-before-09
Val: {"family":"expedition","target":"treasure","foe":"conclave","barrier":"ward","asset":"tuning","lair":"roots","twist":"seal","clock":"awakening","engine":3,"contentVersion":9,"seed":"Expeditionsprov-before-09","terrain":"Skog","theme":"Mysterium","length":"Kort äventyr","danger":"Medel","type":"Öppen situation"}

Start
Rora har hittat ingången till Rotgården. Där finns de gyllene maskerna, som ingen ännu har lyckats föra därifrån. Något håller vakt över skatten. Besvärjarna förvarar fyndet bland beslagtagna föremål och bevakar rummen där de ligger.

Mål
Nå skatten och ta er levande därifrån med de gyllene maskerna innan det som finns under gömstället vaknar i natt.

Bakom kulisserna
Besvärjarna förvarar fyndet bland beslagtagna föremål och bevakar rummen där de ligger. Ett glödande tecken skyddar fienden och ingången. Vanliga vapen studsar mot skyddet. Tecknet måste suddas ut eller brytas innan vapen kan göra skada.

Situation
Vad som väntar inne på platsen: Besvärjarna förvarar fyndet bland beslagtagna föremål och bevakar rummen där de ligger. Ett glödande tecken skyddar fienden och ingången. Vanliga vapen studsar mot skyddet. Tecknet måste suddas ut eller brytas innan vapen kan göra skada.
En möjlig väg: Ekiath Nåd har hört silverpipan ljuda vid Ödestapeln. Tonen får magiska tecken att spricka. Spela tonen vid tecknet och håll den stadig tills de glödande linjerna slocknar. Ljudet kan röja var gruppen finns.
Platsen: Trädrötter har brutit upp väggarna. Genom ett hål i ytterväggen går det att se en del av den inre gården.
Det som kan ändra läget: Under gömstället finns en spricka där något rör sig i mörkret. En tung kedja håller stenlocket på plats. Fästet står oskyddat där striden kan bryta ut.
Om gruppen dröjer: Marken skälver. Tunga slag hörs under golvet vid Rotgården.

Personer
Den som ber om hjälp: nå skatten och ta er levande därifrån med de gyllene maskerna | Rora har hittat ingången till Rotgården. Där finns de gyllene maskerna, som ingen ännu har lyckats föra därifrån. Något håller vakt över skatten. | hjälper dem som stannat hemma men har aldrig varit inne på den farliga platsen
Den som känner en möjlig väg in: hjälpa gruppen att komma förbi fienden | Spela tonen vid tecknet och håll den stadig tills de glödande linjerna slocknar. Ljudet kan röja var gruppen finns. | vet hur hjälpmedlet används men vågar inte gå till gömstället ensam
Den som har varit inne på platsen: hjälpa gruppen att hitta fyndet och komma levande tillbaka | Brända cirklar syns på marken. Mitt i varje cirkel ligger föremål som svävar en handsbredd över jorden. | är skadad efter mötet med fienden och kan inte leda ett anfall

Platser
Gråtorp: Rora breder ut en smutsig skiss över bordet och pekar på ingången till Rotgården. Spåren efter den senaste färden är fortfarande färska på stövlarna. | Tala med Rora, hjälp dem som har flytt hit och följ spåret mot Rotgården. | De som väntar här kan berätta vad de sett men vet inte hur läget inne på platsen har förändrats.
Överfallsplatsen: Brända cirklar syns på marken. Mitt i varje cirkel ligger föremål som svävar en handsbredd över jorden. | Undersök spåren och det som blivit kvar. Låt Nimli Sjunde försöket visa vad som hände vid mötet med fienden. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Ödestapeln: Färjevakten Ekiath Nåd visar var silverpipan finns. Ekiath Nåd har hört silverpipan ljuda vid Ödestapeln. Tonen får magiska tecken att spricka. | Leta upp silverpipan i förrådet under klockrummet vid Ödestapeln. Kontrollera att redskapet kan ge en stadig ton innan ni lämnar platsen. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Rotgården: Trädrötter har brutit upp väggarna. Genom ett hål i ytterväggen går det att se en del av den inre gården. | Bryt skyddet med det hjälpmedel ni hittat. Ge er sedan på fienden eller ta er in medan skyddet är borta. | Blå ristningar lyser över dörren till fångarnas rum. Rötterna runt dörrkarmen rycker till när någon närmar sig. Ett glödande tecken skyddar fienden och ingången. Vanliga vapen studsar mot skyddet. Tecknet måste suddas ut eller brytas innan vapen kan göra skada.

Möjligheter
learn: Undersök vägen in — Spana på platsen från skydd. Blå ristningar lyser över dörren till fångarnas rum. Rötterna runt dörrkarmen rycker till när någon närmar sig. | {"informationKnown":false} => {"informationKnown":true}
get-counter: Hämta det som kan hjälpa er — Leta upp silverpipan i förrådet under klockrummet vid Ödestapeln. Kontrollera att redskapet kan ge en stadig ton innan ni lämnar platsen. | {"counterHeld":false} => {"counterHeld":true}
enter: Ta er förbi hindret — Spela tonen vid tecknet och håll den stadig tills de glödande linjerna slocknar. Ljudet kan röja var gruppen finns. | {"informationKnown":true,"counterHeld":true,"barrierCleared":false} => {"barrierCleared":true}
escape-route: Öppna en väg tillbaka — Stötta golvet underifrån med stockar från gården och lägg bjälkar tvärs över den skadade delen. Märk ut en väg på höjden där vatten och ras inte når fram. Prova vägen innan någon bär ut ett tungt fynd eller för de befriade genom den. | {"routeReady":false} => {"routeReady":true}
face-foe: Möt fienden — Anfall, fånga eller driv bort besvärjarna. Ett glödande tecken skyddar fienden och ingången. Vanliga vapen studsar mot skyddet. Tecknet måste suddas ut eller brytas innan vapen kan göra skada. | {"foeStopped":false,"barrierCleared":true} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}
close-rift: Stäng sprickan mot djupet — Slå in järnkilar i sprickans kanter och kila fast tunga stenblock över öppningen innan ni bryter fiendens makt. | {"barrierCleared":true,"riftClosed":false} => {"riftClosed":true,"riftOpen":false}
take: Hämta fyndet — Ta de gyllene maskerna ur gömstället. Undersök hur föremålet sitter fast och vad som kan hända när det flyttas. | {"barrierCleared":true,"focusTaken":false,"targetLost":false} => {"focusTaken":true}
return: Ta er tillbaka med fyndet — För de gyllene maskerna till Gråtorp. Ta också med dem som har följt er in. | {"focusTaken":true,"routeReady":true,"returned":false} => {"returned":true}
finish: Använd det ni har hämtat — För de gyllene maskerna till Gråtorp utan att lämna någon i gömstället. | {"returned":true,"peopleExposed":true} => {"peopleExposed":false}
contain-foe: Stäng fienden inne — Få ut dem som behöver räddas. Spärra sedan gömställets utgångar med sten och bjälkar och håll de andra öppningarna bevakade. Fienden måste verkligen vara förhindrad att ta sig ut eller angripa bygden. | {"barrierCleared":true,"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}
break-seal: Slå sönder kedjefästet — Slå sönder fästet för att få det tunga stenlocket att falla mot fiendens plats. Om sprickan inte redan spärrats öppnas den när kedjan släpper. | {"barrierCleared":true,"sealDamaged":false} => {"sealDamaged":true}
recover-buried: Gräv fram fyndet efter raset — Sök vid fyndets tidigare plats, säkra lösa stenblock och gräv fram de gyllene maskerna. Det som vaknat kan fortfarande finnas kvar. | {"targetLost":true,"focusTaken":false} => {"focusTaken":true,"targetLost":false}

Utveckling
När de första tecknen visar sig: Marken skälver. Tunga slag hörs under golvet vid Rotgården.
När faran faktiskt tilltar: Sprickor öppnas i väggarna. Fienden börjar lämna de djupaste rummen.
När den sista förändringen inträffar: Något bryter sig upp under Rotgården. Kvarlämnade fångar och föremål riskerar att begravas i rasmassorna.

# 10 · Den onaturliga vintern · Videdal
Frö: Expeditionsprov-before-10
Val: {"family":"expedition","target":"warmth","foe":"predator","barrier":"chasm","asset":"ropes","lair":"ravine","twist":"seal","clock":"none","engine":3,"contentVersion":9,"seed":"Expeditionsprov-before-10","terrain":"Skog","theme":"Mysterium","length":"Kort äventyr","danger":"Medel","type":"Öppen situation"}

Start
Frosten lämnar inte Videdal, trots att det är sommar. Matförråden är snart slut. Vid Ravinkamrarna finns solglöden, som kan driva vintern tillbaka. Taggtrollet har släpat fyndet till sitt bo. Det ligger bland sönderriven packning och benrester.

Mål
Hämta solglöden och bryt vinterns grepp.

Bakom kulisserna
Taggtrollet har släpat fyndet till sitt bo. Det ligger bland sönderriven packning och benrester. Den vanliga vägen har rasat. Den som försöker ta sig över utan rep eller annat fäste riskerar att dras ner bland de vassa stenarna.

Situation
Vad som väntar inne på platsen: Taggtrollet har släpat fyndet till sitt bo. Det ligger bland sönderriven packning och benrester. Den vanliga vägen har rasat. Den som försöker ta sig över utan rep eller annat fäste riskerar att dras ner bland de vassa stenarna.
En möjlig väg: Gakin Nattöra känner till klätterutrustning vid Klätterlägret. Den kan förankras vid en öppning som går att nå från utsidan av Ravinkamrarna. Säkra en lina mellan brofästena och lägg ersättningsplank över hålet. Förankra plankorna innan fler går ut på bron.
Platsen: Ett tillhåll ligger på en klipphylla ovanför ravinen. En smal bro leder till ingången.
Det som kan ändra läget: Under gömstället finns en spricka där något rör sig i mörkret. En tung kedja håller stenlocket på plats. Fästet står oskyddat där striden kan bryta ut.
Om gruppen dröjer: Ingen bestämd tidsgräns. Låt platsens invånare reagera på gruppen.

Personer
Den som ber om hjälp: hämta solglöden och bryta vinterns grepp | Frosten lämnar inte Videdal, trots att det är sommar. Matförråden är snart slut. Vid Ravinkamrarna finns solglöden, som kan driva vintern tillbaka. | hjälper dem som stannat hemma men har aldrig varit inne på den farliga platsen
Den som känner en möjlig väg in: hjälpa gruppen att komma förbi fienden | Säkra en lina mellan brofästena och lägg ersättningsplank över hålet. Förankra plankorna innan fler går ut på bron. | vet hur hjälpmedlet används men vågar inte gå till gömstället ensam
Den som har varit inne på platsen: hjälpa gruppen att hitta fyndet och komma levande tillbaka | Djupa kloavtryck och släpspår leder bort från den sönderrivna packningen. | är skadad efter mötet med fienden och kan inte leda ett anfall

Platser
Videdal: Frost knastrar under skorna trots sommarvärmen i luften. Fliel Ljusfångare visar en korg med svartfrusna plantor. | Tala med Fliel Ljusfångare, hjälp dem som har flytt hit och följ spåret mot Ravinkamrarna. | De som väntar här kan berätta vad de sett men vet inte hur läget inne på platsen har förändrats.
Överfallsplatsen: Djupa kloavtryck och släpspår leder bort från den sönderrivna packningen. | Undersök spåren och det som blivit kvar. Låt Rimi visa vad som hände vid mötet med fienden. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Klätterlägret: Färjevakten Gakin Nattöra visar var de långa klätterrepen finns. Gakin Nattöra känner till klätterutrustning vid Klätterlägret. Den kan förankras vid en öppning som går att nå från utsidan av Ravinkamrarna. | Hämta de långa klätterrepen ur packkistan på den låga klipphyllan vid Klätterlägret. Kontrollera fästen och linor innan ni tar utrustningen med er. | Terrängen är farlig. Den som lämnar den upptrampade vägen behöver undersöka vart den leder.
Ravinkamrarna: Ett tillhåll ligger på en klipphylla ovanför ravinen. En smal bro leder till ingången. | Bygg en övergång eller hitta en väg som också går att använda på återvägen. | De mittersta plankorna i bron har brutits loss. Det är flera meter till andra brofästet och ett långt fall ner till ravinens botten. Den vanliga vägen har rasat. Den som försöker ta sig över utan rep eller annat fäste riskerar att dras ner bland de vassa stenarna.

Möjligheter
learn: Undersök vägen in — Spana på platsen från skydd. De mittersta plankorna i bron har brutits loss. Det är flera meter till andra brofästet och ett långt fall ner till ravinens botten. | {"informationKnown":false} => {"informationKnown":true}
get-counter: Hämta det som kan hjälpa er — Hämta de långa klätterrepen ur packkistan på den låga klipphyllan vid Klätterlägret. Kontrollera fästen och linor innan ni tar utrustningen med er. | {"counterHeld":false} => {"counterHeld":true}
enter: Ta er förbi hindret — Säkra en lina mellan brofästena och lägg ersättningsplank över hålet. Förankra plankorna innan fler går ut på bron. | {"informationKnown":true,"counterHeld":true,"barrierCleared":false} => {"barrierCleared":true,"routeReady":true}
escape-route: Öppna en väg tillbaka — Rensa bort lösgruset och fäst en ledlina i de fasta bergsprickorna längs hyllan. Prova vägen innan någon bär ut ett tungt fynd eller för de befriade genom den. | {"routeReady":false} => {"routeReady":true}
face-foe: Möt fienden — Anfall, fånga eller driv bort taggtrollet. Använd platsen, överraska fienden eller dra bort den från de människor ni vill skydda. | {"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}
close-rift: Stäng sprickan mot djupet — Slå in järnkilar i sprickans kanter och kila fast tunga stenblock över öppningen innan ni bryter fiendens makt. | {"barrierCleared":true,"riftClosed":false} => {"riftClosed":true,"riftOpen":false}
take: Hämta fyndet — Ta solglöden ur gömstället. Undersök hur föremålet sitter fast och vad som kan hända när det flyttas. | {"barrierCleared":true,"focusTaken":false,"targetLost":false} => {"focusTaken":true}
return: Ta er tillbaka med fyndet — För solglöden till Videdal. Ta också med dem som har följt er in. | {"focusTaken":true,"routeReady":true,"returned":false} => {"returned":true}
finish: Använd det ni har hämtat — För solglöden till Videdal och använd dess kraft för att väcka marken ur kölden. | {"returned":true,"peopleExposed":true} => {"peopleExposed":false}
contain-foe: Stäng fienden inne — Få ut dem som behöver räddas. Spärra sedan gömställets utgångar med sten och bjälkar och håll de andra öppningarna bevakade. Fienden måste verkligen vara förhindrad att ta sig ut eller angripa bygden. | {"barrierCleared":true,"foeStopped":false} => {"foeStopped":true,"controlHeld":false,"pressureActive":false}
break-seal: Slå sönder kedjefästet — Slå sönder fästet för att få det tunga stenlocket att falla mot fiendens plats. Om sprickan inte redan spärrats öppnas den när kedjan släpper. | {"barrierCleared":true,"sealDamaged":false} => {"sealDamaged":true}

Utveckling
