# När huvudstaden fick hjul – testresultat

Verifierat mot den frysta källans katalog och produktväg.

| Kontroll | Resultat | Vad som kontrollerades |
|---|---|---|
| Katalog och profiler | Godkänt | Berättelsen finns med A/B/C och var och en har en befintlig innehållsprofil. |
| Scenformer och uppläsningar | Godkänt | 27 kombinationer av orsak och scenform; kort och lång text för varje, totalt 54. Uppläsningarna jämfördes efter världsbindning med manustexten. |
| Automatisk generering | Godkänt | Generatorn valde berättelsen och skapade tre scener i V20-format. |
| Manuella omval | Godkänt | Alla axelvärden kunde väljas; omval ändrade inte övriga axlar. |
| Låsningar | Godkänt | Låsta orsak-, form-, föremåls- och motivval låg kvar efter omval. |
| Kompatibilitet | Godkänt | Genererad äventyrsstruktur klarade projektets V20-kontrakt. |
| Serialisering och återgenerering | Godkänt | Äventyret JSON-serialiserades, öppnades igen och återgenererades från sin sparade generatornyckel med samma uppläsningar. |
| Kampanjens UI-spara/återöppna | Inte verifierat | Browserkontrollen kunde inte öppna previewn; `file:` blockerades av URL-policyn och lokal HTTP-bindning nekades av sandlådan. |
| Headless browserkörning | Inte verifierat | Ett lokalt Playwright/Chromium-försök stoppades före sidladdning av macOS-processkydd (`bootstrap_check_in ... Permission denied`). |
| Riktat testfall | Godkänt | `node --test tests/huvudstad-optimal.test.js`: 4/4 godkända via den lokalt tillgängliga JavaScript-runtime som följer med Playwright. |
| Full regression | Godkänt | `node --test tests/*.test.js`: 396/396 godkända via samma runtime. |

`git diff --check` och kontroll av fristående HTML/importkarta godkändes. Previewn byggdes om från arbetskopian och innehåller 236 inbäddade moduler, inbäddad CSS och lokala tillgångar, utan externa skript eller formatmallar. Den visuella browserrenderingen och kampanjens UI-spara/återöppna-flöde har inte verifierats.
