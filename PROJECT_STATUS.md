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
- `character-rules.js`: SRD-arter, klasser, rustningar och färdigheter;
  `srd-5.2.1-character-rules-v2`.
- `character-progression.js`: XP, nivåer och beräknade värden;
  `srd-5.2.1-character-progression-v2`.
- `character-advancement.js`: klassbundna ASI-/feat-val och nivå för underklass;
  `srd-5.2.1-class-advancement-v1`.
- `character-attacks.js` / `weapon-catalog.js`: attacker och vapen;
  `srd-5.2.1-weapons-v1`.
- `character-resources.js` / `character-rest.js`: resurser och vila;
  `character-rest-v1`.
- `portal-store.js`: separata lokala kopior, lagringsformat v2.
- `character-transfer.js`: delning/import, överföringsformat v4.
- `character-ui.js` / `character-workspace.js`: delningsgränssnitt och GUI;
  skrivbordsvy v2.

XP enligt SRD 5.2.1 styr nivå 1–20; lägre XP sänker nivån igen. Träningsbonus,
förmågemodifierare, initiativ, träffpoäng med klassens fasta värden, Hit Dice,
AC från vald rustning/sköld eller klassens obepansrade försvar, artens hastighet,
klassens räddningsslag, valda färdigheter samt besvärjelsebonusar beräknas.
ASI-val visas bara på klassens nivåer (fighter får extra val på 6 och 14, rogue
på 10); nivå 19 ger Epic Boon/feat och underklass låses upp på nivå 3. En
egenskapshöjning (+2 eller +1/+1) räknas in i bonusar och andra beräknade fält,
och tas bort från den aktiva nivån vid nedlevling medan valet sparas. Featnamn
och klassförmågor antecknas; 5e har inte en generell poängpott för färdigheter.
Spell slots, förberedda besvärjelser och individuella rustningsproficienser
antecknas fortfarande av spelaren. Klassen antas vara en enda klass. Äldre
rollpersons- och överföringsformat stöds inte; lokal lagring och DM-skrivbord är
v3, delningsformatet v5.

Tomt namn ger nu synlig osparad status och felmeddelande; platshållare och
utkasttitel gör det tydligt att en rollperson inte sparats.

## Verifiering

`npm test`: 284 tester passerar. `USE_SPARTICUZ=1 npm run test:gui` passerar
Chromium-flödena för generatorer, sparande/återöppning och tärningsbricka.
`USE_SPARTICUZ=1 npm run test:portal` passerar GUI-, XP-/nedlevlings-, ASI-,
underklass-, sköld-/AC-, validerings-, överförings-, vila- och mobilflödena.
Ingen push, merge eller publicering har
gjorts. Lokal commit och fristående preview skapas från samma verifierade tree.
