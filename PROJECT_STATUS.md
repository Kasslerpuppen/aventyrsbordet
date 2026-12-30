# Projektstatus · Äventyrsbordet

Publicerad app: https://kasslerpuppen.github.io/aventyrsbordet/

## Produktbas

- Verifierad aktuell `origin/main`: `bdd6a5a10809a672129081f0dc8cec64633980a0`; enda produktentré är `dist/index.html`.
- Fokusera-provet centrerar mot canvasens klientyta. Kortgruppen kräver minst en halv viewport i rullningsmarginal även vid låg zoom; hjälpraden för skrivbordet döljs efter fem sekunder. GUI-körningen passerar dessa prov men stoppar senare vid `Alternativ öppning` i scenredigeraren.
- Optimal 1.2-produktadapter: `1.2.1`; berättelserna De sista arvtagarna v2 och Fredens fånge är registrerade i produktvägen.
- Karteditor: 58 SVG-illustrationer, datamodell v4; senaste `main` tar bort den oavsiktliga bakgrundsplattan från Sjö 3.

## Fristående platsgenerator

- Värdshus och handelsbodar har seedade exteriör-/interiörbeskrivningar; värdshus får meny, nattpris och rumskapacitet. Handelsbodar får butikstyp, lång varulista och lagersaldo. Handelsbodstyp visas bara när handelsbod är vald.
- Namn byggs av ett stort förledsbibliotek och butikstypens passande mellan-/slutled; svenska sammansättningar och genitivformer är hanterade. De 80 senaste namnen undviks per öppen generatorsession.
- Värdshuspriserna följer överenskommen D&D 2024 SRD-bas; handelsbodarnas varupriser är spelbara riktvärden.

## Punkt 5 · De sista arvtagarna v2

- Källhärledning, fryst kontrakt, värden, förprov och slutprov finns i `docs/optimal12/`.
- V2 körs som separat Optimal 1.2-generator genom ordinarie `dist/index.html`; tidigare berättelserevisioner har egna identiteter och generatorsträngar.
- A/B/C × sex riken: 18 celler; båda trådvalen i varje cell. V2:s fristående previewfilter visar endast synopsisrevision v2.
- PR #63 mergad till `main` i `9289f0120c421ce052069542ac728e2049272852`. PR-trädet och det lokalt testade trädet har samma tree-SHA `0a2337ceeb0dec577c1750c4d475b030e1c5344e`.
- Riktad produkt-/GUI-kontraktsvit: 9/9. Full Node-regression: 446/446. Browserprovet blockerades lokalt av saknat Playwright.
- GitHub Pages-körning #48 byggde och deployade framgångsrikt.

## Optimal 1.2 · Fredens fånge

- Ny fristående innehållsrevision `fredens-fange-v1`, Optimal 1.2.1, skapad från oblinkt manusutkast och provad genom den ordinarie produktadaptern. Källunderlag, generell startprompt och kandidat finns i `docs/manus/`.
- A/B/C visar endast gemensam PH-G plus respektive orsaksspecifik PH; varje axel har två realiseringar. PH-val styr scener, handlingar, utfall och sparad kod. A-ingressens åtta statiska källmeningar har renderingsregression.
- Adaptern projicerar flera rutter per handling och kompilatorn accepterar scener med action-listor. Generatorns editionsmatchning omfattar Optimal 1.2.x.
- Riktad produkt-/sparsvit 6/6; GUI-kontrakt 5/5; full Node-svit 458/458. Webbläsarkontroll blockerades av saknat lokalt Playwright-paket. Fristående preview byggs från lokal commit.

## Optimal 1.2 · 1000 år av skuld

- Innehållsversion `2`, story-ID `1000-ar-av-skuld-v1`; A/B/C korsas med `spannmål/hamninfrastruktur` och `hamnlag/småhandel` i tolv separata celler.
- Varje cell styr hela bakgrunden, öppningen och femscensförloppet. De tre NPC:erna använder befintliga yrkesprofiler och får statblock; platser går via den ordinarie platsgeneratorn.
- Riktad produkt-/sparsvit 9/9, inklusive alla axelomval och sparning/återladdning. Fristående preview är byggd; browserns URL-policy blockerade lokal `file://`-öppning och därmed klickprov.
- Uppläsningstexterna är redigerade till hela meningar; provet kontrollerar innehållslängd och meningsstarter i alla tolv versioner.
- Platskrav skickas strukturerat; visad platsbeskrivning kommer från platsadapterns `generated.description` och dess PlaceEngine-delar.

## Porträttverkstad · 1.9.0

- Porträttgeneratorn är inkopplad i ordinarie `dist/index.html`; SVG-källorna och Orc-delarna finns i `dist/portrait-assets/`.
- Regler för ras och ålder, ansiktsdelar, hår/skägg, färger och utrustning finns kvar; porträttpanelen visar inga Behåll vid slumpning-kryssrutor. Dubbelhaka är ett överlägg på obligatoriskt ansikte. Mustasch följer munnen och näsans Y-gräns; mun och skägg renderas under mustasch/skägg.
- Orcmunnar, koger/band, axelskydd och spegling har separata mappningar enligt källmaterialet. Skägg och mustasch renderas över övriga ansikts- och hårdelar. Personkort tar emot exporterade SVG-porträtt; andra bildformat komprimeras fortsatt till JPEG.
- NPC-generator 0.13.0: nio seedade, yrkes-/rollmedvetet valda statblockprofiler. Personbeskrivning och porträtt synkar ålder, hår-, ögon- och klädfärger. Fristående porträtt är valfria; nästlade plats-/äventyrs-NPC:er får porträtt automatiskt utan separat exportknapp. Civil är standard; Äventyrare tillåter utrustningsdelar.

## Nästa steg

- Kontrollera faktisk visning och sparning av generatorn i webbläsare med tillgängligt Playwright.
- Separat städningsförslag: utred gamla motoradaptrar och berättelserevisioner i varsin PR med aktiva produktvägsprov samt ett uttryckligt prov som avvisar borttagna generatorsträngar.
