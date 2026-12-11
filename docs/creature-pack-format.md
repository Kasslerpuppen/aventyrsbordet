# Varelsepaket · `aventyrsbordet.creature-pack` v1.0.0

Ett paket importeras från JSON i stridsförberedelsen. Det sparas i kampanjens
`customCreatureProfiles` och kan väljas i framtida strider. Generatorn kan
också använda dessa profiler när den skapar en stridssituation.

Paketet har den här yttre formen:

```json
{
  "contract": "aventyrsbordet.creature-pack",
  "version": "1.0.0",
  "name": "Mina varelser",
  "source": "Bok eller egen datakälla",
  "creatures": []
}
```

Varje varelse i `creatures` använder det gemensamma kontraktet
`aventyrsbordet.combat-profile` v1.0.0 och innehåller `id`, `name`, `kind`,
`ruleset`, `challengeRating`, `xp`, `ac`, `hp`, `speed`, `abilities`,
`savingThrows`, `skills`, `resistances`, `immunities`, `vulnerabilities`,
`attacks`, `features`, `spells`, `tactics` och `source`. Varje paket-ID måste
vara unikt och får inte krocka med ett inbyggt eller tidigare importerat ID.

`abilities` och `savingThrows` använder nycklarna `strength`, `dexterity`,
`constitution`, `intelligence`, `wisdom` och `charisma`. `attacks`, `features`
och `spells` är strukturerade poster. Profiler valideras innan de sparas.

Paketformatet importerar data, inte boktext eller bilder. Lägg bara in data som
du har rätt att använda; fältet `source` följer med till varje stridsprofil.

Det inbyggda registret innehåller 322 fullständiga varelseprofiler ur SRD
5.2.1. Det är licensierat under CC BY 4.0 och krediteras i stridsförberedelsen;
källan och SRD-versionen följer varje profil. Det är urvalet som SRD publicerar,
inte en inbäddning av hela Monster Manual. `creature-statblocks.js` 2.0.0,
dataset 1.1.0 och `creature-registry.js` 1.2.0 är versionsmärkta separat.

Profiler från källor som användaren har rätt att använda kan läggas in manuellt med
käll- och regelversionsmärkning eller importeras som ett fullständigt varelsepaket
med kontraktet ovan. Importen sparas i kampanjens lokala data. Appen hämtar inte
bokdata från D&D Beyond och läser inte in godtycklig export automatiskt; JSON-filen
behöver följa detta kontrakt. Mötesgeneratorn använder XP-budgeten enligt
SRD 5.2.1 / D&D 2024. En profil som överskrider budgeten, exempelvis Tarrasque,
kan fortfarande väljas manuellt men dras inte som slumpmöte.
