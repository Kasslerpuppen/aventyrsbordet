# Optimal P5 – kompakt teknisk handoff

## Utgångspunkt

- Fryst upstream-bas: `6bb32e6bbcb3b0b2fe6d3249fe32c0defe928195`.
- Verifierad motorrevision: `1aa1819bad29dda04e1f7acbb8652eee6bcd54a9`.
- Arbetet är lokalt. Ingen push, merge eller publicering är gjord.

## Levererat

Presentationens projektion använder befintliga genererade namn och semantiska
bindningar. Interna scenreferenser, handlingsfunktioner och kontrollnycklar
stannar i datamodellen men visas inte som råtext. Handlingar och efterspel
förblir deklarativt variabla; efterspel är strukturerat spelledarstöd och
markeras inte automatiskt som inträffade.

Skrivbordet har dessutom en generell layoutreparation för kort som delar
position, särskilt nya kort med sparad `[0,0]`-position. Reparationen skapar
unika fallback-positioner och lämnar giltiga separata positioner orörda.

## Kontrollpunkter

- Nytt P5-test: 3/3.
- Berörd Optimal-/GUI-/V20-svit: 82/82.
- Automatiskt: båda tillgängliga manusen, tre orsaker vardera. Webbläsare:
  båda manusens generator-, sparnings- och återöppningsflöden, kortlayout och
  smal mobilvy kontrollerade.
- Fristående artifact: `previews/optimal-p5-presentation.html`.

Se `docs/optimal-p5-presentation-testresultat.md` för testmatris och den
fullständiga begränsningsredovisningen.

## Nästa beslutspunkt

Punkt 5 är inte slutgodkänd eftersom `Under snön` saknar källimplementation.
När den finns ska den köras mot samma motorrevision och samma presentations-
och spargrindar. Journey-felet hanteras därefter i punkt 6.
