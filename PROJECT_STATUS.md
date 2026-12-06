# Projektstatus · Äventyrsbordet

Senast kontrollerad: 6 december 2026.

## Versionsbas och publicering

- Fjärr-main: `27b62ff1b6d989d97a78bcdda7c5d16bdb77f8d5` (PR #2 ingår).
- GUI: öppen PR #5, `gui-implementation`, head
  `29841bf44ddadf9e484a6c934b3c40532cb856d4`, fortfarande utanför main.
- Karaktärer/portal: PR #7, `feature/character-portal`, bygger på GUI-head ovan
  och riktas mot GUI-grenen. Bevara denna bas vid integration.
- GitHub Pages publicerar statiska `dist/` från main. PR-versionen är inte live;
  ingen separat PR-preview finns. Kör grenen med
  `python -m http.server 8765 --directory dist` för granskning.

## Bekräftade beslut

- Användaren har bekräftat D&D 5e (2024), SRD 5.2.1, samma regelbas som kodens
  befintliga hänvisningar i `bestiary.js` och mötesgeneratorn.
- Första portalen ska fungera helt statiskt, även på GitHub Pages. Ingen egen
  server, databas eller Supabase. Tidigare serverförslag är ersatt av detta beslut.
- Karaktärer delas via komprimerad data i URL-fragment eller JSON-fil. Spelaren
  redigerar en lokal kopia och skickar tillbaka den för granskad import.
- Livesynk, delade bilder och ”ta över kontroll” är uttryckligen uppskjutna.

## Implementerat i PR #7

Manuellt skapande, öppning, redigering och lokalt sparande i både spelarbibliotek
på spelledarsidan och den separata `portal.html`. Gemensamt formulär/stil med
grundegenskaper, klass/nivå, bakgrund, art/härkomst/storlek, färdigheter, förmågor,
språk, försvar, attacker, magi/slots, HP/max/tillfälliga HP, Hit Dice/Death Saves,
utrustning, inventory, fem valutor och spelaranteckningar. Gamla rollpersoner bevaras.

Artval: 9/9 i SRD 5.2.1 — dragonborn, dwarf, elf, gnome, goliath, halfling,
human, orc, tiefling — som översatta namnförslag. All mekanik, inklusive
artegenskaper och härkomstval, anges manuellt. Numeriska gränser och HP
kontrolleras; ingen automatisk regelvalidering eller regelgiltig slumpning ingår.
Full täckningsbeskrivning och källhänvisningar finns i README.

Delning: gzip/base64url i `#character=…`; över 6000 tecken erbjuds JSON i stället.
Endast uttryckligt tillåtna karaktärsfält exporteras. Kampanjer, NPC:er och okända
hemlighetsfält följer inte med. Fragmentet tas bort ur portalens adressfält.
Formatversion 1 / regelbas srd-5.2.1; okända versioner avvisas. Import visar fältvisa
skillnader. Innehållshash + ursprungsversion upptäcker skilda kopior utan datumjämförelse.
Konflikt kräver extra bekräftelse eller separat karaktär med ny identitet. Ändringar
under granskning och sparande från gamla flikar blockeras. Sparfel bevarar formuläret;
JSON-kopia kan hämtas utan fungerande lokal lagring. Trasig portallagring bevaras.

Portalen använder `aventyrsbordet-player-portal-v1`, separat från spelledarens
`aventyrsklubben-v1`. Ingen livekoppling eller behörighetsidentitet utlovas.

## Verifiering

- Syntax och `git diff --check` passerar.
- `npm test`: 274/274 passerar, inklusive befintliga motor-/GUI-regressioner.
- `npm run test:portal`: passerar i verklig Chromium med separata kontexter för
  spelledare och spelare: komprimerad länk, redigering, omladdning, återimport,
  JSON i tredje session, långlänksreserv, bekräftad/avvisad konflikt, separat kopia,
  ändrad arbetsyta under import, gammal portalflik, trasigt fragment och kvotfel.
  Mobilbredd 390 px kontrollerad och skärmbild visuellt granskad.
- Chromium kom från npm-paketet @sparticuz/chromium för testmiljön eftersom dess
  vanliga wrapper saknade binär och Playwrights CDN inte gick att nå. Binären är
  inte ett produktberoende. Reproducerbara webbläsartester och instruktioner finns
  i `tests/browser/character-portal.mjs` och README; Playwright är endast devDependency.
- Fysisk iPad/Safari, verklig SMS-app och publicerad Pages-version av portalen
  har inte testats. Kopieringsknappen har manuell markeringsreserv vid nekad clipboard.

## Nästa steg

Granska PR #7 tillsammans med beroendet PR #5 och integrera i rätt ordning.
Publicering sker genom befintlig Pages-workflow efter integration i main.
Regelautomation/slumpning och de uppskjutna livefunktionerna är separata framtida arbeten.
