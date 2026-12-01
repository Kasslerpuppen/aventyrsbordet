# Ny chatt: börja i den bifogade ZIP-filen

Paketet innehåller hela källträdet för Vilda äventyr: `dist/`, `tests/`,
`scripts/`, `package.json`, dokumentation och baslinje.

## Om du har kandidatpaketet från 2026-12-01

Detta paket innehåller en avsiktlig lokal kodändring efter den orörda
överlämningskontrollen. `HANDOFF_PACKAGE.json` och
`scripts/verify-handoff.py` beskriver den frysta originalleveransen och kommer
att avvisa de ändrade filerna. Ursprungskontrollen finns sparad i
`output/handoff-verification.json`. Fortsätt med den aktuella kandidaten så här:

```bash
npm test
node scripts/build-axis-lab.mjs output/vilda-candidate.html wild-lab
node scripts/test-adapter.mjs --html output/vilda-candidate.html --out output/candidate --seeds 20 --manual all
```

Kandidaten är inte Kontrollversion 4. Den finns på
`experiment/miljo-motstand`, men är inte publicerad.

## Orörd originalöverlämning

För den ursprungliga, oförändrade ZIP-filen:

1. Inventera bilagorna och packa upp ZIP-filen i den aktuella arbetsytan.
   Anta inte att tidigare chattars sökvägar finns kvar.
2. Läs HANDOFF.md och PROJECT_STATE.md. Alla bevarade beslut finns i DESIGN_RULES.md.
3. Kör från paketets rot:

```bash
python3 scripts/verify-handoff.py
```

Det verifierar alla källfiler, bygger HTML och kör 188 källtester. Resultat:
`output/handoff-verification.json`; loggar: `output/handoff-tests.log` och
`output/handoff-build.log`. Kräver Python 3.9+ samt Node.js 24+ med npm.
Inga extra paket, Git-inloggning eller nätanslutningar behövs.

Om Node/npm saknas kan källfilerna ändå verifieras:

```bash
python3 scripts/verify-handoff.py --check-only
```

Skilj mellan saknade källor, saknade körverktyg och testfel. Begär inte Git-åtkomst
innan den bifogade källan har kontrollerats. Om bilagan faktiskt är otillgänglig,
ange just det felet; påstå inte att den är läst eller att överlämningen fungerar.

## Versionsgräns och preview

Verifierad källa här är **Kontrollversion 3**. Kontrollversion 4 har visats i en
annan chatt, men dess källor är inte verifierade eller inkluderade här. Överskriv
inte en senare version och kalla inte denna kopia för Kontrollversion 4.

Vilda-vyn är `dist/wild-lab.html`; lokal serverväg är `/wild-lab.html`.
`dist/index.html` är en annan, äldre vy. Använd miljöns lokala förhandsvisning
när den finns. En privat publicerad Site med ny inloggning ersätter inte lokal
källåtkomst. Publicering eller ändrad delning ingår inte i överlämningen.

## Efter avsiktliga kodändringar

Verifiera först den orörda kopian. Därefter körs källtester och kandidatbygge:

```bash
npm test
node scripts/build-axis-lab.mjs output/vilda-candidate.html wild-lab
node scripts/test-adapter.mjs --html output/vilda-candidate.html --out baseline/candidate --seeds 20 --manual all
```

Manifestkontrollen gäller den oförändrade överlämningen. Adapterns standardfil
är fryst baslinje; ange alltid den nya HTML-filen med `--html` för kandidatprov.
Bevara historisk baslinje och håll webbversionen separat.
