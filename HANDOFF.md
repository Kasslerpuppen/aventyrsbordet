# Överlämning – Vilda äventyr, komplett källpaket

## Börja med filerna

Läs START_HERE.md. ZIP-filen innehåller källmoduler, tester, byggskript och
dokumentation. Packa upp innan du bedömer källåtkomsten och kör
`python3 scripts/verify-handoff.py`. Ingen Git-inloggning krävs.

Arbetet gäller `experiment/miljo-motstand`, separat från webbversionen.
Motor/HTML är Kontrollversion 3, källrevision `55f7b41`; kompletta källor och
tidigare dokumentation fanns i `738ba61`. Paketets exakta revision står i
HANDOFF_PACKAGE.json. En senare Kontrollversion 4 har nämnts i annan chatt
men ingår inte verifierat här. Förväxla inte versionerna eller skriv över den.

## Beslut att bevara

DESIGN_RULES.md bevarar samtliga beslut. Kärnan: start och mål i grundhistorien;
oberoende egenskapsbaserade delar ger vägar, personer, hinder och följder.
Inga kompletta äventyr per kombination. Skilj struktur från namn/färger/etiketter.
Miljön binder fysiska förutsättningar; motstånd är en egen axel. Bara stormen
har klocka i denna version.

Bevara naturlig svenska, kausalitet, verkliga resurser, självständiga ledtrådar,
meningsfulla val, samtycke, egna lösningar och kvarstående faror. Hittad, fri
och i säkerhet är olika tillstånd. Läsning skapar inga spelhändelser.
NPC-generatorn används; samma frö behåller identiteter vid andra omval.

## Evidens och nästa steg

Paketet ska ge 188 passerande källtester och ett bygge byte-identiskt med
Kontrollversion 3. Baslinje: 2 684 genereringar, 54 reproducerbarhetskontroller,
216 korrekt avvisade negativa fall. Två grundhistorier och 24 mekaniska
signaturer är olika mått. Åtta fall berättelsegranskade. UI-händelser och
speltest vid bordet omfattas inte av baslinjekörningen.

Föreslaget mindre motorarbete i Kontrollversion 3: konkretisera vattenhandlarens
"Vill just nu" genom gemensam målbindning. Se baslinjens SANITYCHECK.md.
Kontrollera om senare tillhandahållen källkod redan har åtgärdat detta.
Ingen motorändring utförs som del av överlämningen.

Använd de tre installerade Äventyrsklubben-flödena och läs PROJECT_STATE.md,
ARCHITECTURE.md och WORKFLOW.md efter behov. Lägg regression före/efter ändring,
prova kandidat-HTML explicit och uppdatera status/ändringslogg. Vid UI-arbete
behövs dessutom verkligt webbläsarprov. Previewvägen är `/wild-lab.html`.
