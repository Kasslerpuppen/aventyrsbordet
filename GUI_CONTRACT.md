# Gemensamt GUI · 1.37.3

`dist/index.html` är den enda produktentrén. Alla nya vyer och förhandsversioner
ska utgå från denna kod, aldrig från en äldre app.js eller separat skiss.

## Loot och överföringar · 1.34.0

- Kampanjens lootdialog använder CR per motståndare, antal och tre storlekar för avslutade uppdrag. Slumpade arketyper kan ändras och redigeras före utläggning.
- `loot-generator.js` levererar `aventyrsbordet.loot.v1`. `loot-ui.js` sparar separata föremålskort och ett pengakort; korten i en lootkista ligger i en skrivbordsbehållare.
- `loot-transfer.js` använder `aventyrsbordet.gift.v1` för en föremålspost eller ett belopp. `loot-model.js` hanterar lokal avräkning, skickade kort och dubblettskydd. Ingen serversynk.
- Spelare väljer själva inventarieposter som ska läggas fram. Avsändaren bekräftar innan mängden dras av; mottagaren granskar och accepterar till aktiv karaktär.

### Loot efter strid och behållare · 1.35.0

Avslutad strid öppnar lootvyn med motståndarnas medel-CR och antal förifyllda. Lootkistan sparas som en behållare på skrivbordet. Sidopanelen visar föremåls- och pengakorten och låter spelledaren lägga till eller radera kistan.

### Tillfällig öppning och delningslänkar · 1.36.0

**Spara på skrivbordet** skapar en behållare; **Öppna kista** hanterar loot tillfälligt. Bekräftad delning ersätter endast valt kort med ett **Skickat**-kort som innehåller länken. Radering återkallar inte länken.

### Lootvariation och tillbaka till kistan · 1.37.0

Varje stridsnivå och uppdragsstorlek erbjuder sex arketyper med varierade vardagsföremål, förbrukningsartiklar, mynt och vapen. Delningslänksvyn har **Tillbaka till kistan** för att öppna samma kista igen, så att flera kort kan delas efter varandra. Engångskistan har samma återväg.

### Dialoger i samma tema · 1.37.2

Rollpersons- och lootdialoger använder skrivbordets temabakgrund, panelkant, rubrik, hörnradie och skuggning. Formulärfält, kontroller och kortlistor följer samma färger, kanter och radavstånd. Innehållet rullar inuti dialogen på små skärmar.

## Ansvar

- `gui.js`: originalets GUI, kort, arbetsyta, tärningsbricka och kampanjredigering.
  Autoarrangerade skrivbordskort sparar sin startposition så att fällning inte flyttar andra kort.
- `campaign-bridge.js` 1.8.0: generatorresultat till GUI:ts kampanjposter; publicerar `ab:adventure-generated` med äventyrets ID när ett äventyr sparas.
- `generator-ui.js` 1.6.0: generatorpanel och händelser.
- `npc-statblock-view.js` 1.0.0: separat presentation och redigering av NPC-statblock.
- `generator-engine.js` 1.8.0: adapter till befintliga generatorer. Platsdimensionernas lägesrader använder platsens namn och korrekt bestämd form samt håller vald miljö konsekvent. Palats och läger får seedad, namngiven personal med statblock.
- `place-business-content.js` 1.6.0: separata, seedade miljö-, meny-, rum- och lagerprofiler för fristående värdshus och handelsbodar. Rum och meny utgår från D&D 2024 SRD; handelsbodarnas exempelpriser är lokala riktvärden. Butiksnamn byggs av ett stort förledsbibliotek, butikstypens material-/handelsled och kompatibla slutled. Beskrivande led separeras där svenskan kräver det, som `handsmidda spjut` och `härdat pansar`; sammansättningar fogas ihop, som `hantverksspjut` och `järnsmidessköld`. Adjektiviska `Den/Det`-förled står i genitiv, till exempel `Den hemlighetsfullas`. Generatorn undviker de 80 senast genererade platsnamnen i den öppna sessionen.
- `app.js`: liten modulentré; ingen alternativ renderare. `resource-names.js` v1 samlar redigerbara standardnamn; namn är aldrig identitet eller sparvillkor.
- `style.css`: originalets stilar, gemensamma för framtida vyer.
- `character-workspace.js`: rollpersoner och spelarportal i det kanoniska GUI:t.
- `character-model.js` v10, `character-rules.js` v9, `character-progression.js` v10,
  `character-advancement.js` v3, `character-origin.js` v1, `character-records.js` v8
  och `character-sheet.js`: separat modell, SRD/PHB-regler, progression, ursprungsval,
  klassval, strukturerade poster och formulär. `character-desk-model.js` v7 projicerar samlat inventarie, börs,
  besvärjelser, förmågor och resurser som kort. Besvärjelser kan ange skadetyp
  separat från tärningsuttrycket så stridsmotorn kan tillämpa målets försvar.
  `portal-store.js` lokal lagring; `character-transfer.js` delning och
  importkonflikter; `character-ui.js` kopplar in dessa flöden.
- `character-species.js` v1 håller D&D 2024-artval och deras följder skilda från
  rollformulär och lagring. Delningsformat v10 och lokalt sparformat v5.
- `character-items.js` v1.3.0 håller SRD 5.2.1-katalogen och den strukturerade
  effektmodellen (`character-equipment-effects-v1.1.0`) skilda från poster,
  beräkningar och UI. Ägande, utrustning och attunement är separata tillstånd;
  bara giltigt utrustade/attunerade effekter räknas. Grundvärden lagras orörda,
  och effektiva AC-, egenskaps-, räddnings-, färdighets-, fart-, resistens- och
  vapenbonusar projiceras gemensamt till blad, spelarens skrivbord och strid.
  Samma namngivna effekt staplas inte med sig själv; olika namngivna effekter
  kombineras. Beskrivande förmågor och effekter som kräver aktivering hanteras
  inte automatiskt.
- `weapon-catalog.js` vSRD 5.2.1 innehåller standardvapnens öppna data; `weapon-homebrew.js`
  v1 innehåller egna profiler för illustrerade extravapen. `weapon-artwork.js` bäddar in
  de 56 användarbifogade SVG-bilderna. Utrustningsredigering grupperar vapnen efter
  närstrid/distans, låter spelaren välja galleri- eller uppladdad bild, och stöder blå
  standard, magisk färg samt modifierare −3…+3. Vapen utan illustration visas som en
  färgad ruta. Bilder följer karaktären genom lokal lagring och JSON-delning. Attackkort
  visar kopplad vapenbild som en bred banner med attacknamn och värden under. Bilden
  kan bytas ur galleriet eller ersättas med en uppladdad bild i sidopanelen.
- Utrustningsredigering visar kompakta fullbreddsrader med namn, antal och direkt
  `Bärs`/`Används i strid`-kontroll. Detaljer och strukturerade effekter fälls ut per
  post; tomma kategorier döljs. Egna poster får kategori i ett gemensamt tilläggsfält,
  och SRD-katalogen ligger i inventariets grupp `Magi`. På spelarens inventariekort är `Mat` och `Drycker`
samlade i ett kombinerat filter som visas som standard när sådana poster finns;
kategoriväljaren behåller övriga grupper som separata val. Den äldre fritextrutan för
  buren/använd utrustning visas inte; sparad gammal text bevaras. Buren rustning och
  sköld kopplas till effektiv AC och den aktiva vapenposten till attacker. AC visar
  effektivt värde och anger när ett manuellt grundvärde används.
- `adventure-public-text.js` 1.0.0: skiljer offentlig äventyrstext från äldre
  insats- och spelledarhemlighetsstycken som tidigare hamnat i bakgrundsfältet.
- `combat-map-model.js` v2 lagrar stridskartmallar med separata vatten- och
  vägglager; `combat-map-view.js` 1.4.0 och `combat-map-builder.js` 1.5.0
  hanterar rendering, editor och skrivbordskort. Nya kartor får ett redigerbart
  standardnamn direkt; namn krävs inte för att spara. Kartor sparas i layouten där
  de skapas.
- `combat-model.js`, `combat-rules.js` och `combat-page.js` håller stridens
  deltagartillstånd, regler och hantering separata. Rollpersoners skadebesvärjelser
  använder träffslag eller målets räddningsslag enligt formulärvalet; striden
  jämför träff med AC och visar utfallet. En entydig skadetyp följer attacken
  till stridsmotorn, som tillämpar målets resistens, immunitet eller sårbarhet
  på bokförd skada. Utrustningens aktiva rollpersonsresistenser följer deltagaren;
  blandade skadetyper behöver fortfarande bedömas separat.
- `combat-plan.js` v1.0.0 sparar scriptade förberedelser som separata
  `aventyrsbordet.combat-plan`-poster av typen `Stridsupplägg`, med karta,
  deltagarprofiler och mötessituation. De hör till skrivbordet där de skapas.
  Att starta ett upplägg skapar en ny spelomgång med ett fristående snapshotsläge;
  initiativ rullas om, och HP, tillstånd och turordning ändras inte i upplägget.
- `combat-session.js` v1.2.0 äger pågående och avslutade stridstillfällen i
  `aventyrsbordet.combat-session`; varje session kan länka till sitt `planId`.
  Äldre sessioner i v1.0.0 och v1.1.0 läses vidare. Snabbmöten skapar ett eget
  stridstillfälle och går direkt till stridsläget efter granskning. Upplägg och
  stridstillfällen visas på sitt skrivbord och kan raderas därifrån; radering av
  ett upplägg lämnar redan startade stridstillfällen kvar. Stridssidan har två
  huvudval och en sekundär kartgenväg, utan global lista över sparade strider.
  `Slumpmöte`-poster migreras vid öppning. En dold stridsvy skapar inte en
  oavsiktlig rotstrid vid kampanjladdning.
- `combat-profile.js` 1.0.0 normaliserar NPC:er och varelseregister till det
  gemensamma, versionsmärkta stridskontraktet `aventyrsbordet.combat-profile`:
  grundprofil, AC, HP, hastighet, egenskaper, räddningsslag, färdigheter,
  resistenser, immuniteter, sårbarheter, attacker, förmågor och magi.
  Varelseprofilen är skild från stridsdeltagarens aktuella HP, tillstånd,
  reaktion och initiativ.
- `creature-registry.js` 1.2.0 bygger på separat `creature-statblocks.js` 2.0.0
  och datamängd 1.1.0: 322 fullständiga varelseprofiler ur SRD 5.2.1.
  Källa och regelversion följer varje profil och full CC BY 4.0-attribution samt
  licenslänk visas i stridsförberedelsen. Registret omfattar SRD:s publicerade
  urval, inte hela Monster Manual. NPC-generatorn (0.13.0) behålls separat; dess
  Guard-, Scout- och Duelist-profiler anpassas vid behov till samma stridskontrakt.
- `custom-creature.js` 1.0.0 skapar en fullständig användarprofil med valfri
  käll- och regelversionsmärkning. `creature-pack.js` 1.0.0 validerar fullständiga
  JSON-paket i `aventyrsbordet.creature-pack` v1.0.0. Egna och importerade profiler
  sparas per kampanj, väljs i stridsuppställningen och kan användas av
  mötesgeneratorn. Paketformat och fält finns i `docs/creature-pack-format.md`;
  import kräver att JSON följer kontraktet och hämtar inte bokdata från D&D Beyond.
  Importerat källfält följer varje profil.
- `encounter-rules.js` använder SRD 5.2.1 / D&D 2024:s XP-gränser per
  rollperson och svårighetsgrad. `encounter-composition.js` 1.0.0 håller
  motståndartyp, gruppsammansättning och budgetanpassning skild från reglerna.
  En slumpad grupp använder en varelseprofil och 1–6 instanser; generatorn blandar
  inte längre orelaterade profiler. Alla 322 inbyggda profiler, kampanjens egna
  profiler och importerade profiler går att välja uttryckligen.
  `encounter-stories.js` 2.2.0 väljer ett av sexton sammanhängande scenkort för
  var och en av fyra miljöer. Situation, mål, terräng, konfliktutlösare och följd
  kommer från samma kort; motståndarens beteende hålls separat. Taktikråd härleds
  från profilens attacker eller rörelse när statblocket saknar egen taktik.
  Stadsspecifika händelser kan inte hamna i skogsscener. `encounter-engine.js`
  2.0.0 använder gruppens XP-budget.
  `encounter-generator.js` UI 2.1.0 är en separat snabbmötesvy och visar även
  käll- och versionsmärkning. `encounter-model.js` 1.0.0 versionsmärker sparningen.
  Stridsingången visar scriptad förberedelse och oväntat möte som de två primära
  flödena. Mötesresultat granskas innan det startas. Kartor skapas under **Skapa** eller väljs/skapas i
  stridsförberedelsen; stridssidan har ingen separat kartgenväg. Snabbmötet har
  ett rollpersonsval med alla sparade rollpersoner
  förvalda; urvalet styr både svårighetsbudgeten och vilka som följer med in i
  den startade striden. Scriptade upplägg och stridstillfällen visas på sitt skrivbord och
  kan öppnas och raderas där. Strider kan förberedas från kampanj, äventyr eller
  scen och återfinns efter omladdning på rätt skrivbord.

GUI-versionen är 1.25.0. Karaktärsbladet erbjuder automatisk SRD-beräkning och ett
manuellt läge för homebrew/custom-rollpersoner. I manuellt läge bevaras redigerade
grundvärden, stridsvärden, nivå, träningsbonus, färdighetsbonusar och räddningsslag
utan att XP eller val skriver över dem. Delningsformatet är v10 och kan läsa in v6–v9
som automatläge; lokalt sparformat är v5 och uppgraderar v3–v4. XP-raden högerställer nästa
nivå-sammanfattningen. Spelarportalen använder `?view=player` och samma
`#workspace`/canvas som kampanjspelet, med en standardkortstyp `Person` för
rollpersonen. Spelarläget visar bara den importerade rollpersonen och sparar i
`aventyrsbordet-player-portal-v3`; spelledarens rollpersonsbibliotek använder
`aventyrsbordet-character-desk-v3`. Sparformatet är v5 och delningsformatet v10;
delningsformat v6–v9 uppgraderas automatiskt.
I automatiskt läge styr XP enligt SRD 5.2.1 nivå 1–20,
och XP-sänkning tar bort nivåbundna värden igen. Träningsbonus, grundegenskaper,
initiativ, räddningsslag, färdighetsbonusar, HP, Hit Dice, hastighet,
besvärjelsebonusar och AC beräknas från valen. Klassens färdighetsval och antal,
bakgrundens fasta färdigheter, PHB 2024:s 16 bakgrunder och tio arter visas i
formuläret. Bakgrundens egenskaper (+2/+1 eller +1/+1/+1), ursprungsfeat,
klassens ASI/feat-val och nivå 19-val begränsas av reglerna; underklass är låst
före nivå 3. Alert och Tough påverkar initiativ respektive max HP. PHB-artens
regelval visas i artstyrda listor: alvlinje, gnomlinje, tiefling-arv, draktyp,
goliatens jätteförfader, mänsklig färdighet/Origin feat, aasimarens Celestial
Revelation-form, samt artbundna färdighets-, cantrip-, spellcasting ability-,
andningsform- och storleksval där reglerna ger dem. Valen sparas i ett separat,
versionsmärkt species-modulformat och deras följder visas på formuläret och
rollpersonens skrivbord. Alla regelhärledda artbesvärjelser visas som
besvärjelsekort på spelarens skrivbord även när de inte finns bland spelarens
egna redigerade besvärjelser. Korten är härledda och använder inte den sparade
besvärjelsens förbrukningshantering. Fasta artbesvärjelser, som Aasimarens
Light, visas även när arten saknar ett val på aktuell nivå. Relevanta följder
räknas in i färdighetsträning,
hastighet, storlek, dwarfens max HP, Alert/Tough från human Versatile-val,
besvärjelsebonusar och nivåbundna artbesvärjelser. Fältet för artanteckningar är
bara för egna tillägg; äldre artanteckningar bevaras. Anpassade arter kan fortsatt
antecknas fritt. Spell slots och vissa klass-, verktygs- och utrustningsval anges
fortfarande manuellt. Första start skapar ingen provkampanj och öppnar kampanjskapandet
direkt när ingen kampanj finns. Ett sparat rollformulär eller SL-kort öppnar
spelarens skrivbord från en tydlig knapp. Den lokala spelarvyn har en isolerad
rollpersons-canvas; kampanjinnehåll förblir på kampanjens skrivbord. En tom
delad portal visar import-/skapaflödet i stället för en tom canvas.
Kortens sidopaneler har användning/förbrukning, inventariekvantiteter och direkt
tillägg av föremål. Besvärjelser kan kopplas till en spårad mana- eller
besvärjelseplatsresurs. Kort och lång vila ligger i sidopanelens avsnitt Vila.
Spelarens inventarie kan visas i flera kort med oberoende gruppväljare och
föremålsurval. Mängder justeras mot samma inventarieposter direkt på kortet; minskning i matgruppen använder posten (t.ex. äter en ranson).
Redigeringsbladet visar inventarieposter i fullbredda kategorilistor; tomma grupper
döljs och postdetaljer fälls ut vid behov. Varje lista har en lokal plusknapp och
varje post en synlig X-knapp; ytterligare kategorilistor skapas från en hopfällbar
kontroll under listorna. Enter sparar redigeringsfältet utan att navigera bort;
skrivbordet öppnas via den uttryckliga knappen eller fliken. Äldre fria inventory- och
utrustningsanteckningar bevaras i sparad data men visas inte som tomma fritextfält.
Rollpersoner sparas tillbaka till listvyn.
Detaljpanelen visar fortfarande alla grupperade poster. En separat börs visar
mynt. Valörer väljs en i taget och visar då plus/minus-kontroller. Under Magi
kan Spell points spåras med kvar/max utan en manuell resursdefinition. Varje
besvärjelse kan också ha en valfri skada och kostnad. Attack-, resurs-, förmåge-,
besvärjelse- och börskort har sina vanligaste spelåtgärder direkt på kortet.
Spelarens egna anteckningskort kan redigeras med markör direkt på kortytan.
Kampanjväljaren öppnar kampanjens skrivbord. Tärningsbrickan nås från
skrivbordets verktygsrad och attacker kan öppna den direkt. Undangömda kort kan
läggas fram igen. Skrivbordets plusmeny öppnar materialväljaren; nya resurser
skapas via en uttrycklig skapa-åtgärd där. Anteckningskort på spelarens skrivbord
kan fortfarande läggas till som nya tomma lappar. Porträtt öppnas i stor vy från
personkortets sidopanel; klick på bilden öppnar bara sidopanelen.

Källan är aventyrsbordet-gui-arbetsyta-working-tree(1).html (6 december 2026),
med originalets GUI och inkopplad generatorpanel. Inbäddade generatormoduler
jämfördes med repot och var identiska. De återanvänds utan kopior eller importmap.
Ingen produktkod ska använda base64-inbäddade motorer.

NPC-generatorn är 0.13.0 enligt sitt package.json. Den har nio seedade, rollmedvetet valda statblockprofiler. Personbeskrivning och porträttdata delar ålder, hår-, ögon- och klädfärger. En fristående NPC kan visa/exportera porträtt på begäran; nästlade plats- och äventyrs-NPC:er får porträtt automatiskt utan separat exportknapp. Civil är standard, `adventurer` tillåter utrustningsdelar. Scenariots textmotor är
multiformat V20 (äventyrskontrakt 2.0.0, läser även 1.0.0); `PlaceEngine` är 0.3. Namn- och platsgeneratorerna har ännu ingen egen fastställd releaseversion;
deras exakta innehåll låses med SHA-256 i `dist/gui-manifest.json`.
Gissa inte versionsnummer. Namn finns även internt i NPC-paketet enligt dess kontrakt.
GUI-kampanjernas befintliga sparnyckel är `avbord-ui-campaigns-v2`.

## Skapande och namngivning

Principen är **skapa först, namnge när det passar**. Alla skapa-/lägg tillvägar i
menyer, kampanjstruktur, skrivbord, portal och generatorresultat skapar eller öppnar
resursen direkt. Kampanjer, akter, äventyr, scener, rollpersoner, personer, platser,
bilder, kartor, anteckningar och strukturerade poster får redigerbara standardnamn
från `resource-names.js` v1 när visningsetiketter behövs. Resurs-ID, sparning och
länkar bygger aldrig på namnet. Om ett namn rensas före sparning används ett nytt
standardnamn; det får inte stoppa sparning. Inga obligatoriska namnformulär,
`required`-namnfält eller namnvalideringar får läggas till. Innehållsval som behövs
för att definiera resursen, exempelvis kategori, mängd eller generatorinställningar,
behålls. Regressioner ska täcka skapande, sparning, återöppning och namnbyte utan
att identitet eller länkar ändras.

## Genererade NPC:er och statblock

**Genererade NPC:er ska ha statblock som standard.** Det gäller fristående NPC:er,
äventyrsrollbesättning och platsers personal. Återanvänd NPC-generatorns
regelprofiler och bevara regler, berättelseroll och profil genom kampanjbryggan
och sparningen. Statblocket ska visas och kunna redigeras från personkortet.
Produktflöden ska inte skicka `statBlock:false` som standard. Regeldata,
generering och presentation hålls separata i NPC-generatorns regelmoduler,
generatorerna/kampanjbryggan och `npc-statblock-view.js`. Regressioner ska
kontrollera alla skapandevägar samt sparning, återöppning och redigering.

## Integrationskrav

Bevara det befintliga GUI:ts utseende och fungerande interaktioner. Koppla in
saknad funktionalitet genom avgränsade moduler. Karaktärsmodell, SRD-regler,
formulär, lagring, delning och importkonflikter ska vara separata.
Karaktärsbladet ersätter portalprototypens gamla formulär. Rollpersonskort,
spelarportal och kampanjmaterial behåller sina separata modeller och lagring,
men använder det gemensamma skrivbordets canvas och sidopaneler.

`npm test` kontrollerar motorer, modell-/regler-/överföringsgränssnitt och GUI-kontrakt.
`npm run test:gui` kör riktiga Chromium-flöden för generatorerna, kampanjskrivbordet
och originalets tärningsbricka. `npm run test:portal` kör spelarportalen,
rollpersonsformuläret, progression, delning och spelarkort i Chromium.
Installera Playwright Chromium med `npx playwright install chromium` eller ange
BROWSER_EXECUTABLE. USE_SPARTICUZ=1 stöds för miljöer med det paketet installerat.

Detta är en gemensam GUI-bas, inte ett intyg att hela produkten är färdig.
Originalets skissinnehåll och ännu ofärdiga funktioner måste granskas separat.
De tre gamla tester som importerade den borttagna renderaren har ersatts av
GUI-kontrakt och webbläsarprov. Motorns tester är kvar.

Automatiskt max-HP och initiativ beräknas från utrustningens effektiva CON/DEX;
Luckstone räknas vid initiativ. Kort vila använder effektiv CON. Grundegenskaper
lagras utan föremålsbonusar. Manuellt max-HP och initiativ förblir manuella.

## Kortvyer, anteckningar och touch · 1.26.0

`desk-card-views.js` håller referenser till rollpersonens inventarie och magi i
layoutens `cardViews` v1. Kortvyer har egna ID:n, rubriker och urval, men skapar
inte kopior av föremål eller besvärjelser. Flera inventorykort kan visa olika
föremål, och flera magikort väljer befintlig besvärjelse med dropdown. Även
artbesvärjelser kan väljas. Att lägga undan eller ta bort en kortvy ändrar inte
rollformuläret. Gamla layouter utan `cardViews` läses som tomma. Grundkort och
befintliga undanlagda kort bevaras. Föremålsgruppens val sparas per kort.

`desk-notes.js` 1.0.0 skiljer en inledande etikett, t.ex. Uppdrag, från resten av
en genererad spelledaranteckning utan att förlora originaltexten. Kortet visar
hela texten och kan redigeras direkt; scenfält och kort använder samma text.
Gemensam blocklayout, radavstånd och linjebakgrund följer även mjuka radbrytningar,
tomrader och långa anteckningar. Text klipps inte efter 125 tecken.

`purse-card-ui.js` håller börsens öppna reglage och ändringsbelopp som tillfälligt
UI-tillstånd. Pekning eller fokus utanför kortet stänger reglagen. Mynt- och
inventarieändringar uppdaterar skrivbordet utan automatisk omfokusering.
`combat-participant-actions.js` 1.0.0 återläser saknad deltagarattacklista från
det sparade statblocket och normaliserar dess träff-/skadefält. Detta ändrar
inte deltagarens HP, initiativ eller tillstånd. Stridens sparformat är oförändrat.

## Kortnamn, bilder och ren uppstart · 1.27.0

Stridsupplägg, stridstillfällen och sparade slumpmöten har ett direkt redigerbart
namn på kortet, även hopfällt. `desk-card-name.js` 1.0.0 håller normalisering och
redigeringsbeteende separata; Enter avslutar, Escape återställer och tomt namn
får standardnamn. ID, parent och planlänkar förblir oförändrade.
Scen-, äventyrs- och aktkort har en synlig öppna-knapp direkt på kortet;
kampanjkort behåller Öppna kampanj. Rubrikklick öppnar fortfarande detaljer.

Bildväljaren har en uttrycklig Ladda upp bild-åtgärd. Bildkortets sidopanel tar
emot rasterbilder, visar förhandsvisning och erbjuder större visning.
`desk-image.js` håller inläsning/komprimering och `aventyrsbordet.desk-image` v1
separat från GUI och layout. Bilddata sparas inbäddade på kampanjens bildpost.
Fel vid inläsning eller sparning lämnar tidigare bild kvar. Bibliotek och scenens
bild-/kartval bygger på faktiskt sparade poster.

Start-HTML innehåller inga förhandsifyllda exempel på kampanj, kort, bildbibliotek
eller scen-/kartöverlägg. Den gamla statiska kortrenderaren, exempeldata,
specialregler för exempel-ID:n och inläsning av en äldre demo-sparnyckel är
borttagna. Inledande kontext är neutral tills verklig kampanj återöppnas.
Användarens redan sparade kampanjer läses oförändrat.

## Filval, bildklick, bibliotek och scenöversikt · 1.28.0

Alla native filvalsknappar delar färg, bakgrund, kant och rundning med `.secondary`
via `::file-selector-button`. Bildens förhandsvisning är en tillgänglig knapp
på kortet och i sidopanelen; den öppnar större bild. Den separata knappen för
större bild är borttagen.

Bibliotekets bild-/kartposter och sparade stridskartor har Radera med bekräftelse.
`library-materials.js` 1.0.0 rensar materialposten samt scen- och layoutreferenser
utan att ändra orelaterade poster. Stridskartmallar kan tas bort medan redan
sparade striders kartögonblicksbilder bevaras. Sparfel återställer tidigare data.
Bibliotekets öppna- och raderaknappar är syskon, aldrig nästlade knappar.
Karteditorn är 1.6.0 och använder samma raderingslogik.

En scen visar äventyrets bakgrundskort som översikt, med äventyrskort som reserv
om bakgrundstext saknas. Scenens eget kort visas aldrig på dess eget skrivbord,
inte heller om äldre layout har en självplacering. Scenens redigeringsåtgärd
finns i skrivbordsnavigeringen. Öppna och Redigera ligger bredvid varandra på
kampanj-, akt-, äventyrs- och scenkort samt översiktens äventyrsmål.

## Scenens innehållsöversikt · 1.29.0

På scenens skrivbord ersätter `scene-overview.js` 1.0.0 den tidigare
äventyrsöversikten med en läsbar projektion av scenens egna fält: läs högt,
insatser, möjliga vägar, speltid, alternativ öppning/uppdrag, ledtrådar och
spelledarstöd samt eventuellt utfall. All text visas utan klippning. Projektionen
har inga knappar, ingen navigering eller detaljpanel vid klick. Den går att
placera på canvasen; en ny översikt undviker redan sparade kortpositioner.
Noteringsändringar uppdaterar innehållet direkt. Befintliga källdata och
spar-/delningsformat ändras inte. Äldre självplaceringar och äventyrets gamla
översikt visas inte inne i scenen.

Äventyrets privata spelledaranteckning visas som ett eget redigerbart kort på
äventyrsskrivbordet när den innehåller text. Kortet sparar direkt till
`Äventyr.note`; scenanteckningar ligger kvar på respektive scen.

De nya navigationsknapparna på kampanj-, akt-, äventyrs- och scenkort visar
bara Öppna och Redigera. Befintliga sidopaneler och skrivbordsnavigering behåller
sina beskrivande texter.

## Översiktspaneler, kopplingslinjer och centrering · 1.30.0

Äventyrsöversikten har inga Öppna-/Redigera-knappar på kortet. Både äventyrs-
och scenöversikt öppnar detaljer vid klick; sidopanelen har Redigera för rätt
källpost och ingen självrefererande Öppna-åtgärd. Scenöversikten behåller sina
fulla innehållssektioner och saknar synliga knappar på kortytan. Dess detaljer
kan också öppnas via tangentbord.

Scenöversikten förbinds med linjer till alla framlagda innehållskort i scenen.
Linjerna beräknas från aktuella kortgränser och följer dragning, zoom, ändrad
text, undanläggning och radering utan att sparas som dubbla innehållslänkar.

Vid navigering till kampanj-, äventyrs-, scen- eller rollpersonsskrivbord ramas
innehållet in automatiskt. Fokusera centrerar kortgruppen i canvasens synliga
klientyta och behåller tillräcklig rullningsmarginal även vid låg zoom. Hjälpraden
för musdragning och zoom döljs fem sekunder efter att skrivbordet öppnats. Material
som öppnas från biblioteket ramas också in.
Vanliga sidbyten till formulär/listor börjar överst. Uppdateringar i samma vy,
som mynt, inventariekvantiteter och anteckningar, ändrar inte utsnittet.
## Äventyrskartan · 4.0.0

`adventure-map-model.js` äger kontraktet `aventyrsbordet.adventure-map` v4.
Kampanjsparningar i v1, v2 och v3 normaliseras när kartan öppnas. Kartan lagras separat per
äventyr med slumpfrö, bakgrundsval och flyttbara delar med normaliserad position
och storlek. Automatiska ortsikoner uppdateras efter strukturerad platstyp; ikoner
som användaren själv valt markeras manuella och ändras inte vid återöppning.
Den använder inte stridskartans rutnät eller stridsregler.

`adventure-map-art.js` v4 bäddar in de 58 SVG-filerna från kartarkivet. Bakgrunden
kommer från `kartdelar_bakgrund.svg`; kategorierna är Bakgrund, Orter, Terräng,
Vatten, Broar och Symboler.
Visningsnamn numreras i stigande ordning inom varje motivfamilj. Bro 1 och Bro 2
är mörkare än de övriga broillustrationerna. Den tidigare grafikuppsättningen och
dess bildnycklar är borttagna; äldre bildnycklar normaliseras till det nya bibliotekets standardbild.
`adventure-map-view.js` ritar vald bakgrund, illustrationer och personmarkörer.
`adventure-map-builder.js` 1.2.0 sköter skrivbordets kort, stor vy och sidopanel.
Den lyssnar på `ab:adventure-generated` från kampanjbryggan för att skapa kartan
utan att lägga till en textbaserad kartpost i äventyret.
Grafikbiblioteket visar hela urvalet i kategorier; ortsikoner kan bytas direkt,
och bakgrunden kan väljas i editorn. Kartdelar går att flytta och skala med två
pekare; sidopanelens storlekskontroll finns som alternativ. Storleken är relativ till
kartytan, så symbolernas avstånd och fotavtryck är konsekventa i editor, stor vy och minivy.
En svag skugga markerar vald illustration i redigeringsläget. En kartdel som flyttas
får högsta lagerordningen; enbart markering ändrar inte lagerordningen.
Tom kartbakgrund avmarkerar vald del och öppna grafikpaneler behålls efter redigering. Kartgeneratorn väljer
ortsikoner från kategorin Orter. Vattenikoner för orter väljs enbart utifrån
strukturerad platstyp; ortsnamn, beskrivningar och anteckningar klassificeras inte.

När kampanjbryggan sparar ett genererat äventyr skapas automatiskt en första
slumpad karta. Platser hämtas från dess scener och äventyrskontrakt. De läggs ut
på den uppladdade SVG-bakgrunden med landskapsillustrationer. Kartan blir ett
kort med minivy på kampanjens och äventyrets skrivbord.
Kortets lilla etikett är `Karta`; dess rubrik använder öppningsscenens platsnamn följt
av `översiktskarta`. Klick på minivyn öppnar stor vy. Verktygsradens kartknapp på äventyrs-skrivbordet
skapar en äventyrskarta och går inte via den generiska textbaserade `Karta`-posten.
Redigering låter spelledaren dra, namnge och radera kartdelar, lägga till
illustrationer och återställa äventyrskopplade
platser. Rollpersoner och spelledarpersoner kan läggas till som markörer. En
ytterligare karta kan skapas från äventyrets sidovy. Kartor och ändringar sparas
genom kampanjens befintliga lokala sparflöde.

## Fristående person- och platsgenerator

Personer och platser som sparas från generatorn läggs på kampanjens rotskrivbord
och öppnas där. Tomt personfrö betyder ny slumpning; ett uttryckligt frö ger
fortsatt reproducerbara resultat. Platsväljaren visar bosättningar, byggnader, ekonomibyggnader och läger som kan skapas fristående. Stadsdelar skapas internt för städer och visas med svenska etiketter. Platsförhandsvisningen visar separata, seedade dimensionsfält. Lägesrader använder objektets namn med korrekt bestämd form och platsens valda miljö. Byar och städer får bostadshus; gårdar och ekonomibyggnader väljs efter behov och är inte obligatoriska i varje bosättning. Hus, lager, lador, verkstäder och djurhus har plats, exteriör och interiör. Handelsbodar får även utbud från befintlig underklass; värdshus får meny och rum från befintligt innehåll. Arkiv och bibliotek får samling och tillträde. Palats får egna rum med ID och ägarrelation. Läger får innehåll, skydd/perimeter, bevakning och seedad lägerpersonal. Palats får seedad hovmästare och portvakt. Tomma verksamhets- och personalrutor visas inte. Samma frö reproducerar valen, medan platspositionen varierar mellan frön även inom samma område.
Typnamn visas bara en gång när platsens namn redan är samma som den svenska typen.
På skrivbordet behålls personalen grupperad per verksamhet, och den generella
platsbeskrivningen visas i detaljvyn.
