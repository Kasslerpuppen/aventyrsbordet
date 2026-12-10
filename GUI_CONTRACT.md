# Gemensamt GUI · 1.0.0

`dist/index.html` är den enda produktentrén. Alla nya vyer och förhandsversioner
ska utgå från denna kod, aldrig från en äldre app.js eller separat skiss.

## Ansvar

- `gui.js`: originalets GUI, kort, arbetsyta, tärningsbricka och kampanjredigering.
- `campaign-bridge.js` 1.4.0: generatorresultat till GUI:ts kampanjposter.
- `generator-ui.js` 1.0.0: generatorpanel och händelser.
- `generator-engine.js` 1.0.0: adapter till befintliga generatorer.
- `app.js`: liten modulentré; ingen alternativ renderare.
- `style.css`: originalets stilar, gemensamma för framtida vyer.
- `character-workspace.js`: rollpersoner och spelarportal i det kanoniska GUI:t.
- `character-model.js` v4, `character-rules.js` v2, `character-records.js` v4
  och `character-sheet.js`: separat modell, SRD-regler, strukturerade poster och formulär.
  `character-desk-model.js` v3 projicerar samlat inventarie, börs,
  besvärjelser, förmågor och resurser som kort.
  `portal-store.js` lokal lagring; `character-transfer.js` delning och
  importkonflikter; `character-ui.js` kopplar in dessa flöden.
- `adventure-public-text.js` 1.0.0: skiljer offentlig äventyrstext från äldre
  insats- och spelledarhemlighetsstycken som tidigare hamnat i bakgrundsfältet.

GUI-versionen är 1.7.0. Spelarportalen använder `?view=player` och samma
`#workspace`/canvas som kampanjspelet, med en standardkortstyp `Person` för
rollpersonen. Spelarläget visar bara den importerade rollpersonen och sparar i
`aventyrsbordet-player-portal-v2`; spelledarens rollpersonsbibliotek använder
`aventyrsbordet-character-desk-v2`. Träningsbonus räknas från rollpersonens
totala nivå enligt SRD 5.2.1 och används av attacker. Delningsformatet är
version 4. Första start skapar ingen provkampanj och öppnar kampanjskapandet
direkt när ingen kampanj finns. Ett sparat rollformulär eller SL-kort öppnar
spelarens skrivbord från en tydlig knapp. Den lokala spelarvyn har en isolerad
rollpersons-canvas; kampanjinnehåll förblir på kampanjens skrivbord. En tom
delad portal visar import-/skapaflödet i stället för en tom canvas.
Kortens sidopaneler har användning/förbrukning, inventariekvantiteter och direkt
tillägg av föremål. Besvärjelser kan kopplas till en spårad mana- eller
besvärjelseplatsresurs. Kort och lång vila ligger i sidopanelens avsnitt Vila.
Spelarens inventarie är ett kort med gruppväljare och justerbara mängder direkt
på kortet; minskning i matgruppen använder posten (t.ex. äter en ranson).
Redigeringsbladet visar inventarieposter i separata kategorilistor med flera
kolumner. Den gamla fria inventory-anteckningen bevaras i sparad data men visas
inte längre som ett förvirrande fält. Rollpersoner sparas tillbaka till listvyn.
Detaljpanelen visar fortfarande alla grupperade poster. En separat börs visar
mynt. Valörer väljs en i taget och visar då plus/minus-kontroller. Under Magi
kan Spell points spåras med kvar/max utan en manuell resursdefinition. Varje
besvärjelse kan också ha en valfri skada och kostnad. Attack-, resurs-, förmåge-,
besvärjelse- och börskort har sina vanligaste spelåtgärder direkt på kortet.
Spelarens egna anteckningskort kan redigeras med markör direkt på kortytan.
Kampanjväljaren öppnar kampanjens skrivbord. Tärningsbrickan nås från
skrivbordets verktygsrad och attacker kan öppna den direkt. Undangömda kort kan
läggas fram igen. Porträtt öppnas i stor vy från
personkortets sidopanel; klick på bilden öppnar bara sidopanelen.

Källan är aventyrsbordet-gui-arbetsyta-working-tree(1).html (6 december 2026),
med originalets GUI och inkopplad generatorpanel. Inbäddade generatormoduler
jämfördes med repot och var identiska. De återanvänds utan kopior eller importmap.
Ingen produktkod ska använda base64-inbäddade motorer.

NPC-generatorn är 0.11.0 enligt sitt package.json. Scenariots textmotor är
multiformat V19; `PlaceEngine` är 0.3. Namn- och platsgeneratorerna har ännu ingen egen fastställd releaseversion;
deras exakta innehåll låses med SHA-256 i `dist/gui-manifest.json`.
Gissa inte versionsnummer. Namn finns även internt i NPC-paketet enligt dess kontrakt.
GUI-kampanjernas befintliga sparnyckel är `avbord-ui-campaigns-v2`.

## Integrationskrav

Bevara det befintliga GUI:ts utseende och fungerande interaktioner. Koppla in
saknad funktionalitet genom avgränsade moduler. Karaktärsmodell, SRD-regler,
formulär, lagring, delning och importkonflikter ska vara separata.
Karaktärsbladet ersätter portalprototypens gamla formulär. Rollpersonskort,
spelarportal och kampanjmaterial behåller sina separata modeller och lagring,
men använder det gemensamma skrivbordets canvas och sidopaneler.

`npm test` kontrollerar motorer och GUI-kontrakt. `npm run test:gui` kör riktiga
Chromium-flöden: tre generatorer, spara/återöppna och originalets tärningsbricka.
Installera Playwright Chromium med `npx playwright install chromium` eller ange
BROWSER_EXECUTABLE. USE_SPARTICUZ=1 stöds för miljöer med det paketet installerat.

Detta är en gemensam GUI-bas, inte ett intyg att hela produkten är färdig.
Originalets skissinnehåll och ännu ofärdiga funktioner måste granskas separat.
De tre gamla tester som importerade den borttagna renderaren har ersatts av
GUI-kontrakt och webbläsarprov. Motorns tester är kvar.
