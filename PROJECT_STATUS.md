Warning: truncated output (original token count: 10160)
Total output lines: 676

# Projektstatus · Äventyrsbordet

Uppdaterad 11 december 2026.

## Beräkningsläge för rollpersoner · 11 december 2026

Rollpersonsformuläret har en väljare före porträttdelen för automatisk eller
manuell beräkning. Automatläget använder fortsatt SRD 5.2.1 / D&D 2024.
Manuellt läge stänger av regelhärledda värden och låter spelaren ange nivå,
egenskaper, AC, HP, hastighet, Hit Dice, träningsbonus, magivärden, färdighets-
och räddningsbonusar samt attack- och skadebonusar. Värdena sparas och återöppnas
utan XP- eller klassberäkning. Ändring till automatläge återgår till XP och
regeldata; basvärden från före manuell växling används igen när de finns.

Karaktärsmodell är v8, progression v7, regeldata v9, formulär och attackmodul
förblir separata. Delningsformatet höjs till v7 och validerar/uppgraderar v6-
exporter till automatläge; lokalt omslagssparformat förblir v3. XP-radens
sammanfattning ligger nu till höger om nivån. `npm test` passerar 289/289,
`USE_SPARTICUZ=1 npm run test:portal` passerar med riktiga Chromium-flöden,
inklusive växling, spara/återöppna av manuellt läge och XP-radens placering.
`USE_SPARTICUZ=1 npm run test:gui` passerar också alla åtta GUI-flöden.

## Integration och publicering · 11 december 2026

PR #19 integrerades i `main` som `68ad271480e1771f4522ee126d4788488c3e1b1a`.
Efter integration passerade `npm test` (289/289), `USE_SPARTICUZ=1 npm run
test:portal` och `USE_SPARTICUZ=1 npm run test:gui`. GitHub Pages-körning
48753972236 (run 14) för samma main-commit slutfördes med resultatet `success`.
Den publicerade webbversionen är https://kasslerpuppen.github.io/aventyrsbordet/.

## Beslut och gemensam bas

Användaren har uttryckligen beställt merge av nya GUI:t och borttagning av det
gamla. GUI-grenen 29841bf innehöll ännu den gamla app-renderaren. Den har nu
ersatts med GUI:t från aventyrsbordet-gui-arbetsyta-working-tree(1).html.
PR #5:s historik är sammanfogad i main via e56f79a. Den avslutade grenen gui-implementation är borttagen efter integration. Pages-publicering 47656099202 lyckades för e56f79a.
Enda produktentrén är dist/index.html. Läs GUI_CONTRACT.md före UI-arbete.
App.js är nu en liten entré. Originalets kort, färger, arbetsyta och
tärningsbricka bevaras. Generatorpanelen använder repots gemensamma moduler,
inte inbäddade base64-kopior. Ingen äldre app-renderare finns kvar i dist.

## Moduler och verifiering

GUI, kampanjbrygga, generatorpanel och motoradapter är separata filer.
Grenen `codex/multiformat-v19-generator` ersätter äventyrstextmotorn v5 med
Textgenerator multiformat V19: formaten ”Den bundna beskyddaren” och
”Färder och upptäckter”. NPC-generator 0.11.0 och PlaceEngine 0.3 återanvänds.
Innehåll, motor, vy, kampanjbrygga och versionsmärkt JSON-kontrakt ligger i
separata filer. Den fristående NPC-generatorn ingår fortsatt som egen modul.
Användaren har bekräftat att inga V5-sparade äventyr finns; ingen migrering
behövs. Äldre V5-innehåll och den fristående V15-reserven tas bort i grenen.
Projektlogotypen används som bild i GUI:ts sidhuvud.

På main passerade tidigare 262/262 Node-tester. De tre testerna för den borttagna renderaren
ersattes av GUI-kontrakttester och ett riktigt Chromium-prov.
Chromium: tre generatorer, tillägg av äventyr, omladdning/lokal lagring och
originalets tärningsbricka passerar utan sidfel. Skrivbordets skärmbild granskad.
Samtliga andra GUI-interaktioner, mobil/Safari och gammal lagringsmigrering
är inte verifierade. V19-generatorn har därefter kontrollerats med kort, lång
och blandad text; fullständigt klickprov av den fristående HTML-filen återstår.
GUI-basen innehåller fortfarande originalets skissinnehåll
och vissa platshållarinteraktioner; detta är inte en färdig produktrelease.

## V19-granskning av bakgrund · 8 december 2026

I gränssnittet ska formatnamnet inte visa V19, och formatväljaren ska ha
”Slumpa” som standard. Slumpval av format och rike måste använda giltiga
generator-ID:n. Den tidigare slumpade rikesvägen kunde välja det ogiltiga
ID:t `human` och kasta ett TypeError. Bakgrundens interna faktarubriker ska
inte visas som prosaetiketter; beskyddarformatets fem delar grupperas som i
originalvisningen. Längre beskyddartext använder seedade arketypmallar; kort
text använder kompakta faktameningar. Färder och upptäckter ska undvika att
upprepa samma motiv/eko i flera bakgrundsdelar när ett alternativ finns.

## Äventyrsbakgrund och redigerbara scenfält · 8 december 2026

Första versionen placerade ett fristående bakgrundskort på kampanjroten och
skapade en extra öppningsscen även när V19 redan levererade en. Det är korrigerat
i `codex/gui-adventure-background-fix`, baserad på `origin/main` `05f61d0`.
GUI och CampaignBridge är nu 1.4.0. Bakgrunden ägs av äventyrsdata som en
sammanhängande redigerbar text med rubriken ”Bakgrund”; generatorns styckeindelning
bevaras, men temaorden blir inte redigeringsfält. Informationsbrickan på
äventyrsskrivbordet speglar samma text och stycken. Äldre separata bakgrundskort,
dubbla öppningsscener, scenfält med skrivskyddat genererat spelledarstöd och
den felaktiga etiketten ”Scenstöd: Misslyckande” migreras vid inläsning.

Bryggan återanvänder V19:s befintliga öppningsscen och lägger översiktens
öppning som ett alternativt fält under scenen. Formater utan en sådan scen får
en enda öppningsscen. Generatorns text för varje scen går till redigerbara fält:
uppläsning till scenöppning, möjliga val till vägar, framgång/ledtråd, situation
och eventuell övrig scennarration till spelledaranteckning samt scenens eget
bakslag till insatser. Äventyrsnivåns bakgrund och scenfält från äldre sparningar
normaliseras vid inläsning. Äventyrsskrivbordet placerar öppningen över en rad
fristående scener och eventuell avslutning under raden. En utökad arbetsyta låter
kort dras förbi den tidigare övre/vänstra nollgränsen utan att tappa pekardraget.
Skrivbordet kopplar bakgrunden till öppningen, öppningen till fristående scener
och fristående scener till en markerad slutscen med streck. Handskriven bakgrund
på ett eget äventyr blir samma typ av informationsbricka. Chromium-flödet passerar
för båda V19-formaten, alla scenmappningar, redigering och spegling mellan
redigeringsvy/skrivbord, radlayout, dragning över arbetsytans övre/vänstra kant,
migrering av äldre sparning, scenkopplingar, originalets tärningsbricka och
sidfelskontroll. `npm test` passerar 250/251; ett äldre test i
`tests/place-generator-integration.test.js` använder format- och historie-ID:na
`epic`/`bell`, som inte längre stöds. Mobil och Safari är inte verifierade.

## Kampanjradering och generatorval · 8 december 2026

Kampanjlistan byggs nu från sparade data och visar tomt läge när sista kampanjen
raderas. Kampanj, akt, äventyr och scen kan raderas efter bekräftelse; borttagning
av akt/äventyr tar med underliggande delar och rensar skrivbordskopplingar.
Generatorns val ligger kvar per flik efter generering och nollställs när resultatet
läggs till i kampanjen. Formuläråterställningen använder namngivna kontroller för att
undvika kollision med formulärets numeriska `length`-egenskap. Kampanjradering
ligger längst ned i kampanjens redigeringspanel. Syntaxkontroll passerar. Den
fristående HTML-previewen har inte klicktestats; filåtkomst via webbläsaren var
blockerad i föregående försök.

## Integrationskontroll · 8 december 2026

Ändringarna i `codex/multiformat-v19-generator` är godkända för integration.
Grenen bygger på aktuell main (`2fb38e6`); arbetsgrenen stod på `757afb7` före
den här integrationscommiten och innehåller de
bakgrunds-, generator-, raderings- och kampanjöversiktsändringar som beskrivs
ovan. `npm test`: 250/251 passerar; det kvarvarande testet använder de äldre
format-/historie-ID:na `epic`/`bell` och fallerar redan i grenens bas. GUI-testet
kunde inte köras lokalt eftersom Playwright-Chromium saknas i körmiljön. Den
publicerade Pages-sidan verifierades efter merge; workflow #6 för merge-commit
`d3a6bc6` avslutades med success. Publicerad sida: https://kasslerpuppen.github.io/aventyrsbordet/.

## Karaktärer och portal

Regelbasen är beslutad: SRD 5.2.1 / D&D 2024. Första portalen ska fungera
statiskt på Pages: lokala kopior, komprimerad fragmentlänk, JSON-reserv och
granskad import med konfliktskydd. Livesynk, bilddelning och kontrollövertagande
är uppskjutna. PR #7 / feature/character-portal är inte sammanfogad.
Dess gamla formulärlayout är pausad. En separat chatt tar fram karaktärsbladet.
Portalgrenen måste uppdateras mot den nya main-basen och koppla in sitt arbete
i rätt GUI före merge. Använd inte dess index.html/app.js som GUI-referens.

## GUI-lägesrensning och tom kampanjlista · 9 december 2026

GUI:t har ett enda redigerbart scenflöde. Växling mellan förberedelse och spel,
scenbanner, utfallsverktyg, statuskopior och tillhörande styling är borttagna.
GUI-versionen är 1.5.0; CampaignBridge och V19-integrationen är oförändrade.
Att radera den sista kampanjen lämnar användaren på den tomma kampanjlistan,
där en ny kampanj kan skapas. Chromium-kontrollen verifierar detta flöde samt
scengenerator, äventyrsbakgrund, kopplingslinjer, redigering och tärningsbricka.

## Inramning av skrivbord · 9 december 2026

GUI-versionen är 1.5.1. Fokusera-knappen ramar in alla synliga kort på det aktuella
skrivbordet och anpassar zoomnivån efter kortytan. Minsta zoom är 25 %. När ett scenkort öppnas
centreras och ramas scenens egna kort automatiskt in, så föregående skrivbords
rullningsläge inte lämnar scenmaterial utanför bild. GUI-browserprovet har
uppdaterats för fokus, zoomgräns och öppning av scen. Lokala syntax- och
GUI-kontraktskontroller passerar. Browserprovet kunde inte köras: Playwrights
Chromium saknas och nedladdninge…5160 tokens truncated…1.7.5. Anteckningens skrivlinjer är förskjutna nedåt från texten;
radavståndet är kvar på 26 px och bottenutrymmet räcker för två textrader med
varsin skrivlinje. Börsens beloppsfält följs nu av plus och minus, både på
spelarens kort och i sidopanelen. Browserprovet kontrollerar radavstånd,
linjeförskjutning, två rader och knapparnas ordning.

Syntaxkontroll, `git diff --check` och 27/27 riktade rollperson-/GUI-kontraktstester
passerar. `npm test` är 278/279 med det kända testfelet för inaktuella
`epic`/`bell`-ID:n. Browserprovet kan inte starta eftersom Playwright-Chromium saknas.

## Vanlig radbrytning i anteckningar · 9 december 2026

GUI-versionen är 1.7.6. Anteckningskortets tidigare skrivlinjeutseende är
återställt. Enter infogar nu en sparad ny rad med samma 26 px radavstånd;
Shift+Enter behåller webbläsarens mjuka radbrytning. Browserprovet skickar Enter
och kontrollerar att texten blir två rader.

## Spelardesk från rollpersonslistan · 9 december 2026

GUI-versionen är 1.7.7. Val av sparad rollperson och knappen **Öppna skrivbord**
öppnar spelarens skrivbord. Ändringar i formulär sparas automatiskt efter
fältändring; kort och lång vila ligger nu direkt på personkortet, med Hit Dice
val för kort vila. Sidopanelens vilakontroller är borttagna.

Syntaxkontroll, `git diff --check` och 27/27 riktade rollperson-/GUI-kontraktstester
passerar. `npm test` är 278/279 med det kända felet i platsgeneratortestet för
inaktuella `epic`/`bell`-ID:n. Browserprovet kunde inte starta eftersom
Playwright-Chromium saknas; de nya klick- och vilaflödena är därför ännu inte
visuellt körverifierade.

## Porträtt i rollpersons-JSON · 9 december 2026

GUI-versionen är 1.7.8. Rollpersonsredigeraren kan ta emot bildfiler och skalar
porträtt till högst 600 px längsta sidan. Bilden blir JPEG med vit bakgrund och
kvalitet som justeras vid behov för att hålla den inbäddade datan under cirka
112 kB. Porträttet sparas i rollpersonsmodellen, visas på personkortet och följer
med delning och JSON-export. Om den komprimerade länken blir längre än gränsen
visar delningsflödet JSON-nedladdningen; exporten har en total gräns på 300 kB.
Äldre delningsformat v1–v4 importeras fortsatt; formatet är nu v5.

Modulerna är character model v5, transfer v5 och player desk projection v4.
SRD rules v2, records v4, samt generatorer NPC 0.11.0, scenario text V19 och
PlaceEngine 0.3 är oförändrade. 20 riktade modell-, blad-, skrivbords- och transferprov passerar.
`npm test` passerar 281/282; det kvarvarande kända platsgeneratorstestet använder
avvecklade `epic`/`bell`-ID:n. `npm run test:portal` kan inte starta då
Playwright-Chromium saknas. Browserprovet har utökats för uppladdning, skalning,
porträtt på skrivbordskort och JSON-export men kunde inte köras här. Ingen push,
merge eller Pages-publicering har gjorts.


## Stanna kvar i rollpersonsredigeraren · 10 december 2026

GUI-versionen är 1.7.9. Autosparning efter en paus i tangentinmatningen sparar
nu utan att lämna redigeraren. Skrivbordet öppnas när användaren väljer
**Öppna skrivbord**. Browserprovet täcker långsam tangentinmatning med pauser
längre än autosparningsfördröjningen.

Syntaxkontroll, `git diff --check` och 23 riktade modell-/GUI-kontrakttester
passerar. `npm test` är 281/282; kvar är det kända platsgeneratorstestet med
`epic`/`bell`. Det långsamma browserprovet lades till men kunde inte köras då
Playwright-Chromium saknas.

## Återställ touchgest efter avbrott · 10 december 2026

GUI-versionen är 1.8.0. Pinch kräver två aktiva touchpekare. En ny primär
pekare återställer eventuell gammal gest; pointerup, pointercancel och tappad
pekarfångst fångas globalt. Flikbyte/blur rensar också gesttillståndet.
Browserprovet simulerar en kvarlämnad pekare följd av en en-fingerdragning,
verifierar att zoomnivån inte ändras och kontrollerar att en riktig tvåpekars
pinch fortfarande zoomar.

Syntaxkontroll, `git diff --check` och 3/3 GUI-kontrakttester passerar. Hela
`npm test` är 281/282 med det kända platsgeneratorfelet (`epic`/`bell`). Det
nya browserprovet kunde inte köras då Playwright-Chromium saknas.


## Integration av spelarportal och skrivbordsfixar · 10 december 2026

Den godkända ändringen från `34c40edb5abc1a7702dc4f3054d0d6ad46f1527e`
är integrerad i main via PR #15. Slutlig merge-commit:
`e902bd836119199ccfdc9f6beb716a50d7162e4b`. Den befintliga V20-filen och
V20-innehållet har inte ändrats. GUI_CONTRACT.md beskriver nu GUI 1.8.0.

Efter browserkontroll korrigerades tre portal-/skrivbordsdetaljer: Enter i
anteckningar skapar en faktisk ny rad; importerad rollperson öppnar spelarvyn;
öppen detaljpanel uppdateras efter ändringar. Browserprovet fick robusta vänt-
och väljare utan fasta pauser.

Verifiering efter integration: `USE_SPARTICUZ=1 npm run test:portal` passerar i
Chromium. 30/30 riktade karaktärs- och GUI-kontrakttester passerar.
`npm test` passerar 281/282; det enda kvarvarande felet är det kända
`place-generator-integration.test.js` med avvecklade `epic`/`bell`-ID:n.
`USE_SPARTICUZ=1 npm run test:gui` har ett känt fel i kontrollen av zoomankare
under muspekaren.

Pages-workflow #9 misslyckades vid artifact/deploy-steget. En ny, separat
`workflow_dispatch` (#10, run `48567678867`) publicerade merge-commiten med
success och ett Pages-artifact. Den publicerade sidan
https://kasslerpuppen.github.io/aventyrsbordet/ öppnades och appens skrivbord
renderades.


## Temalänk för QR-koder · 10 december 2026

Main stöder engångsval av utseende via `?theme=minusia` eller
`?theme=miriel`. Ett giltigt tema från länken går före
ett tidigare lokalt val, sparas på mottagarens enhet och tas sedan bort ur URL:en;
andra parametrar, exempelvis `view=player`, behålls. Regressionen i
`tests/browser/character-portal.mjs` verifierar override, valt Minusia-utseende,
lokal lagring, query-städning och frihet från browserfel.

`USE_SPARTICUZ=1 npm run test:portal` passerar och GUI-kontrakttesterna passerar
3/3. `npm test` är 281/282 med det kända testfelet för utfasade `epic`/`bell`
ID:n. Två QR-koder för Minusia och Míriel är skapade och payloaden avkodad för
att verifiera exakt länk. PR #16 är mergad i `70b46c822fcda18ad87c6c6996a53288c2d0faf8`.
Pages-körning #12 (`48572400844`) avslutades med success. Båda QR-länkarna
öppnades live och visade rätt tema.


## Rollformulär: XP, ursprung och PHB 2024 · 10 december 2026

Karaktärsgrenen `feature/character-portal` sammanfogades först med aktuell
`origin/main` (`d28422c`), som då innehöll 40 nyare main-commits. Den
senaste main-arbetsytan, kampanj- och V19-generatorn, QR-teman, rollpersonskort,
utrustningsposter, viloflöden och delningshantering är bevarade. Sammanfogningen
lägger till rollpersonens XP-styrda nivå 1–20, reversibel nedlevling,
klassens begränsade färdighetsval och nivåval, PHB 2024:s arter och bakgrunder,
bakgrundens egenskapsval/feat samt automatisk beräkning av regelstyrda värden.
Artens egenskapstext kan redigeras som fritext. Sparformat v3 och
delningsformat v6 är nya; gamla rollpersoner/delningar stöds inte enligt
användarens besked att inga gamla karaktärer finns.

Karaktärsmodellen, regler, progression, advancement, origin, formulär, poster,
lagring och transfer är fortsatt separata versionerade moduler. Använda
generatorer: NPC 0.11.0, scenariotext V19 och PlaceEngine 0.3. GUI är 1.9.0.

PR #17 sammanfogades i `main` med commit
`6a2617e0e1e8e4852a64f7cd0138c3b0317c3d1b`, ovanpå main `d28422c`.
PR #15 (`e902bd836119199ccfdc9f6beb716a50d7162e4b`) är den tidigare
basintegrationen för rollpersonsskrivbordet.

Efter merge passerar `npm test` (283/283), `USE_SPARTICUZ=1 npm run test:portal`
och `USE_SPARTICUZ=1 npm run test:gui` i Chromium. GUI-provet upptäckte ett instabilt
dragtest som ibland startade över en knapp. Testet
ändrades att dra från kortets etikett i PR #18, som mergades i
`5260e169fdf7e9ef28722736108c598ca1255d12`. Samtliga tre testkommandon
passerade igen på denna slutliga main. PR #7 är en äldre, separat portal-PR
och innehåller inte det här arbetet. PR #17:s merge ändrade `dist` och startade
automatiskt Pages-workflow #13; körningen avslutades med success. Ingen manuell
Pages-publicering eller separat `workflow_dispatch` gjordes.

## Skapa först, namnge när det passar · 11 december 2026

Arbetet ligger på `codex/remove-name-blockers`, baserad på verifierad GitHub-main
och lokal `origin/main` SHA `a0353147992b923de3f38e940b523fd266502c7f`.
Skapa/Lägg till skapar nu direkt med redigerbara standardnamn. ID:n och länkar
är oberoende av namn; tomma namn normaliseras vid sparning. Namnkrav togs bort
från kampanjstart, strukturmeny, personformulär, scenens platslänk,
skrivbordets materialknappar, anteckningar, inventarie, resurs-/förmåge-/besvärjelseposter,
rollpersoner och valda feats. Generatorernas innehållsval, inventariekvantiteter,
resursvärden och andra nödvändiga innehållsval valideras fortsatt.

Gemensam namngivning finns i `dist/resource-names.js` v1. GUI är 1.10.0;
character model v7, rules v9, records v5 och advancement v3. Separata generatorer
i bruk är NPC 0.11.0, scenariotext V19 och PlaceEngine 0.3. Principen är dokumenterad
i `AGENTS.md` och `GUI_CONTRACT.md`.

`npm test` passerar 286/286. `USE_SPARTICUZ=1 npm run test:portal` passerar med
Chromium: standardnamngiven kampanj, kampanjbyte/namnbyte, scen och länkad plats,
ID-/länkintegritet, skrivbordsmedia och anteckningars sparning/återöppning samt
portalflöden. `USE_SPARTICUZ=1 npm run test:gui` passerar generatorerna,
äventyrssparning/återöppning, tärningsbrickan och formatet Beskyddaren.
Ändringarna är lokalt committade. En fristående HTML-preview har byggts från
leveranscommitten och öppnats/klicktestats i Chromium för kampanj-, kampanjbyte-
och scenflöde utan namnkrav. Ingen push, merge eller Pages-publicering.
