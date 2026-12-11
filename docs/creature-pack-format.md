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

Inbyggda data är fortfarande begränsade till 14 SRD 5.2.1-poster; fyra har
kompletta statblock och används av den inbyggda mötesgeneratorn. Volo’s Guide
är inte paketerad här. Varelser ur material som användaren äger kan läggas till
med detta kontrakt. Mötesbudgetens nuvarande regler är SRD 5.2.1 / D&D 2024;
importerat `ruleset` ändrar inte XP-beräkningen.
