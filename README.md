# Äventyrsklubben

En separat app för äventyr som uppstår ur **konflikt + spelstruktur + funktionellt
fokus**. Appen bygger vidare på den första prototypen från Äventyrsbordet men har
ett eget Site-projekt, egen Git-källa, egen adress, eget namn och egen lokal
lagring. Äventyrsbordets publicering och sparade data ändras inte här.

Generatorn är huvudvyn. Kampanjer, delade NPC- och platskort, spelledarläge,
spelare, namn, föremål, slumpmöten och tärningar finns kvar.

## Köra och verifiera

Appen är statisk och serveras från `dist/`. Inga beroenden behöver installeras.
Kör `npm test` med Node 24+ för testerna. I den hanterade miljön används
`sites-preview start <absolut-sökväg>` för webbläsargranskning.

## Innehållsutgåva 2

Fem konflikter:

- Någon undanhåller det andra behöver.
- Någon försöker slå ut det andra behöver.
- Något eller någon har försvunnit.
- Någon handlar på en falsk anklagelse.
- Parterna väntar på varandras första insats.

Fem upplägg:

- Flera angreppspunkter.
- Kapplöpning.
- Oberoende undersökningsspår.
- Försvar med flera skyddspunkter.
- Samordna delade insatser.

Fem fokus med olika egenskaper:

| Fokus | Egenskaper som påverkar spelandet |
| --- | --- |
| Läkemedelskista | Kan bäras och delas; utdelade doser minskar förrådet. |
| Slussmästare | Har egen vilja, ställer ett konkret villkor och kan lära upp en ersättare. |
| Flodbro | Ligger kvar på plats, kan hållas och stöttas, kräver arbete eller annan överfart. |
| Kurirlag | Deltagarna kan färdas tillsammans eller ta frivilliga delsträckor med egna leveransbekräftelser. |
| Farledskarta | Kan kopieras utan att originalet förbrukas; skala, riktning och lodningar behöver kontrolleras. |

De 125 teoretiska kombinationerna begränsas till **86 kompatibla kombinationer av
byggdelar**. En fast bro kan inte bara försvinna. Försvar kräver ett aktivt
konkret ingrepp; undersökning kräver en oklar vistelseort eller ett felaktigt
påstående att pröva. Samma regler gäller formulär, frön, manuella delval, lås och
samlad omslagning.

Antalet är inget löfte om 86 helt oberoende eller speltestade äventyrsberättelser.
Namn, miljö och spelton räknas inte som nya spelstrukturer. Materialet består av
skrivna funktionella profiler, avsikter och belägg; det finns ingen språkmodell
eller fri sammansättning av godtyckliga ord bakom generatorn.

## Faktiskt spel och följder

Försvunna mål har ett sista känt läge och en separat återfinningsplats. Tre
oberoende spår gör återfinningsplatsen nåbar utan ett enda avgörande slag. En
försvunnen person skapar inga mötesminnen vid sin tomma arbetsplats. Personen
behöver frivilligt återvända till den riktiga arbetsplatsen för uppgifter som
kräver dess utrustning.

Falska anklagelser har ett konkret påstående, en faktisk alternativ orsak och
underlag som kan prövas. Att vederlägga påståendet räknas separat från att
hjälpa de berörda. Ömsesidiga beroenden anger vad vardera parten har, behöver
och riskerar. En oberoende hjälpinsats uppfyller inte automatiskt den andra
partens krav.

Fyra världsvillkor skiljer på motpartens förutsättning, en aktiv utveckling,
kvarvarande hjälpbehov och en kontrollerad oberoende ersättning. En verifierad
kopia kan bevara funktionen medan originalet fortfarande tas eller förstörs.
Hjälp som redan genomförts står kvar i senare följdtext. Registrerade
följdtexter är ögonblicksbilder och skrivs inte om av senare villkorsändringar.

Förhandsvisning och navigation skapar ingen spelhistorik. Effekter registreras
först från en aktiv scen efter ett genomfört utfall och uttrycklig bekräftelse.
Ångra återställer den senaste insatsens villkor när det går; senare ändringar
bevaras annars med en tydlig notering. Slutvillkor avslutar inte spelmötet
automatiskt och kräver ingen bestämd slutscen.

## Kodens ansvar

| Fil | Ansvar |
| --- | --- |
| `dist/modular-content.js` | Fokusens funktioner, egenskaper, resurser och begränsningar samt kompatibilitet. |
| `dist/modular-patterns.js` | Relationernas avsikter, konkreta orsaker, belägg och följder bundna till ett fokus. |
| `dist/modular-engine.js` | Val, frön, platsnät, egenskapsstyrda insatser och kvalitetskontroll för aktuell utgåva. |
| `dist/modular-content-v1.js`, `dist/modular-engine-v1.js` | Bevarad första innehållsutgåva. Sparade fakta skrivs inte om. |
| `dist/modular-view.js`, `dist/causal-view.js` | Fokus, kartor, underlag, lokalt spelstöd, insatser och aktuellt läge. |
| `dist/model.js` | Delade identiteter, ändringar, riktiga spelmöten, utfall och validerad import. |
| `dist/app.js` | Gränssnitt, verkliga händelsehanterare och appens separata lagring. |

Äldre motorer och innehållsutgåva 1 kan fortfarande läsas, spelas och ändras.
Omslagning av ett äldre äventyr behåller dess utgåva. Nya genereringar använder
utgåva 2. Ett spelat original skyddas genom en separat variant. Namn, egna
texter, ort och tidigare mötesminnen bevaras vid tillåtna delbyten.

## Projekt och data

`.openai/hosting.json` är kanonisk Site-identitet. Fortsätt endast på det
projektet. Browsernyckeln är `aventyrsklubben-v1`; appen läser eller migrerar
inte automatiskt `aventyrsbordet-v1`. JSON-exporter heter `aventyrsklubben-…`.

Det nya projektet börjar med medföljande exempel. Egna kampanjer från en annan
adress följer inte med automatiskt. Export/import kan användas när användaren
uttryckligen vill flytta eller kopiera eget material. Synk mellan enheter,
ljudinspelning och flerspelarläge ingår inte.

## Verifiering och nästa bedömning

Tester täcker alla 86 aktuella kombinationer i båda omfattningarna, otillåtna
kombinationer, verkliga namn, platslänkar, samtycke, kopierbar information,
kollektiva åtaganden, oberoende spår, skilda följder, historik, lås,
versionsbevarande och isolering från Äventyrsbordets browserdata. De tidigare
motorernas tester ligger kvar. Webbläsargranskning kompletterar testerna.

Nästa kvalitetsbedömning är speltest vid bordet. Jämför beslut och följder när
namn och miljöord tas bort. Fler alternativ ska tillföra nya beroenden eller
handlingar, inte bara fler sammanhängande exempeltexter.

Tidigare dokumentation finns under `docs/` som historik.

This work includes material from the System Reference Document 5.2.1
(“SRD 5.2.1”) by Wizards of the Coast LLC, available at
https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative
Commons Attribution 4.0 International License, available at
https://creativecommons.org/licenses/by/4.0/legalcode.
