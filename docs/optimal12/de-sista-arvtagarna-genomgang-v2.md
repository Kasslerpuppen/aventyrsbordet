# De sista arvtagarna · redaktionell genomgång v2

**Kontrakt:** `DA-FK@2.0.0-v2`
**Källrevision:** synopsiset i användarens meddelande
**Cellmanifest:** 18/18 kompatibla efter gestaltning; A/B/C × `south`, `north`, `heartlands`, `elves`, `orcs`, `dwarves`.

## Källbundna paket

- **A:** invasionens framryckning säkrar land och försörjningsvägar. Mål: få folk och sändebud i säkerhet så ledaren själv väljer om anspråket åberopas.
- **B:** en härskare fördjupar invasionen för att använda anspråket som legitimation för expansion. Mål: nå rådet med bevis och folkets villkor före erövringsmandat.
- **C:** rivaliserande makter skjuter upp skyddet för att se vem som kontrollerar sändebud och bevis. Mål: ordna konkret hem utan att binda folket till ett oönskat anspråk.

Fasta fakta: tre bröder/kejsardömet, arvskriget och dagens kungariken, ett försvunnet släktled, invaderande armé, föremål/dokument som antyder härkomst, giltig arvsrätt, rådsmöte, härskarnas exploatering och folkets önskan om hem (K02–K10). Härledda orsakerna ändrar inte dessa fakta.

## Trådar och valda mekanismer

- **Dynastiskt anspråk:** rättens offentliga mandat avgör vem som får mobilisera makt och över vems land. `BF-ARV-07` använder synlig märkning och sju av tolv frivilliga brickor; `FK-HARV-07` använder offentlig rättsprövning och lokalt stöd/försörjning. Blindvärdena behövde gemensam gestaltning så att de blev lokala mandat kring samma bergsledare och inte ett nytt kontinentalt anspråk.
- **Hem och skydd:** `DA-FK-FLYKTVÄG-02` låter invasionens framryckning stänga en bro och sedan en väg bakom grupper. `DA-FK-HEM-OLIKA-01` låter brukares löften, ledarens uttryckliga samtycke, porttid och färja avgöra tillträde. Första värdet är gemensam kontext och källförankrat i K05; andra är gemensam kontext och använder K10/K12.

## Cellregister

| Orsak | Riken | Status |
|---|---|---|
| A | south, north, heartlands, elves, orcs, dwarves | 6 kompatibla efter gestaltning |
| B | south, north, heartlands, elves, orcs, dwarves | 6 kompatibla efter gestaltning |
| C | south, north, heartlands, elves, orcs, dwarves | 6 kompatibla efter gestaltning |

Regionala samval: hamnråd/hamn- och odlingsrätt; ting/gårdskrets/brukslott; stadga/furstar med grannmarkens ramar; långlivade hus/säsongsbruk; frivillig skyddsed; hallrätt som inte automatiskt omfattar ytan ovan jord. Dessa fält används i öppning, rättshus eller kvarnport; de ändrar vem som kan intyga eller upplåta skydd. Egennamn genereras ur rike och frö.

## Omval och slutscen

Produktens två axlar är separata. Fast orsak, mål, rike och frö överlever ett enda trådomval. `hemOchSkydd` ändrar skyddets signal, tillstånd, platser, kort, väntan, reserv och utfall utan att ändra `dynastisktAnsprak`. Sista skyddsscenen bär `kind: 'ending'` genom V20 och kampanjbryggan till särskilt slutscenskort.

## Redaktionell status

- A/B/C-källförankring: godkänd som tydligt redovisade härledningar.
- 18 celler och valda värden: redaktionellt sammanställda; tekniskt provade.
- Tredjevärden: finns sparade och prövade, men underkänns i räckvidd/kompatibilitet; räknas inte som godkända produktalternativ.
- Blindkrav: inget uttryckligt krav. Två produktval per tråd är blindt skrivna eller öppet märkta gemensam kontext enligt värdepoolen.

## Återbrukskalkyl · fast ordning A/B/C × south/north/heartlands/elves/orcs/dwarves

| Cell | Distinkta fältvärden i cellen | Handlingskort | Scen-ID:n |
|---|---:|---:|---|
| A-south | 80 | 9 | start, a-dynastisktansprak-0, a-dynastisktansprak-1, a-hemochskydd-0, a-hemochskydd-1 |
| A-north | 80 | 9 | start, a-dynastisktansprak-0, a-dynastisktansprak-1, a-hemochskydd-0, a-hemochskydd-1 |
| A-heartlands | 80 | 9 | start, a-dynastisktansprak-0, a-dynastisktansprak-1, a-hemochskydd-0, a-hemochskydd-1 |
| A-elves | 80 | 9 | start, a-dynastisktansprak-0, a-dynastisktansprak-1, a-hemochskydd-0, a-hemochskydd-1 |
| A-orcs | 80 | 9 | start, a-dynastisktansprak-0, a-dynastisktansprak-1, a-hemochskydd-0, a-hemochskydd-1 |
| A-dwarves | 80 | 9 | start, a-dynastisktansprak-0, a-dynastisktansprak-1, a-hemochskydd-0, a-hemochskydd-1 |
| B-south | 80 | 9 | start, b-dynastisktansprak-0, b-dynastisktansprak-1, b-hemochskydd-0, b-hemochskydd-1 |
| B-north | 80 | 9 | start, b-dynastisktansprak-0, b-dynastisktansprak-1, b-hemochskydd-0, b-hemochskydd-1 |
| B-heartlands | 80 | 9 | start, b-dynastisktansprak-0, b-dynastisktansprak-1, b-hemochskydd-0, b-hemochskydd-1 |
| B-elves | 80 | 9 | start, b-dynastisktansprak-0, b-dynastisktansprak-1, b-hemochskydd-0, b-hemochskydd-1 |
| B-orcs | 80 | 9 | start, b-dynastisktansprak-0, b-dynastisktansprak-1, b-hemochskydd-0, b-hemochskydd-1 |
| B-dwarves | 80 | 9 | start, b-dynastisktansprak-0, b-dynastisktansprak-1, b-hemochskydd-0, b-hemochskydd-1 |
| C-south | 80 | 9 | start, c-dynastisktansprak-0, c-dynastisktansprak-1, c-hemochskydd-0, c-hemochskydd-1 |
| C-north | 80 | 9 | start, c-dynastisktansprak-0, c-dynastisktansprak-1, c-hemochskydd-0, c-hemochskydd-1 |
| C-heartlands | 80 | 9 | start, c-dynastisktansprak-0, c-dynastisktansprak-1, c-hemochskydd-0, c-hemochskydd-1 |
| C-elves | 80 | 9 | start, c-dynastisktansprak-0, c-dynastisktansprak-1, c-hemochskydd-0, c-hemochskydd-1 |
| C-orcs | 80 | 9 | start, c-dynastisktansprak-0, c-dynastisktansprak-1, c-hemochskydd-0, c-hemochskydd-1 |
| C-dwarves | 80 | 9 | start, c-dynastisktansprak-0, c-dynastisktansprak-1, c-hemochskydd-0, c-hemochskydd-1 |

Sammanlagt: 1440 fältvärdesförekomster (338 förstaskrivna, 1102 återbruk; 338 distinkta ID/värde-par). 162 handlingskortförekomster (25 förstaskrivna, 137 återbruk; 25 distinkta kort). Fulla ID/värde-listor, första cell och användningsceller finns i docs/optimal12/de-sista-arvtagarna-aterbruk-v2.json.
