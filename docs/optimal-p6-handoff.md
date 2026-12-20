# Optimal P3–P6 · teknisk handoff

## Levererat

- P3: en strukturerad, variabel lista handlingar per scen, projicerad från den kompilerade action-/strategy-planen.
- P4: en strukturerad, variabel lista villkorade efterspel med inert spelledarstöd. Inget efterspel markeras automatiskt som inträffat.
- P5: utfällbara handlingskort och efterspelskort i generatorvy och sparad scenöversikt; svensk genitivbindning utan dubbel-s.
- P6: full regression, fristående preview och faktisk browserkontroll för de manus som finns i arbetskopian.

## Komplett ändringspaket

Motor/projektion:

- `dist/optimal04/realize.js`
- `dist/optimal04/catalog.js`
- `dist/optimal04/compile.js`
- `dist/optimal02/projection.js`

Presentation/sparning:

- `dist/scenario-view.js`
- `dist/scene-overview.js`
- `dist/campaign-bridge.js`
- `dist/style.css`
- `dist/gui-manifest.json`

Tester och dokumentation:

- `tests/optimal-action-projection.test.js`
- `tests/optimal-afterplay.test.js`
- `tests/optimal-presentation.test.js`
- `docs/optimal-p3-handoff.md`
- `docs/optimal-p4-handoff.md`
- `docs/optimal-p5-handoff.md`
- `docs/optimal-p6-testresultat.md`
- `PROJECT_STATUS.md`

Preview:

- `previews/optimal-p3-p6.html`

## Exakt revision

Den korrigerade lokala motorrevisionen är:

`1aa1819bad29dda04e1f7acbb8652eee6bcd54a9`

Den bygger på den frysta upstream-revisionen:

`6bb32e6bbcb3b0b2fe6d3249fe32c0defe928195`

Ingen push, merge eller publicering är gjord.

## Punkt 5 – godkännandeunderlag

Den generella motorkorrigeringen är testad och regressionen är grön. De
tillgängliga manusen visar nu separata handlingar med egna villkor,
framgångar, misslyckanden och konsekvensdata; sparade scenkort behåller samma
struktur; efterspel är deklarativa och icke-automatiska.

Punkt 5 kan ändå inte slutgodkännas ännu. `Under snön` saknar källkod i den
verifierade arbetskopian. Utan den kan inte dess 27 scenformer, 54 uppläsningar,
handlingar och fem efterspel verifieras mot samma motorrevision.

## Kvarstående begränsningar

- `Under snön` måste återföras som en verifierbar källimplementation innan full återbruksacceptans kan göras.
- Journey-felet är medvetet lämnat orört till projektets punkt 6.
- Browserkontrollen täcker faktisk generatorvisning samt sparning/omladdning för `När huvudstaden fick hjul` och `Ryttare i natten`; den saknade `Under snön`-implementationen kan inte köras.
- Ingen ny interaktiv tillstånds- eller kampanjmotor, manusmall, redaktionell skill eller geografi/rikesmodell har införts.
