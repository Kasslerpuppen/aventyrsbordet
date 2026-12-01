# Kort arbetsflöde – Vilda äventyr

Kräver Node.js 24+ och Python 3, inga extra paket eller nätanslutningar.

## Börja här

Vid ny konversation: packa först upp källpaketet, läs START_HERE.md och
HANDOFF.md och kör `python3 scripts/verify-handoff.py`. Versionsgräns och
aktuellt testkvitto finns i PROJECT_STATE.md. Git behövs inte för paketet.

Läs PROJECT_STATE.md först. Läs endast berörd del av ARCHITECTURE.md,
DESIGN_RULES.md och senast relevanta CHANGELOG-post. Använd installerade
`aventyrsklubben-utveckling`, `aventyrsklubben-test` och
`aventyrsklubben-sanitycheck` efter uppgift. Sök symboler och korta radintervall;
dumpa inte HTML, loggar eller alla äventyr till chatten.

## Återanvändbara kommandon

```bash
# Baslinjens fulla urval, i en NY katalog:
node scripts/test-adapter.mjs --seeds 20 --manual all --out baseline/next

# Snabbare utvecklingsprov: samma frömatris, utan manuell delmatris:
node scripts/test-adapter.mjs --seeds 20 --manual none --out baseline/smoke-next

# Annan uttryckligen vald HTML med samma paketering/API:
node scripts/test-adapter.mjs --html /absolut/sokvag/ny.html --out baseline/candidate

# Befintliga Vilda-regressioner + adaptertester (i projektets källgren):
node --test tests/axis-lab.test.js tests/wild-lab.test.js tests/lab-npcs.test.js tests/test-adapter.test.js
```

Adaptern avslutar med felkod 1 vid automatisk avvikelse. Fröantalet avser
basmatrisen; `manual-01` och regressionsfröet `skugga-1` tillkommer. Läs
`summary.json` först, högst tre exempel per feltyp i `audit.json` därefter.
Förväntade avvisningar ligger separat i `rejections.jsonl`.

`results.jsonl.xz` innehåller fulla normaliserade resultat, en rad per generering.
Objektnycklar och strukturella mängder normaliseras; dokumenterade tidsstämplar
tas bort, medan NPC-identiteter och mekanisk tid bevaras. För omgranskning:

```bash
python3 -c 'import lzma,shutil; shutil.copyfileobj(lzma.open("baseline/control-3/results.jsonl.xz","rb"),open("/tmp/vilda-results.jsonl","wb"))'
python3 scripts/audit.py /tmp/vilda-results.jsonl
```

För berättelsegranskning används `sanity-samples.json` (åtta fall). Läs endast
ytterligare representanter om ett återkommande fel kräver det. Berättelsefynd
är inte automatiskt godkända kodändringar.

## Kontrakt och gränser

- Kör faktisk HTML-motor; okänt format ska ge fel, aldrig en annan reservmotor.
- Jämför samma seed/val före och efter en ändring. Lägg till oberoende regression
  för ett bekräftat fel, även när motorns egna kontroller redan passerar.
- Signaturen använder grundhistoria, mål, orsak, motstånd, tillstånd, insatser och
  följder. Namn och etiketter ingår inte. Tidsåtgång ingår när klockan gör den
  mekaniskt relevant. Måttet är en proxy, inte en semantisk kvalitetsgaranti.
- Denna adapter kör inte UI-händelser. Vid UI-ändring krävs även ett verkligt
  webbläsarprov, inklusive begränsad förhandsvisning när det är relevant.
- Om `dist/` finns kontrolleras även dess JS/HTML-checksummor. Det portabla
  flödespaketet behöver bara HTML-filen; där kontrolleras HTML-checksumman.
- Bevara äldre motorutgåvor, spelhistorik och baslinjer. Leverera nya HTML-filer
  med tydlig version och filnamn när motorn faktiskt ändras.
- Uppdatera status och ändringslogg efter verifiering. Ingen automatisk överföring
  till webbversionen eller publicering ingår.

`scripts/audit.py` är hämtat oförändrat från den installerade testskillen.
SHA-256: `60dfd0e3999edd82fe0941b46f38ae07a6ba6fb8880ff566e75cb9d3beb6598f`.
