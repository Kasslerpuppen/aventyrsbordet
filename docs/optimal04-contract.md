# Optimal 0.4 – innehålls- och familjekontrakt

Bas: `bdc3fa087a88f681033956dbc02da93d946052d0` (0.3.3). Den här utbyggnaden bevarar de frysta O01/O02/O03-vägarna och introducerar ett katalogkontrakt med kodprefix `O04~library1~`. Den äldre kompositören är kvar; den nya deklarativa utökningspunkten har en gemensam realisering, inte en motor per berättelse. Det är en arkitekturändring, inte bara nytt innehåll på oförändrad 0.3.3. Ingen ändring i användarens ursprungliga ZIP.

## Familjer

| ID | Mål och konflikt | Relationer | Avgörande |
|---|---|---|---|
| departure | nytt hem, fördelning, anspråk | leaves, allocates, host-claims, settles | settle / disperse |
| protector | beskydd kontra dess pris | protects, binds, costs, restores | release / restore |
| transmission | hejda utbredning, inte likställa med bot | triggers, transmits, suffers, interrupts | interrupt-trigger och interrupt-transmission, oberoende |
| order | ändra regel eller minska beroende | enforces, benefits, excludes, changes | reform och withdraw, oberoende |
| past | finna belägg, avgöra sanningsbruk | conceals, remembers, substantiates, interprets | publish och reconcile, oberoende |
| journey | föra verklig last till ett mål | seeks, obstructs, costs, arrives | deliver / turn-back |
| alliance | ömsesidiga men skilda åtaganden | pledges, depends, disputes, renews | renew / separate |
| discovery | kontakt med okänd verklighet | discovers, encounters, claims, responds | open-contact / protect-boundary |

Exakta ändpunkter och funktionsmappningar: `dist/optimal04/contracts.js`. De tre V20-scenerna är fria spelbara förslag, inte en tvingande sekvens. Förberedelser kan ge bättre villkor men inget lyckat utfall antas i nästa scen. Slutalternativ är exklusiva bara där de faktiskt motsäger varandra. Världens status är ett förslag och kontrollerna kräver SL-observationer; inte en autonom simulering. T.ex. löfte är inte utförd leverans, och ett stängt spridningssätt är inte ett botemedel.

## Lager

1. `content/*.js`: lokalt författat innehåll och deklarativa samband. `content/index.js` registrerar paketen. `catalog.js` validerar och fryser dem; ID får aldrig återanvändas med annan betydelse.
2. `world.js`: bind plats från PlaceEngine med verklig verksamhet, geografi och alternativa tillträden; NPC från befintlig generator med regelkort och lokalt mandat; föremål från befintlig föremålsgenerator. Lägg till berättelsens resurser, last, belägg och relationer före prosa. En del kollektiva aktörer och mytiska individer finns som lokalt författade berättelseaktörer, inte separata NPC-kort.
3. `compile.js`: lokala handlingar binds till gemensamma funktioner och referenser. `optimal02/actions.js` evaluerar observationer, åtkomst, lager, kunskap, färdkrav, exklusivitet och åtaganden. `api.js` använder den äldre kunskapsresolvern. Belägg kan tas om på en egen åtkomstväg; osäkra eller motstridiga fynd låser inte upp säkert faktapåstående. Misslyckande är inte en utförd handling.
4. `realize.js`: realisera lokala uppläsningar, repliker, spelledarstöd och villkor. `optimal02/projection.js` projicerar i produktens befintliga V20-format. `product-entry.js` väljer kompatibel historia på rike och upplevelse, validerar via produktens `validScenario` och dirigerar äldre koder tillbaka till sin version. GUI återanvänder produktens generatorpanel och sparmodell.

## Lägg till en historia i en etablerad O04-familj

Kopiera ett av familjens paket, inte en kompileringsfunktion. Ändra unikt `id`, `title`, `family`, `realm`, `premise`, `secret`, `goal`, `stakes`, `reward`, `continuation`, fyra lokala `relations`. Skriv tre personer (`contact`, `expert`, `authority`) med `role`, `goal`, `line`, `loyalty`, `limits`. Skriv tre scener, var och en med `title`, `place`, faktisk `domain`, tre självständiga `reads`, `situation`, `clues`, `waiting`, `atmosphere`, minst två lokala `actions`. Använd `action(operation,way,check,success,failure,extra)` för avgränsade utfall. Avgörandet måste täcka familjens båda slutoperationer och inga andra. Välj två lokalt olika `implements` med två verkligt olika möjliga åtgärder och två `itemReveals`. Skriv tre `tones` och tre `motifs`. `stock` vid behov: ägare, enhet, tillgänglig mängd, reserv, maximal mängd. `knowledge` vid behov: faktum, stöd, motfynd, alternativ källa, två kriterier och förslag. Färd kräver faktisk `travel.cargo` och två rutter med skilda tillstånd, restid och kontrollkrav; förbund kräver separata `commitments` med mandat, kapacitet, skyddad reserv och begärt åtagande. Se faktiska datan i `content/journey.js` och `content/alliance.js`. Tillåtna textbindningar: `{{contact}}`, `{{expert}}`, `{{authority}}`, `{{implement}}`, `{{record}}`, `{{reserve}}`, `{{cargo}}`, `{{opening}}`, `{{middle}}`, `{{finale}}`. Inga okända platshållare.

Registrera paketet i `content/index.js` (eller i redan registrerad familjearray). Ingen ändring i kompilerare, realiserare, API, GUI eller produktentré behövs. Bevara frysta kodkataloger. Uppdatera manifestets kontrollsummor för ändrade källfiler. Om befintlig publicerad katalog ska ändra en existerande historias betydelse, inför en ny katalogrevision och behåll det tidigare uppslaget; library1 är den levererade lokala ögonblicksbilden, inte en generell migrationsfunktion för framtida O04-revisioner.

Säkerställ att den nya historien inte bara byter namn på en gammal. Vilket förstadrag, vilken mekanism och vilket slutligt problem är eget? Läs alla nio lokala uppläsningar. Läs minst tre faktiska genererade fall, testa båda redskapen och alla dramaturgiformer. Kontrollera bakslag, uteblivet fynd, ordning, resurs och alternativa vägar. `node scripts/optimal04-audit.mjs <qa-dir>` kör nuvarande bibliotek (utöka förväntat antal vid expansion); `node --test tests/*.test.js` kör regressionssviten. `node scripts/build-standalone-preview.mjs --dist dist --out <html> --ref <sha>` bygger förhandsvisning. `python tests/browser/optimal04-preview.py <html> --direct` testar verklig filorigin om tillgänglig; utan `--direct` testar verklig Chromium-DOM med testlagring, inte verklig persistens.

## Bevis för innehållstillägg

`f6592707fdc940850a44a053bdf52118be929886` etablerar gemensamt kontrakt och de tre nya historierna inom etablerade familjer. `87be71dbb52cf0c6e1f28ab24682434242dfca90` registrerar en historia i varje ny familj. `99dd6c5544ac1d8149bfaa6f7edfafd1e3cc04ea` tillför de fem andra historierna, endast fem innehållsfiler och manifestets kontrollsummor. Det är rekonstruerade, testade delsteg av den lokalt genomförda utvecklingen, inte en påstådd ordagrann kronologi för varje arbetsändring. Se diffar och smoke-loggar i leveransen. Åtta ytterligare tillfälliga kopior med nya ID:n har testat registrering i var och en av de åtta familjerna; de är valideringsfixturer, inte nya grundhistorier.
