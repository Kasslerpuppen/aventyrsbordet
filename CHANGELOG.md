# Ändringslogg – Vilda äventyr

## 2026-12-02 – Spelbarhetsfynd åtgärdade i undersökningshistorien

- Stormens 90-minutersfas stänger nu arbetsplatsen med ett eget villkor. Prov och
  ingrepp blockeras tills spelledaren säkrat platsen; den vanliga omvägen öppnar
  separat vägen till markören.
- Stormens platsbundna omvägar ersätter kvarlevor från vattenuppdraget. Ny
  regression täcker de tre miljöerna.
- Skarans övertygelsehandling kräver ett bekräftat prov och presenterar därefter
  resultatet, utan att låtsas vara ett separat bevis.
- 193/193 källtester passerar. Adapterkörningen omfattade 2 684 genereringar,
  54 reproducerbarhetskontroller, 216 förväntade avvisningar och 16 104
  motorkontroller; inga fel och källan var oförändrad.
- Åtta stratifierade berättelseprov efter ändringen; båda grundhistorierna,
  alla tre miljöer och motstånd samt alla fem sökorsaker täcktes. Gränssnittet
  har inte provats i webbläsare.

## 2026-12-02 – Ny undersökande grundhistoria

- Tog bort vattenprovet från den valbara listan. Beroende- och transportmotorn
  finns kvar som intern regression.
- Lade till en grundhistoria där vägen sluter sig kring en markör. Gruppen kan
  välja mellan tre fristående observationer, göra ett motsvarande kontrollerat
  prov och bryta slingan genom att täcka eller vrida markören. Valen lämnar olika
  risker efter sig.
- Historien fungerar i tre miljöer och med de tre befintliga motstånden.

## 2026-12-02 – Återskapa slumpade äventyr

- Med **Återskapa från frö** räcker samma frö och grundhistoria för att
  återställa kompatibla byggdelar från ett tidigare slumpat äventyr.
- Samma genereringsväg används för slumpning och återskapande.
  Tomt frö ger ett felmeddelande och den visade äventyrsvyn ligger kvar.
- 190 källtester passerade, inklusive formulärregressionen för båda
  grundhistorierna. Offlinebygget kontrollerades med 2 684 genereringar
  och 54 reproducerbarhetskontroller. Webbläsarprov återstår.

## 2026-12-01 – Jämförelse följer val och äventyr kan slumpas

- Återskapade att standardfröet visade Vinröd halsduk i alla 45 jämförelser,
  trots att formuläret visade Korpformat bronsspänne. Jämförelsen ignorerade
  valt kännetecken och spår.
- Jämförelsen behåller nu dessa val genom matrisen; föremål väljs fortsatt efter
  varje kombinations kompatibilitet. Regression för 45 kombinationer tillagd.
- Lade till knappen `Slumpa äventyr`, som väljer grundhistoria och kompatibla
  delar från nytt synligt frö.
- Uppdaterade vyns versionsetiketter så den visar aktuell version.
- Verifiering: 189/189 tester; kandidatadapter 2 684 genereringar, 54
  reproducerbarhetskontroller och 216 förväntade avvisningar utan fel.
- Webbläsarprov ej tillgängligt i körmiljön; publicering ingår inte.

## 2026-12-01 – Aktuell version och konkretare mål för motparten

- Motståndarens NPC-kort uttrycker nu sin avsikt att tjäna på den aktuella
  bristen genom att hindra hämtningen. Texten binder till `need` och är skild
  från beskrivningen av spärren i berättelsen.
- Lade till en regression för ett nytt behov (mjöl): målet ska använda det
  valda behovet, inte nämna vatten och inte duplicera motståndets intro.
- Adaptertestet bygger kandidat-HTML i temporär katalog så källorna kan provas
  utan att skriva över Kontrollversion 3-referensen.
- Verifiering: 188/188 källtester; kandidatadapter 2 684 genereringar,
  54 reproducerbarhetskontroller och 216 förväntade avvisningar; inga fel.
- Kandidaten sparas på `experiment/miljo-motstand`.
- Användarens besked: version 4 är raderad; den här branchversionen är nu
  projektets aktuella version. `START_HERE.md` leder framtida chattar till Git.

## 2026-12-01 – Tokenoptimerat utvecklingsflöde initierat

- Dokumenterat befintlig arkitektur, designbeslut och separat grenstatus.
- Låst den användarbekräftade Kontrollversion 3 som oförändrad HTML-referens.
- Infört återanvändbar HTML-testadapter, oförändrat audit-skript från testskillen
  och sex tester av adaptern. Motorns befintliga kontroller återanvänds.
- Baslinje: 2 684 genereringar, 54 reproducerbarhetskontroller, 216 korrekt
  avvisade negativa fall, 16 104 delkontroller från motorn; inga automatiska fel.
- 45 tester för Vilda äventyr passerar. Åtta stratifierade fall berättelsegranskade;
  ett lågprioriterat motivationsfynd sparat utan motorändring.
- Avgränsning: ingen ändring av motor, innehåll, HTML, UI eller webbgrenen.
  DOM-händelser och spelton/farlighet är inte testade av baslinjeadaptern.

## 2026-12-01 – Tidigare bekräftad startpunkt: Kontrollversion 3

- `2b6dd54`: direkt knappanrop i begränsad förhandsvisning, omedelbara omval och
  full NPC-generering med sammanhängande personkort.
- `55f7b41`: synlig märkning och unikt filnamn efter att en gammal fil återlevererats.
- Användaren bekräftade fungerande omval och namnbyte med nytt frö.
- Dessa redan etablerade ändringar dokumenteras här; de har inte gjorts om.

## 2026-12-01 – Dokumentation och testresultat säkrade för överlämning

- Tillagt HANDOFF.md med kompakt läsordning, bevarade beslut, avgränsningar och
  nästa föreslagna motoruppdrag. Uppdaterat status, arkitektur och arbetsflöde.
- Kört om de 45 projektspecifika testerna; samtliga passerar. Sparat full logg
  och versionsbundet testkvitto i `checkpoints/handoff-2026-12-01/`.
- Kontrollerat alla 2 684 sparade JSONL-poster och att HTML, motor, adapter och
  audit-skript matchar baslinjens kontrollsummor. Baslinjen har inte skrivits över.
- DESIGN_RULES.md är oförändrad. Ingen motor-, innehålls-, HTML- eller UI-ändring;
  ingen överföring till webbversionen. Inga nya UI- eller berättelseprov påstås.

## 2026-12-01 – Ny komplett överlämning utan Git-beroende

- Ny START_HERE.md och omskriven HANDOFF.md: börja med faktisk bilaga,
  uppackning och verifiering av källor innan eventuell extern åtkomst diskuteras.
- Hela källträdet följer med, inklusive moduler, tester och byggfiler.
- Ny verifierare kontrollerar alla paketfiler, bygger HTML och kör 188 källtester.
  Resultat från den uppackade leveransen bifogas separat.
- Versionsgräns klargjord: verifierad Kontrollversion 3; Kontrollversion 4 från
  annan chatt saknar verifierade källor i detta underlag.
- Dokumenterad sökväg för lokal förhandsvisning är `/wild-lab.html`.
- Motor, innehåll, designbeslut och projektinstruktioner är oförändrade.
