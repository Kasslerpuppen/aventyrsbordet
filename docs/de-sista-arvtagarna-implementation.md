# De sista arvtagarna · implementation

## Underlag

- Manus: `Downloads/De_sista_arvtagarna_ABC.md`, SHA-256 `2cb1c359e65485178906f5d32144164d3794f90d267f8bbe9c6ae1e891d5a8ea`.
- Produktbas: verifierad `main` `3ab75fb6d625448b8140c2774b4769d8b70f65e4`; Optimal `0.4.1`.
- Familj enligt nya manuset: `departure` / Uppbrottet. Manusfilen är oförändrad.
- Paket A/B/C har vardera nio scenformer. DEL 0 används som generatorunderlag och visas inte; bakgrundskortet innehåller endast valt pakets DEL 1.5.

## Spårbar mappning

| Manusdel | Generator/källfält | Produktkontrakt | Sparad skrivbordsyta |
| --- | --- | --- | --- |
| DEL 0 | Premiss- och spelledarunderlag i `commonPlayerIntro`/`commonGmSupport` | Ingen visad produktmappning | Visas inte på skrivbordskort eller i generatorns spelartext |
| DEL 1.1–1.2, paketvis | `core`, `relations` | `premise`, `secret`, `goal`, `stakes`, `reward`, `continuation`, `relations` | Äventyrskortets anteckning/mål och fortsättning |
| DEL 1.3 | `actors.contact/expert/authority` | Personmodell och tokenbindningar | Tre personkort med roll, motiv, röst, grupp, mandat och gränser |
| DEL 1.4–1.5 | `places`, `background` | Platsprofil och `scenario.background` | Platskort; endast valt pakets DEL 1.5 i bakgrundskortet |
| DEL 2–4 | 27 `forms[]` | En valbar form per scen, `readsByLength`, `gm-situation`, `clues`, `waiting-consequences`, `actions` | Respektive scenkort |
| DEL 5 | Tre `actions[]` per paket; urval från scenformens hänvisning | `scene.actions` | Varje tillämplig handlingsväg får eget kort |
| DEL 6 | Två frågor per paket | `knowledge.questions`, `presentation: adventure` | Samlat spelledarstöd på äventyrskortet; scenlokala ledtrådar stannar på scenkortet |
| DEL 7 | Ett föremål (`record`) per paket | **Blockerat:** katalogen tillåter noll eller två redskap, inte ett | Inget föremål genereras; källan ligger kvar i manus |
| DEL 8–9 | Toner, motiv, spelprofil och efterspel | `tones`, `motifs`, `playProfile`, `afterplays` | Generatorvariation och villkorade efterspel |
| DEL 10–11 | Beställningar och redaktionell kontroll | Inget spelarvänd fält | Stannar i manusunderlaget |

## Normaliseringar och tekniska gränser

- DEL 6 anger två kriterier med `och` i var och en av de sex frågorna. Mappningen delar endast kriteriefältet vid första `och`; källtexten ändras inte.
- DEL 5:s lokala hänvisningar avgör vilka vägkort som visas. Slutscenens två produktoperationer `settle`/`disperse` tilldelas i visningsordning, medan kortens manusbundna namn, villkor och utfall bevaras.
- DEL 7:s ensamma föremål reproduceras som minsta blockerare med `implements: [record]`; katalogen avvisar det eftersom kontraktet kräver noll eller två. Ingen dubblett skapas och texten flyttas inte.

## Verifiering

- Riktat Node-prov kontrollerar alla 27 former, DEL 5-kort mot varje forms hänvisning, båda familjeoperationerna, kunskapsfrågor och serialiserad scenstöd.
- UI-klicktest görs för den uppdaterade A1-versionen efter sparning, omladdning och återöppning. Automatisk serialisering räknas inte som klickverifiering.
