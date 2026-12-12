# Projektstatus · Äventyrsbordet

Lokal arbetsgren `codex/integrate-v20` från verifierad main `cc06988fecde558bb41598d024a70429a3901006`.

## Aktuellt läge
- Produktentré: `dist/index.html`. GUI-kontrakt 1.31.0; kampanjbrygga 1.6.0, generatorpanel 1.2.0.
- Kampanj-, äventyrs- och scenöversikter, redigerbara kort, bibliotek och spelarportal finns i det gemensamma GUI:t.
- Aktiv textmotor: V20 (20.0.0), med fyra berättelseformat. NPC-generator 0.11.0, PlaceEngine 0.3 och befintlig namngenerator.
- Äventyrskontrakt 2.0.0 med lässtöd för 1.0.0. Karaktärsmodell v10, progression v10, utrustning 1.2.0, poster v8; delningsformat v10, lokalt sparformat v5.
- Stridsmotorn tillämpar känd skaderesistens, immunitet och sårbarhet. Stridsupplägg och spelomgångar är separerade. Oväntade möten har miljöanpassade scenkort; SRD-registret omfattar 322 varelser enligt dokumenterad leverans.
- Publicerad adress: https://kasslerpuppen.github.io/aventyrsbordet/ (aktuell deploy ej kontrollerad här).

## Gällande beslut
- `AGENTS.md` styr arbetsflöde och utvecklingsprinciper; `GUI_CONTRACT.md` styr gränssnittet.
- Ingen namntvång vid resursskapande. Genererade NPC:er ska ha statblock som standard.
- Generatorer, regeldata, modeller, UI och spar-/delningskontrakt hålls separerade.

## Öppna frågor och nästa steg
- Granska V20 i fristående preview inför eventuell integration. Chrome kunde inte starta i testmiljön.
- Utrustningens beskrivande/aktiverade effekter simuleras inte automatiskt enligt GUI-kontraktet.
- Fysisk iPad/Safari är inte verifierad i dokumenterade touchtester.
