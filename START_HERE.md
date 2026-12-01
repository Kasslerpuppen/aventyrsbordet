# Fortsätt från Git-grenen

Gemensam källa är Sites-projektet `appgprj_6b0c3a7e610081919b08c0f7b95af3bd`,
gren `experiment/miljo-motstand`. Läs `PROJECT_STATE.md` först. Aktuell branch
är projektets aktuella version. Användaren har meddelat att version 4 är
raderad; fortsätt utan att invänta en separat versionsbeteckning eller ZIP.

`HANDOFF_PACKAGE.json` och `scripts/verify-handoff.py` hör till den frysta,
ursprungliga Kontrollversion 3-överlämningen och avvisar avsiktliga senare
ändringar. För aktuell kod körs:

```bash
npm test
node scripts/build-axis-lab.mjs /tmp/vilda-candidate.html wild-lab
node scripts/test-adapter.mjs --html /tmp/vilda-candidate.html --out /tmp/vilda-candidate-results --seeds 20 --manual all
```

Testresultat och textgranskning för den senaste ändringen finns i
`checkpoints/candidate-2026-12-01/`. Bevara den frysta HTML-baslinjen och håll
webbversionens `main` separat. Publicering ingår inte. Lokal Vilda-vy:
`/wild-lab.html`.
