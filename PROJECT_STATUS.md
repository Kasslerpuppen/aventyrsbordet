# Projektstatus · Äventyrsbordet

Senast kontrollerad: 6 december 2026.

## Bekräftad bas

- Fjärr-main: `27b62ff1b6d989d97a78bcdda7c5d16bdb77f8d5` (PR #2:s platsverksamhet ingår).
- GUI-arbetet finns i öppen PR #5, `gui-implementation`, head
  `29841bf44ddadf9e484a6c934b3c40532cb856d4`. Det är inte sammanfogat i main.
- GitHub Pages publicerar statiska `dist/` från main. Ingen PR-preview finns.
- Regelhänvisningar i befintlig kod: D&D 5e (2024), SRD 5.2.1.
- Arbetsytan sparas i localStorage (`aventyrsklubben-v1`). Gemensam serverlagring,
  identitet, kommunikation mellan enheter och serverstyrd redigeringskontroll saknas.

## Pågående karaktärsstöd

Gren `feature/character-portal` bygger på GUI-head ovan. Första etappen utökar
befintligt manuellt karaktärsformulär med grundegenskaper, bakgrund, färdigheter,
förmågor, språk, försvar, attacker, besvärjelser/slots, tillfälliga HP, Hit Dice,
Death Saves, utrustning, inventory, fem valutor och anteckningar. Befintliga
karaktärer bevaras; extra fält följer workspace-export och import. Numeriska
värden valideras före ändring av den sparade posten. Detta är manuell inmatning,
inte en regelvaliderad karaktärsgenerator.

Verifiering: syntaxkontroll passerar; `npm test` 265/265 (baslinje 263/263).
Nya tester täcker workspace-rundresa och avvisade värden utan mutation.
Verkligt webbläsartest försöktes men Chromium-wrapperns binär
`/usr/lib/chromium/chromium` saknas. Ingen portal eller fler-enhetssynk är verifierad.

## Beslut som inväntas

Användaren har fått två frågor i uppdragschatten:
1. Bekräfta SRD 5.2.1 / 2024 som karaktärernas regelbas innan regeldata införs.
2. Föreslagen serverlösning: liten Node-server med beständig databas, separata
   spelledar-/spelarlänkar och serverstyrd kontroll/versionskontroll; alternativt
   ange befintlig backend. Ingen driftadress eller tjänst är vald.

## Nästa etapper

- Efter regelbeslut: regeldata, redovisad full arttäckning och regelgiltig
  slumpning. Alla klasser och formulärfält behöver omfattas av accepterad nivå
  av regelautomation; nuvarande formulär gör inga sådana anspråk.
- Efter serverbeslut: behörighetsavgränsad spelarsnapshot, karaktärstilldelning,
  delade stämningsbilder från spelbordet, beständig lagring och en redigerare
  med serverkontrollerade revisioner, kontrollgenerationer och tidsbegränsad lease.
- Testa spelledare och spelare i separata sessioner mot samma server, inklusive
  obehörig åtkomst, samtidiga/gamla skrivningar, övertagande, frånkoppling,
  återanslutning och bilddelning utan spelledarhemligheter.
- Leverera körbar fullständig granskningsversion. Uppdraget är inte slutfört.
