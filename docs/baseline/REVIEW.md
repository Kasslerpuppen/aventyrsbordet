# Berättelsegranskning · baslinje

Urval: nio verkliga fall, ett per aktuellt familjeval plus äldre spridning.
Frön, val och text finns i `2026-12-01/review-sample.json`. Start, mål och
bakomliggande fakta lästes för alla nio; roller, handlingar och scener granskades
fokuserat. Inte en fullständig litterär genomgång av samtliga 99 körningar.
Inga ändringar av motorn gjordes.

## Viktigaste kluster

| Prioritet/allvar | Observation och källa | Möjlig grundorsak och acceptanskriterium |
| --- | --- | --- |
| 1 · medel | `web-baseline-defense-1`: samma långa följd av förberedelser återkommer i flera rum. `spread-legacy-1` upprepar också samma handlingsblock. | Gemensamma lösningsblock läggs på flera scener. Hypotes: scenkompileringen fördelar inte observation/handling efter plats. Kriterium: varje rum tillför en konkret ny observation, handling eller följd; upprepningar ska ha en uttalad funktion. |
| 2 · medel | `web-baseline-spread-legacy-1`: ”En magisk påverkan finns …” samt ett obligatoriskt andra leveransmål. | Bekräftat äldre format, uttryckligen kvar för kompatibilitet. Kriterium: skilj äldre modell från aktuell i uppföljning; reparera inte sparade äventyr. Aktuell spridning i `spread-1` har faktisk förbannelse, vattenöverföring och bot. |
| 3 · medel, risk | `web-baseline-expedition-1`: en ny sandregel finns, men uppgiften är ännu ljusverk + tillträde + återväg. | Fortfarande samma återkommande rum och åtgärdsordning; även tidigare läsprov beskriver begränsningen. Kriterium: kommande modul ger en annan användbar upptäckt eller ändrar beslut mellan rum, inte bara nytt hinder eller namn. |
| 4 · låg | `web-baseline-rescue-1`: ”håller fången i Borgspillran” ger en otymplig syftning. | Återkommande startmall i räddning. Kriterium: uttryck klart vem som hålls fången och var, med naturlig svensk ordföljd. Kräver separat versionshanterad språkändring. |
| 5 · medel, hypotes | `web-baseline-recovery-1`: ”ordna en annan välsignad eld” är en väg vidare men säger lite om var den finns. | Alternativet anger egenskap snarare än en egen spelbar anskaffning. Kriterium: spelledaren får konkret plats, åtkomst eller metod, utan att en specialhistoria skrivs för just gravlyktan. |

Försvarsprovet handlar faktiskt om att skydda skyddssökande, inte enbart ett
avtal. Räddningsprovet skiljer iakttagelser från fångens nuvarande hälsa.
Resurskonflikten anger mängder och en reserv; beroendet anger två arbeten och
bundna resurser. Dessa är positiva observationer i urvalet, inte generella
kvalitetsgarantier. Inga blockerande motsägelser bekräftades i den fokuserade
genomgången. Automatisk nollfelsrapport säger inte att sådana saknas överallt.

Rekommenderad ordning: undersök scenblockens upprepning och alternativa
handlingsvägars konkretion först. Kontrollera om samma fel kommer från en
återanvänd mekanism eller parallella kompilatorer. Behåll språkfynd som egna
små regressioner. Gör inga breda motorändringar utifrån endast detta urval.
