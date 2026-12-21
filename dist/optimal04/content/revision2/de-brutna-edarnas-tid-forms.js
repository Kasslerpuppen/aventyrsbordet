// Extracted from the approved DEL 2–5 manuscript; content stays in the ordinary family catalog.
export const manuscriptForms=[
  {
    "code": "A1",
    "stage": "opening",
    "title": "Säden på kajen",
    "place": "Kaj med lastade pråmar, landgång, lastrep och väntande stadsbor; se DEL 1.4, Kajerna och magasinen.",
    "short": "Pråmarna ligger lastade från för till akter. Ingen av dem har lämnat kajen. En grupp arbetare står med lastrepen i händerna.\n\n»Lönen först«, säger en kvinna.\n\nFogdens folk har ställt sig framför landgången. De släpper varken ombord arbetarna eller låter någon föra bort lasten. Intill en säck som kommit i kläm mellan två plankor ber stadsbor om en skopa spannmål. En man visar upp sin tomma påse för en av vakterna, som undviker att möta hans blick.\n\nArbetarna är beredda att tala om lastningen. Vid landgången kan ni söka den som har befallt vakterna att hålla kvar pråmarna.",
    "long": "Vattnet kluckar mot pråmarnas skrovsidor. De ligger djupt, och männen och kvinnorna som skulle ha fört dem nedför floden har börjat lägga torra plankor under sina fötter där kajens bräder blivit hala.\n\nNågra säckar är särskilt märkta. En bonde håller handen om en sådan säcks knut medan en arbetare förklarar för de väntande stadsborna att utsädet inte är deras bröd. Den andra säden ligger färdig att föra till kvarnarna.\n\n»Vi kan lasta det sista innan mörkret«, säger en kvinna till fogdens vakt. »Men tala först om vad vi får betalt.«\n\n»Ni brukade lasta utan det talet.«\n\nKvinnan lägger ifrån sig repet. Ingen av hennes arbetskamrater tar upp det.\n\nVid en påle väntar en far med sin dotter. Han har tagit med en mjölpåse hemifrån. Flickan försöker hålla den öppen åt honom, fast han ännu inte har någonting att lägga i den. När han ber fogdens folk om en skopa säd får han inte svar.\n\nVakterna står tvärs över landgången. Bakom dem ligger den färdiga lasten. Arbetarna samlas kring kvinnan när hon än en gång ber om ett besked om lönen. Det går att tala med dem här på kajen; det går också att söka den som har givit order om spärren.",
    "situation": "Arbetarna vill ha betalt och kan förbinda sig att lasta när villkoren är godtagbara. Fogdens folk håller spärren med {{authority}}s befogenhet. Arbetarna kan visa vilka säckar som får säljas; {{expert}} kan ange vad förarna behöver i lön. {{authority}} kan frigöra en del av lasten till omedelbar försäljning för att finansiera arbetet. När betalningen är säkrad och spärren hävd kan lastningen börja.",
    "clues": "Utsädesmärkena visar att all säd inte kan behandlas som om den vore tillgänglig mat. Arbetarnas lönekrav och den fysiska spärren visar att transportstoppet har mänskliga och världsliga orsaker. Se DEL 6 för samlad kunskap och belägg.",
    "waiting": "{{authority}} beslagtar en pråm. Övriga laster, arbetarna och stadsbornas behov finns kvar.",
    "paths": [
      {
        "text": "Medla om lastningsvillkor och betalning med arbetarna och fogdens folk (DEL 5: **Ordna betald lastning**)",
        "routeTitle": "Ordna betald lastning",
        "routeGoal": "Får arbetarna att lasta säden mot betalning och får fogdens spärr hävd.",
        "check": "Enas om godtagbara lönevillkor, säkra finansieringen och få spärren borttagen.",
        "success": "När betalningen är säkrad och spärren hävd kan lastningen börja.",
        "failure": "Lasten förblir stilla tills villkoren ändras; andra laster, arbetare och stadsbornas behov finns kvar."
      },
      {
        "text": "sök upp {{authority}} vid magasinen och förhandla om spärren och finansieringen (DEL 5: **Ordna betald lastning**).",
        "routeTitle": "Ordna betald lastning",
        "routeGoal": "Får arbetarna att lasta säden mot betalning och får fogdens spärr hävd.",
        "check": "Enas om godtagbara lönevillkor, säkra finansieringen och få spärren borttagen.",
        "success": "När betalningen är säkrad och spärren hävd kan lastningen börja.",
        "failure": "Lasten förblir stilla tills villkoren ändras; andra laster, arbetare och stadsbornas behov finns kvar."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "A2",
    "stage": "opening",
    "title": "Den första vägran",
    "place": "Gård och stuga på jordägarens mark; grannstugan ligger nära nog att erbjuda tillfälligt husrum. Platsen har ingen särskild namnform eller ytterligare angiven geografi i källan.",
    "short": "Framför en låg stuga räknar en förvaltare upp veckans dagsverken. Kvinnan i dörren skakar på huvudet.\n\n»Nej. I dag arbetar vi på vår egen jord.«\n\nHennes händer vilar mot dörrposten. Ingen förbannelse kommer. Förvaltaren pekar mot vägen och säger att familjen får lämna stugan om den inte infinner sig på godset.\n\nEn granne har kommit ut med en filt över armen. »Ni får sova hos oss.«\n\nNi kan stanna mellan familjen och förvaltaren eller följa honom tillbaka till godset för att försöka nå en uppgörelse.",
    "long": "Yxan står ännu kvar i huggkubben. Under takskägget hänger skjortor på tork, och ett barn sitter på tröskeln med en träsked i handen. Förvaltaren har kommit till gården för att kalla ut familjen till godsets arbete.\n\nKvinnan i dörren hör honom räkna färdigt.\n\n»Vi har vårt eget att bärga.«\n\nFörvaltaren upprepar jordägarens krav.\n\n»Nej«, säger hon.\n\nHennes man tar ett steg framåt, men när hon sträcker ut handen håller han sig tillbaka. Så står de en stund. Barnet ser från sin mor till förvaltaren. Ingenting händer med kvinnan. Hennes hand ligger kvar på dörrposten, och när mannen tar den kan hon sluta fingrarna om hans.\n\n»Då kan ni lämna huset«, säger förvaltaren. »Det står på herrens jord.«\n\nMannen öppnar munnen och stänger den igen. Kvinnan ser in på väggbänken där familjens sängkläder ligger travade. Från nästa stuga kommer en granne med en filt över armen.\n\n»Hos oss får ni plats. Trångt blir det, men det går.«\n\nBarnet reser sig med skeden och ger den till sin far. Förvaltaren gör sig redo att gå tillbaka till godset. Ännu står familjen kvar i sin dörr. Ni kan skydda dem mot en vräkning eller följa förvaltaren och försöka förhandla om deras rätt att stanna.",
    "situation": "Den uteblivna förbannelsen är ett direkt belägg för att den magiska bindningen inte längre fungerar. Jordägaren har däremot kvar möjligheten att utöva världslig makt. Grannarnas erbjudande gör det möjligt att rädda familjen även om boendet går förlorat. Förvaltaren kan skjuta upp vräkningen om familjen får behålla bostaden mot en överenskommen del av sin egen skörd i stället för dagsverken; jordägaren måste godkänna ett varaktigt avtal.",
    "clues": "Kvinnan vägrar dagsverket utan förbannelse. Hotet om vräkning visar kvarvarande världsligt tvång; grannens erbjudande är en konkret alternativ räddningsväg. Se DEL 6 för samlad kunskap och belägg.",
    "waiting": "Vräkningen verkställs. Familjen och vittnena kan fortfarande sökas upp.",
    "paths": [
      {
        "text": "Skydda familjen och ordna tillfälligt husrum (DEL 5: **Skydda vägrande familj**)",
        "routeTitle": "Skydda vägrande familj",
        "routeGoal": "Hindrar att den familj som vägrar dagsverken omedelbart förlorar sitt hem och ordnar ett skyddat boende.",
        "check": "Antingen hålls familjen säker från vräkning eller får den till grannens erbjudna husrum; en mer varaktig lösning kräver en uppgörelse om bostaden.",
        "success": "Familjen skyddas från omedelbar vräkning och antingen får tillfälligt husrum hos grannen eller behåller stugan enligt ett godkänt avtal.",
        "failure": "Om vräkningen verkställs förlorar familjen sitt boende; den kan fortfarande sökas upp och grannens erbjudande gör det möjligt att hjälpa även efteråt."
      },
      {
        "text": "förhandla om bostad mot en del av egen skörd (DEL 5: **Skydda vägrande familj**).",
        "routeTitle": "Skydda vägrande familj",
        "routeGoal": "Hindrar att den familj som vägrar dagsverken omedelbart förlorar sitt hem och ordnar ett skyddat boende.",
        "check": "Antingen hålls familjen säker från vräkning eller får den till grannens erbjudna husrum; en mer varaktig lösning kräver en uppgörelse om bostaden.",
        "success": "Familjen skyddas från omedelbar vräkning och antingen får tillfälligt husrum hos grannen eller behåller stugan enligt ett godkänt avtal.",
        "failure": "Om vräkningen verkställs förlorar familjen sitt boende; den kan fortfarande sökas upp och grannens erbjudande gör det möjligt att hjälpa även efteråt."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "A3",
    "stage": "opening",
    "title": "Budet från edshuset",
    "place": "Vägkant nära floden; vattenvägen till edshuset är ännu öppen. Soldater närmar sig huset och deras befäl kan sökas upp. Se DEL 1.4, Edshuset och Floden och gränssträckorna.",
    "short": "En budbärare med blod på ärmen hjälper en skadad arbetskamrat över vägkanten. När de får syn på er ropar budbäraren:\n\n»Vi måste till edshuset. Soldater är på väg dit. Kan ni följa oss?«\n\nArbetskamraten sitter mödosamt ned. Budbäraren pekar mot floden.\n\n»Vattenvägen är ännu öppen. Annars måste någon tala med deras befäl innan de når huset.«",
    "long": "En man kommer upp på vägen med den ena armen kring midjan på en annan. Den andre haltar svårt. De stannar när de får syn på er, och mannen som bär mest av tyngden stryker bort blod från sin egen underarm med skjortfållen.\n\n»Är ni på väg till edshuset?«\n\nHan väntar inte på hela svaret innan han hjälper sin kamrat ned på en sten. Kamraten försöker resa sig igen.\n\n»Soldaterna är på väg dit«, säger budbäraren. »Vi måste före dem.«\n\nHan tittar ned på sin ärm.\n\n»Om de frågar vem jag är, säg att jag arbetat i huset. Säg inte att jag tjänar främmande herrar. De kallar oss förrädare nu, folk som känner min far.«\n\nArbetskamraten lägger en hand på hans knä. »Vi har inte förrått honom.«\n\nNere vid floden rör sig vattnet fritt längs stranden. Budbäraren säger att vägen där ännu är öppen; han ber er följa dem så att de kan komma fram. Om soldaternas framryckning ska hejdas genom förhandling behöver någon i stället söka deras befälhavare.",
    "situation": "Budbäraren vill få eskort, inte värva rollpersonerna till ett förutbestämt politiskt ställningstagande. De kan hjälpa de skadade att nå huset via floden eller ta upp saken med befälhavaren.",
    "clues": "Budbäraren och den skadade arbetade i edshuset; berättelsen om att de kallas förrädare visar att misstanken påverkar deras säkerhet. Den öppna vattenvägen och annalkande soldater ger två tydliga sätt att ingripa. Se DEL 6 för samlad kunskap och belägg.",
    "waiting": "Soldaterna hinner fram före budbäraren. Situationen vid huset blir svårare, men det går fortfarande att ingripa.",
    "paths": [
      {
        "text": "Eskortera de skadade till edshuset via floden (DEL 5: **Få arbetarna till edshuset före soldaterna**)",
        "routeTitle": "Få arbetarna till edshuset före soldaterna",
        "routeGoal": "Hjälper budbäraren och den skadade arbetskamraten att nå edshuset innan soldaterna.",
        "check": "Antingen för de skadade fram längs den öppna vattenvägen eller hejdas soldaternas framryckning genom förhandling med befälhavaren.",
        "success": "Arbetarna når huset före soldaterna.",
        "failure": "Soldaterna hinner fram först; situationen vid huset blir svårare men fortsatt ingripande är möjligt."
      },
      {
        "text": "sök soldaternas befälhavare och förhandla (DEL 5: **Få arbetarna till edshuset före soldaterna**).",
        "routeTitle": "Få arbetarna till edshuset före soldaterna",
        "routeGoal": "Hjälper budbäraren och den skadade arbetskamraten att nå edshuset innan soldaterna.",
        "check": "Antingen för de skadade fram längs den öppna vattenvägen eller hejdas soldaternas framryckning genom förhandling med befälhavaren.",
        "success": "Arbetarna når huset före soldaterna.",
        "failure": "Soldaterna hinner fram först; situationen vid huset blir svårare men fortsatt ingripande är möjligt."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "A4",
    "stage": "middle",
    "title": "Den lossade förbindelsen",
    "place": "Edshusets sal och lösgjorda förbindelse; människor som vill bli hörda väntar utanför. Se DEL 1.4, Edshuset.",
    "short": "{{contact}} står där edshusets förbindelse har lösgjorts. Hon visar den öppna fogen.\n\n»Det var vi som gjorde det. Jag kan sätta den på plats igen. Men då gäller allt det gamla, också dagsverkena.«\n\nUtanför hörs arbetare ropa att de inte går tillbaka.\n\n{{contact}} låter er komma närmare. Hon kan visa ingreppet och förklara hur det går att återföra förbindelsen eller använda den för en ny ed som bara binder dem som själva ansluter sig. Om andra villkor ska gälla måste de människor som ska bära dem få säga sitt.",
    "long": "I salen där härskarnas löften brukade höras finns blanka partier längs bänkarna, där generationer av åhörare har dragit händerna över träet. Golvet mellan bänkarna är nött efter dem som stått för att höra eden uttalas. Här brukade det också finnas plats för människor utan egen rätt att tala.\n\n{{contact}} leder er till den lösgjorda förbindelsen. Hon visar var fogen öppnades och låter sin hand följa den.\n\n»Det fanns inget grannrike här den morgonen«, säger hon. »Det var våra händer som gjorde det.«\n\nSedan visar hon med båda händerna hur förbindelsen kan föras tillbaka.\n\n»Så. Den skulle bära eden igen. Också den som vi ville bli av med.«\n\nFrån dörren hörs en arbetare svara att hans barn aldrig ska behöva gå i dagsverke. Någon annan ber honom sänka rösten. {{contact}} blir stående utan att röra förbindelsen.\n\n»Eller också ber vi dem komma hit som faktiskt ska hålla villkoren. Och dem som har rätt att lova något för kronorna. Men vi får fråga dem. Ingen ed om deras arbete bakom deras rygg.«\n\nHon visar er var ni kan stå för att se ingreppet ordentligt. Utanför väntar människor som vill bli hörda. Ni kan undersöka förbindelsen tillsammans med henne eller börja samla företrädare för andra villkor.",
    "situation": "{{contact}} utförde ett avsiktligt ingrepp tillsammans med arbetskamrater. Förbindelsen är materiellt lossad och kan återföras. En oförändrad återställning återinför samtliga gamla plikter. En ny begränsad ed kräver uttryckligt samtycke, rätt mandat och nya villkor; inte ens {{contact}} kan tillhandahålla detta ensam. De som vill samla företrädare kan söka {{expert}} vid kajen, bönderna vid magasinen och kronornas ombud genom {{authority}}.",
    "clues": "Den öppna fogen visar det fysiska ingreppet. {{contact}} och hennes arbetskamrater kan vittna om att det utfördes avsiktligt. Se DEL 6 för samlad kunskap och belägg.",
    "waiting": "Källan anger ingen särskild tidsutlöst följd i denna scen. Om {{contact}} grips kan arbetskamraterna vittna och förklara förfarandet, men tillträde, samordning och en säker återställning blir svårare.",
    "paths": [
      {
        "text": "Undersök ingreppet tillsammans med {{contact}} (DEL 6: **Avsiktligt ingrepp**)",
        "routeTitle": null,
        "routeGoal": "",
        "check": "",
        "success": "",
        "failure": ""
      },
      {
        "text": "samla företrädare och förhandla om en begränsad ed (DEL 5: **Förhandla fram en begränsad ed**).",
        "routeTitle": "Förhandla fram en begränsad ed",
        "routeGoal": "Samlar företrädare kring avgränsade åtaganden om utsädesskydd, betalning för arbete och fri passage, och låter endast de frivilliga parterna ansluta sig.",
        "check": "Fastställ faktiska mandat, preciserade ömsesidiga villkor, uttryckligt frivilligt samtycke och en tidsgräns. En verklig matleverans kan visa att överenskommelsen går att hålla; källan gör den inte till ett villkor för att eden ska kunna knytas.",
        "success": "Den begränsade eden kan knyta endast uttryckligen och frivilligt anslutna deltagare till de villkor och den tidsgräns de godkänt. Barn och andra utomstående är inte bundna.",
        "failure": "Om mandat saknas, villkoren inte är preciserade eller samtycket framtvingas är eden ogiltig. En praktisk uppgörelse utan magi är fortfarande möjlig."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "A5",
    "stage": "middle",
    "title": "Utsädet",
    "place": "Magasin med årets skörd, utsädesmärkta säckar och en trängd dörröppning; {{expert}}s förare kan ta emot den säd som är avsedd som föda. Se DEL 1.4, Kajerna och magasinen.",
    "short": "Magasinets dörr står under trycket från människor som ber att få komma in. Där inne finns rader av säckar. Några bär böndernas märken för utsäde.\n\n»Vi har kommit med såningssäckarna tomma«, säger en bonde och håller upp sin säck. »Tar ni detta finns inget att lägga i jorden.«\n\n»Och vad skall vi leva av nu?« svarar någon vid dörren.\n\n{{expert}} har båtar till den säd som är avsedd som föda. Ni kan försöka säkra utsädet eller ordna en utdelning där den övriga säden kommer fram till dem som behöver den.",
    "long": "Magasinet doftar av säd och gammalt trä. Under de höga luckorna står årets skörd i rader, säckar som arbetarna flyttat undan från den fuktiga stenväggen. På flera sitter jordbrukarnas välkända utsädesmärken.\n\nEn bonde vecklar ut en hopvikt såningssäck. Sömmarna är lagade på flera ställen.\n\n»Min hustru har gjort den färdig«, säger han. »Om vi får hem det här kan vi fylla den.«\n\nUtanför dörren håller en kvinna en mugg med grötens sista intorkade rester. Hon har försökt få barnen att äta långsammare, berättar hon för den som står närmast. Nu vill hon att hela magasinet öppnas.\n\nBonden håller fortfarande upp den tomma säcken. Han vänder den mot henne, som om hon skulle kunna se åkern i dess foder.\n\n»Detta är brödet vi bakar nästa år.«\n\n»Det är i dag jag behöver det.«\n\n{{expert}} ställer sig bredvid säckarna som saknar utsädesmärke. Hennes förare kan ta emot den delen, säger hon, om de får lasta utan att någon tar resten av förrådet. Vid dörren väntar stadsborna på besked, och bönderna står kvar kring det som måste sparas. Det går att ordna skydd för utsädet eller samla dem kring en begränsad utdelning och transport.",
    "situation": "Skilj den ätbara last som får avdelas till mat från den märkta del som måste sparas för sådd. Rollpersonerna kan säkra båda genom att involvera bönder, lagerhållare och {{expert}}s transportörer. Hungern påverkar människornas vilja att acceptera väntan.",
    "clues": "Utsädesmärkena och bondens såningssäck visar vad som behövs till nästa skörd. Den säd som saknar utsädesmärke kan avdelas till mat och transporteras av {{expert}}s förare.",
    "waiting": "Källan anger ingen separat tidsutlöst händelse. Hungern påverkar viljan att vänta. Om utsäde förbrukas minskar nästa skörd och senare överenskommelser måste täcka ersättning; återstående säckar och leveranser kan fortfarande räddas.",
    "paths": [
      {
        "text": "Skydda den märkta delen för sådd (DEL 5: **Säkra utsädet**)",
        "routeTitle": "Säkra utsädet",
        "routeGoal": "Skyddar säckarna med utsädesmärke från att förbrukas som mat, så att det finns säd att lägga i jorden nästa år.",
        "check": "Håll den märkta delen åtskild från den säd som kan avdelas till mat och få bönder, lagerhållare och andra berörda att respektera gränsen.",
        "success": "Utsädet sparas, samtidigt som matsäd kan hanteras separat.",
        "failure": "Om utsäde förbrukas minskar nästa skörd och senare överenskommelser måste täcka ersättning. Återstående säckar och leveranser kan fortfarande räddas."
      },
      {
        "text": "ordna en begränsad utdelning och transport av matsäd (DEL 5: **Ordna matleverans**).",
        "routeTitle": "Ordna matleverans",
        "routeGoal": "Samlar bönder, lagerhållare och {{expert}}s transportörer kring en begränsad utdelning och transport av den säd som kan ätas.",
        "check": "Avdela matsäd utan att tömma den märkta utsädesdelen, och få arbetare och förare att lasta och föra fram maten.",
        "success": "Den avdelade matsäden kan delas ut och transporteras till dem som behöver den.",
        "failure": "Hungern fortsätter påverka människornas vilja att vänta; om utsäde förbrukas minskar nästa skörd. Källan anger att återstående säckar och leveranser fortfarande kan räddas."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "A6",
    "stage": "middle",
    "title": "En väg utan herrar",
    "place": "Flodkonvoj vid stängd gränsbom; stranden ger utrymme för omlastning om arbetskraft och andra farkoster kan ordnas. Se DEL 1.4, Floden och gränssträckorna.",
    "short": "Båtförarna talar stolt om en mindre last som de själva fört fram mot avtalad lön. Nu ligger nästa konvoj vid en stängd gränsbom.\n\n»Vi håller gränsen«, säger en vakt. »Ingen har sänt oss mat.«\n\nFörarna vill inte lämna ifrån sig båtarna. På land går det att söka en plats där lasten kan föras över till andra farkoster. Ni kan förhandla fram passage med vakterna eller ordna en omlastning förbi spärren.",
    "long": "Den sista föraren har knutit förtöjningen själv. Han trär repet genom öglan en extra gång innan han kommer upp på stranden.\n\n»Den förra lasten kom hela vägen fram«, säger han. »Varenda en av oss fick vad vi blivit lovade.«\n\nEn äldre förare står bredvid och ler. »Först på egen hand och så lyckades vi ändå.«\n\nDeras nästa konvoj har fått stanna vid bommen mellan rikena. Gränsvakterna står på sina poster, med vapnen nära till hands. En av dem gnuggar fötterna mot varandra för att hålla värmen.\n\n»Vi har folk hemma precis som ni«, säger han. »Det blir ingen kost åt dem bara för att vi låter er segla.«\n\nBåtföraren svarar inte genast. Han ser på de lastade båtarna och ber vakten säga vad han och de andra behöver för att öppna bommen.\n\nLängs stranden finns utrymme att föra lasten i land och söka omlastning bortom spärren, om någon kan ordna tillräckligt med människor och farkoster. Förarna är beredda att tala om det också. Vakterna väntar på svar om sin försörjning innan de låter någon passera.",
    "situation": "Den redan framkomna betalda lasten är {{expert}}s och förarnas eget tidigare försök, oberoende av rollpersonernas handlingar. Om gruppen redan har ordnat en sådan leverans kan förarna i stället tala om den. Den visar att fri transport kan fungera i praktiken. Nästa konvoj har verkliga förhandlingsmöjligheter: försörjning av vakterna mot passage eller en fungerande omlastning med tillgång till arbetskraft, transporter och skydd.",
    "clues": "En tidigare avtalad och betald leverans har kommit fram. Den belägger att fri transport kan fungera i praktiken. Vakternas uttalade matbehov visar vad deras motstånd gäller.",
    "waiting": "Rivaliserande beslagtagare får tid att etablera egna spärrar. Möjligheten till mindre leveranser kvarstår.",
    "paths": [
      {
        "text": "Förhandla om vakternas försörjning mot passage (DEL 5: **Trygga konvojens passage**)",
        "routeTitle": "Trygga konvojens passage",
        "routeGoal": "Får den betalda konvojen förbi gränsspärren och fram till mottagarna.",
        "check": "Antingen avtalas vakternas försörjningsandel mot trygg passage, eller så ordnas en faktisk omlastning som för lasten förbi spärren.",
        "success": "Lasten når fram och arbetet förblir betalt. En avtalad andel får inte omvandlas till fritt beslag.",
        "failure": "Om lasten går förlorad försvagas tilliten. Återstående människor och transportmedel kan möjliggöra en ny, mindre konvoj."
      },
      {
        "text": "föra lasten i land och ordna omlastning förbi spärren (DEL 5: **Trygga konvojens passage**).",
        "routeTitle": "Trygga konvojens passage",
        "routeGoal": "Får den betalda konvojen förbi gränsspärren och fram till mottagarna.",
        "check": "Antingen avtalas vakternas försörjningsandel mot trygg passage, eller så ordnas en faktisk omlastning som för lasten förbi spärren.",
        "success": "Lasten når fram och arbetet förblir betalt. En avtalad andel får inte omvandlas till fritt beslag.",
        "failure": "Om lasten går förlorad försvagas tilliten. Återstående människor och transportmedel kan möjliggöra en ny, mindre konvoj."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "A7",
    "stage": "finale",
    "title": "Återbindningen",
    "place": "Edshusets dörrar och den lösgjorda förbindelsen; soldaterna kan hålla vägen fram öppen för {{contact}}. Arbetare samlas utanför. Se DEL 1.4, Edshuset.",
    "short": "{{contact}} väntar vid edshusets lösgjorda förbindelse.\n\n»Om ni ger mig tillträde kan jag sätta den på plats. De gamla ederna kommer tillbaka.«\n\nKungens soldater erbjuder skydd medan hon arbetar. Utanför samlas arbetare som ropar att de inte tänker låta sina barn födas till dagsverke igen.\n\nNi kan säkra återställningen eller hindra den och kräva att andra villkor läggs fram.",
    "long": "Soldaterna har ställt sig vid edshusets dörrar. Deras befäl säger att {{contact}} kan få arbeta ostört om återbindningen ska genomföras. Ingen behöver komma till skada i huset, lovar han.\n\nVid den lösgjorda förbindelsen väntar {{contact}}. Hon visar den plats där hon behöver stå för att utföra arbetet.\n\n»Freden återvänder om vi gör det«, säger hon. »Den gamla freden.«\n\nUr hopen utanför träder en man fram med sin son i handen. Han ber att få tala innan någon rör förbindelsen.\n\n»När gossen blir stor skall han stå med lien på herrens åker, om ni sätter dit det där. Jag bad om ledigt när hans mor dog. Jag fick gå hem efter arbetet. Vad skall jag säga till honom när hans tur kommer?«\n\nSoldaten vid dörren ser på pojken och sedan tillbaka mot befälet. {{contact}} håller båda händerna längs sidorna.\n\nEn kvinna i folkhopen ropar att deras familjer måste få mat. Mannen med pojken vänder sig om mot henne, men svarar inte. Ingen av dem har gått.\n\nSoldaterna kan hålla vägen fram till förbindelsen öppen för {{contact}}. Arbetarna vill att återställningen stoppas tills den gamla plikten ersatts med andra villkor. {{contact}} inväntar besked om hon får tillträde.",
    "situation": "Tillträde räcker inte: {{contact}} måste också välja att utföra arbetet. Hon kan övertygas om återställning om hungern är akut och ingen trovärdig fri försörjning står till buds. Om {{contact}} får tillträde och den gamla förbindelsen återställs börjar de gamla ederna åter verka. Avsiktliga överträdelser av de edsbundna freds- och försörjningsplikterna blir åter förenade med förbannelsen, liksom den ärftliga arbetsplikten. En lyckad återställning är därför en verklig lösning på edsbrotten och en verklig förlust av frihet.",
    "clues": "",
    "waiting": "",
    "paths": [
      {
        "text": "Ge {{contact}} tillträde och låt henne utföra återställningen (DEL 5: **Återställa de gamla ederna**)",
        "routeTitle": "Återställa de gamla ederna",
        "routeGoal": "Ger {{contact}} möjlighet att återföra den fysiska förbindelsen och återupprätta de gamla ederna.",
        "check": "Skaffa tillträde, {{contact}}s faktiska medverkan och möjlighet att utföra arbetet vid förbindelsen.",
        "success": "De gamla ederna börjar åter verka. Avsiktliga överträdelser av edsbundna freds- och försörjningsplikter blir åter förenade med förbannelsen, liksom den ärftliga arbetsplikten. Ederna kan åter säkra den gamla freden och försörjningsordningen, med förlusten av frihet som kostnad.",
        "failure": "Om tillträde eller {{contact}}s medverkan saknas blir förbindelsen inte återställd; krisen förblir öppen och annan ed eller icke-magisk samverkan återstår."
      },
      {
        "text": "hindra arbetet och lägga fram en begränsad ed eller icke-magisk samverkan (DEL 5: **Förhandla fram en begränsad ed** eller **Genomföra frivillig leverans**).",
        "routeTitle": "Förhandla fram en begränsad ed",
        "routeGoal": "Samlar företrädare kring avgränsade åtaganden om utsädesskydd, betalning för arbete och fri passage, och låter endast de frivilliga parterna ansluta sig.",
        "check": "Fastställ faktiska mandat, preciserade ömsesidiga villkor, uttryckligt frivilligt samtycke och en tidsgräns. En verklig matleverans kan visa att överenskommelsen går att hålla; källan gör den inte till ett villkor för att eden ska kunna knytas.",
        "success": "Den begränsade eden kan knyta endast uttryckligen och frivilligt anslutna deltagare till de villkor och den tidsgräns de godkänt. Barn och andra utomstående är inte bundna.",
        "failure": "Om mandat saknas, villkoren inte är preciserade eller samtycket framtvingas är eden ogiltig. En praktisk uppgörelse utan magi är fortfarande möjlig."
      }
    ],
    "afterplay": "Om den gamla förbindelsen faktiskt återställs, se DEL 9: **Gamla eder**. Om rollpersonerna hejdar arbetet lämnas krisen öppen; annan ed eller icke-magisk samverkan återstår. Arbetskamraterna kan förklara ingreppet om {{contact}} inte är tillgänglig."
  },
  {
    "code": "A8",
    "stage": "finale",
    "title": "Den första frivilliga eden",
    "place": "Edshuset, där förbindelsen är kvar men lossad; jordbrukare, {{expert}}s transportörer och utsända med mandat att förhandla för kronorna möts. En leverans står utanför redo att färdas. Se DEL 1.4, Edshuset och Kajerna och magasinen.",
    "short": "Vid edshuset väntar jordbrukare, {{expert}}s transportörer och utsända som har rätt att förhandla för kronorna. En leverans står färdig.\n\n»Betalning för arbetet«, säger {{expert}}.\n\nBöndernas företrädare kräver att utsädet lämnas i fred. Härskarnas ombud behöver få ömsesidig fri passage bekräftad.\n\nDen lossade förbindelsen finns kvar i huset. Ni kan medla om villkoren för en ny, begränsad ed eller försöka få leveransen genomförd utan magisk bindning.",
    "long": "{{expert}} väntar tills alla företrädarna har satt sig. Hon väljer en plats mitt emot de utsända som har mandat att tala för härskarna. Bönderna sätter sig längs samma bänk som båtförarna.\n\nUtanför står en leverans färdig. Den har ännu inte fått börja färden.\n\n»Hur vet jag att ni inte tar min båt vid nästa kaj?« frågar {{expert}}.\n\n»Hur vet vi att ni kommer tillbaka?« säger ett av ombuden.\n\nEn bonde som utsetts att föra de andras talan lutar sig fram. »Ingen rör vårt utsäde. Det skall stå klart innan vi lovar någonting.«\n\nOmbuden gör sina invändningar. De vill ha fri passage till sina egna riken också, försäkran om att den går åt båda hållen. {{expert}} nämner arbetslönen igen. En av de tidigare överordnade männen börjar tala om vad han brukade få befalla. Han avbryter sig själv och frågar i stället vad förarna är beredda att lova.\n\n{{contact}} visar var den nya eden kan förbindas och påminner de församlade om att den bara får omfatta dem som ansluter sig av fri vilja. Deras barn behöver inte ärva den.\n\nLeveransen kan bli det första som förs fram under en sådan överenskommelse. Ni kan hjälpa parterna att enas om betalning, utsädesskydd, passage och hur länge eden ska gälla. Om de föredrar att hålla uppgörelsen genom eget ansvar kan båtarna i stället gå utan att någon magisk förbindelse återställs.",
    "situation": "{{expert}} kan erbjuda en första konvoj mot säkrad lön, bönderna avdela matsäd mot skydd för utsädet och kronornas ombud öppna sina spärrar mot ömsesidig passage. Rollpersonerna kan ordna en provleverans eller få en annan part att bära en del av kostnaden. En ny ed kräver faktiskt mandat hos företrädarna, preciserade ömsesidiga villkor, uttrycklig frivillig anslutning och tidsgräns. Ingen får bindas genom börd eller genom någon annans löfte. När kraven är uppfyllda kan förbindelsen bära den begränsade eden. Om samtycke framtvingas eller mandat saknas är eden ogiltig. En praktiskt överenskommen leverans utan magi är fortfarande möjlig och kan ge fortsatt förhandling trovärdighet.",
    "clues": "",
    "waiting": "",
    "paths": [
      {
        "text": "Förhandla om den nya begränsade eden och verifiera mandat och samtycke (DEL 5: **Förhandla fram en begränsad ed**)",
        "routeTitle": "Förhandla fram en begränsad ed",
        "routeGoal": "Samlar företrädare kring avgränsade åtaganden om utsädesskydd, betalning för arbete och fri passage, och låter endast de frivilliga parterna ansluta sig.",
        "check": "Fastställ faktiska mandat, preciserade ömsesidiga villkor, uttryckligt frivilligt samtycke och en tidsgräns. En verklig matleverans kan visa att överenskommelsen går att hålla; källan gör den inte till ett villkor för att eden ska kunna knytas.",
        "success": "Den begränsade eden kan knyta endast uttryckligen och frivilligt anslutna deltagare till de villkor och den tidsgräns de godkänt. Barn och andra utomstående är inte bundna.",
        "failure": "Om mandat saknas, villkoren inte är preciserade eller samtycket framtvingas är eden ogiltig. En praktisk uppgörelse utan magi är fortfarande möjlig."
      },
      {
        "text": "genomför leveransen under frivillig, icke-magisk överenskommelse (DEL 5: **Genomföra frivillig leverans**).",
        "routeTitle": "Genomföra frivillig leverans",
        "routeGoal": "Ordnar att säd som kan avvaras förs till mottagarna av avlönade förare under överenskomna villkor utan magisk bindning.",
        "check": "Få fram säd som inte äventyrar nästa sådd, säkra betalning för arbete och ordna faktisk trygg passage hela vägen till mottagarna.",
        "success": "Lasten når fram, arbetet förblir betalt och passage har tryggats. Berörda kan därefter knyta en fungerande frivillig förbindelse kring fortsatt handel. En lyckad konvoj ger andra grupper skäl att ansluta sig men skapar inte automatiskt fred i hela regionen.",
        "failure": "Om lasten går förlorad försvagas tilliten. Återstående människor och transportmedel kan möjliggöra en ny, mindre konvoj; mat eller skydd som redan säkrats kan fortfarande hjälpa enskilda hushåll."
      }
    ],
    "afterplay": "Om berörda parter uttryckligen ansluter sig till en tidsbegränsad ny ed, se DEL 9: **Begränsad ed**. Om de väljer frivillig samverkan utan magisk bindning och leveransen fungerar, se DEL 9: **Frivillig fred**. Om villkoren, mandatet eller samtycket brister blir eden ogiltig; fortsättningen beror på vad leveransen och parterna faktiskt klarar."
  },
  {
    "code": "A9",
    "stage": "finale",
    "title": "Floden öppnas",
    "place": "Betald konvoj framför en beväpnad spärr mellan stränderna; mottagare väntar på andra sidan. Alternativet är omlastning bortom spärren med arbetskraft och farkoster. Se DEL 1.4, Floden och gränssträckorna.",
    "short": "Konvojen med den betalda lasten ligger framför en beväpnad spärr. Bakom vakterna har människor samlats för att vänta på mat.\n\n»En avtalad del av lasten till våra hushåll«, säger en vakt. »Då kan vi öppna.«\n\nArbetarna håller fast vid att ingen får kalla dem till dagsverke för leveransen.\n\nNi kan förhandla om vakternas andel och fri passage eller ordna en omlastning förbi spärren, så att den betalda lasten kommer fram.",
    "long": "På ena stranden står bönderna som äntligen har fått betalt för säden. Några har följt konvojen för att se den lämna deras del av floden. På den andra väntar hushållen som behöver få hem mjöl; de har kommit med kärror och tomma säckar.\n\nMellan stränderna ligger en beväpnad spärr. Konvojens förare håller båtarna på plats medan strömmen spänner förtöjningarna.\n\nEn vakt talar med dem från land. »Avtala om en andel till oss så att vi kan ge våra barn mat.«\n\nEn av arbetarna ropar tillbaka: »Och ingen säger dagen efter att vi ändå är skyldiga att bära.«\n\n{{expert}} frågar vad en trygg passage ska kosta och vilka som står för den. Hon låter vakterna svara medan hon håller sin båt nära stranden.\n\nEn kvinna som väntar på andra sidan sätter ned sin tomma korg på marken och hjälper en äldre man att hålla balansen. Lasten är betald och väntar på att komma fram. Ni kan förhandla om en försörjningsandel till vakterna i utbyte mot passage, eller organisera människor och farkoster för att föra om lasten bortom spärren. Arbetarna tänker inte återgå till tvång för att få det gjort.",
    "situation": "Använd den betalda lasten när {{expert}} och bönderna själva har ordnat den eller rollpersonerna har säkrat betalningen. Om tidigare handlingar har gjort det omöjligt, måste en mindre last först samlas och betalas. Den praktiska finalen kräver att lasten verkligen når fram, att arbetet är betalt och att passagen tryggas genom avtal eller verkligt genomförd omlastning. En avtalad andel till vakterna får inte omvandlas till fritt beslag. Lyckas gruppen kan de berörda knyta en fungerande frivillig förbindelse kring fortsatt handel. Förloras lasten försvagas tilliten, men återstående människor och transportmedel kan möjliggöra en ny, mindre konvoj.",
    "clues": "",
    "waiting": "",
    "paths": [
      {
        "text": "Förhandla om vakternas försörjningsandel mot trygg passage (DEL 5: **Trygga konvojens passage**)",
        "routeTitle": "Trygga konvojens passage",
        "routeGoal": "Får den betalda konvojen förbi gränsspärren och fram till mottagarna.",
        "check": "Antingen avtalas vakternas försörjningsandel mot trygg passage, eller så ordnas en faktisk omlastning som för lasten förbi spärren.",
        "success": "Lasten når fram och arbetet förblir betalt. En avtalad andel får inte omvandlas till fritt beslag.",
        "failure": "Om lasten går förlorad försvagas tilliten. Återstående människor och transportmedel kan möjliggöra en ny, mindre konvoj."
      },
      {
        "text": "ordna en verklig omlastning som för lasten förbi spärren (DEL 5: **Trygga konvojens passage**).",
        "routeTitle": "Trygga konvojens passage",
        "routeGoal": "Får den betalda konvojen förbi gränsspärren och fram till mottagarna.",
        "check": "Antingen avtalas vakternas försörjningsandel mot trygg passage, eller så ordnas en faktisk omlastning som för lasten förbi spärren.",
        "success": "Lasten når fram och arbetet förblir betalt. En avtalad andel får inte omvandlas till fritt beslag.",
        "failure": "Om lasten går förlorad försvagas tilliten. Återstående människor och transportmedel kan möjliggöra en ny, mindre konvoj."
      }
    ],
    "afterplay": "Om lasten faktiskt når fram och arbetet förblir betalt, se DEL 9: **Frivillig fred**. Om lasten förloras, se DEL 9: **Misslyckande**; kvarvarande människor och transportmedel kan möjliggöra en mindre konvoj."
  },
  {
    "code": "B1",
    "stage": "opening",
    "title": "På andra stranden",
    "place": "Strandväg, utrymda hus, vägskäl och färjeläge. Färjan rymmer inte alla; vägen upp till byn är ännu öppen. Se DEL 1.4, Färjeläget.",
    "short": "En kvinna kommer nedför strandvägen med en gryta i famnen. Bakom henne föser soldater människor ut ur husen. Två olika rikens märken syns på deras sköldar, men vid vägskälet vinkar de fram varandras vagnar utan att ställa en enda fråga.\n\nVid färjeläget försöker {{contact}} få de väntande att ställa ned sina bördor. Färjan rymmer inte alla.\n\n”Barnen först. Resten får vänta. Vägen upp till byn är fortfarande öppen, om någon tänker tala med befälen. Annars behöver jag hjälp här.”",
    "long": "En dörr står öppen mot floden. På tröskeln ligger en halvt flätad korg, och inne i huset hänger en skjorta på tork över en stol. Kvinnan som kommer ut bär en gryta med båda händerna. Hon stannar och ser tillbaka tills en soldat ber henne gå vidare.\n\nLängre upp på vägen leds fler familjer bort från sina gårdar. En soldat hjälper en gammal man över diket; en annan rycker undan en kärra när dess ägare försöker vända tillbaka. På sköldarna finns två rikens märken. Vid vägskälet håller den ena styrkan undan folk medan den andras vagnar passerar. Kuskarna behöver inte ens stanna.\n\nNere vid färjan är luften kall av floden. En pojke försöker få med sig en säck som är nästan lika stor som han själv. {{contact}} lyfter den ur hans händer och ställer den bland de andra bördorna på stranden.\n\n”Den får vänta. Du får följa med.”\n\nPojken håller kvar ett hörn av säcken. Bakom honom trängs människor som redan har lämnat sina hem och nu måste välja vad de också ska lämna vid vattnet.\n\n{{contact}} ser upp mot vägen. ”De släpper fram varandras folk däruppe. Vägen till byn är ännu öppen. Om ni kan få befälen att förklara sig, gör det. Men om ni stannar här behöver jag fler händer. Färjan bär inte alla på en gång.”",
    "situation": "Räddningsarbetet kräver prioriteringar mellan passagerare och bördor. Befälens samarbete är ett första belägg, inte hela förklaringen. {{contact}} kan leda gruppen vidare till strandängarna och transportörerna.",
    "clues": "Soldater från två riken släpper fram varandras vagnar och arbetar tillsammans vid vägskälet. Det motsäger inte ensamt gränsförsvar men är ett första tecken på samordning.",
    "waiting": "Soldaterna tar färjeläget; flyktingar når fortfarande ängarna till fots.",
    "paths": [
      {
        "text": "Hjälp {{contact}} prioritera och föra människor över (DEL 5: **Evakuera byborna**)",
        "routeTitle": "Evakuera byborna",
        "routeGoal": "För människor ut ur strandbyarna när fördrivning inte kan hejdas omedelbart, och hjälper dem över floden utan att tvinga dem att lämna sina bördor eller hem utan förklaring.",
        "check": "Prioritera passagerare och bördor och för människor till säkerhet innan färjeläget eller vägen stängs.",
        "success": "Människor når en säker plats; evakuering innebär inte i sig att de får återvända till jorden.",
        "failure": "Några blir kvar under hot om fördrivning eller förlorar tillgång till färjan; de kan fortfarande söka sig till ängarna till fots eller få hjälp av avhoppare."
      },
      {
        "text": "tala med befälen om ordern och samordningen (DEL 5: **Pröva soldaternas order**).",
        "routeTitle": "Pröva soldaternas order",
        "routeGoal": "Hjälper soldater, särskilt {{edrik}}, att förstå att ordern gäller fördrivning utan fientlig styrka och prövar om de själva vill vägra.",
        "check": "Lägg fram vad rollpersonerna vet och låt varje soldat själv välja. Offentligt stöd kan ge fler mod att tala; ett enskilt samtal kan låta {{edrik}} undersöka ordern utan att genast förlora befälet.",
        "success": "Fler soldater kan välja att inte delta och {{edrik}} kan undersöka befallningen. Fortsatt vägran kräver försörjning och tillräckligt många frivilliga (se **Samla soldater till vägran** och **Försörja avhoppare**).",
        "failure": "{{edrik}} eller soldaterna är ännu inte övertygade; de kan fortfarande vittna, välja sida senare eller hjälpa till med evakuering."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "B2",
    "stage": "opening",
    "title": "Ordern som inte längre binder",
    "place": "Gårdsplan med uppställda soldater; vägen till strandbyn är en del av den beordrade förflyttningen. Se DEL 1.4, Strandängarna och strandbyarna.",
    "short": "Soldaterna står uppställda på gårdsplanen när ordern läses upp: invånarna i strandbyn ska föras bort. En man i ledet lägger ned sitt spjut.\n\n”Jag gör det inte.”\n\nIngen förbannelse drabbar honom. Underofficeren höjer handen, men kapten {{edrik}} griper hans handled.\n\nDe andra soldaterna står kvar och väntar. {{edrik}} ser från mannen till er. ”Har ni något att säga om detta, så säg det. Eller följ med mig undan en stund. Jag vill veta vad den här ordern egentligen tjänar till.”",
    "long": "På gårdsplanen står soldaterna så tätt att deras våta kappor stryker mot varandra. En underofficer läser upp befallningen att föra bort strandbyns invånare. Han läser om den sista meningen, som om någon i ledet inte hade hört.\n\nEn man med lagad ärm tar ett steg fram. Han lägger sitt spjut på marken med sådan försiktighet att järnet knappt hörs mot stenarna.\n\n”Jag gör det inte. De har inte angripit oss.”\n\nMannen blir stående. Någon drar efter andan. Den förbannelse som förr hade följt på en medveten vägran uteblir. Hans händer är stadiga när han rättar till ärmen.\n\nUnderofficeren går fram och höjer handen. Kapten {{edrik}} fångar den innan slaget faller.\n\n”Inte här.”\n\n”Han vägrar en order.”\n\n”Jag hörde honom.”\n\nI ledet sänker en soldat blicken. En annan ser envist på spjutet på marken. De känner mannen; de vet att han liksom de själva har människor hemma som väntar på lönen. Det finns ingen förbannelse längre, men en förlorad lön och en natt under bevakning är fortfarande möjliga.\n\n{{edrik}} släpper underofficerens arm och vänder sig mot er. ”Vill ni tala inför manskapet får ni göra det nu. Annars kan vi gå undan. Jag skulle gärna höra vad ni vet om syftet med den här befallningen.”",
    "situation": "Offentligt stöd kan ge fler mod att tala; ett enskilt samtal kan få {{edrik}} att undersöka ordern utan att genast förlora sitt befäl. Ingen av vägarna garanterar kollektiv vägran.",
    "clues": "En soldat vägrar ordern utan förbannelse. Hans kamrater känner honom och vet att de delar behovet av lön. Den befallda fördrivningen av människor som inte angripit styrkan står i konflikt med föreställningen om gränsförsvar.",
    "waiting": "Den vägrande soldaten förs bort under bevakning. Hans kamrater kan fortfarande vittna och välja sida.",
    "paths": [
      {
        "text": "Tala inför manskapet eller i enskilt samtal med {{edrik}} för att pröva ordern och bygga förtroende (DEL 5: **Pröva soldaternas order**)",
        "routeTitle": "Pröva soldaternas order",
        "routeGoal": "Hjälper soldater, särskilt {{edrik}}, att förstå att ordern gäller fördrivning utan fientlig styrka och prövar om de själva vill vägra.",
        "check": "Lägg fram vad rollpersonerna vet och låt varje soldat själv välja. Offentligt stöd kan ge fler mod att tala; ett enskilt samtal kan låta {{edrik}} undersöka ordern utan att genast förlora befälet.",
        "success": "Fler soldater kan välja att inte delta och {{edrik}} kan undersöka befallningen. Fortsatt vägran kräver försörjning och tillräckligt många frivilliga (se **Samla soldater till vägran** och **Försörja avhoppare**).",
        "failure": "{{edrik}} eller soldaterna är ännu inte övertygade; de kan fortfarande vittna, välja sida senare eller hjälpa till med evakuering."
      },
      {
        "text": "ordna mat och trygghet åt dem som vägrar (DEL 5: **Försörja avhoppare**).",
        "routeTitle": "Försörja avhoppare",
        "routeGoal": "Gör det möjligt för soldater som avstår från fördrivningen att överleva beslutet och ordnar mat, skydd och vid behov hemtransport.",
        "check": "Säkra faktisk tillgång till mat och djur, leverantörernas ersättning och skydd mot beslag; vid fri lejd måste transportörerna kunna föra avhopparna förbi befälens bevakning.",
        "success": "Avhoppare kan få mat och skydd och, om fri lejd ordnas, lämna insatsen. Mindre leveranser kan fortfarande försörja dem efter att en del av förrådet gått förlorat.",
        "failure": "En del av lagret kan gå förlorat och avhopparna står utan den avtalade försörjningen; mindre leveranser kan ändå fortsätta."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "B3",
    "stage": "opening",
    "title": "Tre kronor, samma last",
    "place": "Förrådsgård med spannmålsvagnar, järn, hamnvirke och dragdjur; soldater försöker ta körkarlens hästar. Se DEL 1.4, Förrådsgården.",
    "short": "På förrådsgården bärs säckar med spannmål, järnstänger och hamnvirke samman till en militär transport. Lasten kommer från alla tre rikena och ska till samma bygge.\n\nEn körkarl håller sina hästar vid tyglarna. ”Jag kör inte längre.” Två soldater kräver att han lämnar ifrån sig djuren.\n\nKvartermästare {{expert}} kommer fram mellan vagnarna. ”Hjälp mig att få dem att låta hästarna vara. Eller följ med mig och se vart allt detta ska. Jag vill själv veta vad vi försörjer.”",
    "long": "Det luktar hästsvett och krossat korn på förrådsgården. Män och kvinnor med mjöldamm på kläderna bär säckar från övre rikets vagnar. Bredvid dem ligger järn från bergen, och på en tredje vagn är hamnvirket staplat med rep mellan stockarna. Allt förs samman för samma militära bygge.\n\nEn körkarl har ställt sig framför sina hästar. Han stryker den ena över mulen medan en soldat upprepar att transporten ska fortsätta.\n\n”Jag har kört färdigt”, säger körkarlen. ”Ni får finna någon annan.”\n\nSoldaten sträcker sig efter tyglarna. Körkarlen drar dem åt sig. ”Tar ni hästarna har jag ingenting att köra med när jag kommer hem.”\n\nEn kvinna med uppkavlade ärmar skyndar fram från förrådet. Det är kvartermästare {{expert}}. Hon ser först på djuren och sedan på säckarna som ännu ligger kvar på vagnen.\n\n”Om ni tar dem får jag ändå ingen körkarl till nästa last.”\n\nSoldaterna står kvar. {{expert}} vänder sig till er och sänker rösten. ”Kan ni få dem att lämna hästarna i fred? Jag har också möjlighet att följa lasten till bygget. Tre riken förser det med vad det behöver, men jag har ännu inte fått någon förklaring till vad det ska bli.”",
    "situation": "Om rollpersonerna får soldaterna att godta att lasten lossas utan att hästarna beslagtas, kan körkarlen lämna gården med sitt levebröd i behåll. {{expert}} kan stödja lösningen. Om soldaterna ändå tar djuren kan körkarlen föras i säkerhet och vittna för andra transportörer. Skydd av körkarlen kan vinna transportörernas förtroende. En undersökning tillsammans med {{expert}} leder till tullbygget.",
    "clues": "Lastens ursprung visar att alla tre rikena samarbetar, men bevisar inte ensamt delningsplanen. Den gemensamma militära destinationen och försöket att ta hästarna visar hur kronorna använder civila resurser.",
    "waiting": "Lasten avgår och kan undersökas vid bygget.",
    "paths": [
      {
        "text": "Skydda körkarlen och hans hästar eller föra honom i säkerhet (DEL 5: **Bromsa militärtransporten**)",
        "routeTitle": "Bromsa militärtransporten",
        "routeGoal": "Skyddar körkarlar, hästar och civila laster så att kronorna inte får fler transporter till företaget.",
        "check": "Få soldaterna att godta att lasten lossas utan att hästar beslagtas, eller skydda lasten och körkarlen från fortsatt användning åt kronan.",
        "success": "Körkarlen kan lämna gården med sitt levebröd i behåll, eller föras i säkerhet och vittna för andra transportörer. Skyddet kan vinna transportörernas förtroende.",
        "failure": "Soldaterna kan ta hästarna eller lasten; körkarlen kan fortfarande föras i säkerhet och vittna."
      },
      {
        "text": "följa lasten med {{expert}} och undersöka bygget (DEL 5: **Följa leveransen till tullbygget**).",
        "routeTitle": "Följa leveransen till tullbygget",
        "routeGoal": "Följer {{expert}} och leveransen för att undersöka vad det gemensamma bygget ska bli.",
        "check": "Undersök destinationen och jämför vad som faktiskt byggs med den förklaring soldaterna fått om gränsförsvar.",
        "success": "Rollpersonerna kan se tullbygget och hur den föreslagna gränsen skär genom marken och färjevägen.",
        "failure": "Om lasten eller platsen inte undersöks är delningsplanen ännu inte belagd genom denna väg; transportörer och andra vittnen kan fortfarande sökas."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "B4",
    "stage": "middle",
    "title": "Befälets vägval",
    "place": "Stängsel vid strandbyns yttersta gård; {{edrik}}s syster befinner sig på bysidan. Soldaterna står bakom honom och en officer från grannriket väntar på att överta halva området.",
    "short": "Kapten {{edrik}} står vid en strandbys yttersta gård. ”Jag har order att utrymma byn. Det finns ingen fientlig styrka här.”\n\nEn officer från grannriket väntar vid stängslet för att överta halva området när invånarna förts bort. Bakom {{edrik}} diskuterar soldaterna om de ska vägra.\n\n”De som vill stanna hos mig måste göra det av egen vilja”, säger kaptenen. ”Hjälp mig att samla dem, eller hjälp byborna ut härifrån innan ordern verkställs.”",
    "long": "{{edrik}} står vid ett stängsel som har lagats med färska vidjor. På andra sidan går en kvinna mellan huset och vedboden. Hon stannar när hon får syn på honom.\n\n”Du kunde ha kommit utan soldater”, säger hon.\n\n”Jag vet.”\n\nHans syster fortsätter att bära veden. {{edrik}} ser efter henne men går inte över stängslet.\n\n”Jag har order att utrymma byn. Det finns ingen fientlig styrka här.” Han pekar mot en officer som väntar längre bort. Grannrikets märke sitter på officerens kappa. ”Han ska överta halva området när vi är färdiga.”\n\nBakom kaptenen talar soldaterna med varandra. En säger att han tänker gå hem. En annan frågar hur han då ska försörja sina barn. Ingen av dem tycks längre vänta på att en förbannelse ska avgöra saken åt dem.\n\n{{edrik}} ropar inte till tystnad. Han låter dem tala färdigt.\n\n”Jag kan vägra”, säger han sedan. ”Men jag kan inte befalla någon att följa mig i det beslutet. Om ni kan hjälpa mig att samla dem som vill försvara byn, behöver jag er. Om det inte går måste vi få ut människorna innan ordern verkställs.”\n\nVid huset har hans syster ställt ned vedkorgen. Hon står med händerna tomma och väntar på svar.",
    "situation": "Soldaternas försörjning och skydd måste lösas. {{edrik}} kan samla frivilliga, inte föra hela styrkan med sig genom ett enda beslut. Vid misslyckad övertalning splittras manskapet; avhoppare kan fortfarande eskortera flyktingar. Evakuering räddar människor men innebär inte att marken återvinns.",
    "clues": "{{edrik}} bekräftar att det inte finns någon fientlig styrka. Grannrikets officer väntar på att överta mark när byborna fördrivits. Soldaterna tvekar av egen vilja; ingen förbannelse tvingar deras val.",
    "waiting": "Ordern kan verkställas och byborna måste lämna. Avhoppare kan ändå hjälpa med evakuering.",
    "paths": [
      {
        "text": "Samla frivilliga soldater kring vägran (DEL 5: **Samla soldater till vägran**)",
        "routeTitle": "Samla soldater till vägran",
        "routeGoal": "Samlar tillräckligt många soldater för att vägra delta så att kronornas styrkor inte kan hålla området och slutföra fördrivningen.",
        "check": "Pröva manskapets faktiska sammanhållning, tillgång till försörjning och befälens möjlighet att ersätta avhoppare. Ge varje grupp möjlighet att välja; en enda övertalning avgör inte hela hären.",
        "success": "Lojala soldater blir för få för att både bevaka byn och fortsätta fördrivningen; ockupationen blir ogenomförbar lokalt.",
        "failure": "Manskapet splittras och befälen kan fortsätta med dem som lyder; avhoppare kan fortfarande eskortera flyktingar."
      },
      {
        "text": "få ut byborna före verkställigheten (DEL 5: **Evakuera byborna**).",
        "routeTitle": "Evakuera byborna",
        "routeGoal": "För människor ut ur strandbyarna när fördrivning inte kan hejdas omedelbart, och hjälper dem över floden utan att tvinga dem att lämna sina bördor eller hem utan förklaring.",
        "check": "Prioritera passagerare och bördor och för människor till säkerhet innan färjeläget eller vägen stängs.",
        "success": "Människor når en säker plats; evakuering innebär inte i sig att de får återvända till jorden.",
        "failure": "Några blir kvar under hot om fördrivning eller förlorar tillgång till färjan; de kan fortfarande söka sig till ängarna till fots eller få hjälp av avhoppare."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "B5",
    "stage": "middle",
    "title": "Förrådens makt",
    "place": "Förrådsgård med mat, dragdjur och civila leverantörer vid porten. Se DEL 1.4, Förrådsgården.",
    "short": "{{expert}} öppnar porten till förrådsgården. Här finns truppernas mat och dragdjur. Utanför väntar civila leverantörer som erbjuder fortsatt försörjning åt soldater som avstår från fördrivningen.\n\nKronans folk kräver hela lagret.\n\n”De där säckarna ska räcka till människor som inte har något med bygget att göra”, säger {{expert}}. ”Kan ni ordna utdelningen på leverantörernas villkor? Eller skydda deras egna laster så att kronan inte får fler transporter?”",
    "long": "{{expert}} drar undan en tung regel. Bakom porten står säckarna tätt under tak, och på gården intill äter dragdjuren ur sina krubbor. Hon går långsamt längs förrådet och lägger handen mot en stapel.\n\n”Det här är vad styrkorna lever av. Djuren för maten vidare. Utan dem kommer inte mycket fram.”\n\nVid porten väntar leverantörerna. En kvinna håller ett bröd under armen. Hennes bror tjänar som soldat, berättar hon, och hon tänker inte låta honom svälta för att kronan har givit honom en orättfärdig order. Men hon tänker heller inte fortsätta förse dem som driver bort hennes grannar.\n\nDe andra erbjuder samma sak: mat åt soldater som avstår från fördrivningen. Kronans män kräver däremot att hela lagret lämnas ut till styrkorna.\n\n{{expert}} betraktar säckarna. ”Jag har sett familjer vänta på det som blir över efter utdelningen. De får inte försvinna ur räkningen bara för att vi säger nej till befälen.”\n\nHon ställer sig i portöppningen. ”Om ni kan hjälpa oss att skilja leveranserna åt kan vi fortsätta föda dem som lämnar företaget. Annars måste vi åtminstone skydda de civila lasterna och få körkarlarna att avstå från fler transporter åt kronan.”",
    "situation": "Förhandla om faktisk tillgång till mat och djur, leverantörernas ersättning och skydd mot beslag. Ett misslyckande kostar en del av lagret, men mindre leveranser kan fortfarande försörja avhoppare.",
    "clues": "Förråd och dragdjur håller styrkorna i gång. Civila leverantörer erbjuder mat till soldater som avstår från fördrivningen, medan kronans män kräver lagret.",
    "waiting": "Väntan stärker tullbygget.",
    "paths": [
      {
        "text": "Ordna utdelning och försörjning åt dem som lämnar företaget (DEL 5: **Försörja avhoppare**)",
        "routeTitle": "Försörja avhoppare",
        "routeGoal": "Gör det möjligt för soldater som avstår från fördrivningen att överleva beslutet och ordnar mat, skydd och vid behov hemtransport.",
        "check": "Säkra faktisk tillgång till mat och djur, leverantörernas ersättning och skydd mot beslag; vid fri lejd måste transportörerna kunna föra avhopparna förbi befälens bevakning.",
        "success": "Avhoppare kan få mat och skydd och, om fri lejd ordnas, lämna insatsen. Mindre leveranser kan fortfarande försörja dem efter att en del av förrådet gått förlorat.",
        "failure": "En del av lagret kan gå förlorat och avhopparna står utan den avtalade försörjningen; mindre leveranser kan ändå fortsätta."
      },
      {
        "text": "skydda civila laster och få körkarlar att sluta köra åt kronan (DEL 5: **Bromsa militärtransporten**).",
        "routeTitle": "Bromsa militärtransporten",
        "routeGoal": "Skyddar körkarlar, hästar och civila laster så att kronorna inte får fler transporter till företaget.",
        "check": "Få soldaterna att godta att lasten lossas utan att hästar beslagtas, eller skydda lasten och körkarlen från fortsatt användning åt kronan.",
        "success": "Körkarlen kan lämna gården med sitt levebröd i behåll, eller föras i säkerhet och vittna för andra transportörer. Skyddet kan vinna transportörernas förtroende.",
        "failure": "Soldaterna kan ta hästarna eller lasten; körkarlen kan fortfarande föras i säkerhet och vittna."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "B6",
    "stage": "middle",
    "title": "De tre kronornas möte",
    "place": "Påbörjat tullbygge genom strandängarnas brukade jord och stigen till färjan; de tre kronornas ombud diskuterar gränsdragning och vakternas kostnader.",
    "short": "Vid tullbygget står de tre kronornas ombud och diskuterar var gränserna ska gå. {{contact}} visar tillsammans med byborna hur den föreslagna delningen skär genom deras jord och stänger vägen till färjan.\n\n”Och vem ska betala vakterna?” frågar ett av ombuden. De andra svarar genast i mun på varandra.\n\nByborna vill lägga fram sina anspråk. {{contact}} pekar mot de grälande ombuden. ”Hör dem. De är inte ens överens om vad det här ska kosta.”",
    "long": "På den plats där tullspärren ska stå har marken trampats hård av arbetarnas stövlar. Tre ombud, ett för varje krona, går längs den tänkta gränsen. De stannar där en stig leder från ängarna ned till färjan.\n\n{{contact}} följer efter tillsammans med byborna. En äldre man pekar på diket som hans familj har rensat varje vår. En kvinna visar var djuren förs över till det gemensamma betet. Den föreslagna gränsen går rakt genom deras brukade jord och skär av färjevägen.\n\n”Hur ska vi komma till vattnet?” frågar hon.\n\nEtt ombud svarar att det får avgöras senare. Ett annat vill veta vem som ska betala de vakter som ska hålla spärren. Bergsrikets företrädare invänder mot att hans krona ska stå för en kostnad som de andra två får större nytta av. Samtalet övergår i en häftig ordväxling.\n\nKvinnan står kvar vid diket. Hon har inte fått svar.\n\n{{contact}} kommer närmare er. ”Vi behöver någon som ser till att de hör vad vi har att säga om jorden. Men hör också hur de grälar. Om ett av rikena finner att vinsten inte är värd kostnaden kanske de andra inte kan genomföra det här.”",
    "situation": "Bybornas bruk och färjans funktion ger konkreta markanspråk. Ombudens oenighet öppnar en politisk väg: transportörer kan ange vilka laster de inte längre tänker köra och visa bergsrikets ombud hur järnet kan nå färjan utan den nya spärren. Om ombudet finner alternativet billigare kan han begära att arbetet avbryts medan hans krona omprövar sitt deltagande. Han kan inte själv avstå kronans markanspråk.",
    "clues": "Gränsen skär genom brukad jord och stänger färjevägen. Ombuden grälar om vem som ska betala vakterna och hur vinsten fördelas.",
    "waiting": "Om mötet avbryts kan ombuden sökas enskilt; tullbygget fortsätter under tiden.",
    "paths": [
      {
        "text": "Förhandla med byborna och ombuden om mark, passage och gemensam uppgörelse (DEL 5: **Förhandla om mark och passage**)",
        "routeTitle": "Förhandla om mark och passage",
        "routeGoal": "Får byarnas nyttjanderätt erkänd och säkrar fortsatt passage genom mynningen, med ersättning och gemensamma villkor.",
        "check": "Få fram en faktisk uppgörelse om jorden, passage, försörjning, ersättning och gemensamma avgifter; kontrollera att lokala samhällen kan bära och försvara villkoren.",
        "success": "Nyttjanderätten återlämnas eller erkänns enligt uppgörelsen; passage och eventuella avgifter följer av gemensamt beslut. En avgift får inte innebära att byarnas jord övergår till kronorna.",
        "failure": "Markanspråken består eller passagen förblir osäker; materiell motståndskraft kan ändå ge en lokal öppning."
      },
      {
        "text": "pressa projektets ekonomi genom transportörerna och ett billigare alternativ (DEL 5: **Göra tullbygget för dyrt**).",
        "routeTitle": "Göra tullbygget för dyrt",
        "routeGoal": "Utnyttjar kronornas oenighet om kostnader och försörjning så att minst en krona omprövar sitt deltagande och bygget inte kan genomföras gemensamt.",
        "check": "Visa ombuden ett praktiskt alternativ som kostar mindre och säkra transportörernas vilja att sluta köra för det gemensamma företaget.",
        "success": "Ett ombud kan begära att arbetet avbryts medan hans krona omprövar deltagandet; om företaget därmed blir för dyrt för de andra kan delningen inte genomföras gemensamt.",
        "failure": "Ombuden kan fortsätta trots oenigheten och bygget fortgår. Om mötet avbryts kan ombuden sökas enskilt."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "B7",
    "stage": "finale",
    "title": "Styrkan som vägrar",
    "place": "Strandbyn, där kronornas befäl väntar på att fördrivningen ska slutföras. {{edrik}} och soldater som överväger att vägra finns på plats; civila transportörer har erbjudit mat och hemtransport åt dem som lämnar insatsen.",
    "short": "Vid strandbyn väntar kronornas befäl på att fördrivningen ska slutföras. {{edrik}} står bland de soldater som överväger att vägra. Civila transportörer har erbjudit dem mat och hemtransport om de lämnar insatsen.\n\n”Vi måste vara tillräckligt många”, säger {{edrik}}. ”Annars tar de andra över.”\n\nEn bybo frågar om soldaterna verkligen tänker lämna husen i fred. Befälen väntar fortfarande på besked. Här kan en gemensam vägran bryta deras makt, eller ett förhandlat tillbakadragande ge soldaterna fri lejd.",
    "long": "Vid strandbyn har kronornas befäl samlats för att få fördrivningen avslutad. De väntar på att soldaterna ska gå fram till husen. Några av männen står redan med packningen vid fötterna. Andra håller ännu sina spjut.\n\n{{edrik}} går mellan dem utan att höja rösten. Han frågar vilka som är beredda att avstå från insatsen. Svaret kommer ojämnt. En man säger ja, en annan vill veta om han kommer att gripas när han försöker ta sig hem.\n\nCivila transportörer erbjuder mat och plats på sina färder bort från området. De kan hjälpa soldaterna att lämna företaget, men de kan inte lova att kronan aldrig kommer att söka upp dem.\n\nEn bybo står vid sin grind. Hon betraktar en av soldaterna länge.\n\n”I går ville du föra bort min far.”\n\nMannen svarar inte först. Sedan säger han: ”Jag tänker inte göra det i dag.”\n\nHon öppnar inte grinden.\n\n{{edrik}} vänder sig mot er. ”Om tillräckligt många avstår kan befälen inte hålla området. Men om vi blir för få måste vi finna ett sätt att få folk härifrån. Kan ni hjälpa oss att stå tillsammans? Eller få befälen att gå med på ett tillbakadragande där de som lämnar tjänsten får fri lejd?”",
    "situation": "Avgör styrkans verkliga sammanhållning, tillgång till försörjning och befälens möjlighet att ersätta avhoppare. Tillräcklig kollektiv vägran gör ockupationen ogenomförbar lokalt: de kvarvarande lojala soldaterna måste vara för få för att både bevaka byn och fortsätta fördrivningen. Fri lejd måste vara trovärdig; transportörerna behöver kunna föra de avhoppade förbi befälens bevakning, och befälen måste avstå från att hindra avfärden. Om för få vägrar kan rollpersonerna fortfarande skydda evakuering och fortsatt motstånd.",
    "clues": "",
    "waiting": "",
    "paths": [
      {
        "text": "Samla tillräckligt många soldater till en gemensam vägran (DEL 5: **Samla soldater till vägran**)",
        "routeTitle": "Samla soldater till vägran",
        "routeGoal": "Samlar tillräckligt många soldater för att vägra delta så att kronornas styrkor inte kan hålla området och slutföra fördrivningen.",
        "check": "Pröva manskapets faktiska sammanhållning, tillgång till försörjning och befälens möjlighet att ersätta avhoppare. Ge varje grupp möjlighet att välja; en enda övertalning avgör inte hela hären.",
        "success": "Lojala soldater blir för få för att både bevaka byn och fortsätta fördrivningen; ockupationen blir ogenomförbar lokalt.",
        "failure": "Manskapet splittras och befälen kan fortsätta med dem som lyder; avhoppare kan fortfarande eskortera flyktingar."
      },
      {
        "text": "förhandla om fri lejd och ordna mat och hemtransport för avhoppare (DEL 5: **Säkra avhopp och fri lejd**).",
        "routeTitle": "Säkra avhopp och fri lejd",
        "routeGoal": "Får befälen att gå med på att soldater som lämnar tjänsten får fri lejd och ordnar transport bort från bevakningen.",
        "check": "Gör löftet om fri lejd trovärdigt; transportörerna måste kunna föra avhopparna förbi befälens bevakning och befälen måste avstå från att hindra avfärden.",
        "success": "Soldater som själva väljer att lämna kan få fri lejd och transport bort från insatsen.",
        "failure": "Om befälen inte avstår från att hindra avfärden kan transportörerna inte garantera en säker väg för avhopparna."
      }
    ],
    "afterplay": "Om den kollektiva vägran gör ockupationen ogenomförbar lokalt men ingen politisk uppgörelse följer, se DEL 9: **Materiell seger utan politisk uppgörelse**. Om för få vägrar och familjer bara kan räddas genom flykt, se DEL 9: **Delvis misslyckande**."
  },
  {
    "code": "B8",
    "stage": "finale",
    "title": "Kronorna inför sina undersåtar",
    "place": "Edshusets sal med byarnas företrädare och de tre härskarna eller deras budbärare. Endast härskarna själva kan förnya de gamla eder som återför den magiska freden.",
    "short": "I edshuset möter de tre kronornas härskare eller budbärare byarnas företrädare. Kravet från stränderna är tydligt: jorden ska återlämnas. Kronorna behöver fortfarande regionens leveranser.\n\nEn av edshusets tjänare säger: ”Endast härskarna själva kan förnya de gamla ederna. Då återvänder också undersåtarnas ärftliga plikter.”\n\nByföreträdarna väntar på svar. Ni kan pressa fram en gemensam förnyelse och verklig återlämning av marken, eller kräva en offentlig uppgörelse som människorna själva måste hålla.",
    "long": "I edshuset finns plats för människor från alla tre rikena. Stengolvet är nött där generationer har stått för att höra sina härskare svära fred. Nu väntar byarnas företrädare på att de tre kronornas härskare eller budbärare ska bemöta deras anklagelser.\n\nEn kvinna från stränderna talar först. Hon begär inte nya gåvor. Hon begär tillbaka den jord som byarna redan hade rätt att bruka.\n\nKronornas företrädare behöver fortfarande spannmålet, järnet och vägarna till hamnarna. När leveranserna kommer på tal lyssnar de noga.\n\nEn tjänare i edshuset förklarar vad som kan göras här. ”Alla tre härskarna måste själva förnya sina eder. Ett bud kan bära ett löfte till sin herre, men inte svära i hans ställe. Och om den gamla freden återvänder, återvänder även de gamla skyldigheterna. De ärftliga också.”\n\nEn soldat bland åhörarna ser ned på sina händer. En jordbrukare bredvid honom frågar vem som ska se till att härskarna lämnar tillbaka marken om ingen förbannelse längre binder dem.\n\nByarnas företrädare står kvar. De vill ha hemmen tillbaka, inte bara höra att fred råder. Det finns utrymme att kräva en gemensam förnyelse och verklig återlämning, eller att förhandla fram en offentlig överenskommelse som kronorna och de lokala samhällena måste bära utan magins hjälp.",
    "situation": "En magisk förnyelse kräver samtliga tre härskares personliga medverkan. Budbärare kan endast förmedla villkor. Kräv faktisk återlämning av marken för det avsedda utfallet. En frivillig uppgörelse behöver materiella garantier: passage, försörjning, ersättning och lokalt stöd. Om tidigare påtryckningar saknas kan byarnas företrädare föra rollpersonerna till transportörerna och tjänarna som bevittnade avsägelsen. Vittnesmålen stöder kraven men tvingar inte kronorna att ge efter. Vid vägran kan påtryckningarna fortsätta.",
    "clues": "",
    "waiting": "",
    "paths": [
      {
        "text": "Få alla tre härskare att personligen förnya de gamla eder som återför freden och den ärftliga plikten (DEL 5: **Förnya de gamla ederna**)",
        "routeTitle": "Förnya de gamla ederna",
        "routeGoal": "Pressar alla tre härskare att personligen förnya sina offentliga eder och återupprätta den gamla magiska freden.",
        "check": "Få samtliga tre härskare att själva svära på nytt; en budbärare kan endast förmedla villkor och kan inte svära i härskarens ställe.",
        "success": "Den gamla magiska freden återkommer, tillsammans med undersåtarnas ärftliga skyldigheter.",
        "failure": "Om en enda härskare inte personligen förnyar sin ed återupprättas inte den gamla gemensamma magiska freden; andra politiska och materiella vägar kvarstår."
      },
      {
        "text": "förhandla fram en offentlig frivillig uppgörelse med faktisk återlämning, passage, försörjning och ersättning (DEL 5: **Förhandla om mark och passage**).",
        "routeTitle": "Förhandla om mark och passage",
        "routeGoal": "Får byarnas nyttjanderätt erkänd och säkrar fortsatt passage genom mynningen, med ersättning och gemensamma villkor.",
        "check": "Få fram en faktisk uppgörelse om jorden, passage, försörjning, ersättning och gemensamma avgifter; kontrollera att lokala samhällen kan bära och försvara villkoren.",
        "success": "Nyttjanderätten återlämnas eller erkänns enligt uppgörelsen; passage och eventuella avgifter följer av gemensamt beslut. En avgift får inte innebära att byarnas jord övergår till kronorna.",
        "failure": "Markanspråken består eller passagen förblir osäker; materiell motståndskraft kan ändå ge en lokal öppning."
      }
    ],
    "afterplay": "Om alla tre härskare själva förnyar ederna och marken faktiskt återlämnas, se DEL 9: **Gemensam förnyelse med återlämnad mark**. Om den offentliga uppgörelsen genomförs utan magisk bindning, se DEL 9: **Frivillig uppgörelse**. Vittnesmål ensamma framtvingar inget av utfallen."
  },
  {
    "code": "B9",
    "stage": "finale",
    "title": "En fri mynning",
    "place": "Färjeläget med bybor, färjeförare, handelsmän och möjliga frivilliga vakter. Kronornas tullspärr saknar tillräcklig försörjning eller kan ännu förbigås; köpmän från alla tre rikena behöver komma fram.",
    "short": "Vid färjeläget väntar bybor, färjeförare och handelsmän. Frivilliga vakter kan hålla övergången öppen. Kronornas tullspärr är ännu möjlig att förbigå eller saknar tillräcklig försörjning, och köpmän från alla tre rikena behöver komma fram.\n\n{{contact}} håller färjans rep. ”Vi kan få handeln att gå här igen. Men människorna måste också få återvända till sin jord.”\n\n{{contact}} pekar mot handelsmännen. ”Får ni dem att dela på vakthållningen kan vi börja föra hem folk. Eller tala med kronornas ombud om en avgift för passagen, om de lämnar jorden i fred.”",
    "long": "Färjan ligger vid land med det våta repet sträckt mellan {{contact}}s händer. På stranden väntar handelsmän från alla tre rikena. Deras varor måste vidare, och kronornas tullspärr kan ännu inte stänga varje väg genom mynningen.\n\nBland de väntande finns människor som vill återvända till sina gårdar. En man bär en knippa verktyg över axeln. Han vet inte hur mycket av huset som står kvar, men han har tagit med sig det han behöver för att börja laga det. En kvinna frågar vem som ska ersätta det som förstörts. Hon får flera olika svar och nöjer sig inte med något av dem.\n\nBybor och handelsmän erbjuder frivilliga vakter vid färjeläget. Det går att hålla övergången öppen om de verkligen delar arbetet och kostnaden. Kronornas spärr saknar tillräcklig försörjning eller kan ännu förbigås; deras köpmän har själva skäl att vilja se handeln återupptagen.\n\n{{contact}} lägger repet kring förtöjningen.\n\n”Jag vill se människor färdas åt båda hållen igen. Inte bara varor ned till havet och familjer bort från sina hem.”\n\nHandelsmännen väntar på besked om skyddet. Byborna väntar på att deras nyttjanderätt ska erkännas. Det finns också möjlighet att erbjuda kronorna en begränsad avgift, beslutad gemensamt, om de avstår sina anspråk på jorden. Men någon måste se till att överenskommelsen gäller även när nästa last kommer.",
    "situation": "Framgång kräver faktisk passage, försvarsförmåga och erkänd nyttjanderätt. Låt handelsmännen bidra med vakter eller deras försörjning och pröva övergången med en verklig last och återvändande bybor. Om kronorna inte erkänner nyttjanderätten kan detta ge en materiell seger, men inte en politisk uppgörelse. En avgift får inte innebära att byarnas jord övergår till kronorna. Ersättning och återuppbyggnad påverkar förtroendet.",
    "clues": "",
    "waiting": "",
    "paths": [
      {
        "text": "Ordna delad vakthållning och faktisk återvändande passage över färjan (DEL 5: **Hålla färjan öppen**)",
        "routeTitle": "Hålla färjan öppen",
        "routeGoal": "Ordnar frivilliga vakter vid färjeläget så att handelsvaror och människor kan färdas åt båda håll och bybor kan återvända.",
        "check": "Säkra faktisk vakthållning eller dess försörjning, pröva övergången med en verklig last och återvändande bybor, och se till att nyttjanderätten erkänns.",
        "success": "Övergången hålls öppen, människor och varor passerar och bybor kan börja återvända. Detta ger en materiell seger; politisk uppgörelse kräver dessutom erkänd nyttjanderätt.",
        "failure": "Konkurrerande spärrar och fortsatt flykt kan bestå; en fungerande färja kan ändå bära en mindre fri zon."
      },
      {
        "text": "förhandla med kronornas ombud om en gemensamt beslutad avgift och att de avstår anspråken på jorden (DEL 5: **Förhandla om mark och passage**).",
        "routeTitle": "Förhandla om mark och passage",
        "routeGoal": "Får byarnas nyttjanderätt erkänd och säkrar fortsatt passage genom mynningen, med ersättning och gemensamma villkor.",
        "check": "Få fram en faktisk uppgörelse om jorden, passage, försörjning, ersättning och gemensamma avgifter; kontrollera att lokala samhällen kan bära och försvara villkoren.",
        "success": "Nyttjanderätten återlämnas eller erkänns enligt uppgörelsen; passage och eventuella avgifter följer av gemensamt beslut. En avgift får inte innebära att byarnas jord övergår till kronorna.",
        "failure": "Markanspråken består eller passagen förblir osäker; materiell motståndskraft kan ändå ge en lokal öppning."
      }
    ],
    "afterplay": "Om färjan fungerar och byborna återvänder men kronorna ännu inte erkänner nyttjanderätten, se DEL 9: **Materiell seger utan politisk uppgörelse**. Om passage och nyttjanderätt erkänns i en frivillig uppgörelse, se DEL 9: **Frivillig uppgörelse**. Om försöket misslyckas kan det följa fortsatt flykt och konkurrerande spärrar; se DEL 9: **Delvis misslyckande** eller **Fullt misslyckande** utifrån vad som faktiskt räddats."
  },
  {
    "code": "C1",
    "stage": "opening",
    "title": "Väktarnas sjukstuga",
    "place": "Sjukstuga med väktare på britsar, {{elin}} mellan dem och dörren samt kronans eskort i ingången. Se DEL 1.4, Sjukstugan.",
    "short": "{{elin}} vrider ur en duk över ett tvättfat. På britsarna ligger väktare med händerna lindade och ansikten grå av trötthet. I dörren står kronans eskort.\n\n– Ni behövs i edshuset. Vi har order att föra er dit.\n\n{{contact}} reser sig med stöd mot bordet.\n\n– Vi är inte bundna till tjänsten längre. Låt dem ligga.\n\nEn ung man ställer ifrån sig en vattenkanna.\n\n– Jag kan följa med, säger han. Jag heter {{tomas}}. Jag känner arbetet.\n\n{{elin}} ber er hjälpa henne att hålla de sjuka kvar. Eskortens befäl säger att den som tvivlar på tjänstens nödvändighet får följa med till edshuset och se efter själv.",
    "long": "Det luktar kokt linne i sjukstugan. Vid fönstret står en skål med vatten där {{elin}} sköljer en duk. Hon breder den över en väktares händer och väntar tills fingrarna slutar darra innan hon drar åt lindan. På britsen intill sover en kvinna med kläderna på. Hennes skor står prydligt under sängen, som om hon tänkte stiga upp till sitt nästa arbetspass.\n\nStövlar skrapar mot tröskeln. Kronans eskort stannar i dörröppningen. Befälet tar av sig handskarna innan han talar.\n\n– Ni behövs i edshuset. Vi har order att föra er dit.\n\n{{elin}} lägger den våta duken på bordet. {{contact}}, som suttit bredvid en av britsarna, tar stöd mot bordsskivan och kommer långsamt på fötter.\n\n– Vi är inte bundna till tjänsten längre. Låt dem ligga.\n\nEn ung man vid vattenkannan ser från henne till soldaterna.\n\n– Jag kan följa med. Jag heter {{tomas}}. Jag känner arbetet.\n\n{{contact}} vänder sig mot honom. Hon sträcker ut handen som om hon tänkte rätta till hans krage, men låter den falla.\n\n– Du behöver inte gå för min skull.\n\n– Det sade jag inte heller, mor.\n\n{{elin}} flyttar sig så att hon står mellan britsarna och dörren. Hon ber er hjälpa henne att hålla de sjuka kvar. Befälet ser på de lindade händerna, sedan ut mot sina väntande soldater.\n\n– Den som tvivlar på att tjänsten behövs får följa med till edshuset och se efter själv.",
    "situation": "Eskorten vill få tillbaka väktarna, inte förstöra sjukstugan. {{elin}} kan beskriva skadorna och inför befälet peka ut vilka som inte klarar ett arbetspass. {{contact}} kan berätta om den avbrutna tjänsten. Om befälet godtar {{elin}}s bedömning eller rollpersonerna ordnar trygg förflyttning med familjernas hjälp får de sjuka stanna i vård. {{tomas}} är inte färdigutbildad.",
    "clues": "De lindade händerna och {{elin}}s vård visar arbetets belastning; {{contact}} berättar att väktarna inte längre är bundna till tjänsten. {{tomas}}s erbjudande fastställer inte att han kan fullgöra den.",
    "waiting": "Några väktare förs till edshuset; de kvarvarande kan fortfarande höras.",
    "paths": [
      {
        "text": "Skydda de sjuka och säkra vården (DEL 5: **Skydda väktarna**)",
        "routeTitle": "Skydda väktarna",
        "routeGoal": "Skyddar sjuka väktare och familjer från att föras tillbaka och hjälper dem att finna bostad, frivilligt arbete och mat.",
        "check": "Få befälet att godta {{elin}}s bedömning av vilka som inte klarar ett arbetspass, eller ordna en trygg flytt med familjernas hjälp. Kontrollera att mottagarnas bostäder och arbete verkligen finns och att de berörda själva godtar dem.",
        "success": "De väktare eller familjer som själva väljer att lämna får vård, skydd och ett verkligt mottagande. Lokal tvångsåterställning kan hindras så länge skyddet består.",
        "failure": "Några förs tillbaka eller mottagandet visar sig inte hålla; andra kan fortfarande få hjälp. Om förvaltaren vägrar kan familjer söka skydd hos {{elin}} och rollpersonerna vända sig till {{authority}}."
      },
      {
        "text": "följ med till stationerna och undersök tjänstens villkor (DEL 5: **Undersöka väktartjänsten**).",
        "routeTitle": "Undersöka väktartjänsten",
        "routeGoal": "Undersöker arbetsrummen och hör väktare för att förstå hur tjänsten fungerade, vad en återställning kräver och varför väktarna lämnade den.",
        "check": "Jämför flera väktares oberoende berättelser med de tomma stationerna och {{contact}}s demonstration av rutinerna.",
        "success": "Rollpersonerna kan förstå kraven på en fulltalig utbildad grupp och att den gamla bindningen återkommer vid återställning.",
        "failure": "Tomma stationer ensamma bevisar inte avsikt; rollpersonerna kan söka vittnen i sjukstugan, hembyarna eller bland tidigare arbetskamrater."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "C2",
    "stage": "opening",
    "title": "Den torra fåran",
    "place": "Torr bevattningsränna nedanför en öppen sidolucka som leder vatten till kvarnarna; {{expert}}s arbetslag står vid stigen till fördelningsverket.",
    "short": "En tunn strimma vatten rinner längs bevattningsrännans botten. Odlarna står med spadar bland slokande plantor. Uppströms går kvarnhjulen ännu; deras vatten leds genom en öppen sidolucka.\n\n– Vi stänger den själva om ingen annan gör det! ropar en odlare.\n\nDammästaren {{expert}} samlar sitt arbetslag vid stigen till fördelningsverket.\n\n– Hjälp oss fram innan de hinner dit. Eller få kvarnfolket och odlarna att tala med varandra. Vi kan inte arbeta med en folkmassa över oss.",
    "long": "En odlare sätter spaden i rännans botten och lyfter en klump jord som faller sönder innan han hunnit kasta den åt sidan. Vattnet når knappt över hans skosula. Längs fåran står plantorna med hopvikta blad. En kvinna går från bädd till bädd och drar jord kring rötterna med händerna.\n\nLängre upp längs floden hörs kvarnhjulens jämna slag. Genom den öppna sidoluckan leds vatten till dem. Vid kvarnvägen står arbetare med mjöldamm på ärmarna. En av dem håller en tom säck över axeln.\n\n– Stannar stenen får vi inget mjöl, säger han när odlarna ropar åt honom.\n\n– Fortsätter det så här får du inget att mala!\n\nNågra odlare tar sina spadar och börjar gå mot luckan. Dammästaren {{expert}} kommer emot dem med sitt arbetslag. En av hantverkarna bär en verktygslåda som slår mot knät för varje steg.\n\n– Vi stänger den själva om ingen annan gör det! ropar odlaren längst fram.\n\n{{expert}} stannar vid stigen till fördelningsverket och vänder sig till er.\n\n– Hjälp oss fram innan de hinner dit. Eller få kvarnfolket och odlarna att tala med varandra. Vi kan inte arbeta med en folkmassa över oss.\n\nBakom honom fortsätter hjulen att gå. Kvinnan nere vid fåran har satt sig på huk för att räta upp ännu en planta.",
    "situation": "{{expert}} kan visa de fysiska problemen vid verket. Kvarnfolk och odlare kan godta ett tillfälligt uppehåll om försörjning ordnas. {{authority}} kan tillfrågas om spannmålsersättning och vakter.",
    "clues": "Vattnet når knappt rännans botten samtidigt som den öppna sidoluckan leder vatten till kvarnarna; plantorna slokar och kvarnhjulen går. Odlare och kvarnfolk pekar ut sina beroenden.",
    "waiting": "Odlarna försöker själva stänga luckan och gör arbetet farligare. Det går fortfarande att medla eller reparera efteråt.",
    "paths": [
      {
        "text": "Förhandla om vattenfördelning och ersättning (DEL 5: **Förhandla om vattenfördelning**)",
        "routeTitle": "Förhandla om vattenfördelning",
        "routeGoal": "Får odlare och kvarnfolk att enas om driftperioder eller en prioritering som håller inom verkets faktiska kapacitet.",
        "check": "Säkra accepterad fördelning och faktisk ersättning för förlorad produktion; företrädarna behöver kunna få sina grupper att följa villkoren utan förbannelse.",
        "success": "En fungerande fördelning och verklig ersättning gör att båda grupperna kan acceptera uppehåll och fortsätta arbeta tillsammans.",
        "failure": "Skörd eller malning går förlorad och konflikten kvarstår; mindre rännor och handkvarnar kan rädda en del."
      },
      {
        "text": "säkra material, arbetsfred och reparation (DEL 5: **Reparera fördelningsverket**).",
        "routeTitle": "Reparera fördelningsverket",
        "routeGoal": "Säkrar virke, järn, arbetsfolk och arbetsfred så att {{expert}} kan reparera huvudluckan och förbättra den fysiska vattenfördelningen.",
        "check": "{{expert}} bekräftar att reparationen fungerar; berörda företrädare måste också enas om och hålla en fördelning av det vatten som faktiskt finns.",
        "success": "Luckan fungerar och kan fördela flödet inom sina fysiska gränser. Reparation ensam löser inte motsättningen mellan full malning och full bevattning.",
        "failure": "En del av skörden eller malningen går förlorad. Mindre rännor och handkvarnar räddar delar av försörjningen, men konflikten kvarstår."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "C3",
    "stage": "opening",
    "title": "Den tomma tjänstebostaden",
    "place": "Tjänstebostäder och edshusets arbetsrum; familjer packar och vill föra en död väktare hem. Förvaltaren står vid edshusets ingång.",
    "short": "Vid edshuset bär unga väktarbarn ut kistor och hoprullade sängkläder. {{tomas}} håller ena änden av en bår där en död äldre väktare ligger under ett täcke. Familjerna vill föra honom till hans hemby.\n\nEn förvaltare ställer sig framför ungdomarna.\n\n– Ni ska stanna och lära er tjänsten.\n\n– Vi har redan lärt oss mycket, svarar {{tomas}}. Kom in i arbetsrummen så får ni se.\n\nEn kvinna vid båren ber er hjälpa familjerna att komma iväg. Förvaltaren står kvar vid dörren.",
    "long": "I tjänstebostadens öppna dörr syns ljusa fyrkanter på väggen där hyllor har suttit. Unga människor bär ut kistor, filtar och kökskärl. En flicka kommer tillbaka efter en ensam träsked som blivit liggande på fönsterbrädet. Hon stoppar den i fickan och går ut igen.\n\nPå gården står {{tomas}} vid en bår. Under täcket ligger den äldre väktare som familjerna vill föra hem till hans by. {{tomas}} håller i bårens ena handtag medan en kvinna fäster täcket kring den dödes fötter.\n\n– Han ska ligga där hans folk ligger, säger hon.\n\nEn förvaltare kommer ut från edshuset. Han betraktar kistorna med rynkad panna och ställer sig framför ungdomarna.\n\n– Ni ska stanna och lära er tjänsten.\n\n{{tomas}} sätter försiktigt ned sin ände av båren.\n\n– Vi har redan lärt oss mycket. Kom in i arbetsrummen så får ni se.\n\nFörvaltaren svarar inte. En av de yngre pojkarna håller hårt om sin packning. Kvinnan vid båren ser på er.\n\n– Hjälp oss att komma iväg. Vi vill begrava honom hemma.\n\nI den tömda bostaden står dörrarna till skåpen öppna. Förvaltaren står kvar vid ingången till edshuset, och {{tomas}} väntar bredvid båren.",
    "situation": "Familjerna kan lämna tjänsten utan magisk bestraffning. Förvaltaren kan försöka hålla dem kvar med världsliga medel. Om han vägrar ge vika kan familjerna söka skydd hos {{elin}} medan rollpersonerna vänder sig till {{authority}}.",
    "clues": "De unga väktarna har lärt sig delar av arbetet men får nu lämna sina bostäder; det gamla arvet av tjänst hålls vid liv av förvaltaren, inte av magisk bestraffning.",
    "waiting": "Familjerna skingras; deras hemorter är kända och de kan sökas upp senare.",
    "paths": [
      {
        "text": "Hjälp familjerna och båren att komma hem eller finna skydd (DEL 5: **Skydda väktarna**)",
        "routeTitle": "Skydda väktarna",
        "routeGoal": "Skyddar sjuka väktare och familjer från att föras tillbaka och hjälper dem att finna bostad, frivilligt arbete och mat.",
        "check": "Få befälet att godta {{elin}}s bedömning av vilka som inte klarar ett arbetspass, eller ordna en trygg flytt med familjernas hjälp. Kontrollera att mottagarnas bostäder och arbete verkligen finns och att de berörda själva godtar dem.",
        "success": "De väktare eller familjer som själva väljer att lämna får vård, skydd och ett verkligt mottagande. Lokal tvångsåterställning kan hindras så länge skyddet består.",
        "failure": "Några förs tillbaka eller mottagandet visar sig inte hålla; andra kan fortfarande få hjälp. Om förvaltaren vägrar kan familjer söka skydd hos {{elin}} och rollpersonerna vända sig till {{authority}}."
      },
      {
        "text": "undersök arbetsrummen och väktarnas kunskap (DEL 5: **Undersöka väktartjänsten**).",
        "routeTitle": "Undersöka väktartjänsten",
        "routeGoal": "Undersöker arbetsrummen och hör väktare för att förstå hur tjänsten fungerade, vad en återställning kräver och varför väktarna lämnade den.",
        "check": "Jämför flera väktares oberoende berättelser med de tomma stationerna och {{contact}}s demonstration av rutinerna.",
        "success": "Rollpersonerna kan förstå kraven på en fulltalig utbildad grupp och att den gamla bindningen återkommer vid återställning.",
        "failure": "Tomma stationer ensamma bevisar inte avsikt; rollpersonerna kan söka vittnen i sjukstugan, hembyarna eller bland tidigare arbetskamrater."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "C4",
    "stage": "middle",
    "title": "Arbetet bakom freden",
    "place": "Edshusets arbetsrum med tomma tjänstestationer, arbetsbänk och nötta golv. Se DEL 1.4, Edshusets arbetsrum och bostäder.",
    "short": "{{contact}} öppnar dörren till edshusets arbetsrum. Tjänstestationerna står tomma. Hon visar var väktarna brukade arbeta och hur varje plats måste bemannas av en utbildad väktare för att förbindelsen ska fungera.\n\n{{elin}} pekar på {{contact}}s händer.\n\n– Sådana skador har jag behandlat i åratal. Arbetet gör dem värre.\n\n{{tomas}} betraktar sin mors plats.\n\n– Kan någon annan ta min plats?\n\n{{contact}} erbjuder sig att visa hur en återställning går till. Hon ber också om hjälp att finna försörjning och skydd åt dem som inte vill tillbaka.",
    "long": "Utanför arbetsrummen är edshusets väggar släta av händer som vilat mot stenen under offentliga högtider. Här inne är det andra ytor som blivit nötta: kanten på en arbetsbänk, golvet där väktarna stått, träet kring deras tjänstestationer. {{contact}} går från plats till plats. Hon stannar ibland för att vila handen mot bänken.\n\n– Här arbetade vi. Alla platser måste vara bemannade, och var och en måste kunna sin del. När vi slutade ta våra pass upphörde förbindelsen.\n\nHon visar hur stationerna hör samman och hur en fulltalig, utbildad grupp kan återuppta tjänsten. Rörelserna är välbekanta för henne. {{elin}} följer dem med blicken.\n\n– Visa händerna, {{contact}}.\n\n{{contact}} håller fram dem.\n\n– Sådana skador har jag behandlat i åratal, säger läkaren. De blir värre av arbetet.\n\n{{tomas}} står vid sin mors plats. Han drar med fingertoppen över den nötta kanten.\n\n– Kan någon annan ta min plats?\n\n{{contact}} ser på honom en stund innan hon svarar.\n\n– Någon som lärt sig arbetet. Men det blir fortfarande någon som måste stå här.\n\nHon vänder sig till er och erbjuder sig att visa vad som krävs för en återställning. Sedan frågar hon om ni kan hjälpa dem som vill leva utanför edshuset att finna arbete, mat och skydd.",
    "situation": "{{contact}} och kollegerna kan oberoende beskriva sitt gemensamma beslut. Tomma stationer stödjer deras berättelser men bevisar inte ensamma avsikten. {{elin}}s erfarenheter belägger belastningen. Återställning kräver en fulltalig utbildad grupp och faktiskt återupptaget arbete; den gamla ärftliga bindningen återkommer. Om {{contact}} förs bort kan kollegerna undervisa, men säker återställning fördröjs.",
    "clues": "De tomma stationerna visar var tjänsten utfördes. Oberoende berättelser från flera väktare stödjer att de medvetet lämnade arbetet. {{elin}}s långvariga vård och de synliga skadorna visar arbetets pris.",
    "waiting": "Källan anger ingen särskild tidsutlöst följd här. Om {{contact}} förs bort kan kollegerna fortfarande undervisa, men återställning blir svårare att ordna säkert.",
    "paths": [
      {
        "text": "Undersök tjänsten genom stationerna och väktarnas oberoende berättelser (DEL 5: **Undersöka väktartjänsten**)",
        "routeTitle": "Undersöka väktartjänsten",
        "routeGoal": "Undersöker arbetsrummen och hör väktare för att förstå hur tjänsten fungerade, vad en återställning kräver och varför väktarna lämnade den.",
        "check": "Jämför flera väktares oberoende berättelser med de tomma stationerna och {{contact}}s demonstration av rutinerna.",
        "success": "Rollpersonerna kan förstå kraven på en fulltalig utbildad grupp och att den gamla bindningen återkommer vid återställning.",
        "failure": "Tomma stationer ensamma bevisar inte avsikt; rollpersonerna kan söka vittnen i sjukstugan, hembyarna eller bland tidigare arbetskamrater."
      },
      {
        "text": "hjälp väktarfamiljerna med försörjning och skydd (DEL 5: **Skydda väktarna**).",
        "routeTitle": "Skydda väktarna",
        "routeGoal": "Skyddar sjuka väktare och familjer från att föras tillbaka och hjälper dem att finna bostad, frivilligt arbete och mat.",
        "check": "Få befälet att godta {{elin}}s bedömning av vilka som inte klarar ett arbetspass, eller ordna en trygg flytt med familjernas hjälp. Kontrollera att mottagarnas bostäder och arbete verkligen finns och att de berörda själva godtar dem.",
        "success": "De väktare eller familjer som själva väljer att lämna får vård, skydd och ett verkligt mottagande. Lokal tvångsåterställning kan hindras så länge skyddet består.",
        "failure": "Några förs tillbaka eller mottagandet visar sig inte hålla; andra kan fortfarande få hjälp. Om förvaltaren vägrar kan familjer söka skydd hos {{elin}} och rollpersonerna vända sig till {{authority}}."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "C5",
    "stage": "middle",
    "title": "Vattnet som inte räcker",
    "place": "Huvudlucka och öppen sidolucka vid fördelningsverket; odlarna och kvarnfolket väntar på var sin sida. Se DEL 1.4, Fördelningsverket och bevattningsrännorna.",
    "short": "{{expert}} visar huvudluckans slitna trä och järnbeslag. Vatten går samtidigt genom den öppna sidoluckan till kvarnarna.\n\n– Vi kan fördela flödet, men det räcker inte till full malning och full bevattning samtidigt. Huvudluckan behöver nytt virke och järn. Mina arbetare måste få arbeta i fred.\n\nPå ena sidan väntar odlarna, på den andra kvarnfolket. {{expert}} ber er skaffa material och skydd eller få grupperna att enas om tillfälliga driftperioder och matleveranser.",
    "long": "Vattnet slår mot huvudluckan med ett ihåligt dån. {{expert}} böjer sig över räcket och visar var träet slitits kring järnbeslagen. Han ropar åt en hantverkare att hålla undan verktygslådan från stänket. Genom den öppna sidoluckan löper strömmen vidare mot kvarnarna.\n\n– Vi kan fördela flödet, säger han. Men det räcker inte till full malning och full bevattning samtidigt.\n\nHan stryker handen över det slitna träet.\n\n– Nytt virke här. Järn till beslagen. Och folk som får arbeta i fred.\n\nEn kvarnarbetare står med mössan i handen och ser mot hjulen. En odlare har jord ända upp på knäna. De väntar båda på att {{expert}} ska säga vem som måste avstå. Han tittar på dem i tur och ordning.\n\n– När kvarnen står måste någon ordna mjöl. När odlingen står måste någon ersätta det som går förlorat. Jag kan flytta vattnet, men jag kan inte trolla fram mer.\n\nHantverkarna lägger fram sina verktyg på torra brädor. {{expert}} ber er hjälpa till att skaffa virke, järn och skydd för reparationen, eller få odlarna och kvarnfolket att enas om tillfälliga driftperioder och matleveranser. Vattnet fortsätter slå mot luckan medan de väntar på svar.",
    "situation": "{{expert}} kan ange vilket virke och vilka beslag som behövs. Material kan hämtas genom handel mellan rikena; {{authority}} kan ordna vakter och spannmålsersättning. Visa honom den slitna luckan och låt {{expert}} förklara hur mycket vatten en reparation kan fördela. Om {{authority}} godtar detta som försörjningsväg kan han avdela resurser utan att kräva återställda eder. Tillfällig växeldrift är möjlig innan reparationen är klar, inom verkets faktiska begränsningar. Mindre rännor och handkvarnar ger begränsad reservkapacitet. En återställd ed reparerar inte luckan.",
    "clues": "Slitet trä och järnbeslag visar att huvudluckan behöver reparation; den öppna sidoluckan leder vatten till kvarnarna medan odlingarna får för lite. {{expert}} kan visa vad reparationen faktiskt åstadkommer.",
    "waiting": "Källan anger ingen separat tidsutlöst händelse i scenen. Väntan minskar skörden; vid misslyckande går skörd eller malning förlorad. Mindre rännor och handkvarnar ger begränsad reserv.",
    "paths": [
      {
        "text": "Ordna material och arbetsfred för reparationen (DEL 5: **Reparera fördelningsverket**)",
        "routeTitle": "Reparera fördelningsverket",
        "routeGoal": "Säkrar virke, järn, arbetsfolk och arbetsfred så att {{expert}} kan reparera huvudluckan och förbättra den fysiska vattenfördelningen.",
        "check": "{{expert}} bekräftar att reparationen fungerar; berörda företrädare måste också enas om och hålla en fördelning av det vatten som faktiskt finns.",
        "success": "Luckan fungerar och kan fördela flödet inom sina fysiska gränser. Reparation ensam löser inte motsättningen mellan full malning och full bevattning.",
        "failure": "En del av skörden eller malningen går förlorad. Mindre rännor och handkvarnar räddar delar av försörjningen, men konflikten kvarstår."
      },
      {
        "text": "förhandla om växeldrift, mat och ersättning (DEL 5: **Förhandla om vattenfördelning**).",
        "routeTitle": "Förhandla om vattenfördelning",
        "routeGoal": "Får odlare och kvarnfolk att enas om driftperioder eller en prioritering som håller inom verkets faktiska kapacitet.",
        "check": "Säkra accepterad fördelning och faktisk ersättning för förlorad produktion; företrädarna behöver kunna få sina grupper att följa villkoren utan förbannelse.",
        "success": "En fungerande fördelning och verklig ersättning gör att båda grupperna kan acceptera uppehåll och fortsätta arbeta tillsammans.",
        "failure": "Skörd eller malning går förlorad och konflikten kvarstår; mindre rännor och handkvarnar kan rädda en del."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "C6",
    "stage": "middle",
    "title": "De som erbjuder sig",
    "place": "Väktarfamiljernas bostäder, en spannmålskärra och {{authority}}. {{contact}}, {{tomas}} och vuxna väktare kan uttrycka skilda val.",
    "short": "{{authority}} står framför väktarfamiljerna med säckar spannmål bakom sig.\n\n– Återgår tillräckligt många i tjänst får era familjer mat.\n\nNågra vuxna anmäler sig. Andra protesterar. {{tomas}} tar ett steg fram, men {{contact}} påminner honom om att han ännu inte är färdigutbildad.\n\nEn väktare frågar om hennes barn får äta även om hon ångrar sig. {{authority}} väntar med svaret. Familjerna ber er hjälpa dem att ordna mat oberoende av tjänsten, eller att undersöka vad de villiga måste lära sig och vilka risker de tar.",
    "long": "Spannmålssäckarna står på en kärra framför bostäderna. {{authority}} låter en av sina följeslagare lossa repet kring den översta säcken. Några barn kommer närmare, men deras föräldrar håller dem tillbaka.\n\n– Återgår tillräckligt många i tjänst får era familjer mat, säger {{authority}}.\n\nEn vuxen väktare räcker upp handen. En annan följer hennes exempel. En man längre bak säger att de inte lämnade arbetsrummen för att sälja sig tillbaka så snart förråden tog slut.\n\n{{tomas}} går fram ett steg.\n\n– Jag kan hjälpa till.\n\n– Du är inte färdigutbildad, säger {{contact}}.\n\nHan öppnar munnen för att svara, men en väktare bredvid honom hinner före.\n\n– Om jag säger ja nu och ångrar mig i morgon, får mina barn äta ändå?\n\n{{authority}} ser mot kärran. Hans följeslagare håller fortfarande i det lossade repet. Ingen säger något på en stund.\n\nEn kvinna ber er hjälpa familjerna att få mat utan att behöva lova tjänst. En av dem som räckt upp handen vill i stället att ni hjälper de villiga att undersöka vilken utbildning som behövs och vad arbetet kommer att kosta dem. {{tomas}} står kvar bredvid henne. {{contact}} har inte försökt dra honom därifrån.",
    "situation": "{{authority}} har mandat att ordna mat även som del av en annan uppgörelse. Rollpersonerna kan be {{expert}} visa {{authority}} en möjlig växeldrift och begära att spannmålet delas ut för att hålla arbetarna och familjerna vid liv medan den prövas. Om {{authority}} vägrar kan byarnas förråd och handel ge en mindre, tillfällig försörjning. Oberoende försörjning gör det möjligt att pröva samtycket utan akut hunger. Vuxna kan dra sig ur innan återbindningen. {{tomas}} kan inte ersätta en utbildad väktare utan utbildning.",
    "clues": "Vuxna erbjudanden och frågor visar att samtycke måste kunna prövas individuellt. {{tomas}} är ännu inte färdigutbildad. Oberoende matförsörjning kan skilja ett fritt val från ett val under akut hunger.",
    "waiting": "Erbjudandet om tjänst blir mer lockande; väntan ändrar inte magins villkor.",
    "paths": [
      {
        "text": "Ordna mat åt familjerna utan krav på tjänst (DEL 5: **Försörja väktarfamiljerna**)",
        "routeTitle": "Försörja väktarfamiljerna",
        "routeGoal": "Ordnar mat till väktare och familjer utan att deras försörjning görs beroende av ett löfte om tjänst.",
        "check": "Få spannmål eller annan tillfällig försörjning utdelad medan en praktisk lösning prövas.",
        "success": "Familjer och arbetare får mat oberoende av tjänsten, vilket gör det möjligt att pröva samtycke utan akut hunger.",
        "failure": "Tillgången till mat är fortfarande osäker och erbjudandet om återgång blir mer lockande."
      },
      {
        "text": "undersök utbildningskrav och tjänstens kostnader med de vuxna som själva vill veta mer (DEL 5: **Pröva frivillig återgång**).",
        "routeTitle": "Pröva frivillig återgång",
        "routeGoal": "Hjälper vuxna som själva överväger tjänsten att undersöka vilken utbildning som krävs och vad arbetet kommer att kosta dem.",
        "check": "Säkerställ att deras val är uttryckligt och frivilligt och att de förstår tjänstens utbildningskrav, belastning och ärftliga följd innan de återbinder sig.",
        "success": "De vuxna kan göra ett informerat eget val. Om de sedan faktiskt återupptar tjänsten gäller **Återställa väktartjänsten**.",
        "failure": "Om utbildning, kostnad eller frivillighet inte kan klarläggas sker ingen giltig återgång genom detta beslut; praktisk samverkan kvarstår."
      }
    ],
    "afterplay": ""
  },
  {
    "code": "C7",
    "stage": "finale",
    "title": "Den återvändande bördan",
    "place": "Edshusets arbetsrum och öppna dörrar; en fulltalig utbildad grupp väntar på gården. {{authority}} erbjuder mat och skydd, anhöriga står vid dörren.",
    "short": "Vid edshuset väntar en fulltalig grupp utbildade väktare. {{authority}} erbjuder mat och skydd om de återupptar tjänsten. Vid dörren står deras anhöriga.\n\n– När eden återvänder blir också våra barn bundna, säger en av dem.\n\nEn väktare böjer sig ned för att ta avsked av sitt barn. {{contact}} ser mot arbetsrummen.\n\n– De kan återställa freden om de får komma in och arbeta. Men luckan i floden blir inte hel för det.\n\n{{authority}} ber er säkra tillträdet. Anhöriga ber er skydda dem som vill lämna och hjälpa dem att finna annan försörjning.",
    "long": "Dörrarna till edshuset står öppna. På gården väntar en fulltalig grupp utbildade väktare. Några har tagit på sig sina gamla arbetskläder. {{authority}} står vid trappan med sina följeslagare och lovar mat och skydd åt dem som återupptar tjänsten.\n\nEn väktare sitter på huk framför sitt barn. Hon knyter om snöret på barnets sko, fast knuten redan håller. Barnet frågar när hon kommer hem. Hon svarar att det får vänta hos sin far och reser sig.\n\n– När eden återvänder blir också våra barn bundna, säger en av de anhöriga vid dörren.\n\nVäktaren stannar med handen på dörrposten. {{contact}} står ett stycke därifrån.\n\n– De kan återställa freden om de får komma in och arbeta, säger hon. Men luckan i floden blir inte hel för det.\n\n{{authority}} vänder sig till er. Han vill att ni säkrar tillträdet till arbetsrummen så att tjänsten kan återupptas. Från de anhöriga kommer en annan vädjan: skydda dem som vill gå härifrån och hjälp dem att finna mat och arbete på annat håll.\n\nBarnet vid trappan har börjat pilla på den nyknutna skon. Väktaren står ännu med handen mot dörrposten.",
    "situation": "Använd scenen när en fulltalig utbildad grupp faktiskt kan samlas; annars behöver gruppen sökas eller en annan väg väljas. Återställning kräver tillträde och återupptagen tjänst. Den återinför gamla vattenregler, fredseder och ärftlig tjänst, men inte en fungerande huvudlucka. Om någon lämnar så att gruppen blir ofullständig förblir magin avbruten. Praktisk samverkan och skyddad flytt kan fortfarande genomföras. Scenen fastslår inte att väktarna går in.",
    "clues": "",
    "waiting": "",
    "paths": [
      {
        "text": "Skaffa en fulltalig utbildad grupp och återuppta tjänsten (DEL 5: **Återställa väktartjänsten**)",
        "routeTitle": "Återställa väktartjänsten",
        "routeGoal": "Hjälper en fulltalig, utbildad grupp att återuppta stationstjänsten så att den gamla förbindelsen börjar verka igen.",
        "check": "Skaffa tillträde, samla en fulltalig utbildad grupp och få den att faktiskt återuppta arbetet.",
        "success": "Tjänsten återupptas; gamla vattenregler och fredseder börjar verka, men också den ärftliga tjänsten och belastningen återkommer.",
        "failure": "Om gruppen är ofullständig eller saknar utbildning förblir förbindelsen bruten. Praktisk samverkan och skyddad flytt kan ändå genomföras."
      },
      {
        "text": "skydda dem som väljer att lämna och ordna annat boende och försörjning (DEL 5: **Skydda väktarna**).",
        "routeTitle": "Skydda väktarna",
        "routeGoal": "Skyddar sjuka väktare och familjer från att föras tillbaka och hjälper dem att finna bostad, frivilligt arbete och mat.",
        "check": "Få befälet att godta {{elin}}s bedömning av vilka som inte klarar ett arbetspass, eller ordna en trygg flytt med familjernas hjälp. Kontrollera att mottagarnas bostäder och arbete verkligen finns och att de berörda själva godtar dem.",
        "success": "De väktare eller familjer som själva väljer att lämna får vård, skydd och ett verkligt mottagande. Lokal tvångsåterställning kan hindras så länge skyddet består.",
        "failure": "Några förs tillbaka eller mottagandet visar sig inte hålla; andra kan fortfarande få hjälp. Om förvaltaren vägrar kan familjer söka skydd hos {{elin}} och rollpersonerna vända sig till {{authority}}."
      }
    ],
    "afterplay": "Om gruppen faktiskt återupptar tjänsten och gamla eder börjar verka, se DEL 9: **Återställda eder**. Om familjerna skyddas men den regionala vattenkonflikten fortsätter, se **Befriade väktare utan regional uppgörelse**."
  },
  {
    "code": "C8",
    "stage": "finale",
    "title": "Flodens nya rytm",
    "place": "Fördelningsverket med {{expert}}s hantverkare, transportörer, odlare och kvarnfolk. Material och arbetsfred krävs för reparation; vatten räcker inte till full malning och full bevattning samtidigt.",
    "short": "{{expert}} väntar vid fördelningsverket med sitt arbetslag. Virke och järn kan levereras om transportörerna får mat och skydd. Odlarna kräver vatten till sina fåror, kvarnfolket till sina hjul.\n\n– Vi kan reparera luckan och växla mellan dem, säger {{expert}}. Eller ge odlingen företräde och ordna malning på annat håll. Men de som måste vänta behöver ersättning.\n\nFöreträdarna ser mot er. Hantverkarna väntar på besked om arbetet.",
    "long": "{{expert}} har lagt sina verktyg på en bänk vid fördelningsverket. Hantverkarna står samlade kring honom. På vägen väntar transportörer som kan föra dit virke och järn, förutsatt att de får mat och skydd under arbetet.\n\nEn odlare håller fram en handfull jord från sin åker. Kvarnfolkets företrädare har mjöl i sömmarna på sin rock. De talar i munnen på varandra om vatten till fårorna och vatten till hjulen. {{expert}} låter dem tala färdigt.\n\n– Vi kan reparera luckan och växla mellan er. Eller ge odlingen företräde och ordna malning på annat håll. Men de som måste vänta behöver ersättning.\n\nKvarnmannen gnider bort mjölet från ärmen.\n\n– Mina arbetare måste äta även de dagar stenen står.\n\nOdlaren öppnar handen. Jorden faller mellan fingrarna.\n\n– Och vi kan inte vänta tills allt det här är damm.\n\nEn hantverkare lyfter ett verktyg från bänken, prövar dess tyngd och lägger ned det igen. {{expert}} ber er ordna leveranserna och arbetsfreden, och hjälpa företrädarna att finna en fördelning som de faktiskt kan hålla. Bakom dem rinner floden vidare. Det finns arbete nog för alla händer som vill hjälpa till.",
    "situation": "Framgång kräver fungerande lucka, accepterad fördelning och faktisk ersättning för förlorad produktion. {{expert}} kan bekräfta att arbetet fungerar; företrädarna måste säkra efterlevnaden. Ersättningsmalning och spannmålsleveranser kan göra prioriterad bevattning möjlig. Vid misslyckande räddar mindre rännor och handkvarnar delar av försörjningen, men skörden minskar och konflikten kvarstår. Ingen magisk återbindning krävs.",
    "clues": "",
    "waiting": "",
    "paths": [
      {
        "text": "Reparera luckan och säkra arbetsfred (DEL 5: **Reparera fördelningsverket**)",
        "routeTitle": "Reparera fördelningsverket",
        "routeGoal": "Säkrar virke, järn, arbetsfolk och arbetsfred så att {{expert}} kan reparera huvudluckan och förbättra den fysiska vattenfördelningen.",
        "check": "{{expert}} bekräftar att reparationen fungerar; berörda företrädare måste också enas om och hålla en fördelning av det vatten som faktiskt finns.",
        "success": "Luckan fungerar och kan fördela flödet inom sina fysiska gränser. Reparation ensam löser inte motsättningen mellan full malning och full bevattning.",
        "failure": "En del av skörden eller malningen går förlorad. Mindre rännor och handkvarnar räddar delar av försörjningen, men konflikten kvarstår."
      },
      {
        "text": "enas om växeldrift eller prioritering med verklig ersättning (DEL 5: **Förhandla om vattenfördelning**).",
        "routeTitle": "Förhandla om vattenfördelning",
        "routeGoal": "Får odlare och kvarnfolk att enas om driftperioder eller en prioritering som håller inom verkets faktiska kapacitet.",
        "check": "Säkra accepterad fördelning och faktisk ersättning för förlorad produktion; företrädarna behöver kunna få sina grupper att följa villkoren utan förbannelse.",
        "success": "En fungerande fördelning och verklig ersättning gör att båda grupperna kan acceptera uppehåll och fortsätta arbeta tillsammans.",
        "failure": "Skörd eller malning går förlorad och konflikten kvarstår; mindre rännor och handkvarnar kan rädda en del."
      }
    ],
    "afterplay": "Om människor får en fungerande fördelning och de väntande grupperna ersätts, se DEL 9: **Frivillig samverkan**. Om endast delar av vatten eller malning räddas, se **Delvis framgång**."
  },
  {
    "code": "C9",
    "stage": "finale",
    "title": "Ett hem utanför eden",
    "place": "Gården utanför edshuset, vägen förbi {{authority}}s eskort och de bostäder som byföreträdarna erbjuder. Familjerna själva avgör om de tar emot bostad och arbete.",
    "short": "Väktarfamiljerna har samlat sina tillhörigheter vid edshuset. Företrädare för byarna erbjuder bostäder och arbete mot frivillig hjälp med flodens skötsel. {{authority}}s eskort står vid vägen och vill föra väktarna tillbaka.\n\n– Vi kan lära er vad vi kan, säger {{contact}}. Men våra barn ska få gå när de vill.\n\n{{tomas}} håller i en packad kista. Familjerna ber er skydda flytten och säkra mottagandet, eller få {{authority}} att offentligt erkänna deras rätt att lämna tjänsten i utbyte mot praktisk undervisning.",
    "long": "På gården utanför edshuset står familjernas kistor i en oregelbunden rad. Någon har bundit fast en gryta ovanpå en packning. Ett barn bär en kudde under armen. {{tomas}} håller i handtaget på en kista medan {{contact}} talar med företrädare för byarna.\n\n– Vi har rum åt er, säger en av dem. Och arbete. Hjälp oss med det ni kan om flodens skötsel, om ni vill.\n\n{{contact}} nickar.\n\n– Vi kan lära er vad vi kan. Men våra barn ska få gå när de vill.\n\nVid vägen väntar {{authority}}s eskort. Befälet säger att väktarna ska tillbaka till edshuset. En av byföreträdarna tar ett steg åt sidan för att släppa fram familjerna, men ingen börjar gå.\n\n{{tomas}} ser ned på kistan. Han byter grepp.\n\n– Var ska vi ställa den när vi kommer fram?\n\n– Det finns plats, svarar byföreträdaren.\n\nFamiljerna ber er hjälpa dem förbi eskorten och se till att bostäderna och arbetet verkligen finns när de kommer fram. {{contact}} vill också veta om ni kan få {{authority}} att offentligt erkänna deras rätt att lämna tjänsten i utbyte mot praktisk undervisning. Hon står kvar vid sin son medan de väntar på ert svar.",
    "situation": "Byföreträdarna kan visa vilka hus som står till förfogande och vilka hushåll som erbjuder arbete. Följ familjerna dit och låt dem själva godta eller avböja. {{authority}} kan förmås dra tillbaka eskorten om han får en trovärdig försörjningslösning genom {{expert}}s arbete och frivillig undervisning. Mottagandet måste vara verkligt och uthålligt; byarna kan behöva mat eller annan ersättning. Väktarna väljer själva var de vill bo och vilket arbete de vill utföra. Framgång hindrar lokal tvångsåterställning så länge familjerna skyddas, men löser inte vattenkonflikten. Om några återförs kan andra ändå nå trygghet.",
    "clues": "",
    "waiting": "",
    "paths": [
      {
        "text": "Skydda flytten och kontrollera att bostäder och arbete finns (DEL 5: **Skydda väktarna**)",
        "routeTitle": "Skydda väktarna",
        "routeGoal": "Skyddar sjuka väktare och familjer från att föras tillbaka och hjälper dem att finna bostad, frivilligt arbete och mat.",
        "check": "Få befälet att godta {{elin}}s bedömning av vilka som inte klarar ett arbetspass, eller ordna en trygg flytt med familjernas hjälp. Kontrollera att mottagarnas bostäder och arbete verkligen finns och att de berörda själva godtar dem.",
        "success": "De väktare eller familjer som själva väljer att lämna får vård, skydd och ett verkligt mottagande. Lokal tvångsåterställning kan hindras så länge skyddet består.",
        "failure": "Några förs tillbaka eller mottagandet visar sig inte hålla; andra kan fortfarande få hjälp. Om förvaltaren vägrar kan familjer söka skydd hos {{elin}} och rollpersonerna vända sig till {{authority}}."
      },
      {
        "text": "få {{authority}} att erkänna deras rätt att lämna mot frivillig undervisning och trovärdig försörjning (DEL 5: **Förhandla om frivillig undervisning**).",
        "routeTitle": "Förhandla om frivillig undervisning",
        "routeGoal": "Får {{authority}} att offentligt erkänna väktarfamiljernas rätt att lämna tjänsten i utbyte mot praktisk undervisning som de frivilligt erbjuder.",
        "check": "Visa en trovärdig försörjningslösning genom {{expert}}s arbete och undervisning, samt säkra att mottagande byar verkligen kan erbjuda bostad och arbete.",
        "success": "{{authority}} drar tillbaka eskorten och familjerna får lämna tjänsten; undervisningen förblir frivillig.",
        "failure": "Om {{authority}} inte erkänner rätten kan flytten ändå skyddas, men återförandehotet och försörjningsfrågan består."
      }
    ],
    "afterplay": "Om familjerna finner tryggt boende och frivilligt arbete men vattenkonflikten kvarstår, se DEL 9: **Befriade väktare utan regional uppgörelse**. Om några men inte alla familjer når trygghet, se **Delvis framgång**."
  }
];
