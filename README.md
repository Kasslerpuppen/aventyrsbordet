# Äventyrsbordet

Den enda aktuella GUI-basen är `dist/index.html` på main. Börja all utveckling
med PROJECT_STATUS.md och [GUI-kontraktet](GUI_CONTRACT.md).
Starta lokalt med `python3 -m http.server 8765 --directory dist`.
GitHub Pages publicerar samma dist-katalog. Äldre app-renderaren är borttagen.


Router 13 använder Expedition 12 för nya expeditioner. Kartans förbindelser visar registrerbara lokala handlingar och deras faktiska följder; gruppen väljer själv vilka rum den besöker. Äldre sparade expeditioner behåller sin utgåva.

Utgåva 11 lägger till magi som påverkar rummen: eld gör sten till sand och
uppvindar kan bära gruppen till en högre utgång. De tidigare reglerna finns kvar.
Se [läsprovet](docs/expedition-trial/beyond-doors.md).

**Grundhistorien kan slumpas.** Standardvalet är Slumpa grundhistoria, som
väljer ur hela urvalet. Ett eget val ger tillgång till den grundhistoriens axlar.

Utgåva 10 bearbetar **Utforska en farlig plats** efter en läsning av tio
oredigerade expeditioner och tio nya efter omarbetningen. Fyra uppgifter har
skilda slutmål: hämta värme, tända ett fast ljusverk, undersöka en genomfart
eller befria ett bundet minne. Sex oberoende delar styr syfte, magi, invånare,
planlösning, förkunskap och valfri utveckling. Hjälpmedlen finns på platsen,
sidovägar kräver konkret arbete och överenskommelser får egna följder.
Sparade expeditioner behåller sin tidigare utgåva. Se
[hela läsprovet och kvarvarande svagheter](docs/expedition-trial/README.md).

Utgåva 9 går igenom återförande, försvar, resurskonflikt, hot, expedition och
ömsesidigt beroende. Tidspress är valfri. Försvaret får konkreta slutmål,
expeditionen kan lyckas utan att väktaren dödas och väder fortsätter oberoende
av fiendens öde. Platskort får gemensam geografi och hjälpmedlens användning
följer den valda platsens egenskaper. Räddningar behåller utgåva 7 och
spridning behåller 8. Tidigare sparade äventyr ändras inte.
Se [genomgången och läsproven](docs/review-sanity9.md).

Utgåva 7 bearbetar **Befria någon ur fångenskap**. Nya räddningsförsök får en
gemensam geografi, konkreta hinder och skilda beskrivningar av vad uppdragsgivaren
vet och vad spelledaren vet. Den sjunde axeln väljer motståndets utveckling:
uppmärksamhet, förstärkningar, oväder eller förberedelser utan bestämd tidsgräns.
Katalogrevision 2 knyter fångvaktarens lösenkrav till det som byn behöver fången
till. Beroendet och fångvaktarens strategi beskrivs var för sig; regeln kombinerar
dem utan berättelser för särskilda par. Se [sambandet bakom bortförandet](docs/rescue-captivity.md).
Tidigare sparade äventyr behåller sin utgåva. Se [läsprovet före och efter](docs/rescue-prose-trial.md).

Utgåva 8 ger **Bryt en spridning** en egen motor för konkreta förbannelser.
Den kombinerar verkan, smittsätt, vägar, upptäckt, aktör, bot och motstånd.
Leveranser är inte längre ett obligatoriskt andra mål. Källan kan avskärmas,
smittvägar brytas och de redan drabbade befrias genom en konkret rit. Tidigare
skador och registrerade utfall finns kvar. Den äldre spridningsmodellen kan
fortfarande väljas som ”Bryt en spridning · äldre upplägg”. Se
[läsprovet och reglerna för utgåva 8](docs/README_EDITION_8.md).

De tidigare grundhistorierna finns kvar. Utgåva 6 lägger till tre generativa
familjer med sju axlar vardera:

| Ny grundhistoria | Vad som kombineras |
| --- | --- |
| Befria någon ur fångenskap | Vem som behöver räddas, fiende, hinder, hjälpmedel, gömställe, komplikation och tidsförlopp. |
| Hejda ett växande hot | Hur bygden drabbas, fiende, hinder, hjälpmedel, gömställe, komplikation och tidsförlopp. |
| Utforska en farlig plats | Fyndets betydelse, fiende, hinder, hjälpmedel, gömställe, komplikation och tidsförlopp. |

Motstånd, terräng och hjälpmedel beskriver egna egenskaper. Reglerna prövar vad
som passar: klätterrep kan ge en väg förbi vaktposter eller ett ras; ett ämne som
förstör magiska tecken kan bryta ett skydd; en själ som skilts från kroppen
behöver hittas och befrias innan en odöd fiende kan dö för gott. Ett nytt namn
på ett föremål skapar ingen ny förmåga.

Det är samma regler som kombinerar byggdelarna. Inga tabeller innehåller färdiga
berättelser för vissa par av fiender, platser och hjälpmedel. Identiteterna väljs
senare från profiler som uppfyller handlingens krav.

Återställ det som saknas, Försvara det som behövs, Bryt en spridning, Samma
tillgång behövs på två håll samt Ingen kan börja finns fortsatt som egna val.
Se [utgåva 5](docs/README_EDITION_5.md) och [utgåva 4](docs/README_EDITION_4.md).
Nya versioner av de tidigare fyra familjerna har också fått en språkgenomgång.
Texten om den försvunna runkunniga förklarar nu att byn redan har brevet och
behöver personen för att tyda det.

## Scenariomallar

Välj **Scenariomallar** i Äventyrsgeneratorn. **Episk kris** har tre
grundhistorier. **Lokalt mysterium** har en egen disposition och ett
mysterium om försvunna leveranser. Båda ger en uppläsningsstart,
spelledaröverblick, ledtrådar, flera handlingsvägar och följder av väntan.
Omval av textarketyper behåller äventyrets personer, platser och vägar.

I `dist/scenario-content.js` kan ett nytt format få sina egna fält och
textmallar. En ny grundhistoria anger vilket format den tillhör och
beskriver vilka personer, platser och förutsättningar som behövs. De
befintliga generatorerna skapar korten. Förberedelser kan sparas i kampanj
och sedan öppnas i spelledarläget.

## Funktioner och gestaltning

1. Välj grundhistoria och dess oberoende delar.
2. Härled roller, platskrav, föremålsegenskaper och nödvändiga grupper.
3. Använd den befintliga NPC-generatorn för personerna.
4. Välj kompatibla plats- och föremålsprofiler och namnge platser och grupper.
5. Bind textens hänvisningar till de verkliga identiteterna.

Platsprofiler anger förmågor och möjliga fysiska förutsättningar. En rörlig
målplats kan bara bli ett flyttbart följe. En vattenförbindelse behöver kunna
föra vatten, ett runredskap måste behålla sin funktion och en separat hjälp
måste fylla samma behov som det avbrutna flödet. Inkompatibla kombinationer
avvisas. Inga extra historier reparerar dem i efterhand.

När en del ändras behålls kompatibla personer, föremål, grupper och platskort.
Spelade äventyr får nya varianter. Egna anteckningar och redigerad text bevaras.

## Faktiskt spel

Förberedelser och förhandsvisning skapar inga spelade utfall. Världsläget
ändras först i en aktiv scen efter en uttrycklig notering av en genomförd insats.

Återförande av en person kräver samtycke. Ett försvar måste hålla till sin
verkliga hållpunkt. Spridning följer de riktade förbindelserna ett steg per
våg; tidigare drabbade platser finns kvar även när källan stoppas. Mängder,
förbrukning, nya behövande och återanvändbar kapacitet följs var för sig.
Registrerade följder sparas som ögonblicksbilder. Att ångra ett tidigt utfall
skriver inte över senare världsförändringar.

## Kod och verifiering

| Fil | Ansvar |
| --- | --- |
| `dist/adventure-edition13.js` | Aktuell router; väljer Expedition 12 och den aktuella spridningskatalogen. |
| `dist/adventure-edition12.js` | Föregående router; för in konkretare återhämtningsvägar och unikt försvarsunderlag. |
| `dist/adventure-edition11.js` | Behåller expedition 11 och äldre familjerutter. |
| `dist/adventure-edition10.js` | Behåller expeditionsutgåva 10. |
| `dist/expedition-*.js` | Expeditionens sex delar, skilda uppgifter, rum, regler och faktiska följder. |
| `dist/adventure-edition9.js` | Behåller utgåva 9 och tidigare sparade format. |
| `dist/review-*.js` | Genomgångna byggdelar, språk, samband, slutmål och lokal geografi för de övriga sex familjerna. |
| `dist/spread-*.js` | Oberoende förbannelser, smittvägar, botmetoder, lokala världsprofiler och faktisk spridning. |
| `dist/adventure-edition7.js` | Väljer den aktuella familjens utgåva; bara räddningar går vidare till 7. |
| `dist/rescue-*.js` | Räddningens byggdelar, sakförhållanden, platsdetaljer och lästext. |
| `dist/adventure-edition6.js` | Slumpad grundhistoria, språkversion och gemensam väg till tidigare och nya familjer. |
| `dist/quest-content.js` | Lokala byggdelar för de tre nya familjerna. |
| `dist/quest-rules.js` | Matchning av behov och förmågor, frön och delval. |
| `dist/quest-engine.js` | Härledning av situationer, vägar, insatser och spelade följder. |
| `dist/quest-world.js` | Nya världsprofiler som väljs efter handlingens krav. |
| `dist/blueprint-content.js` | Oberoende byggdelar för fyra grundhistorier. |
| `dist/blueprint-rules.js` | Kompatibilitet, frön, historik och val av sju delar. |
| `dist/blueprint-narrative.js` | Härledning av text, nät, spridning och mängder. |
| `dist/blueprint-engine.js` | Funktionella roller, världskrav, insatser och förutsättningar. |
| `dist/blueprint-world.js` | Sen rollbesättning, kompatibla profiler och stabila identiteter. |
| `dist/blueprint-view.js` | Platsens aktuella läge och kvarvarande behov. |
| `dist/model.js` | Befintlig NPC-generator, spelmöten, sparande och import/export. |
| `dist/modular-engine.js` | Kompilator för varje sparad innehållsutgåva. |

Appen är statisk och serveras från `dist/`. Inga beroenden behöver installeras.
Kör `npm test` med Node 24+. De senaste versionsproven finns i
`tests/adventure-edition12.test.js`; övriga täcker varje val på samtliga axlar,
sen rollbesättning, nya fristående byggdelar och profiler, spelade utfall,
resurskontroll, omgenerering, import/export och gränssnittets verkliga
händelsehanterare. Tidigare utgåvors tester körs samtidigt.

Nya äventyr väljer via router 13. Expedition använder innehållsutgåva 12;
återförande och försvar fortsätter via router 12 med katalogögonblicksbild 12.
Resurskonflikt, hot och beroende använder 9, räddning 7 och spridning 8.
Äldre utgåvor behåller sina tidigare kompilatorer, katalogögonblicksbilder och speldata.
Äventyrsklubben använder lagringsnyckeln `aventyrsklubben-v1`.

This work includes material from the System Reference Document 5.2.1
(“SRD 5.2.1”) by Wizards of the Coast LLC, available at
https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative
Commons Attribution 4.0 International License, available at
https://creativecommons.org/licenses/by/4.0/legalcode.

## Karaktärer och statisk spelarportal

Spelarbiblioteket har **Ny rollperson**, **Öppna / redigera**, **Dela karaktär**
och **Importera karaktär**. Spelaren öppnar `portal.html`, som fungerar direkt
under samma GitHub Pages-sökväg. Ingen server, databas eller tjänstekonfiguration
behövs. Portalen läser inte spelledarens arbetsyta och skapar inga äventyr.

1. Spelledaren delar en karaktär med **Dela karaktär** och kopierar portal-länken.
2. Spelaren öppnar länken på sin enhet, granskar och lägger till karaktären.
3. Spelaren redigerar bladet och väljer **Spara på den här enheten**.
4. **Skicka tillbaka till spelledaren** skapar en ny länk. Spelledaren klistrar
   in den under **Importera karaktär**, granskar skillnaderna och bekräftar.
5. Vid lång länk (över 6000 tecken), eller om komprimering saknas i webbläsaren,
   används **Hämta JSON-fil**. Samma importdialog tar emot filen. En osparad
   formulärkopia kan också hämtas som JSON, exempelvis när lagringsutrymmet är slut.

Lokal lagring är knuten till webbläsare och webbplatsadress; privat läge och
rensad webbplatsdata kan ta bort den. Behåll JSON-kopior. Alla som får en länk
eller fil kan läsa karaktären och dess spelaranteckningar. Offlineöverföringen är
första etappen. När en server finns är målbilden liveuppdatering och visning av
karaktärer, kartor och annan spelinformation under pågående spel. Det arbetet
kräver ett separat synk- och behörighetslager; nuvarande portal utlovar inte det.
Delade bilder och kontrollövertagande är fortsatt uppskjutna.

### Regelbas och täckning

Beslut 6 december 2026: D&D 5e (2024), SRD 5.2.1, i linje med befintliga
regelreferenser i `dist/bestiary.js` och mötesgeneratorn i `dist/app.js`.
Källa: [officiella SRD 5.2.1](https://www.dndbeyond.com/srd), Character Creation
s. 20 och Character Origins s. 83–87. Artbenämningarna är översatta namnval;
mekaniska egenskaper och härkomstval fylls i manuellt från reglerna.

| SRD-art | Namnval i bladet | Stöd |
| --- | --- | --- |
| Dragonborn | Drakfödd | Manuellt blad |
| Dwarf | Dvärg | Manuellt blad |
| Elf | Alv | Manuellt blad |
| Gnome | Gnom | Manuellt blad |
| Goliath | Goliat | Manuellt blad |
| Halfling | Halvling | Manuellt blad |
| Human | Människa | Manuellt blad |
| Orc | Orch | Manuellt blad |
| Tiefling | Tiefling | Manuellt blad |

Täckning: **9/9 SRD-arter som namnval och manuellt ifyllbara blad**. Egen text och
äldre artnamn bevaras. Vapen väljs som separata attackposter ur den versionsmärkta
SRD 5.2.1-katalogen (`weapon-catalog.js`). Skada, typ, räckvidd, egenskaper och
mastery fylls i; träffbonus och skadetärning använder rollpersonens valda
egenskap, träningsbonus och eventuella justeringar. Tärningarna kan slås direkt
från attackkortet. Egen attack finns som reserv och använder samma postformat.
Gamla attacker i fritext bevaras som äldre anteckningar. Övriga egenskaper,
färdigheter, klass, magi och utrustning anges fortsatt manuellt. Ingen fullständig
klass-/regelvalidering eller regelgiltig slumpning ingår.

### Delningskontrakt och versionsskydd

`character-transfer.js` exporterar en uttrycklig lista av karaktärsfält.
Kampanjer, NPC:er, spelledarhemligheter och okända extrafält följer inte med.
Formatet heter `aventyrsbordet-character`, formatversion 2, regelbas
`srd-5.2.1`; v1-filer läses och omvandlas med bevarade äldre attackanteckningar.
En SHA-256 över de delade fälten identifierar innehållsversionen;
`baseRevision` anger den version spelarkopian utgick från. Datum avgör aldrig
vilken kopia som ska ersättas. Hashen är en innehållskontroll, inte en signatur
eller autentisering av avsändaren.

Länken använder gzip och base64url i `#character=…`. Fragmentet skickas inte
till webbservern och tas bort ur adressfältet när portalen läst länken.
Import kräver alltid granskning. Vid skilda versioner krävs ett extra uttryckligt
ersättningsval; alternativet är en separat karaktär med ny identitet. Den som
redigerat sedan granskningen öppnades får inte tyst överskrivas. Gamla portalflikar
blockeras vid lagringskonflikt. JSON- och uppackad länkinmatning begränsas till
300 kB; okänd formatversion/regelbas, skadade länkar och ofullständiga data avvisas.
Portalen använder `aventyrsbordet-player-portal-v1`, separat från spelledarens
`aventyrsklubben-v1`. Ingen delad lagring eller samtidig redigeringsrätt utlovas.

### Körning och verifiering

- Kör granskningsgrenen statiskt: `python -m http.server 8765 --directory dist`.
  Öppna `http://localhost:8765/` för spelledaren och `/portal.html` för spelaren.
- `npm test` kör motor-, formulär-, codec-, lagrings- och konfliktregressioner.
- För verkligt webbläsartest: `npm ci`, `npx playwright install chromium`,
  `npm run test:portal`. Testet startar en tillfällig statisk server och använder
  separata webbläsarkontexter för spelledare och spelare. Vid installerad Chromium
  kan `BROWSER_EXECUTABLE=/sökväg/till/chromium npm run test:portal` användas.
- Webbläsartestet täcker länk/JSON, omladdning, mobilbredd, konfliktbekräftelse,
  separat kopia, ändringar i annan flik, trasig länk och JSON-räddning vid sparfel.
  Det är ingen verifiering på en fysisk iPad/Safari eller genom en faktisk SMS-app.
