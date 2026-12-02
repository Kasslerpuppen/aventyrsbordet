# Fristående NPC-generator

Ett självständigt delprojekt på grenen `experiment/npc-generator`. Modulen
utgår från den verifierade `dist/npc-generator.js` på
`experiment/platsgenerator` (`d855e56a9bd7a613b00453812bc3e170c20717d8`). Den
fristående appen byggs till en enda offlinefil.

## Kör

```sh
npm test
npm run build
```

Öppna `dist/npc-generator.html` direkt i en webbläsare. Den behöver ingen
nätanslutning. Yrkeskatalogen kan utökas i appens JSON-panel; befintliga
yrken och standardgenerering bevaras.

Se `PROJECT_STATE.md`, `ARCHITECTURE.md` och `DESIGN_RULES.md` för kontrakt,
beslut och nuläge.
