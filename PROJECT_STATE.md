# Projektstatus · Äventyrsklubben, webbversionen

Överlämning: `HANDOFF.md`. Dokumentations-/testbas: `b9d448310023cf9bd20838f84c45aa16c229c84e`.

## Källa och avgränsning

Funktionell källbas: `32ff446b27bb5a6e9dcf1a32b87590d5c21e0113`.
Entré: `dist/index.html` / `dist/app.js`; aktuell router `adventure-edition11.js`.
Denna baslinje ändrar ingen fil i `dist/`. Webbversionen hålls separat från
Vilda äventyr. Ingen källkod eller testdata har hämtats därifrån.

## Senast verifierat · 1 december 2026

- Befintlig testsvit: 237/237 passerade före tillägg.
- Med tre tester av den nya adaptern: 240/240 passerade.
- Baslinje: 90 skilda frö/val-kombinationer och nio omkörningar, totalt 99.
- Alla åtta aktuella familjer samt äldre spridning, fyra miljöer, tre speltoner,
  tre farligheter och två längder ingår. Ingen fullständig korsprodukt.
- Inga upptäckta runtime-, kontrakts-, referens-, renderings- eller backupfel i
  urvalet. Nio reproducerbarhetskontroller passerade. NPC-namn varierade i nio
  jämförbara grupper med olika frön.
- 90 observerade struktursignaturer är en proxy, inte 90 bevisat unika äventyr.
- Berättelseurval: ett fall per val, nio totalt; fokuserad granskning av prosa
  och samband, ingen uttömmande bedömning av alla körningar.
- Ingen ny manuell webbläsar- eller inloggad produktionskontroll denna omgång.

Sparade resultat och oförändrad motorhash verifierade vid överlämningen; ingen
ny testkörning behövdes. Se `docs/baseline/2026-12-01/verification.json`.

## Återanvändning

Läs denna fil först. Se `ARCHITECTURE.md` och `DESIGN_RULES.md` för relevant del.
Adapter: `scripts/engine-adapter.mjs`. Körning och mått:
`docs/baseline/README.md`. Resultat: `docs/baseline/2026-12-01/metrics.json`.
Berättelsefynd och prioritering: `docs/baseline/REVIEW.md`.

## Nästa steg

1. Välj ett dokumenterat felkluster; återskapa dess frö före ändring.
2. Prioritera återkommande svaga handlingar och upprepning mellan rum före fler
   dekorativa varianter. Utvärdera om familjernas separata kompilatorer driver
   gemensamma problem; ändra inte äldre kontrakt för att städa arkitekturen.
3. Gör ett avgränsat förslag med acceptanskriterium, kör berörda regressioner
   och samma baslinje. Överför ingen lösning till Vilda äventyr utan godkännande.
