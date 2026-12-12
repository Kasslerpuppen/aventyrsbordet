# Projektstatus · Äventyrsbordet

Kartografen är integrerad i `main` via PR #36, mergecommit `9806d051083890e132ac6c20c413487189c0710a`.
Publik app: https://kasslerpuppen.github.io/aventyrsbordet/.

## Versioner
- Gemensamt GUI 1.33.6; CampaignBridge 1.7.0.
- Kartmodellkontrakt v3; kartbyggare 1.1.1.
- Textmotor V20; NPC-generator 0.11.0; PlaceEngine 0.3; äventyrskontrakt 2.0.0.

## Aktuellt läge
- Produktentré: `dist/index.html`; befintligt skrivbord, kort och paneler bevaras.
- Karteditorn bäddar in 40 SVG-bilder, ordnar dem i kategorier och stöder utbytbara ortsikoner, bakgrundsval, pinch och reglage för skala.
- Kartmodellen håller samma proportioner i redigering, stor vy och miniatyr. Bakgrundsklick avmarkerar; grafikpanelen hålls öppen efter drag.
- Orters vattenikoner styrs av strukturerad platstyp. Äldre automatiska ikoner migreras vid öppning, manuella val bevaras.
- Kampanjbryggan skickar `ab:adventure-generated`; kartbyggaren skapar och sparar äventyrskartan separat.
- Kortetikett `Karta`; rubrik `<öppningsplats> · översiktskarta`.
- GitHub Pages-publiceringen av kartografen lyckades; den publicerade adressen svarar HTTP 200.
- `npm test`: 368/368 passerade efter uppdaterad filmanifesthash och testmiljö för kartans händelse.
- Interaktivt klicktest saknas: Playwright-paketet är inte installerat i arbetsmiljön. HTML-preview från commit `7d254c0cc165f374a43d0cfc487b683773b6a51d` är inte klicktestad.

## Gällande beslut
- `AGENTS.md` styr arbetsflödet; `GUI_CONTRACT.md` styr gränssnittet.
- Generatorer, modeller och händelsekontrakt hålls separata och versionsmärkta.

## Nästa steg
- Kör kartans webbläsarregression när Playwright finns tillgängligt.
