# Projektstatus · Äventyrsbordet

## Översiktsredigering, scenlinjer och centrering · 12 december 2026

Lokal gren `codex/overview-sidebar-edit` från `19099a5`, med main `65da49b`
integrerad. GUI 1.30.0 tar bort självrefererande Öppna/Redigera från
äventyrsöversiktens kort. Äventyrs- och scenöversikt öppnar sidopanel vid klick;
där finns Redigera för rätt äventyr/scen. Scenöversikten kan även aktiveras med
tangentbord och behåller sin knapplösa innehållsyta.

Linjer går från scenöversikten till scenens framlagda innehållskort. Undanlagda
eller raderade kort får inga kvarvarande linjer; dragning, zoom och textändring
uppdaterar geometri. Kopplingarna härleds från visat innehåll och dubbellagras inte.
Alla skrivbordsbyten centrerar innehållet, även återgång via historik och öppning
från biblioteket. Formulär/listor börjar överst vid sidbyte. Mynt, anteckningar
och andra uppdateringar i samma vy behåller utsnittet.

Verifiering: 361 Node-tester; Chromium provar båda översikternas sidopaneler och
redigeringsmål, scenlinjer före/efter radering/omladdning samt centrering med
avlägset placerade kort. GUI, portal och kortvyer/touch inklusive mynt utan
omfokusering provas också. Generatorer är oförändrade: NPC 0.11.0, textmotor V19
och PlaceEngine 0.3. Modeller och spar-/delningsformat är oförändrade.
Preview byggs från exakt lokal commit. Ingen push, main-merge eller publicering.

## Scenens innehållsöversikt och korta knapptexter · 12 december 2026

Användaren korrigerade föregående önskemål: inne i en scen ska dess eget spelstöd
visas, inte äventyrets bakgrund. Lokal gren `codex/scene-content-overview` från
`d3f5f59`; integrerad main är fortsatt `65da49b`. GUI 1.29.0 projicerar scenens
fulla uppläsning, insatser, möjliga vägar, speltid, alternativ öppning/uppdrag,
ledtrådar/spelledarstöd och utfall till en översikt utan knappar eller navigering.
`scene-overview.js` 1.0.0 skiljer denna projektion/presentation från sparade
scenfält. Ändringar i scenens anteckningskort uppdaterar översikten direkt.
Ny översikt placeras utan att täcka redan sparade kort; befintliga positioner
bevaras. Spar-/delningsformat och källdata är oförändrade.

Nya kortknappar heter endast Öppna och Redigera, även på kampanjkort.
Verifiering: 361 Node-tester; Chromium-flöden kontrollerar sceninnehåll,
knapplöshet, frånvaro av äventyrets bakgrund, redigering och återöppning samt
kortens knapptexter. Bild-/namnflöden, bibliotek, GUI, portal och kortvyer/touch
provas också. Generatorerna är oförändrade: NPC 0.11.0, textmotor V19 och
PlaceEngine 0.3. Preview byggs från exakt lokal commit. Ingen push, merge till
main eller Pages-publicering är beställd.

## Bibliotek, bildklick och scenöversikt · 12 december 2026

Lokal gren `codex/library-scene-navigation` från granskad `da5a789`, med main
`65da49b` som integrerad bas. GUI 1.28.0 delar filvalsknapparnas färger/ram med
sekundärknappar. Klick på förhandsbild i kort eller sidopanel öppnar större
bild; den extra förstora-knappen är borttagen. Öppna och Redigera ligger ihop
på kampanj-, akt-, äventyrs- och scenkort samt äventyrsöversikten.

Scenens skrivbord visar äventyrets bakgrundsöversikt, eller äventyrskortet om
bakgrund saknas. Scenens eget kort filtreras bort även från gamla layoutplaceringar.
Bibliotekets bilder, kartor och stridskartmallar kan raderas med bekräftelse.
`library-materials.js` 1.0.0 städar scen-/layoutreferenser, bevarar orelaterade
poster och sparade striders kartkopior. Karteditor 1.6.0 återanvänder logiken;
vid sparfel återställs tidigare data. Spar-/delningsformat är oförändrade.

Verifiering: 359 Node-tester; Chromium-flöden för scenöversikt/självplacering,
redigering, bildförstoring, filknappens färg/ram samt radering/avbrytning,
referensstädning och omladdning. Spelarportal, kortvyer/touch, bild-/namnflöden
samt bred GUI-regression körs också. Generatorerna är oförändrade: NPC 0.11.0,
scenariotext V19 och PlaceEngine 0.3. Preview byggs från exakt lokal commit;
ingen push, merge till main eller Pages-publicering är beställd.

## Kortnamn, bilduppladdning, öppna-knappar och ren start · 12 december 2026

Lokal gren `codex/card-names-images-open` från granskad `5a68bd9`; verifierad
main är fortsatt `65da49b`. Alla tidigare utrustnings-/HP- och kortvyerättningar
är bevarade. GUI 1.27.0: stridsnamn redigeras direkt på kort, även hopfällt,
med samma identitet och plan-/scenkoppling. Scen, äventyr och akt har öppna-knapp
på kortet; kampanjkort har fortsatt Öppna kampanj.

Bildkortets sidopanel har Ladda upp bild, förhandsvisning och större visning.
Bildväljaren kan skapa ett bildkort utan namnkrav. `desk-image.js` och
`desk-card-name.js` 1.0.0 separerar bildkontrakt/inläsning respektive namnbeteende.
Inbäddade bilddata använder `aventyrsbordet.desk-image` v1 och sparas på posten;
för stora/ogiltiga bilder och fullt lokalt lagringsutrymme visas som fel utan att
ersätta tidigare bild. Bibliotek och scenens bildval visar faktiskt sparade poster.

Den gamla exempelkampanjens statiska kort, sidopanel, kart-/scenöverlägg,
exempelbibliotek, GUI-specialfall och äldre demo-inläsning är borttagna ur aktiv
kod och start-HTML. Ingen exempeltext visas innan JavaScript startar. Sparade
användarkampanjer bevaras; ingen rensning av användardata görs.

Verifiering: 357/357 Node-tester; Chromium-flöden för namn/ID/länkar, öppna-knappar,
uppladdning/komprimering/omladdning, ogiltig fil och lagringsfel samt start utan
JavaScript. Kortvyer/anteckningar/touch, spelarportal och GUI-regression körs också.
Generatorerna är oförändrade: NPC 0.11.0, scenariotext V19 och PlaceEngine 0.3.
Preview byggs från exakt lokal leveranscommit. Ingen fjärruppladdning, merge till
main eller Pages-publicering är beställd.

## Kortvyer, anteckningar, stridsattacker och touch · 12 december 2026

Lokal gren `codex/desk-cards-notes-combat` bygger vidare på `b80aec0` med
utrustningens HP-rättningar och integrerad main `65da49b`. GUI 1.26.0 visar
spelledaranteckningens inledande etikett som rubrik, hela texten på kortet och
radlinjer med samma pitch som textens blocklayout. Direktredigering bevarar
kopplingen till scenfältet. 125-teckensklippningen används inte för anteckningar.

Plusmenyn öppnar befintligt material för att lägga fram kort; nya resurser skapas
via en separat uttrycklig åtgärd i väljaren. Spelarens skrivbord kan ha flera
inventarie- och magikort. `desk-card-views.js` lagrar kortreferenser/urval i
layoutens `cardViews` v1, med eget namn och föremålsurval samt besvärjelsedropdown.
Mängder och magi finns kvar på samma rollperson. Grundkort och äldre layouter
bevaras. `desk-notes.js`, `purse-card-ui.js` och
`combat-participant-actions.js` håller anteckningstolkning, tillfälliga börsreglage
respektive attacknormalisering separata från GUI:t och rollpersonens sparmodell.

Stridsnormalisering hämtar en saknad/tom deltagarattacklista från dess sparade
statblock och känner igen träff-/skadefältens alternativa namn. Mynt- och
inventarieändringar omfokuserar inte skrivbordet. Börsreglagen stängs när kortet
avmarkeras, medan valt ändringsbelopp bevaras under användning.

Verifiering: 354 Node-tester; Chromium-flöden för nya kort/anteckningar/attacker/
touch, spelarportal, GUI och utrustning. Touchflödet provar 1024×768 med touch,
inte en fysisk iPad/Safari. Gamla sparade och nygenererade strider provas; anteckningar
provas med 1, 2, 7 och 30 rader, långa mjuka radbrytningar, tomrader och Enter.
Generatorerna är oförändrade: NPC 0.11.0, textmotor V19, PlaceEngine 0.3 och
repots namngenerator; inga nya generatorinbäddningar. Preview byggs från exakt
lokal commit. Ingen push, merge till main eller Pages-publicering.

Fjärruppladdning, PR och merge ska efter användarens godkännande göras via den
befintliga GitHub-anslutningen; inte terminalens git push eller ny inloggning.
GitHub-filer ska jämföras med lokalt testad kod före merge.

## Utrustningsrättning uppdaterad mot ny main · 11 december 2026

`codex/equipment-derived-hp` har integrerat verifierad `origin/main`
`65da49b73f722159a8f8e5756e37a6b5262ab66a` lokalt. Nya stridsupplägg,
separata spelomgångar, rollpersonsurval och mötesscener från PR #32 är bevarade,
liksom CON/HP-, vilo-, initiativ- och visningsrättningarna i `1d46663`.
Efter integration passerar `npm test` 351/351, `test:character-items` i Chromium
samt diffkontroller. Preview byggs från integrationscommitten. Ingen push,
merge till main eller Pages-publicering.

## Stridsflöden och scenbundna upplägg · 11 december 2026

PR #32 integrerades i `main` som merge-commit
`7aa0d1c6f5e727afd72b601a1038a2adc29263fb`, byggd ovanpå verifierad main
`9a930e930e62626758bfaa2674ac96651993703a`. Slutträdet matchar den granskade
arbetsversionen. Stridssidan är en skapa-sida med två primära val:
**Förbered strid** och **Skapa oväntat möte**. Kartor skapas under **Skapa** eller
väljs/skapas i stridsförberedelsen; stridssidan har ingen separat kartgenväg. Den
globala listan över kampanjens alla strider är borttagen.

`combat-plan.js` 1.0.0 sparar ett upplägg separat. Start från upplägget skapar en
ny `combat-session.js` 1.2.0-spelomgång med länk till upplägget och nytt initiativ;
HP, tillstånd och turordning under spel ändrar inte förberedelsen. Snabbmöte
visas först för granskning och startar sedan direkt som en egen stridssession.
`encounter-generator.js` UI 2.1.0 låter välja deltagande rollpersoner; alla är
förvalda. Valet styr både svårighetsbudgeten och rollpersonerna som tas med in i
den startade sessionen. Om valet ändras efter generering behöver mötet skapas om.
Granskningen av slumpmöten visade att tre oberoende delar slogs ihop till en
situationstext: en typkrok, ett motståndarmotiv och en miljöscen. En av
humanoidkrokarna nämnde en folkmassa oavsett vald miljö. `encounter-stories.js`
2.2.0 använder nu ett sammanhållet scenkort per generering, med situation, mål,
terräng, konfliktutlösare och följd från samma kort. Motståndarens beteende hålls
separat. Varje miljö har nu sexton scener med fler slags mål och hinder;
skogsstugan behåller lägre slumpvikt. En matris med 1 120 genereringar
(14 motståndartyper × 4 miljöer × 20 frön) gav 16 unika scen-/målsignaturer per
miljö, noll miljöfel och 11 stugutfall av 280 skogsmöten (3,93 %).
Upplägg och sessioner visas på det skrivbord där de skapades och kan öppnas eller
raderas därifrån. Att radera ett upplägg lämnar redan startade sessioner kvar.
Äldre combat-session v1.0.0 och v1.1.0 läses vidare.

GUI-kontraktet är 1.25.0. Efter integration passerade riktade Node-tester
(mötesmotor 11/11 och stridssidekontrakt 1/1), syntaxkontroller samt
`git diff --check` på `main`. Playwrights Chromium-binär saknas, så det lokala
automatiserade webbläsarflödet kunde inte startas. Den publicerade Pages-sidan
kontrollerades däremot i webbläsare: stridssidan och rollpersonsurvalet i
snabbmötet laddade. Deploy-jobb #25 lyckades för merge-committen:
https://github.com/Kasslerpuppen/aventyrsbordet/actions/runs/48886927798
Publicerad version: https://kasslerpuppen.github.io/aventyrsbordet/

Uppdaterad 11 december 2026.

## Utrustningens CON och härledda värden · 11 december 2026

Lokal gren `codex/equipment-derived-hp` från aktuell main
`9a930e930e62626758bfaa2674ac96651993703a`. Hälsans amulett och egna CON-effekter
påverkar nu automatiskt max-HP på samtliga nivåer; avtagning återställer värdet.
Formuläret bevarar redan förlorade HP vid ändringen. Grundegenskaper ändras inte.
Granskningen rättade också effektiv CON vid kort vila, DEX och Luckstone vid
initiativ, egenskapssiffror i formuläret och effektiv spell save DC i stridens
besvärjelsebeskrivningar. Manuella HP/initiativ förblir manuella.

Moduler: items 1.2.0, progression v10, rest 1.1.0; effekt-/spar-/delningsformat
oförändrade. Generatorerna är oförändrade. `npm test` passerar 350/350 och
Chromium-provet `test:character-items` passerar inklusive amulettens HP,
attunement/avtagning samt befintlig rustning, sköld, vapen, sparning och strid.
Fristående preview byggs från lokal commit. Ingen push, merge eller publicering.

## Magiska föremål och utrustningseffekter · 11 december 2026

Arbetet sker på `codex/magic-items-effects`. Feature-bascommiten `64ae37f`
byggde på verifierad GitHub-main `ad082b8`; main uppdaterades därefter till
`707ef4b` och integrerades lokalt i `03d56de`. GitHub-main uppdaterades sedan till
`6e5fffe` och slogs lokalt ihop i `ffe945f` före denna UI-fix.
Utrustningsraderna hade tidigare ingen tydlig bär-/användningsåtgärd och deras
avancerade kontroller pressades in i en enda kolumn. UI:t visar nu en direkt
`Bärs`- eller `Används i strid`-växel och håller effekt-/inställningsformuläret
utfällbart. Den gamla tomma fritextrutan är borttagen
från formuläret (sparad äldre text bevaras), SRD-katalogen ligger i gruppen Magi,
och kategorier utan föremål döljs. Varje post är en kompakt fullbreddsrad som
öppnar detaljerna först vid redigering. Varje kategori har en egen plusknapp och
varje rad en synlig X-knapp; ytterligare listor skapas vid behov från en hopfällbar
kontroll under listorna. Enter sparar rollformuläret utan att lämna det; navigering
till spelarens skrivbord sker bara via en uttrycklig åtgärd.

`character-items.js` v1.1.0 behåller SRD 5.2.1-katalog och effektmodell
(`character-equipment-effects-v1.0.0`) separerade. Buren inventarierustning och
sköld styr AC; avtagning återgår till rätt grundvärde. AC-formuläret skiljer
mellan manuellt grundvärde och effektivt värde. Ägande, utrustning och attunement
är separata. Attunementgräns, inkompatibel utrustning och kombinationsregler
valideras gemensamt; samma effektiva projektion används i rollblad, spelardesk och
strid. Grundvärden skrivs inte över av bonusar.

GUI 1.21.0. Delningsformat v10 kan läsa v6–v9; lokalt sparformat v5 läser v3–v4.
GUI-kontraktet dokumenterar AC-kopplingen, katalogen under Magi och kompakta
kategorilistor med lokala tilläggs- och borttagningskontroller. Regressionen provar
20 föremål och synlig radborttagning i webbläsaren. Inventariekortet samlar Mat och
Drycker i standardvyn när sådana poster finns; övriga kategorier väljs separat.
Webbläsarflödet täcker utrustning/avrustning, magisk tung rustning med positiv och
negativ DEX, sköld, vapen, attunement, sparning/återöppning, smal layout och
överensstämmande värden i strid. Inkommande skada tillämpar inte ännu resistenser
automatiskt; effektbeskrivningar som kräver aktivering visas men simuleras inte.
Ingen Pages-publicering görs för den här uppgiften.

## Sammanhållen strid och varelsepaket · 11 december 2026

PR #28 integrerades i `main` som merge-commit
`79edf2766a4b9417a14d98e2ca457fd908ebba01`. Dess innehållsträd är samma som
lokalt verifierade trädet. Stridskartmodell v2, kartvy 1.4.0, editor 1.5.0,
token-/rutnätsstöd, vatten-/vägglager, stridssession v1.1.0 och skrivbordskoppling
från tidigare stridsarbete är bevarade. Stridsförberedelsen har en ingång;
slumpmöte är ett val inne i förberedelsen. Kort erbjuder `Redigera` och `Starta`,
medan `Spara strid` sparar och återgår till ursprungsskrivbordet. Kartor skapas,
kopplas, sparas och återöppnas därifrån. Äventyr och scener visar sina strider
efter omladdning.

Det inbyggda stridsregistret har utökats från 14 ofullständiga poster (4 fulla
profiler) till 322 fullständiga varelser ur SRD 5.2.1 / D&D 2024. Separata
versioner: `creature-statblocks.js` 2.0.0, datamängd 1.1.0 och
`creature-registry.js` 1.2.0. Källa, datamängdsversion och regelversion följer
profilerna. CC BY 4.0-attribution och licenslänk visas i stridsförberedelsen.
Detta är SRD:s publicerade urval, inte hela Monster Manual. `custom-creature.js`
1.0.0 skapar profiler med användarvald källa/regelversion. `creature-pack.js`
1.0.0 importerar fullständiga profiler ur det versionsmärkta
`aventyrsbordet.creature-pack` v1.0.0; profiler sparas per kampanj. Bokdata hämtas
inte automatiskt från D&D Beyond. Tarrasque är manuellt valbar, men slumpmöten
fortsätter följa XP-budgeten.

Efter merge passerar `npm test` 336/336. Chromium-proven `test:encounter-flow`,
`test:portal`, `test:gui` och `test:npc-statblocks` samt `git diff --check`
passerar. Previewn byggdes från exakt lokal kodcommit
`8a128558c9bf4201a6c7190494568f0488962a68` och klicktestades som fristående HTML;
GitHub-branchens motsvarande featurecommit
`eb49f9df2e86ef6c030f68af529f94f6ec6d6f60` har identiskt Git-träd. Pages-deploy
#22 (`48819927902`) för mergecommiten slutfördes med `success`. Den publicerade
sidan på https://kasslerpuppen.github.io/aventyrsbordet/ öppnades och verifierades:
Äventyrsbordet laddade och stridsförberedelsen visade 322 SRD-profiler och
licensinformationen.

## Artval och rasbundna följder · 11 december 2026

På `codex/elf-lineage-choices`, skapad från aktuell `main` och `origin/main`,
båda `fe46f54d8353a9ccf6c0d59da814bd0ae837edef`. Granskningen fann att härkomst
och rasförmågor i formuläret var fritext; samma mönster dolde fasta val för
gnom, tiefling, drakfödd, goliat och människa samt aasimarens nivå 3-val.

Nytt `character-species.js` v1 innehåller PHB 2024-artval separat från formulär,
karaktärsmodell och progression. Alvlinje, gnomlinje, tiefling-arv, draktyp,
goliatens jätteförfader och mänskliga skill/Origin feat-val visas i artstyrda
listor. Spellcasting ability, utbytbar High Elf-cantrip, tiefling-storlek,
drakföddens andningsform och aasimarens Celestial Revelation visas när de är
relevanta. Val och nivåbundna artbesvärjelser sparas och visas även på
rollpersonens skrivbord. Träning, hastighet, storlek, dwarfens extra HP samt
Alert/Tough från human Versatile-val påverkar beräkningar. Regler som kräver
fördel/nackdel, aktiva användningar eller val vid varje aktivering visas som
tydliga egenskapsvillkor; de är inte simulerade i tärnings-/resurssystemet.
Fältet för artanteckningar är nu bara för egna tillägg; äldre sparad text bevaras.

Karaktärsmodell v9, progression v8, species v1, GUI 1.12.0 och delningsformat
v8 (inläsning av v6/v7 stöds); lokalt sparformat förblir v3. Artvalens regressioner
täcker listor, följder, XP-upplåsning och lokal sparning/återöppning. `npm test`
passerar 297/297. Previewn är byggd från lokal commit men inte klicktestad; den
automatiserade webbläsaren blockerar lokala `file://`-filer. PR #22 är nu
integrerad i `main` som merge-commit `089d5ebafe467bdb04d9db84ccb957ec810640b7`.
Det integrerade trädet är identiskt med den testade lokala trädbasen; efter
integration passerar `npm test` 297/297. Ingen Pages-publicering gjordes för
den här ändringen.

## Artbesvärjelser på rollpersonens skrivbord · 11 december 2026

Arbetet utvecklades på `codex/high-elf-spells` från verifierad GitHub-`main`
och lokal `origin/main`, båda `80e12206102192f98e069ff8db1d90ab4947806a`.
High Elf-cantrip beräknades och sparades, men tappades eftersom skrivbordets
kortprojektion bara tog med manuella `spellEntries`. Artbesvärjelser projiceras
nu som separata, regelhärledda besvärjelsekort utan att gå genom hanteringen för
spårade användningar. Byte av artval uppdaterar listan; omladdning behåller valen.

Granskningen hittade också att High Elf utan valt cantrip visade en dold default
(Prestidigitation), och att Aasimarens fasta Light-cantrip fanns i egenskapstext
men saknades i besvärjelsedata. Inget valt cantrip ger nu ingen cantrip, Aasimar
ger Light med Charisma och fasta artföljder visas även när det saknas ett
nivåbundet val. GUI är 1.12.1. Regressionen täcker artbesvärjelser för alla
konfigurerade härkomstlinjer; browserprovet byter High Elf till Drow, verifierar
att gammal cantrip tas bort och bekräftar sparning/återöppning samt Aasimarens
Light/Charisma. PR #23 integrerades först som `901eeaabfe6e1a414020fd20d30ce298c6dc508a`.
Browserkontrollen efter merge upptäckte att den härledda Spell-kortåtgärden
fortfarande gick via vanlig resursförbrukning; PR #24 lade till skrivskyddat
kortbeteende och integrerades som `1ee81e281b8baaef56696d1f9f19dbad8f267ff1`.
Efter PR #24 passerar `npm test` 299/299 och `USE_SPARTICUZ=1 npm run
test:portal` i Chromium, inklusive kontroll att artbesvärjelser saknar
förbrukningsknapp. Ingen Pages-publicering gjordes.

## Genererade NPC-statblock · 11 december 2026

Arbetet sker på `codex/npc-statblocks-default`, baserad på verifierad GitHub-
`main` och lokal `origin/main`, båda SHA
`64885a856d26bbfe856d20083cc54ffbefbea96a`. Genererade NPC:er får nu statblock
som standard i person-, äventyrs- och platsgeneratorerna. Kampanjbryggan bevarar
regeldata och berättelseroll i redigerbara personkort; platsers personal sparas
som länkade Person-kort. Statblock visas i generatorförhandsvisning, personkort
och personredigering. Regeldata, generatorer/brygga och presentation är separata.
NPC 0.11.0:s befintliga profiler `guard`, `scout` och `duelist` återanvänds.

Regressioner täcker fristående NPC, båda äventyrsvägarna, plats-/verksamhetspersonal,
äldre NPC- och rollfabriker samt sparning/redigering/återöppning i Chromium.
`npm test` passerar 293/293; `USE_SPARTICUZ=1 npm run test:gui`,
`test:portal` och `test:npc-statblocks` passerar i Chromium utan sidfel.
PR #20 integrerades i `main` 11 december 2026 som merge-commit
`0d590806b67e8f2df1fd468569a608f583b035cb`. Merge-trädet är identiskt med den
testade lokala leveranscommitten. Samma fyra testkommandon passerade efter merge.
GitHub Pages-workflow #15 slutfördes med `success`; den publicerade webbplatsen
öppnades och NPC-generatorn visade statblock. Inga ytterligare kodändringar
återstår för denna uppgift.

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
Chromium saknas och nedladdningen från CDN nekades (HTTP 403).

## Zoom, nya utseenden och äventyrstext · 9 december 2026

GUI-versionen är 1.6.0. Desktopzoom med Ctrl+mushjul och zoomknapparna behåller
punkten under den senast använda muspositionen. Utseendena Míriel och Minusia
har egna färgval och separata utbytbara bakgrundsbilder som sparas lokalt.
Míriel använder sin förinställda bild höjdpassad och centrerad i sidled;
Minusia använder sin bild breddpassad och toppjusterad. Bilder komprimeras med
canvas till JPEG enligt GUI:ts lokala bildhantering. Äventyrsbakgrundens
brödtext flödar i tre spalter på bred skärm, två på mellanstor och en på smal.
Browserprovet innehåller kontroller för zoomankare, temafärger, bildbyte,
bildpassning och spaltlayout. Syntax och GUI-kontrakt passerar; `npm test`
passerar 250/251 med samma kända testfel för inaktuella `epic`/`bell`-ID:n.
Browserprovet kunde inte starta eftersom Playwright-Chromium saknas; CDN-
nedladdningen nekades med HTTP 403.

## Rollperson och spelarportal · 9 december 2026

Arbetet ligger på den nya grenen `feature/character-workspace-portal`, baserad
på den uttryckligen valda skrivbordscommiten `00932076869c4c74ad00ee0afa47d635d026af31`
(GUI 1.6.0). Fliken Skrivbord och `?view=player` öppnar båda GUI:ts kampanjcanvas.
Spelarportalen begränsar canvasen till spelarens enda vanliga `Person`-kort; ingen
separat rollpersonsbräda eller specialklass/kortstil används. Kortets sidopanel
visar attacker, resurser, utrustning och besvärjelser, använder befintlig
tärningsbricka och öppnar redigeringsformuläret. Browserprovet verifierar att
kortet går att flytta på båda skrivborden och att Skrivbord-fliken inte renderar
en parallell bräda. Utan en lokal kampanj används samma canvas med en isolerad
personarbetsyta; ingen provkampanj skapas.

Modulerna är separerade: `character-model.js` (modell v2), `character-rules.js`
(SRD 5.2.1), `weapon-catalog.js` (v1), `character-attacks.js`,
`character-records.js` (v1), `character-sheet.js` (formulär/UI),
`portal-store.js` (lokal lagring), `character-transfer.js` (delningsformat v4)
och `character-ui.js` (import/delning). Spelledarblad och spelarblad sparas i
olika lokala nycklar (`aventyrsbordet-character-desk-v2` respektive
`aventyrsbordet-player-portal-v2`). Länkdelning använder gzip i URL-fragment;
JSON är reserv. Import visar ändringar, ursprungsrevision och versionskonflikt
innan sparning. Föråldrade exporter version 1–3 läses och normaliseras.

Strukturerade poster finns för vapen/attacker, resurser, förmågor, utrustning
och besvärjelser. Vapen kan väljas i katalogen eller skapas manuellt. Attackbonus,
skada och räckvidd visas och använder GUI:ts tärningsfunktion. Förmågeresurser
kan användas och återställas på kort/lång vila. SRD-datakatalogen innehåller nio
arter, tolv klasser och 38 vapen. Automatisk nivåprogression, klass-/artförmågor,
färdighetsbonusar, räddningsslag, AC-beräkning, full besvärjelselista och
besvärjelseplatsprogression är inte implementerade. Klasser, artfördelar,
underklasser, färdigheter och regelnoteringar fylls i manuellt. Bilddelning,
livesynk och kontrollövertagande är uppskjutna.

Tester på grenen: karaktärs-, transfer-, regel- och UI-modultester passerar;
`npm run test:portal` passerar i Chromium från tom lokal lagring (delad canvas,
ingen parallell bräda, kortdragning, strukturerad sidopanel/redigering,
SRD-attack, importlänk, separat spelarlagring och mobil).
Syntaxkontroll passerar. `npm test` passerar 270/271; det kvarvarande felet är
projektets kända `place-generator-integration.test.js`, som använder avvecklade
`epic`/`bell`-ID:n. Den äldre `npm run test:gui` kunde inte slutföras i Chromium:
dess första zoomankarkontroll fallerar i automatiseringen. Den nya portalkontrollen
använder däremot den aktuella skrivbordsversionen och passerar.

Ändringarna är lokalt committade före HTML-preview. Ingen push, merge eller
Pages-publicering har gjorts.

## Scenbundna spelledaranteckningar · 9 december 2026

GUI-versionen är 1.6.1. En scen med text i fältet Spelledaranteckning visar nu
ett separat anteckningsblad på scenens skrivbord. Bladet redigerar samma
`scene.notes`-fält och följer scenen; tomma fält ger inget blad. Fristående
`Anteckning`-kort går fortsatt att skapa från skrivbordets materialmeny.
Spelarportalen visar fortfarande endast rollpersonskortet. Ingen sparmigrering
krävs eftersom det scenbundna bladet härleds från befintlig scen-data.

Ändringen är lokal på `feature/character-workspace-portal`, baserad på den
uttryckligen valda skrivbordscommiten 0093207. `git diff --check` passerar.
Automatiska tester och webbläsarkontroll kördes inte för denna ändring.
Ingen push, merge eller Pages-publicering har gjorts.

## Míriel-kontrast och tom första start · 9 december 2026

GUI-versionen är 1.6.2. Generatorfönstret får Míriels ljusa ytfärg med mörk
text, så rubriker och hjälpetiketter inte hamnar mörkt på mörkt. Det hårdkodade
första proväventyret är borttaget; en ny installation börjar på kampanjlistan
utan kampanj. Befintliga lokala kampanjer och sparade äldre kampanjdata bevaras.

Ändringen är lokal på `feature/character-workspace-portal`. De ocommittade
portaländringar som fanns vid arbetets start blev under tiden committade som
`61c7bd5` (Use campaign canvas for character desk); de är bas för den här
ändringen. `git diff --check` passerar. Ingen automatisk test- eller
webbläsarkontroll kördes. Ingen push, merge eller Pages-publicering har gjorts.

## Rollpersonens canvas utan kampanj · 9 december 2026

GUI-versionen är 1.6.2.
Rollpersonens Skrivbord-flik och spelarportal använder den kanoniska kampanjcanvasen.
När ingen kampanj finns används en tillfällig, isolerad canvas med enbart Person-kortet;
den skapar ingen kampanj och sparar positionen i en separat lokal nyckel. Spelarvyn
kan inte lägga till kampanjmaterial. Den gamla fristående `playerDesk()`-renderaren
är borttagen. Strukturerad strid, resurser, utrustning, besvärjelser och vila finns
i canvasens sidopanel; redigering öppnas separat från kortet.

`npm run test:portal` passerar i Chromium från tom lokal lagring. Provet kontrollerar
kampanjcanvas via båda ingångarna, ingen parallell bräda, kortdragning, sidopanel,
tärningsknappar, redigering, delningsimport och separat portal-lagring. Ingen push,
merge eller Pages-publicering har gjorts.

## Visningstext på äventyrskort · 9 december 2026

GUI-versionen är 1.6.3. Äventyrskortets skrivbordssammanfattning hämtar nu
inledningen från äventyrsdatats bakgrund, med publik öppningstext och därefter
beskrivning som reserv. Den använder inte längre `note`, eftersom generator-
bryggan lagrar insatser och spelledarhemlighet där. Spelledaranteckningar finns
kvar i äventyrsredigeringen.

Ändringen är lokal på `feature/character-workspace-portal`. `git diff --check`
passerar. Automatiska tester och webbläsarkontroll kördes inte. Ingen push,
merge eller Pages-publicering har gjorts.

## Äventyrstext och Pages · 9 december 2026

UX-integrationen är mergad till `main` via PR #11. Integrationscommit:
`02bd5aef8748759f0be3eac3641475c6a38014e8`. Pages-workflowen för committen
slutfördes med resultatet `success`, och den publicerade webbplatsen öppnades.
Kontrollen visade att äldre sparade kampanjer kan ha `Insatser` och
`Spelledarhemlighet` kvar i bakgrundstexten efter en äldre migrering.

Uppföljningen är mergad via PR #12, mergecommit
`bf12b6aa4aba977c0470c77742c8e7f2fe422b93`. Modulen
`adventure-public-text.js` 1.0.0 återför privata stycken till
spelledaranteckningen och utesluter dem från bakgrundskort och
skrivbordssammanfattningar. Pages-workflow #8 slutfördes med `success`.
Den publicerade kampanjen verifierades på nytt; bakgrundskortet visar endast
offentlig text och saknar `Insatser` och `Spelledarhemlighet`.

Modulens regressionstester passerar. `npm test`: 273/274; enda felet är det
sedan tidigare kända integrationstestet med inaktuella format-ID:n `epic`/`bell`.
`npm run test:portal` kunde inte starta eftersom Playwright Chromium saknas.
Installationsförsöket blockerades av HTTP 403 vid Chromium-nedladdningen.

## Nästa steg

1. Granska den uppdaterade nedladdningsbara previewen.
2. Fortsätt regelautomation med räddningsslag och färdighetsbonusar.
3. Komplettera GUI-browserkontrollen när körbar Chromium finns tillgänglig.

GitHub Pages publicerar dist/ från main via .github/workflows/pages.yml.
Motorernas historiska kontrakt finns i ARCHITECTURE.md och DESIGN_RULES.md.

## Grenstädning · 6 december 2026

Fem avslutade PR-grenar borttagna: gui-implementation, scenario-place-business,
scenario-only-generator, publish-static-app och integrate-place-npc-generators.
PR #7 riktas nu mot main; portalgrenen är ännu inte uppdaterad mot main och
har mergekonflikter. Ingen produktkod ändrades vid städningen.
Kvar: main, feature/character-portal, codex/gui-browser-ci samt tre experiment:
experiment/miljo-motstand, experiment/npc-generator och experiment/platsgenerator.
Experimenten har egen historik och behålls tills deras innehåll bedömts.
Den nya rollformulärsprototypen har ingen separat publicerad GitHub-gren i
kontrollerad grenlista. Anta inte att dess arbete är sparat i portal- eller CI-grenen.

## Separat spelarvy · 9 december 2026

Aktiv lokal gren: `feature/separate-player-desk`, baserad på aktuell main
`f336c658956c6a338efbbbbcb207b35e170a04f8`. Spelarens portal använder samma
`#workspace`, skrivbordskort, dragning, zoom, fokus och tärningsbricka som
kampanjvyn, men får bara data från sin rollperson och egna anteckningar.
Rollpersonen injiceras inte i kampanjmaterial eller spelledarens kampanjsidor.
Kortprojektionen ligger i `character-desk-model.js` v1; spelarens kortlayout och
anteckningar sparas separat från kampanj- och rollpersonsregister.

Spelarvyn visar identitets-, attack-, inventory-, besvärjelse- och förmågekort.
Attack- och skadeknappar använder befintlig tärningsbricka. `Exportera JSON` finns
i rollpersonens verktygsrad. Återimport som är exporterad före den befintliga
versionen visar en uttrycklig fortsätt/ersätt-bekräftelse. SRD 5.2.1-reglernas
omfattning för rollformuläret är fortsatt manuell där inte befintliga
attack-/tärningsfunktioner räcker. Spelledarens framtida sätt att granska eller
välja rollpersoner utreds separat efter spelarvyn.

Verifierat: browserprovet `tests/browser/character-portal.mjs` passerar i Chromium;
13 riktade tester för kortprojektion, strukturer, transfer och portal passerar;
`git diff --check` passerar. Ingen push, merge eller Pages-publicering.

## Automatisk träningsbonus · 9 december 2026

GUI-versionen är 1.6.5. Träningsbonus räknas från rollpersonens totala nivå
enligt SRD 5.2.1, visas som skrivskyddat värde och används i attackbonusar.
Äldre lokala sparningar och delningar normaliseras från sin nivå; JSON-/länk-
formatet är fortsatt version 4. Modell- och regelmodulversionerna är nu v3
respektive v2.

Alla 23 karaktärstester passerar och `git diff --check` passerar. Fristående
previewen finns från denna ändring efter lokal commit. Visuell browserkontroll
är blockerad eftersom `/usr/bin/chromium` pekar på en saknad binär.

## Kampanjstart och lokal spelarvy · 9 december 2026

GUI-versionen är 1.6.6. När en vanlig webbapp öppnas utan kampanjer visas
kampanjlistan med dialogen för att skapa den första kampanjen. En tom delad
spelportal visar import-/skapaflödet i stället för en tom canvas. Rollpersonens
formulär och SL-kort har båda en knapp till spelarens skrivbord. Där visas den
sparade rollpersonens Person-kort och strukturerade attack-, inventarie-,
besvärjelse- och förmågekort på en isolerad canvas. Kampanjskrivbordet återtas
när användaren går tillbaka till kampanjsidor; rollpersonskort blandas inte in.
Spelarens egna anteckningar sparas separat från både kampanj och rollpersonsregister.
Skrivbordsknappen blockeras medan rollpersonen har osparade ändringar.

26 riktade karaktärs- och GUI-kontrakttester passerar. `npm run test:portal`
kunde inte starta då Playwrights Chromium-binär saknas. Ingen push, merge eller
Pages-publicering har gjorts.

## Användbara spelarkort och inventarie · 9 december 2026

GUI-versionen är 1.6.7. Míriels skrivbordspanel använder nu en ljus yta med mörk
text. Resurser projiceras som egna spelarens skrivbordskort. Förmågor och
resurser har knappen **Använd**; spellkort får en sådan knapp när besvärjelsen
kopplats till mana eller en spell slot, och varje användning förbrukar en enhet.
Cantrips visas som kostnadsfria. Inventariekort har plus/minus och ta bort;
föremål kan läggas till direkt i rollpersonens sidopanel. Kort och lång vila
ligger kvar i samma sidopanel under **Vila**.

`character-records.js` är v2 och spell records kan länkas till resurs-ID. Den
isolerade kortprojektionen är v2. Delningsformatet förblir v4 eftersom nya
postfält är valfria och äldre exporter normaliseras utan ändring. 23 riktade
karaktärs-, resurs-, kort- och transferprov passerar. Hela `npm test` ger
277/278; kvar är det redan kända platsgeneratorstestet med avvecklade
`epic`/`bell`-ID:n. `npm run test:portal` blockeras innan start eftersom
Playwrights Chromium-binär saknas. Ingen visuell browserkontroll, push, merge
eller Pages-publicering har gjorts.

## Inventariegrupper, återställning av kort och börs · 9 december 2026

GUI-versionen är 1.6.8. Inventariet visas nu som ett enda spelarens
skrivbordskort med poster grupperade efter kategori, till exempel Utrustning,
Mat, Kläder och Koger. Kategorin sparas per post; äldre utrustningsposter får
gruppen Utrustning vid inläsning. Antal och borttagning gäller en post i taget.
En separat Börs-bricka visar koppar, silver, elektrum, guld och platina med
direkta plus/minusknappar. Spelarens verktygsrad har **Lägg fram kort** så att
undanlagda kort kan återställas. Klick på porträttbilden öppnar nu sidopanelen;
knappen **Visa porträtt större** i panelen öppnar fortfarande helbild.

`character-records.js` är v3 och `character-desk-model.js` v3. Delningsformatet
är kvar på v4; kategorin är ett valfritt postfält och gamla poster normaliseras.
23 riktade karaktärstester passerar. Det uppdaterade browserprovet innehåller
kontroller för inventariegrupper, börs och återställning av undanlagt kort men
kan inte starta utan Playwrights Chromium-binär. Ingen visuell browserkontroll,
push, merge eller Pages-publicering har gjorts.

## Direktspel på korten · 9 december 2026

GUI-versionen är 1.6.9. Inventariekortet visar nu en gruppväljare och posterna
direkt på skrivbordskortet. Mängder justeras med en rundad minus/antal/plus-kontroll;
minus för poster i mat- och dryckesgrupper är märkt **Ät en** och förbrukar en
enhet. Gruppvalet sparas lokalt mellan omritningar. Den fullständiga grupperade
listan går fortsatt att öppna i sidopanelen. Attack-, besvärjelse-, förmåge-,
resurs- och börskort visar vanliga handlingar direkt. Egna anteckningar redigeras direkt på
skrivbordskortet. Tärningsbrickan finns kvar i verktygsraden; attackslag öppnar
samma befintliga tärningsvy.

Modulversionerna är fortsatt character model v3, rules v2, records v3,
player desk projection v3 och transfer v4; generatorer oförändrade (NPC 0.11.0,
scenario text V19, PlaceEngine 0.3). JS-syntax, `git diff --check` och 23/23
riktade karaktärstester passerar. `npm test` ger 277/278 med det redan kända
platsgeneratorstestet som använder inaktuella `epic`/`bell`-ID:n. Browserprovet
har uppdaterats för gruppval, direkt konsumtion och steppers, men kan inte starta
utan Playwrights Chromium-binär. Ingen visuell browserkontroll, push, merge eller
Pages-publicering.

## Rollpersonsvyer och redigerbart inventarie · 9 december 2026

GUI-versionen är 1.7.0. Kampanjväljaren öppnar nu kampanjens skrivbord, även
direkt efter att en kampanj skapats. När spelledaren sparar ett rollformulär
återgår vyn till rollpersonslistan. Spelarskrivbordet visar kampanjens vanliga
canvas och sparade personkort; anteckningar redigeras direkt på kortet med
markör. Börsens valörer visar justerare för en valuta i taget.

Inventarieformuläret visar en lista per grupp i flera kolumner. Nya poster läggs
till i vald grupp och befintliga poster kan flyttas. Den gamla fria
inventory-noteringen visas inte längre; tidigare sparad text finns kvar i
datat för kompatibilitet. Sidopanelen har en knapp till inventarieredigeraren.
Spell points är fält under Magi, och besvärjelser har skadeformel och
poängkostnad; användning drar angivna spell points eller en kopplad resurs.

Modulversioner: character model v4, rules v2, records v4, sheet-formulär och
desk projection v3, transfer v4. Generatorerna är oförändrade: NPC 0.11.0,
scenario text V19 och PlaceEngine 0.3. Syntaxkontroll, `git diff --check`,
27/27 riktade karaktärs- och GUI-kontrakttester passerar. `npm test` ger
278/279; kvar står samma platsgeneratorstest med de avvecklade `epic`/`bell`
ID:n. `npm run test:portal` kan inte starta då Playwright-Chromium saknas.
Ingen visuell browserkontroll, push, merge eller Pages-publicering.

## Snabbanteckning och börslistans layout · 9 december 2026

GUI-versionen är 1.7.1. **＋ Anteckning** skapar nu kortet direkt utan dialog
eller sidopanel, centrerar det om det hamnar utanför vyn och placerar markören i
rubriken ”Ny anteckning”. Klick på kortytan utanför redigerbar text öppnar
sidopanelen. Där finns **Radera anteckning** för användarens anteckningar.
Börsens fem valörer ligger i en vertikal lista i kortets bredd; bara den valda
valören visar sin plus/minus-kontroll. Förra versionens grid-regel skrevs över
av skrivbordskortens generella flexregel, vilket orsakade överlappningen.

Syntaxkontroll, `git diff --check` och de 27 riktade rollperson-/GUI-kontraktstesterna
passerar. Hela testsviten är 278/279 med samma kända fel för de avvecklade
`epic`/`bell`-ID:na. Browserprovet och visuell kontroll blockerades eftersom
Playwright saknar Chromium och `/usr/bin/chromium` pekar på en saknad binär.

## Anteckningens skrivlinjer och sidopanel · 9 december 2026

GUI-versionen är 1.7.2. Anteckningskortets skrivlinjer ligger nu under textens
baslinje även för enradiga anteckningar. Ny anteckning placerar markören i
brödtextfältet. Sidopanelen upprepar inte längre den tomma anteckningens
platshållartext bredvid redigeringsfälten. Redigera, lägg undan och radera visas
i den ordningen; **Radera anteckning** ligger sist och använder varningsfärg.

Syntaxkontroll, `git diff --check` och 27/27 riktade rollperson-/GUI-kontraktstester
passerar. `npm test` är 278/279 med samma kända fel i platsgeneratortestet för
inaktuella `epic`/`bell`-ID:n. Browserprovet blockerat: Playwright-Chromium saknas
på maskinen; den lokala `/usr/bin/chromium`-launcher saknar sin binär.

## Stabil sidopanel på båda skrivborden · 9 december 2026

GUI-versionen är 1.7.3. Anteckningsflödet, brödtextfokus, raderingsknappens
placering och varningsfärg gäller både kampanjens skrivbord och spelarens
skrivbord. Sidopanelen ligger nu som ett överlägg och ändrar inte skrivbordets
bredd när den öppnas eller stängs. Klick på tom arbetsyta stänger panelen;
klick på ett kort behåller kortets vanliga öppningsbeteende. Browserprovet har
kontroller för båda skrivborden och att panelen inte ändrar arbetsytans bredd.

Syntaxkontroll, `git diff --check` och 27/27 riktade rollperson-/GUI-kontraktstester
passerar. `npm test` är 278/279 med det kända testfelet för inaktuella
`epic`/`bell`-ID:n. Browserprovet kan inte köras: Playwright-Chromium saknas
och `/usr/bin/chromium` pekar på en saknad binär.

## Börsens ändringsbelopp · 9 december 2026

GUI-versionen är 1.7.4. Börsens steppers har nu ett redigerbart belopp mellan
minus och plus, med 1 som standard. Knapparna lägger till eller drar av det
valda beloppet; saldot visas fortsatt i valörraden, hålls inom 0–999 999 999
och kan inte bli negativt. Samma styrning finns på spelarkortet och i
sidopanelen. Browserprovet täcker att lägga till och dra av 10 guld.

Syntaxkontroll, `git diff --check` och 27/27 riktade rollperson-/GUI-kontraktstester
passerar. `npm test` är 278/279 med det kända testfelet för inaktuella
`epic`/`bell`-ID:n. Browserprovet blockerat eftersom Playwright-Chromium saknas.

## Skrivlinjer och börskontroller · 9 december 2026

GUI-versionen är 1.7.5. Anteckningens skrivlinjer är förskjutna nedåt från texten;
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

## Stridskarta · 10 december 2026

Riktningen är implementerad: fullkartan visas som helskärmsvy med 24×16 rutor,
5 fot per ruta och flyttbara allierade-/motståndarmarkörer. Tangentbordets
piltangenter flyttar fokuserad markör en ruta. Stridsledarwidgeten ligger kvar
över kartan med aktiv tur, HP-justering och Nästa tur. Stridsledarlägets minimap
visar samma sparade positioner och öppnar fullvyn; den är avsiktligt bara
översikt och navigering. Positioner sparas under kampanjens `combatState.map`.
Mappdata (v1), kartvy (1.0.0) och stridsledaren är separata moduler.
Rörelseavstånd kontrolleras inte automatiskt mot hastighet eller terräng.

Arbetsgrenen uppdaterades mot `origin/main` (`d28422c`) via merge `be9f20b`;
QR-temalänksstödet bevaras. 14/14 riktade kart-, stridsmodell- och
sidkontrakttester passerar. `npm test` passerar 298/299; det enda felet är det
kända `place-generator-integration.test.js` med utgångna `epic`/`bell`-ID:n.
`npm run test:gui` kan inte starta då Playwright-paketet saknas; visuell
browserkontroll återstår.

## Stridsledare · 10 december 2026

En ny Strid-sida ersätter den statiska stridsmodalen. Stridsmodellen (`combat-model.js` v1), SRD 5.2.1-stridsstöd (`combat-rules.js`) och vy/controller (`combat-page.js`) är separata. Formatet sparas per kampanj som `combatState` v1 med separat `rulesVersion`; kampanjsparningen behåller stridsläget. Rollpersoner läses från rollpersonsbiblioteket och kopieras som stridssnapshot. Monster hämtas ur den befintliga SRD-katalogen. Karaktärsattacker använder `character-attacks.js`.

Stridsledaren har initiativslag, delade initiativ för identiska monster, handdragen turordning som inte ändrar slagresultat, rundor, stegvis turstöd för rörelse/handling/bonushandling/föremålsinteraktion, reaktionsstatus, attack- och skadeslag, tillämpning/ångring av HP, tillfälliga HP och tillstånd. Deltagarna och snabbkontrollerna visas samtidigt. Ingen taktisk karta ingår i denna första version. Stridsvärden är snapshots och synkas inte tillbaka till rollformuläret.

Riktade modell-, sidkontrakts- och GUI-kontrakttester passerar 10/10. Syntaxkontroll och `git diff --check` passerar. Hela `npm test` passerar 288/289; det kvarvarande felet är det tidigare kända `place-generator-integration.test.js`, som använder de avvecklade `epic`/`bell`-ID:na. `npm run test:gui` blockerades av saknad Playwright-Chromium; systemets `/usr/bin/chromium`-launcher pekar på en saknad binär. Webbläsarflöde och visuell kontroll är därför inte verifierade.

## Stridsutfall och dödsslag · 10 december 2026

Stridsledarens attackkort jämför nu d20-resultatet med målets AC och visar
träff i grönt, miss/fummel i rött och kritisk träff i guld. Nat 20 träffar
automatiskt och dubblar skadetärningarna; nat 1 missar automatiskt. Skada kan
bara slås efter träff. Reaktionshjälpen ger ett konkret exempel med
tillfällesattack när en synlig fiende lämnar räckvidd.

Vid start utan deltagare läggs alla sparade rollpersoner till; saknat initiativ
rullas automatiskt för deltagare och delade monstergrupper. Gruppvarelser får
unika namn, till exempel Bandit 1–3. Dödade motståndare markeras döda, tas bort
från mållistan och hoppas över i turordningen. Rollpersoner på 0 HP får en
rundvisad panel för lyckade/misslyckade dödsslag och automatisk död efter tre
misslyckanden; skada kan ge misslyckanden och nat 20 återhämtar 1 HP. HP-ångra
återställer också dödsstatus.

Rollpersonsbesvärjelser har nu ett uttryckligt val mellan besvärjelseattack,
räddningsslag och annat. Endast markerade besvärjelseattacker visas som attacker.
Karaktärsmodell/records är v6/v5 och delningsformatet v6; format v1–v5 läses,
med särskild v5-revisionskontroll. Stridsmodellens sparversion är fortsatt v1
med normaliserade tilläggsfält för status och dödsslag.

27/27 riktade strids-, karaktärsrecords-, transfer- och sidkontrakttester passerar.
`npm test` passerar 294/295; enda felet är det sedan tidigare kända
`place-generator-integration.test.js` med avvecklade `epic`/`bell`-ID:n.
Kodcommiten är `906bab22d3e1f6d2db4900212272e3d672661ebc`; standalone-previewen
är byggd direkt från den commiten.
`npm run test:gui` kan inte starta då Playwright saknas; visuell browserkontroll
är inte verifierad. Ingen push, merge eller Pages-publicering har gjorts.

## Stridskarta · 10 december 2026

Stridsledaren har en delad 24 × 16-rutorskarta (5 fot per ruta): minimap i
stridsledningen och fullvy med stridswidget. Kartmodell och vy är separata
versionerade moduler (`combat-map-model.js` v1, `combat-map-view.js` v1), och
positioner sparas i stridens `combatState.map`. Fullvyn förhandsvisar nu
markörens cell medan den dras och sparar när draget släpps inom kartan.
Dimensioneringen följer både tillgänglig bredd och höjd så att cellerna blir
kvadratiska; mobilvyn behåller en minsta kartbredd för läsbarhet. Riktade
kartmodell- och sidkontrakttester passerar 5/5, syntaxkontroll och
`git diff --check` passerar. Webbläsarprov är inte verifierat eftersom
Playwright saknas. Ingen push, merge eller Pages-publicering har gjorts.

## Stridskarta · avståndsmätare · 10 december 2026

Fullkartan har ett valbart avståndsverktyg: klicka start- och slutruta för en
markerad rak linje och visning av fot, rutkostnad och antal diagonalsteg.
Mätningen har ingen hastighetsgräns och räknar inte in terräng eller hinder.
Beräkningen använder växelvis diagonalsteg (5–10–5 vid 5-fotsrutor) och är en
ren kartfunktion; den ändrar inte deltagarnas sparade positioner. Den nya
modellfunktionen och sidkontraktet täcks av 6/6 riktade tester. Syntaxkontroll
och `git diff --check` passerar; webbläsarkontroll saknas fortsatt då Playwright
inte finns i miljön.

## Stridskartor · ruteditor · 10 december 2026

Skapa-sidan har nu en ruteditor för stridskartor utan bakgrundsbild. Kampanjens
återanvändbara mallar sparas i `combatMaps` v1; vägg- och vattenrutor är
separata markeringar i `combat-map-model.js` v1. `combat-map-builder.js` v1.1.0
hanterar skapande och målning; kartvyn (`combat-map-view.js` v1.3.0) renderar
terrängen. Väggar visas som smala linjer mellan angränsande rutor. Diagonala
kopplingar ritas bara när de inte skär en rak koppling mellan väggar, vilket
undviker korsande linjer och trianglar vid täta förgreningar. Vattenrenderaren
fyller celler och lägger till triangulära hörn där vatten möts från två
vinkelräta grannar.
Målning fungerar med klick och drag, med verktygen vägg, vatten och radera.
Skapa-kortets **＋ Lägg till** öppnar editorn; namn efterfrågas först i
kartans sparsteg. Bibliotekets befintliga
Stridskartor-flik listar sparade
mallar, och stridsförberedelserna kan välja en mall. Varje möte sparar sin egen
terrängkopia och pjäspositioner. Skrivbordets befintliga Stridskarta-genväg
öppnar nu materialfickan där sparade kartmallar kan läggas fram som skrivbordskort;
kortet visar terrängminiatyr och öppnar karteditorn. När en pjäs dras i
fullkartan visas sträckan i fot bredvid dess namn och den försvinner vid släpp.
Avståndet använder samma växelvisa diagonalregel som mätverktyget. Föregående
implementation hade 10/10 riktade tester; den här uppdateringen har inte
testkörts. Kvarstående tidigare testbegränsningar är ett känt fel i
`place-generator-integration.test.js` med utgångna ID:n och avsaknad av
Playwright för webbläsarkontroll. Ingen push, merge eller Pages-publicering har
gjorts.

## Gitbas verifierad · 11 december 2026

Arbetsgrenen `codex/combat-manager` har integrerat verifierad GitHub `main`
(`a0353147992b923de3f38e940b523fd266502c7f`) i lokal merge-commit
`991746f332abf12e5e0cbfbd82b70efe164ba35b`. Konflikterna i status, rollpersonsmodell
och transferlogik löstes med både uppdaterade rollpersonsregler och
stridskartearbetet bevarat. Main är förfader till arbetsgrenens HEAD; inga
commits från den verifierade main återstår att integrera. Ingen push, merge
till main eller Pages-publicering har gjorts.

## Stridskartor: bakgrundsbild och vägglinjer · 11 december 2026

Karteditorn kan nu spara en valfri uppladdad bakgrundsbild i kartmallen. Bilden
komprimeras lokalt till JPEG och återanvänds i editor, bibliotek, skrivbord,
minimap och full karta under rutnät och handmålad terräng. Kartmallens format
är v2; v1-mallar normaliseras utan att förlora terräng eller inställningar.
Kartor utan bild fungerar fortsatt som tidigare.

Vägggeometrin ligger nu i ett eget SVG-lager med en halv rutas förskjutning i
båda riktningarna och en extra rad/kolumn i ritområdet, så sammanfogade väggar
följer rutornas gränser. Vatten och rutnät behåller kartans ordinarie mått.
GUI, kartvy och karteditor är separata; kartvy 1.4.0 och karteditor 1.2.0.

`npm test` passerar 302/302. Riktade kart-/stridstester passerar 17/17;
syntaxkontroll och `git diff --check` passerar. Interaktiv webbläsarkontroll
återstår eftersom Playwright saknas i körmiljön. Ändringen är lokal på
`codex/combat-manager`; ingen push, main-merge eller Pages-publicering har
gjorts. Använda generatorer är oförändrade: NPC 0.11.0, scenariotext V19 och
PlaceEngine 0.3.

## Väggpenselns rutkorsningar · 11 december 2026

Väggpenseln snäpper nu pekarens position till närmaste rutkorsning. Samma
koordinatomvandling används när man klickar och drar, och raderaren följer den
synliga vägglinjen. Hjälptexten förklarar snäppningen. Karteditor v1.3.0.
`npm test` passerar 303/303; syntaxkontroll och `git diff --check` passerar.
Interaktiv webbläsarkontroll är inte körd eftersom Playwright saknas.

## Integrerad uppdaterad main · 11 december 2026

GitHub main `64885a856d26bbfe856d20083cc54ffbefbea96a` har verifierats mot
`origin/main` och integrerats lokalt i `codex/combat-manager`. Den innehåller
namnfria resursskapanden och manuellt beräkningsläge för rollpersoner. Main är
förfader till arbetsgrenen efter integrationscommiten; ingen main-commit återstår
att integrera. Inga ändringar har pushats eller publicerats.

## Stridskarta: fristående vägglager · 11 december 2026

Väggar lagras i `walls` oberoende av `terrain`, så samma ruta kan innehålla både
vatten och vägg. Rendering av väggnät och diagonala anslutningar läser grannar
från vägglagret och visar linjerna ovanpå vattenfyllningen. Äldre mallar med
väggmarkeringar i `terrain` uppgraderas vid normalisering. Kartmodell v2,
mallformat v3, kartvy 1.4.0 och karteditor 1.4.0. Editorens rutetikett visar
båda lagren när de överlappar. Koden är ännu inte testkörd eller webbläsarprovad.
Använda generatorer är oförändrade: NPC 0.11.0, scenariotext V19 och
PlaceEngine 0.3. Ingen push, merge till main eller Pages-publicering.

## Stridskarta: skrivbordsflöde och pekarmappning · 11 december 2026

Skrivbordets **＋ Stridskarta** öppnar nu karteditorn direkt när inga mallar
finns; det skapar inte längre en tom anteckningsliknande kampanjpost. Finns
mallar öppnas materialfickan så en sparad karta kan läggas fram eller en ny
skapas. Äldre tomma stridskartsposter öppnar den riktiga karteditorn och tas bort
när en ersättande karta sparas, så länge posten fortfarande saknar egen anteckning.
Pekarhanteringen sitter på kartytan och räknar position från dess faktiska
rutnätsyta med border/padding borttagna. Därmed fungerar väggklick också i glappen
och korsningen mellan fyra rutor, samtidigt som väggen snäpper till samma linje
som renderas. **Radera allt** rensar väggar och vatten, lämnar bakgrundsbilden kvar,
och kräver bekräftelse. Karteditor v1.5.0. Ändringen är inte testkörd eller
webbläsarprovad ännu. Ingen push eller publicering.

## Rollpersonsnav och besvärjelser i strid · 11 december 2026

Rollpersoner öppnar alltid listvyn. Fliken SL-kort är borttagen; spelarens
skrivbord och redigering finns kvar som egna vyer. Skadebesvärjelser läggs till
i rollpersonens stridsattacker även om de är markerade som räddningsslag eller
annat. Besvärjelseattacker markerade mot AC använder spell attack och kräver
träff före skaderullning; räddnings-/övriga skadebesvärjelser kan slå skadan
direkt och räddningsslag visar spell save DC. Stridens befintliga rollpersoner
hämtar attacker och förmågor från det aktuella rollformuläret vid visning och
handling, så nyss tillagda besvärjelser kräver inte att deltagaren tas bort och
läggs till igen. Besvärjelseattacker har en särskild knapp för träffslag som
visar Spell attack bonus mot målets AC. Ändringen är inte testkörd eller
webbläsarprovad ännu.
Generatorerna oförändrade: NPC 0.11.0, scenariotext V19
och PlaceEngine 0.3. Ingen push eller publicering.

## Besvärjelsers räddningsslag · 11 december 2026

Rollformulärets besvärjelsepost lagrar nu effekt i strid (träffslag, målets
räddningsslag eller annan effekt) och målegenskap för räddningsslag. Stridsvyn
rullar målets räddning mot rollpersonens DC; rollpersoners räddningsbonus hämtas
från bladet och bonusar för motståndare sparas per egenskap. Vid lyckat slag kan
halv eller full skada tillämpas efter besvärjelsens text. Äldre besvärjelseposter
får kompatibla standardvärden. Postkontraktet är `character-records-v6`,
delningsformatet v8 läser in v7/v6. Arbetsgrenen är uppdaterad mot verifierad
GitHub main `fe46f54d8353a9ccf6c0d59da814bd0ae837edef` via mergecommit
`811a96c3894885a0be4cdfc7352b8405d129dcb9`. Syntax- och diffkontroller
passerar; funktionella tester och webbläsarprov är inte körda. Ingen push eller
Pages-publicering.

## Varelser och slumpmöten · 11 december 2026

Arbetet görs på `codex/npc-monsters-encounters`, med verifierad GitHub
`main`/`origin/main` `80e12206102192f98e069ff8db1d90ab4947806a` som integrerad
bas. NPC-generatorn återanvänds separat (0.11.0; profiler Guard, Scout och
Duelist). Bestiariet behåller alla 14 registervarelser; den nya
`creature-registry.js` 1.0.0 markerar Bandit, Wolf, Ghost och Shield Guardian
med kompletta stridsprofiler. Övriga 10 har än så länge kompakt profil med
AC, HP, hastighet, räddningsslag och grundattack; slumpmötesurvalet använder
endast de fyra kompletta profilerna. NPC:er och varelser normaliseras via
`combat-profile.js` 1.0.0 till `aventyrsbordet.combat-profile` v1.0.0.
Individens aktuella HP, initiativ och tillstånd ligger kvar på
stridsdeltagaren, skilt från statblocket.

`encounter-engine.js` 1.0.0 använder miljö, gruppstorlek, nivå och målsvårighet
för att välja bland kompletta profiler i miljön. `encounter-stories.js` 1.0.0
har fem situationer för Skog, Stad, Ruin och Kust, med beteende, tydlig
konfliktutlösare samt vägar för samtal, undvikande och annan handling.
Svårighetsbudgeten följer D&D 2024: XP-gräns per rollperson × gruppstorlek;
varelsernas XP summeras, och visad nivå är den högsta budgetgräns summan når.
Ingen 2014-multiplikator används. Se [officiella 2024 Basic Rules, DM’s
Toolbox, Combat Encounter Difficulty](https://www.dndbeyond.com/sources/dnd/br-2024/dms-toolbox).
Sparat möte är `aventyrsbordet.encounter` v1.0.0, namnges automatiskt, kan
öppnas på skrivbordet och läggas till i pågående strid med befintliga deltagares
HP och tillstånd bevarade.

Verifiering efter implementation och senaste main-integration: `npm test` 322/322; Chromium-proven för GUI,
portal, NPC-statblock och mötets skapa/spara/återöppna/stridsöverföring passerar.
Syntaxkontroll och `git diff --check` passerar. En fristående HTML-preview
byggs från den lokala leveranscommitten; dess SHA anges i leveransrapporten.
Ingen push, merge till main eller Pages-publicering.

## Senaste main-integrering · 11 december 2026

GitHub `main` och `origin/main` verifierades igen efter att main hann flyttas
under arbetet: båda pekar på `80e12206102192f98e069ff8db1d90ab4947806a`.
Grenen har integrerat denna commit och samtidigt bevarat strids-, mötes- och
rollpersonsändringarna. Den innehåller nu också den nya separat versionsmärkta
D&D 2024-artmodulen. Automatisk testsvit passerar 322/322.

## Stridssituation i stridsberedningen · 11 december 2026

Slumpmöten skapas nu under befintlig **Strid**-vy. Flödet samlar rollpersoner,
kopplade statblock-NPC:er från vald befintlig scen och registervarelser i samma
uppställning. Generatorn använder valda rollpersoners antal och avrundade
genomsnittsnivå; när inga rollpersoner är valda används kampanjens sparade
rollpersoner som beräkningsunderlag. Att starta utan manuella personval tar med
alla sparade rollpersoner och rullar saknade initiativ.

En genererad situation läggs direkt till stridsuppställningen och dess
situationstext, beteende, konfliktutlösare och alternativa lösningar följer med
in i aktiv strid. Möten kan även sparas på skrivbordet utan att lämna stridsvyn,
och gamla sparade möten går fortfarande att importera utan att befintliga HP
eller tillstånd ändras. `encounter-generator.js` UI 1.1.0 är en separat
mountbar modul; `encounter-engine.js`, mötesmodellen och stridsprofilkontraktet
behåller sina versioner. GUI 1.13.0.

Verifiering: `npm test` 324/324; Chromium-proven för integrerat mötesflöde,
GUI, portal och NPC-statblock passerar utan sidfel. Preview byggs efter lokal
commit från exakt leverans-SHA. GitHub `main` och lokal `origin/main` är
verifierade på `80e12206102192f98e069ff8db1d90ab4947806a`; ingen push,
main-merge eller Pages-publicering.

## Stridsingångar och mötesgenerator · 11 december 2026

På arbetsgrenen `codex/encounter-generator-redesign` utgår arbetet från
`707ef4b5d68bdaa0241b19708346696aea0e2638`, som då var `origin/main`.
Stridsvyn får en startsida med separata val för **Skapa strid**, **Skapa
oväntat möte** och valfri stridskarta. En strid kan skapas och raderas direkt i
stridsvyn; sparade strider listas och öppnas där. Snabbmötet skapar en egen
stridspost med motståndare, fullständiga profiler, mötessituation och karta
separerade och sparade. Den scriptade förberedelsen innehåller inte längre
snabbgeneratorn.

Granskningen visade att tidigare miljöfilter inte filtrerade någon av de 322
SRD-varelserna eftersom profilerna saknade `terrains`, och att urvalet kunde
blanda många orelaterade arter i samma möte. `encounter-composition.js` 1.0.0
skapar nu budgetanpassade grupper med en profil åt gången, högst sex instanser,
med stöd för typfilter, direktval av varje inbyggd profil och kampanjens egna
profiler. XP-okända varelser kan väljas direkt men tar inte över slumpurvalet.
`encounter-stories.js` 2.0.0 kombinerar 42 typkrokar med 16 miljöscener,
konfliktutlösare, mål, spelplan, tidskomplikationer och alternativa handlingar.
Taktikråd kommer från profilens attacker/förflyttning om profilen saknar taktik.
Encounter-save-formatet är fortsatt v1 bakåtkompatibelt; stridsnormaliseringen
bevarar nu de nya valfria situationsfälten.

Verifiering: `npm test` passerar 338/338. Riktade modell-, kompositions-,
käll- och GUI-kontrakttester passerar 16/16. Chromium-provet för separata
scriptade/snabba flöden passerar inklusive skapa, radera, skrivbordskoppling,
stridskarta, reload och återöppning. `test:gui`, `test:portal` och
`test:npc-statblocks` passerar utan sidfel. Previewn byggdes från exakt lokal leveranscommit
`0220b2db4fd5b20afd5659de86cd9debe404ea8b`. GitHub-commiten
`18ee5b8ee7267a5a5d504345eb4de0ef8928231c` har identiskt träd.
PR #29 är integrerad i `main` via mergecommit
`f2a364dbf446e2058e10262cdae00325cf8f1ea2`.

Efter integration passerar `npm test` (338/338), Chromium-proven
`test:encounter-flow`, `test:gui`, `test:portal` och
`test:npc-statblocks`, samt `git diff --check`. GitHub Pages-körning #23
(`48861310288`) för mergecommiten slutfördes med `success`. Den publicerade
sidan öppnades och verifierades med separata stridsflöden och sparade strider:
https://kasslerpuppen.github.io/aventyrsbordet/.
