# Optimal 1.1 → V20: gemensamt översättningskontrakt

**Status:** etapp 1, normativt målkontrakt för granskning. Inte ett påstående om att målkontraktet redan är implementerat. Vid godkännande styr det kommande adapter- och innehållsarbete. Ingen ny motor, produktändring eller migrering ingår i denna PR.

**Verifierad bas:** `Kasslerpuppen/aventyrsbordet@385b5d20c73ef962cf9c1ca8db382e4394ccbc01` (main, efter #41–43).
**Referensmanus:** *Ryttare i natten*, Optimal 1.1, DEL 0 och A/B/C DEL 1–11, fil `Ryttare i natten.md`, SHA-256 `3f9196f0e7c1732840a7357ea74a1673e3b56343079912d5bcfc29528e128850` (originalmanus utanför repot). Ankare anges per del, inte efter radnummer i en bearbetad kopia.
**Relaterade kontrakt:** [Optimal 1.0](optimal10-contract.md), [revision2](optimal04-revision2-contract.md), [GUI](../GUI_CONTRACT.md), skillen *Implementera Optimal V20*. Befintliga kod- och arkivkontrakt fortsätter att gälla. Vid konflikt mellan nytt manus och äldre familjekrav: rapportera en explicit kapabilitetsbrist, inte en tyst förenkling. Förändring av tidigare frysta koder kräver separat beslut.

## 1. Normativa gränser

MÅSTE anger acceptanskrav. FÅR INTE anger förbjuden förändring. Rekommenderade nya fält eller semantiska ID:n är uttryckligen märkta **förslag**; de registreras inte av detta dokument.

1. **Manus:** källa för berättelsens sanning, fasta relationer, orsak, insatser, möjliga handlingar, belägg, villkorade utfall och variationsram. Gemensam grund + exakt ett valt komplett orsakspaket. Prosa får anpassas utan att betydelsen ändras.
2. **Deklarativ implementation:** inventerar samtliga manusdelar och översätter dem till semantiska roller, lokala funktioner och regler. Ingen ny kausalitet, automatisk försoning eller osynlig förlust av data. Återanvändning av familjer är tillåten endast om samtliga sakförhållanden och funktioner kan uttryckas; kontrollera varje ärvt fält.
3. **Optimal:** väljer kompatibla data, binder världen via respektive generator, kompilerar handlingar och formar sammanhängande prosa. MÅSTE hålla val och referenser konsekventa. FÅR INTE välja orsak per färg eller ersätta lokalt mandat/handling med generisk familjelogik.
4. **V20-adapter:** deterministisk placering av realiserat innehåll. FÅR INTE välja berättelse, slumpa om namn, införa nya förutsättningar, skriva om utfallet eller göra om spelledarinstruktioner till insatser.
5. **Produkt/kampanjkort:** visar, sparar, länkar och tillåter redigering utan betydelsebyte. En redigerad spelversion ändrar inte den frysta generatorkällan.

Tre fria scenförslag (opening, middle, finale) är V20-kontraktet: inte en förutbestämd tidslinje eller en automatisk progression. Spelledaren kan välja vilka som används och anpassa dem efter faktiska spelhändelser. Ingen mitt- eller slutscen får utgå från att tidigare handlingar genomförts eller lyckats. Färger är behållare, inte orsaksregler. Rollpersonernas beslut ska kunna påverka världen.

## 2. Verifierad kedja och gränssnitt i main

Produktens entré är `dist/index.html`. `dist/generator-engine.js:generateAdventure` skickar Optimal till `dist/optimal04/product-entry.js:generateOptimal04` (intent har separat urvalsflöde; full kod har företräde). För Ryttare med namngiven historia och normalt frö går flödet genom `selectActive → optimal04.generate → bindWorld → compile → realize → projectProduct`. Den aktiva Ryttare-vägen använder library2; vissa andra historier går via `selectPolished/composeEdition` och arkivvägar. En ny implementation måste testa faktiskt produktflöde, inte en fristående innehållsbank.

- `optimal04/content/revision2/ryttare.js`: B/C bygger på kopia av rider; ärvda data omfattar bland annat platser, scenrubriker, redskapsuppläsningar och reservbelägg. Detta är inte ett fullständigt orsakspaket.
- `optimal04/catalog.js`: nuvarande krav på tre scener, två redskap, fyra relationer och familjespecifika finaloperationer. Extra aktörer stöds redan genom `extraActors` men stations- och tokenregler begränsar modellen. Återanvänd fungerande kapabilitet; utöka bara verifierat otillräckliga delar.
- `optimal04/realize.js`: producerar `render.v20`, `render.scenes`, `render.goal/reward/continuation/stakes/secret`. Separat metadata innehåller val, referenser och plan. V20-textkontraktet är inte produktens scenario-schema.
- `optimal02/projection.js:projectProduct`: producerar `scenario.schema = {id:'aventyrsbordet.adventure',version:'2.0.0'}`, `generator.version = '20.0.0'`, samt äventyr, NPC:er, platser, föremål och metadata. `validateProjection` kontrollerar struktur och länkar men inte manusets semantik.
- `campaign-bridge.js:addAdventure`: skapar sparade kort och remappar referenser. `scene-overview.js:sceneOverviewFor` visar den redigerbara scenen; `generatedAdventure` är den bevarade typade källan. Både genererat scenario och faktisk kortvy måste testas.

### 2.1 Befintliga nycklar (inte nya krav på datamodell)

Alla nedanstående är observerade i huvudflödets kod. Läs `fields[id=…]` som ett element i arrayen av `{id,label,text}`, inte en JS-egenskap med det namnet. Tabellen skiljer nuvarande bindning från normativ betydelse.

| Semantik | Realisering | Produktens `scenario` | Nuvarande avvikelse eller regel för mål |
|---|---|---|---|
| Huvudtitel | `render.v20.background['adventure-name']` | `grundhistoria.namn`, `bakgrund.titel`, `adventure.title` | B/C använder paketnamn. Huvudtiteln MÅSTE bevaras; paketnamn är metadata. |
| Bakgrund | `render.v20.background.background[]` | `bakgrund.delar[].text` | MÅSTE innehålla DEL 0 + vald orsak, utan alternativa sanningar. |
| Scenroll/titel | `scene-role`, `scene-name` | `scener[].role/title` | Rollen är presentationsslot, inte handlingskrav. Titeln ska motsvara vald form. |
| Plats | `place`, semantisk platsreferens | `scener[].plats` (objekt), `adventure.scenes[].placeId` | Id måste peka på den verkliga platsen, inte en godtycklig slot. |
| Uppläsning | `read-aloud` | `scener[]['läs högt']`, `adventure.scenes[].read` | Endast aktuellt spelarperspektiv; ingen dold sanning eller förtida upplösning. |
| Uppdrag | saknar separat realiserat värde | öppningens `fields[id=quest]`, `öppning.uppdrag` | Kopieras idag från situation. MÅSTE representera vad spelarna kan göra, inte dold SL-situation. |
| Situation | `gm-support['gm-situation']` | `fields[id=gm-situation]`, `situation`, `adventure.scenes[].challenge` | Lokal situation, aktörer, förutsättningar och dold information. |
| Ledtrådar | `gm-support.clues` | `fields[id=clues]`, `adventure.scenes[].clue` | Observerbara tecken, källa, styrka, tillgång och gränser. |
| Handlingar | `gm-support['possible-paths']` | `fields[id=possible-paths]`, `handling`, `adventure.scenes[].text` | Åtskilda genomförbara vägar. |
| Framgång | `gm-support['success-consequences']` | `fields[id=success-consequences]`, `framgang` | Följd av motsvarande handling, inte en kopia av den. |
| Bakslag | `gm-support['failure-consequences']` | `fields[id=failure-consequences]`, `misslyckande` (scennivå) | Villkorad följd och stöd när en handling misslyckas. Inte insats. |
| Väntan | `gm-support['waiting-consequences']` | `fields[id=waiting-consequences]` | Vad som händer utan ingripande, inte förmodat utfall. |
| Övergripande insatser | `render.stakes` | `scenario.misslyckande` (äventyrsnivå), `adventure.stakes` | Historisk aliasnyckel; skilj från scenens `misslyckande`. |
| Mål | `render.goal` | `slutmal.mal` | Övergripande problem att påverka. |
| Belöning | `render.reward` | `slutmal.beloning`, `adventure.reward` | Villkorad belöning, om relevant. |
| Efterspel | `render.continuation` | `slutmal.fortsattning` | Nu en text; bevara alternativa villkorade efterspel, inte bestämd framtid. |
| Hemlighet | `render.secret` | `adventure.secret`, `bakgrund.fakta.orsak` (från source) | SL-data; får inte automatiskt läcka i uppläsning. |

Övriga befintliga generella V20-fält-ID:n i `scenario-engine-v20.js:sharedFieldLabels`: `gm-guidance`, `scene-flow`, `gm-note`, `objective`, `reward`, `continuation`, `finale` (samt `place` och `read-aloud`). Att de finns i registret innebär inte att Optimal idag producerar dem eller att de måste fyllas för varje scen. Det historiska registret mappar också etiketten Insats till `waiting-consequences`; det är inte ett korrekt semantiskt substitut för lokala insatser. Ändra inte andra format som en bieffekt.

### 2.2 Målkontrakt: tillägg och öppna schemafrågor

- **Förslag:** separat fält-ID `stakes` för scenens faktiska insatser. Detta är inte ett befintligt Optimal/V20-fält-ID. Kampanjkortets `scene.stakes` finns däremot redan. Om scenen inte har egen insats används endast verifierad relevant övergripande insats, aldrig bakslagstext som fallback.
- **Förslag:** semantisk separat uppgift i realiseringen som förs till befintligt `quest` (öppning) och vid behov andra scener. Inte ett obligatoriskt uppdrag i varje fri scen.
- Använd befintliga `gm-guidance` för mandat/vilja/kunskapsgränser, `scene-flow` för fria villkorade förlopp, `objective` för lokala mål, `reward` för belöning, `finale`/`continuation` för villkorat avgörande/efterspel, där relevanta. Dessa destinationer är föreslagen användning inom redan registrerade ID:n, inte en ny struktur.
- **Förslag:** stabila semantiska ID:n för fakta, scener/former, aktörer, platser, föremål, handlingar och efterspel med manusreferens och kompatibilitetsvillkor. Maskinläsbara relationer hör till planen/metadata, inte till speltext. Exakta nya egenskapsnamn och versionsnyckel beslutas i etapp 2–3 efter gränssnittstest.
- Om en nödvändig semantisk enhet saknar destination: dokumentera brist och stoppa berörd implementering. Utelämna irrelevant information där schemat tillåter det; hitta inte på en text för ett obligatoriskt fält. Ingen dold ändring av schema 2.0.0 eller historiska alias.

### 2.3 Sparat scenkort

| Befintlig nyckel | Normativ källa |
|---|---|
| `scene.opening` | Vald scenforms `läs högt` |
| `scene.stakes` | Lokala insatser (alternativt relevant äventyrsinsats) |
| `scene.paths` | `possible-paths`, endast handlingsvägar |
| `scene.notes` | Uppdrag, situation, ledtrådar, mandat, villkorade framgångar, bakslag, väntan och relevant efterspel |
| `scene.links` | Remappade verkliga plats-, person- och föremålskort |
| `scene.outcome` | Faktiskt spelat utfall; tom vid generering |

I main sätter bryggan `scene.stakes = resolve(typedScene?.misslyckande || a.stakes)` och filtrerar bort `failure-consequences` ur notes. Därför visas ett bakslag under Vad står på spel? och försvinner från rätt avsnitt. Denna mappning ska rättas för Optimal utan att ändra äldre format implicit. R11 i regressionsmatrisen omfattar även uppdragets innehåll; krav-ID:n identifierar acceptansområden, inte enskilda assertions. Dubblett av uppdrag och situation får inte lösas genom att endast dölja rubriken.

Vid sparning MÅSTE `generatedAdventure.scener[].fields` behålla all text och ordning, plats- och person-ID:n remappas och länkar gå till faktiska kort. Metadata `bindings`, `world.items[].id`, ägare och relationer ska remappas utan att tappa semantisk identitet. Spelarvyn visar bara spelarinformation; komplett JSON är SL-material. Behåll statblock och redigerbarhet.

## 3. Manusdelarnas täckning

| Del | Obligatorisk inventering och urval |
|---|---|
| 0 Gemensam grund | Fasta fakta, relationer, tidsram och geografiska funktioner gäller alla orsaker. |
| 1 Orsakspaket | En sammanhållen sanning med aktörer, platser, insatser, kort/lång bakgrund. |
| 2 Öppning | En kompatibel, komplett öppningsform: konkret första drag begripligt utan SL-hemligheten. |
| 3 Mittscen | En kompatibel, självständig form. Inga tidigare framgångar förutsätts. |
| 4 Avgörande | En kompatibel finalform. Inga förskotterade utfall eller krav på tidigare scen. |
| 5 Handlingsfunktioner | Separata avsikter, krav, belägg/mandat, följder och alternativ vid bakslag. |
| 6 Kunskap/belägg | Vem kan veta vad, källor, prövning, motbelägg, reservväg. |
| 7 Föremål | Funktion, ägare, utseende, villkor; bind samma val i text, värld och handling. |
| 8 Variation | Ton, motiv, person, miljö och spelprofil inom författade ramar. |
| 9 Efterspel | Alla relevanta utfall implementeras som villkorade möjligheter; inget automatiskt bestämt utfall. |
| 10 Kontinuitetsnyckel | Maskinellt kontrollerbara fakta och förbjudna motsägelser. |
| 11 Egenkontroll | Redaktionell verifiering, inte speltext. |

Inventeringen MÅSTE kunna visa var varje nödvändig enhet finns representerad, eller varför en enhet inte ska visas i vald kombination. Att lista 27 möjliga former betyder inte 27 scener i ett äventyr. Val av en form MÅSTE påverka scenens innehåll (situation, spelarnas val, plats eller aktörer), inte bara lägga till en mening. Kort/lång/blandad styr realisering och detaljnivå, inte förändring av fasta fakta.

## 4. Handlingar, kunskap, värld

Befintliga handlingar har `way/check/success/failure` i katalogen, `description/success/failure` i kompilerade strategier. MÅSTE bevara kopplingen mellan en konkret handling, dess krav och dess båda följder genom urval och presentation. Stabilt handlings-ID i semantiska planen; nummer i text är presentation. Skilda handlingar med olika risk eller mandat får inte slås samman till en enda operation. Tillträdesalternativ och reservbelägg behöver inte vara egna huvudhandlingar, men får inte få ett missvisande numrerat utfall.

Belägg är inte automatiskt åtgärd eller samtycke. En åtgärd kräver faktiskt tillträde, resurser, mandat eller villkor enligt manus. Vid bakslag uttrycks vad som förändrats eller förblivit olöst; väntan beskriver vad världen gör utan rollpersonerna. Framgång måste beskriva resultat av denna handling, inom dess räckvidd.

Namn och platser genereras vid äventyrsgenerering. Utbytbara namn får inte hårdkodas. Namnbyten får aldrig ändra identitet, släktskap, ägare, geografi eller funktion. Rike och grov geografi är separata ingångar; respektera manusspecifika begränsningar (berg kräver berg). En inkompatibel inställning avvisas tydligt, inte tyst ersätts. Korten ska finnas för samtliga aktörer och platser som krävs för den valda planens spelbarhet – inklusive alternativa tillgängliga vägar, även om de inte är en av de tre scenplatserna. Skilj interna tekniska roller från berättelseroller.

## 5. Ryttare i natten: manusbaserat referensfall

DEL 0.6/10 anger: riddaren är far till dottern, hans döde bror är hennes farbror; förräderiet är verkligt och skedde för tjugo år sedan för att rädda den fångna dottern. Dottern leder nu levande soldater i fiendens tjänst; ryttarna återkommer endast denna natt och försvinner vid gryningen oavsett utfall. De får inte veta senare händelser genom magi. Värdshus, slagfält, bergspass, hembygd och begravningsplats hör till den gemensamma världen. Brodern har riddarens svärd; återlämnande är ingen magisk segernyckel.

| Orsak | Sanning (DEL 0.7/1.1) | Måste vara möjligt (DEL 5–7) | Vid uteblivet ingripande/efterspel (DEL 1.1/9) |
|---|---|---|---|
| A Den ärvda hämnden | Dottern väljer kollektiv hämnd; hon sårar fadern. | Vård/varning, skydda utsatta, bryta lydnad, offentliggöra sanning, försvar. Belägg och erkännande garanterar inte försoning. Svärd eller dragrep. | Angreppet fortgår utan ingripande; uppgörelse, splittring, försvar, räddade människor men förlorade hem, eller sammanbrott. |
| B De levandes gisslan | Kontrollofficeren verkställer tvång via make/son i bevakad bod; hans män sårar fadern. | Frige familjen, bryta kontroll, skydda byn, avslöja förräderiet. Nyckeln öppnar boden, inte vakternas kontroll eller huvudarméns hot. Svärd eller nyckel. | Lojalitetsprovet kvarstår utan materiellt ingripande; familj och by kan räddas, befälet splittras, familjen förloras, evakuering utan seger, eller sammanbrott. |
| C Vägen genom bergen | Ras, körbar bro och vinterförråd; dottern agerar av militär plikt, inte hämnd eller gisslan. | Stäng bro, pröva reservväg, skydda människor och förråd. Provlast visar bara testad kapacitet. Svärd eller klövjesadel. | Förtruppen tar bron och magasinet före gryningen om ingen ingriper. Efterspel: bron stängd, omvägen öppnad, evakuering, försvaret misslyckas, sanningen offentliggjord (oberoende av militärt utfall). |

Föreslagna identiteter (inte befintliga API-nycklar): `knight`, `daughter`, `uncle`, `inn`, `battlefield`, `mountainpass`, `village`, `graveyard`, `sword`, B:s `hostagecamp`/`controlofficer`, C:s `bridge`/`quartermaster`. Inventera hela DEL 1.3–1.4 i varje paket, inte bara dessa exempel. Inga nya namn i manuset krävs för dessa identiteter.

Forminventering (DEL 2–4; rubriker här är källankare, inte krav på ordagrann prosa):

| Orsak | Öppning | Mitt | Final |
|---|---|---|---|
| A | Hästen faller; Vägen stängs; De dödas anhöriga | Den uteblivna förstärkningen; Hämndens order; De som inte kan gå | Svärdet mellan gravarna; Hornet tystnar; Det sista försvaret |
| B | Hästen faller; Fångarnas rop; Gravarnas väktare | Den gamla reträtten; Befäl under uppsikt; Transporten väntar | Familjen återvänder; Befälet bryts; Det sista försvaret |
| C | Den sårade budbäraren; Vägen som försvann; Kärrorna vid bron | Den övergivna reträtten; Klövjestigen; Vintern i magasinet | Bron stängs; En annan väg; Gravarnas sista försvar |

Observerade baslinjeexempel med frö review, item second, length long: B/C:s mitt nämner dragrepet trots att föremålskortet är nyckel/klövjesadel; finalernas handlings- och framgångstext sammanfaller; finalens uppläsning förskotterar gryningen; B/C har samma platser och reservbelägg som A. Detta är separata innehålls- och adapterfel. Ändra inte manus för att få dem att passa valideraren.

## 6. Regressionskontrakt och etappgrindar

Kör `node --test tests/regression/optimal-v20.test.js`. Sviten är **avsiktligt röd på main**; exit 1 betyder att de verkliga målkraven inte är uppfyllda. Inga TODO-markeringar, omvända påståenden eller förväntade fel som kan bli gröna utan att beteendet rättas. Sviten ligger utanför nuvarande `npm test`-glob; aktivera den som blockerande först när respektive produktändring genomförs. Ordinarie struktur- och arkivtester måste fortfarande passera. Ändra inte testernas avsikt för att få grönt; bättre semantiska orakel får ersätta de smala textindikatorerna när spårbarhetsdata finns.

| ID | Acceptanskrav | Etapp 1-täckning |
|---|---|---|
| R01 | Gemensamma fasta fakta i alla orsaker | Delprov: tidsavstånd, förräderimekanik och motiv i bakgrund. |
| R02 | Orsaksisolering | Delprov: ärvd reservtext B/C; orsaksspecifika platser. |
| R03 | Titel oberoende av orsak | A/B/C produktfält. |
| R04 | Alla nödvändiga aktörer och föremål | Delprov: riddaren, svärdet A/B/C. |
| R05 | Relationer och mandat bevaras | Återstår: ID-baserad kontroll av släktskap, lojalitet och kunskap. |
| R06 | Platser och vägar finns i världen | Delprov: B/C behöver platskort med respektive funktion; saknade länkar i R18. |
| R07 | Alla 27 scenformer är valbara med olika lokal spelbar situation | Delprov: tre öppningsformer per orsak; mitt/final, kompatibilitet och manusinventering återstår. |
| R08 | Kort/lång/blandad återger samma sanning och avsedd detalj | Återstår. |
| R09 | Val av föremål konsekvent i all text och funktion | Delprov: B/C:s andra föremål och felaktig dragrepsuppläsning. |
| R10 | Kunskapsgränser och spelartext | Delprov: känt förtida gryningsutfall; full kunskapsmodell/redaktionell koll återstår. |
| R11 | Uppdrag, situation och insats skiljs åt | A/B/C: produktfält + kortöversikt via bryggan. |
| R12 | Handlingsutfall följer rätt handling och bevaras i rätt SL-fält | Delprov: numrerade finalhandlingar, separata framgångar, bakslag/väntan i notes. |
| R13 | Väntan är orsaksspecifik och har inte antagits inträffa | Delprov: bevarande i notes, innehållsinventering återstår. |
| R14 | Fria scener utan krav på tidigare spelutfall | Delprov: förtida gryning; prövning med tomma tidigare fynd och alternativa vägar återstår. |
| R15 | Efterspel villkoras och täcker manusets möjliga utfall | Återstår: DEL 9-orakel. |
| R16 | Valda kompatibla riken/geografier når generatorerna | Återstår: kompatibilitetsmatris, inklusive avvisning av inkompatibelt val. |
| R17 | Reproducerbara semantiska val | A/B/C återöppning med full kod; slump-ID och tid jämförs inte. |
| R18 | Sparning/länkar/utfall | A/B/C verklig kampanjbrygga med JSON-roundtrip i simulerad värd; verklig webbläsare/lager återstår. |
| R19 | Äldre sparningar och koder | Ordinarie regressioner; separat arkiv- och UI-test krävs vid schemaändring. |
| R20 | Produktnamn utan interna versioner | Befintlig Ryttare-test kontrollerar formatnamn; full GUI-verifiering återstår. |

39 fall i första sviten: 11 per orsak, plus tre för B och tre för C. Detta är konkreta regressioner, inte 39 olika felorsaker. Lexikala indikatorer är medvetet begränsade; ett grönt test kan inte i sig bevisa prosa, kausalitet eller att alla fakta finns. Manuell/manusnära granskning och ID-baserad täckning krävs. En framtida matris för Ryttare omfattar 3 orsaker × 3 öppningar × 3 mittformer × 3 finalformer × 2 föremål × 3 textlägen = 486 potentiella kombinationer innan kompatibilitetsfilter och övriga axlar. Testa alla tillåtna kombinationer och stratifiera ytterligare val; rapportera faktiskt genererat antal. Siffran är inte en uppmätt kvalitets- eller variationsgrad.

### Bakåtkompatibilitet och senare arbete

- Etapp 2: adapterfix med isolerat sentineltest för varje fält, riktade brygg- och sparningstester, inga berättelseändringar.
- Etapp 3: bevara befintliga kataloger, kodnycklar och format; gör nödvändiga kapabiliteter generella. Ingen ny parallell motor; inget krav att all produktion använder samma antal tekniska roller.
- Etapp 4: återimplementera Ryttare A, sedan B, sedan C från manusinventering. Frys ny innehållsrevision; tidigare fulla koder ska fortsatt öppna sin frysta version. Ny generering måste välja den korrigerade versionen. Ingen semantisk omskrivning av redan sparade äventyr; bevara manuella ändringar. Kör hela nya sviten plus tidigare tester, och test i `dist/index.html`: generera, granska, spara, ladda om, öppna äldre sparning samt kontrollera länkar och spelarvy.
- Etapp 5: uppdatera skillen först när verkligt fungerande gemensamt kontrakt och referensimplementation är verifierade.
- Journey-felet från PROJECT_STATUS ingår inte. Inga ändringar av Journey, GUI, dist, CI, package.json, katalog eller skill i etapp 1.

## 7. Baslinjeresultat för etapp 1

Före produktfix: ny semantisk svit **6/39 godkända, 33/39 röda**, exit 1. A: 4 godkända, 7 röda; B: 1 godkänt, 13 röda; C: 1 godkänt, 13 röda. B/C-extratester ingår i respektive summering. Alla tre reproduktions- och sparningskontroller (R17/R18) passerar. Det visar att struktur/länkar kan vara korrekta även när betydelsen inte är det.

Ordinarie `npm test`: **380/380 godkända**, exit 0. Den nya sviten aktiveras separat; inga gamla tester har ändrats eller hoppats över.

Testmiljö Node v24.24.0. Direkt Git-fjärråtkomst blockerades av certifikatkedja (ingen avstängd certifikatkontroll). GitHub-anslutningen verifierade aktuell main, och ändringsmängden mot den gemensamma basen `8a2dcd89bacbfff7dabf6c18116730c016151553`: samma 104 filvägar som lokal testkopias `53312378776782ac1788221a4b8094559e5276e7`. Samtliga 103 andra blob-SHA:n identiska; endast redan uppdaterad `PROJECT_STATUS.md` skiljer. Berörda oförändrade V20- och kortfiler jämfördes också. Test av kodmässigt verifierad lokal motsvarighet, inte ett direkt checkout av fjärr-SHA:n. Ingen webbläsare eller Pages-publicering körs i denna dokumentations-/testetapp.
