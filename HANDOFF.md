# Fortsätt NPC-generatorn

Använd `Kasslerpuppen/aventyrsbordet`, gren `experiment/npc-generator`. Kontrollera aktuell fjärrcommit och läs rotens `PROJECT_STATE.md`, därefter `npc-generator/PROJECT_STATE.md`. Den senare är auktoritativ för NPC-delprojektets nuläge och nästa steg.

Arbeta i katalogen `npc-generator/`. Läs `ARCHITECTURE.md` och `DESIGN_RULES.md` för berörd ändring. Kör `npm run build` och `npm test` där innan du sparar. Använd GitHub-åtkomsten; ZIP behövs inte.

Håll NPC-generatorn separat från `main`, `experiment/platsgenerator` och `experiment/miljo-motstand`. Bevara NPC-anropskontrakt, namnlogik och seed-reproducerbarhet. Kontrollera Chromium med `chromium --version` före visuellt UI-test; om binären saknas redovisa det och fortsätt med källtester.