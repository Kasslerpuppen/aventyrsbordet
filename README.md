# Platsgeneratorn

Fristående generator för samhällen, verksamheter och NPC-personal. Denna gren utgår från webbversionens commit `f853eb6a719339ec1f08db3f7a356bd6133841a5` men utvecklas separat.

Öppna `dist/platsgenerator.html` för den självständiga HTML-versionen. Bygg med `node scripts/build-place.mjs`. Riktade tester: `node --test tests/place-npc.test.js`.

Läs `PROJECT_STATE.md` före fortsatt utveckling. Designkrav finns i `DESIGN_RULES.md`, tekniska kontrakt i `ARCHITECTURE.md` och ändringar i `CHANGELOG.md`. Testloggar finns i `docs/platsgenerator/`. Den ärvda webbappens ingång `dist/index.html` är inte platsgeneratorns ingång.
