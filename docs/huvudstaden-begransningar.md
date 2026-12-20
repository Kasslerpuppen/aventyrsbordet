# När huvudstaden fick hjul – verifieringsnotering

Innehållet är registrerat som en berättelse inom projektets befintliga avreseprofil och använder rikets befintliga `heartlands`- och platsprofiler. Ingen geografi, Journey-logik eller motorfil har ändrats.

## Motorgränser att bära vidare

- Avreseprofilens slutkontrakt har två maskinella utfall: `settle` och `disperse`. Manusets tre slutformer innehåller fler skilda politiska och försörjningsmässiga lösningar än dessa två utfall kan uttrycka var för sig. De slutformerna behöver en innehållsmodell som kan behålla flera separata genomförda tillstånd; de ska inte pressas ihop till ett ja/nej-val.
- Standardbindningarna ger tre huvudaktörer. Manusets stödpersoner och motparter kan inte alla bli individuellt genererade aktörskort utan att använda befintliga extraaktörsplatser. Text som kräver fler samtidiga namngivna personer behöver därför granskas mot vilka som faktiskt är bundna i varje scen.
- De fem efterspelen per orsak är inte separata utfall i den nuvarande katalogmodellen. Ett ensamt `continuation`-fält bevarar inte deras val och konsekvenser.
- De sju handlingsfunktionerna per orsak har fler egna mål, prövningar, följder och kostnader än de generiska scenhandlingarna representerar. En komplett återbruksleverans måste mappa dessa funktioner som spelbara val och behålla deras villkor och utfall; lägg inte till specialkod i motorn för att komma runt gränsen.

De ovanstående punkterna är öppna innehållsbegränsningar, inte skäl att ändra den frysta motorn eller förkorta manusets kausalitet.

### Minimal reproduktion

På den lokala katalogen kan begränsningen reproduceras genom att läsa varje orsak i `revisionCatalog['nar-huvudstaden-fick-hjul']` och samla `scenes.flatMap(scene => scene.actions.map(action => action.operation))`.

| Orsak | Faktiska handlings-ID:n i katalogen | Faktiska slut-ID:n | Efterspel i modellen |
|---|---|---|---|
| A | `carry`, `survey`, `organize`, `settle`, `disperse` | `settle`, `disperse` | ett `continuation`-fält |
| B | `witness`, `bargain`, `organize`, `settle`, `disperse` | `settle`, `disperse` | ett `continuation`-fält |
| C | `survey`, `signal`, `organize`, `settle`, `disperse` | `settle`, `disperse` | ett `continuation`-fält |

Förväntat enligt manusets handlings- och efterspelsdelar är sju separata handlingsfunktioner och fem separata efterspel per orsak. Faktiskt väljer `departure`-kontraktet två slutoperationer, och kompileringen skapar bara de deklarerade scenhandlingarna; realiseringen projicerar dessutom fortsättningen som ett enda textfält. Berörda nivåer är familjekontraktet, planens actions/effects och V20-realiseringens continuation-fält. Detta är därför en modellgräns, inte en saknad textsträng i innehållspaketet.

## Verifieringens gräns

De fyra riktade testfallen och hela projektets testsvit är körda via den lokalt tillgängliga JavaScript-runtime som följer med Playwright: 4/4 respektive 396/396 godkända. Previewfilens importkarta, inbäddade moduler, CSS och lokala tillgångar har kontrollerats statiskt och previewn har byggts om från den aktuella arbetskopian. Webbläsaren blockerade direkt `file:`-öppning enligt URL-policyn, ett försök att starta en lokal HTTP-server nekades med `PermissionError: [Errno 1] Operation not permitted`, och ett lokalt headless-Chromium-försök stoppades före sidladdning av macOS-processkydd (`bootstrap_check_in ... Permission denied`). Därför återstår faktisk UI-visning samt kampanjens spara/återöppna-flöde i webbläsaren.
