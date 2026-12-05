# Ändringslogg · webbversionen

## 2026-12-05 · en kanonisk projektstatus

- PROJECT_STATUS.md är nu enda statuskälla; AGENTS.md och HANDOFF.md pekar dit.
- PROJECT_STATE.md finns kvar som hänvisning för äldre länkar.
- Statusen korrigerar baslinjen: main 0244f7d innehåller redan PlaceEngine- och
  NPC-generatorintegrationen; PR #2 är ett separat pågående arbete.

## 2026-12-01 · baslinje och utvecklingsflöde

- Kartlagt publicerad källbas `32ff446b27bb5a6e9dcf1a32b87590d5c21e0113`.
- Lagt till fyra kompakta projektfiler, verklig motoradapter, återanvändbar
  mätkörning, skillens auditverktyg samt komprimerat baslinjeunderlag.
- Återanvänt samtliga 237 tidigare tester. Tre adaptertester tillagda; 240
  passerade. 99 genereringar, nio upprepade kontroller, inga automatiska fynd.
- Fokuserad berättelsegranskning av nio fall dokumenterad separat.
- Ingen motor-, innehålls-, UI-, format- eller lagringsändring. Ingen överföring
  till/från Vilda äventyr. Ingen ny manuell browserkontroll.

## Tidigare beslut · retrospektiv sammanfattning

Detta är en sammanfattning av dokumenterade utgåvor, inte rekonstruerade
ändringsdatum eller en fullständig historik:

- Separat lagringsnyckel för Äventyrsklubben.
- Egenskapsbaserad sammansättning, sen NPC-/världsbindning och separerat spel.
- 7: räddningar, gemensam geografi och skillnad mellan spår och kunskap.
- 8: konkreta förbannelser, riktad överföring samt separat bot.
- 9: språk/samband för återförande, försvar, konflikt, hot och beroenden.
- 10: fyra expeditionstyper, sex axlar, verkliga sidovägar och egna följder.
- 11: miljömagi och möjligheten att använda uppvind som färdväg.

Detaljer: befintliga familjedokument i `docs/` och `AGENTS.md`.


## 2026-12-01 · kompakt överlämning

- Lagt till `HANDOFF.md` med rätt Git-gren, startordning, centrala kontrakt,
  verifierade resultat och avgränsade nästa steg.
- Uppdaterat `PROJECT_STATE.md`; bevarat arkitektur, designregler och tidigare
  ändringsposter. Sparat `verification.json` med hashvärden för mätunderlag.
- Bekräftat oförändrad motor mot baslinjen och kontrollerat befintliga testloggar
  (240/240) samt 99 genereringar. Ingen redundant testkörning, ny browser-QA
  eller motorändring. Vilda äventyr är orört.


## 2026-12-01 · router 12 och berättelsefixar

- Ny router 12 ger återhämtning en konkret reservhandling per fristående måltyp
  och låter försvarsplatsen för underlag bidra med en egen, spelbar handling.
- Reservhandlingen kan genomföras utan ett oåtkomligt förvillkor; speltestet
  registrerar och verifierar att behovet faktiskt blir löst.
- Äldre router 11 och katalogutgåva 9 lämnas orörda; appens nya generering
  startar via router 12.
- Tillagt fyra riktade regressionstester; 244/244 passerar. Router 12-baslinjen
  täcker 99 genereringar och har inga automatiska fynd.

## 2026-12-01 · router 13 och spridningsplatser

- Mellanplatser i nya spridningsäventyr visar nu den inkommande och fortsatta
  förbindelsen och får en lokal spårhandling från det valda nätverket.
- Äldre katalogutgåva 8 fortsätter använda sin tidigare kompilering; router 12
  finns kvar för redan valda och sparade berättelser.
- Fyra nya regressioner täcker lokal spårning, 15 kompatibla bärare/nätverk,
  edition 8-kompatibilitet och nuvarande genereringsrouter. 248/248 tester
  passerar; 99 genereringar har inga automatiska fynd.

## 2026-12-01 · handoff och expedition 11-uppföljning

- Förtydligat hämtning och verifiering av `main`.
- Granskat 36 expeditioner över fyra syften, tre planlösningar och tre frön per
  kombination; sex genererade fall lästes manuellt. Fyra uppgiftskedjor skiljer
  sig, medan kartlinjerna är visuellt stöd och generiska kantbeskrivningar sällan
  skapar egna spelval. Ingen motorändring.
- Sparat kriterier för en liten versionsmärkt kantprototyp och uppdaterat
  projektstatus/överlämning. `checkSituation`: 36/36 godkända.

## 2026-12-01 · expedition 12 och kartval

- Nya expeditiongenereringar visar vid varje kartförbindelse de registrerbara
  handlingarna som finns vid dess ändpunkter och vilka faktiska villkor de
  ändrar. Scenerna kan fortfarande spelas i den ordning gruppens vägval motiverar.
- Expedition 11:s kompilator och sparade berättelser är oförändrade. Nya
  expedition 12-äventyr återanvänder dess faktiska spelregler med ett separat
  kontrakt för kartlänkar och deras kontroller.
- Tre nya regressioner täcker alla fyra syften och tre planlösningar,
  registrerade världsföljder, kartvy och omgenerering. Full svit: 251/251.
