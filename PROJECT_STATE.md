# Projektstatus – Vilda äventyr

Källa: `Kasslerpuppen/aventyrsbordet` på GitHub, gren
`experiment/miljo-motstand`. Utgå från grenens senaste commit.

## Fryst baslinje

Den aktuella versionen utgår från verifierad Kontrollversion 3, källrevision
`55f7b41`. Den frysta HTML-referensen finns i
`artifacts/aventyrsklubben-vilda-aventyr-kontroll-3.html` (755 791 byte,
SHA-256 `805eee17d162fef25edc8347ef606f2bcbd72b07047db6af0f07c30f62f3112e`).
Ändra inte referensen när källorna vidareutvecklas.

## Senaste ändringar

- Den gamla vattenhistorien har tagits bort ur väljarens val. Den nya
  undersökningshistorien låter gruppen prova tre oberoende observationer,
  bekräfta fenomenets regel och bryta vägslingan på två sätt med skilda
  kvarstående risker.
- Spelbarhetsgranskningen ledde till tre riktade rättningar: stormen stänger och
  återöppnar arbetsplatsen på riktigt, stormens omvägar passar fenomenets miljö,
  och skaran kräver bevis innan den godtar provets resultat.
- **Återskapa från frö** återställer de byggdelar som slumpades fram för
  valt frö och vald grundhistoria. Manuella byggdelsval anges separat.
- Motståndarens NPC-mål har en egen avsiktstext som binds till `need`; andra
  motstånd utan `goal` använder den tidigare fallbacken.
- Jämförelsegridden behåller valt kännetecken och spår. Föremål väljs fortsatt
  för kompatibilitet i varje kombination. Tidigare gav standardfröet Vinröd
  halsduk i alla 45 kort fast formuläret visade Korpformat bronsspänne.
- Knappen **Slumpa äventyr** väljer grundhistoria, kompatibla delar och ett nytt
  synligt frö. Samma frö och grundhistoria kan återskapa resultatet.
- `dist/wild-lab.html` visar aktuell version, utan gamla versionsetiketter.

## Verifiering

- 193/193 källtester passerar.
- Offlineadaptern körde 2 684 äventyr med 54 reproducerbarhetskontroller,
  216 väntade negativa fall och 16 104 motorkontroller. Noll fel och källan
  oförändrad under testet.
- Åtta stratifierade berättelseprov granskades, inklusive nya historiens tre
  miljö/motstånd-kombinationer.
- HTML-gränssnittet har inte provats i en webbläsare.
- Vattenmotorn behålls enbart som intern regression för beroende- och
  transportregler. Den är inte längre ett val i Vilda-gränssnittet.

## Nästa steg

Håll grundhistorierna och befintliga motstånd stabila. Ta upp den svagare
återvägsföljden i orsaken `hiding` när nästa riktade genomgång görs; lägg inte
till fler byggdelar innan detta grundflöde är stabilt. HTML-gränssnittet har inte
provats i webbläsare.
