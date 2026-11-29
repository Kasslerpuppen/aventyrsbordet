# Första försöket med en motor av utbytbara byggdelar

29 november 2026

Grundproblemet var att varje ny grundorsak innehöll ett eget färdigskrivet problem,
rollpaket, platsnät och lösningsunderlag. Att utöka det biblioteket gav främst fler
skrivna situationer. Den nya synliga generatorn provar i stället tre separata val:
konflikt, upplägg och fokus.

## Avgränsning

Försöket omfattar två konfliktmönster, två spelstrukturer och tre funktionella
fokusprofiler. Det ger **12 kombinationer av byggdelar**. De delar logik och
innehåll; antalet ska inte beskrivas som 12 oberoende äventyrshistorier. Miljö,
namn, spelton och farlighet räknas inte som nya spelstrukturer.

- **Konflikt:** någon undanhåller något andra behöver, eller förbereder ett
  konkret ingrepp för att slå ut en funktion andra behöver.
- **Upplägg:** flera angreppspunkter, eller en kapplöpning med en extra passage
  längs motpartens genomförandeväg.
- **Fokus:** en läkemedelskista, en slussmästare eller en flodbro. Varje profil
  anger funktion, egenskaper, resurser och begränsningar. Profilen är fortfarande
  skrivet innehåll. Det finns ännu ingen fri sammansättning av godtyckliga ord.

Nya kombinationer sätts ihop utan att skriva en ny scenföljd. Alla börjar med en
konkret situation; platser och tillfällen är öppna för gruppens egna planer.

## Skillnader som måste märkas vid bordet

| Byte | Vad som faktiskt ändras |
| --- | --- |
| Föremål | Kistan kan bäras eller delas upp. En begränsad utdelning kan hjälpa lägret medan resten är kvar under ordern. |
| Person | Slussmästaren kräver genomförd hjälp åt familjen och frivilligt samtycke. Hjälp på plats lämnar hotet kvar; utbildning av en ersättare och en säker avfärd kan minska beroendet av personen. |
| Plats | Bron kan hållas, stöttas eller kringgås. Den kan inte bäras undan. Familjer kan räddas medan bron fortfarande ligger under hot. |
| Kapplöpning | En ny mellanplats, en sammanhängande väg för motparten och ett eget ingripande längs den vägen tillkommer. Det är ett annat rumsligt problem än de öppna angreppspunkterna. |
| Konfliktmönster | En redan spärrad tillgång och ett förberett angrepp har olika motstånd, mål, resurser, belägg och följder när ingreppet går igenom. |

Slutvillkor anger vad som har förändrats. Ingen slutstrid, bestämd sista plats
eller obligatorisk förhandling föreskrivs.

## Verkligt spel

Tre separata världsvillkor används: motpartens möjlighet att genomföra ingreppet,
den fortfarande aktiva planen och de berördas kvarvarande hjälpbehov. Hjälp åt de
berörda stoppar inte automatiskt motpartens plan. En stoppad plan genomför inte
automatiskt hjälpen.

Ett lösningsförslag har uttryckliga effekter på dessa villkor. DM väljer ett
genomfört utfall och bekräftar att dess förändringar gäller innan de registreras.
Förhandsvisning, navigation och misslyckade försök skapar inga sådana effekter.
Ett återtaget utfall återställer sina villkor om inga senare världsförändringar
har tillkommit; annars behålls de senare förändringarna och detta visas.

Hotstegen har konkreta utlösare och förutsättningar. De avancerar när DM
registrerar vad som hänt. En senare hotföljd bevarar redan genomförd hjälp, och den registrerade följdtexten sparas som en ögonblicksbild. Klassificeringen av ett säkrat behov, en begränsad
lösning eller en förlust avslutar aldrig spelmötet automatiskt. Efter ett
registrerat ingrepp visar målplatsen följden i stället för att erbjuda den
ursprungliga lästexten som om inget hade hänt.

## Kod och kontinuitet

| Modul | Ansvar |
| --- | --- |
| `dist/modular-content.js` | Konflikternas avsikter, strukturernas vägar och fokusens funktionella fakta. Inga kompletta kombinationsäventyr. |
| `dist/modular-engine.js` | Val, sammansättning, beroenden, egenskapsstyrda insatser, följder och kvalitetskontroll. |
| `dist/modular-view.js` | Fokus, valbara insatser, slutvillkor och det aktuella läget. |
| `dist/causal-engine.js` | Gemensam ingång till version 2 och 3 samt världslägen. |
| `dist/model.js` | Delade identiteter, ändringar, spelmöten, utfall och validerad säkerhetskopia. |

Den synliga generatorn skapar version 3. Äldre äventyr och utkast behåller version
1 eller 2 och kan fortfarande visas, ändras och spelas. En deländring bevarar
personernas identiteter, orten, egna texter och anteckningar. Nya funktionella
platskort byggs vid byte av konflikt, upplägg eller fokus. Ett spelat original
behöver en separat variant; historik och världsläge stannar på originalet.

Innehållsutgåvan är `contentVersion: 1`. Publicerade versioners faktakontrakt får
inte skrivas om utan att den tidigare versionens kompilering och kontroll
bevaras. Versionen är avgränsad till dessa profiler, vilket gör importerade
beroenden och egenskapskrav möjliga att kontrollera mot samma underlag.

## Verifiering och nästa bedömning

Tester omfattar alla 12 kombinationer i båda omfattningarna, fyra miljöer och tre
speltoner, samt reproducerbara frön, historik, riktiga namn, platslänkar,
samtycke, skilda utfall, ångra, lås, spelade varianter och blandade
säkerhetskopior. Tidigare motorers tester ligger kvar.

Det verkliga flödet har granskats i webbläsare: generera, låsa fokus, ändra
konflikt och upplägg, spara, börja spela, notera ett genomfört utfall och ångra
dess förändringar. Tidigare innehåll återställdes efter provet.

Nästa kvalitetsbedömning är ett speltest av dessa byggdelar. Ta bort namn och
miljöord och jämför vilka beslut, resurser och följder som återstår. Lägg till
innehåll först när nya egenskaper eller relationer ger ett nytt spelproblem.
Fler aktörer, friare platsnät, andra konfliktmönster och fler fokusprofiler
återstår; de ingår inte i det här försöket.
