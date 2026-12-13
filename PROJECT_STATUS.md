# Projektstatus · Äventyrsbordet

Verifierad main före statusuppdatering: `64a13492897e46876de1fb08591882539f072b10` (lootflöde via PR #39).
Publik app: https://kasslerpuppen.github.io/aventyrsbordet/.

## Versioner
- Gemensamt GUI 1.37.2; CampaignBridge 1.7.0.
- Kartmodell v3, kartbyggare 1.1.1; rollpersonsmodell v11, poster v9, föremål 1.3.0, effekter 1.1.0.
- Standardvapen SRD 5.2.1; egna vapen `aventyrsbordet-original-weapons-v1`.
- Lootgenerator `aventyrsbordet.loot.v1`; delningsformat `aventyrsbordet.gift.v1`; lokalt skrivbord `loot-desk-v1`.

## Aktuellt läge
- Produktentré `dist/index.html`; befintligt GUI, kort och paneler bevaras.
- Vapenkatalogen har 38 SRD-vapen och 23 originalprofiler; 56 SVG-bilder finns i galleriet. Vapenkonsten ingår i main via PR #38.
- Lootgeneratorn har fyra stridsnivåer, tre uppdragsstorlekar och sex arketyper per nivå. CR och antal motståndare styr nivå och innehåll.
- Loot innehåller vardagsprylar, förbrukningsartiklar, mynt och vapen; högre nivåer kan ge modifierade eller magiska vapen.
- SL kan redigera kistan, spara den som skrivbordsbehållare eller öppna den tillfälligt. Separata föremåls- och pengakort kan delas.
- Spelare väljer själva inventarieposter. Överföring kräver avsändarens bekräftelse och mottagarens granskning; lokal kvittohindring skyddar mot återinlösen.
- Delningslänksvyn har **Tillbaka till kistan**. Engångskistan har samma återväg; skickade kort kan raderas inifrån behållaren.
- Dialoger, formulärfält, kontroller och kortlistor delar skrivbordets tema; innehållet rullar på små skärmar.
- Ingen serversynk. Länkinnehavare kan lösa in lokalt; att radera ett kort återkallar inte länken.
- 38/38 riktade regressioner passerar. Chromium klicktestar länkning av alla kort i en kista, återväg, radering och engångsöppning.

## Gällande beslut och nästa steg
- `AGENTS.md` styr arbetsflödet; `GUI_CONTRACT.md` styr GUI:t. Generator, modell, delningsformat och GUI hålls separata.
- Lootflödet är integrerat via PR #39. GitHub Pages arbetsflöde #32 slutfördes utan fel 2026-12-13.
