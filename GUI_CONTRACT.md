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

Källan är aventyrsbordet-gui-arbetsyta-working-tree(1).html (6 december 2026),
med originalets GUI och inkopplad generatorpanel. Inbäddade generatormoduler
jämfördes med repot och var identiska. De återanvänds utan kopior eller importmap.
Ingen produktkod ska använda base64-inbäddade motorer.

NPC-generatorn är 0.11.0 enligt sitt package.json. Scenariots textmotor är v5.
Namn- och platsgeneratorerna har ännu ingen egen fastställd releaseversion;
deras exakta innehåll låses med SHA-256 i `dist/gui-manifest.json`.
Gissa inte versionsnummer. Namn finns även internt i NPC-paketet enligt dess kontrakt.
GUI-kampanjernas befintliga sparnyckel är `avbord-ui-campaigns-v2`.

## Integrationskrav

Bevara det befintliga GUI:ts utseende och fungerande interaktioner. Koppla in
saknad funktionalitet genom avgränsade moduler. Karaktärsmodell, SRD-regler,
formulär, lagring, delning och importkonflikter ska vara separata.
Portalgrenen måste uppdateras mot denna main och dess gamla formulär ersättas
med det nya karaktärsbladet före integration. Den är inte sammanfogad här.

`npm test` kontrollerar motorer och GUI-kontrakt. `npm run test:gui` kör riktiga
Chromium-flöden: tre generatorer, spara/återöppna och originalets tärningsbricka.
Installera Playwright Chromium med `npx playwright install chromium` eller ange
BROWSER_EXECUTABLE. USE_SPARTICUZ=1 stöds för miljöer med det paketet installerat.

Detta är en gemensam GUI-bas, inte ett intyg att hela produkten är färdig.
Originalets skissinnehåll och ännu ofärdiga funktioner måste granskas separat.
De tre gamla tester som importerade den borttagna renderaren har ersatts av
GUI-kontrakt och webbläsarprov. Motorns tester är kvar.
