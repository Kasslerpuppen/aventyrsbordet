# Äventyrsklubben

Generatorn har fyra nya grundhistorier med sju valbara axlar vardera.
**Handlingen byggs först. Personer, platser, föremål och grupper tilldelas
sedan efter handlingens funktionella krav.** Den befintliga NPC-generatorn
väljer identitet och yrke; äventyret behåller personens uppgift, resurser,
kunskap och begränsningar separat.

| Grundhistoria | De sju axlarna |
| --- | --- |
| Återställ det som saknas | Funktion, orsak, spår, målplats, kontaktens intresse, återställandets svårighet, tidspress. |
| Försvara det som behövs | Funktion, angriparens avsikt, angreppssätt, platsens sårbarhet, resurser, hänsyn, förändring. |
| Bryt en spridning | Påverkan, överföringssätt, nät, upptäckt, aktörens intresse, avbrottets pris, takt. |
| Samma tillgång behövs på två håll | Tillgång, behovens förhållande, anspråk, brist, maktförhållande, förhandlingshinder, händelse. |

Den tidigare grundhistorien **Ingen kan börja** finns kvar som eget val.
Den kopplar samman fristående verksamheters behov och resurser i utgåva 4;
se [beskrivningen av utgåva 4](docs/README_EDITION_4.md).

Valen är byggdelar, inte färdigskrivna äventyr eller tabeller över parfall.
Gemensamma regler prövar kompatibilitet, beräknar spridning och mängder och
formulerar start, mål, spår och möjliga insatser. Ett nytt namn eller en ny
miljö räknas inte som ett nytt skelett. Stödda kombinationer är inte samma sak
som distinkta eller speltestade äventyr.

## Funktioner och gestaltning

1. Välj grundhistoria och handlingens sju delar.
2. Härled roller, platskrav, föremålsegenskaper och nödvändiga grupper.
3. Använd den befintliga NPC-generatorn för personerna.
4. Välj kompatibla plats- och föremålsprofiler och namnge platser och grupper.
5. Bind textens hänvisningar till de verkliga identiteterna.

Platsprofiler anger förmågor och möjliga fysiska förutsättningar. En rörlig
målplats kan bara bli ett flyttbart följe. En vattenförbindelse behöver kunna
föra vatten, ett runredskap måste behålla sin funktion och en separat hjälp
måste fylla samma behov som det avbrutna flödet. Inkompatibla kombinationer
avvisas. Inga extra historier reparerar dem i efterhand.

När en del ändras behålls kompatibla personer, föremål, grupper och platskort.
Spelade äventyr får nya varianter. Egna anteckningar och redigerad text bevaras.

## Faktiskt spel

Förberedelser och förhandsvisning skapar inga spelade utfall. Världsläget
ändras först i en aktiv scen efter en uttrycklig notering av en genomförd insats.

Återförande av en person kräver samtycke. Ett försvar måste hålla till sin
verkliga hållpunkt. Spridning följer de riktade förbindelserna ett steg per
våg; tidigare drabbade platser finns kvar även när källan stoppas. Mängder,
förbrukning, nya behövande och återanvändbar kapacitet följs var för sig.
Registrerade följder sparas som ögonblicksbilder. Att ångra ett tidigt utfall
skriver inte över senare världsförändringar.

## Kod och verifiering

| Fil | Ansvar |
| --- | --- |
| `dist/blueprint-content.js` | Oberoende byggdelar för fyra grundhistorier. |
| `dist/blueprint-rules.js` | Kompatibilitet, frön, historik och val av sju delar. |
| `dist/blueprint-narrative.js` | Härledning av text, nät, spridning och mängder. |
| `dist/blueprint-engine.js` | Funktionella roller, världskrav, insatser och förutsättningar. |
| `dist/blueprint-world.js` | Sen rollbesättning, kompatibla profiler och stabila identiteter. |
| `dist/blueprint-view.js` | Platsens aktuella läge och kvarvarande behov. |
| `dist/model.js` | Befintlig NPC-generator, spelmöten, sparande och import/export. |
| `dist/modular-engine.js` | Kompilator för varje sparad innehållsutgåva. |

Appen är statisk och serveras från `dist/`. Inga beroenden behöver installeras.
Kör `npm test` med Node 24+. De nya proven finns i `tests/blueprint.test.js`
och `tests/blueprint-app.test.js`. De omfattar varje val på samtliga axlar,
sen rollbesättning, nya fristående byggdelar och profiler, spelade utfall,
resurskontroll, omgenerering, import/export och gränssnittets verkliga
händelsehanterare. Tidigare utgåvors tester körs samtidigt.

Nya äventyr använder innehållsutgåva 5 och sparar sina byggdelar som en egen
ögonblicksbild. Utgåvorna 1–4 behåller sina tidigare kompilatorer och speldata.
Äventyrsklubben använder sitt eget Site-projekt, sin egen Git-källa och
lagringsnyckeln `aventyrsklubben-v1`.

This work includes material from the System Reference Document 5.2.1
(“SRD 5.2.1”) by Wizards of the Coast LLC, available at
https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative
Commons Attribution 4.0 International License, available at
https://creativecommons.org/licenses/by/4.0/legalcode.
