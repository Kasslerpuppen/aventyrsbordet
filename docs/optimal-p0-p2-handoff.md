# Optimal P0–P2 · kompakt handoff

## Status

P0–P2 är genomförda lokalt mot den frysta motorn. Ingen push, merge eller
publicering är gjord. P3 är inte påbörjad.

## Inventering av befintliga kontrakt

| Generator | Befintliga beställningar | Ordinarie Optimal-användning | Befintligt som ännu inte utnyttjas |
|---|---|---|---|
| NPC | `professionId`/`profession`, `catalog`, `strictProfession`, `ancestry`, `nameStyle`, `nameForm`, `excludeNames`, `fixedName`, `functional`, `work`, seedad picker | `professionId` mot ett befintligt katalogkontrakt, rikets `ancestry`/`nameStyle`, funktionell berättelseroll, `work` och exkluderade namn | Slumpning ur global yrkeskatalog, `nameForm` och fasta namn i aktiv Optimal-väg |
| Plats | `type`, `size`, `setting`, `nameKind`, `nameStyle`, `use`, beskrivning, `functional` geografi, `excludeNames`, picker, verksamheter, personal och länkar | Faktisk `type` när manusbeställningen anger den, annars `site`; `size`, rikets `setting`, scenens geografidomän, variant, krav, verksamhet och namn | `village`, `city`, `inn`, `shop`, `smith`, `fish` och `bakery` är tillgängliga men beställs inte av de aktuella manusen; `city`/ekonomins underträd används inte här |
| Föremål | `generateFunctionalItem` med krav, exakt `functionalProfile`, ägare, slot och fri text | `method-tool`, `ledger` och vid färd `transport-cargo`, med exakta effektkrav | `signal-kit`, `seal-key`, `transfer-token` och `measurement` beställs inte i den aktuella ordinarie vägen |

NPC:ns `work` flattenas av den befintliga generatorn till `placeId`,
`workplace`, `workplaceType`, `workplaceSize`, `setting`, `roleLabel` och
`duties`. Platsens verksamhetsrot använder den befintliga `PlaceEngine`-
modellen med `operations`, `staff` och `links`; ingen parallell personal- eller
världslogik har skapats.

## Rike och geografi

`realmSettings[p.realm]` förmedlar rikets `setting`, namnstil och anfäder.
Scenens beställda geografidomän, variant, vakthållning, belägg och krav går
vidare till `PlaceEngine`/`functional-geography`. Därmed kan ett yrke kopplas
till en faktisk arbetsplats i samma verksamhetsmiljö och geografiska kontext.
Rike och geografi har inte utökats.

## Genomförda korrigeringar

- `dist/place-engine.js` exporterar och validerar den befintliga listan över
  faktiska platstyper.
- `dist/optimal04/catalog.js` validerar valfria person-, arbetsplats- och
  platstypbeställningar mot befintliga kontrakt.
- `dist/optimal04/contracts.js` bevarar extra beställningsfält i scen- och
  aktörsdata.
- `dist/optimal04/world.js` samordnar platsbeställning före NPC-beställning,
  återanvänder platsnamn och identiteter, använder verksamhets-/personalmodellen
  för faktiska verksamhetstyper och skickar inte längre fasta manusnamn till
  den aktiva Optimal-vägen.
- Huvudstadens scenformer beställer faktiska platstyper där sådana finns.
  Ryttares befintliga förrådsbod använder nu `warehouse`; bron förblir
  generisk eftersom ingen särskild brotyp finns i PlaceEngine.
- Huvudstadens textreferenser använder genererade aktörsbindningar eller
  neutrala verksamhetsroller i stället för fasta hjälppersonnamn.

## Nästa grind

P3 får behandla presentationens handlingar och villkorade efterspel. Antalet
handlingar och efterspel ska då vara deklarativt variabelt; testmanusets sju
respektive fem är inte motorgränser. Villkorade efterspel ska fortfarande vara
strukturerat spelledarstöd, inte en ny interaktiv tillståndsmotor.

Journey-felet, faktisk webbläsarverifiering och slutregressionen ligger kvar i
senare etapper.
