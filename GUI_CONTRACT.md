# Gemensamt GUI · 1.0.0

`dist/index.html` är den enda produktentrén. Alla nya vyer och förhandsversioner
ska utgå från denna kod, aldrig från en äldre app.js eller separat skiss.

## Ansvar

- `gui.js`: originalets GUI, kort, arbetsyta, tärningsbricka och kampanjredigering.
- `campaign-bridge.js` 1.0.0: generatorresultat till GUI:ts kampanjposter.
- `generator-ui.js` 1.0.0: generatorpanel och händelser.
- `generator-engine.js` 1.0.0: adapter till befintliga generatorer.
- `app.js`: liten modulentré; ingen alternativ renderare.
- `style.css`: originalets stilar, gemensamma för framtida vyer.
- `character-workspace.js`: rollpersoner och spelarportal i det kanoniska GUI:t.
- `character-model.js`, `character-rules.js` och `character-sheet.js`: separat
  modell, SRD-regler och formulär. `character-records.js` hanterar strukturerade
  poster; `portal-store.js` lokal lagring; `character-transfer.js` delning och
  importkonflikter; `character-ui.js` kopplar in dessa flöden.
- `adventure-public-text.js` 1.0.0: skiljer offentlig äventyrstext från äldre
  insats- och spelledarhemlighetsstycken som tidigare hamnat i bakgrundsfältet.

GUI-versionen är 1.6.4. Spelarportalen använder `?view=player` och samma
`#workspace`/canvas som kampanjspelet, med en standardkortstyp `Person` för
rollpersonen. Spelarläget visar bara den importerade rollpersonen och sparar i
`aventyrsbordet-player-portal-v2`; spelledarens rollpersonsbibliotek använder
`aventyrsbordet-character-desk-v2`. Delningsformatet är version 4. Första start
skapar ingen provkampanj.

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
