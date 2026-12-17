# Optimal 0.2 — interna kontrakt och produktintegration

Produktens enda entré är fortsatt `dist/index.html`. `generator-engine.js` lägger till formatet `optimal`; övriga format använder oförändrad V20-kedja. Produktens verkliga modell `aventyrsbordet.adventure` 2.0.0 och generator-id/version (`textgenerator-multiformat`, 20.0.0) bevaras. Textfältens innehåll hämtas från Optimal, som inte är ett nytt yttre kontrakt.

## Genereringskedja

`optimal02/product-entry.js` väljer O01-innehåll med intent eller läser en kanonisk `O02~w2~<O01-kod>~<layout>~<person>~<seed>`. Världsvalet är förankrat i de sju referensvärldarna och kan avvisas vid oförenliga rikes- eller upplevelseval. Textlängdsvalet ändrar inte den frysta bakgrunden eller högläsningen. `w1` var en underkänd arbetsversion och migreras inte tyst. `readFrozenOptimal` och GUI:s arkivläge återger O01/F39/V19 utan ändring. De frysta källorna finns i `tools/optimal01`; `integration/build-base.cjs` bygger `dist/optimal02/base-bundle.js` byteidentiskt. De 544 O01-koderna är fortfarande egna stabila koder.

`base.js` och `content.js` förankrar de strukturerade rollerna och lokala sakuppgifterna. `world.js` härleder krav innan rollbesättning och kallar produktens `PlaceEngine`, `generateNPC`, namn- och föremålsgeneratorer. Inga testdubblar i produktkedjan. `actions.js` härleder handlingsvägar från den bundna världen. `realize.js` behåller O01:s bakgrund, platser och högläsning och lägger till lokalt, avgränsat spelledarstöd. Ingen efterhandsersättning av namn eller platser. `projection.js` gör uttrycklig projektion till V20.

## Funktionell värld

- `aventyrsbordet.optimal.world/0.2.0`: platser, personer, föremål, resurser, mekanism, relationer, krav och urval. Slot-id är stabila över omval, produktkort får sina vanliga unika id. Krav har `kind`, `subject`, `level` och `args`; obligatoriska krav måste uppfyllas, önskvärda bedöms men spärrar inte urval, fria egenskaper tillhör generatorernas övriga val. `requirementReport.evidence` innehåller faktiska referenser, inte bara profilnamn.
- `functional-geography.js`: områden, fysiska förbindelser, verkliga ändpunkter, tillträdesvillkor, rörelsesätt, bredd, trappsteg, arbetsmoment och kontrollpunkter. Två ingångar kontrolleras genom kantoberoende vägar till målområdet. En viloplats kräver kapacitet, skydd och faktisk separat utgång. En färdled får inte användas som genomförd provtur innan färdvillkoren prövats. Platsmotorn kan validera krav på funktionell geografi utan att känna till någon berättelsefamilj. Smala och breda vägar är funktionellt skilda, med direkta stigar, arbetssteg och båtlandstigning. Avskild plats, stabil beskrivning och dolda fakta hålls isär. Fristående byar behåller faktisk brunn och beroendelänk till hushåll, samt den äldre verksamhets-, personal- och ekonomimodellen.
- NPC-generator 0.12.0: `functional` innehåller station, mandat över angiven resurs och verb, kunskapsreferenser, mål, lojalitet, begränsningar och relationer. Verkliga statblock genereras som tidigare. Bundna namn reserveras före fria namn; namnformer härleds från referensen. Lokalt mandat och kännedom om en väg är olika funktioner.
- `items.js`: officiella regelprofiler kan väljas utifrån ett begränsat index av källbelagda kapabiliteter. `generateFunctionalItem` väljer berättelseföremålsprofil efter typad effekt och konkret parameter (t.ex. faktum, kanal, metod eller sigill). Äventyrsegen funktion har eget `kind:'story'`, ägare, utseende, historia och begränsning, aldrig en påhittad officiell profil. Berättelseföremål följer med som metadata och synligt spelledarstöd, inte som en extra typ av officiellt föremålskort.

## Handlings- och kunskapskontrakt

`aventyrsbordet.optimal.plan/0.2.0`: ursprunglig graf, elva funktionskontrakt, kunskap och härledda `strategies`. Varje strategi innehåller handlings-id, scen-slot, krav (väg, mandat, föremål, förmåga, lager, kapacitet), observationer, kostnader, konsekvens och effekter. `evaluate` returnerar `provisional`, `blocked`, `verified` eller `already-fulfilled`. `apply` genomför endast verifierad handling; bakslag kan ta tid men överlåter inte resurser. Reserver, lånetak och ömsesidigt uteslutande slut kontrolleras. Arbetsmoment är en abstrakt jämförelsekostnad, inte en fixerad realtidsklocka. Fria scenförslag förblir fria, även slutscenen.

Kunskap använder O01:s egna kriterier och käll-/fallidentiteter. `observe` kontrollerar åtkomst till rätt beläggsmaterial samt samma provvillkor; `knowledge` återger källbedömningen. En reserve-åtkomst vid slutscenen kräver nytt faktiskt prov. Fynd, motfynd och åtgärdsframgång är separata. Inget fynd automatiserar en handling eller bevisar ett annat sakförhållande.

## Lagring och GUI

`generatedScenario.optimal` bär `aventyrsbordet.optimal.meta/0.2.0`: kanonisk kod, bas, urval, kravrapport, slot→id, värld och plan. CampaignBridge 1.8 mappar om person-/plats-id till de sparade korten. Berättelseföremålens id i metadata är inte separata GUI-kort-id. V20:s bakgrund, öppning, fristående scen, slutscen och fält är kvar; väntans konsekvenser sparas i Optimal-scenerna. Person- och platskort, länkar och statblock använder befintlig GUI-struktur. Äldre scenarion får ingen Optimal-metadata eller migrering. Ingen kodförändring av lootmodellen.

## Reproducerbara kontroller

Kör `npm test` (383 tester), `node tools/optimal01/tests/regression.cjs`, `node scripts/optimal02-audit.mjs <rapportmapp>`. Preview byggs från committad `dist` via `node scripts/build-standalone-preview.mjs --dist dist --out <fil> --ref <commit>`. Offline DOM-testet `python tests/browser/optimal-preview.py <html>` använder bara testets minnesadapter; fil-/HTTP-origin och verklig persistent webbläsarlagring kräver en miljö där navigation är tillåten. Detta är inte ett nytt produktberoende. 0.3 är inte påbörjad.
