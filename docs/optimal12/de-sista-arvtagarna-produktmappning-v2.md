# Produktmappning · DA-FK@2.0.0-v2

Checkout före leveranscommit: `3edf4e821319b79592ab9daca8ece61eed980fe3`
Produktväg: `dist/index.html` → `dist/generator-engine.js` → `dist/optimal12/product-entry.js` → registrerad `de-sista-arvtagarna-v2`-modul. Adapter: Optimal 1.2.0, scenarioformat `aventyrsbordet.adventure 2.0.0`, generator 20.0.0.

| Underlag | Produktbindning | Status och verifiering |
|---|---|---|
| Titel/historia/rike | `scenario.grundhistoria`, `scenario.rike`, `background` | Befintlig adapter; 18 rikes- och orsaksceller körda. |
| A/B/C-orsak, hot, mål | `scenario.bakgrund.fakta.{kris,orsak,bevis}`, `scenario.slutmal.mal`, äventyr `secret/stakes` | Befintliga V20-ytor; separat från trådvalen i generatorsträngen. |
| Två trådar och val-ID | `generatedScenario.optimal.selection`, `code`; metadata `functionAxes/functionLabels/source.funktioner` | Innehållsversion `3`; `arvmarke|uppbord` och `fortrupp|mottagning` återbildas från generatorsträng. |
| Bakgrundsdelar | `scenario.bakgrund.delar[]`, rubriker från funktionerna samt mål | Ny modulkomposition via `compileFunctionStory`; innehåll varierar vid trådomval och rike. |
| Öppning | V20 opening-scene + `scenario.öppning` | Sändebud, armé, lokalt `styre`; etablerar eskortuppdraget. |
| Platser, scenkort och uppläsning | `scenario.scener[]` IDs/roles/places/read-aloud/situation/fields | Alla scener får generatornamn från rike + frö. Test kontrollerar platslänk, uppläsning och roll. |
| Handlingskort | `actions[]` och `routes[]` i scenkort | Kompilatorn binder en eller flera handlingar per scen; förprovets två varianter har separata villkor, bakslag och följder. |
| Slutscen | sista skyddsscen `kind: 'ending'` → `scene.endingScene: true` i campaign-bridge | Sparningstest hittar särskilt slutscenskort efter bridge-save. |
| Sparning/omladdning | kampanjbryggan; `generatedScenario.optimal.code` | 72 realiseringar sparas. Samma generatorsträng bygger om samma hook och namn. |
| Export | `serializeAdventure()` | 72 realiseringar serialiseras; obundna `[[...]]`-token kontrolleras. |
| Namntradition | `scenarioRealms` → plats/NPC generator, fröbaserade slots | NPC- och platsnamn genereras i befintlig produktväg, inte hårdkodade berättelsenamn. |
| Preview-filter | `?previewStory=optimal-de-sista-arvtagarna-v2` → `filterPreviewStories` | Previewns storyväljare visar bara v2; gamla berättelse-ID:n finns kvar i ordinarie katalog för sparade koder. |

### Saknade ytor och gränser

Inga nödvändiga tekniska bindningar blockerade de valda 18 cellerna. Browserklickkontroll i synlig UI kördes inte; produktverifieringen är Node via ordinarie generator, serialisering och kampanjbrygga. Tredjevärdena är inte tillgängliga som val i modulen eftersom deras jämförelse föll redaktionellt.
