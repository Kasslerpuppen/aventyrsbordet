# Projektstatus · Äventyrsbordet

Publicerad app: https://kasslerpuppen.github.io/aventyrsbordet/

## Produktbas

- PR #61 är mergad i `main` (`375e4de226c9d32e17ab36efbcb2f9ecab4f9f70`); Pages-publiceringen körs.
- Aktuell Optimal-motor: `0.4.1`; enda produktentré är `dist/index.html`.
- Karteditor: 58 SVG-illustrationer, datamodell v4; senaste `main` tar bort den oavsiktliga bakgrundsplattan från Sjö 3.

## Fristående platsgenerator

- Värdshus och handelsbodar har seedade exteriör-/interiörbeskrivningar; värdshus får meny, nattpris och rumskapacitet. Handelsbodar får butikstyp, lång varulista och lagersaldo. Handelsbodstyp visas bara när handelsbod är vald.
- Namn byggs av ett stort förledsbibliotek och butikstypens passande mellan-/slutled; svenska sammansättningar och genitivformer är hanterade. De 80 senaste namnen undviks per öppen generatorsession.
- Värdshuspriserna följer överenskommen D&D 2024 SRD-bas; handelsbodarnas varupriser är spelbara riktvärden.

## Punkt 5 · De sista arvtagarna v2

- Källhärledning, fryst kontrakt, värden, förprov och slutprov finns i `docs/optimal12/`.
- V2 körs som separat Optimal 1.2-generator genom ordinarie `dist/index.html`; den äldre berättelserevisionen i Optimal 0.4 har egen identitet och kod.
- A/B/C × sex riken: 18 celler; båda trådarna har två val. V2:s fristående previewfilter visar endast synopsisrevision v2.
- Riktad v2-/GUI-kontraktsvit: 9/9. Full Node-regression på integrationsgrenen: 446/446. Browserprovet blockerades av saknat Playwright.
- Lokal integrationsgren `integrate/de-sista-arvtagarna-v2` bygger på verifierad fjärr-`main` `c40fb43c22f253f4c9b2aabac95ee620b2c06026`.
- `pages.yml` deployar automatiskt vid push till `main` när `dist/**` ändras; Pages-publicering är godkänd tillsammans med merge.

## Nästa steg

- Nästa steg: öppna PR, verifiera fjärrträdet och CI, merga och bekräfta Pages-körningen.
