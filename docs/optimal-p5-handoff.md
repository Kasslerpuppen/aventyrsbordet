# Optimal P5 – handoff

## Kontrollpunkt

P5 är genomförd lokalt. Optimal-scener med strukturerade handlingar visar varje handling som ett sammanhållet utfällbart kort med villkor, alternativa vägar, framgång och misslyckande. Den befintliga scenöversikten och sparade scenkort använder samma struktur; gamla scenkort utan strukturerade handlingar behåller sitt tidigare utseende.

Villkorade efterspel visas som separata utfällbara spelledarstöd med villkor, vägledning och konsekvenser. De märks uttryckligen som icke-automatiska och påstås inte ha inträffat.

Bindningen av `{{slot}}s` använder den gemensamma svenska genitivregeln: namn som slutar på s, x eller z får ingen extra s, medan övriga namn får s. Person- och platsbindningar går fortsatt genom samma genererade world-objekt.

## Verifiering

- 7/7 riktade P3–P5-tester godkända.
- 28/28 berörda befintliga Optimal-, scenöversikts- och V20-tester godkända.
- Strukturerade kort och efterspel överlever produktprojektion, sparning och återöppningsbar JSON-struktur.
- Ingen manusmall, redaktionell skill, parallell generator eller geografisk modell ändrad.

Riktade testfiler:

- `tests/optimal-action-projection.test.js`
- `tests/optimal-afterplay.test.js`
- `tests/optimal-presentation.test.js`

## Ändrade filer

- `dist/optimal04/compile.js`
- `dist/scenario-view.js`
- `dist/scene-overview.js`
- `dist/campaign-bridge.js`
- `dist/style.css`
- `tests/optimal-presentation.test.js`

## Begränsning

Den faktiska återbruksimplementationen för `Under snön` saknas fortfarande i arbetskopian. P5 är därför verifierad mot den befintliga ordinarie Optimal-vägen och sparade scenkort, inte mot det saknade manusets browserflöde.

Nästa etapp är P6: fristående preview, faktisk webbläsarvisning, sparning/omladdning och regression för `När huvudstaden fick hjul` och `Ryttare i natten`, samt blockerad men explicit redovisad `Under snön`-verifiering.
