# Äventyrsbordets NPC-generator 0.11.0

Fristående JavaScriptmodul för svenska rollspelspersoner. Den inkluderar Äventyrsbordets namntraditioner, yrkeskatalog och spelstöd för röst, manér och reaktion under press. Paketet har inga externa beroenden.

## Kör ett exempel

Packa upp och kör `node example.mjs` i den uppackade katalogen. Exemplet skapar en magasinsvakt med ett 5e-statblock och fungerar lokalt i Node.js 22 eller senare. Från en annan JavaScriptmodul importerar du `./npc-generator/index.js` eller använder paketnamnet om du har installerat paketet lokalt.

## Platsgeneratorns yrken

Importera `placeProfessions` och skicka den som `catalog` till `generateNPC` eller `generateRoleNPC`. Katalogen innehåller Platsgeneratorns 18 befintliga personalprofiler och den nya magasinsvakten. Varje profil har ett stabilt `id` samt `name`, `tags`, `goal`, `duties`, `workplaceType` och `roleLabel`. Behandla katalogen som skrivskyddad.

Filtrera på `workplaceType` för att få yrkena på en viss typ av arbetsplats. Den anropande generatorn väljer vilka roller som bemannas och skickar de aktuella arbetsuppgifterna i `work.duties`. Se `example.mjs` för ett komplett anrop. Utan `catalog` används standardkatalogen.

Välj ett katalogyrke med `professionId`. ID:t har företräde framför `profession` och ett okänt ID ger ett fel. När den valda profilen har ett ID ingår det som `professionId` i NPC:n. Egna kataloger kan ange `id` på samma sätt. Behåll ID:t om visningsnamnet ändras.

## Släkte och seed

Ange `ancestry: 'Dvärg'` för att välja ett specifikt släkte. När släktet slumpas är sannolikheten för människa 60 %. De övriga åtta släktena i slumpurvalet har 5 % vardera. Seeds från före 0.4.0 kan ge andra släkten och namn med den nya fördelningen. I 0.5.0 fick utseende och repliker fler variationer. I 0.7.0 fick utseendet en uttrycklig livsfas, kroppsbyggnad, hår och ofta ögonfärg. I 0.9.0 får varje beskrivning en kläd- eller stilmening och ibland en synlig accessoar. Samma seed kan ge ett annat utseende än i tidigare versioner.

Ge `generateNPC` eller `generateRoleNPC` ett `seed` för att återskapa samma person och statblock med samma inställningar. Ange även `id` om ID:t ska vara identiskt. Ett eget `pick` styr personens slumpval före `seed`. Utan seed väljs statblocket utifrån NPC:ns ID.

I 0.10.0 fick varje röststil åtta färdigskrivna repliker och sexton kombinationer av fyra inledningar och fyra frågor. I 0.11.0 finns tio röststilar med samma upplägg. Repliken väljs med samma seed som resten av personen, så den går att återskapa.

Varje standardyrke och platsyrke har tre målvarianter och en egen pool med tre hemligheter. Generatorn väljer mål och hemlighet inom samma yrkesprofil. För egna kataloger utan dessa fält används det angivna målet och den vanliga reservpoolen. `options.secrets` kan fortfarande ersätta hemlighetspoolen.

Egna yrkesprofiler kan använda samma valfria `goalVariants`- och `secrets`-fält. `goal` är fortfarande basmålet och krävs i katalogen.

## D&D 5e

Båda generatoranropen ger ett statblock som standard. Ange `statBlock: 'guard'`, `'scout'` eller `'duelist'` för att välja profil, eller `statBlock: false` för att utelämna det. Det automatiska valet använder en separat slumptalsföljd, så ett profilbyte påverkar inga andra NPC-fält.

`withDnd5eProfile(npc, profileId)` lägger till `rules.statBlock` på en kopia av NPC:n. ID, yrke, minnen och reaktioner följer med. Välj mellan `guard` (vakt), `scout` (spejare) och `duelist` (duellant). Prova `node example.mjs duelist` för att se den sistnämnda profilen på samma NPC.

Vid karisma 14 eller högre får NPC:n ett spelråd om social närvaro i `rules.presence`. Det styr varken manér, temperament eller inställning till rollpersonerna.

Statblocken har grundegenskaper, rustningsklass, träffpoäng, förflyttning, initiativ, attacker och ett kort taktikstöd. De är originalprofiler för 5e:s 2024-regler. Klass, bakgrund, nivå och officiell utmaningsgrad ingår ännu inte. [D&D Beyond om statblock](https://www.dndbeyond.com/sources/dnd/br-2024/how-to-use-a-monster)

Äventyrsbordets webbversion hanterar inställning per rollperson genom NPC:ns `reactions`. Samma regelprofil kan användas för en allierad och en rival. Kampanjen hanterar vem NPC:n stödjer. [Relationshistoriken i main](https://github.com/Kasslerpuppen/aventyrsbordet/blob/2fdb44c12cebf5e21d754c0535bc8a0a8ab3a86a/dist/model.js#L577)

## Anrop

| Export | Användning |
| --- | --- |
| `generateNPC(options?)` | Skapar en rollspelsperson med namn, släkte, yrke, mål, hemlighet, utseende och spelstöd. |
| `generateRoleNPC(slot, excludedNames?, options?)` | Väljer en person till en roll utifrån `slot.tags`. Kan ta emot uppgifter om en aktör via `options.actor`, till exempel `{functional: true, form: 'person'}`. |
| `seededRandom(seed)` | Skapar en slumptalsfunktion. Exemplet visar hur den används till `pick`. Skapa en ny funktion med samma seed för att upprepa ett anrop. |
| `professionNames`, `looks`, `portrayals` | Standardyrken och katalogerna för utseende och gestaltning. Behandla listorna som skrivskyddade. |

`generateNPC` accepterar `ancestry`, `nameStyle`, `nameForm` och `excludeNames` för namngenerering. Ange `profession` för att välja yrke. Med `strictProfession: true` måste yrket finnas i vald katalog. En egen `catalog` består av poster med `name`, `tags` och `goal`. Skriv målet som en verbfras i infinitiv, exempelvis `laga byns trasiga plog`. En egen `secrets`-lista ska innehålla minst en text.

## Utseendebeskrivning

`appearance` innehåller personens utseende samt en mening om kläder eller klädstil. En del personer har dessutom en synlig accessoar. Fälten `voice`, `manner` och `pressure` ger separata instruktioner till spelledaren.

Arbetskontext kan skickas som `work` med `placeId`, `workplace`, `workplaceType`, `workplaceSize`, `setting`, `roleLabel` och `duties`. Dessa fält kan fyllas med egna uppgifter. Modulen hämtar ingen platsdata.

Utan `seed` eller `pick` använder modulen Web Crypto för personens slumpval. Utan `id` skapas ett UUID.

## Tester och ursprung

Kör `npm test`. Testerna behöver ingen installation. Källan är Platsgeneratorns NPC-, namn- och slumplogik från `experiment/platsgenerator` vid commit `049a83f1cfa5fed4e94e0d4291aaba087b2de8d7`. Standardyrkena kommer från samma källa. I 0.4.0 tillkom viktat släkte och statblock som standard. De 18 befintliga platsprofilerna kommer från `dist/place-staff.js` i samma commit. Magasinsvakten tillkom i 0.2.0.
