# Överlämning · De sista arvtagarna v2

Repo: `Kasslerpuppen/aventyrsbordet`
Branch vid arbete: `main`
Produktentré: `dist/index.html`
Funktionskontrakt: `DA-FK@2.0.0-v2`
Leveranscommit: fylls i efter lokal commit.

## Ändringar för leveransen

- Källhärledning, separat fryst kontrakt, skrivversioner, värdepoolsstatus, cellmanifest, förprov/slutprov, återbrukskalkyl och produktmappning under `docs/optimal12/`.
- `dist/optimal12/content/de-sista-arvtagarna-v2.js` registrerar A/B/C × sex riken och två trådaxlar.
- `dist/optimal12/function-story.js` mappar flera handlingar per scen och markerad slutscen.
- `dist/optimal12/product-entry.js` registrerar innehållsversion 3.
- `tests/optimal12-product.test.js` täcker 72 cell-/värdekombinationer och en isolerad räckviddsjämförelse.

## Kontroller

Körda: riktad Optimal 1.2-produktregression 12/12, full Node-regression 450/450, syntaxkontroller och `git diff --check`; serialisering/export, save/reload via kampanjbrygga, generatorsträngsrekonstruktion, låst enaxelomval och slutscensmarkering ingår. Previewlänken använder `?previewStory=optimal-de-sista-arvtagarna-v2`; testet verifierar att bara v2 visas i väljaren. Preview från leveranscommit byggs efter commit.

## Avvikelser och kvarstående status

- Inga pushar, merge eller publicering.
- Översvämningsvärdena sparades men underkändes eftersom de lade till en ny kris som inte finns i synopsiset. Produktmodulen använder arméns uttryckliga framryckning.
- Två innehållsvärden (`fortrupp`, `mottagning`) skrevs i gemensam kontext och är så märkta. Separata blinda agenter producerade övriga värden.
- Tredjevärdena prövades men klarar inte samma räckvidd/kompatibilitet; de är inte produktalternativ.
- Arbetsgrenen är 6 commits efter `origin/main` och har många redan befintliga lokala commits/filer. De bevarades; ingen merge av fjärrändringar gjordes.
