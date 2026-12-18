# Projektstatus · Äventyrsbordet

## Punkt 4 · avgränsad komplettering

Utgår från verifierad motorbas `772990acc306a0dd8b1759b4338b629b55821404`. Kompletteringen är lokalt testad och inväntar nytt frysningsbeslut. Ingen push, merge eller publicering.

- Alla aktiva valaxlar, även uppläsningslängd och orsak, startar i automatiskt urval. Manuella val skickas vidare oförändrade.
- Automatisk urvalslogik är fröbaserad och reproducerbar. Befintliga kompatibilitetsregler och låsningar används.
- Användarval har svenska etiketter; interna axel-ID:n är oförändrade.
- Manus, innehållspaket, berättelsekontrakt, rike/geografi och Journey är orörda.

## Verifiering

- 1 000 genereringar via ordinarie produktväg: 989 unika axelvektorer, samtliga alternativ valda; inga kompatibilitets- eller scenbindningsfel.
- Full regression: 392/392 tester.
- Chromium-klicktest av fristående preview över lokal HTTP: automatiskt och manuellt urval, kort/lång uppläsning, axelomval, låsning, sparning, omladdning och återöppning passerade utan webbläsarfel.
- Previewn byggs om från den slutliga lokala revisionen efter commit.
