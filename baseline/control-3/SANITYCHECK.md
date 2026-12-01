# Berättelsegranskning – åtta stratifierade fall

Alla fall använder `baseline-01`; konkreta slumpade delar och texter finns i
`sanity-samples.json`. Granskningen gäller start, mål, orsak, motstånd,
observationer, lösningsvägar, kostnader och kontextbundna NPC-mål.

| Grundhistoria / orsak | Miljö / motstånd | Observation |
| --- | --- | --- |
| Försvinnande / skugga | Berg / rival | Skymt ljus respektive lossade spikar ger skilda kvarstående faror. |
| Försvinnande / eko | Kanal / storm | Hörselskydd respektive bunden kläpp ger meningsfulla alternativ; vädret påverkar återvägen. |
| Försvinnande / ras | Landsväg / skara | Stöttning och sidoöppning är olika fysiska angreppssätt. Ett livstecken kan lugna skaran. |
| Försvinnande / vilse | Berg / storm | Personen är redan rörlig; vägledning och säker hemväg räcker. Ingen frigörelse framtvingas. |
| Försvinnande / gömmer sig | Kanal / rival | Dold återväg och egen vilja har relevans; förföljarens identitet lämnas öppen. |
| Beroende / vatten och pump | Kanal / aktör | Delresurser kan frigöras och extern transport anlitas; motparten har begriplig vinning. |
| Beroende / vatten och pump | Landsväg / storm | Arbetsplats och färdväg har skilda skydd; tidigare utfört arbete försvinner inte. |
| Beroende / vatten och pump | Berg / reaktion | En konkret första leverans kan lösa blockeringen utan godtycklig tidsgräns. |

Urvalet täcker båda grundhistorierna, alla fem försvinnandeorsaker, tre miljöer
och tre motstånd. Tre självständiga ledtrådar förekommer i försvinnandena.
Inget blockerande berättelsefel identifierades i detta urval. Detta är inte
ett godkännande av osedda fall eller ett faktiskt speltest.

## Bekräftat fynd: motivationsfältet återger ibland lägesbeskrivning

- **Allvar:** låg, tydlighetsbrist; inte ett spelblockerande fel.
- **Fall:** `baseline-01`, `dependency/canal/profiteer`.
- **Kort belägg:** NPC:ns mål börjar "Vattenhandlaren Klikba Låsvän tjänar på
  bristen" och beskriver spärren, medan kortfältet heter "Vill just nu".
- **Orsak:** `axis-lab-engine.js` binder motpartens mål till motståndets intro.
  Formuleringen är begriplig, men avsikten blir mindre direkt än övriga NPC-mål.
- **Acceptanskriterium för ett senare uppdrag:** målfältet uttrycker en konkret
  avsikt för aktören, bunden till valt behov. Ingen fristående ny äventyrstext
  per miljö eller kombination ska behövas.
- **Status:** observerat och dokumenterat; ingen motorändring utförd.

## Kvarstående osäkerhet och föreslagen ordning

1. Använd den låsta baslinjen vid nästa uttryckligen beställda ändring; pröva
   motivationsfältet som ett litet första förbättringsfall om det prioriteras.
2. Vid kommande UI-arbete: komplettera med ett sparat webbläsarprov av händelser,
   eftersom genereringskontroller inte kan bevisa klickbeteende eller leverans.
3. Signaturerna grupperar kodkontrakt. De avgör inte all improviserad spelbarhet,
   hur starkt en dold återväg motiverar samtycke eller hur ett verkligt bord
   hanterar parallella insatser. Utöka urvalet först när konkreta fynd motiverar det.
