# Ändringslogg

## 0.1 – Initiering

- Startad som separat gren från verifierad platsgeneratorcommit.
- Tillagd fristående källstruktur, offlinegränssnitt och utbyggbar katalogpanel.
- Tillagt seed-adapter-API med stabila ID:n och separata variantfrön.
- Tillagda regressionstester mot tidigare NPC- och rollutdata.
- Build godkänd och 4/4 regressionstester passerade. Chromium-kontroll kunde
  inte köras eftersom wrapperns binär saknas i miljön.

## Pågående uppföljning

- Förtydligad UI-statusrad för jämförelsevarianter och tillagt regressionstest.
- Granskat sex seedade NPC-exempel; namn- och personlighetslogik bevarad.
- Build och 4/4 regressionstester godkända. Chromium saknas fortfarande;
  Playwrights binärhämtning nekades med HTTP 403.
- Rättad interpunktion för anpassade yrkesmål; mål får inte dubbel slutpunkt.
