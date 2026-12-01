# Ändringslogg – Vilda äventyr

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
