# Äventyrsbordet · arbetsinstruktion

Repo: `Kasslerpuppen/aventyrsbordet`, produktgren `main`.

## Kontext och resurshushållning
- Använd i första hand publik Git (clone/fetch/ls-remote), publikt REST-API och terminalverktyg för all läsning från GitHub. Använd GitHub-kopplingen endast för autentiserade skrivoperationer eller när publik åtkomst inte fungerar; undvik upprepade anslutningsförsök.
- Verifiera aktuell main-SHA. Läs `PROJECT_STATUS.md` och denna fil; läs relevanta delar av `GUI_CONTRACT.md` före UI-arbete. Använd relevant projektskill.
- Läs endast berörd kod och nödvändiga utdrag. Låt verktyg filtrera diffar, söka kod och sammanfatta testloggar; spara fullständiga loggar utanför modellkontexten. Undvik upprepad inläsning och breda sökningar.
- `PROJECT_STATUS.md` är en aktuell lägesbild, helst högst 60 rader: versioner, gällande beslut, pågående arbete, kända problem och nästa steg. Ersätt inaktuell text. Git-historiken är arkivet. `PROJECT_STATE.md` är endast en hänvisning.

## Utveckling
- Enda produktentré är `dist/index.html`. Bevara befintligt GUI, kort, tärningsbricka och nyare arbete; återställ inte gamla renderare. Uppdatera arbetsgrenen mot verifierad main före integration.
- Håll generatorer, kampanjbrygga, karaktärsmodell, regeldata, formulär, lagring, delning och importkonflikter separerade och versionsmärkta. Testa berörda gränssnitt. Redovisa faktiskt använda versioner.
- Skapa först, namnge senare: inga obligatoriska namndialoger eller namnvalidering för resursskapande. Använd redigerbara standardnamn från `dist/resource-names.js`; ID och länkar är oberoende av namn. Behåll obligatoriska sakval och mängder.
- Genererade NPC:er ska ha statblock som standard i person-, äventyrs- och platsgeneratorerna. Återanvänd regelprofiler; bevara berättelseroll och profil i redigerbara personkort. Ingen default-opt-out.
- Vid kodleverans: lokal commit med avsedda ändringar och fristående HTML-preview från exakt denna SHA. Ingen push, merge eller Pages-publicering utan uttryckligt godkännande. Dokumentationsändringar behöver ingen HTML-preview.

## Resurssnål integration av godkänt arbete
- Vid blockerad säkerhetsgranskning (Auto-review): avbryt den nekade operationen och redovisa blockeraren. Upprepa inte nekade verktygsanrop och försök inte kringgå granskningen.
1. Verifiera main och godkänd arbetscommit. Kontrollera ändrade filer, Git-träd och konflikter; gör inte om utvecklingen eller kodgranskningen.
2. Bevara nyare arbete. Använd befintlig GitHub-anslutning för fjärruppladdning, PR och merge efter godkännande. Jämför fjärrträdet med lokalt testad kod.
3. Kör relevanta regressioner med kompakt utdata på integrationsresultatet. Utöka endast vid konflikter, konkreta risker eller uttryckliga krav. Följ obligatoriska CI-kontroller.
4. Uppdatera aktuell projektstatus och verifiera eventuell beställd publicering. Bygg inte ny preview för en ren integration om inget kräver det.
5. Redovisa slutlig SHA, testresultat och avvikelser kort. Ändra inte orelaterade filer.
