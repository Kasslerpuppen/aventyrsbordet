# Återbruksprov · Under snön

## Bas och ändringar

- Motorbas: \`425c3e2622c6cb21310a855a779fbf4d6c951a1f\`.
- Återförda innehållsfiler: \`under-snon.js\`, \`under-snon-source.js\`, katalogbindningar i revision 2 och profil i revision 3.
- Nytt riktat prov: \`tests/optimal-under-snon.test.js\`.
- Ingen motor-, manusmall-, presentations- eller redaktionell-skill ändring.

## Tester

- Under snöns riktade prov: **3/3**.
- Manusmatris: **54/54** kombinationer (3 orsaker × 9 scenformer × 2 uppläsningslängder).
- Orsaks- och slutkontrakt: **3/3**.
- Produktväg, generatorbeställningar och scenkort: **3/3 orsaker**.
- Full rekursiv regression i samma källträd: **419/419**, **59 testfiler**.
  - Rot-/produktprov: 404.
  - \`tests/regression/optimal-v20.test.js\`: 15.
- \`git diff --check\`: godkänd.

## Browserprov

Den fristående previewn byggdes från samma arbetskopia. I faktisk webbläsare verifierades:

- Under snön i generatorn, orsak A, samt orsaker B och C.
- Tre scener med scenbunden uppläsning.
- Tillagt äventyr med karta på skrivbordet.
- Sparning, omladdning och återöppning av äventyret och den första scenöversikten.
- Utfällt handlingskort med villkor, framgång och misslyckande.
- Webbläsarkonsol: 0 fel.

## Kvarstående begränsningar

- Journey-felet är orört och lämnas till projektets punkt 6.
- Personnamn är genererade och återanvänds konsekvent; den återförda innehållsgrenen har fortfarande den generella genitivformen \`namn+s\` i vissa formuleringar.
- Ingen push, merge eller publicering är gjord.
