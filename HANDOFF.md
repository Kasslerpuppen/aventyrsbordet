# Överlämning – Äventyrsklubben: Vilda äventyr

## Uppdrag och rätt startpunkt

Fortsätt Vilda äventyr, gren `experiment/miljo-motstand`. Den parallella
webbversionen är ett separat utvecklingsarbete. Ingen kodöverföring, merge
eller publicering mellan grenarna är beställd.

Användarbekräftad HTML: `artifacts/aventyrsklubben-vilda-aventyr-kontroll-3.html`.
Motor/HTML: `55f7b41`; testflöde/baslinje: `5cc7e7c`.
Kontrollsumma finns i PROJECT_STATE.md. Äldre fil med Dao och utan NPC-kort
var en tidigare leverans; använd den inte som startpunkt.
Om källorna saknas finns reporeferensen i checkpointens `integrity.json`.
Hämta den namngivna grenen, inte huvudgrenen.

Läs PROJECT_STATE.md först, därefter endast berörda delar av DESIGN_RULES.md
och ARCHITECTURE.md. WORKFLOW.md innehåller körkommandon. Använd installerade
`aventyrsklubben-utveckling`, `aventyrsklubben-test` och
`aventyrsklubben-sanitycheck`. Läs inte om hela chatthistoriken.

## Beslut att bevara

Grundhistorier ger start och mål; oberoende delar ger spelbara vägar. Generera
med egenskaper och kompatibilitet, inte kompletta berättelser per kombination.
Skilj strukturell variation från namn/färger/etiketter. Miljön binder fysiska
förutsättningar; motstånd är en egen axel och bara stormen har klocka här.

Bevara kausalitet, naturlig svenska, konkreta resurser, självständiga ledtrådar,
meningsfulla alternativ, samtycke, egna lösningar och kvarstående faror. Hittad,
fri och i säkerhet är skilda tillstånd. Läsning skapar inga spelhändelser.
NPC-generatorn används; samma frö behåller identiteter vid andra omval, nytt
frö kan byta personer. Fullständiga beslut finns i oförändrade DESIGN_RULES.md.

## Verifierat läge

45 projektspecifika tester är omkörda och passerar. Aktuellt kvitto och full logg:
`checkpoints/handoff-2026-12-01/`. HTML och motorkällor matchar baslinjen.

Bevarad baslinje: 2 684 genereringar, 54 reproducerbarhetskontroller och 216
korrekt avvisade negativa fall. Två grundhistorier, 24 regel-/lösningssignaturer
och 2 630 fulla utdata är olika mått. Åtta fall har berättelsegranskats.
UI-händelser och faktiskt spel vid bordet omfattas inte av baslinjekörningen.

## Nästa föreslagna utvecklingssteg

Vid beställt motorarbete: konkretisera vattenhandlarens "Vill just nu", som
i dag återger lägesbeskrivningen. Låg prioritet; fynd, reproduktionsval och
acceptanskriterium finns i `baseline/control-3/SANITYCHECK.md`.
Lös med gemensam målbindning, inte nya färdigskrivna äventyr. Lägg till regression,
jämför samma frö/val före–efter och kör adaptern till en ny resultatkatalog.

Vid UI-arbete behövs verkligt webbläsarprov av omval, Generera, NPC-kort och
begränsad förhandsvisning. Bevara offline-HTML och tydlig versionsmärkning.

Denna överlämning ändrar ingen motor. Paketet kan köra HTML-adaptern fristående
med Node 24+ och Python 3; moduländringar kräver källgrenen. Ta inte en annan
grens motor som reserv. Uppdatera status och ändringslogg efter nästa verifiering.
