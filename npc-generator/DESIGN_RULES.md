# Designregler

- NPC-generatorn är fristående och kan anropas utan platsgenerator eller
  äventyrsgenerator.
- Bevara namn- och personlighetslogik samt äldre anropskontrakt.
- Katalogen ska kunna utökas genom data. Ett explicit yrke valideras strikt
  när `strictProfession` är aktiverat.
- Identiteter ska kunna reproduceras med seed. Oberoende personer får separata
  underseeds så att tillägg eller omordning inte flyttar andra personers val.
- Skilj yrke och taggar från rollens dramaturgiska uppgift.
- Skriv idiomatisk svenska och lämna motivationsdetaljer konkreta och
  spelbara. Katalogutökning får inte ändra äldre standardresultat.
- Håll all utveckling på `experiment/npc-generator`; ingen kodöverföring eller
  publicering till andra grenar sker utan uttryckligt godkännande.
