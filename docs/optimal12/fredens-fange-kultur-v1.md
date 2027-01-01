# Fredens fånge · rikesprofiler

## Produktbas och källor

- Produktbas verifierad mot `origin/main`: `352d0603ffdc5e2dbf9b8517cbf2e8741472ce0b`.
- Produktadapter: Optimal `1.2.1`; funktionsberättelse: `optimal-12-function-story/4`.
- Berättelse-ID: `fredens-fange-kultur-v1`, innehållsrevision `1`.
- Grundmanus: [`fredens-fange-grundmanus.txt`](../manus/fredens-fange-grundmanus.txt), SHA-256 `66a55e5bfa95844d909d06996e0b96fa2af0b85a46042b62b8ad398199019be7`.
- Kulturkälla: ChatGPT Space-sidan `Kulturinventering – D&D 5e`, `page://page_81e435c790308191a20a10ff94bc5f4f`.
- Cellmanifestet [`fredens-fange-kultur-v1.yaml`](fredens-fange-kultur-v1.yaml) är en platt lista med sex kompletta alternativa celler. Rike väljs som separat produktaxel; YAML:en skapar ingen korsprodukt.

## Funktionsrelationer och celler

- A: Tronföljaren vill själv avgöra sitt hem och sin tron; en dynastisk maktplan vill binda hennes framtid.
- B: De älskande vill själva välja varandra; en finansierad krigsförevändning vill skilja dem åt och få rikena att angripa varandra.
- C: Överlevande vill föra fram ett gemensamt vittnesmål; krigshetsare vill låta vedergällning stänga det.

A1/A2, B1/B2 och C1/C2 fyller varsin relation. Varje cell har egna personer, platser, scener, handlingar, följder och tre seedplotter. Variant 1 ligger närmast manusets orsak och uppdrag. Variant 2 behåller samma funktion men byter konkret händelsekedja, bevis, ingripande och följd. Cellerna kombineras inte med riken.

## Rikesprofiler

Rikena är exakt produktens sex rikevärden. Profilen anger vilken lokal beslutsordning rollpersonerna först möter, inte rollpersonernas etnicitet. De två ursprungsrikena finns kvar i berättelsen, men profilen för det andra riket modelleras inte separat eftersom den aktuella produktaxeln väljer ett rike.

| Produktvärde → kulturinventering | Använda kulturdrag | Spelbar påverkan |
| --- | --- | --- |
| `south` → Sydrikena | Furste/oligarki och dynastisk legitimitet; handelshus och skriftliga kontrakt; storfamilj och kompensation. | Palatsrådet kan skjuta upp ett anspråk. Motförseglade avtal blir bevisväg. Arvingens och handelshusens samtycke krävs; obestyrkt vittnesmål riskerar kredit. |
| `heartlands` → Hjärtlanden | Feodal monarki och kronans lag; sigillbrev och namngivna vittnen; hushåll och böter. | Kronans fogde prövar anspråk. Sigillbrev plус två vittnen blir bevisväg. Arvinge och laglig hushållsföreträdare hörs var för sig; obestyrkt anklagelse kan ge böter. |
| `north` → Nordlanden | Ting och erkännande; muntlig ed; bosättning/släkt och gästfrid/förlikning. | Bosättningens ting avgör erkännande. Grannars vittnesed blir bevisväg. Arvingen måste svara själv; bruten ed kostar gästfrid och kräver förlikning. |
| `elves` → Alviska | Äldsteråd och husets succession; minnesrit/arkiv; utvidgat hus och återställande. | Husets äldsteråd prövar succession. Bevittnad minnesrit blir bevisväg. Arvingens eget svar och rådslag krävs; arkivöppning utan samtycke kostar tillit och vittnestillgång. |
| `orcs` → Orchiska | Klanförbund och klanstöd; råd och vittnesed; gottgörelse till klan. | Klanrådet avgör om anspråket erkänns. Två oberoende klanvittnen blir bevisväg. Arvingen svarar själv; ett fallerat anspråk kräver gottgörelse till skadade hushåll. |
| `dwarves` → Dvärgiska | Bergamonarki och ättens arvsrätt; runed/registrering; runmästare och skuld/återställande. | Runmästaren prövar arvsrätt mot hallregister. Ristad ed med två hallväktare blir bevisväg. Arvinge och ätteråd godkänner användningen; falsk fordran bokförs som skuld och kan stänga verk. |

Dragurvalet är en konkretisering av sidans breda kulturinventering, inte påstående om att det är sidans enda möjliga tolkning. Profilerna påverkar platskrav, öppningshandling, belägg, samtycke och bakslag genom befintliga adapterfält.

## Manusets konkreta detaljer

Dispositionen nedan gäller detta innehåll. En återanvänd funktion betyder inte att den ursprungliga formuleringen ligger kvar som standardprosa; öppning och bakgrund renderas från cellens seedplotter.

| Manusdetalj | Disposition |
| --- | --- |
| 1 100 år, rivaliserande riken, fredsavtal och årligt/generationsvis barnutbyte | Återanvänd som funktionskomponent; cellernas seedbakgrund uttrycker fred genom dynastiska band utan att låsa ålder, ritual eller formel. Exakt 1 100 år utelämnas från renderingen. |
| Barnen blir diplomater/härskare; monument, skolnamn, sånger och berättelser | Utelämnas. |
| Ung fredsgisslan vägrar återvända, fosterriket är hem, hon har vänner/fosterfamilj | Återanvänds i A/B/C som hemval och lojalitetskonflikt; cell- och seedvärden bestämmer aktörer och omständighet. |
| Flera dödsfall gör henne ensam arvinge; ena riket ser drottning, andra dotter; hon bad inte om rollen | Återanvänds i A1/A2 som arvsrätt och tvång; ersätts i B/C av deras alternativa hot och mål. Exakta tidigare dödsfall utelämnas utanför A1:s plotpool. |
| A: fest, sändebud, jaktolycka, krona från fadern, hemlig varning, mördat sändebud, försvunnen arvtagare och våldsspår | A1 seedpool återanvänder eller ersätter dessa led med journalvittne, ryttarspår, sadelmärke eller intrångsspår. A2 ersätter dem med hemkomst/äktenskapsfullmakt och villkorat samtycke. Ingen konkret led är fast. |
| A: släkting undanröjer arvingar, tvångsäktenskap med son, svag maktbas, fosterfamiljen anklagas | A1 återanvänder funktionen att tvinga fram tronanspråk/äktenskap och lägga skuld på fosterfamiljen; exakta släktroller och mordplan är seedpoolvärden eller utelämnas. A2 ersätter med en sammanslagen fullmakt som kan skilja hemkomst från äktenskap. |
| A: konspiratörers bundsförvanter vid båda hoven, kidnappning, vittnen, skog/borg, bröllop, kronans val | Återanvänd som möjliga handlingar eller följder i A1:s scener/seedpool. Avbrytande av bröllop, gamla borgar och specifika hovbundsförvanter utelämnas där de inte är valda. A2 ersätter dessa med rådets prövning, vittnesval och fullmaktsbevis. |
| B: flerårig kärlek, tronföljare, gemensamt liv, möjlig dubbelkrona, religiöst motstånd och främmande kungariken | Återanvänds som relation och maktinsats i B1/B2. Flerårighet, religiösa ledare och exakt dubbelkronad dynasti utelämnas eller ersätts av respektive seedplot. |
| B: flykt, angripet följe, försvunnen tronföljare, skadad gisslan, hämndkrav | B1 återanvänder kärnfunktionen men seedplotten väljer mantel/fästning, vittne/jaktled eller falskt dödsbud. B2 ersätter med betalningsjournal, två brevkopior eller hamnlista. |
| B: utländsk allians finansierar hovmotståndare; fånge ska mördas och skulden läggas på födelseriket | B1 återanvänder finansierad manipulation och falsk skuld men varierar betalare, bevis och tidsfrist. B2 ersätter med konkret ekonomiskt spår som inte ensamt bevisar uppdragsgivarens motiv. |
| B: följa angripare, legosoldater, avlägsen fästning, skydda paret, förhindra krigsberättelse, gifta sig/avsäga sig kronor | Återanvänds där motsvarande cellscen väljer sökande, vittneskydd, fångräddning eller falskt brev. Legosoldater och avsägelse av kronor utelämnas; parets fria val hålls kvar. |
| C: årlig högtid, palats över floden med varsin rikshalva, tidigare gisslan | C1/C2 återanvänder palatsmöte och äldre vittnen, men den årliga högtiden, palatsets exakta arkitektur och gästers fullständiga yrkeslista utelämnas. |
| C: brand, rasad bro, mördade fredsförsvarare, överlevande tronföljare och dödad barndomsvän/bror | C1 seedplotter återanvänder brand/evakuering som funktion; C2 ersätter angreppet med sabotage mot gränsfredens order och överlevande veteranvittne. Brokollaps och barndomsväns död är inte låsta. |
| C: båda rikena anklagar varandra, arméer marscherar, revanschistiska adelsmän och militära ledare | Återanvänds som konfliktfunktion och tidsgräns. Exakt organisering, motivhistoria och marschordning utelämnas eller ersätts med cellens seedplot och valbara scener. |
| C: rädda överlevande, skydda vittnen, rädda splittrade familjer, avslöja krigarätter, stoppa strid/föra arvingen inför armén | Återanvänds som olika spelhandlingar och utfall i C1/C2. Varje scen knyter aktörer, plats, handling och möjlig följd; listan återges inte som fast berättartext. |
| C: arvingen måste återvända/acceptera kronan men offrar fosterland och framtid | Återanvänds som val mellan egen röst, tronanspråk, civilt skydd och vapenvila. Ett förutbestämt kronval utelämnas. |

## Prov och gränser

- Den faktiska produktadaptern kör sex celler över sex riken: 36 kombinationer. Provet kontrollerar plats- och personlänkar, tre NPC-profiler med läsbara mål, minst två meningsfulla handlingar per scen, kulturprofilens beslut/bevis/följd samt åtskild krok och öppningsuppläsning.
- Varje cell körs med tre olika seeds medan gren, variant och rike hålls fast. Alla seedpar skiljer sig i bakgrundens händelse, uppläsning, öppningshandlingens villkor, tillvägagångssätt, framgång och bakslag.
- `fält.historia` är tomt. Ingen fast källbakgrund eller seedmening som läggs ovanpå en konkret bastext renderas.
- GUI-provet kunde inte starta i worktree eftersom `playwright` saknas; produktadapterns 463 Node-prov passerar.
- Begränsning: en rikeaxel profilerar en lokal beslutsordning i taget. Produktkontraktet har inte två självständiga rikeval för de två härskarrikena. Platsnamn och exteriör/interiördetaljer kommer fortsatt från ordinarie platsgenerator; den kulturella påverkan ligger i platsens användning/krav och spelhandlingarnas mandat, belägg och följder.
