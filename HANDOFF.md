# Överlämning – Vilda äventyr, komplett källpaket

## Aktuell version 2026-12-01

Den aktuella versionen har vattenhandlarens NPC-mål fått en egen,
behovsbunden avsiktstext. `PROJECT_STATE.md`, `CHANGELOG.md` och
`output/candidate-review.md` beskriver ändringen och proven. Källtester:
188/188. Kandidatadapter: 2 684 genereringar, 54 reproducerbarhetskontroller,
216 förväntade avvisningar, inga fel. Kandidaten har sparats på
`experiment/miljo-motstand` via Sites-källkopplingen; fortsätt genom att hämta
grenen och läsa `PROJECT_STATE.md`.

Hämta den aktuella arbetskopian från Git-grenen. Kör instruktionerna i
START_HERE.md. `HANDOFF_PACKAGE.json` är medvetet kvar som integritetsmanifest
för den ursprungliga, orörda Kontrollversion 3-leveransen; därför avvisar
`verify-handoff.py` kandidatändringarna. Originalresultatet är sparat i
`output/handoff-verification.json`. Användaren har meddelat att version 4 är
raderad; fortsätt med denna version som den aktuella grenen utan att invänta en
ny versionsbeteckning.

## Börja med filerna

Läs START_HERE.md. Fortsätt från Git-grenen via Sites-projektet; använd inte
den äldre Kontrollversion 3-ZIP-filen som aktuell källa.

Arbetet gäller `experiment/miljo-motstand`, separat från webbversionen.
Den frysta HTML-baslinjen är Kontrollversion 3, källrevision `55f7b41`; kompletta
källor och tidigare dokumentation fanns i `738ba61`. Paketets ursprungliga
revision står i HANDOFF_PACKAGE.json. Den nuvarande branchversionen har
uppdaterats efteråt; håll baslinjen fryst.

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
