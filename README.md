# Äventyrsklubben

Äventyrsklubben bygger nu den konkreta situationen genom att koppla ihop
fristående verksamheters behov och resurser. **Startläge och mål härleds ur
kopplingarna.** Spelarna väljer vägen genom platser, människor och hinder.

Den första generativa kärnan använder ett skelett: **Ingen kan börja**.
Den publicerade föregångaren med färdigskrivna parfall är bevarad som utgåva 3.
Appens nya genereringar använder innehållsutgåva 4.

## Vad som skrivs och vad som genereras

| Förskriven byggdel | Vad motorn gör med den |
| --- | --- |
| Verksamhet med en lokal arbetsuppgift | Väljer två olika verksamheter och hittar deras ömsesidiga beroende. |
| Behov med kapacitet och tillåtna färdsätt | Prövar vilka resurser som verkligen kan utföra uppgiften. |
| Resurs med egenskaper och villkor för frigörande | Härleder varför den hålls bunden och vilket första åtagande som kan bryta väntan. |
| Gemensam operation, som leverans eller reparation | Binder mål, arbetsinsats, kontroll och lokal följd till de valda parametrarna. |
| Passage med egna egenskaper | Väljer ett hinder som påverkar en egenskap som faktiskt finns på platsen. |
| Spår på en resurs | Binder observationen till den resurs som har rört sig, platsen och hindret. |
| Gemensamma språkregler | Formulerar det konkreta startläget, målen, platserna och spelstödet efter att sambanden har hittats. |

Det finns inga parspecifika starttexter, sluttexter eller kompatibilitetstabeller
i den nya kärnan. En verksamhet beskriver sitt eget arbete. Den nämner inga
andra verksamheter och innehåller ingen färdig gemensam historia.

Exempel: getherden behöver djurskötare och håller packhästar bundna. Handlaren
behöver transport och håller djurskötare bundna. Reglerna finner att resurserna
passar de andra uppgifterna och skapar den cirkulära väntan.

Kapacitet, rörlighet, frivillighet och färdsätt ingår i matchningen. En pråm
kan inte ersätta hantverkskunnande eller flyttas genom en landpassage. En resurs
som är för liten eller inte kan avvaras ger inget sådant samband.

## Provet med en ny byggdel

`examples/activity-theatre.json` innehåller en teaterleverans som inte ingår i
standardurvalet. Den anger lokal uppgift, transportbehov och två scenhantverkare.
Den innehåller inga referenser till andra verksamheter och ingen gemensam historia.

Testet matar in denna fil som ytterligare data. Utan ändringar av regler eller
textmallar hittar motorn nya kopplingar till sjuklägret, smedjan, sågverket och
färjeläget, och bygger fullständiga äventyrsunderlag från dem.

Ett annat test lägger till en plats med ett säkerhetsstaket och ett stenras.
Samma observationsmall ger då spår från den valda resursen och ett löst block
som slagit sönder just det staketet. Åtgärden gäller samma platsvariabel.

## Faktiskt spel

Ett frivilligt första åtagande frigör en resurs men utför inget arbete. En
registrerad insats måste ha den resurs och det material som dess förutsättningar
kräver. Varje verksamhets mål följs för sig. Förbrukat material kan inte användas
igen utan att ett riktigt tillskott registreras.

Hjälp utifrån är en separat resurs med egna villkor och ett fysiskt hinder.
Att säkra passagen gör alternativet möjligt. Det uppfyller inget av huvudmålen.
Reserven kan inte räknas som två samtidiga insatser.

Tiden fortsätter gå efter att väntan brutits. Följdtexten skiljer på de två
verksamheternas kvarvarande arbete och bevarar redan genomförd hjälp.
Registrerade följder är ögonblicksbilder som inte skrivs om efteråt.

## Kod

| Fil | Ansvar |
| --- | --- |
| `dist/composition-content.js` | Oberoende verksamheter, operationer, resurser, passager och hinder. |
| `dist/composition-rules.js` | Matchning, sökning efter cirkulära beroenden, frön och val av byggdelar. |
| `dist/composition-engine.js` | Härledning av start, mål, observationer, platser, insatser, förutsättningar och följder. |
| `dist/composition-view.js` | Spelbara förutsättningar och platsens aktuella läge. |
| `dist/modular-engine.js` | Väljer rätt kompilator för varje sparad utgåva. |
| `dist/model.js` | Identiteter, faktiska spelmöten, utfall, resurskontroll och import/export. |

Varje nytt äventyr sparar en ögonblicksbild av sina byggdelar. Senare katalogtillägg
ändrar därför inte dess fakta eller frö. Utgåvor 1, 2 och 3 behåller sina tidigare
kompilatorer och kan fortfarande läsas, ändras och spelas. Se
`docs/README_EDITION_3.md` och `docs/README_EDITION_2.md` för historiken.

## Köra och verifiera

Appen är statisk och serveras från `dist/`. Inga beroenden behöver installeras.
Kör `npm test` med Node 24+. Det riktade provet med nya byggdelar finns i
`tests/composition.test.js`.

Tester granskar nya verksamheter utan nya regler, ändrad kapacitet och färdsätt,
nya platsvariabler, alla stödda sammansättningar, flera verkliga spelordningar,
förbrukning, atomiskt avvisade omöjliga insatser, dubbel användning av reserver,
tidsföljder, import/export, frön och bevarade tidigare utgåvor. Gränssnittets
verkliga händelsehanterare ingår. Byte av verksamhet och hinder har även prövats
i webbläsare.

Kärnan är avsiktligt avgränsad till ett skelett och ett litet förråd av
byggdelar. Antalet resurs- och hinderkombinationer ska inte beskrivas som lika
många olika skelett eller speltestade berättelser.

Äventyrsklubben har eget Site-projekt, egen Git-källa och lagringsnyckeln
`aventyrsklubben-v1`. Äventyrsbordets publicering och lagring ändras inte.
Kampanjer, delade NPC- och platskort, spelledarläge och övriga verktyg finns kvar.

This work includes material from the System Reference Document 5.2.1
(“SRD 5.2.1”) by Wizards of the Coast LLC, available at
https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative
Commons Attribution 4.0 International License, available at
https://creativecommons.org/licenses/by/4.0/legalcode.
