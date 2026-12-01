# Jämförelse och slumpning – kontroller

## Återskapat fel

`compareWildLab({seed:'skugga-1'})` gav 45 av 45 varianter kännetecknet
`wine_scarf` / Vinröd halsduk. Knappen skickade bara fröet till jämförelsen,
så den ignorerade formulärets val `raven_clasp` / Korpformat bronsspänne.

## Ändring och acceptanskriterium

Jämförelsen skickar nu valt kännetecken och spår vidare till alla
grundkombinationer. Föremålet väljs separat så det passar varje orsak och
motstånd. Regressionen kontrollerar 45 kombinationer med valt bronsspänne och
delar av kännetecknet; samtliga går igenom motorkontrollen.

En ny knapp, **Slumpa äventyr**, väljer grundhistoria och genererar övriga
kompatibla delar från ett nytt frö. Fröet visas i formuläret så resultatet kan
återskapas.

## Verifiering

- 189/189 källtester.
- Kandidatadapter: 2 684 genereringar, 54 reproducerbarhetskontroller och 216
  förväntade avvisningar; inga fel.
- Webbläsarprov blockerades av körmiljön: Chromium-wrappern pekade på en saknad
  binär och molnwebbläsaren kunde inte nå den lokala förhandsvisningsservern.
  UI-flödet är därför inte manuellt verifierat i webbläsare.
