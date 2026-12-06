> GUI-basen ändrad 6 december 2026: se GUI_CONTRACT.md. UI-beskrivningen
> nedan är historisk; motorernas kontrakt gäller fortsatt. Ingen äldre app-renderare finns kvar.

# Arkitektur · webbversionen

Funktionsbas för aktuell router: `bf358a491c97285ea9a7f9b5ed0a66661716780a`.
Statisk ESM-app i `dist/`; `dist/index.html` laddar `dist/app.js`. Ingen build
eller paketinstallation krävs. Detta är inte HTML-grenen Vilda äventyr.

## Dataflöde och gränssnitt

| Steg | Faktisk modul och ansvar |
| --- | --- |
| UI | `app.js`: generatorformulär, editorer, kampanj och lokal lagring. |
| Generering | `model.js`: `generateSituationAdventure(options, history)` ger `{adventure,npcs,places}`. |
| Val | `causal-engine.js` / `modular-engine.js`: `chooseConfiguration`, utgåvedispatch och `compileSituation`. |
| Aktuell router | `adventure-edition13.js`: aktuell spridning får katalogutgåva 9; utgåva 8 fortsätter kompilera sparat innehåll. Återförande/försvar använder utgåva 12-text; expedition använder utgåva 12:s kantval med expedition 11:s spelregler; övriga går via router 12. Konflikt, hot och beroende 9; räddning 7; äldre spridning 6. |
| Innehåll och regler | Familjernas `*-content.js` och `*-rules.js`: oberoende delar, behov/förmågor, frön och kompatibilitet. |
| Kompilering | `review-engine.js` kompilerar katalogutgåvorna 9 och 12 utan att ändra äldre sparade kataloger; `rescue-engine.js`, `spread-engine.js`, `expedition11-engine.js` och `expedition12-engine.js`: fakta, funktionella roller, scener, handlingar, villkor, följder och versionsmärkta kartlänkar till spelbara handlingar. |
| Sen gestaltning | Familjernas `*-world.js`, gemensamma `blueprint-world.js` och befintlig NPC-generator i `model.js`: kompatibla identiteter och platskort efter handlingens krav. |
| Presentation | `resolveText` i `model.js` binder referenser; `causal-view.js`, familjevyer och `situation-view.js` visar förberedelser och spelstöd. |
| Kontroll | `checkSituation(adventure)` kontrollerar kompilatorns kontrakt; `validateState(state)` kontrollerar bland annat sparformat och bindningar. |
| Faktiskt spel | `beginScene`, `recordSceneOutcome`, `advanceSituationThreat`, `retractSceneOutcome` i `model.js`; senare registrerade förändringar skyddas vid återtagning. |

## Frö, identitet och lagring

`random.js` har `seededRandom`. Samma frö och samma val ger reproducerbart
innehåll i samma utgåva/katalog och med samma historik. Lagrings-UUID:n och
tidsstämplar skapas separat och är inte berättelsevariation. Utan uttryckligt
frö används ny slump och senaste historiken kan påverka urvalet.

Appen använder `aventyrsklubben-v1` i webbläsaren samt export/import. Den läser
eller migrerar inte automatiskt `aventyrsbordet-v1`. Ingen serverdatabas ingår.
Publicerade utgåvor behåller kompilatorer; katalogögonblicksbilder följer sparade
äventyr där formatet stöder detta. Se `DESIGN_RULES.md` före versionsändringar.

## Testlager

`npm test` kör Node-testfiler i `tests/`: äldre kontrakt, familjer, NPC/namn,
kompatibilitet, omgenerering, faktiskt spel, import/export och UI-händelser i en
simulerad DOM. `scripts/engine-adapter.mjs` återanvänder verklig generering och
kontroller; `scripts/baseline.mjs` skriver mätdata. `scripts/audit.py` är kopian
av Testa motorns analysverktyg. Det kör inte motorn och bedömer inte prosa.
