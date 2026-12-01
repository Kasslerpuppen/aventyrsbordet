# Projektstatus – Vilda äventyr

Uppdaterad 2026-12-01. Gren: `experiment/miljo-motstand`. Webbversionens status
förvaltas separat.

Överlämning: `HANDOFF.md`. Flöde och baslinje etablerades i `5cc7e7c`;
motorns/HTML-filens källrevision är fortsatt `55f7b41`.

## Verifierad startpunkt

- HTML: `artifacts/aventyrsklubben-vilda-aventyr-kontroll-3.html` (755 791 byte).
- SHA-256: `805eee17d162fef25edc8347ef606f2bcbd72b07047db6af0f07c30f62f3112e`.
- Källrevision: `55f7b41`. Användaren har bekräftat att denna version fungerar.
  Bilagan med äldre, oförkortat filnamn var den gamla versionen och används inte.
- Två grundhistorier: `missing_person` och `dependency`. Motor och HTML är
  oförändrade under initieringen av detta arbetsflöde.

## Baslinje

`baseline/control-3/summary.json`: 20 frön i 54 grundkonfigurationer;
1 548 explicita giltiga delkombinationer, 54 identiska omkörningar och två
regressionsfall. Totalt 2 684 genereringar samt 216 korrekt avvisade negativa
fall. Inga automatiska avvikelser. 45 projektspecifika regressioner passerar.

Observerat: två grundhistorier, 24 regel-/lösningssignaturer och 2 630 unika
normaliserade utdata. Dessa är olika mått, inte 24 bevisat olika äventyr.
Åtta fall är berättelsegranskade. Ett lågt prioriterat NPC-målfynd är dokumenterat;
inga motorändringar har gjorts. UI-händelser ingår inte i denna baslinjekörning.

Inför överlämningen har de 45 projektspecifika testerna körts om. Logg och
versionsbundna resultat finns i `checkpoints/handoff-2026-12-01/`.
Samtliga 2 684 sparade JSONL-poster och källornas kontrollsummor är kontrollerade;
baslinjen är bevarad, inte omgenererad. Se `test-results.json` och `integrity.json`.

## Nästa arbetspass

1. Läs denna fil; slå sedan upp berörd modul i ARCHITECTURE.md och dess regler
   i DESIGN_RULES.md. Använd de tre installerade projektflödena efter uppgift.
2. Återanvänd `scripts/test-adapter.mjs`; kommandon finns i WORKFLOW.md.
3. Bevara denna baslinje och skriv nya resultat till en ny katalog.
4. Förslag till nästa motoruppdrag: konkretisera vattenhandlarens "Vill just nu"
   genom gemensam målbindning, med regression före/efter. Fynd och acceptanskriterium
   finns i `baseline/control-3/SANITYCHECK.md`; ingen ändring är ännu utförd.
5. Vid UI-arbete: komplettera med ett sparat webbläsarprov för omval, Generera,
   NPC-kort och begränsad förhandsvisning. Uppdatera status och ändringslogg.
