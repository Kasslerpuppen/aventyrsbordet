# Projektstatus · Äventyrsbordet

Verifierad `main`: `455da020ff15032084ad204a8955ebdf9643464b`.
Aktuell arbetsgren: `feat/adventure-cartographer` från verifierad `main`.

## Aktuellt läge
- Produktentré: `dist/index.html`. GUI-kontrakt 1.33.5 under utveckling.
- Aktiv textmotor V20; NPC-generator 0.11.0, PlaceEngine 0.3; äventyrskontrakt 2.0.0.
- Kartografen använder separat kartmodell v3, vy, editor och grafikbibliotek.
- De 40 SVG-bilderna från `map2.zip` bäddas in; gamla kartbilder är borttagna.
- Editor visar bilder i kategorier, byter ortsikoner/bakgrund, avmarkerar på kartbakgrund och behåller öppna paneler.
- Vattenikoner för platser styrs av strukturerad typ, inte ortsnamn eller beskrivning; svenska löptextord kan inte feltolkas som vattendrag. Gamla automatiska ortsikoner rättas när kartan öppnas; manuella val bevaras.
- Pinch och storleksreglage skalar relativt kartytan; preview, editor och stor vy behåller samma proportioner.
- Kartknappen på äventyrsskrivbordet skapar äventyrskarta direkt i kartografen; den skapar inte en textbaserad `Karta`-post.
- Äventyrskort visar etiketten `Karta` och rubriken `<öppningsplats> · översiktskarta`.
- Äventyrskartor skapas automatiskt, sparas per kampanj och visas på kampanjens/äventyrets skrivbord.
- Syntax- och diffkontroller passerade; fristående HTML-preview är byggd. Webbläsarklicktest är inte tillgängligt i denna miljö.
- Inget är mergat eller publicerat.

## Gällande beslut
- `AGENTS.md` styr arbetsflödet; `GUI_CONTRACT.md` styr gränssnittet.
- Bevara skrivbordskort, sidopaneler och visuellt språk.
- Generatorer, modeller och spar-/delningskontrakt hålls separata och versionsmärkta.

## Nästa steg
- Klicktesta previewn när webbläsarstöd finns. Integrera endast efter uttryckligt godkännande; verifiera `main` på nytt då.
