# Fortsätt från Git-grenen

Källa: `Kasslerpuppen/aventyrsbordet` på GitHub, gren
`experiment/miljo-motstand`. Kontrollera aktuell commit och läs
`PROJECT_STATE.md` först. Om lokal checkout saknas, läs grenen via
GitHub-kopplingen medan du kontrollerar om koden kan hämtas för körning.

`HANDOFF_PACKAGE.json` och `scripts/verify-handoff.py` hör till den frysta,
ursprungliga Kontrollversion 3-överlämningen och avvisar avsiktliga senare
ändringar. För aktuell kod körs:

```bash
npm test
node scripts/build-axis-lab.mjs /tmp/vilda-candidate.html wild-lab
node scripts/test-adapter.mjs --html /tmp/vilda-candidate.html --out /tmp/vilda-candidate-results --seeds 20 --manual all
```

Testresultat och textgranskning för den dokumenterade versionen finns i
`checkpoints/compare-random-2026-12-01/`. Om uppgiften kräver UI-prov,
kontrollera att `chromium --version` fungerar före start. Om webbläsaren
saknas kan källtest, bygge och adapterprov fortfarande köras. Bevara den frysta HTML-baslinjen och håll
webbversionens `main` separat. Publicering ingår inte. Lokal Vilda-vy:
`/wild-lab.html`.
