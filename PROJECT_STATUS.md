# Projektstatus · Äventyrsbordet

Uppdaterad 12 december 2026. Bas: verifierad main
`08c85dfe603890188dc8832e788d53c12d881cfa`; ändringen ligger på `fix/combat-damage-resistances`.

## Aktuellt läge
- Produktentré: `dist/index.html`. GUI-kontrakt 1.31.0; kampanjbrygga 1.5.0.
- Kampanj-, äventyrs- och scenöversikter, redigerbara kort, bibliotek och spelarportal finns i det gemensamma GUI:t.
- Aktiv textmotor: V19 (19.0.0), med två berättelseformat. NPC-generator 0.11.0, PlaceEngine 0.3 och befintlig namngenerator.
- Äventyrskontrakt 1.0.0. Karaktärsmodell v10, progression v10, utrustning 1.2.0, poster v8; delningsformat v10, lokalt sparformat v5.
- Stridsmotorn tillämpar känd skaderesistens, immunitet och sårbarhet. Stridsupplägg och spelomgångar är separerade. Oväntade möten har miljöanpassade scenkort; SRD-registret omfattar 322 varelser enligt dokumenterad leverans.
- Publicerad adress: https://kasslerpuppen.github.io/aventyrsbordet/ (aktuell deploy ej kontrollerad här).

## Gällande beslut
- `AGENTS.md` styr arbetsflöde och utvecklingsprinciper; `GUI_CONTRACT.md` styr gränssnittet.
- Ingen namntvång vid resursskapande. Genererade NPC:er ska ha statblock som standard.
- Generatorer, regeldata, modeller, UI och spar-/delningskontrakt hålls separerade.

## Öppna frågor och nästa steg
- Prioriterat integrationsfel: aktiv `scenario-generator.js` importerar fortfarande `scenario-content-v19.js`. V20-integration måste verifieras mot aktuell main och den faktiska V20-motorn. Ingen fungerande V20-integration är bekräftad här.
- Utrustningens beskrivande/aktiverade effekter simuleras inte automatiskt enligt GUI-kontraktet.
- Fysisk iPad/Safari är inte verifierad i dokumenterade touchtester.
- Inga övriga arbetsgrenar eller pågående uppdrag är verifierade i denna statuskontroll.

## Verifiering
- Main, aktiv textmotor och GUI-kontrakt kontrollerade direkt i GitHub.
- 16 riktade syntax- och regressionstester för strid, skadetyper och rollpersonsposter godkända. Browserprov ej kört: Playwright saknas i miljön.

Ersätt inaktuell status vid varje förändring. Tidigare leveranser och beslut finns i Git-historiken; lägg inte till arbetsloggar här.
