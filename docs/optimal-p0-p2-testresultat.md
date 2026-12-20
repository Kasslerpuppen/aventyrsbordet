# Optimal P0–P2 · testresultat

## Omfattning

Etappen verifierar beställningskontrakten för NPC, plats och föremål samt den
ordinarie Optimal-integrationen. P3, Journey-felet, faktisk webbläsarsparning
och slutlig full regression ingår inte.

Testerna kördes från den rena lokala JavaScript-runtime som finns tillgänglig
i arbetsmiljön. Shell-miljön saknar `node`-binär; därför kördes samma
`node:test`-filer programmässigt i runtime-kärnan.

Källbas:

- fryst motorrevision enligt handoff: `6bb32e6bbcb3b0b2fe6d3249fe32c0defe928195`
- lokal källsnapshot före etappen: `d48d5f2ea3b77ebeef6368af7a001484fcf98c60`

## Resultat

| Testfil | Godkända | Underkända | Huvudkontroll |
|---|---:|---:|---|
| `tests/optimal-generator-orders.test.js` | 6 | 0 | NPC-, plats- och föremålsbeställning, namn och identitetsbindning |
| `tests/huvudstad-optimal.test.js` | 4 | 0 | Registrering, 27 scenformer/54 uppläsningar, omval, V20/sparstruktur |
| `tests/optimal-ryttare.test.js` | 11 | 0 | Ryttare A/B/C, ordinarie produktväg, reproducerbarhet och låsningar |
| `tests/optimal-ryttare-forms.test.js` | 5 | 0 | Ryttares scenformer, V20-projektion och kombinationsmatris |
| `tests/regression/optimal-v20.test.js` | 39 | 0 | Befintlig Ryttare→V20-regression och kampanjbryggans kortstruktur |
| `tests/place-generator-integration.test.js` | 2 | 0 | Befintlig PlaceEngine-, verksamhets- och personalmodell |
| `tests/startup-content.test.js` | 1 | 0 | Startinnehåll och aktiv GUI |
| **Summa** | **68** | **0** | **Avgränsad P0–P2-svit** |

De nya riktade kontrollerna visar särskilt att:

- `profession`, `ancestry`, funktionell roll och arbetsplatsdata bevaras i NPC-kortet, medan namn, gestaltning, röst och manér varierar mellan seeds.
- faktiska platstyper, storlek, rikets verksamhetsmiljö, geografi, verksamheter och personal bevaras, medan platsnamn och bemanning varierar.
- föremålens exakta funktionella profil och effektkrav bevaras, medan kompatibla fria profiler kan variera.
- Huvudstadens arbetsplatser pekar på samma genererade platsnamn, platstyp, storlek och verksamhetsmiljö som NPC-korten.
- scenkort och aktörskort använder samma identitetsbindningar genom hela produktvägen; samma seed reproducerar samma namn och platskopplingar.
- Huvudstadens uppläsningar innehåller inte längre de äldre fasta hjälppersonnamnen; personreferenserna binds till genererade aktörer eller neutrala verksamhetsroller.

Ingen webbläsarverifiering, faktisk UI-sparning/återöppning eller punkt 6
genomfördes i denna etapp.
