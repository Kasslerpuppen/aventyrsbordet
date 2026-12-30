# 1000 år av skuld · Optimal 1.2 r1

## Produktkontrakt

- Story-ID: `optimal-1000-ar-av-skuld-v1`.
- Optimal: `1.2.1`; innehållsschema: `optimal-12-function-story/4`; innehållsversion: `2`.
- Orsakspaket: A betalningsvägran, B spärrad avräkning, C beslagsorder.
- Berättelseaxlar: `rescue` (`spannmål` / `hamninfrastruktur`) och `burden` (`hamnlag` / `småhandel`). Samma två axlar gäller för A, B och C.
- Alla tolv kombinationer finns i `cellVariants[cause][rescue][burden]`. Varje cell väljer sin bakgrund, öppning, rollslots och fyra axelscener. Kompileringen ger öppning, två rescue-scener och två burden-scener; den sista burden-scenen är avgörandet/efterspelet.
- Öppningens axelsignaler är fullständiga meningar. Alla 48 senare uppläsningstexter har konkret situation och tryck före sina handlingar.

## Fältkoppling

- Cellens tre bakgrundsstycken går till Optimal-äventyrets bakgrundskort.
- Varje cellöppning väljer egen `opening.scene`, `opening.place`, `opening.people`, uppläsning och öppningshandlingar.
- Varje scenblock innehåller lästext, spelledarstöd, flera personslots, platsprofil och egna handlingskort. Handlingsfält mappas till villkor, tillvägagångssätt, framgång och bakslag.
- Platskort använder projektets `makeScenarioPlace` och `PlaceEngine.createOrdered` med `place-order/1.2.0`, genererat ortnamn, etablerad basfunktion och scenens fysiska krav. Kraven ligger kvar i `placeContext.requirements`; adaptern skickar dem inte som `description`. Den visade texten är `generated.description`, som platsadaptern bygger av PlaceEngines genererade `descriptionDimensions` när beställningen inte har egen prosa.
- Personslots går genom `generateNPC` med yrkesprofiler från NPC-generatorns ordinarie katalog och Platsgeneratorns `placeProfessions`. Berättelserollen och dess kravtext bevaras på personkortet. Statblock skapas som standard och knyts till personkort och scener.
- Orsak och axelvärden lagras i Optimal-koden. Omval läser den nya kompletta cellen och lämnar övriga val låsta.

## Verifiering

- `node --test tests/optimal12-1000-ar-av-skuld.test.js`: 3/3 godkända.
- `node --test tests/optimal12-product.test.js tests/optimal12-1000-ar-av-skuld.test.js`: 9/9 godkända.
- Matrisprovet genererar samtliga tolv kombinationer, kontrollerar fem scener, plats- och personkopplingar, statblock, tolv unika öppningar, hela meningar och minst 16 ord per senare scen.
- Omvalsprovet kontrollerar varje alternativ från samtliga tolv ursprungsceller; bakgrund, öppning och minst två senare scener ändras medan övriga val står kvar.
- Spar-/återladdningsprovet använder kampanjbryggan och bekräftar fem scenkort, tre personkort och slutscensmarkering.
- Platsprovet bekräftar att det visade fältet är PlaceEngine-prosa och att den fasta vågbrytardetaljen finns kvar bland strukturerade krav.
- Fristående preview byggd från commit `073d94650455126939d94651fee0dcae934aed9e`. Browsern blockerade lokal `file://`-öppning med sin URL-policy, så klickprov kunde inte genomföras.
