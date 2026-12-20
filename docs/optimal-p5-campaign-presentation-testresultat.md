# Optimal P5 – presentation på Äventyrsbordets skrivbord

## Omfattning

Detta är en komplettering av P5 för den ordinarie Optimal-vägen. Äldre format,
manusmall, redaktionella skills, berättelsetext, kausalitet, rikesmodell och
Journey-motor är orörda. Ingen push, merge eller publicering är gjord.

Utgångspunkt:

- verifierad motorrevision: `1aa1819bad29dda04e1f7acbb8652eee6bcd54a9`;
- fryst upstream-bas: `6bb32e6bbcb3b0b2fe6d3249fe32c0defe928195`;
- befintlig fristående P5-preview: `previews/optimal-p5-presentation.html`.

## Rotorsaker

1. Äventyrskortens scenprojektion använde en sammanfattning som kapades med
   `slice(0,125)`. Det gjorde att scenuppläsningen blev ofullständig. Den
   befintliga bryggan saknade dessutom en generell källa-till-scen-bindning för
   Optimal-scener, vilket gjorde dubbletter och gamla sparade scenkort svåra att
   reparera säkert.
2. Bryggan skrev flera strukturerade Optimal-fält som en samlad anteckning.
   Därför kunde Situation, personer, vägar och konsekvenser upprepas på samma
   yta i stället för att ha sina egna objekt eller handlingskort.
3. Generatorförhandsvisningen och scenöversikten hade separata projektioner.
   Handlingskortens villkor, framgångar, misslyckanden och efterspel behövde
   samma semantiska modell i båda vyerna.
4. Skrivbordets fallback-layout använde fasta radavstånd. Optimal-kortens höjd
   översteg radavståndet, så en karta kunde hamna ovanpå nästa äventyrskort.
   Layoutreparationen kördes dessutom före äventyrsvyns särskilda flödeslayout.

## Genomförda korrigeringar

| Fil | Ändring |
|---|---|
| `dist/campaign-bridge.js` | Sparar Optimal-scenens käll-ID och presentationsversion, använder rätt scenuppläsning och begränsar SL-anteckningen till Situation-block som inte duplicerar länkade personer. |
| `dist/gui.js` | Migrerar gamla Optimal-scenkort, visar full uppläsning med plats och insats separat, återanvänder scenöversiktens handlingsprojektion i detaljpanelen och placerar kort med uppmätt geometri utan överlappning. |
| `dist/scene-overview.js` | Bygger scenöversikten av samma `actionCardPresentation`/`afterplayPresentation` som generatorn och renderar utfällbara handlings- och efterspelskort. |
| `dist/scenario-view.js` | Samlar handlings- och efterspelsprojektionen i återanvändbara funktioner. |
| `dist/style.css` | Ger scenkortet kompakt hopfällt läge och ett fullständigt, läsbart uppläsningsblock i utfällt läge. |
| `dist/gui-manifest.json` | Uppdaterad kontrollsumma för `gui.js`. |
| `tests/gui-contract.test.js` | Kontraktsprov för geometribaserad layout och gemensam scenprojektion. |
| `tests/optimal-presentation.test.js`, `tests/regression/optimal-v20.test.js` | Prov för fullständiga, unika scenuppläsningar, rena SL-anteckningar och bevarade handlingskort. |

Ingen berättelsespecifik översättningstabell eller ny tillstånds-/kampanjmotor
har införts. Kontrollnycklar och interna bindningar finns kvar i datamodellen
men exponeras inte som råtext.

## Automatiska tester

Den riktade Optimal-/GUI-/V20-sviten kördes från en färsk testkernel och nådde
`87` godkända deltester och `0` fel innan `node:test`-strömmen saknade
avslutningssignal. Körningen redovisas därför som grön delkörning, inte som en
ny komplett regression. Den tidigare kompletta regressionen på samma baslinje
var `448/448` över `57` testfiler.

De riktade proven täcker båda tillgängliga Optimal-manusen, orsakerna A/B/C,
scenformer, variabelt antal handlingar, efterspelskontrakt, bryggans sparade
scenkort, kontrollnyckelprojektion, person- och platsbindningar samt
manifestkontroller.

## Faktisk webbläsarverifiering

`previews/optimal-p5-campaign-presentation.html` kördes via lokal HTTP i
faktisk webbläsare.

- ett genererat `När huvudstaden fick hjul` lades till på Äventyrsbordet;
- alla tre scenkort visade olika och fullständiga uppläsningar;
- plats och insats visades separat från uppläsningen;
- scenöversikten och scenens detaljpanel visade samma utfällbara handlingskort
  med Villkor, Framgång och Misslyckande;
- SL-anteckningen innehöll bara Situation för spelledaren;
- länkade personer och platsen `Kvarnnäs` visades konsekvent;
- kampanjen sparades, laddades om och scenkortens bindningar bestod;
- kortens faktiska rektanglar hade ingen överlappning mellan äventyr och karta;
- smal vy `390×844` gav intern skrivbordscroll men ingen dokumentöverströmning;
- webbläsarkonsolen hade `0` fel.

## Preview

- [optimal-p5-campaign-presentation.html](../previews/optimal-p5-campaign-presentation.html)
- fristående HTML, `10 890 196` byte vid denna körning;
- inga externa script- eller stylesheetberoenden.

## Begränsningar

- `Under snön` saknar fortfarande källimplementation i arbetskopian och är inte
  verifierat mot denna presentation;
- manusens aktuella efterspelslistor är tomma, så verkliga efterspelskort i
  webbläsaren kan inte visas från dessa manus; den generella projektionen är
  kontrakts- och DOM-testad;
- Journey-felet lämnas till projektets punkt 6;
- ingen push, merge eller publicering är gjord.
