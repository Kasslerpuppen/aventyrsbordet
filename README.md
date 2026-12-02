# Platsgeneratorn

Platsgeneratorn skapar samhällen, verksamheter och NPC-personal. Den här grenen utvecklas separat från webbversionen och kan köras offline.

## Öppna generatorn

Öppna `dist/platsgenerator.html` i en webbläsare. Ingen lokal webbserver behövs.

## Så läser du verksamhetsinformationen

En verksamhets profil kan beskriva tjänster, resurser, insatsbehov, personal, kapacitet och lokal kontext. Resursraderna visar modellens uppskattade behov och möjliga försörjningsplatser. De simulerar inte lager eller faktiska varuflöden.

Leverantörsnamn som gård eller magasin pekar på relaterade platser. Tekniska plats-ID:n, när de visas, är interna referenser. De betyder inte att platsen ligger i verksamhetens stadsdel. Stadsdelar skapar inte automatiskt gårdar.

## Bygg och tester

Bygg den fristående HTML-versionen med:

```sh
node scripts/build-place.mjs
```

Kör de riktade NPC-testerna med:

```sh
node --test tests/place-npc.test.js
```

## Projektfiler

Läs [PROJECT_STATE.md](PROJECT_STATE.md) före fortsatt utveckling. Designkrav finns i [DESIGN_RULES.md](DESIGN_RULES.md), tekniska kontrakt i [ARCHITECTURE.md](ARCHITECTURE.md) och ändringshistorik i [CHANGELOG.md](CHANGELOG.md). Testloggar finns i `docs/platsgenerator/`.

Den ärvda webbappens ingång `dist/index.html` är inte platsgeneratorns ingång.