# Äventyrsklubben: separat projekt och bredare kärna

29 november 2026

Arbetet fortsätter i ett separat Site-projekt med eget namn, Git-repository,
adress, browsernyckel och exportnamn. Äventyrsbordets publicering och data lämnas
kvar. Befintliga verktyg och design är bevarade.

Aktuell innehållsutgåva har fem konfliktmönster, fem spelstrukturer och fem
funktionella fokus. Av 125 teoretiska kombinationer har 86 redaktionellt och
mekaniskt stöd. De övriga väljs bort i formulär, frön och deländringar.

Försvinnande, falska anklagelser och ömsesidiga beroenden tillför olika orsaker,
belägg, resurser och följder. Undersökning, försvar och delade insatser har egna
platsfunktioner och handlingsmöjligheter. Kurirlag kan dela upp sig genom
frivilliga åtaganden; verifierad information kan överleva originalet.

Ett fjärde världsvillkor skiljer en oberoende ersättning från både originalets
läge och den faktiskt genomförda hjälpen. Tidigare innehållsutgåva är bevarad i
egna moduler så att sparade fakta inte konverteras vid läsning eller omslagning.

Se [README.md](README.md) och [MOTOR_V3.md](MOTOR_V3.md). Följande äldre
anteckningar är historik från den första prototypens utveckling.

---

# Ombyggnad: konflikt, upplägg och fokus

29 november 2026

Nya användargenereringar använder nu ett avgränsat försök med separata
konfliktmönster, spelstrukturer och funktionella fokusprofiler. Två konflikter,
två upplägg och tre fokus ger 12 kombinationer att pröva. Variation i namn och
miljö räknas separat och används inte för att blåsa upp antalet spelstrukturer.

Fokusbyte påverkar metoderna: bära och ransonera ett föremål, få en persons
frivilliga hjälp eller utbilda en ersättare, hålla eller kringgå en plats.
Kapplöpningen tillför en mellanplats och en separat möjlighet att hejda
motpartens genomförande. Hjälpbehov, aktiv plan och motpartens förmåga att
verkställa den är skilda världsvillkor. Registrerade insatser kan ändra dessa;
förhandsvisning gör det inte.

Äldre äventyr, delade personer, egna texter och spelad historik bevaras.
Deländringar håller kvar ort och identiteter; spelade original blir separata
varianter. Nya platskort byggs när en deländring kräver det.

Den fulla beskrivningen och den fortsatta bedömningen finns i
[MOTOR_V3.md](MOTOR_V3.md). Fokus är att spela och jämföra den här lilla kärnan
innan fler profiler eller konfliktmönster läggs till.

Tidigare genomgångar följer som historik.

---

# Utbyggnad: namn, fynd och konfliktfamiljer

Rollbesättningen använde NPC-generatorn men skrev över dess namn från en lista med 16 namn. Överskrivningen är borttagen. Tio namntraditioner och gemensam historik används i nya NPC-kort, rollbyten, rollbesättning och platsnamn. Äldre sparade namn och mötesminnen behålls.

55 källbelagda magiska profiler och 38 grundvapen har lagts till, med kompatibilitetskontroll, sällsynthet, attunement och fullständigt avgränsad SRD-regeltext. Utseende och ursprung är uttryckligen berättelsedetaljer. Sparade föremål ingår i säkerhetskopian.

Situationsbiblioteket omfattar 16 konfliktfamiljer och 24 orsaksvarianter. Fyra nya familjer har tre orsaker var med egna fakta, ledtrådar och motiv. Historiken tar hänsyn till familj och typ. De ursprungliga grundfakta är oförändrade för sparad kompatibilitet. Försvar har fått en konkret hållpunkt och följd när skyddet brister. UI skiljer äventyrstyp från spelton. Efter granskning av felmärkta försvarsexempel har en innehållsbaserad kompatibilitet lagts till. Motorn tillåter nu 110 kombinationer av orsak och typ, totalt 5 940 ramkombinationer. Försvar kräver ett konkret framryckande hot; broproblemet och nattavtalet spärras för typen. Typreglerna gäller även delval och omslagning. Äldre sparade val laddas utan omklassificering och får en begriplig rekommendation.

Kvarvarande gräns: de flesta ursprungliga familjer har fortfarande en orsak och varje situation har tre huvudaktörer samt fyra eller fem platser. Att utöka antalet orsaker och att öppna nätens storlek ger mer verklig variation än fler kosmetiska kombinationer.

---

# Genomgång av Äventyrsbordet

29 november 2026

## Innehållspåfyllning och fler typer

Biblioteket omfattar nu tolv grundorsaker och sex äventyrstyper. De tre nya typerna har egna nätverk, mål och lösningar: expeditionens färdvägar och återfärd, försvarets konkurrerande prioriteringar och förhandlingens prövbara åtaganden. Varje orsak innehåller konkret typstöd.

En gemensam katalog kopplar monster till etablerade 5e-profiler och källor i SRD 5.2.1. Slumpmöten genererar inte längre egna motståndarnamn med påhittade profilvärden. Äldre sparade underlag och spelhistorik bevaras. NPC-kortens sektioner för utseende och direkt spelstöd ligger överst. Kombinationstesterna omfattar 3 888 kombinationer.

## Ny situationsmotor, version 2

Den synliga generatorn använder nu en separat modell som genererar grundorsak först och härleder fakta, aktörer, platsnät, belägg och hot. De tidigare sex uppdragsmallarna finns kvar för äldre material. Nya situationer använder tre olika typregler och fyra begränsade faktabibliotek, med separat press, relation och handlingskostnad.

Den avgörande förändringen är ansvarsfördelningen: skrivna grundfakta i `causes.js`, ren generering och kontroll i `causal-engine.js`, presentation i `causal-view.js` och verkligt spel i `model.js`. Ett planerat hotsteg är aldrig ett spelat utfall. Utlösare och ändrade förutsättningar registreras av DM på det aktiva spelmötet. Att rädda någon häver inte automatiskt en pågående resurskris.

Lås skyddar valen, medan deras härledda följder får byggas om. Nya grundorsaker får nya platskort; återanvända personer och tidigare spelmöten skrivs inte över. Egna texter behålls med en uttrycklig granskningsnotering. Sju strukturkontroller och hela kombinationsbiblioteket testas automatiskt. Tempo och textens kvalitet behöver fortsatt speltestas.

Äldre genomgång och tidigare steg följer nedan som historik.


Projektets starkaste grund är de delade korten: en NPC eller plats har en identitet och kan återkomma i flera äventyr. Generatorn bör bygga situationer runt dessa kort, och spelade händelser bör ligga kvar som historia när planeringen ändras.

Den största bristen i arbetsflödet var att flera kontroller hade vuxit fram för samma uppgift, med olika beteende för original och varianter. Den största logiska bristen var att spelhistorik delvis härleddes från NPC-minnen, vilket missade spelade scener utan NPC:er.

## Åtgärdat i denna genomgång

| Område | Brist | Förändring |
| --- | --- | --- |
| Äventyrets delar | Samma sju delar kunde slumpas både i panelen och i en separat dialog. | En panel för markering, lås, egna val och omslagning. En gemensam knapp för valda delar. |
| Original och varianter | De två vägarna använde olika standardval. | Samma ändringskontroll för slumpning, manuellt val och egen del. Spelade original skyddas. Nytt uppdrag till ett sparat äventyr blir en variant. |
| Återställning | Ett sämre omslag av ett ospelat original kunde inte enkelt återtas. | Ångra senaste ändringen när inga senare redigeringar eller spelhändelser tillkommit. |
| Scenlogik | Register, minnesekon och färdvägar fick samma generella lästext och råd om omvägar. | Rubrik, uppläsning och DM-stöd följer den valda ledtråden eller vägen. Slutmötet använder rätt platsbeskrivning. |
| Omfattning | Ett kort äventyr fick ofta två extra konflikter utöver grundkonflikten. | Nya korta äventyr får normalt högst ett extra hinder eller en vändning. DM kan uttryckligen kombinera båda. Längre äventyr använder delarna i planering och förhandling. |
| Egen text | Scen- och äventyrsredigering visade interna markörer. | Läsbar text i formulären. Oredigerade fält behåller sina dynamiska kopplingar; egna omskrivningar sparas som egen text. |
| Spelhistorik | En arkiverad scen utan NPC:er kunde felaktigt räknas som ospelad. | Alla spelmötesposter räknas. Anteckningar, sammanhang och avslut sparas på scenposten även när inga NPC:er deltar. |
| Nya spelmöten | Föregående spels händelsetext kunde följa med som om den hänt igen. | Aktuella anteckningar skiljs från tidigare spel. Historiken visas i scenen. Explicit ny förberedelse behålls. |
| Platskopplingar | Ett sparat äventyr kunde välja ett osparat kort från ett annat utkast och därefter få en ogiltig säkerhetskopia. | Scenredigering erbjuder biblioteket och det egna utkastets kort. Kopplingen kontrolleras före ändring. |
| NPC-byte | Ny generering för en roll använde inte alltid samma matchning som första genereringen. | Samma yrkes- och egenskapsmatchning används. Aktiva sceners nya deltagare får minnen direkt. |
| Giltiga kombinationer | Ett känt omöjligt val upptäcktes först när DM tryckte Spara. | Oförenliga alternativ är inaktiva i väljaren. Samtidig slumpning av flera delar kan fortfarande hitta en fungerande kombination. |
| Variation och kontinuitet | Samma plats kunde räknas flera gånger i historiken, och äldre äventyr kunde få ny titel vid detaljbyte. | Variationshistoriken räknar unika kort. Titeln behålls när detaljer ändras. Fler startplatser än värdshus används. |
| Navigation | Flera likadana knappar konkurrerade om samma handling. | En spelknapp i äventyrsvyn, tydligare fortsättning av utkast och färre dubbla kortkontroller. |

## Motorns grund: från grundstory till situation

Grundstoryerna band ihop uppdrag, dold sanning och en given väg till slutmötet. Det gav sammanhang men gjorde att även bred flavour-variation återkom till samma spelstruktur. Målet för motorn bör vara att skapa en begriplig situation som kan förändras av gruppen.

| Del | Ansvar |
| --- | --- |
| Uppdrag | Vad någon vill uppnå och vad ett möjligt lyckat resultat innebär. Ett mål säger inget om vilken lösning gruppen väljer. |
| Sammanhängande fakta | Personer, platser, föremålets funktion, motpartens intresse och trycket utifrån. Delar behöver bindas till rätt uppdrag för att passa ihop. |
| Spelbara möjligheter | Möten, undersökningar och färdvägar som gruppen kan välja mellan, kombinera, återvända till eller hoppa över. |
| Följder | Möjliga vinster, kostnader och bakslag som stöd för DM. En följd blir spelhistorik först när DM sparar vad som faktiskt hände. |
| Spelhistorik | Ett separat lager med faktiska deltagare och utfall. Omslagning av planeringen skapar inga händelser. |

Det första steget är genomfört för nya äventyr. Komponentkontrakten i `objectiveProfiles` har skilts från äldre berättelsetext. `situation.js` beskriver mål och fakta och bygger scenmöjligheter med flera vägar vidare. Första scenen erbjuder både det konkreta spåret och kontakt med motparten. Längre äventyr har även hjälp och villkorssamtal. Platskopplingar och vägar bygger på scenidentitet och funktion, inte på att en scen måste spelas före nästa.

I gränssnittet kan DM granska vägar, möjliga lösningar och deras följder. Under faktiskt spel kan ett eget eller föreslaget utfall sparas. Det uppdaterar scenposten och berörda NPC-minnen automatiskt. En aktiv notering kan återtas; avslutade spelmöten behåller sina versioner. Ett äventyr kan avslutas även när flera scenmöjligheter aldrig behövdes. Inga attityder ändras utifrån gissningar om hur en NPC borde reagera.

Samma genomgång fångade två innehållsproblem: kontaktuppdrag använde motiv om oförklarade försvinnanden, och skyddsföremål saknade ibland en förklaring till sin funktion. Nya kontaktmotiv gäller budskapets ärende; nya skyddsföremål säger vad de faktiskt åstadkommer. Fokusplatsen skickar inte längre gruppen längs samma spår tillbaka till sig själv. Äldre sparade äventyr behåller sitt upplägg och sina egna fält.

### Fortsatt riktning

Det finns fortfarande sex skrivna målprofiler och tre eller fem scenmöjligheter. Fler oberoende behov, resurser, motstridiga anspråk och mål behövs för större innehållsbredd. De bör läggas till som begripliga faktagrupper och regler för vilka delar som passar ihop. Grundstoryer kan bli valbara inspirationspaket som fyller några delar och låter resten variera.

En senare motor kan även använda kampanjens konkreta löften, skulder och olösta hot. Nu registreras dessa som utfall och anteckningar; de tolkas inte automatiskt som nya världsfakta. Det steget bör byggas på uttryckliga kopplingar till korten så att planerade möjligheter och faktiskt spel hålls isär.

## Modulernas ansvar

| Modul | Ansvar |
| --- | --- |
| `flavour.js` | Komponentkontrakt, sammanhängande faktagrupper, målanknytning, kompatibilitet och separat äldre berättelsetext. |
| `situation.js` | Uppdragsmål, scenmöjligheter, vägar vidare, möjliga lösningar och följder. |
| `situation-view.js` | Läsbart stöd för situationer och utfall, utan ändring av spelhistorik. |
| `scene-guidance.js` | Vad en scen visar och vilket stöd DM behöver för den aktuella undersökningen eller färden. |
| `model.js` | Identiteter, generering, ändringar, kampanjgrupp, spelmöten, minnen, tärningar och validering. |
| `narrative-editor.js` | Läsbar redigering som bevarar mallkopplingar i orörda fält. |
| `app.js` | Gränssnitt, ett gemensamt flöde för ändringar och lokal lagring. |

Biblioteken, tärningarna och mötesbudgeten kan behålla sina nuvarande grundfunktioner. Genomgången har stärkt kopplingarna mellan verktygen och lagt regressionskontroller kring de fel som hittades.

## Viktigast att utveckla härnäst

1. **Bredda situationernas innehåll.** Flera vägar och sparade faktiska utfall finns nu. Nästa steg är fler oberoende mål, intressen och resurser, tillsammans med fler sätt att nå samma information. Behåll de konkreta sambanden när antalet delar växer.
2. **Bredare slumpmöten med kampanjanknytning.** Sociala möten och upptäckter har ett litet skrivet urval. Ge dem egna kombinerbara mål, behov, förutsättningar och följder, med förslag på befintliga NPC- och platskort.
3. **Tydligare variantöversikt.** Visa vilket äventyr en variant kommer från och vilka delar som ändrats. Det gör det lättare att jämföra och välja bland flera bra versioner.
4. **Kampanjens öppna trådar.** Samla löften, skulder, oavslutade frågor och pågående hot kring de befintliga korten. Det skulle ge framtida generering mer konkret kampanjkontext.
5. **Referenser i helt omskriven text.** Oredigerade fält följer redan kort och parametrar. En framtida textredigerare kan låta DM infoga en NPC eller plats som en tydlig referens även inne i egen löptext.

Sparandet är fortfarande lokalt med export/import. Kontosynk och samarbete är separata produktsteg. Reglernas versionsprofil och ett bredare varelseunderlag bör också göras tydliga när encounterverktyget byggs ut.

## Verifiering och gräns

69 automatiska tester täcker bland annat kombinationer, lås, identiteter, rollpersonsnivåer, NPC-minnen, återspelning, anteckningar utan NPC:er, platskopplingar, import och migrering. Den senaste ändringen omfattar även alternativa vägar, scenordning, utfallsnoteringar, återtagning, avslut med ospelade scener, återspelning och ett integrationstest av appens händelsehanterare. Förhandsservern annonserade en adress, men HTTP-kontrollen från körmiljön kunde inte nå den. Webbläsarverktyget var inte tillgängligt för denna ändring, så dess visuella gränssnitt är ännu inte verifierat i en riktig webbläsare. I föregående genomgång har ändringspanelen, ångra, egen scenredigering, lås, oförenliga val, varianter, äldre äventyr, kortkopplingar och återöppning provats. Bibliotek, rollpersoner och säkerhetskopievyn har öppnats; ett tärningsslag och ett slumpmöte har genererats.

Detta är en produkt- och kodgenomgång med regressionstester. Längre speltester vid ett faktiskt spelbord, stora kampanjer och användartester på mobil återstår.
