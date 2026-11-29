# Äventyrsklubben — innehållsutgåva 2

29 november 2026

Konflikt, spelstruktur och fokus kombineras inom funktionella kontrakt. Fem
alternativ per axel ger 125 teoretiska kombinationer. **86 tillåts**:

| Konflikt | Öppna angreppspunkter | Kapplöpning | Undersökning | Försvar | Delade insatser | Fokus | Antal |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Spärrad tillgång | Ja | Ja | — | — | Ja | Alla fem | 15 |
| Ett mål under hot | Ja | Ja | — | Ja | Ja | Alla fem | 20 |
| Ett försvunnet mål | Ja | Ja | Ja | — | Ja | Fyra rörliga fokus | 16 |
| En falsk anklagelse | Ja | Ja | Ja | Ja | Ja | Alla fem | 25 |
| Ömsesidigt beroende | Ja | — | — | — | Ja | Alla fem | 10 |

Detta är antal kompatibla byggdelskombinationer, inte ett mått på oberoende
äventyrshistorier. Den upplevda skillnaden behöver bedömas vid spelbordet.

## Vad som ger olika spelproblem

- Försvinnandet skiljer sista kända plats från verklig vistelseort. Flera spår
  kan nå samma slutsats. Att återfinna är en annan insats än att genomföra hjälp.
- Anklagelsen har en falsk huvuduppgift, en konkret alternativ orsak och flera
  källor som kan jämföras. En uppskjuten sanktion tillgodoser inte hjälpbehovet.
- Ömsesidiga beroenden anger två parters resurser och vad de väntar på. En reserv,
  ett första kontrollerat steg eller samtidiga insatser kan bryta väntan.
- Undersökningen tillför en konkret kontrollplats, en hypotes och en prövning som
  kan användas direkt i ett beslut. Den kräver ingen föreskriven scenföljd.
- Försvaret har ett aktivt ingrepp, två skyddspunkter, en påverkbar förutsättning
  och en uttrycklig hållpunkt.
- Delade insatser har två fysiska arbetsplatser och skilda resursbehov. Ett
  arbetslag kan inte räknas som bemanning på båda platserna.
- Kurirlaget har frivilliga deltagare, skilda bud och mottagarbekräftelser. En
  talespersons löfte räknas inte automatiskt som allas medverkan.
- Kartan är kopierbar och verifierbar. Ett original kan gå förlorat medan
  kontrollerade kopior fortsätter fylla funktionen.

Fokusens medverkan och begränsningar följer med mellan konflikter. En försvunnen
slussmästare återvänder till den riktiga slussen för att arbeta; båthuset får
inte oavsiktligt slussmaskineri genom ett ordbyte. Samarbetsfall får inte
behålla följdtexter om ett militärt ingripande från de tidigare exemplen.

## Världsläge

| Villkor | Sant betyder |
| --- | --- |
| `controlHeld` | Konfliktens ursprungliga förutsättning kvarstår; exakt betydelse visas för aktuell konflikt. |
| `pressureActive` | Den aktuella planen, resursgränsen eller låsningen driver fortfarande utvecklingen. |
| `peopleExposed` | Den hjälp eller passage som situationen gäller är ännu inte genomförd. |
| `needSecured` | En kontrollerad oberoende ersättning kan fortsätta fylla funktionen. |

En genomförd hjälp räknas som säkrad när den aktuella utvecklingen inte längre
kan hindra den eller en oberoende ersättning finns. Annars är det en genomförd
begränsad hjälp med kvarvarande konflikt. En registrerad sista följd kan inträffa
medan tidigare hjälp och kopior finns kvar. Inget av dessa lägen avslutar
spelhistoriken automatiskt.

## Versionsbevarande och isolering

Innehållsutgåva 1 har frysts i separata moduler. Validering och omslagning av
äldre material använder dess egna kontrakt. Utgåva 2 utökar världsläget med ett
fjärde villkor; importer granskas mot rätt äventyrs utgåva och dess egna
villkorsnycklar.

Äventyrsklubben har en egen Site-identitet, adress och lokal datanyckel.
Äventyrsbordets kod och data ska inte ändras av fortsatt arbete här.
