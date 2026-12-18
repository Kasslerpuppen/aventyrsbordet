# Handoff · fortsättning till punkt 5

## Fryst referens

- Motorrevision på `main`: `6bb32e6bbcb3b0b2fe6d3249fe32c0defe928195`.
- PR: https://github.com/Kasslerpuppen/aventyrsbordet/pull/45
- Publicerad app: https://kasslerpuppen.github.io/aventyrsbordet/
- Pages körning #35: godkänd.

GitHub-trädet är identiskt med den lokalt verifierade källrevisionen `0130ea2b0feb88a574becdcd89fb5292927b076b` (träd-SHA `7541585ff4ae71be780a73ff5fd324f2a64274b2)). Den lokala Git-transporten kunde inte verifiera proxycertifikatkedjan. Därför skapades den identiska kodsnapshoten med GitHub Git Data API; commitmetadata och SHA skiljer sig. Den mergade revisionen ovan är den kanoniska referensen på `main`.

## Punkt 4 · godkänd

Alla aktiva axlar, inklusive längd, startar i automatiskt urval. Manuella värden bevaras. Befintliga kompatibilitetsregler gäller. Låsta värden bevaras vid omval. Samma seed och axelvärden ger reproducerbart innehåll. Användargränssnittet visar svenska etiketter och behåller interna axel-ID:n.

Ingen ändring gjordes i manuskrav, innehållspaket eller berättelsekontrakt. Rike/geografi och det kända Journey-felet är oförändrade.

## 1 000 ordinarie genereringar

Körningen använde produktens vanliga formulärväg med standardvärden för automatval.

| Axel | Fördelning |
|---|---|
| Platsens utformning | Smal lokal väg 495 · Bred arbetsväg 505 |
| Kontaktperson | Mandatbärare 500 · Vägvisare 500 |
| Öppningsform | Händelse 292 · Möte 359 · Val 349 |
| Mittform | Händelse 342 · Tvist 338 · Demonstration 320 |
| Avgörande | Tröskel 308 · Anspråk 322 · Löfte 370 |
| Stämning | Vardaglig 343 · Dyster 345 · Storslagen 312 |
| Uppläsningslängd | Kort 348 · Lång 309 · Blandad 343 |
| Föremål | Första 514 · Andra 486 |
| Porträtt | Första 494 · Andra 506 |
| Motiv | Omsorg 334 · Plikt 334 · Arv 332 |
| Orsak | A 304 · B 343 · C 353 |

Resultat: 989 unika axelvektorer, 1 000 olika realiserade äventyr; inga kompatibilitets- eller scenbindningsfel.

## Verifiering

- Automatisk regression: 392/392 godkända.
- Live Pages: ordinarie generering med automatval, manuellt orsakval, kort och lång uppläsning, axellåsning och omval passerade.
- Sparning, omladdning och återöppning av ett genererat äventyr med tre scener passerade.
- Pages-utlösningen efter merge slutfördes framgångsrikt.
- Repositoriet har Pages-arbetsflöde men inget PR-testarbetsflöde.

## Överlämning

Punkt 5 är att lägga till två dramaturgiskt olika manus som innehåll. Behåll kärnmotorn fryst vid motorrevisionen ovan. Stanna om acceptanstester visar ett behov av motorkod, kontraktsändring eller ändring av befintligt manus.