# Optimal P6 – testresultat

## Revisioner

| Kontroll | Revision |
|---|---|
| Fryst upstream-bas | `6bb32e6bbcb3b0b2fe6d3249fe32c0defe928195` |
| P0–P2-checkpoint | `f96ab40c839382183130ec19b54f4a03175a9e47` |
| P3 | `4603841f82ad81d786c720cc198c309d85465458` |
| P4 | `33c3f78e4642cd697c94a51f58bec9ba4ac01b00` |
| P5 | `62151f82a1b04ad6bc8c2cf22142d29662ab7c3a` |
| Korrigerad motor och manifest | `1aa1819bad29dda04e1f7acbb8652eee6bcd54a9` |

## Automatiska tester

| Omfattning | Resultat |
|---|---:|
| P0–P2 riktade tester | 68/68 |
| P3–P5 riktade tester | 7/7 |
| Berörda befintliga Optimal-/V20-/scenöversiktstester | 28/28 |
| Full regression, 57 testfiler | 448/448 |

Full regression inkluderar de befintliga proven för `Ryttare i natten`,
`När huvudstaden fick hjul`, V20-projektion, låsningar, omval, scenformer,
uppläsningar, generatorordrar, sparstruktur och GUI-kontrakt. Det kända
Journey-felet har inte ändrats.

## Browser- och sparprov

Previewn byggdes från samma arbetskopia som revision `1aa1819`:

- fil: `previews/optimal-p3-p6.html`
- 236 inbäddade JavaScript-moduler
- inbäddad CSS och lokala tillgångar
- 10 869 586 byte
- inga externa script- eller stylesheetlänkar

Via lokal HTTP i faktisk webbläsare:

| Manus | Browserresultat |
|---|---|
| `När huvudstaden fick hjul` | 3 scener, 9 utfällbara handlingskort. Första kortet öppnades och visade både framgång och misslyckande. Äventyret sparades, sidan laddades om och sparat äventyrskort återfanns. Browserfel: 0. |
| `Ryttare i natten` | 9 utfällbara handlingskort visades i ordinarie generatorvy. Äventyret sparades, sidan laddades om och sparat äventyrskort återfanns. Browserfel: 0. |

Kodproven verifierar dessutom att handlingskort och efterspelsdata kopieras
till sparade scenkort och överlever JSON-rundtur.

## Blockerad grind

`Under snön` finns inte som källkod i den verifierade arbetskopian eller i
repositoryt. Endast implementationsrapporter finns tillgängliga. Därför har
följande inte kunnat verifieras mot det faktiska manuspaketet:

- 27 scenformer och 54 uppläsningar,
- manusets samtliga handlingsfunktioner,
- fem manusbundna efterspel,
- faktisk preview, sparning och återöppning för manusets egen implementation.

Ingen manusdata har återskapats och ingen berättelsespecifik specialkod har
lagts till för att kringgå blockeraren.
