# Äventyrsbordet

Ett svenskt spelledarverktyg med kampanjer, delade person- och platskort, spelminnen, tärningar och en situationsbaserad äventyrsmotor. Situationslogiken är systemoberoende. När monster används kopplas de till etablerade D&D 5e-profiler från SRD 5.2.1, med källhänvisning och oförändrade grundvärden.

## Köra och verifiera

Appen är statisk och kräver ingen installation eller byggning. Servera `dist/`, eller använd `sites-preview start <absolut-sökväg>` i den hanterade miljön. `npm test` kör alla domän- och integrationstester med Node 24+.

## Den synliga generatorn, version 3

Nya situationer sätts ihop av **konflikt + upplägg + fokus**. Det första försöket
har två konfliktmönster, två strukturer och tre funktionella fokusprofiler:
läkemedelskista, slussmästare och flodbro. De 12 kombinationerna delar byggdelar;
namn, miljö och spelton räknas inte som nya spelstrukturer.

Fokusets egenskaper styr insatserna: ett föremål kan bäras och delas upp, en
person har egen vilja och kan lära upp en ersättare, en plats kan hållas eller
kringgås. Kapplöpningen tillför en egen mellanplats, en motpartsväg och ett
ingripande längs den vägen. Hjälp åt de berörda, säkrad tillgång och stoppad plan
registreras separat. Slutvillkor kräver ingen föreskriven slutscen.

DM kan bekräfta en genomförd insats och registrera dess förändringar i
världsläget. Ångra skyddar senare världsförändringar. Gamla äventyr och utkast
behåller sitt upplägg; spelade original skyddas med separata varianter.

Se [MOTOR_V3.md](MOTOR_V3.md) för modellen, filernas ansvar, avgränsningen och
kvalitetstestet innan mer innehåll läggs till. `modular-content.js`,
`modular-engine.js` och `modular-view.js` innehåller den nya kärnan. Den äldre
motorn finns kvar för äldre API-anrop och sparat material.

## Den tidigare situationsmotorn, version 2

Generatorn skapar en orsak och härleder en situation med aktörer, platser, information, hot och möjliga följder. Inga föreskrivna scenföljder eller slutstrider finns i modellen.

- Sex typer har olika platsnät och förberedelser: mysterium, kupp, räddning, expedition, försvar och förhandling. Expeditioner har två vägval med olika förberedelser och kostnader samt en återfärd. Försvar har skyddspunkter, en påverkbar framryckning och konkurrerande resursbehov. Förhandlingar har bytesaffärer, gränser, garantier och en avgränsad prövning av ett första åtagande.
- Tolv ursprungliga grundorsaker beskriver undanlett vatten, en beslagtagen skyddsklocka, en rasad bro, förseglad säd, felaktiga vägvisare, en väktares felriktade order, ett plundrat Owlbear-bo, fel i hushållsregistret, Rust Monsters i gruvan, ett utbytt sändebud, en arkivbrand och goblinernas bortglömda nattavtal. De anger sammanhängande fakta och resurser och föreskriver ingen scenföljd.
- Typ, orsak, press, relation och handlingskostnad väljs separat. Miljö, spelton, farlighet, omfattning och gruppens styrkor påverkar presentation och spelstöd. Kortare äventyr har fyra platser; längre har fem. Tidsangivelserna är uppskattningar som behöver speltestas.
- Aktörer har mål, resurser, kunskap, begränsningar och egna nästa handlingar. Deras identiteter är de befintliga delade NPC-korten.
- Platskort visar vad gruppen märker, kan försöka, möter för motstånd, kan få och kan förändra. Klickbara kartor visar platsernas förbindelser och aktörernas beroenden.
- Varje nödvändig slutsats har tre belägg på olika platser och minst två källtyper. Grundinformationen kräver inga lyckade slag. Kontrollen söker även cirkelberoenden och sårbara vägar till målet.
- Tre lösningsförslag beskriver olika handlingar, vinster, kostnader och bakslag. Egna planer och andra slut är möjliga.
- Hot har utlösare och förutsättningar. DM registrerar när en utlösare faktiskt inträffar och vilka villkor gruppen faktiskt har förändrat. Följder kan stoppas. Att rädda människor räknas separat från att häva en resursblockad eller undanröja den valda pressen.
- En enda delpanel hanterar lås, val och omslagning. Härledda fakta byggs om tillsammans. Personernas identiteter och anteckningar behålls. Ändrad grundorsak skapar nya platskort så att delade original inte skrivs över. Egen text bevaras och markeras för granskning efter ändringar.
- Spelade ändringar skapar varianter. Världsläge, faktiska utfall och mötesminnen ligger kvar i originalets spelmöten. Omspelning får ett nytt världsläge.
- Ett angivet frö, samma ingångsvärden och samma innehållsversion återskapar samma struktur, text, namn och kortbeskrivningar, med nya entitets-ID:n. Utan uttryckligt frö jämförs samtliga tillåtna kombinationer mot de senaste 30 situationerna. När snäva val redan har uttömt alla kombinationer inom historiken återanvänds en äldre kombination och detta anges i kontrollrapporten.
- Åtta kontroller granskar orsakssamband, referenser, nåbarhet, oberoende belägg, alternativa vägar, omfattning, 5e-identiteter och variationshistorik innan leverans. De ersätter inte redaktionell granskning och speltester.

Äventyrstypen måste ha redaktionellt stöd i den valda grundsituationen. Biblioteket har 110 stödda kombinationer av orsak och typ. Försvar tillåts för skyddsklockan, Owlbear-stråket, Rust Monsters och arkivbranden. Broproblemet och nattavtalet tillåts inte som Försvar. Begränsningen gäller även frön, delval, lås och gemensam omslagning av delar. Äldre typval bevaras med en tydlig rekommendation om passande typer.

Fyra nya konfliktfamiljer har tre alternativa orsaker var: gränslarm, försvunnet vittne, instabil utgrävning och strandad konvoj. Totalt finns 16 konfliktfamiljer och 24 sammanhängande orsaksvarianter. Varje orsak har egna belägg, motpartsmål, aktuella utlösare och konsekvenser. Familj och orsak kan väljas var för sig i formuläret; historiken väger även upprepning av familj och äventyrstyp. Äldre sparade grundfakta skrivs inte om. Försvar har en uttrycklig hållpunkt och en beskriven följd om skyddet brister. Äventyrstyp och spelton märks var för sig; den interna speltonen Mysterium visas som Undersökande.

Materialbiblioteket är avgränsat. Motorn anropar ingen språkmodell och gör inga anspråk på obegränsad innehållsvariation.

## Kodens ansvar

| Fil | Ansvar |
| --- | --- |
| `dist/causes.js`, `dist/more-causes.js` | Tolv ursprungliga orsaker med aktörsresurser, platsfunktioner, fakta, belägg, bevakning och hotföljder. |
| `dist/cause-support.js`, `dist/adventure-types.js` | Orsakernas konkreta stöd för sex typers mål, vägval, prioriteringar, villkor och lösningar. |
| `dist/conflict-families.js` | Fyra konfliktfamiljer med tre prövade orsaksvarianter var. |
| `dist/names.js`, `dist/toolbox-view.js` | Tio ljudtraditioner, efternamn, tillmälen, orter och andra platsnamn; namn- och föremålsvyer. |
| `dist/items.js`, `dist/item-rules.js` | 55 magiska SRD-profiler, 38 grundvapen, tillåtna kombinationer och källbelagda regler. |
| `dist/bestiary.js`, `dist/monster-view.js` | Fjorton etablerade 5e-profiler, källvalidering och referenskort för äventyr och strid. |
| `dist/type-support.js` | Redigerad kompatibilitet mellan konflikt och faktisk spelstruktur. |
| `dist/causal-engine.js` | Frö, val, historikviktning, typregler, orsakernas härledda situation och kvalitetskontroller. Ren domänlogik. |
| `dist/causal-view.js` | Överblick, relations- och platskartor, ledtrådar, platsstöd, hot och kontrollrapport. Visning ändrar ingen spelstatus. |
| `dist/model.js` | Delade entiteter, `generateSituationAdventure`, säker omslagning, aktiva spelmöten, världsläge, minnen och validerad import. |
| `dist/app.js` | Formulär, händelsehantering och lokal lagring. Nya användargenereringar använder version 3. |
| `dist/flavour.js`, `dist/situation.js` | Kompatibilitet med tidigare äventyr och den tidigare motorns API. `situation.js` ger även en gemensam ingång till vägar och lösningar för båda versionerna. |

Äldre äventyr, utkast och egna texter konverteras inte automatiskt. `generateAdventure` finns kvar för den äldre modellens API och tester; den synliga generatorn använder `generateSituationAdventure` med `engine: 3`. Anrop utan det valet behåller version 2 för kompatibilitet. Säkerhetskopior validerar båda versionerna.

## Spelbordet och lagring

Kampanjer delar person- och platskort. Faktiska möten skapas först när en plats/scen startas. Anteckningar och uttryckligen sparade utfall uppdaterar deltagarnas minnen; förhandsvisning skapar ingen historia. Återkommande rollpersoner, egna nivåer, NPC-reaktioner, initiativ, slumpmöten och tärningsuttryck finns kvar.

Innehållet sparas lokalt i webbläsaren under `aventyrsbordet-v1`. JSON-export/import inkluderar kampanjer, delade kort, historik, världslägen och utkast. Synk mellan enheter, ljudinspelning och flerspelarläge ingår inte.

Testsviten inkluderar samtliga 5 940 stödda kombinationer av de fem situationsvalen och två omfattningar, felaktiga referenser/cirkelberoenden, lås och beroenden, upprepningshistorik, delade kort, spelade varianter, hotens villkor, omspelning, HTML-escaping och det synliga flödets verkliga händelsehanterare. Tester verifierar även de nya typstrukturerna, oförändrade 5e-värden på alla gruppnivåer, avvisad manipulation av källprofiler och alla typers färdigrenderade text. Webbläsargranskning görs separat.

Designreferenser: [Don’t Prep Plots](https://thealexandrian.net/wordpress/4147/roleplaying-games/dont-prep-plots), [Three Clue Rule](https://thealexandrian.net/wordpress/1118/roleplaying-games/three-clue-rule) och [Dungeon World: Fronts](https://github.com/Sagelt/Dungeon-World/blob/master/text/Fronts.xml). Spelmaterialet i appen är eget skrivet material.

Källkod och Site-identitet ligger i Git. `.openai/hosting.json` är kanonisk. Fortsätt på samma Site och bevara dess nuvarande åtkomst.

## 5e-varelser och NPC-kort

Monster väljs ur en källbelagd katalog med Bandit, Guard, Giant Crab, Goblin Warrior, Skeleton, Wolf, Swarm of Rats, Rust Monster, Animated Armor, Doppelganger, Owlbear, Ghost, Troll och Shield Guardian. Ett monsterreferenskort visar dess roll, tecken, handlingsmöjligheter, CR och länk till det fullständiga statblocket. Farlighet eller gruppnivå ändrar inte varelsens grundprofil. Nya stridsmöten använder samma katalog och uppfyller budgettaket; den begränsade katalogen ger inte en garanti att varje hög nivå fyller hela taket. Äldre sparade egna motståndare behålls som äldre underlag och utges inte för att vara verifierade 5e-profiler.

NPC-korten börjar med **Det spelarna ser** och **Spela direkt**. Roll i äventyret, relationer och möteshistorik kommer därefter.

This work includes material from the System Reference Document 5.2.1 (“SRD 5.2.1”) by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.

## Namn och magiska fynd

Rollbesättning, nya personer i NPC-roller, fristående NPC:er och platsbiblioteket använder samma namngenerator. Den tidigare listan med 16 färdiga personnamn används inte längre. Människor, alver, dvärgar, orcher, halvlingar, gnomer, gobliner, tieflingar, drakfödda och demoniska namn har separata ljuddelar och släktformer. Blandat väljer efternamn och tillmäle med samma vikt, samt ibland ensamt förnamn. Ett enda kort namn är ovanligt. Ny generering undviker nyligen använda namn och försöker även undvika samma förnamn. Ett uttryckligt äventyrsfrö är reproducerbart utan den lokala historiken. Sparade personer och minnen döps aldrig om automatiskt.

Föremålsgeneratorn väljer bland 55 etablerade profiler från SRD 5.2.1 och binder en vapenprofil endast till dess tillåtna 5e-grundvapen. Den visar sällsynthet, attunement, svensk kortbeskrivning, engelska SRD-regler och källänk. Utseende och ursprung är egna berättelsedetaljer utan extra spelvärden. Ingen automatisk nivåskalning eller föremålsutdelning sker. Fynd kan sparas i en kampanj och få egna anteckningar; fynd, namnförslag och historik ingår i export/import.

Motorn använder fortfarande tre huvudaktörer och fyra eller fem platser per situation. Mer innehåll förbättrar variationen, men det är inte ett mått på tusentals helt olika spelupplevelser. Friare aktörsnät och större platsnät är möjliga framtida utbyggnader.
