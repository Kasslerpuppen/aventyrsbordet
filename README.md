# Äventyrsklubben

En separat äventyrsgenerator inom arbetet med Äventyrsbordet. Grundhistorien
håller ihop **startläge och mål**. Gestaltningen ger den spelbara platser,
människor, resurser och hinder. Spelarna väljer vägen genom situationen.

## Den nya modellen

Appens nya genereringar använder motor 3, innehållsutgåva 3.

| Del | Ansvar |
| --- | --- |
| Grundhistoria | Varför problemet finns, vad som behöver uppnås och vilka tillstånd som räknas som uppfyllda mål. |
| Gestaltning | Konkreta behov, personer med egna mål, tillgångars egenskaper, spelbara platser och möjliga insatser. |
| Bindning | Den konkreta orsaken, motpartens skäl, tidsgränsen och eventuella spår eller påståenden för just den kombinationen. |
| Spelat läge | Faktiskt genomförd hjälp, kvarvarande behov och registrerade följder. Förberedelser ändrar inte spelhistoriken. |

Fem första grundhistorier finns: ingen kan börja, någon håller på det som
behövs, en tillgång är hotad, en tillgång är borta och ett felaktigt påstående
får följder. De kan gestaltas som ett sjukläger, en gethjord och en bysmedja.
Den fasta smedjan kan inte få bindningen där tillgången har försvunnit.

Det ger fem grundhistorier, tre gestaltningar och fjorton stödda bindningar.
Siffrorna räknar olika saker. Bindningarna är varken fjorton skilda skelett
eller ett löfte om fjorton speltestade berättelser. Namn och miljö är ytterligare
variation, medan nya konkreta handlingar och följder kan ge olika äventyr på
samma skelett.

Byt gestaltning under **Äventyrets delar** och lås grundhistorien för att
jämföra. Personernas identiteter och ortens namn behålls. Behov, resurser,
platskort, ledtrådar, insatser och följder byggs om tillsammans. Egna texter
behålls med en uppmaning att granska dem mot de nya fakta som gäller.

## Spelbarhet och följder

- Startläge och konkret mål står först. Ingen bestämd slutscen krävs.
- Platserna har saker att undersöka, använda och förändra. Nätet kan färdas åt
  båda håll och en enda mellanplats är inte obligatorisk för att nå huvudplatsen.
- Personerna har egna mål, resurser, kunskaper och begränsningar.
- Doser förbrukas, djur kan skingras och verkstaden kräver säkert arbete på plats.
- Vid ett ömsesidigt beroende följs båda parternas behov separat. En reserv
  som gör arbetet möjligt är inte automatiskt genomförd hjälp.
- Återfinnande, vederlagd anklagelse och praktisk hjälp har olika följder.
- Alternativa vägar kan uppnå målet även om den ursprungliga planen kvarstår.
- Viktiga uppgifter har flera källor. Ett enda misslyckat slag stänger inte
  undersökningen.
- Längre förberedelser tillför en valfri plats med egna resurser och motkrav.
- Händelser kräver en faktisk utlösare och kvarvarande förutsättningar.
  Redan registrerade följdtexter skrivs inte om av senare ändringar.

## Köra och verifiera

Appen är statisk och serveras från `dist/`. Inga beroenden behöver installeras.
Kör `npm test` med Node 24+. I den hanterade miljön används
`sites-preview start <absolut-sökväg>` för granskning i webbläsare.

Tester täcker alla stödda bindningar i båda omfattningarna, faktisk spelad hjälp
i olika ordning, alternativa vägar, låst grundhistoria vid byte av gestaltning,
frön, import/export, otillåtna byten och bevarade tidigare utgåvor. De tidigare
motorernas tester ligger kvar. Redigering och byte av gestaltning har även
prövats genom det verkliga gränssnittet.

## Kod och bevarade utgåvor

| Fil | Ansvar |
| --- | --- |
| `dist/story-content.js` | Grundhistorier, gestaltningar och deras bindningar. |
| `dist/story-engine.js` | Val, sammansättning, start/mål, öppet platsnät, insatser och kontroll för utgåva 3. |
| `dist/modular-engine.js` | Väljer rätt kompilator per utgåva; bevarar utgåva 2 och gemensam hantering av slut och följder. |
| `dist/modular-content.js`, `dist/modular-patterns.js` | Bevarat innehåll för utgåva 2. |
| `dist/modular-content-v1.js`, `dist/modular-engine-v1.js` | Bevarad första innehållsutgåva. |
| `dist/causal-view.js`, `dist/modular-view.js` | Startläge, mål, kartor, platser och lokalt spelstöd. |
| `dist/model.js` | Delade identiteter, faktiska spelmöten, utfall, byte av delar och validerad import. |

Sparade äventyr behåller sin utgåva, även när delar byts. Ett spelat original
skyddas genom en separat variant. Tidigare utgåva 2 räknade 86 kompatibla
kombinationer av konflikt, upplägg och fokus; dessa är inte 86 redan renodlade
grundhistorier. Se `docs/README_EDITION_2.md` för den utgåvans dokumentation.

Äventyrsklubben har eget Site-projekt, egen Git-källa och lagringsnyckeln
`aventyrsklubben-v1`. Äventyrsbordets publicering och lagring ändras inte.
Kampanjer, delade NPC- och platskort, spelledarläge och övriga verktyg finns kvar.
Export/import kan användas för att uttryckligen kopiera eget material.

This work includes material from the System Reference Document 5.2.1
(“SRD 5.2.1”) by Wizards of the Coast LLC, available at
https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative
Commons Attribution 4.0 International License, available at
https://creativecommons.org/licenses/by/4.0/legalcode.
