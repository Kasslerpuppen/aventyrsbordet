# Genomgång av grundhistorierna

Utgåva 9 gäller nya återföranden, försvar, resurskonflikter, hot,
expeditioner och ömsesidiga beroenden. Räddningar behåller 7 och
spridning behåller 8. Tidigare sparade kataloger och kompilatorer används
fortfarande för tidigare äventyr. Inga spelade händelser migreras.

## Vad genomläsningen fann

Tre frön per familj lästes före och efter ändringarna:
`Sanity-<familj>-0`, `Sanity-<familj>-1`, `Sanity-<familj>-2`.
Räddning och spridning ingick också som jämförelse. Både start, mål,
bakomliggande fakta, personer, platser, handlingar och hot granskades.
Gröna tester används för samband och sparande, inte som betyg på prosan.

| Familj | Iakttagelse och ändring |
| --- | --- |
| Återställ det som saknas | Återkommande mandat och tidtabeller tog för stor plats. Fysiska och övernaturliga behov har tillkommit som oberoende mål. En stationär anhörigvårdare kan inte samtidigt vara kontakten som reser iväg. Ett föremåls egenskaper styr transporten, inte ordet ”oxe”. |
| Försvara det som behövs | Den obligatoriska gryningen har ersatts av verkligt skydd, en genomförd evakuering eller en avslutad rit. Att bryta angreppet och att hjälpa de skyddade är olika resultat. Ett verkligt försvar kan lyckas även om angriparen finns kvar. |
| Samma tillgång behövs på två håll | Denna gren får fortsätta handla om knappa resurser och förhandling. Grupperna beskrivs efter sina behov. Att frigöra en reserv kräver arbete som passar själva resursen. Mängder, återanvändning och fler behövande räknas fortfarande. |
| Hejda ett växande hot | En ensam best kan inte ha mänskliga vaktposter, ta ut tribut eller utföra ritualer utan sådana deklarerade förmågor. Försvinnanden ur låsta hus har en faktisk mekanism. En hejdad fiende frigör inte automatiskt fångarna. Att stänga en fiende inne är ett annat alternativ än att förgöra den. |
| Utforska en farlig plats | Den odöda väktarens själ är skild från vägen till fyndet. Det går att smyga förbi och hämta fyndet utan att förstöra själsankaret. Ett verkligt ras kan begrava föremålet; det förlorar inte sin identitet och kan grävas fram. Platsens valda geometri avgör hur rep, gångar och redskap används. |
| Ingen kan börja | Grundidén är fortfarande två bundna hjälpresurser. Ett skiftbyte är inte längre ett universellt hot. Väder är ett eget val. Nya vård- och klockuppgifter använder samma förmåge- och mängdregler som de tidigare verksamheterna. |
| Befria någon ur fångenskap | Läsproven håller ihop med det tidigare sambandet mellan fångens betydelse och fångvaktarens lösenkrav. Utgåva 7 lämnas kvar. |
| Bryt en spridning | De konkreta förbannelserna, smittvägarna och botmetoderna från 8 lämnas kvar. |

## Läsprov ur verkliga resultat

Med `family: recovery`, frö `Sanity-recovery-2`:

> Vårstenen har försvunnit från Våraltaret. Frost växer över åkrarna mitt i sommaren. Det som ännu gror dör under nätterna. Värdshusvärden Ekis Nåd ber gruppen hitta vårstenen.

Målet är att sätta stenen i altaret och leda värmen genom de gamla
stenrännorna. Den valda komplikationen är ett skadat altare. Platsen måste
därför ha ett våraltare; en godtycklig byggnad med ett nytt namn räcker inte.

Med `family: expedition`, frö `Sanity-expedition-1`:

> Frosten lämnar inte Stenlund, trots att det är sommar. Matförråden är snart slut. Vid Rotgården finns sommarhjärtat, som kan driva vintern tillbaka. De plundrande soldaterna förvarar fyndet bland sitt byte och släpper det inte frivilligt.

Denna dragning saknar bestämd tidsgräns. Fyndet kan hämtas via en gammal
gång. De ruttna trappfästena gör hemvägen till ett separat problem.
Det första platskortet beskriver frost under skorna och svartfrusna plantor,
inte en kopia av inledningens sammanfattning.

## Kontroller

`tests/review-edition9.test.js` granskar alla val på de fem sjudelade
katalogerna, varje beroendeverksamhet och båda dess tryckval. Hela texten
renderas och import/export prövas. Namn och yrken väljs efter handlingen.
Platserna delar region och får skilda lokala namn.

Spelprov skiljer på att besöka, förbereda och faktiskt genomföra en insats.
De omfattar en expedition utan strid mot en odöd, förstörelse av ett
själsankare, en innestängd fiende, separat räddning av fångar, fortsatt
oväder efter striden, bärgning efter ras, kedjefästets särskilda följd,
ett försvar utan dödad angripare, båda beroendeuppgifterna och resursmängder.
Omlottning behåller kompatibla identiteter och anteckningar; spelade äventyr
får en variant. Tidigare utgåvors tester körs samtidigt.

Appens verkliga händelsehanterare provas också för val, lås, omlottning,
sparande, spel, ånger och nytt spelmöte. Webbläsarprovet omfattar nya val,
renderad expedition, sparande, omladdning och spelledarläge. Tidigare
sparade äventyr från 6, 7 och 8 finns kvar.

## Avgränsning

Urvalet är fortfarande ändligt. Expeditionerna bygger fortfarande på fyra
sorters fynd och fyra sorters motståndare; nya ortnamn räknas inte som nya
handlingar. Resurskonflikt och ömsesidigt beroende är avsiktligt mer praktiska
och sociala grenar. Genomgången gör fler kombinationer begripliga och
spelbara, men är inte ett löfte om färdigredigerad prosa i varje dragning.
