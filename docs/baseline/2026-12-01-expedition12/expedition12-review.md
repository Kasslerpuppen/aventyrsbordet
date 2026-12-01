# Berättelsegranskning · expedition 12

## Täckning

Sex verkliga genereringar granskades över de fyra syftena och tre planlösningarna,
med olika platsregler, invånare och motstånd:

- `sanity12-ember`: bära härdstenen, ring, sand, tom plats, lugnt.
- `sanity12-beacon`: tända ledljuset, nivåer, spegelregel, väktare, regn.
- `sanity12-path`: kartlägga genomfart, flyglar, uppvind, strandsatta, rivaler.
- `sanity12-echo`: lyssna och befria minnet, ring, stenklocka, motståndare, sök.
- `sanity12-nest`: kartlägga genomfart, nivåer, levande rötter, bo, lugnt.
- `sanity12-weight`: tända dimfyren, flyglar, motvikt, tom plats, regn.

Mål, fyra kärnrum och samtliga nya kantlänkar lästes. Ingen fullständig
litterär granskning av alla 99 baslinjegenereringar gjordes.

## Fynd

Inga blockerande motsägelser hittades i urvalet. De länkade handlingarna pekar
till en av förbindelsens två ändscener och visar redan befintliga villkor som
följer av att handlingen faktiskt registreras. De främsta valen behåller sina
skillnader: följa platsregeln, bryta upp anordningen med buller/skada, använda
sidovägen eller säkra en återväg. Syftena behåller sina olika målhandlingar.

En mindre UI-risk är att samma handling kan visas vid mer än en ansluten kant.
I granskade fall var det begripligt eftersom samma rum ingår i flera vägar, men
upprepningen kan bli tät. Behåll kopplingen till rätt ändscen och kontrollera
detta igen om senare versioner lägger till fler vägar. Kartan låser inte scenens
ordning och själva besöket skapar inte spelhistoria.

## Kvarstår

Källrenderingen och motorregressionen är verifierade. Ingen manuell browser-QA
har ännu gjorts för den nya rutan på publicerad Site.
