# Projektstatus · Äventyrsklubben, webbversionen

Aktuell router 13: `bf358a491c97285ea9a7f9b5ed0a66661716780a`.

## Källa och avgränsning

Entré: `dist/index.html` / `dist/app.js`; aktuell router `adventure-edition13.js`.
Router 13 ger aktuell spridning katalogutgåva 9 med lokala spår per förbindelse.
Spridningens kompilator 8 och äldre katalogögonblicksbilder bevaras. Router 12
fortsätter ge återhämtning och försvar versionsmärkt katalogtext. Webbversionen
hålls separat från Vilda äventyr.

## Senast verifierat · 1 december 2026

- 248/248 tester passerade.
- Router 13-baslinje: 99 genereringar, 90 konfigurationer och nio
  reproducerbarhetskontroller.
- Alla åtta aktuella familjer samt äldre spridning, fyra miljöer, tre speltoner,
  tre farligheter och två längder ingår. Ingen fullständig korsprodukt.
- Inga automatiska fynd. NPC-namn varierade i nio jämförbara grupper.
- 90 struktursignaturer är proxyer, inte bevis på semantiskt unika äventyr.
- Nio faktiska fall granskades fokuserat. Ingen manuell browser-QA denna omgång.

Verifiering och underlag: `docs/baseline/2026-12-01-edition13/`. Router 12-
och router 11-baslinjerna är bevarade i sina tidigare kataloger.

## Återanvändning

Läs denna fil först. Se `ARCHITECTURE.md` och `DESIGN_RULES.md` för relevant del.
Adapter: `scripts/engine-adapter.mjs`; körning: `scripts/baseline.mjs`.
Resultat och berättelsegranskning: `docs/baseline/2026-12-01-edition13/`.

## Nästa steg

1. Riktad uppföljning av expedition 11: 36 genereringar bekräftar fyra olika
   uppgiftsförlopp och tre valbara rumsformer. Kartans kanter ändrar inte i sig
   spelvärlden och har oftast generiska beskrivningar. Prototypa ett
   versionsmärkt kantkontrakt med spelbara val och faktiska följder; bevara
   fri rumsordning där gruppens vägval motiverar det. Kriterier och urval:
   `docs/baseline/2026-12-01-edition13/expedition-room-followup.md`.
2. Kvarstående lågprioriterad språkfråga: räddningsstartens syftning i
   `web-baseline-rescue-1`; hantera separat i ny utgåva.
3. Ingen kodöverföring till Vilda äventyr utan uttryckligt godkännande.
