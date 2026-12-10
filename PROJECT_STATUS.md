# Projektstatus · Äventyrsbordet

Uppdaterad 10 december 2026.

## Gemensam GUI-bas

`dist/index.html` är enda produktentrén. Arbetsgrenen `feature/character-portal`
utgår från aktuell `origin/main` via merge 4281f07. Bevara kanvasskrivbord,
kort, navigering och tärningsbricka enligt `GUI_CONTRACT.md`.

NPC-generator 0.11.0 och textmotor v5 används. Namn- och platsgeneratorerna
har ingen fast releaseversion; deras SHA-256 finns i `dist/gui-manifest.json`.

## Rollpersoner

Rollpersonsbladet ligger i kanoniska `index.html`. Spelarläget har separat
lokal lagring. Rollpersonens data, SRD-regler, progression, attacker, resurser,
vila, lagring, överföring och GUI är separata moduler.

- `character-sheet.js`: datamodell, validering och formulär.
- `character-rules.js`: SRD-arter, de tio spelbara arterna från 2024 års PHB,
  klasser, rustningar, färdigheter och
  klassernas färdighetslistor/-antal samt samtliga 16 bakgrunder från 2024 års
  Player’s Handbook, med deras färdigheter, tre egenskaper och ursprungsfeat;
  `dnd-2024-character-rules-v8`.
- `character-progression.js`: XP, nivåer och beräknade värden;
  `dnd-2024-character-progression-v7`.
- `character-origin.js`: bakgrundens +2/+1- eller +1/+1/+1-val;
  `phb-2024-origin-choices-v1`.
- `character-advancement.js`: klassbundna ASI-/feat-val, underklassnivå och
  expertisupplåsningar; `srd-5.2.1-class-advancement-v2`.
- `character-attacks.js` / `weapon-catalog.js`: attacker och vapen;
  `srd-5.2.1-weapons-v1`.
- `character-resources.js` / `character-rest.js`: resurser och vila;
  `character-rest-v1`.
- `portal-store.js`: separata lokala kopior, lagringsformat v8.
- `character-transfer.js`: delning/import, överföringsformat v10.
- `character-ui.js` / `character-workspace.js`: delningsgränssnitt och GUI;
  rollpersonsskrivbord v8.

XP enligt SRD 5.2.1 styr nivå 1–20; lägre XP sänker nivån igen. Träningsbonus,
förmågemodifierare, initiativ, träffpoäng med klassens fasta värden, Hit Dice,
AC från vald rustning/sköld eller klassens obepansrade försvar, artens hastighet,
klassens räddningsslag, valda färdigheter samt besvärjelsebonusar beräknas.
ASI-val visas bara på klassens nivåer (fighter får extra val på 6 och 14, rogue
på 10); nivå 19 ger Epic Boon/feat och underklass låses upp på nivå 3. En
egenskapshöjning (+2 eller +1/+1) räknas in i bonusar och andra beräknade fält,
och tas bort från den aktiva nivån vid nedlevling medan valet sparas. Klassval
för färdigheter begränsas till respektive SRD-lista och antal. Alla 16
bakgrunder från 2024 års Player’s Handbook väljs i formuläret och ger sina
fasta färdighetsträningar; anpassad bakgrund kan ange två färdigheter.
Expertis kan bara väljas när klassen låser upp den, och kräver en redan tränad
färdighet. 5e har ingen generell poängpott för färdigheter vid varje nivå.
Alla tio spelbara arter från 2024 års Player’s Handbook finns i artväljaren.
Aasimar hade saknats bland de nio SRD-arterna; de tio PHB-arterna får sin
hastighet automatiskt och deras egenskapssammanfattning fylls i som redigerbar
fritext vid artval. Egna anteckningar bevaras när art byts. Alla PHB-bakgrunder
ger automatiskt sin egenskapstrio, valt +2/+1- eller
+1/+1/+1-fördelning, fasta färdigheter och ursprungsfeat. Alert lägger till
träningsbonus på initiativ; Tough ger +2 max-HP per nivå. Övriga feats visas på
bladet, medan val av exempelvis verktyg, instrument och besvärjelser antecknas
manuellt. Artens egenskaper har ett eget fritextfält som visas på
rollpersonsskrivbordet. Verktygsproficienser och startutrustning tillämpas inte
automatiskt.
Spell slots, förberedda besvärjelser och individuella rustningsproficienser
antecknas fortfarande av spelaren. Klassen antas vara en enda klass. Äldre
rollpersons- och överföringsformat stöds inte; lokal lagring och DM-skrivbord är
v8, delningsformatet v10.

Tomt namn ger nu synlig osparad status och felmeddelande; platshållare och
utkasttitel gör det tydligt att en rollperson inte sparats.

## Verifiering

`npm test`: 287 tester passerar. `USE_SPARTICUZ=1 npm run test:gui` passerar
Chromium-flödena för generatorer, sparande/återöppning och tärningsbricka.
`USE_SPARTICUZ=1 npm run test:portal` passerar GUI-, XP-/nedlevlings-, ASI-,
underklass-, sköld-/AC-, validerings-, överförings-, vila- och mobilflödena.
Ingen push, merge eller publicering har gjorts. Lokal commit och fristående
preview använder samma verifierade tree.
