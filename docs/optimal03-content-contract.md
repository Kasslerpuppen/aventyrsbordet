# Optimal 0.3.3 — innehållskontrakt för L2:s slutversion

## Gränsdragning
Den semantiska motorn i Optimal 0.1/0.2 väljer grundhistoria, konflikt, handlingsfunktioner, noder, belägg, förutsättningar, kostnader och konsekvenser. L2:s kompositör väljer lokalt författade byggstenar och binder dem till samma värld. Det är inte en ny scenariomotor och den äldre Fas 40-motorn ingår inte.

- `dist/optimal03/l2/acceptance/content/<id>.js`: ett vanligt dataobjekt med schema `optimal.literary-pack/1`. `catalog.js` registrerar, validerar, fryser och väljer det.
- `compose.js`: känner de tre befintliga familjerna (`departure`, `protector`, `transmission`) men inga enskilda berättelse-ID:n. Samma kompositör anropas för alla paket.
- `opening`: händelser och anspråk kopplade till semantiska nycklar; `middle`: tre lokala händelseformer per kunskapsväg (och orsak där relevant), tre responsstrategier, två föremålsvarianter; `finale`: tre slutramar per avgörande, anspråk, repliker och motiv. Se respektive faktiskt paket för fältformen.
- `motifs`: care/duty/inheritance. Motivet är tillgängligt i alla tre scener och får inte förutsätta att spelarna tidigare har handlat eller lyckats.
- `guides.js`: tre lokala vägvisarrepliker per geografisk vägnyckel. Ny geografisk väg kan kräva ny post här; ingen ny kompositionsgren.
- Slutramarna använder `{{authority.name}}`, `{{method.name}}`, `{{claim}}`, `{{proposal}}`, `{{road}}`, `{{direct}}`, `{{object}}`, `{{motif}}` enligt familj. För varje slutram kontrolleras att de obligatoriska bindningarna förekommer exakt en gång. `reserve` binder faktiska belopp `{{minimum}}`, `{{maximum}}`, `{{protected}}`, `{{reserve}}` från det semantiska lagret. Författaren får inte ändra beloppen via text.
- Varje textfält som valideras som en sträng kan i stället ha formen `{variants:["författad text A","författad text B"]}`. Deterministiskt val via seed och blockets sökväg; detta är en innehållsvariation, inte en extra manuell omvalsaxel. Använd aldrig en variant för att ändra ett kontrakt, en förutsättning eller ett privat faktum. Samtliga alternativ måste vara semantiskt utbytbara.
- Inga funktioner i paketen. Ingen generell ersättning av ord eller meningar efter renderingen. Texten är inte en källa till sanningen om världen. Validering av datatyp/bindning är inte i sig bevis på litterär eller semantisk korrekthet.

## Arbetsflöde för 0.4 (ej påbörjat)
1. Välj etablerad berättelsefamilj och skapa en semantisk grundhistoria med dess faktiska lokala entiteter, alternativ och kontrakt. Registrera i befintliga semantiska kataloger. Ingen ny gren i L2-kompositören behövs om familjekontraktet räcker.
2. Skriv ett lokalt paket enligt samma schema. Innehåll kan skrivas i hela stycken, repliker och scener; abstrahera inte deras inre rytm. Bind namn, funktioner och belopp där det krävs. Registrera paketet i katalogen.
3. Testa kompatibla koder, alla tre scenformer, motiv, personer, föremål och ton/längd. Kontrollera varje nytt textalternativ, kunskapsgränser, fel/väntan och ett självständigt avgörande. Först därefter tas berättelsen in i produktkatalogen.
4. Frys publicerade paket och urvalsordning. Ändringar i redan publicerad prosa kräver en versionsväg så att gamla O03-koder återges exakt. Nytt innehåll får inte ändra gamla frysta urval.
5. Skilj på ny semantisk familj (kan kräva ett separat kontraktsbeslut) och ett nytt lokalt innehållspaket (ska inte kräva ny kompositionslogik). Testa detta på representativa nya historier i 0.4 innan biblioteket skalas upp.

## Bevis i denna leverans
`tests/optimal03-acceptance.test.js` registrerar ett tillfälligt paket med nytt ID och två lokalt författade alternativ. Det använder befintlig Keld-semantik och anropar produktens verkliga `realize` via samma kompositör. 32 körningar visar båda alternativen, determinism och avvisning av felaktigt ID, okänd bindning, saknade obligatoriska bindningar och fel familj. Testpaketet ingår inte i produktkatalogen. Detta verifierar den litterära utökningspunkten, inte att en åttonde semantisk grundhistoria har implementerats eller att hela framtida biblioteket redan är kompatibilitetstestat.

## Versioner
Nya koder `O03~l2c~` (0.3.3) är slutrevisionen av den godkända L2b-modellen, med samma omvalsaxlar. Arkivkoder `O03~l2b~`, `O03~l2~`, `O03~l1~`, O02 och O01 bibehåller sina gamla vägar. V20-projektionens schema är oförändrat (2.0.0). Fristående plats/person använder ny litterär presentation som standard; tidigare L1-presentation är tillgänglig programmatiskt med `literaryRevision:'l1'`. Det är inte ett nytt GUI-omval. Fristående frön har inte haft O03:s litterära kodversionering; identiteter, mål, regler, geografi och ekonomi bevaras, inte ordalydelsen i standardpresentationen.
