function capitalizeExpert(text) { return text[0].toLocaleUpperCase("sv") + text.slice(1); }
function namedSkill(d) { return capitalizeExpert(d.expert) + " " + d.skill.replace(/^\S+ /u, ""); }
const stories = [
  {
    title:"Klockan under glaciären",
    short:"Isen vid kvarnen spricker. Under ytan lyser en klocka på åns botten. När den slår rör sig vattnet uppför sluttningen, och en spricka öppnar sig i glaciären. En flicka pekar på den: ”Den slår igen snart. Vad gör vi?”",
    long:"Isen vid kvarnen spricker med ett ljud som avlägsen åska. Mjölnaren släpper säcken han bär; under den genomskinliga isen lyser en klocka, fastfrusen på botten av ån. När den slår en gång rör sig vattnet uppför sluttningen. Snön rasar från taken och hundarna börjar yla mot glaciären. En flicka vid strandkanten pekar på en spricka som vidgas för varje klockslag. ”Den slår igen snart. Vad gör vi?”",
    facts:{
      crisis:"Klockan håller tillbaka en iskall underström som annars skulle frysa dalens källor.", consequence:"Nu når den frusna strömmen byarnas brunnar. Om ingenting förändras står dalen utan dricksvatten innan nästa fullmåne.", horizon:"Om klockkammaren brister i vårfloden sveper smältvattnet genom dalens gårdar och fyller brunnarna med isvatten. Även de som hinner undan står då utan en säker väg tillbaka till sina hem.",
      cause:"Väktaren Ismor sitter fastkedjad i glaciärens klockkammare och håller underströmmen stilla.", proof:"Klockans sprickor visar att kedjan håller på att brista.", price:"Befriar rollpersonerna Ismor kan hon hejda strömmen, men glaciären smälter då i en väldig vårflod.",
      method:"Den gamla avledningsrännan kan leda smältvattnet förbi byarna.", limit:"Rännan går genom tre gårdar som måste utrymmas innan klockan slår nästa gång.",
      expert:"Klockgjutaren Nera", skill:"Hon kan läsa sprickornas mönster och räkna ut hur lång tid som återstår.", assignment:"Hon behöver hjälp att undersöka klockan och välja var avledningsrännan ska öppnas.",
      enemy:"Isväktarna vill krossa klockan och låta floden rena dalen från bosättare.", refuge:"En övergiven gruvstuga ovanför trädgränsen kan ge skydd, men den enda vägen dit går över glaciären."
    }
  },
  {
    title:"Den svarta sådden",
    short:"På torget rinner svarta frön ur en säck och gror mellan stenarna. Tunna rötter söker sig mot brunnen. Bönderna håller hårt om sina säckar: om de sår det svarta utsädet svälter de, men utan sådd väntar samma hunger.",
    long:"På torget öppnar bonden en säck med utsäde och svarta frön rinner ut mellan hennes fingrar. De börjar gro innan de når marken. Tunna rötter slingrar sig runt stenläggningen och söker sig mot brunnens lock. Runt omkring står bönder med sina säckar, men ingen vågar öppna dem. En gammal kvinna trampar på en grodd; den spricker och fyller luften med doften av jord efter regn. ”Om vi sår det här svälter vi. Om vi inte sår svälter vi också.”",
    facts:{
      crisis:"En främmande växtsjukdom går från utsäde till utsäde.", consequence:"Om den når nästa skörd förlorar hela låglandet sin mat.", horizon:"Om sjukdomen får fäste i nästa sådd bär framtida skördar hungerroten vidare. Byarna måste då antingen bränna sina åkrar eller riskera att äta den svarta säden.",
      cause:"Jordmodern Varda är bunden under den första sädesladan och håller en uråldrig hungerrot instängd.", proof:"Säden gror svart eftersom Vardas band håller på att ge vika.", price:"Befrias Varda kan hon bränna bort sjukdomen, men hennes rötter växer då genom åkrar, vägar och hus.",
      method:"Sjukdomen kan lockas till en tom kungsgård och brännas där.", limit:"För att samla den måste någon bära det smittade utsädet genom byarna.",
      expert:"Fröväktaren Oda", skill:"Hon känner igen vilka sädeskorn som ännu går att rädda och kan skilja sjukdomens första tecken från vanligt mögel.", assignment:"Hon behöver se utsädet från flera gårdar innan hon kan peka ut var spridningen började.",
      enemy:"Såddens brödraskap säljer redan ”renat” utsäde och vill hindra folk från att undersöka säckarna.", refuge:"Ett gammalt växthus vid klostret håller sjukdomen borta från marken, men glasväggarna börjar bukta av rötter."
    }
  },
  {
    title:"Vägen där namnen försvinner",
    short:"Ett begravningsfölje stannar på bergsvägen. En gammal hjälm på kistan ropar ett namn, och en bärares skugga kliver ur ledet och går uppför passet. Bokstäverna bleknar på gravstenen intill. I dimman rör sig fanor fast vinden står stilla.",
    long:"Begravningsföljet stannar mitt på bergsvägen. På kistan ligger en gammal krigshjälm som ingen känner igen, men från hjälmens visir hörs någon ropa ett namn. En av bärarna svarar, och hans egen skugga kliver ur ledet och fortsätter uppför vägen. På gravstenen vid vägkanten har bokstäverna börjat blekna. Längre upp syns ett fält av fanor röra sig i dimman, fast vinden står stilla. Den döda fanbäraren vänder sig mot er. ”Minns ni vem jag var?”",
    facts:{
      crisis:"En gammal väg öppnar sig mellan gravarna och bergspasset.", consequence:"De döda soldater som går längs den tar med sig namn från levande och döda. Om vägen når dalens minneshall kommer ingen längre att veta vilka som måste begravas.", horizon:"När minneshallens namn är borta kan de döda inte längre skilja sina gravar från de levandes hus. Hären fortsätter då sin marsch genom dalen utan att någon kan kalla soldaterna tillbaka vid namn.",
      cause:"Gränsväktaren Edrik är bunden vid passet och håller en död armé på andra sidan.", proof:"Gravarnas bortnötta namn visar att hans kraft försvagas.", price:"Befrias Edrik kan han leda soldaterna hem, men då måste någon öppna vägen genom dalen och låta hären passera.",
      method:"De förlorade namnen kan återställas genom vittnesmål från släkter som ännu minns de döda.", limit:"Några av släkterna har lämnat dalen, och vägen dit har redan börjat försvinna.",
      expert:"Gravristaren Sella", skill:"Hon kan hitta namn som dolts under mossan och läsa äldre gravskrift.", assignment:"Hon behöver de levandes hjälp för att avgöra vilka namn som saknas.",
      enemy:"Hertigens härförare vill öppna passet och ta den döda armén i sin tjänst.", refuge:"Ett gammalt signaltorn kan ge skydd och utsikt över vägen, men dess klocka kallar på de döda när den ringer."
    }
  },
  {
    title:"Staden i spegelsjön",
    short:"En fiskare hittar en silvernyckel i nätet. På stranden håller en pojke upp en likadan, men hans kläder är genomblöta och han bär ett främmande ärr. Under sjön syns hustak och människor på gator där det borde finnas sjöbotten.",
    long:"Fiskaren drar upp nätet och hittar en liten silvernyckel bland abborrarna. På stranden står en pojke och håller upp samma nyckel; hans kläder är genomblöta och han har ett ärr som den verklige pojken saknar. Då bryts sjöns spegelblanka yta av ringar som drar ihop sig mot sjöns mitt. Under vattnet syns hustak, kyrktorn och människor som går över en gata där det borde finnas sjöbotten. En kvinna i vattnet lägger handflatan mot ytan. ”Släpp in mig innan staden sjunker.”",
    facts:{
      crisis:"En spegelvänd stad stiger långsamt ur sjön.", consequence:"Dess invånare tar sig in genom brunnar och vattenspeglar och börjar ta de levandes plats i husen på land.", horizon:"Om spegelstaden når strandlinjen kan dess invånare ta de levandes platser medan den verkliga staden sjunker under sjön. Den som blir kvar på fel sida förlorar också vägen hem.",
      cause:"Månsystern Elian är bunden under sjön och håller den speglade staden på andra sidan vattenytan.", proof:"Allt oftare hittas två likadana föremål, ett från vardera staden. Gränsen mellan dem håller på att ge vika.", price:"Befrias Elian kan hon stänga spegelvägen, men den uppstigande staden kommer då att sjunka – med alla som ännu är kvar där.",
      method:"En gammal fyr kan kasta ljus genom sjön och visa var spegelstaden möter den verkliga stranden.", limit:"Fyren måste tändas från sin översvämmade källare.",
      expert:"Glasfiskaren Tovan", skill:"Han kan se skillnad på en verklig spegelbild och en öppning till staden.", assignment:"Han kan visa var gränsen är tunnast, men hans spegelvända syster är fortfarande där nere.",
      enemy:"Spegelarkivarien samlar in de dubbelföremålen för att göra gränsen permanent.", refuge:"En husbåt med mat och torra filtar kan gömma rollpersonerna, men dess speglar visar ibland människor som inte finns ombord."
    }
  },
  {
    title:"Borgen i den stilla stormen",
    short:"Seglen hänger slaka i hamnen, men vågorna slår mot kajen som om stormen redan var här. En borg på berget står omsluten av orörliga moln. Blixtarna lyser gång på gång på samma ställe. En kvinna slår en kopparskål mot stenarna: ”Innan natten blir havet en grav.”",
    long:"Seglen hänger slaka över hamnen, men vågorna slår mot kajen som om stormen redan var här. En fiskebåt driver sidledes utan att vinden rör dess flagga. Uppe på berget står en borg omgiven av moln som inte rör sig; blixtarna lyser inne i molnen, gång på gång på samma ställe. På kajen slår en gammal kvinna en kopparskål mot stenarna. Varje slag får båtarna att rycka till. ”Vinden har fastnat där uppe. Innan natten blir havet en grav.”",
    facts:{
      crisis:"Vindarna har upphört längs kusten.", consequence:"Skeppen kan inte lämna hamnen, fiskebyarna får snart slut på mat och stormmolnen vid borgen mörknar och blixtarna kommer tätare.", horizon:"Om stormen brister över kusten slår blixtar och vågor ut hamnarna innan skeppen hinner lämna dem. När stormen väl dragit in över land återstår inga säkra hamnar längs kusten.",
      cause:"Stormväktaren Avar sitter bunden i borgens torn och håller en stormande jätte instängd i molnen.", proof:"Blixtarna slår gång på gång mot samma tornspira, ett tecken på att tornet snart inte längre kan hålla jätten kvar.", price:"Befrias Avar kan han återställa vindarna, men jätten kan följa med stormen ut över kusten.",
      method:"Borgens tre åskledare kan föra stormen ut till havs.", limit:"De måste riktas om från tornet medan blixtarna slår, och en av ledarna är redan bruten.",
      expert:"Skeppsmakaren Rauk", skill:"Han kan laga åskledaren med mastjärn och staglinor.", assignment:"Han måste komma nära tornet för att se var den gamla konstruktionen har gett vika.",
      enemy:"Vindfurstens spejare bevakar borgen och vill fånga stormen i sina kopparsegel.", refuge:"En fyrvaktarstuga på klipporna ger skydd och fri sikt över havet, men åskledarna där drar till sig blixtarna."
    }
  }
];

const adventures = [
{
 site:"kvarnen vid den frusna ån", mission:"öppna avledningsrännan innan Ismor hejdar underströmmen.",goal:"öppna avledningsrännan och leda vårfloden förbi gårdarna innan Ismor hejdar underströmmen",reward:"Nera ger gruppen en liten klocka som kan höras genom is och berg.",continuation:"När klockan tystnar svarar en annan klocka från under glaciären.",
 scenes:[
  {title:"Expertens förarbete",place:"kvarnens isränna",color:"amber",read:"Nera lägger örat mot isen och håller sin bronsklocka i båda händerna. När klockan under ån slår spricker isen i en båge runt hennes fötter. Hon ber er hålla undan nyfikna bybor medan hon följer sprickorna mot glaciären. Ett nytt slag får hela rännan att darra.",situation:"Nera måste undersöka sprickorna före nästa klockslag, medan bybor samlas på den tunna isen.",action:"hjälpa Nera läsa sprickorna och hålla folk borta från isrännan",success:"Nera hittar en säker väg till den gamla avledningsrännan och räknar ut när klockan slår igen.",failure:"Isen brister. Nera räddas, men bronsklockan sjunker ned i rännan och nästa undersökning blir farligare."},
  {"read":"En karta över dalen ligger uppslagen. Tre gårdar är markerade längs den gamla rännan. Ni har fram till nästa klockslag på er att förklara hur vattnet kan ledas undan.","dispute":"Några vid kvarnen vill slå sönder klockan innan glaciären spricker.","action":"förklara hur rännan leder bort vattnet och vad som behöver göras före nästa slag","success":"Gårdarna får besked om utrymningen och två slädar står redo när arbetet börjar.","failure":"Några från kvarnen går vid gryningen för att krossa klockan. Gruppen får kortare tid att öppna rännan."},
  {title:"Hovslagen från brunnen",place:"brunnen i den nedersta gården",color:"blue",read:"Ett ämbar slår mot stenarna på väg ned. Underifrån svarar hovslag, följda av ett rop på hjälp. En fiskare rycker tag i repet. När ni tittar ned ser ni en häst stå på en stenavsats långt under brunnen; bakom den skymtar en mörk vattenränna och ytterligare hovslag närmar sig.",situation:"Brunnen är förbunden med rännan. Hästen står på en smal avsats medan iskallt vatten stiger runt benen.",action:"säkra repet, få hästen upp och undersöka vart rännan leder",success:"Hästen räddas och gruppen hittar rännans ingång under gården.",failure:"Vattnet stiger och brunnen blir obrukbar. Familjen måste lämna gården utan sina verktyg."},
  {title:"Öppna den gamla rännan",place:"stenrännan mellan de tre gårdarna",color:"green",read:"En låg stenport gapar i sluttningen. Is pressar mot dess kanter, och vatten sipprar ut i tunna strålar. Nera pekar ut en spricka som går genom portens mitt. Bakom er lastar gårdsfolket sina vagnar; framför er väntar en regellucka täckt av rimfrost.",situation:"Luckan måste öppnas och rännan rensas medan gårdarna utryms.",action:"frigöra regeln, leda vattnet förbi husen och se till att ingen blir kvar i fåran",success:"Rännan tar emot den första smältströmmen och gårdarna hinner tömmas.",failure:"En sidogren brister och vatten forsar genom den nedersta gården. Vägen är öppen men familjen förlorar sitt hem."},
  {title:"Isväktarnas vägspärr",place:"gruvstugan ovanför trädgränsen",color:"violet",read:"En röd lykta rör sig mellan granarna vid gruvstugan. När ni kommer närmare ser ni att Isväktarna har spänt en kedja över stigen och ställt oljefat intill gruvans ingång. Deras ledare håller en hammare mot Neras lilla klocka och kräver att ni lämnar den ifrån er.",situation:"Isväktarna vill stoppa utrymningen och förstöra klockan innan avledningsrännan öppnas.",action:"ta er förbi vägspärren, förhandla eller skydda Neras klocka",success:"Gruppen får använda stugan och Isväktarna går med på att vänta tills gårdarna är utrymda.",failure:"Isväktarna sätter eld på stugan. Gruppen måste söka skydd i gruvan medan vägen blockeras."}
 ]
},
{
 site:"torget vid den första sädesladan",mission:"samla det smittade utsädet på kungsgården och bränna det innan sjukdomen når nästa skörd.",goal:"samla det smittade utsädet på kungsgårdens stenplan och bränna det innan hungerroten sprids",reward:"Oda ger gruppen en ask frön som växer i jord som annars inte bär gröda.",continuation:"Ett av de räddade fröna gror utan jord och vänder sina rötter mot norr.",
 scenes:[
  {title:"Expertens förarbete",place:"den första sädesladans förråd",color:"amber",read:"Oda öppnar tre säckar på ett bord täckt av linne. Hon låter säden rinna mellan fingrarna och sorterar ut korn som ser likadana ut men luktar olika. När en svart grodd slår rot genom bordsskivan håller hon fast den med en kniv och ropar efter er.",situation:"Oda behöver jämföra utsäde från flera gårdar innan hon kan spåra spridningen.",action:"hjälpa Oda öppna säckarna säkert och märka vilka partier som ännu går att rädda",success:"Oda hittar gården där sjukdomen började och visar vilken väg säckarna måste ta.",failure:"En säck går sönder och flera korn sprids i förrådet. Ladan måste överges."},
  {"read":"På ett bord står säckar som hålls stängda med rep. Oda lägger proverna bredvid säckarna och visar hur långt en svart rot kan nå på några ögonblick.","dispute":"Flera odlare vill bränna allt utsäde i trakten direkt. Andra hotar att sälja det som ser friskt ut.","action":"visa hur det smittade utsädet kan samlas och vad som krävs för att hålla byarna fria från nya groddar","success":"De drabbade gårdarna märker sina säckar och styr om transporterna till kungsgården.","failure":"Några gårdar börjar bränna sina förråd. Brödraskapet försöker föra bort de säckar som andra ännu vill sälja."},
  {title:"Frön vid brunnen",place:"brunnen på torget",color:"blue",read:"Ett barn släpper ett korn i brunnen och ropar när vattnet börjar bubbla. Svarta trådar stiger mot ytan. Bönderna backar undan med sina säckar medan en tunn rot ringlar sig runt brunnens kedja. Någon ropar att groddarna redan nått den andra sidan av torget.",situation:"Rötterna sprider sig genom brunnen och hotar att nå gårdarnas vattenförråd.",action:"dra upp kedjan, hålla undan folket eller leda roten bort från brunnen",success:"Brunnen stängs innan rötterna når vattenkällan, och gruppen hittar ett spår mot sädesladan.",failure:"Brunnen smittas och byborna måste hämta vatten från klostret. Det tar längre tid att få bort den smittade säden."},
  {title:"Bränn sjukdomen",place:"kungsgårdens stenlagda gård",color:"green",read:"Säckarna ligger i en cirkel på den gamla gårdsplanen. Rötterna kryper ur sömmarna och söker sig mot den övergivna brunnen. Oda väntar med en fackla, men vinden driver rök in mot byn. På gårdsplanens mitt sitter en järnring i luckan till den förseglade kammaren under gården.",situation:"Säckarna måste brännas på stenplanen medan rottrådarna hålls borta från brunnen och byn.",action:"samla säckarna, leda rötterna mot gårdsplanen och tända elden när Oda ger tecken",success:"Elden tar den smittade säden. Varda kan resa sig på den tomma gården utan att hennes rötter växer in under byarnas hus.",failure:"Elden sprider sig till en lada. Branden hejdar de svarta rötterna, men en del av det friska utsädet finns också i ladan."},
  {title:"Brödraskapets säckar",place:"växthuset vid klostret",color:"violet",read:"En rad säckar står bakom växthusets glasväggar. Brödraskapets vakter lastar dem på en kärra, medan rötter slår mot rutorna inifrån jorden. En vakt håller upp ett sigill och säger att utsädet är renat. Oda pekar på de svarta kornen som faller ur en reva i säcken.",situation:"Brödraskapet tänker sälja utsädet innan någon kan bevisa att det är smittat.",action:"stoppa kärran, säkra ett prov eller få vakterna att öppna säckarna inför byborna",success:"Säckarna beslagtas och växthuset blir en säker plats för de frön som går att rädda.",failure:"Kärran kommer undan. Sjukdomen når nästa by och gruppen måste följa transporten."}
 ]
},
{
 site:"begravningsvägen vid passet",mission:"återställa de förlorade namnen innan den döda hären når minneshallen.",goal:"samla de förlorade namnen och återföra dem till gravarna innan den döda hären når minneshallen",reward:"Sella lånar gruppen en gravrist som kan skriva namn även på sten som håller på att försvinna.",continuation:"Ett nytt namn dyker upp på tornets vägg: ett namn som ingen i dalen känner igen.",
 scenes:[
  {title:"Expertens förarbete",place:"gravfältet vid gamla passvägen",color:"amber",read:"Sella har lagt kalkpapper över en rad gravstenar. Där bokstäverna bleknat syns märken efter djupa ristningar, men skuggor rör sig över stenarna när fanorna i passet vänder. Hon räcker er en lista med namn och ber er jämföra den med minnena hos begravningsföljet.",situation:"Sella måste hitta saknade namn innan gravstenarna blir helt blanka.",action:"jämföra gravarnas spår med följeslagarnas minnen och hålla skuggorna borta från stenarna",success:"Gruppen hittar namnen på tre soldater och förstår i vilken ordning de måste återställas.",failure:"En grav blir blank och ett vittne glömmer den döde. Sellas avskrift bevarar ett fragment."},
  {"read":"Sella breder ut sin avskrift över namnen som har bleknat. Medan hon visar er en plats där en hel släkt saknas hör ni marschtakt någonstans bortom samtalet.","dispute":"Några från byarna vill mura igen passet. Sella tror att det skulle fånga de döda bland de levande.","action":"visa vilka namn som saknas och förklara hur Sella tänker kalla de döda tillbaka till passet","success":"Vittnena kommer till minneshallen och registret hålls öppet för gruppen.","failure":"Sten börjar köras till passet. När vägen täpps till söker sig de döda genom gravarna närmare byarna."},
  {title:"Den namnlösa fanbäraren",place:"begravningsvägen vid vägstenen",color:"blue",read:"Fanbäraren står vid vägstenen med hjälmen under armen. När han försöker säga sitt namn hörs bara ett rassel av kedjor. Hans skugga går i förväg längs vägen, stannar vid en grav och pekar mot ett namn som redan börjat blekna. Bakom honom rör sig fanorna närmare.",situation:"En död soldat försöker visa var hans namn finns, medan hans skugga drar honom mot passet.",action:"följa skuggan, läsa gravstenen eller tala med fanbäraren innan han förs bort",success:"Fanbäraren återfår sitt namn och visar en stig till den gamla minneshallen.",failure:"Skuggan försvinner uppför passet. Fanbäraren lämnar kvar hjälmen, där ett namn hörs när den lyfts."},
  {title:"Återför namnen",place:"minneshallen under passmuren",color:"green",read:"Minneshallens stentavlor lutar mot varandra. Vissa namn är ristade två gånger, andra har lämnats som tomma rader. Från sprickan bakom tavlorna hörs marschsteg. Sella håller fram gravristen men varnar för att första namnet måste vara det rätta.",situation:"Namnen måste återställas i rätt ordning innan hären når hallens port.",action:"jämföra avskriften med stentavlorna och rista tillbaka namnen som saknas",success:"Edrik kan kalla de namngivna soldaterna till passet och leda dem bort från byarna.",failure:"Hären följer rösterna in i hallen. Gruppen måste fly med avskriften innan porten hålls öppen."},
  {title:"Hertigens härförare",place:"utsiktsposten nedanför passet",color:"violet",read:"Hertigens härförare står mellan två vagnar med murbruksfat. Han håller en gammal fana över den ena vagnen och lovar soldaterna att den döda hären ska lyda en levande befälhavare. Bakom honom ligger vägen till signaltornet, där familjer redan söker skydd.",situation:"Härföraren vill nå passet före gruppen och tänker använda namnen för att styra de döda.",action:"förhandla, smuggla ut släkterna genom tornets bakväg eller hindra härföraren från att ta fanan",success:"Härföraren tappar stödet från soldaterna och signaltornet blir en trygg plats för vittnena.",failure:"Hans folk tar fanan och marscherar mot passet. Gruppen måste hinna före dem till minneshallen."}
 ]
},
{
 site:"fiskeläget vid spegelsjön",mission:"tända fyren och leda spegelstadens invånare till en säker öppning.",goal:"tända fyren från den översvämmade källaren och leda spegelstadens invånare till en säker öppning innan gränsen sluts",reward:"Tovan ger gruppen en spegellins som visar dolda öppningar i vatten och glas.",continuation:"I den släckta fyrlinsen syns en kust som inte finns på någon karta.",
 scenes:[
  {title:"Expertens förarbete",place:"bryggan vid sjöns djupaste del",color:"amber",read:"Tovan sänker en spegellins mot vattenytan. I glaset syns bryggan från undersidan och en gata som fortsätter in under sjön. Han ber er flytta lyktan en tum åt gången; varje gång ljuset träffar fel plats står en ny person i spegelstaden och tittar upp.",situation:"Tovan måste hitta var gränsen är tunnast utan att öppna en ny passage.",action:"hålla ljuset stilla och hjälpa Tovan följa öppningen över vattenytan",success:"Tovan hittar fyrens riktning och ser en säker väg ned till källaren.",failure:"En spegelbild följer med upp på bryggan och tar en av lyktorna. Nästa försök sker i mörker."},
  {"read":"En silvernyckel som kommit upp ur näten läggs fram bredvid en till, precis likadan. Tovan säger att han kan visa var lyktan ska riktas. Då hörs tre knackningar under närmaste blanka vattenyta.","dispute":"Fiskarna är oense om fyren ska tändas för att släppa ut de instängda eller förstöras för att stoppa öppningen.","action":"visa hur ljuset kan markera en väg och berätta vad som händer med dem som blir kvar","success":"En båt görs klar åt gruppen och frivilliga kan visa var sjön är grundast.","failure":"Några fiskare ger sig av med hammare för att krossa fyrlinsen före nattens slut."},
  {title:"Pojken med den främmande nyckeln",place:"brunnen vid fiskelägets torg",color:"blue",read:"Pojken står vid brunnen och håller nyckeln så hårt att knogarna vitnar. När han böjer sig över kanten syns en annan pojke där nere, med torra kläder och samma ärr som saknas ovanför. En röst från brunnen frågar om någon kan öppna porten.",situation:"Spegelstadens invånare försöker byta plats med människor på land genom brunnar och blanka ytor.",action:"hålla pojken borta från brunnen, tala med rösten eller undersöka nyckeln",success:"Gruppen stänger brunnen och får veta var spegelstadens port ligger.",failure:"En spegelbild tar sig upp och flyr genom byn. Pojken lämnar kvar nyckeln."},
  {title:"Tänd fyren under vattnet",place:"fyrens översvämmade källare",color:"green",read:"Vattnet når er till midjan i källaren. Fyrens lins ligger mörk ovanför en trappa, och en kedja löper genom golvet ned mot sjön. Tovan pekar ut en ventil vid väggen. Bakom glaset utanför rör sig en gata full av människor som väntar på ljus.",situation:"Fyren måste tändas medan gränsen hålls stilla och spegelbilderna inte når lyktbärarna.",action:"få igång linsen, hålla ventilen och rikta ljuset genom sjön",success:"Ljuset visar en öppning ut ur spegelstaden och Elian kan börja stänga gränsen.",failure:"Källaren fylls helt. Fyren tänds bara ett ögonblick men visar var en ny ingång kan öppnas."},
  {title:"Spegelarkivariens samling",place:"husbåten vid den gamla bryggan",color:"violet",read:"En arkivarie i silvermask kliver ombord med två vakter. Bakom dem står en rad människor med dubblerade föremål i famnen. Arkivarien erbjuder skydd i utbyte mot nyckeln och spegellinsen. Under båten knackar någon tre gånger mot skrovet.",situation:"Arkivarien vill samla föremålen och använda dem för att göra passagen permanent.",action:"skydda linsen, få de rädda människorna i land eller ta reda på vem som knackar under båten",success:"Människorna vänder sig mot arkivarien och husbåten blir en väg för att föra folk i säkerhet.",failure:"Arkivarien får tag i linsen och öppnar en passage under bryggan."}
 ]
},
{
 site:"hamnen under den stilla stormen",mission:"rikta om borgens åskledare så stormen går ut över havet.",goal:"laga och rikta om borgens tre åskledare så att stormen går ut över havet i stället för mot kustens hamnar",reward:"Rauk ger gruppen en snabb segelbåt och fri färd längs kusten.",continuation:"När vinden återvänder bär den med sig aska från en ö som ingen sett förut.",
 scenes:[
  {title:"Expertens förarbete",place:"kajen under borgens klippa",color:"amber",read:"Rauk spänner en staglina mellan två pollare och fäster ett mastjärn i dess mitt. Blixten träffar borgens torn; linan dras åt som en bågsträng och järnet blir blått. Han ber er hålla fast ena änden medan han mäter åt vilket håll kraften vill gå.",situation:"Rauk måste förstå hur åskledarna drar stormen innan han kan laga den brutna delen.",action:"hålla staglinan, markera blixtarnas riktning och hjälpa Rauk läsa tornets ledningar",success:"Rauk hittar den säkraste vägen upp till tornet och vet vilken ledare som måste riktas först.",failure:"Linan brister och slår sönder en brygga. Rauk räddar mastjärnet men vägen upp spärras av bråte."},
  {"read":"Rauk lägger tre kopparstänger som en karta över kusten och vänder den spruckna stången mot hamnen. En blå gnista löper över den. Han säger att jätten redan drar åskan åt det hållet.","dispute":"Några skeppare vill dra ut sina fartyg i stiltjen. Andra hoppas att ett nedrivet torn ska leda bort åskan.","action":"förklara hur ledarna ska riktas och vilken risk som finns för den som står i tornet","success":"Skepparna samlar koppar och staglinor och håller en besättning redo vid kusten.","failure":"Ett följe ger sig av mot tornets grund för att riva den innan blixtarna hinner slå ned igen."},
  {title:"Båten utan vind",place:"hamnbassängen under klippan",color:"blue",read:"En fiskebåt driver in mot kajen med en familj ombord. Seglen hänger slappt, men vågorna pressar båten mot stenarna. En pojke kastar en tamp; bakom båten lyser vattenytan blå av blixtar som ännu inte slagit ned. Fadern ropar att rodret har låst sig.",situation:"Fartygen kan inte lämna hamnen, och stormens första urladdning söker sig redan genom vattnet.",action:"fånga tampen, dra båten till kaj eller föra familjen över till hamnens skyddade sida",success:"Familjen kommer i land och visar en sjöväg bakom klipporna när vinden återvänder.",failure:"Båten slås mot kajen och förlorar masten. Familjen räddas men hamnens enda öppna farled blockeras."},
  {title:"Rikta om åskledarna",place:"borgens tornspira",color:"green",read:"Kopparlinorna löper över tornspiran och försvinner ned i molnen. En av dem hänger bruten över avgrunden. Rauk visar tre järnfästen på muren och säger att ledarna måste vridas mot havet i rätt ordning. Blixtarna lyser allt starkare bakom molnen.",situation:"Tornets ledare måste lagas och vridas om samtidigt som stormen laddas.",action:"fästa mastjärnet, rikta kopparlinorna och hålla ledarna på plats när blixten slår",success:"Stormen leds ut över havet och Avar får tid att hålla jätten tillbaka.",failure:"En ledare brister och blixten slår ned i hamnen. Stormen försvagas men en del av kajen rasar."},
  {title:"Spejarna vid fyrvaktarstugan",place:"fyrvaktarstugan på klipporna",color:"violet",read:"Vindfurstens spejare har hängt kopparsegel mellan stugans stolpar. De fångar upp blå blixtar som rinner längs tyget mot en låst kista. Fyrvaktaren sitter bunden vid signalapparaten. En spejare höjer handen när ni kommer och vill byta kistan mot vägen till borgens torn.",situation:"Spejarna tänker ta stormens kraft och sälja den till Vindfursten.",action:"frigöra fyrvaktaren, hindra spejarna från att föra bort kistan eller kalla på hjälp",success:"Spejarna lämnar klipporna och stugan blir en säker utkikspunkt.",failure:"Spejarna flyr med kistan. Gruppen har fyrens signalapparat men måste nå tornet före dem."}
 ]
}
];

const decisionMakers = {
  heartlands: [
    { name:"byäldsten", place:"bänken vid väghelgedomen", concern:"Byäldsten vill veta vilka gårdar som kan ta emot grannarnas barn om familjer måste lämna sina hem.", support:"Byäldsten skickar bud till gårdarna som redan lovat att dela arbete och husrum." },
    { name:"den grinige brovakten", place:"brovaktens skjul vid bommen", concern:"Brovakten har fått skulden för förra olyckan och vill själv se vem som är sist över bron.", support:"Brovakten öppnar bommen och håller bron fri medan gruppens följe passerar." },
    { name:"hertiginnan", place:"gården framför hertiginnans stentorn", concern:"Hertiginnan vill ha vittnen till vad hon lovar, eftersom grannlänet redan gör anspråk på hennes förråd.", support:"Hertiginnan lånar ut stafettbud och ger gruppen rätt att söka hjälp på hennes gårdar." },
    { name:"markägaren", place:"gränsstenen mellan de båda gårdarna", concern:"Markägaren vill höra vem som svarar för grannarnas förluster om deras mark tas i anspråk.", support:"Markägaren öppnar sin gärdesväg för skjutsarna och ber sina gårdsfolk att hjälpa till." },
    { name:"brobyggarnas gille", place:"gillets verkstad vid brofästet", concern:"Gillets mästare vill höra vilka som kan hålla leden öppen medan hantverkarna arbetar.", support:"Gillet ställer en arbetsstyrka med linor och lyftredskap till gruppens förfogande." }
  ],
  north: [
    { name:"långhusets husfru", place:"bänkarna vid långhusets stora härd", concern:"Husfrun vill höra vilka som får mat och en plats vid härden om folk måste lämna gårdarna.", support:"Husfrun öppnar långhusets förråd och sänder bud till dem som har plats för en släde till." },
    { name:"tingsvärden", place:"stenen där tingets vittnen brukar stå", concern:"Tingsvärden vill höra två gårdar lova att hålla sin del av planen inför samma vittnen.", support:"Tingsvärden kallar samman vittnen och gör utfästelserna bindande för dem som lovat hjälp." },
    { name:"vinterledens vägvakt", place:"vaktstugan vid de sista skidspåren", concern:"Vägvakten har letat efter försvunna följen förr och vill ha ett tecken vid varje vägskäl.", support:"Vägvakten märker ut en led och skickar med två spejare som kan hitta tillbaka i snö." },
    { name:"hjordägaren", place:"vinterfållan mellan två långgårdar", concern:"Ägaren tänker hålla dragdjuren kvar tills den som tar dem kan visa var de får foder på återvägen.", support:"Ägaren lånar ut dragdjur och skickar med en herde som känner dalens gårdar." },
    { name:"runläsaren", place:"runesmedjans port där gårdarnas remmar hänger", concern:"Runläsaren vill veta vilka gårdar som ska bevittna löftet och vem som bär ordet till nästa by.", support:"Runläsaren ristar överenskommelsen på en rem som kan visas upp vid varje gård längs vägen." }
  ],
  south: [
    { name:"karavanmästaren", place:"porten till karavanserajens innergård", concern:"Karavanmästaren behöver veta hur långt lasten ska föras och vem som kan fylla på vatten på vägen.", support:"Karavanmästaren avdelar bärare och låter följet använda karavanens kända rastplatser." },
    { name:"slussfogden", place:"trappan ovanför de blå stenrännorna", concern:"Slussfogden vill veta vad gårdarna nedströms får för varning om någon behöver hålla dem borta från rännan.", support:"Slussfogden kallar in rännvakterna, som kan hålla tillträdet öppet och föra varningar mellan gårdarna." },
    { name:"marknadens vågmästare", place:"våghuset under de skuggade marknadsvalven", concern:"Vågmästaren vill att alla ska kunna se vad som tas ur förråden och vem som har lovat ersättning.", support:"Vågmästaren förmedlar verktyg och förnödenheter på kredit och skriver ut kvittenser till ägarna." },
    { name:"helgedomens föreståndare", place:"skuggan under helgedomens solskivor", concern:"Föreståndaren vill höra hur människor på båda sidor om gårdens mur ska få tillgång till skydd.", support:"Föreståndaren öppnar helgedomens förråd och skickar ut sina noviser med bud till grannarna." },
    { name:"terrassernas förvaltare", place:"arbetsgården ovanför de nedersta odlingarna", concern:"Förvaltaren har lovat odlarna att de får veta före stadsborna om arbetet kommer att drabba deras gårdar.", support:"Förvaltaren lånar ut packdjur och skickar förvarning till gårdarna utefter terrasserna." }
  ],
  elves: [
    { name:"lundens vårdare", place:"gläntan där de äldsta rötterna kommer upp ur marken", concern:"Vårdaren vill veta var följet ska gå så att det kan hålla sig undan lundens yngsta rötter.", support:"Vårdaren öppnar en rotbro och låter sina vägvisare visa vilka stigar som tål packning." },
    { name:"fröhusets föreståndare", place:"fröhusets levande förstukvist", concern:"Föreståndaren oroar sig för dem som hämtar vårfrö här och vill veta hur förrådet ska kunna nås om leden stängs.", support:"Föreståndaren lånar ut fröhusets bärlag och gör i ordning skydd under dess tak." },
    { name:"stigväkterskan", place:"stigväkterskans utsiktsplats över rotbron", concern:"Stigväkterskan låter bara ett följe gå först om någon bekräftar att den sista resenären kommer fram.", support:"Stigväkterskan leder följet förbi de skadade stigar som annars skulle sinka det." },
    { name:"minnessångaren", place:"ringen av silverträd där lundarna minns sina löften", concern:"Minnessångaren vill höra vilka gamla löften planen berör, och vilka som kommer att bära dem vidare.", support:"Minnessångaren samlar vittnen från grannlundarna och förmedlar hjälp till dem som saknar eget följe." },
    { name:"de unga husens vävare", place:"ställningen där levande grenar binds kring ett nytt hus", concern:"Husvävarna vill veta vem som kan hjälpa dem skydda de grenar som ännu växer innan arbetet börjar.", support:"Husvävarna lånar ut starka fibrer och låter ett arbetslag följa gruppen." }
  ],
  orcs: [
    { name:"klanledaren", place:"edstenen där klanernas vindflöjlar möts", concern:"Klanledaren vill höra vilka läger som får hjälp först och vilka som kan hjälpa sina grannar.", support:"Klanledaren låter spejare väcka de läger som kan bidra och ställer sin egen vakt till gruppens hjälp." },
    { name:"hjordvaktaren", place:"vattenplatsen där hjordarna drivs samman", concern:"Hjordvaktaren vill se en öppen väg till nästa vattenplats innan några djur eller vagnar lånas ut.", support:"Hjordvaktaren lånar ut dragdjur och sänder med en spejare som känner vaden." },
    { name:"lägrets portvakt", place:"porten där den gemensamma leden går in i lägret", concern:"Portvakten vägrar släppa igenom ett följe som inte vet vem som ansvarar för dem som blir kvar utanför.", support:"Portvakten håller leden fri och låter väntande följen passera ett i taget." },
    { name:"edbäraren", place:"den gemensamma elden mellan två klanläger", concern:"Edbäraren vill höra både dem som lovar hjälp och dem som får bära kostnaden om planen går fel.", support:"Edbäraren får två läger att svära varsin del av löftet inför samma vittnen." },
    { name:"karavanernas kärrbyggare", place:"hantverkslägret intill edstenen", concern:"Kärrbyggarna vill veta om deras hantverkare behövs hela vägen eller kan lämna lasten till nästa läger.", support:"Kärrbyggarna ställer reservhjul och hållbara kärror vid de läger som ska lasta om." }
  ],
  dwarves: [
    { name:"portmästaren", place:"portmästarens bänk vid det öppna portregistret", concern:"Portmästaren vill veta vem som antecknar återvägen innan en gång avdelas åt gruppen.", support:"Portmästaren ställer en vakt i varje ände av leden så länge gruppen behöver den." },
    { name:"gruvlagets förkvinna", place:"gruvlagets verkstad bortom klanporten", concern:"Förkvinnan behöver veta vilka gångar som kan belastas innan hon kan släppa iväg sitt arbetslag.", support:"Förkvinnan lånar ut lyftdon och frigör ett arbetslag som känner bergets svaga partier." },
    { name:"förrådsmästaren", place:"de djupa förrådens mässingsmärkta utlämningslucka", concern:"Förrådsmästaren vill ha besked om vilken sal som ska stå för förnödenheterna om arbetet tar en dag till.", support:"Förrådsmästaren förseglar förnödenheterna i bärkistor och skickar dem via lastgångarna." },
    { name:"den envisaste mässingsvakten", place:"vaktkammaren där den nedre gången viker av", concern:"Den envisaste mässingsvakten vill höra vem som kommer tillbaka för att meddela att den sista har passerat.", support:"Mässingsvakten lånar ut passermärken till följet och håller den nedre gången fri." },
    { name:"de gamla mästarnas kollegium", place:"eldsalen där mästarna granskar gamla ritningar", concern:"Mästarna kräver en namngiven hantverkare som kan granska arbetet innan de skickar in sina lärlingar.", support:"Kollegiet delar med sig av ritningar och skickar med två mästare som kan ordna hjälp längs leden." }
  ]
};

const realms={
 south:{name:"Sydrikena",opening:"Solskivor över helgedomens port blänker i bassängen; vattenrännan är nästan torr.",scenePlaces:["verkstaden vid den målade helgedomen","den skuggade rådsgården","brunnen under marknadsvalven","den gamla bevattningsrännan","karavanserajens innergård"]},
 north:{name:"Nordländerna",opening:"Rimfrost ligger över långhusets ristade dörr; rök från härden driver lågt mellan taken.",scenePlaces:["runesmedjan vid långhuset","tinghallen kring långelden","källan under granarna","den gamla passporten","vaktstugan av grova stockar"]},
 heartlands:{name:"Hjärtlanden",opening:"Milstolpen vid väghelgedomen är mörk av regn, och små stenar ligger i en ring kring dess fot.",scenePlaces:["hantverksgården vid marknaden","rådssalen vid brofästet","brunnen vid vägkorset","den gamla landsvägens brofäste","härbärget där resande lämnar vägnyheter"]},
 elves:{name:"Alvlanden",opening:"Silverblad rör sig utan vind över de levande husen; vid roten ligger en skål med färskt vatten.",scenePlaces:["verkstaden i den levande eken","rådsgläntan under de äldsta grenarna","källan under silverbladen","rotbron över den mörka sänkan","skyddet i det ihåliga trädet"]},
 orcs:{name:"Orcrikena",opening:"Vindflöjlarna har vänt sig mot marken runt den väderbitna edstenen; lägren ligger samlade intill.",scenePlaces:["hantverkslägret vid klanens edsten","rådscirkeln kring den gemensamma elden","vattenplatsen för klanens hjordar","höjden med de ristade vägstenarna","det gemensamma långhuset"]},
 dwarves:{name:"Dvärgrikena",opening:"Mässingsmärken längs den uthuggna gången leder fram till en port av mörk järnsten.",scenePlaces:["smedjan vid klanporten","rådssalen kring den djupa härden","cisternen under mässingsmärkena","bergportens gamla reglerverk","vaktkammaren uthuggen ur berget"]}
};
// Varje rikesrad innehåller fem världsspecifika varianter i ordning: glaciären, sådden, de döda, spegelsjön, stormen.
// Fälten är kris, följd, beskyddare, bunden plats, bevis och långsiktig insats.
const realmVariants={
 south:[
  ["Klockan i höglandets sluss slår i hettan. Kallt vatten går baklänges upp genom bevattningsrännan och lämnar is på stenarna.","Om källorna fryser före skörden torkar gårdarna nedanför terrasserna och hamnstäderna mister sitt sötvatten.","Flodväktaren Saraja","under den blå stenrännan vid höglandets sluss","Vid soluppgången syns två hjärtslag i samma kopparlänk; den äldre sägnen säger att Saraja kedjade floden för att hålla något värre tillbaka.","Om slussen brister sköljer vårfloden terrasserna och lämnar kustens brunnar salta."],
  ["En sjukdom går från sädeskorn till sädeskorn i de bevattnade odlingarna; svarta rötter söker sig mot gårdarnas vattenkanaler.","Om rötterna når ut i kanalerna dör fruktträden när gårdarna börjar vattna igen. Sprids smittan också med utsädet går nästa spannmålsskörd förlorad.","Frömodern Namarra","under den första gårdens stenlagda fröhus","På den målade solskivan över fröhuset har en ny spricka nått väktarens namn; de gamla bönerna nämner en hungerrot som aldrig får dricka ur kanalerna.","Om sjukdomen går vidare tvingas gårdarna välja mellan att bränna sina odlingar eller riskera att föra smittan till hela floddalen."],
  ["En gravväg mellan de röda höjderna och kustens gravfält har öppnats igen; vandrande skuggor suddar ut namn på gravplattorna.","Om de döda når minnesgården kan ingen längre säga vilka som ska vila och vilka som går under solen.","Väktaren Neshara","i porten till de sju gravgårdarna","Gravplattorna bär samma solsigill som den gamla portkedjan; enligt gravsången håller Neshara en namnlös här bunden under sanden.","När gravnamnen försvinner kan den döda hären följa de levandes vägar till varje stad som vakar över deras förfäder."],
  ["En spegelstad syns under bassängerna och de grunda kustlagunerna; dess invånare stiger upp genom brunnar och blanka vattenspeglar.","Om de når hamnarnas solgårdar börjar de spegelvända ta platsen för dem som bor där.","Månsystern Zareen","under den gamla bassängen vid den vita fyren","En silvernyckel från spegelstaden är fortfarande torr efter att ha legat i vattnet; fyrlinsens gamla mönster visar var gränsen har tunnats ut.","Om gränsen stängs innan invånarna har letts ut sjunker staden med alla som ännu väntar på andra sidan."],
  ["Vinden har stannat över kustens hamnar och ökenleden; en storm laddas över det ensamma tornet vid havet.","Utan vind står handelsskeppen stilla och kustens städer får snart slut på mat och färskvatten.","Stormväktaren Azhar","i kopparrummet högst upp i havstornet","Blixtarna träffar samma kopparspira om och om igen; i tornets mosaik syns Azhar hålla en stormjätte bakom en solport.","Om stormen brister slår den ut hamnarna och för saltvatten in över odlingarna innan skeppen hinner lämna kusten."]
 ],
 north:[
  ["Klockan under fjällisen slår genom den långa natten; det kalla flödet vänder upp genom bäckarna som försörjer gårdarna.","Om källorna fryser står vinterbosättningarna utan vatten innan isen släpper.","Isväktaren Hrimva","under klockhällen i den blå glaciären","Rimfrosten växer i kedjans mönster och slädhundarna ylar före varje slag; ristningarna talar om en fånge under isen som inte får vakna.","När glaciären brister dränks fjällgårdarna av vårfloden och bäckarna förblir frusna långt efter tövädret."],
  ["Svart mögel sprids mellan vintergårdarna i säckarna med gräsfrö. När det angripna fröet sås svartnar gräset ända ner till roten.","Om sommarens gräs dör får gårdarna inget hö att ge djuren när snön kommer.","Frömodern Ylva Rotvakt","under den första såddens gravhög","Väktarnas namn är ristade på stenarna kring höförrådet, och en ny svart rot har spräckt den äldsta runan.","Om hjordarna mister sitt vinterfoder tvingas gårdarna slakta sina avelsdjur och lämna fjällpassen öppna."],
  ["En gammal färdväg öppnas mellan gravrösena och passet; de döda följer vindriktningen och tar namnen från stenarna.","Om de når tingplatsen glömmer klanerna vilka förfäder som ligger i rösena och vilka som ännu marscherar.","Gränsväktaren Eirik","under den översta passporten","Nya fotspår börjar och slutar vid ett tomt röse; den gamla sagan säger att Eirik håller en här av namnlösa krigare på andra sidan.","När namnen försvinner kan hären följa röken från varje gård och göra vintervägarna till sina egna."],
  ["En andra by syns under den frusna fjällsjön; dess invånare knackar på isen och söker sig upp genom brunnar.","Om sprickan når strandens långhus börjar spegelstadens människor ersätta dem som bor ovanför isen.","Månsystern Runa","i en kammare under den frusna sjön","En fisk dras upp med två skuggor i isen bakom sig; runorna på strandstenen visar att någon bundit sjöns andra måne.","Om isen sluts innan spegelstadens folk hinner ut, sjunker deras by och de levande mister sina egna spegelbilder."],
  ["Vinden har tystnat över fjordarna och fjällpassen; stormmoln står stilla ovanför kustens fyrar.","Fiskebåtarna når inte längre ut och hjordarna blir kvar på öar när förråden sinar.","Stormväktaren Haldor","i järnspiran på den yttersta fyren","Blixtarna lyser inne i molnen men hörs inte förrän de slår; gamla runor visar Haldor bunden framför en jätte av åska.","Om stormen bryter ut över fjorden slår den sönder båtarna och stänger de enda lederna mellan vinterbosättningarna."]
 ],
 heartlands:[
  ["Klockan under Kronvallen slår, och vatten söker sig upp genom byarnas brunnar längs den gamla landsvägen.","Om källorna fryser före vårfloden står flodstäderna utan dricksvatten och gårdarna utan bevattning.","Väktaren Ismor","i glaciärens klockkammare","Klockans sprickor följer kedjans länkar; vid varje slag öppnas en ny spricka.","Om klockkammaren brister i vårfloden sveper smältvattnet genom gårdarna och fyller brunnarna med isvatten."],
  ["En främmande växtsjukdom går från utsäde till utsäde bland låglandets gårdar.","Om den når nästa skörd förlorar hela låglandet sin mat.","Jordmodern Varda","under den första sädesladan","Säden gror svart eftersom Vardas band håller på att ge vika.","Om sjukdomen får fäste i nästa sådd bär framtida skördar hungerroten vidare; byarna måste bränna sina åkrar eller riskera att äta den svarta säden."],
  ["En gammal väg öppnar sig mellan gravarna och bergspasset; de döda tar namn från gravar och levande längs vägen.","Om vägen når dalens minneshall vet ingen längre vilka som måste begravas eller vilka som fortfarande marscherar.","Gränsväktaren Edrik","vid passets gamla vägsten","Namnen har försvunnit från varenda grav längs vägen där fanorna syns i dimman.","När minneshallens namn är borta kan de döda inte skilja gravar från levande hus, och hären fortsätter genom dalen."],
  ["En spegelvänd stad stiger långsamt ur sjön; dess invånare tar sig in genom brunnar och vattenspeglar.","Om de når strandlinjen börjar de ersätta människorna i den verkliga staden.","Månsystern Elian","under sjöns gamla spegelport","Fiskarna får upp bestick och nycklar som de redan har hemma. Föremålen har samma repor och slitage som de som ligger i husen.","Om spegelstaden når strandlinjen sjunker den verkliga staden och de som är kvar på fel sida förlorar vägen hem."],
  ["Vinden har mojnat längs hela kusten. Skeppen driver mot kajen medan blixtarna blir allt tätare över borgen.","Fiskebyarna får snart slut på mat, och hamnarna står oskyddade när stormen brister.","Stormväktaren Avar","i borgens tornspira","Blixtarna slår gång på gång mot samma tornspira, ett tecken på att tornet snart inte längre kan hålla jätten kvar.","Om stormen brister över kusten slår blixtar och vågor ut hamnarna innan skeppen hinner lämna dem."]
 ],
 elves:[
  ["Klockan under de höga glaciärerna slår; smältvatten söker sig upp genom skogens källor och rotkanaler.","Om källorna fryser står de levande lundarna utan vatten när vårens nya skott ska slå ut.","Källmodern Aelwen","under den sjungande isporten","Varje slag får barkrunor längs den gamla rotbron att slockna; sångerna säger att Aelwen band en frostvarelse under berget.","Om isporten brister försvinner vårfloden genom lundarna och lämnar de äldsta träden utan vatten."],
  ["Bleka rötter växer ur sjuka frön i alvernas trädgårdar. När de når en frisk bädd börjar också plantorna där att svartna.","Når rötterna fröhusen går nästa års sådd förlorad. Då räcker maten i lundarnas förråd bara till vintern.","Illiada Elyrion, jordens moder och beskyddare","under den första sädesladan vid den äldsta lunden","En ny ring av svarta löv har vuxit runt ladan; de gamla sångerna säger att Illiada slöt hungerroten under trädens första groning.","Om smittan når nästa frösättning tystnar de levande lundarna och barnens föda försvinner med dem."],
  ["En stig genom de gamla gravlundarna har öppnats; skuggor går mellan träden och namn bleknar ur barken.","Om de döda når minneslunden kan ingen längre kalla förfäderna tillbaka från den vandrande hären.","Väktaren Saelith","i den ihåliga eken vid skogspasset","Bladen faller från ett enda namnristat träd trots att det är vår; trädens minnessånger nämner en här som Saelith vaktar.","När namnen försvinner tar hären de gamla stigarna genom varje lund och skogen slutar känna igen sina egna väktare."],
  ["En spegelstad syns under den månljusa skogssjön; dess invånare tar sig upp genom källor och blanka löv.","Om den når de levande husen börjar spegelfolket byta plats med lundens invånare.","Månsystern Lethariel","nedanför den djupaste källan där månens spegelbild brukar synas","En silverbladig nyckel är våt på bara ena sidan; alvsången säger att Lethariel vaktar en stad som bara syns när månen speglas.","Om öppningen stängs innan invånarna hittar ut sjunker deras stad och lunden mister dem som fortfarande väntar där."],
  ["Vindarna har stannat över trädkronorna; stormmoln rör sig inte, och pollen faller tungt mellan grenarna.","Utan vind når fröna inte de avlägsna lundarna, och det blixtrar allt tätare över husen i träden.","Stormväktaren Aerandir","i kronans högsta väderträd","Blixtarna lyser bakom molnen utan att slå; en gammal ristning i barken visar hur Aerandir band stormjätten bland rötterna.","Om stormen bryter över skogen klyvs de högsta träden och de avlägsna lundarna blir utan frö och skydd."]
 ],
 orcs:[
  ["Klockan under höglandets is slår; det kalla flödet vänder upp genom källorna som ger vatten åt klanernas hjordar.","Om vattnet fryser före vårflytten måste hjordarna lämna de gamla beteslederna.","Isväktaren Krugha","under den första edstenen vid glaciärens kant","Frosten har spräckt edstenen i samma mönster som klockkedjan; klansången säger att Krugha håller något hungrigare än vintern tillbaka.","Om klockan brister dränks betesmarkerna av vårfloden och klanerna mister sina vattenleder."],
  ["En sjuka går från utsäde till utsäde; svarta rötter söker sig genom betesmarken.","Om den fortsätter spridas förlorar klanens köttdjur sin mat.","Urmodern Grshnak","under den första åkern vid klanernas samlingsplats","Lägren står samlade kring en väderbiten edsten. Vindflöjlarna har vänt sig mot marken och hövdingarna skakar knutna händer mot gudarna när en svart rot bryter genom stenen.","Om sjukdomen slår ut nästa bete tvingas klanerna överge sina hjordar eller leda dem genom marker där ingen har rätt att slå läger."],
  ["De dödas stig har öppnats mellan förfädernas rösen; skuggor går längs den och tar namn från klanernas minnesstenar.","Om hären når samlingsplatsen glömmer klanerna vilka förfäder som vakar över dem och vilka som marscherar tillbaka.","Gränsväktaren Uzgara","i stenringen vid det gamla passet","Ett tomrum har öppnats i edringen där en hjältes namn stod; berättelsen om Uzgara säger att hon band en hel krigshär till dess egna namn.","När stenarna blir blanka känner hären inte längre sina gravar och fortsätter sin marsch genom klanernas marker."],
  ["En spegelbosättning syns under den svarta källan; dess invånare kliver upp ur vattnet med ansikten som liknar klanens egna.","Om de når lägren börjar spegelfolket ta plats vid elden och göra anspråk på hjordarna.","Månsystern Vorga","under den svarta spegelstenen vid vattenplatsen","En obsidiankniv speglar två eldar trots att bara en brinner; den gamla klansången varnar för en by under stenen.","Om källan sluts innan spegelinvånarna hittar ut sjunker deras läger och de som stannar kvar blir kvar på fel sida."],
  ["Vinden har stannat över de öppna betesmarkerna; stormmoln samlas över hövdingarnas höjd men rör sig inte.","Utan vinden kan herdarna inte känna på röklukten var de andra lägren ligger. Flera har gått vilse med sina hjordar, och hemma börjar förråden ta slut.","Stormväktaren Gharok","i järnspiran på edshöjden","Blixtarna söker samma spira; en gammal ristning visar Gharok hålla en åskjätte bunden över de fria lederna.","Om stormen brister slås hjordarnas betesmarker sönder och klanerna förlorar vägarna mellan sina läger."]
 ],
 dwarves:[
  ["Klockan under bergets is slår; den kalla underströmmen pressar sig upp genom dvärgarnas cisterner.","Om vattnet fryser stannar smedjorna och de djupa salarna står utan dricksvatten.","Isväktaren Durni","under klockporten vid den gamla glaciärgruvan","Sprickorna i mässingskedjan följer runorna över porten; dvärgsången säger att Durni kedjade en frostström för att skydda bergets hjärta.","Om klockporten brister fylls gruvgångarna av vårflod och cisternsystemet fryser igen."],
  ["Svart mögel sprids med sporerna mellan dvärgarnas svamphallar. Bleka trådar växer ut från bäddarna och täpper till vattenrännan.","Om möglet når de nya bäddarna förlorar salarna nästa svampskörd. Förråden räcker varken till hela vintern eller till djuren.","Jordmodern Bruni Stenrot","under den första svamphallen","Klanrunorna på vattenrännan har spruckit runt ett namn som äldre visor kallar bergets närande moder.","Om sjukdomen når alla odlingssalar måste klanerna överge de djupa hallarna eller ransonera maten under flera år."],
  ["En gammal gravgång öppnar sig mellan klanrösena; de döda går genom den och bokstäver nöts bort från portarnas lintlar.","Om de når förfädernas hall kan ingen längre skilja klanens döda från en här som söker in under berget.","Gränsväktaren Kharna","bakom den igenmurade porten till förfädernas hall","Nya märken syns på insidan av den murade porten; en gammal klanvisa säger att Kharna håller en namnlös här bakom den.","När klannamnen försvinner kan den döda hären öppna varje port som en gång bar dess soldaters ed."],
  ["En spegelstad lyser under den underjordiska sjön; dess invånare syns allt oftare i blanka sköldar och lugna vattenrännor.","Om de når klanens portar kan spegelfolket ta de levandes platser och låta den verkliga salen sjunka.","Månsystern Orla Silverskär","under den polerade sjön i den nedre hallen","En sköld visar en stad som inte finns bakom den som håller den; de gamla runorna kallar platsen den andra salen.","Om spegelsjön stängs innan invånarna leds ut sjunker deras stad och alla som ännu försöker nå porten försvinner med den."],
  ["Vinden har stannat i bergspassen och ventilationsschakten; åskmoln trycker mot den högsta porten.","Utan luftdrag slocknar smedjorna och arbetarna i de djupa gångarna får snart slut på luft.","Stormväktaren Thora Kopparröst","i kopparspiran ovanför den yttre bergsporten","Blixtarna slår mot samma spira medan luftflödet dör i gångarna; portvisan säger att Thora håller en stormjätte utanför berget.","Om stormen bryter genom porten fylls de övre salarna av åska och ras, och de djupa gångarna blir utan luftväxling."]
 ]
};
const templates={
  blue:[d=>`${d.crisis} ${d.consequence}`,d=>`${d.consequence} ${d.crisis}`,d=>`${d.horizon} ${d.crisis}`],
  red:[d=>`${d.cause} ${d.proof} ${d.price}`,d=>`${d.proof} ${d.cause} ${d.price}`,d=>`${d.price} ${d.cause} ${d.proof}`],
  green:[d=>`${d.method} ${d.limit}`,d=>`${d.limit} ${d.method}`,d=>`${d.method} Men ${d.limit[0].toLocaleLowerCase("sv") + d.limit.slice(1)}`],
  amber:[
    d=>`${namedSkill(d)} ${d.assignment}`,
    d=>/^(Hon|Han) /.test(d.assignment)
      ? d.assignment.replace(/^(Hon|Han)/, capitalizeExpert(d.expert)) + " " + d.skill
      : `${d.assignment} ${namedSkill(d)}`
  ],
  violet:[d=>`${d.enemy} ${d.refuge}`,d=>`${d.refuge} ${d.enemy}`]
};
const heldThreats=["den iskalla underströmmen","hungerroten","den döda hären","den spegelvända staden","stormjätten"];
const seedReadAlouds={
 south:"På den skuggade gården öppnar odlaren en säck med frö från dadelpalmerna. Svarta korn rinner över hennes hand och gror på mosaiken innan någon hinner sopa upp dem. Tunna rötter söker sig mot vattenrännan som leder till fruktgårdarna. En gammal kvinna trampar på en grodd; den spricker och doftar regn över torr jord. Bönderna håller hårt om sina säckar. ”Om vi sår det här svälter vi. Om vi inte sår svälter vi också.”",
 north:"Vid vinterladan öppnar vallskötaren en säck med höfrö. Svarta korn rinner ut över det hårt packade golvet och gror innan de hinner blandas med fodret. Tunna rötter slingrar sig mot kättarnas vattenhoar. Hjordarna trängs bakom trägrinden medan snön piskar över gårdsplanen. En äldre herde lyfter upp ett frö mellan fingrarna. ”Om vi sår det här har djuren inget bete. Om vi inte sår får de inget hö.”",
 heartlands:"På torget öppnar bonden en säck med utsäde och svarta frön rinner ut mellan hennes fingrar. De börjar gro innan de når marken. Tunna rötter slingrar sig runt stenläggningen och söker sig mot brunnens lock. Runt omkring står bönder med sina säckar, men ingen vågar öppna dem. En gammal kvinna trampar på en grodd; den spricker och fyller luften med doften av jord efter regn. ”Om vi sår det här svälter vi. Om vi inte sår svälter vi också.”",
 elves:"Vid lundens fröhus öppnar en ung alv en korg med vårfrön. De svarta kornen gror i hennes handflata och fina rötter letar sig genom den levande bordsskivan. Löven kring huset drar ihop sig trots att vinden står stilla. Barnen väntar med tomma skålar vid den gamla sädesladan. En rot spräcker tröskeln. ”Om nästa skörd blir likadan har vi inget kvar att ge dem.”",
 orcs:"Vid klanernas samlingsplats river boskapsvaktaren upp säcken med betesfrö. Svarta korn rinner över edstenens fot och slår rot i den hårda jorden. Vindflöjlarna vänder sig mot marken; bakom dem trängs köttdjuren vid den torra vattenrännan. Hövdingarna skakar knutna händer mot gudarna när en svart rot spräcker stenen. En vaktare ropar att sjukan redan nått nästa läger. ”Om betet dör följer hjordarna efter.”",
 dwarves:"I den första svamphallen öppnar odlingsmästaren en säck med sporer. Mörka trådar gror på den fuktiga stenen och kryper mot cisternens mässingsränna. Dvärgarna drar undan sina odlingskorgar medan en lampa slocknar bakom en av de uthuggna pelarna. Från gången hörs fler fotsteg; nästa hall har också drabbats. Odlingsmästaren håller upp en svart spore. ”Om den når nästa kammare finns inget att skörda.”"
};
const priceTemplates=[
  name=>`När ${name} befrias kan underströmmen hejdas, men glaciären smälter då i en väldig vårflod.`,
  name=>`När ${name} befrias kan sjukan brännas bort, men hungerroten växer genom marken och förstör det som ännu kan skördas.`,
  name=>`När ${name} befrias kan de döda ledas hem, men vägen står öppen tills hela hären har passerat.`,
  name=>`När ${name} befrias kan spegelvägen stängas, men staden på andra sidan sjunker med dem som är kvar.`,
  name=>`När ${name} befrias återkommer vindarna, men stormjätten kan följa med ut över riket.`
];
const epicProtectorStories = [
  {
    title: "Solryttaren i järnkronan",
    methodHead: "Fördela gryningen",
    short: "På slagfältet står båda härarna stilla. Solen har slutat stiga. I skenet från den sista ljusranden ser ni en drake röra sig inne i kungens kröningstorn.",
    long: "På slagfältet står båda härarna stilla. Hästarna vill inte längre gå fram, och röken från lägereldarna ligger blå över gräset. Vid horisonten har solen fastnat i en smal ljusrand. Nu hissar vakterna kungens järnkrona till kröningstornets översta balk. Något väldigare än tornet rör sig i dess skugga. Ett öga öppnas mellan två av kronans spetsar. Från motståndarens läger kommer en ryttare utan vapen. ”Hör ni hur den andas? Min drottning säger att vi har en gryning kvar.”",
    alternativeOpening: "Trummorna vid fronten har tystnat mitt i en order.",
    facts: {
      crisis: "Solrikets krona håller tillbaka gryningen medan grannrikets här belägrar kröningstornet.",
      consequence: "Tre rikens åkrar ligger utan dagsljus, och på de stora handelslederna börjar man slakta dragdjuren för att få mat.",
      horizon: "Om gränshären fäller tornet brister kronan. Då slår allt solljus som samlats i kronan ner i floddalen. Hettan kan tända eld på taken i båda rikenas huvudstäder.",
      cause: "Solryttaren Eira håller den första draken bunden i järnkronan. Draken bar upp solen innan kungarna lärde sig att styra gryningen.",
      proof: "I en av tornets äldsta ristningar delar två ryttare på drakens tygel. Nu har grannrikets märke huggits bort och den ena änden nitats fast i kronan.",
      price: "Om Eira släpper tygeln får världen sin morgon tillbaka, men draken kommer att bränna de städer som en gång hjälpte till att binda den.",
      method: "Tre gamla solställen kan ta emot varsin del av gryningen. Därifrån kan Eira föra draken tillbaka upp över molnen.",
      limit: "Solställena ligger på båda sidor om fronten och måste tändas nästan samtidigt. Minst ett ligger i händerna på rikets fiender.",
      expert: "Solryttaren Eiras lärling Senn", skill: "Senn kan läsa drakens vingslag i ljusranden och avgöra vilket solställe som måste tändas först.",
      assignment: "För att nå alla tre solställena behöver Senn folk som kan gå mellan härarna före nästa anfall.",
      enemy: "Gränshärens befäl vill fälla tornet innan motståndaren lär sig rikta gryningen mot deras städer.",
      refuge: "Under en övergiven solgård går en gång genom fronten. De sårade har börjat söka skydd där och behöver en annan väg ut."
    },
    mission: "tända de tre solställena före anfallet på kröningstornet",
    goal: "fördela hettan mellan solställena så att Eira kan släppa draken fri",
    reward: "Hovens sändebud erbjuder er varsitt fredsbrev. Senn överlämnar en fjäder av stelnat solljus som fortfarande ger värme.",
    continuation: "I den återvändande gryningen ser ni ännu ett torn i horisonten. Det kastar skuggan åt fel håll.",
    cards: [
      ["Vingslagen i ljusranden","trappan till det första solstället","Senn täcker sin spegel med ett tygstycke. Värmen från ljusranden bränner hål i tyget ett ögonblick före varje vingslag. Hålen bildar ett annat mönster än det Senn ritade i går.","Hålen visar med vilket mellanrum draken slår med vingarna. Senn kan använda rytmen för att avgöra när eldarna måste tändas.","hjälpa Senn avläsa märkena eller hitta ett skyddat ställe när tygstycket brinner","Gruppen vet när varje fyr behöver tändas.","Draken går ur takt och det sista solstället måste bemannas tidigare än väntat."],
      ["Gryningen vid förhandlingsbordet","en förfallen borggård mellan härarna","Två befäl vill veta varför just deras trupper måste vänta. Senn ritar solställena i sot och visar att de måste tändas på varsin sida om flottbron.","Belägrarna vill fälla tornet. Försvararna tänker hålla gryningen kvar som sitt sista vapen.","ge befälen ett sätt att bevittna när den andra sidan verkligen tänder sitt solställe","Båda härarna lämnar en led öppen åt ljusbärarna.","Trupperna flyttar fram sina sköldar, och en grupp måste ta sig genom fronten på egen hand."],
      ["Solstrålen vid sjuklägret","den belägrade huvudstadens yttre mur","En smal strimma solljus sveper över fältet och antänder gräset. En fana börjar brinna. Sårade från båda sidor håller sig under samma barrikad, dit strålen nu är på väg.","Solstrålen är på väg mot sjuklägret, där sårade från båda härarna ligger tillsammans.","bära undan de sårade eller ställa sköldar så att de kan ta sig över den öppna vallen","En räddad härold bär ert bud till den andra härens befäl.","Sjuklägret tar eld och härolden måste gå runt branden för att nå det andra befälet."],
      ["Tre eldar för en gryning","solstället på höjden över floden","Två lågor syns redan på andra sidan floden. Den tredje skålen framför er är tom. I den har någon lagt en avbruten bit av järnkronan, och under metallen hörs ett tungt andetag.","När den sista skålen tänds måste alla tre ta emot hettan samtidigt.","tända den sista skålen och hålla röksignalen synlig medan Eira leder draken uppåt","Gryningen delar sig mellan solställena och draken kan lämna dalen utan att slå ned över städerna.","Två solställen hinner ta emot ljuset. Ett lågt kvarter förkolnar innan Eira får draken att vända."],
      ["Gången under solgården","den övergivna solgårdens källare","Ett rep är spänt över trappan. I trappan väntar sårade på att få komma upp. Ute på vägen letar spejare efter ingången till källaren. En gammal lots håller lyktan lågt och väntar på att ni ska säga vem som får gå först.","Om spejarna hittar sidovalvet kan de leda trupper genom gången till tornet.","föra de sårade ut genom sidovalvet, leda spejarna fel eller förhandla om ett kort uppehåll","Gången förblir tillgänglig för ljusbärarna och de sårade kommer ut.","Spejarna börjar spärra gången och den sista ljusbäraren får korsa vallen i dagen."]
    ]
  },
  {
    title: "Hjälten som håller tillbaka morgondagen",
    methodHead: "Ta tillbaka segereden",
    short: "Inget slag har ännu stått, men en segerparad rider redan in genom stadsporten. I täten rider Ylva, som stupade för tvåhundra år sedan. En pojke pekar ut sin far bland ryttarna. ”Han red hemifrån i morse. Varför står hans namn på gravstenen där borta?”",
    long: "Inget slag har ännu stått, men trumpeterna blåser till seger vid stadsporten. I täten rider Ylva, som stupade för tvåhundra år sedan. Bakom henne bär ryttare fanor märkta med morgondagens datum. Vid porten står en pojke med jord på knäna. Han pekar först på en ryttare och sedan på en ny gravsten vid muren. ”Pappa red hemifrån i morse. När jag kom hit stod hans namn redan där.”",
    alternativeOpening: "Namnet på en ryttare som ännu lever står på en ny gravsten vid stadsporten.",
    facts: {
      crisis: "En segerparad rider in i huvudstaden dagen före slaget. Bland ryttarna finns soldater som fortfarande lever och väntar på stridsorder utanför murarna. Vid stadsporten reser sig gravstenar över dem som kommer att stupa.",
      consequence: "Familjer kommer till lägren för att hämta hem dem vars namn står på de nya gravstenarna. Befälhavarna gör tvärtom. De skickar de namngivna soldaterna först i anfallet, eftersom de tror att de ändå kommer att dö.",
      horizon: "Om härarna går till anfall i morgon börjar belägringen om vid varje gryning. Murarna står hela igen, men de stupade förblir döda. Till slut finns ingen kvar som kan öppna portarna för dem som ännu försöker fly.",
      cause: "Ylva är bunden vid sin gamla stridsfana i minneshallen. Sedan hon stupade har fanan hållit tillbaka den dag då de två rikena belägrar varandras städer. Nu har båda kungarna svurit att segra i morgon. Sedan de svor har stygnen i fanans fåll börjat lossna.",
      proof: "Kungarnas namn har trätt fram i fållens gamla söm. När en soldat får sitt namn på en gravsten lossnar ett stygn till.",
      price: "Om Ylva befrias innan segerederna hävts dras båda härarna genast in i slaget. Då börjar anfallet redan i kväll, medan civila fortfarande försöker lämna städerna.",
      method: "Om båda kungarnas segereder tas tillbaka inför vittnen kan Ylva lägga ned fanan. Då kan soldaterna lämna slagfältet utan att dagen börjar om.",
      limit: "Minst en fanbärare från vardera hären måste också lägga ned sin fana inför Ylva innan soldaterna går till anfall.",
      expert: "gravväktaren Leven", skill: "Leven vet vilka som verkligen ligger i gravarna och vilka namn som dök upp först när paraden kom.",
      assignment: "Han behöver hjälp att föra en fanbärare från vardera hären till minneshallen före anfallet.",
      enemy: "Kronprinsen har sett sina fanor i paraden och tar det som bevis för att han ska segra. Han tänker gå till anfall även om han måste offra alla som står på gravstenarna.",
      refuge: "Kvällen har redan börjat om i kvarteren innanför muren. I den nedlagda skolan utanför porten går klockan ännu som vanligt. Där kan de eftersökta fanbärarna gömma sig."
    },
    mission: "föra en fanbärare från vardera hären till minneshallen innan anfallet börjar",
    goal: "få kungarnas sändebud att häva segerederna så att Ylva kan lägga ned fanan",
    reward: "Familjerna låter rista in era namn på minneshallens port, bredvid namnen på dem som lade ned sina fanor.",
    continuation: "När klockan äntligen slår nästa timme har båda kungarna försvunnit från sina läger. På Ylvas fana syns fortfarande deras namn.",
    cards: [
      ["Listan som skrivs i förväg","gravarna vid stadens yttre väg","En ny gravsten skjuter upp ur gruset. Medan Leven borstar bort stendammet framträder de sista bokstäverna. En ung trumpetare stannar vid stenen. ”Det är mitt namn”, säger han. ”Vet ni om de andra också står här?”","En av de namngivna kan fortfarande välja att lämna hären.","jämföra namnen, stoppa trumpetaren eller be vittnen från den andra hären att komma till skolan","Gruppen finner två levande människor som har skrivits in bland de döda.","Den ena bär sin fana till slaglinjen och måste hämtas ut därifrån."],
      ["Segern som ska ges upp","vägkorset dit båda härarna skickar härolder","En härold räcker er kungens segerbrev. Det berättar hur morgondagens slag ska vinnas. Härolden från den andra hären har ett brev med samma datum, men i det är det hennes kung som segrar. Leven lägger sin avskrift av gravstenarna mellan breven.","Båda kungarna har svurit att vinna samma slag. Deras sändebud får häva ederna inför var sitt vittne från hären.","visa sändebuden att deras egna soldater redan fått gravar och se till att vittnen från båda härarna får tala","Två sändebud tar tillbaka varsitt löfte inför dem som kan bevittna det.","En befälhavare läser upp gravnamnen inför trupperna och lovar de namngivna en hjältes begravning om de går först."],
      ["Kvällen som börjar om","stadsgatan från paraden till minneshallen","En vagnsstång slår sönder ett fönster. Stadsklockan slår åtta. Då sitter rutan hel i karmen igen och vagnen kommer rullande från hörnet en andra gång. En kvinna öppnar fönstret och håller ut sitt barn. ”Ta emot henne innan klockan slår igen!”","Kvarteret vrids tillbaka till början av kvällen varje gång klockan slår. Den som hinner ut före slaget blir kvar utanför.","prova vilka dörrar som leder ut ur kvarteret och föra folk genom dem före nästa klockslag","De räddade visar en gränd där klockan ännu går framåt. Den leder till minneshallen.","Gruppen hinner ut men förlorar en av de säkra vägarna till minneshallen."],
      ["Lägg ned den lånade fanan","minneshallen där slagets fana står","Under fanan står Ylva med båda händerna om stången. På stenen vid hennes fötter ser ni nya namn i samma ögonblick som härolderna ropar dem utanför. Hon ber de levande höja rösten före nästa namn.","En fanbärare från vardera hären måste lägga sitt fälttecken på stenen och svära att inte föra det in i slaget. Ylva måste höra båda löftena innan nästa namn ropas upp.","föra fram fanbärarna, hålla härolderna tillbaka tills löftena är svurna och hjälpa Ylva att lägga ned fanan","Klockan slår nio. Inga nya namn huggs in i gravstenarna och båda härarna kan dra sig tillbaka.","Kvällen börjar om i staden. Den ena hären har redan lagt ned sin fana och kan dra sig undan. Den andra gör sig redo att anfalla igen."],
      ["Skolan där tiden går","den nedlagda skolan utanför muren","På griffeltavlan står dagens datum, skrivet av sjutton händer. Utanför hörs kronprinsens folk ropa upp de namn som står på nästa lista. En lärare har ställt bänkarna bakom dörren och räcker en fönsternyckel till er.","Kronprinsens följe vill återföra fanbärarna till sina förband.","ta vittnena ut genom fönstret, avslöja dödslistan inför vakterna eller fördröja uppropet","Vittnena hinner ut innan vakterna går in.","Vakterna för med sig ett vittne och gruppen behöver hitta någon annan som kan vägra eden."]
    ]
  },
  {
    title: "Drottningen under den sjunde vågen",
    methodHead: "För havet förbi rikena",
    short: "Flottorna ligger skrov mot skrov i sundet. Spiran på ett sjunket stadstorn bryter vattenytan mellan skeppen. En hand med en drottnings ring håller ännu fast i träet.",
    long: "Flottorna ligger skrov mot skrov i sundet. Ingen kapten vågar först hala sin stridsfana. Mellan förstävarna stiger spiran på den sjunkna stadens högsta torn. En hand griper kring det. På fingret sitter drottningens ring, den som hennes arvinge bar när kungarna i går svor att hennes första rike var borta. Vattnet drar sig tillbaka från tornet tills ni ser sundets botten. På bottnen står stenhus och en svart dörr markerad med sju vågor.",
    alternativeOpening: "De främsta förstävarna ligger så tätt att ni skulle kunna kliva mellan flottorna.",
    facts: {
      crisis: "Staden under sundet har börjat stiga mellan två krigsflottor, och ebbvattnet tar med sig hamnarnas förtöjningar.",
      consequence: "De konkurrerande arvingarna har stängt sundet. Flyktingarna från kuststäderna sitter fast på samma båtar som krigsfångarna.",
      horizon: "När sjunde vågen går över sundet kan havet rulla genom tre rikens hamnar och göra hela handelsleden till en enda djup vik.",
      cause: "Drottning Runa stängde in ett väsen från djuphavet den natt då staden sjönk. Sedan dess håller hon den svarta dörren stängd med sin krona.",
      proof: "På stadens stängda portar står två arvingars namn med samma sigill. Ingen av deras släkter äger sundet ensam.",
      price: "Om drottningen får komma upp måste hon ta kronan med sig. Då kan varelsen följa henne genom sundet ända in i de bebodda hamnarna.",
      method: "Flottornas fyrskepp kan märka ut en led långt från hamnarna. Följer Runa den kan hon locka väsendet ut på djupet, vända tillbaka och stänga dörren innan det hinner ifatt henne.",
      limit: "Örlogsskeppen måste häva blockaden och lägga sina fyrskepp utefter samma led. På vardera sidan väntar folk som har fått order att ta första skeppet som ger vika.",
      expert: "lotsen Fara", skill: "Fara har släktingar i båda flottorna och kan läsa den gamla stadens gator från vattenytan.",
      assignment: "För att märka den djupa leden behöver hon få ut de lätta båtarna före nästa ebb.",
      enemy: "Amiralen som väntar sig ärva kronan tänker föra drottningen till sitt flaggskepp innan någon annan hör hennes villkor.",
      refuge: "Bakom den sjunkna stadens torn ligger ett rev där flyktingbåtar kan vänta. Det fungerar bara tills nästa våg når tornets klocka."
    },
    mission: "få de två flottorna att märka ut samma farled och föra flyktingarna bort från sundet",
    goal: "befria drottningen medan väsendet fortfarande kan ledas bort från de bebodda kusterna",
    reward: "Runa ger er det gamla sundets ankarring. Båtmän delar vädertecken med var och en som bär den.",
    continuation: "Bortom den sista fyren hörs en klocka. De äldsta lotsarna känner igen klangen från en ö som sjönk före deras farföräldrars tid.",
    cards: [
      ["Gatan som visar farleden","lotsens båt mellan flottorna","Fara häller sot i vattnet. Strömmen river upp ett svart band över staden där nere. Vid ena änden börjar bandet röra sig tillbaka mot den svarta dörren. Hon räcker en boj till var och en av er.","Fara kan ange leden om bojarna placeras innan strömmen går åt andra hållet.","hålla båten stilla, märka ut strömmen eller avlasta dem som kastar de sista bojarna","Båda flottorna kan se vart de måste styra fyrskeppen.","En boj försvinner in i sundet och gruppen måste märka ut den farligaste delen från en annan båt."],
      ["Två arvingar och en farled","en pråm förtöjd mellan flottorna","På pråmens durk ligger två kartor med samma sund ritat på olika sätt. Båda kartorna tar slut mitt i sundet. Fara lägger en bojkedja rakt över kartorna och frågar vilken kapten som vågar följa den först.","De två flottorna vill se att deras motståndare verkligen överger sin spärr.","föreslå en synlig signal som gör att båda kan lämna sina spärrar samtidigt","Båda flottorna avdelar fyrskepp trots att arvingarna ännu tvistar om kronan.","En flotta väntar och den andra lägger ut sina fyrskepp utan att veta om de blir beskjutna."],
      ["Flyktingarna mellan skroven","vattnet mellan krigsflottornas spärrar","När strömmen vänder dras en färja in mellan två galärer. Från den ena galären hänger repstegar och från den andra riktas krokar mot färjans reling. En kvinna håller upp drottningens gamla fana och ropar att det finns barn ombord.","Färjan måste loss innan skroven slår ihop.","få bort krokarna, flytta barnen över repstegen eller dra färjan ur strömmen","Färjan kommer loss och tar sig in i lä bakom tornet.","Färjan blir liggande i spärren och en av flottornas lätta båtar behövs för att tömma den."],
      ["Tänd fyrskeppen","den djupa leden utanför sundet","Det första fyrskeppet har tänt sin lykta. Nästa håller på att driva mot stranden. Bakom er reser sig Runa vid den svarta dörren och hela sundet sänker sig som om det dragit in andan.","Minst en lykta på varje sida av leden måste brinna när drottningen lämnar dörren.","leda om fyrskeppen, få dem att svara på varandras signaler och lämna väsendet fri väg mot djupet","Runa lockar ut väsendet på djupet och hinner tillbaka till den svarta dörren före det.","Väsendet följer en felvänd lykta mot den yttre kajen innan det kan vändas bort."],
      ["Amiralens order vid revet","revet bakom den sjunkna stadens torn","Bakom tornet sitter flyktingar på stenarna med vatten till midjan. En amiralbåt stannar under dem. Dess besättning har order att frakta drottningen och tar ingen annan ombord innan de vet var hon finns.","Amiralens besättning kan trotsa ordern om de får höra ett trovärdigt vittne intyga att drottningen vill få flyktingarna i säkerhet först.","få besättningen att öppna båten, byta mot säkra upplysningar eller föra flyktingarna via revet","Amiralbåten blir en väg ut för flyktingarna och amiralen kommer för sent till dörren.","Båten går vidare mot dörren, medan de som blivit kvar måste locka till sig nästa fartyg."]
    ]
  }
];
const epicProtectorRealms = {
  heartlands: [
    ["Längs häradsvägen håller den nya grödan på att blekna, också i byarna som brukar ge utsäde åt grannarna.", "Om grödan dör måste båda härarna ta sin proviant från samma få byar som ännu har säd i ladorna."],
    ["Vid väghelgedomarna brukar resande lägga ned en sten för var och en som omkommit längs vägen. I morse hittade flera bönder stenar märkta med sina egna namn.", "Varje gång belägringen börjar om återvänder kungarnas proviantvagnar till samma byar. De hämtar nytt folk och ny säd, men lämnar aldrig tillbaka vad de tog dagen före."],
    ["Vid brofästena väntar sädeskärror på skeppen som skulle föra vårens proviant till de yttre byarna.", "Om sundet går förlorat ställs häraderna utan transport både för dem som flyr och för maten de behöver."]
  ],
  north: [
    ["I långhusen används ännu vinterved, trots att vårens första gärden redan är sådda.", "Om gryningen bränner kusten kommer slädföljen från fjällen fram till hamnar som inte längre kan dela med sig av sina lager."],
    ["Tingsvärdens runrem bär namnen på unga roddare som ännu sitter i kustvaktens båtar.", "Om slaget börjar om måste gårdarna bemanna kustvakten på nytt vid varje gryning. Till sist finns inga roddare kvar som kan föra familjerna över fjorden."],
    ["I de låga fjordarnas båthus har folk hängt upp rep åt dem som inte längre når sina kajer.", "Om sjunde vågen täpper till fjordarna hamnar de avlägsna vintergårdarna bortom all hjälp till sjöss."]
  ],
  south: [
    ["Vid solhelgedomarna speglar bevattningsbassängerna samma bleka ljusrand timme efter timme.", "Om den samlade gryningen träffar terrasserna brinner broarna som leder från hamnstäderna till deras dricksvattenkällor."],
    ["Vågmästarna har räknat samma spannmålslass tre gånger och börjar hitta de dödas namn i kvittenserna.", "När belägringen börjar om slår stadsportarna igen innan vattenkaravanerna hinner ut. Gårdarna utanför muren blir utan vatten också denna gång."],
    ["Bärarna har fyllt lastkrus ovanför vågmärkena medan taken på den gamla staden reser sig ur vattnet.", "Om vattnet slår över kustens cisterner måste alla städer som överlevt dela samma karavanled till dricksvattnet."]
  ],
  elves: [
    ["De unga silverträden har vikt ihop sina skott under ljuset som aldrig hinner bli morgon.", "Om den samlade gryningen träffar färdskogarna dör fröträden som flera lundar behöver för att kunna resa nya hus."],
    ["I rådsgläntan sjunger barnen en gravvisa som de vuxna ännu inte hunnit skriva.", "Varje gryning måste vårdarna laga samma angripna rotbro. Ingen hinner fram till grannlundarna, där de sårade fortfarande väntar."],
    ["När vattnet drar sig tillbaka står strandens silverträd med sina kala rötter i luften.", "Om sjunde vågen river upp saltskogarna når vågen även de inre lundar som träden har skyddat i generationer."]
  ],
  orcs: [
    ["Runt edstenen pekar vindflöjlarna mot den ljusa randen, men inget av lägren ser solen gå upp.", "Om den bundna gryningen når betena samlas hela gränsens hjordar vid ett enda oskadat vad utan foder nog åt alla."],
    ["En spejare hittar sin edsstav i en död ryttares hand, fast staven ännu hänger vid den egna sadeln.", "När slaget börjar om flyr lägren längs samma trånga väg. För varje gång lämnar de fler köttdjur kvar vid vadet under härarnas pilar."],
    ["På de torra vadens botten ligger följenas båtar kvar som om floden aldrig ska återvända.", "När sjunde vågen når de låga lägren går foderförråden förlorade och de fria klanerna måste välja närmaste höjd tillsammans."]
  ],
  dwarves: [
    ["Mässingsmärkena i de övre schakten lyser rött från en sol som aldrig går upp.", "Om hela gryningen träffar de yttre portarna stängs de övre schakten. Då får de djupa salarna ingen frisk luft."],
    ["I portregistret står att tre gruvarbetare gick ut i morgon bitti. Portvakten kan peka ut alla tre. De arbetar ännu i gången innanför porten.", "Varje gång härarna når porten fäller vakterna gallren. Gruvarbetarna som kommer hem från nattskiftet blir kvar utanför utan någon annan väg in."],
    ["Lastvakterna bär upp säckar från kajgången. Vattnet har dragit sig tillbaka och de vill hinna undan innan det kommer igen.", "Om sjunde vågen bryter igenom bergsportarna kan de djupa förråden fyllas innan folket i de nedersta salarna har nåtts av varningen."]
  ]
};

const epicProtectorOffset = stories.length;
stories.push(...epicProtectorStories);
const epicSceneColors = ["amber", "red", "blue", "green", "violet"];
for (const epic of epicProtectorStories) {
  const scenes = epic.cards.map(([title, place, read, situation, action, success, failure], index) => ({
    title, place, read, situation, dispute: situation, action, success, failure, color: epicSceneColors[index]
  }));
  adventures.push({ mission: epic.mission, goal: epic.goal, reward: epic.reward, continuation: epic.continuation, scenes });
}

    const journeyColors = [
      { id: "lure", color: "blue", label: "Lockelse och mål" },
      { id: "route", color: "red", label: "Väg och villkor" },
      { id: "discovery", color: "green", label: "Upptäckt och beslut" }
    ];
    const journeyOptions = {
      lure: [
        { title: "Klockan bortom dimgränsen", place: "en kust som saknas på alla sjökort", sign: "Varje gryning hörs en klocka från havets tomma rand. När dimman lättar syns en trappa av svart sten, men bara i några ögonblick.", goal: "finna vem som ringer och vad trappan leder till innan dimman sluter sig för vintern", question: "Är det den försvunna hamnen ni söker, eller rösten som tycks känna era namn?" },
        { title: "Stjärnfröet i norr", place: "fjällpasset där inga kompassnålar står stilla", sign: "En stjärna har fallit bakom de yttersta bergen. På nätterna lyser dess spår genom snön och visar en väg som inte fanns dagen före.", goal: "nå nedslagsplatsen före vårfloden och ta reda på varför nattens stjärnor börjar slockna", question: "Följer ni ljuset upp i bergen eller vänder ni tillbaka för att varna byarna?" },
        { title: "Den gröna ön som vandrar", place: "de yttersta öarna i Stormbältet", sign: "Fiskare berättar om en skogsklädd ö som flyttar sig mellan horisonterna. Trädens kronor bär frukt mitt i vintern, och fåglarna som återvänder därifrån talar med mänskliga röster.", goal: "hitta ön medan den ännu syns och upptäcka vad som får den att vandra", question: "Följer ni öns spår eller de försvunna sjöfarare som senast var där?" },
        { title: "Vägen ritad i aska", place: "de gamla askfälten bortom rikets sista vägmärke", sign: "Efter ett askregn ligger en väg ritad över den svarta marken. Den pekar mot en plats som kartograferna strök ur krönikorna efter den stora tystnaden.", goal: "följa vägen innan nästa vind suddar ut den och finna varför platsen gömdes", question: "Vad är viktigast att föra hem: platsens namn, dess invånare eller sanningen om varför den försvann?" },
        { title: "Sången under glaciären", place: "isen där tre bergskedjor möts", sign: "En sång hörs genom glaciären när solen står som lägst. Isen har spruckit i cirklar runt en mörk öppning och varje vers får sprickorna att växa.", goal: "finna sångens källa innan glaciären brister och släpper ut det som rör sig därunder", question: "Följer ni melodin djupare eller söker ni först ta reda på vem som försöker hålla den tillbaka?" }
      ],
      route: [
        { title: "Över den sovande ryggen", path: "en bergsrygg som bara kan korsas när den ligger stilla", condition: "Stenarna rör sig under fötterna och varje lägereld får en annan väg att öppna sig längre fram.", price: "Om ni går vilse kan ni komma ut på andra sidan utan samma sällskap som gick in.", choice: "Ni kan hålla er till den markerade leden, följa de färska fotspåren eller låta en lokal vägvisare välja när ni måste lämna stigen." },
        { title: "Genom vattenlandet", path: "ett sjunket slättland som blottas två gånger per månad", condition: "Vid ebb sticker hustaken och trädtopparna upp över vattenytan, men kanalerna flyttar sig mellan varje ebb.", price: "Dröjer ni för länge försvinner den torra vägen och de som väntar på er på andra sidan blir utan hjälp.", choice: "Ni kan färdas lätt och snabbt, föra med er människor som inte kan lämnas kvar eller söka en högre väg genom de översvämmade tornen." },
        { title: "Under den röda kronan", path: "en skog där varje stig följer en annan årstid", condition: "Bladen skiftar från vårgrönt till höstguld kring er, och välbekanta röster hörs från platser där ingen står.", price: "Den som svarar på en röst kan få en genväg, men skogen behåller minnet av det som sades.", choice: "Ni kan hålla ihop och gå långsamt, låta en av er tala med skogen eller följa de ljus som rör sig mellan träden." },
        { title: "Förbi väktarnas gräns", path: "en gammal gräns som saknas på nya kartor", condition: "Väktarna kräver att varje resenär lämnar något som visar vad de tänker göra bortom gränsen.", price: "Utan deras tillstånd kan ni fortsätta, men ingen av väktarnas leder kommer längre att stå öppna för er.", choice: "Ni kan förhandla om ett gemensamt löfte, visa vad ni redan funnit eller ta en obevakad stig som väktarna vägrar beskriva." },
        { title: "Över den vindlösa vidden", path: "ett slättland där vindarna stannar vid horisonten", condition: "Ni kan gå fort över vidden. Men röken från lägereldarna ligger kvar, och den som tappar bort följet hör bara ropen från närmaste tält.", price: "Om ni tappar varandra kan ni nå målet utan dem som vet hur ni ska finna hem.", choice: "Ni kan bygga signaleldar, hålla samman genom att färdas långsamt eller skicka en mindre grupp före resten." }
      ],
      discovery: [
        { title: "Målet väntar på en annan återkomst", sign: "Vid målet finns spår av någon som kommit fram före er och lämnat en noggrant uppställd välkomstgåva. Den är daterad med ett årtal som ännu inte inträffat.", reveal: "Spåren antyder att platsen väntar på en framtida färd och att era val längs vägen redan ingår i dess historia.", decision: "Ni kan följa anvisningen som lämnats, ändra det första ledet eller försöka ta er därifrån utan att röra något.", cost: "Varje väg påverkar vilken berättelse som återvänder med er." },
        { title: "Den okända platsen är inte tom", sign: "En rökstrimma stiger från den plats ni sökt. Där finns människor som känner igen era sigill, men deras krönikor beskriver ert hem som en plats ingen längre kan nå.", reveal: "De ber er inte om räddning. De vill veta om ni kommit för att öppna vägen, stänga den eller ta med någon därifrån.", decision: "Ni kan berätta vad ni vet, dölja varför ni kom eller fråga vad som hänt med den väg de en gång kände.", cost: "Vad ni än avslöjar blir det första som når hem när vägen öppnas igen." },
        { title: "Fyndet bär ett pris", sign: "Det ni sökt finns där, men sitter sammanvuxet med platsens liv: en källa, en växt, en väktare eller en hel bosättning.", reveal: "Att ta fyndet med er förändrar platsen. Att lämna det kvar betyder att gå hem utan det svar eller den resurs som drog er hit.", decision: "Ni kan leta efter ett sätt att skilja fyndet från platsen, byta något av motsvarande värde eller avstå från målet.", cost: "Beslutet avgör vem som får bära följderna av upptäckten." },
        { title: "Vägen är själva upptäckten", sign: "När ni når fram försvinner den tydliga plats ni följt. I dess ställe ligger tecken från era egna vägval: märken där ni vände, stannade eller tog en genväg.", reveal: "Det verkar som om målet inte är en plats utan ett sätt att färdas, och att någon i ert följe redan vet hur det ska användas.", decision: "Ni kan undersöka vem eller vad som lämnat tecknen, använda vägen en gång till eller förstöra märkena innan fler hittar dem.", cost: "En väg som kan öppnas igen kan också följas av andra." },
        { title: "Någon annan har rätt att välja", sign: "Vid målet möter ni en person som känner till er färd. Personen har väntat här för att be er ta med ett budskap hem.", reveal: "Budskapet kräver ett beslut från dem som bor bortom den kända världen också. De tänker inte låta er tala för dem utan att först få veta vad ni tänker göra.", decision: "Ni kan ta budskapet ordagrant, förhandla om vad ni lovar eller återvända utan att föra det vidare.", cost: "Ert val kan skapa en förbindelse, men det kan också göra er till osäkra vittnen." }
      ]
    };
    const lureDetails = [
      {
        background: "Varje morgon saknas ännu en stjärna på den norra himlen. För tre nätter sedan föll ett ljus bakom de yttersta bergen, och dess spår ligger kvar som en stig i snön.",
        custom: "Fjällfolket tänder lyktor i sina högsta fönster, men ljusen där uppe svarar inte längre.",
        echo: "Vid rikets sista rastgård ligger en karta uppslagen på bordet, med en väg inritad där ingen väg fanns i går.",
        horizon: "När vårfloden bryter upp isen kan spåret försvinna, och ännu fler stjärnor kan slockna.",
        openingReadAloud: "Snön lyser blå i mörkret. Ovanför fjällpasset saknas ett stjärnkluster, och bakom kammen stiger en tunn strimma av ljus. En kvinna med en sprucken kikare håller fram en karta vars bläck fortfarande rör sig. ‘Den leder till nedslagsplatsen’, säger hon. ‘Men vi måste gå nu.’",
        openingSituation: "Kartografen har följt stjärnornas försvinnande i flera månader. Hon kan visa den första delen av leden, men byarna nedanför har ännu inte varnats för vårfloden.",
        openingAction: "följa ljusspåret, fråga ut kartografen eller vända om för att varna byarna",
        openingSuccess: "Kartografen lämnar över sin karta och visar var den okända leden börjar.",
        openingFailure: "Spåret döljs av snöfall. Kartografen kan ändå leda er till den sista rastgården, men byarna får ingen varning innan gryningen."
      },
      {
        background: "I tre år har sjöfarare talat om en grön ö som dyker upp långt bortom de sista fyrarna. I natt kom en båt hem utan besättning, full av färsk frukt och saltvatten som rinner uppför skrovet.",
        custom: "Fiskarna känner igen ön på fåglarna som kommer tillbaka därifrån, fast deras vingar bär frön från träd ingen i riket har sett.",
        echo: "Den övergivna båten har lagt sig mot bryggan med fören vänd ut mot havet, som om strömmen pekar vidare.",
        horizon: "Om vinden vänder före nästa nymåne försvinner den enda färdväg som återstår.",
        openingReadAloud: "Vattnet i brunnen smakar plötsligt salt. På ytan flyter en grön frukt med färska frön i skalet; en äldre lots känner igen dem från en ö som bara syns mellan två horisonter. ‘Den är tillbaka’, säger hon. ‘Vi måste finna vägen innan den flyttar sig igen.’",
        openingSituation: "Lotsen kan föra er till platsen där ön senast syntes. Samtidigt söker familjer efter de sjöfarare vars båt kommit hem utan dem.",
        openingAction: "be lotsen sätta segel, undersöka den tomma båten eller hjälpa familjerna att följa de första spåren",
        openingSuccess: "Ni får en kurs mot ön och en lista över de personer som senast seglade ut.",
        openingFailure: "Lotsen vägrar lämna hamnen utan ett löfte om att ni söker efter de saknade. Tidvattnet hinner vända medan ni förhandlar."
      },
      {
        background: "Ett askregn har blottat en väg över mark som varit svart och tom sedan den stora tystnaden. Den leder till en stad som ströks ur alla kartor, och dess klockor ringer nu under askan.",
        custom: "Den som minns stadens namn får det inte längre att fastna i skrift; bläcket bleknar innan pennan lämnar pergamentet.",
        echo: "En kringvandrande skrivare bär med sig ett enda ark där vägen ännu syns, men varje vindpust suddar ut en bit av den.",
        horizon: "Nästa askvind kan sudda ut leden och göra staden omöjlig att finna igen.",
        openingReadAloud: "En skrivare lägger ett askgrått ark på bordet. En väg syns där ingen fanns förut, men linjen bleknar medan ni ser på. ‘Den leder till en stad som ströks ur alla kartor’, säger hon. ‘Nästa vind kan sudda ut den helt.’",
        openingSituation: "Skrivaren har hittat vägen men kan inte själv följa den. Hon vill föra hem ett namn som bevis för att staden finns.",
        openingAction: "skydda kartan, hjälpa skrivaren att minnas det bortglömda namnet eller ge er av innan askan täcker leden",
        openingSuccess: "Ni bevarar en läsbar del av kartan och får ett namn att söka efter i staden.",
        openingFailure: "Vinden suddar ut den första vägsträckan. Skrivaren minns ändå riktningen, men inte längre vem som först gav henne kartan."
      },
      {
        background: "En sång har hörts genom den norra glaciären varje gång solen står som lägst. Sedan sången började har sprickorna vuxit, och byarna nedanför har flyttat sina hus bort från isälven.",
        custom: "De äldsta i dalen säger att melodin sjöngs för att hålla något kvar under isen, inte för att kalla det upp.",
        echo: "Vid dalens sista bro sitter en tom släde fastfrusen med ett notblad på sätet; de sista tonerna är skrivna med en hand som skakar.",
        horizon: "När glaciären brister kan isälven nå byarna innan någon hinner föra bort boskapen.",
        openingReadAloud: "En ton går genom marken under era fötter. Från glaciären faller snö i långa sjok och den frusna älven darrar i sin fåra. En herde håller fram ett notblad som hittats på en övergiven släde. ‘Sången har ändrat vers’, säger hon. ‘I natt svarade någon där nere.’",
        openingSituation: "Herden känner igen den gamla melodin och kan visa en trygg väg till isens kant. Hon vill först veta om ni tänker tysta sången eller ta reda på vem som sjunger.",
        openingAction: "följa herden till glaciären, undersöka notbladet eller hjälpa byarna att flytta boskapen",
        openingSuccess: "Herden visar er var sprickorna började och var sången hörs starkast.",
        openingFailure: "Ett nytt ras stänger den vanliga leden. Herden känner en farligare väg genom isrännan, men byborna förlorar tid att flytta sina djur."
      },
      {
        background: "På en kust som saknas på sjökorten hörs en klocka varje gryning. Skepp som följer ljudet kommer tillbaka med tomma hytter och våta fotspår som fortsätter från däck ut över havet.",
        custom: "Klockans slag blir tydligare när dimman sluter sig kring fyrarna, och varje gång den ringer saknas ett nytt namn i hamnens liggare.",
        echo: "En fyrvaktare har ritat en trappa av svart sten på sin dörr; hon såg den resa sig ur havet för ett ögonblick innan dimman tog den.",
        horizon: "När vinterdimman stänger kusten kommer inga skepp längre att kunna följa klockan tillbaka.",
        openingReadAloud: "Ett klockslag hörs genom vattnet, fast ingen klocka finns i närheten. En fyrvaktare lägger fram vittnesmål från skepp som kommit tillbaka utan besättning. ‘Varje gång det ringer saknas ett namn’, säger hon. ‘Någon måste följa ljudet till dess källa.’",
        openingSituation: "Fyrvaktaren har samlat vittnesmål från de skepp som återvänt. Hon tror att klockan är en varning, men en försvunnen hamnkapten kan fortfarande vara vid liv.",
        openingAction: "följa klockans riktning, jämföra vittnesmålen eller söka efter hamnkaptenens sista skepp",
        openingSuccess: "Vittnesmålen visar var dimman först öppnar sig och vilken väg det försvunna skeppet tog.",
        openingFailure: "Klockan tystnar innan ni hinner jämföra berättelserna. Fyrvaktaren ger er sin enda riktning, men kan inte lova att den leder tillbaka."
      }
    ];
    const lureSignals = [
      "Vargarna har börjat söka sig mot ljusspåret och vägrar gå in i byarna efter mörkrets inbrott.",
      "En snäcka på bryggan bär färsk svart sand från en strand som inte finns på den här kusten.",
      "Ett barn skrev stadens namn i askan; bokstäverna bleknade innan någon hann läsa dem högt.",
      "En herde fann gyllene fjädrar långt nedanför glaciären, där inga fåglar övervintrar.",
      "Vid varje klockslag blir ännu ett hus tomt, men inga dörrar har öppnats från insidan."
    ];
    const lureDetailOrder = [4, 0, 1, 2, 3];
    journeyOptions.lure = journeyOptions.lure.map((item, index) => {
      const detailIndex = lureDetailOrder[index];
      return { ...item, ...lureDetails[detailIndex], sign: lureSignals[detailIndex] };
    });
    const routeDetails = [
      { background: "Vägens stenryggar flyttar sig när någon i följet tappar modet.", echo: "Längs vägen väntar ett gammalt vägmärke som visar en annan riktning för varje resenär.", sceneReadAloud: "Framför er lutar bergsryggen, fast vinden står stilla. Stenarna skrapar mot varandra under snön, och den markerade leden delar sig vid ett vägmärke utan inskrift.", situation: "Bergsryggen rör sig i korta skov. Varje lägereld får en ny sidoväg att öppna sig, men en del av lederna slutar vid branta stup.", action: "säkra ett rep över kammen, följa fotspåren eller låta vägvisaren välja den första av de rörliga lederna", success: "Följet passerar kammen tillsammans och får syn på nästa fasta landmärke.", failure: "Ett ras delar gruppen på var sin sida av kammen. Alla kan fortsätta, men ingen vet längre om de följer samma led." },
      { background: "Tidvattnet visar vägar över slätten men lämnar de lägsta tornen åt strömmen.", echo: "På en tornvägg syns en ristad höjdmarkering som inte finns på någon karta.", sceneReadAloud: "Vattnet drar sig undan och blottar takåsar, stentrappor och en smal gata. Längre ut slår vågorna mot de översta tornen. En klocka klämtar under ytan när ebbens sista minut närmar sig.", situation: "Den torra vägen flyttar sig med tidvattnet. Följet måste avgöra om det ska hinna över nu eller vänta på nästa ebb.", action: "gå över innan vattnet vänder, söka en högre väg genom tornen eller hjälpa dem som fastnat på hustaken", success: "Ni når den andra stranden med en säker markering av var nästa ebbväg öppnas.", failure: "Vattnet skiljer följet åt och en del av packningen förs bort. De kan ändå ta sig upp på tornen och fortsätta när strömmen vänder." },
      { background: "Skogens årstider skiftar mellan stigarna, och rösterna där inne känner igen resenärer som aldrig varit där.", echo: "En rad röda löv ligger på marken trots att träden ovanför bär vårblommor.", sceneReadAloud: "En smal stig går genom träd med både knoppar och vissnade löv. På andra sidan gläntan hörs någon ropa ett av era namn, fast ingen i följet känner igen rösten.", situation: "Skogen leder varje resenär mot en stig som passar en annan årstid. Den som svarar på en främmande röst får en genväg men lämnar skogen ett minne.", action: "gå ihop utan att svara, följa rösten eller låta en person gå först och märka ut vägen tillbaka", success: "Ni hittar varandra på andra sidan gläntan och lär er vilket tecken som visar den riktiga stigen.", failure: "En person i följet kommer ut före de andra och minns inte längre vem som gav dem färdrådet." },
      { background: "Väktarna släpper bara igenom följen som berättar vad de tänker göra bortom gränsen.", echo: "På gränsstenen finns ett nytt namn ristat under alla gamla eder.", sceneReadAloud: "Två väktare står vid gränsstenen med händerna tomma. Den ena vänder på en blank bok; den andra pekar på ett nytt namn som huggits under de gamla ederna.", situation: "Väktarna vill veta vilket ansvar följet tar för vad det hittar. De kan inte tvinga er att stanna, men deras leder är de enda som finns på era kartor.", action: "avge ett gemensamt löfte, fråga vem som ristat det nya namnet eller ta den obevakade stigen", success: "Väktarna visar den säkra leden och berättar vem som passerade före er.", failure: "Ni får fortsätta utan deras hjälp, men de stänger porten bakom er och lämnar ingen väg tillbaka på kartan." },
      { background: "På den vindlösa vidden kan tält resas var som helst. Det är svårare att hitta dem igen när kvällsröken skymmer marken.", echo: "Runt en slocknad signaleld står fotspår vända inåt, som om följet väntade på någon som aldrig kom.", sceneReadAloud: "Ert tyg hänger slappt och röken från lägerelden stiger rakt upp. Långt framför er står en ensam vagn med hjulen vända åt varsitt håll; någon har lämnat en lykta brinnande på marken.", situation: "Följet kan gå fort över den öppna vidden, men signaler når inte långt. En ensam grupp kan hinna först och ändå sakna vägen hem.", action: "bygga signaleldar, hålla samman i långsammare takt eller skicka en liten grupp till vagnen", success: "Ni finner en vägvisare som känner igen er riktning och kan leda följet vidare.", failure: "Elden slocknar innan alla samlats. En del av följet når vagnen först och måste vänta utan att veta om de andra är nära." }
    ];
    journeyOptions.route = journeyOptions.route.map((item, index) => ({ ...item, ...routeDetails[index] }));
    const discoveryDetails = [
      { background: "Välkomstgåvan är uppställd åt ett följe som ännu inte kommit fram.", echo: "En av gåvans inskrifter bär samma märke som er karta.", place: "vid den öppna salen bortom leden", readAloud: "En lampa brinner i en sal där taket fallit in. På bordet står en välkomstgåva täckt av rimfrost, och bredvid den ligger en lista med era namn, skrivna med en handstil ingen av er känner igen.", situation: "Fyndet antyder att platsen väntat på er. Någon har lämnat anvisningar för en framtida färd, men de beskriver val ni ännu inte gjort.", action: "följa anvisningen, ändra dess första led eller lämna allt orört", success: "Ni ser vilka följder de olika vägvalen kan få innan ni bestämmer er.", failure: "Ett av tecknen på listan bleknar medan ni undersöker gåvan. Ni måste besluta med en del av följderna fortfarande okända." },
      { background: "Invånarna har väntat länge på att en väg till ert hem ska öppnas.", echo: "På deras karta kallas ert rike för den plats som slutade svara.", place: "vid den avlägsna bosättningens port", readAloud: "Bakom porten står människor med lyktor och ett tomt bårtäcke mellan sig. En äldre kvinna känner igen ert riksvapen men böjer sig inte för det.", situation: "Invånarna vill veta om ni kommit för att öppna vägen, stänga den eller hämta någon därifrån. De tänker inte låta er tala för dem utan att först få veta vad ni avser.", action: "berätta varför ni kom, dölja ert uppdrag eller fråga vad som hänt med vägen mellan världarna", success: "Invånarna berättar vad de själva riskerar och låter er föra deras svar vidare.", failure: "Porten stängs innan ni får deras fulla förtroende. Ett barn räcker er ändå en karta innan de vuxna hinner stoppa det." },
      { background: "Fyndet är sammanvuxet med platsens liv och kan inte tas med utan att något annat förändras.", echo: "Runt det ni sökt växer samma blomma som vid byarnas gamla brunnar.", place: "vid det som varit färdens mål", readAloud: "Det ni sökt ligger framför er, invävt i rötter, sten och levande ljus. När ni närmar er drar sig allt omkring det samman, som om platsen håller andan.", situation: "Att ta fyndet med er förändrar platsen. Att lämna det kvar betyder att återvända utan det svar eller den resurs som drog er hit.", action: "försöka skilja fyndet från platsen, erbjuda något av motsvarande värde eller avstå från målet", success: "Ni finner vad förändringen skulle innebära för dem som lever här innan ni väljer.", failure: "Platsen reagerar på ert ingrepp och en del av fyndet går förlorad. Frågan om vad ni gör med resten kvarstår." },
      { background: "De tecken ni följer leder inte till en plats utan till en väg som verkar minnas varje avfärd.", echo: "Det senaste märket visar ert eget vägskäl, innan ni hunnit välja det.", place: "vid stigarnas sammanflöde", readAloud: "Tre stigar möts där ingen karta visar en korsning. På den första syns era fotspår på väg in. På den andra går de tillbaka, och på den tredje bär spåren någon annans packning.", situation: "Målet verkar vara en färdväg som kan öppnas igen. Om ni använder den kan andra följa efter; om ni förstör tecknen kan ingen veta vad som fanns bortom dem.", action: "undersöka vem som lämnat de andra spåren, använda vägen en gång till eller förstöra märkena", success: "Ni ser vilka spår som är era och vilka som kommer från någon som gått före.", failure: "Spåren börjar förändras medan ni följer dem. Ni hittar inte vem som kom före, men märker att någon nu följer er." },
      { background: "Budbäraren ber er föra hem ett löfte som också måste godkännas av dem ni mött här.", echo: "På budets sigill sitter ett avtryck som ännu inte finns i ert rikes arkiv.", place: "vid den väntande budbärarens härd", readAloud: "En ensam budbärare sitter bredvid en liten eld. När ni kommer närmare viker hon ihop ett brev men håller kvar sigillet i handen.", situation: "Budet gäller en förbindelse mellan två platser, men de som bor här vill inte att ni lovar något i deras namn.", action: "ta med budet ordagrant, förhandla om ett löfte ni kan stå för eller återvända utan att föra det vidare", success: "Budbäraren berättar vilka som måste rådfrågas innan någon överenskommelse gäller.", failure: "Hon låter er ta med brevet men river bort sigillet. Hemma kommer ingen att veta vem som skickat det." }
    ];
    journeyOptions.discovery = journeyOptions.discovery.map((item, index) => ({ ...item, ...discoveryDetails[index] }));
    const journeyRealms = {
      south: {
        name: "Sydrikena",
        opening: "Solskivor över helgedomens port blänker i bassängen; vattenrännan är nästan torr.",
        scenePlaces: ["verkstaden vid den målade helgedomen", "den skuggade rådsgården", "brunnen under marknadsvalven", "den gamla bevattningsrännan", "karavanserajens innergård"],
        routeEcho: "Karavanserajens vägvisare mäter färder i fyllda vattenkrus och kan kalla in en ledkännare.",
        decisionEcho: "I Sydrikena avgörs färdvägar ofta genom vem som kan dela vatten och hålla leden öppen för fler än ett följe.",
        localScene: { title: "Vatten åt den långa färden", readAloud: "På karavanserajens innergård har bärarna ställt vattenkrus i en ring. En vägvisare räknar dem två gånger och vägrar lägga till ett till. Hon säger att den som går bortom kartan måste ta vatten från någon annan som redan väntar.", situation: "Vägvisaren kan visa en färdväg, men karavanen saknar vatten för både resan bort och hemresan.", action: "förhandla om hur vattnet delas, finna en annan källa eller lova att föra med er någon som inte kan resa ensam", success: "Vägvisaren delar med sig av sin rutt och anger var en säker vattenplats finns.", failure: "Karavanen lämnar utan er. Ni kan följa efter, men måste söka vatten längs vägen." }
      },
      north: {
        name: "Nordländerna",
        opening: "Rimfrost ligger över långhusets ristade dörr; rök från härden driver lågt mellan taken.",
        scenePlaces: ["runesmedjan vid långhuset", "tinghallen kring långelden", "källan under granarna", "den gamla passporten", "vaktstugan av grova stockar"],
        routeEcho: "I Nordländerna binds färdråd i runade remmar så varje följeslagare minns samma led när spåren täcks av snö.",
        decisionEcho: "I Nordländerna väger ett färdlöfte tungt först när vittnen från både gårdarna och långhuset har hört det.",
        localScene: { title: "Vaktstugan vid de sista spåren", readAloud: "Vid vaktstugan ligger tre par skidor lutade mot väggen. Två spejare pekar åt varsitt håll; mellan dem sitter en ung vägvisare med snö i håret och en obruten runrem i handen. Ingen vill lämna stugan innan någon sagt vilken stig som ska hållas öppen.", situation: "Spejarna har sett två leder bortom de kända fjällpassen, men deras tecken motsäger varandra.", action: "jämföra spåren, låta vägvisaren läsa runremmen eller välja en led innan vädret vänder", success: "Vägvisaren visar ett märke som båda spejarna känner igen och gruppen får en gemensam kurs.", failure: "Snöfallet täcker ett av spåren. Spejarna skiljs åt och gruppen måste välja utan att veta vem som hittat rätt." }
      },
      heartlands: {
        name: "Hjärtlanden",
        opening: "Milstolpen vid väghelgedomen är mörk av regn, och små stenar ligger i en ring kring dess fot.",
        scenePlaces: ["hantverksgården vid marknaden", "rådssalen vid brofästet", "brunnen vid vägkorset", "den gamla landsvägens brofäste", "härbärget där resande lämnar vägnyheter"],
        routeEcho: "Vid väghelgedomarna lägger resande små stenar för att minnas det gamla löftet till floden och vilka som hjälpte dem längs vägen.",
        decisionEcho: "I Hjärtlanden får ingen ensam vägägare tala för dem som bor längs leden; de berörda byarna måste själva svara.",
        localScene: { title: "Stenarna kring väghelgedomen", readAloud: "I härbärget har resande lagt små stenar runt en uppslagen karta. En äldre vägvisare flyttar en sten från bron till den okända delen av kartan och ber er säga vem ni tänker hjälpa om leden öppnas.", situation: "Vägvisaren känner till en gammal genväg, men den går över mark där flera byar har ett gemensamt löfte om fri passage.", action: "ta reda på vilka byar berörs, lova hur färden ska användas eller välja den längre landsvägen", success: "Resandena delar sina vägnyheter och visar hur ni kan färdas utan att bryta löftet.", failure: "Vägvisaren håller inne genvägen. Ni kan ändå fortsätta, men byarna får ingen varning om er passage." }
      },
      elves: {
        name: "Alvlanden",
        opening: "Silverblad rör sig utan vind över de levande husen; vid roten ligger en skål med färskt vatten.",
        scenePlaces: ["verkstaden i den levande eken", "rådsgläntan under de äldsta grenarna", "källan under silverbladen", "rotbron över den mörka sänkan", "skyddet i det ihåliga trädet"],
        routeEcho: "I Alvlanden visar levande rötter ibland en ny stig, men de drar sig undan om resenärer skadar det som ger dem fäste.",
        decisionEcho: "I Alvlanden vill de som vårdar en plats veta vad en upptäckt kommer att göra med den innan de visar vägen dit.",
        localScene: { title: "Rådsgläntans växande stig", readAloud: "I rådsgläntan har en rot vuxit över den vanliga stigen. En vårdare håller en hand mot barken och lyssnar. När hon drar tillbaka fingrarna syns ett nytt löv i hennes hand, silverblankt på ena sidan och mörkt på den andra.", situation: "Rotbron kan leda er till en stig ut ur lunden, men den öppnas bara om ni kan förklara vad ni tänker söka och föra tillbaka.", action: "berätta vad ni vet, erbjuda ett frö eller en berättelse som vägvisaren kan ta med sig, eller söka en annan stig", success: "Vårdaren visar en levande led som håller tills ni passerat.", failure: "Rötterna sluter sig kring bron. Ni får gå en längre väg och lämnar lunden utan dess vägvisare." }
      },
      orcs: {
        name: "Orcrikena",
        opening: "Vindflöjlarna har vänt sig mot marken runt den väderbitna edstenen; lägren ligger samlade intill.",
        scenePlaces: ["hantverkslägret vid klanens edsten", "rådscirkeln kring den gemensamma elden", "vattenplatsen för klanens hjordar", "höjden med de ristade vägstenarna", "det gemensamma långhuset"],
        routeEcho: "Vid edstenen pekar vindflöjlarna ut vilka läger är skyldiga färdhjälp och vilka redan har skickat sina spejare.",
        decisionEcho: "I Orcrikena måste ett färdlöfte sägas inför dem som delar leden och försvarar lägren, inte bara inför en hövding.",
        localScene: { title: "Spejarna vid den gemensamma elden", readAloud: "Runt den gemensamma elden ligger spjut och tomma vattenläglar. En spejare har lagt en ritad stig mellan dem, men två läger har satt varsin sten över samma vägskäl.", situation: "Spejarna kan leda er förbi den kända gränsen, men lägren är oense om vilka som får använda stigen och vem som bär risken.", action: "be båda lägren tala, erbjuda er att bära en del av färden eller följa den omarkerade leden", success: "Spejarna enas om en rutt och lånar er ett tecken som visar vilka läger kan hjälpa.", failure: "Ett läger tar bort sin sten och spärrar den vanliga stigen. Ni måste hitta ett annat vägskäl." }
      },
      dwarves: {
        name: "Dvärgrikena",
        opening: "Mässingsmärken längs den uthuggna gången leder fram till en port av mörk järnsten.",
        scenePlaces: ["smedjan vid klanporten", "rådssalen kring den djupa härden", "cisternen under mässingsmärkena", "bergportens gamla reglerverk", "vaktkammaren uthuggen ur berget"],
        routeEcho: "Mässingsmärken längs gångarna visar vem som passerat, men ett nytt märke räknas inte som en led förrän väktarna har prövat den.",
        decisionEcho: "I Dvärgrikena kräver en ny färdväg både en anteckning i portregistret och ett löfte om hur resenärer ska hitta hem.",
        localScene: { title: "Portregistret utan återväg", readAloud: "I vaktkammaren ligger ett öppet register bredvid tre mässingsmärken. Den äldsta väktaren väger ett märke i handen och frågar vilken av er som skriver in återvägen.", situation: "Portvakten kan öppna den gamla gången, men vill inte lämna en led om ingen ansvarar för att föra tillbaka dem som följer efter.", action: "skriva in en återväg, erbjuda en ledsagare eller söka en gång som inte finns i registret", success: "Väktaren stämplar ett nytt märke och visar var den okända gången börjar.", failure: "Portvakten vägrar öppna den gamla gången. Ni kan ändå hitta en spricka i berget, men den går bara att passera åt ett håll." }
      }
    };
    const journeyNpcs = [
      { name: "Tiril Vargstig", role: "kartläsare från ett tidigare följe", place: "vid ett vägmärke", readAloud: "En kvinna sitter på huk vid vägmärket och skrapar bort gammalt bläck. Hon reser sig när hon hör er och håller fram en bit av en karta.", situation: "Tiril lämnade sitt följe när de valde olika vägar. Hon kan visa en led framåt, men vill veta om ni tänker återvända samma väg.", action: "jämföra kartfragmenten, erbjuda henne plats i följet eller hjälpa henne leta efter de andra", success: "Tiril visar var vägen delar sig och vilken led som fortfarande går att följa tillbaka.", failure: "Tiril följer med utan att lämna ifrån sig kartan; hon tänker själv avgöra när hon kan lita på er." },
      { name: "Broder Oren", role: "väktare av ett övergivet härbärge", place: "i ett vägkapell", readAloud: "En man i en sliten mantel sopar snö från kapellets tröskel. Inne brinner en enda lykta, fast den har ingen veke.", situation: "Oren vaktar ett gammalt löfte om att ge skydd åt alla som färdas förbi. Någon har nyligen brutit sig in och tagit en sida ur härbärgets gästbok.", action: "hjälpa honom hitta den saknade sidan, fråga vilka som sökte skydd senast eller be om nattkvarter", success: "Oren delar med sig av vad han vet om de resenärer som gått före.", failure: "Han ger er skydd men behåller sin kunskap tills den saknade sidan återlämnas." },
      { name: "Mara Kisel", role: "stenristare", place: "vid en gammal gränssten", readAloud: "En äldre kvinna knackar tre gånger på en sten. Svaret kommer inifrån berget, och hon ser på er som om hon väntat på just den tonen.", situation: "Mara kan läsa äldre vägmärken men vägrar tyda dem åt någon som redan bestämt vart färden ska leda.", action: "visa henne kartan, be henne pröva er riktning eller låta henne välja vilket märke ni undersöker", success: "Mara tyder ett märke som visar vad vägen kräver av dem som passerar.", failure: "Mara går därifrån. Ni kan fortsätta själva, men ett av de ristade tecknen förblir obegripligt." },
      { name: "Eder Långarm", role: "vagnsbyggare på väg hem", place: "vid en vält kärra", readAloud: "En man håller upp en trasig hjulring mot en vagn som ligger på sidan. En låda har spruckit och små klockor rullar ut i snön.", situation: "Eder vill få sin last över nästa gräns innan den som äger klockorna hinner ikapp. Han känner leden, men berättar inte varför han rest ensam.", action: "hjälpa honom laga vagnen, fråga om klockorna eller erbjuda sig att följa lasten till nästa läger", success: "Eder visar er en väg som håller för vagnar och berättar vem som väntar vid nästa läger.", failure: "Vagnen blir kvar. Eder går vidare till fots och tar med sig den enda karta han har." },
      { name: "Seli med kopparmasken", role: "sändebud från en plats bortom kartan", place: "vid lägerelden", readAloud: "En främling sitter vid en slocknad eld med en kopparmask i knät. Masken är varm trots frosten. När hon talar använder hon ett ortsnamn ni inte hört sedan barndomen.", situation: "Seli söker inte hjälp med färden; hon vill veta vad ni tänker göra när ni når målet och vem där hemma får veta om det.", action: "svara öppet, be henne berätta hur hon känner ert hem eller avstå från att svara", success: "Seli berättar vad hennes folk fruktar ska följa efter er tillbaka.", failure: "Seli lämnar lägret innan ni får ett svar. På marken ligger en kopparbricka med ert riksvapen." }
    ];
    const journeySideScenes = [
      { title: "Härbärget med två dörrar", place: "ett vägskjul av grå sten", readAloud: "Ett litet härbärge står ensamt vid leden. Dörren på framsidan är täckt av snö; från dörren på baksidan kommer ljus och ljudet av någon som dukar för fler än er.", situation: "Härbärget tycks ha två insidor, och den som går in genom den ena dörren kommer ut på en annan plats.", action: "välja en dörr, ropa in i byggnaden eller gå runt och undersöka fotspåren", success: "Ni hittar ett tecken som visar var de tidigare gästerna fortsatte.", failure: "En av era ägodelar blir kvar på andra sidan dörren, men gruppen kommer ut tillsammans." },
      { title: "Följet som väntar på fel väg", place: "en vindskyddad klippskreva", readAloud: "Ett följe har gjort läger i en klippskreva. Deras ledare håller vakt med ett draget svärd, men de andra packar redan ihop när de ser er.", situation: "De söker samma mål men har fått olika vägbeskrivningar. Deras karta visar en led som inte finns på er.", action: "jämföra kartorna, slå följe eller hjälpa dem hitta sin saknade vägvisare", success: "Ni hittar ett gemensamt riktmärke som kan hjälpa båda följen vidare.", failure: "Det andra följet bryter upp åt ett annat håll och lämnar efter sig en varning utan avsändare." },
      { title: "Bron som saknar andra stranden", place: "en bro över en djup dal", readAloud: "Bron sträcker sig från klippan men slutar i dimma. En lykta syns på andra sidan, där ingen strand borde ligga.", situation: "Bron svarar på röster och tar bara emot dem som säger vart de tänker gå härnäst.", action: "ropa till lyktan, pröva bron med ett rep eller berätta vart ni tänker färdas", success: "En stenstig framträder på andra sidan dimman.", failure: "Bron drar sig undan och lämnar er kvar på samma sida, men lyktan svarar med ett nytt tecken." },
      { title: "Den omvända marknaden", place: "en tom marknadsplats vid leden", readAloud: "Stånden är tomma, men varorna ligger kvar på borden. En handelsman packar ned era egna saker och säger att ni redan har betalat.", situation: "Marknaden byter bara till sig sådant som ännu inte hänt. Handelsmannen vet vilket vägval ni kommer att ångra, men priset är att lova honom en framtida tjänst.", action: "förhandla om tjänsten, ta reda på vad han vet eller lämna marknaden utan att köpa något", success: "Ni får veta vad som väntar efter nästa vägskäl utan att binda er till handelsmannen.", failure: "Ni lämnar ett löfte efter er, även om ingen minns att ni gav det." },
      { title: "Vädret som följer med", place: "en rygg av svart jord", readAloud: "Regnet faller bara över ert följe. På marken runt omkring är dammet torrt; över er slår åskan mot moln som rör sig i samma takt som ni.", situation: "Stormen växer när gruppen går åt olika håll och drar ihop sig när alla samlas. Den kan vara ett varsel eller en vakt.", action: "hålla ihop, dela upp er för att testa stormens gräns eller söka skydd under en ensam stenbåge", success: "Ni lär er hur stormen följer gruppen och kan avgöra när det är säkert att fortsätta.", failure: "Stormen slår sönder en del av utrustningen och lämnar ett märke som syns långt bortifrån." }
    ];
    const epicJourneys = [
      {
        title: "Kartan som flyttar kungarikena",
        realmKind: 0,
        lure: [
          {
            title: "Det lossnade gränsbladet",
            place: "övergången där de två rikenas vägmärken möts",
            background: "Tre städer längs gränsfloden har flyttats över till grannrikets strand. Kvar på den här sidan står bara deras murar. På kungarnas kartor löper en vit reva genom dalen där städerna låg.",
            custom: "Hovens kartografer försöker rita vägar tillbaka till städerna. Varje gång de drar ett nytt streck flyttas en by över till grannriket.",
            sign: "En spanare går ut genom sin gårdsgrind och upptäcker att den öppnar sig mot borggården i grannrikets fäste.",
            echo: "Längst ned på en lös kartbit syns kartsalen där de två rikenas första gräns drogs.",
            horizon: "Vid nästa soluppgång kan revan gå ihop. Då blir de flyttade städerna kvar på grannrikets mark.",
            goal: "nå den gemensamma kartsalen innan gränsen sluter sig",
            openingReadAloud: "Vägmärkena lutar åt varsitt håll som om marken under dem dragits isär. En budbärare kommer springande från grannriket med ert eget kungasigill i handen. Hon pekar på stadens mur som har flyttat ut i floden. ”I natt stod den fortfarande runt oss.”",
            alternativeReadAloud: "En budbärare kommer över en gräns som hennes egen väg inte gick över i går.",
            openingSituation: "Budbäraren bär halva en rivning av den stora kungskartan. Hon har sett porten till den gamla kartsalen men vet inte vilken sida av marken den ligger på nu.",
            openingAction: "foga ihop kartbitarna, fråga vilka stadsportar som flyttades eller sända ett bud till de hotade byarna",
            openingSuccess: "En milsten finns med på båda kartorna. Budbäraren visar hur ni tar er dit.",
            openingFailure: "Budbäraren förlorar kartrevan i tumultet. Ni hinner ändå till milstenen om ni ger er av innan marken flyttar sig igen."
          },
          {
            title: "De tre försvunna hamnarna",
            place: "kajen där färjan nu lägger till från en annan kust",
            background: "Tre hamnstäder har slitits loss från kusten och ligger nu som öar utanför grannrikets huvudstad. Samma natt rev de båda kungarna sina exemplar av kartan som band rikena till samma strandlinje.",
            custom: "Hovens kartografer följer hamnarnas färd över kartan. De vågar inte dra en ny kustlinje. Det skulle stänga den enda farled som fortfarande leder hem.",
            sign: "Resenärerna som kliver av färjan steg ombord i en av rikets egna hamnar. De fick betala främmande tull för att lämna den.",
            echo: "På färjans däck ligger en träflisa från det gamla kartbordet. Lotsen visar er vilken av hamnarnas fyrar som har samma inristade märke.",
            horizon: "När tidvattnet vänder kan hamnarna driva ut över kartans kant. De skepp som följer dem riskerar att aldrig hitta tillbaka.",
            goal: "finna kartbordet som band samman rikena och ta reda på hur hamnarna kan föras tillbaka",
            openingReadAloud: "En färja går in mot kajen med en främmande tullfana över fören. Under flaggan står ett halvdussin människor från ert eget rike. Deras lots kastar en tamp, kliver av och säger att staden de lämnade för en timme sedan nu ligger ute på främmande djupt vatten.",
            alternativeReadAloud: "Människorna som ropar från färjan bär ert rikes märke, men tullfanan över dem är främmande.",
            openingSituation: "Lotsen kan föra er tillbaka mot den flyttade hamnstaden. Det sista som återstod av den gemensamma kartan satt i ett av fyrens valv.",
            openingAction: "följa lotsen, fråga resenärerna vad som förändrades på kajen eller förvarna skeppen som ännu är på väg dit",
            openingSuccess: "Lotsen visar vilken ström som för färjan tillbaka till den flyttade hamnen.",
            openingFailure: "Lotsen ger sig av för att hämta fler människor. Ni behöver en egen båt för att följa efter."
          }
        ],
        route: [
          {
            title: "Leden som nöts bort", path: "den sista gemensamma landsvägen",
            background: "De två rikenas sista gemensamma väg syns bara där gränsfolket har gått samma sträcka från varsitt håll.",
            echo: "Ristningarna på en milsten går att läsa från båda sidor av gränsen.",
            condition: "Vägen ritas in på den sida varifrån resenärerna kommer. Om alla går över från samma håll hamnar hela vägen hos en av kungarna.",
            price: "Om ni röjer leden utan gränsfolkets medverkan kan en hel by skiljas från sin betesmark.",
            choice: "Ni kan föra ett följe från varje sida ihop, korsa under samma fana eller följa en väg som ännu saknar ägare.",
            sceneReadAloud: "Vid milstenen går ett körspår åt två håll, fast båda spåren slutar i samma port. På andra sidan griper två gränsvakter efter varsin ände av portens järnkedja.",
            alternativeReadAloud: "Två vakter håller i samma järnkedja från motsatta sidor om porten.",
            situation: "När de sista resenärerna väljer sida hamnar leden helt i något av rikena. Gränsfolket kan hålla den gemensam genom att gå den från båda håll.",
            action: "samordna följen från båda rikena, få vakterna att lägga ned kedjan eller prova den obemärkta grusvägen",
            success: "Leden förblir tillgänglig för byarna på båda sidor.",
            failure: "En kung tar över porten. Genvägen finns kvar, men de nya vakterna kräver tillstånd att passera."
          },
          {
            title: "Vaden mellan kartskikten", path: "det sjunkna vadet där båda ländernas kartor ligger omlott",
            background: "Där två kungakartor ligger omlott kommer ett gammalt vad upp ur vattnet när någon nämner en plats båda rikena minns.",
            echo: "På rikenas nyare kartor ligger samma stenrad långt från vattnet och på varsin sida om gränsen.",
            condition: "Övergången håller bara så länge samma namn används vid båda stränderna.",
            price: "Använder ni en kungs nya namn dras vadet över till hans sida och människorna på den andra stranden blir strandsatta.",
            choice: "Ni kan hitta vittnen på båda stränderna, hålla vadet öppet med båtar eller gå över innan någon hinner namnge det på nytt.",
            sceneReadAloud: "Vattnet sjunker från en rad ljusa stenar. Från den andra stranden ropar någon namnet på ett vad som ni bara har sett på gamla kartor. Stenarna blir kvar så länge rösten hörs.",
            alternativeReadAloud: "På den andra stranden använder någon ett namn som vattnet tycks känna igen.",
            situation: "Gamla namn håller vadet på plats. Ett nytt gränsnamn kan flytta stenarna medan följet står mitt i vattnet.",
            action: "samordna vadets båda vittnen, säkra övergången med rep eller hjälpa dem som måste följa med om namnet byts",
            success: "Ni kommer över och kan visa en trygg väg även för dem som följer efter.",
            failure: "Vadet flyttas och ett följe blir kvar på andra sidan. Ni måste lämna en båt eller gå tillbaka efter dem."
          }
        ],
        discovery: [
          {
            title: "Kartmakarnas plats finns kvar", place: "den gemensamma kartsalen",
            background: "Den gamla kartsalen har stått kvar mitt i en by som båda rikena strök för att få sina gränser att mötas.",
            echo: "Under kungarnas sigill finns byarnas avtryck kvar.",
            sign: "På kartbordet finns tomma rutor där de båda huvudstäderna ska ligga. Däremellan går det ännu att läsa gränsbyarnas namn. Vid bordet står en stol för varje by.",
            reveal: "Gränsbyarnas ombud var med när den första kartan ritades. När kungarnas män började flytta gränsstenarna skrapade ombuden själva bort sina bynamn för att hindra kronorna från att göra anspråk på dem.",
            decision: "Ni kan ge byarna tillbaka rätten att rita kartan eller låta kungarna återställa den snabbast möjliga gränsen.",
            cost: "En gemensam karta kan rädda de flyttade städerna men gör gränsbyarna självständiga. En kunglig karta för tillbaka hamnarna under kronorna men lämnar några av byarna utan erkänd plats.",
            readAloud: "Två kronor står som brevpressar på varsin kant av bordet. I det lugna bläcket mellan dem ligger dussintals bynamn som aldrig funnits med i era läroböcker.",
            alternativeReadAloud: "Mitt på bordet ligger alla de byar som kungarnas kartor lämnade utanför.",
            situation: "Gränsfolket kan återställa leden och flytta hem städerna om dess gamla rätt till kartbordet erkänns.",
            success: "Ombuden samlas och visar er vilka orter som kan flyttas tillbaka först.",
            failure: "Ett kungligt sändebud tar plats vid bordet medan några av byarnas namn fortfarande ligger oskrivna."
          },
          {
            title: "Den tomma stranden kan få ett rike", place: "kartbordet vid den namnlösa kusten",
            background: "Det finns en tom kust där varken kung har grundat ett rike. De flyttade städerna kan få hamnar där utan att någon av de gamla gränserna behöver flyttas.",
            echo: "På kartans tomma kust finns gamla kajer utan tullhus eller kungamärken.",
            sign: "När de strandsatta färjorna söker sig mot den tomma kusten framträder nya kajer i kartans bläck.",
            reveal: "Städerna kan få en egen kust som de delar. Om ni flyttar tillbaka dem kräver bordet att två andra städer byter plats i samma stund.",
            decision: "Ni kan ge de flyttade städerna en gemensam kust, förhandla om ett byte eller avstå från att skriva ett enda nytt namn.",
            cost: "En ny kust ger städerna ett land utan gammal krona. De som styrde handeln måste då förhandla om dess tullar från början.",
            readAloud: "En linje av vit sand syns där kartbordet borde ta slut. På kartans strand ligger förtöjningar. Vid den första väntar en båt så liten att ni kan skymma den med handen.",
            alternativeReadAloud: "Bortom den vita stranden finns en öppen rad förtöjningar utan stad ovanför sig.",
            situation: "Kartbordet kan ge de flyttade städerna en gemensam kust eller föra tillbaka dem genom att flytta andra.",
            success: "Berörda ombud hinner avgöra vilka kuststäder som bör få välja först.",
            failure: "De första skeppen lägger till innan ombuden har enats. En kunglig skrivare hinner sätta upp bommen och kräva tull av dem som vill gå i land."
          }
        ]
      },
      {
        title: "Drakarnas första åska",
        realmKind: 1,
        lure: [
          {
            title: "Sången i drakarnas födelseberg", place: "det sista vaktlägret nedanför födelsebergen",
            background: "Drakarna har lämnat båda kungarnas städer och återvänt till det berg där världens första åska hördes. Sommarens regnmoln har följt efter dem. I båda rikena sjunker vattnet i floderna.",
            custom: "Den ena kungen lovar jord åt den som kan driva en drake tillbaka ner i dalen. Den andra reser med sina barn för att själv be drakarna om regn.",
            sign: "Tunga lastbåtar står på flodens botten. Lastarna får bära säckarna över den torra fåran för att få dem i land.",
            echo: "Molnen står tätt över den högsta kammen. Nedanför ligger hela dalen i sol.",
            horizon: "Om drakarna för åskan ut över havet får inget av rikena det regn som behövs för att rädda sommarens skörd.",
            goal: "nå drakarnas födelseberg innan sommarens första åska går ut över havet",
            openingReadAloud: "Nere i älvfåran står en vattenbåt på torr botten. Bakom seglet stiger stoft mot himlen där molnen brukar gå. Från fjället hörs en ton som får de lösa stenarna att skallra. En ryttare tar av sig sina järnsporrar och säger att ni kan gå genom berget om ni lämnar dem här.",
            alternativeReadAloud: "En drakryttare drar av sina järnsporrar vid den torrlagda älven.",
            openingSituation: "Ryttaren har hört första åskan förr. Hon kan visa den äldsta leden men tänker inte hjälpa någon som jagar drakarna för kungarnas räkning.",
            openingAction: "lova fri passage åt drakarna, visa ryttaren vilka källor som redan sinat eller gå på egen hand innan kungarnas folk når lägret",
            openingSuccess: "Hon visar en led som drakarna lämnar öppen och säger när ni kan använda den.",
            openingFailure: "Ryttaren ger sig av med de sista vägvisarna. Ni kan följa den gamla leden om ni hittar ingången till den från dalen."
          },
          {
            title: "Fjädern som bar störtregnet", place: "platsen där en drakfjäder ligger över två gränsstenar",
            background: "En fjäder från en gammal drake har fallit vid gränsen mellan de stridande rikena. Drakarna har samlats i berget där de kläcktes. Nedanför står tomma belägringstorn som kungarna försökte nå dem med.",
            custom: "På båda sidor om gränsen skickar bönderna egna bud för att hinna be om regn före arméerna.",
            sign: "Friskt vatten sipprar ur jorden där fjädern slog ner. Den lilla bäcken torkar ut redan vid nästa gränssten.",
            echo: "Pojken som såg fjädern falla såg också vart draken flög. Han har ristat dess riktning i skaftet för att kunna visa vägen.",
            horizon: "Om drakarna för sommarens åska ut över havet torkar odlingarna bort innan regnet hinner tillbaka.",
            goal: "följa fjäderns riktning till första åskan och ta reda på vem som får bestämma över regnen",
            openingReadAloud: "Mellan två gränsstenar ligger en fjäder större än en sköld. En bäck rinner från dess spets. På varsin sida om bäcken står soldater med tomma vattenkärl. En gammal drakvårdare försöker föra fram en pojke som vill visa er åt vilket håll fjädern föll.",
            alternativeReadAloud: "Vid gränsen står soldater från båda rikena med tomma kärl framför samma lilla bäck.",
            openingSituation: "Pojken såg draken fälla fjädern. Han vill att någon ser till att hans by får det lilla vatten som finns innan följet fortsätter.",
            openingAction: "dela vattnet, skydda pojken från soldaternas förhör eller följa det spår fjädern lämnat",
            openingSuccess: "Pojken visar var molnen samlade sig innan de drog mot berget.",
            openingFailure: "Pojken försvinner bland soldaterna. Drakvårdaren minns vägen, men har ingen som kan säga var den senast ändrade riktning."
          }
        ],
        route: [
          {
            title: "Sköldarnas höga stig", path: "leden förbi de övergivna drakjakternas sista bröstvärn",
            background: "Drakarna har lämnat en gammal stig öppen längs kammen, så länge inga jägare går där.",
            echo: "Vid klippans fot ligger spår efter sköldar som släpats mot berget.",
            condition: "Drakarna tål folk på leden, men följer varje blänkande rustning eftersom kungarnas jägare bar järn.",
            price: "Väljer ni att gå obeväpnade kan ni behöva lämna delar av packningen under vakter ni ännu inte litar på.",
            choice: "Ni kan lämna järnet, maskera blänket eller låta de öppet rustade stanna som trygghet för dem som väntar.",
            sceneReadAloud: "Högt uppe står ett tomt bröstvärn med gluggar mot himlen. Vid foten ligger sköldar i en lång rad. När molntäcket drar åt sidan ser ni en drake vända på huvudet mot varje sköld som solen når.",
            alternativeReadAloud: "En efter en glimmar sköldarna till under den blick som följer dem från molnen.",
            situation: "Vägen hålls öppen, men varje blank rustning kan uppfattas som en ny jakt.",
            action: "förvara järnet, flytta sköldarna så att inte andra följen röjs eller följa ett täckt parti av leden",
            success: "Draken följer ert oberustade följe genom bergen utan att hindra er.",
            failure: "En drake börjar kretsa ovanför er och följet måste söka skydd innan det går vidare."
          },
          {
            title: "När bergen ska andas", path: "ravinen som prövas av drakarnas första andetag",
            background: "Ravinen mellan de två högsta ryggarna öppnar sig efter varje djupt andetag från drakberget.",
            echo: "På en vägg ligger dammet i märken efter de sista som tog sig genom ravinen.",
            condition: "När dammet börjar sugas uppåt öppnar sig ravinen. Sedan vänder vinden tvärt och kastar allt löst tillbaka ner i dalen.",
            price: "Om ni skickar lätta bärare först hinner de över, men vatten och tält måste lämnas till dem som går sist.",
            choice: "Ni kan hålla ihop mellan andetagen, binda en lina mellan skrevorna eller ge de första följarna det vatten som finns kvar.",
            sceneReadAloud: "Ett djupt andetag drar dammet upp mellan två klippor. För ett ögonblick står en gång öppen där ni nyss såg berg. På dess andra sida viker en ung drake undan från vinden i stället för att flyga med den.",
            alternativeReadAloud: "Stigen framför er öppnar sig precis när dammet sugs rakt upp utefter berget.",
            situation: "Ravinen går att passera under korta uppehåll. De som står helt öppet när vinden vänder kan skiljas från följet.",
            action: "pröva vinden, föra en lina mellan de skyddade skrevorna eller hjälpa långsammare resenärer över först",
            success: "Hela följet når bergets andra sida med både vatten och packning.",
            failure: "Ett följe får lämna sin packning i ravinen för att komma över."
          }
        ],
        discovery: [
          {
            title: "Åskan följer de unga drakarna", place: "kläckningssalen före åskans första slag",
            background: "I berget där drakarna kläcktes drar de unga åt sig moln längs vingarna. När en äldre drake lyfter följer de efter.",
            echo: "På stengolvet ligger en kunglig sele som någon använde när drakarna ännu lät människor styra deras färd.",
            sign: "Från kläckningssalen ser ni tre öppningar i molnen. En leder ut över havet. Genom de andra skymtar båda rikenas torra flodfåror.",
            reveal: "Den första draken bestämmer vart flocken flyger. En vägvisare som känner båda dalarna kan visa hur flocken kan dela regnet mellan dem.",
            decision: "Ni kan vädja till en drake att leda över bägge rikena, visa vägen till det mest uttorkade riket eller låta alla drakar hitta en egen led.",
            cost: "Den första skuren räcker bara för att fylla några av de torra källorna. Om ni prioriterar en flod måste det andra riket leva på det som grannarna ger det.",
            readAloud: "En ung drake sträcker ut vingarna. Stråk av dimma fastnar i vingarnas veck. Vid klippkanten står en äldre drake och ser ut över de floder som flyttats sedan den senast flög över dalarna.",
            alternativeReadAloud: "Små åskmoln samlas i vecken på den unga drakens vingar.",
            situation: "Drakarna kan välja ett område som bär mest regn. De kan också sprida samma regn tunnare över båda rikena.",
            success: "Ni hinner visa hur regnet når både källorna och de mest utsatta städerna innan den första draken lyfter.",
            failure: "Den första flocken väljer havets väg. Ni kan ännu övertyga en yngre drake som inte har lämnat klippan."
          },
          {
            title: "Drakarna minns vem som tog vattnet", place: "den stora klippan med rikenas uttorkade floder",
            background: "Drakarna har ristat de gamla flodloppen i klippan. Här syns var kungarna lät gräva om fårorna för att leda vatten från grannarnas kvarnar och åkrar till sina egna.",
            echo: "Ni känner igen orterna som ristats i klippan, även dem som inte längre får vatten.",
            sign: "På marken har drakarna ritat en flod som löper förbi bägge huvudstäderna utan att någon av dem äger källan.",
            reveal: "Drakarna tänker låta regnet falla på andra sidan kammen. Därifrån rinner vattnet ned till gränsens småstäder i stället för till kungarnas dammar.",
            decision: "Ni kan stödja den nya floden, visa vad som går att vinna på att dela den gamla eller förhandla om reservvatten åt platser som annars blir utan.",
            cost: "En ny flod låter gränsfolket leva kvar men tar ifrån kungarna makten över vem som får vatten. En delning av den gamla leden kräver att båda härarna lämnar källorna.",
            readAloud: "En klo drar ett dike i askan mellan era stövlar. Det går förbi tre namn som båda kungarna tagit bort. När draken lyfter klon börjar det ryka ur diket.",
            alternativeReadAloud: "I askan under drakens klo växer en flod fram genom tre namn som kungarna försökt utplåna.",
            situation: "Drakarna är redo att ge regn åt ett nytt område om någon visar vem som då kommer att få bära kostnaden.",
            success: "Ni får tid att sända bud om den nya vattenleden innan regnet faller.",
            failure: "Städerna nedströms får ingen förvarning. De ser vad drakarna beslutat först när vattnet vänder bort från deras kanaler."
          }
        ]
      },
      {
        title: "Där den sjunde bron ännu står",
        realmKind: 2,
        lure: [
          {
            title: "Den siste ljusbärarens bro", place: "flodhamnen ovanför den gamla hällbron",
            background: "Under en natt försvann sex broar över den flod som tre riken delar. Från den sjunde kommer en kvinna med en lykta. Hon säger att bron hålls uppe av de döda som vaktar den och att de tänker gå över före gryningen.",
            custom: "De tre kungarna samlar sina soldater vid färjelägena. Ingen vill låta grannriket bli först över.",
            sign: "En resande på bron pekar ut ett torn på motsatta stranden. På den platsen har det bara funnits grundstenar sedan tornet föll för femhundra år sedan.",
            echo: "På den första brostenen ligger ett brev nedstucket i en rostig soldatstövel. Sigillet tillhör ett förband som gick under för århundraden sedan.",
            horizon: "Om även den sjunde bron rasar upphör handeln till lands mellan alla tre rikena. Då blir de kungliga flottorna de enda som kan dela ut mat och förnödenheter.",
            goal: "finna brons andra ände och ta reda på varför de döda ännu håller den öppen",
            openingReadAloud: "Hamnbassängen är full av båtar som lastats men inte kan lätta. En ljusbärare kommer gående från bron med en gammal soldatmantel över armen. På avstånd ser ni bågarna lysa en i taget. När det sista ljuset tänds syns människor längs båda sidor om den blå vägen.",
            alternativeReadAloud: "Den sjunde bron tänds båge för båge när ljusbäraren kommer upp ur dimman.",
            openingSituation: "Ljusbäraren har kunnat gå över bron, men människorna som följde efter henne hade äldre fanor än dagens riken.",
            openingAction: "fråga ljusbäraren vilken fana hon kände igen, ge er av medan bron syns eller varna båtarna som försöker följa ljuset",
            openingSuccess: "Ljusbäraren visar hur man går ut på den första synliga bågen.",
            openingFailure: "Den första bågen bleknar. Ni kan fortfarande nå bron från grunt vatten längre bort."
          },
          {
            title: "Vittnet på stenen som saknas", place: "fiskeläget vid den sista sammanhängande brobanken",
            background: "De sex nyare stenbroarna rasade under samma natt. På morgonen stod bara den äldsta kvar. Över den går en krigshär som varit borta sedan rikena först drog gränser runt floden.",
            custom: "Tre kungar har skickat varsin härold för att göra anspråk på bron. Varje gång någon av dem ropar ut sin kungs namn flyttar sig nästa båge åt sidan.",
            sign: "En fiskare hittar sin förfaders sigill i ett brev från den här som står på andra stranden.",
            echo: "En budbärare från hären bar med sig namnet på en tidigare brovakt som fortfarande går att hitta.",
            horizon: "Vid nästa gryning kommer floden att ha en enda farbar led eller ingen. Städerna på båda sidor har förråd för mindre än en vecka.",
            goal: "finna vilka som kan svära en ny broed innan den sjunde bron försvinner",
            openingReadAloud: "En fiskare drar upp ett förseglat brev mellan två plankor från den sjunde bron. Sigillet bär hans släktnamn. På andra stranden står ett helt följe och håller sina lyktor i samma höjd. Han räcker er brevet och säger att avsändaren dog innan hans egen far föddes.",
            alternativeReadAloud: "Ett torrt brev kommer upp mellan två genomblöta plankor som slitits loss från bron.",
            openingSituation: "Avsändaren väntar på den andra stranden. Han vet vem som förde bort det sista vittnet när broeden bröts.",
            openingAction: "läsa brevet med fiskaren, visa det för brovakten eller färdas över innan lyktorna slocknar",
            openingSuccess: "Ni får ett namn att ropa vid brons mitt och vet vem som ska svara.",
            openingFailure: "Namnet i brevet löses upp. En fiskare kan ändå visa vilken båge som leder fram till hären."
          }
        ],
        route: [
          {
            title: "Bågarna som väljer sitt följe", path: "den sjunde bron när de gamla lyktorna ljusnar",
            background: "Varje gång följet når mitten visar bron en annan av rikenas stränder.",
            echo: "På räcket står de äldre brovakternas vägval ristade bredvid märken efter vagnar.",
            condition: "Bågen ligger still för ett följe som nämner samma mål. Om någon ropar namnet på en annan plats vrider sig bågen mot den stranden.",
            price: "Väljer ni att rädda ett ensamt följe från en annan strand behöver ni ordna om hela övergången.",
            choice: "Ni kan samla folket kring samma mål, dela upp färden i två turer eller pröva att märka brons mitt med ett eget namn.",
            sceneReadAloud: "Vid brons mitt ser ni två fyrar där det bara borde stå en. Ett barn ropar på någon i ett följe bakom er. Stenen under barnet börjar löpa ut över vattnet som en ny gren.",
            alternativeReadAloud: "Mitt på bron glider en sten ut över floden när ett barn ropar mot fel strand.",
            situation: "Gruppens gemensamma utrop avgör var nästa brodel landar. Ett ensamt rop kan skilja följet.",
            action: "få följet att ropa samma mål, dra tillbaka barnet eller utse vittnen vid brons mitt",
            success: "Nästa båge lägger sig åt det håll ni valt och er led tillbaka går att känna igen.",
            failure: "Några resenärer hamnar på fel sida om bågen och måste mötas på en tredje strand."
          },
          {
            title: "Vägen under den levande floden", path: "den torra vägen under sjunde bågen",
            background: "Under bron löper en stenhylla. När soldaterna där uppe gör halt sjunker vattnet undan så att ett följe kan gå längs hyllan.",
            echo: "På bropelarna visar ljusa vattenmärken vilka avsatser som ligger ovanför strömmen.",
            condition: "Mitt på hyllan når vattnet upp till midjan så snart en här börjar marschera över bron.",
            price: "Vill ni gå under bron måste ni övertyga minst en här att hålla inne sin marsch och riskera att den andra får ett försprång.",
            choice: "Ni kan tala med ett befäl, leda folk över bågen ovanför eller gå medan de första leden gör halt.",
            sceneReadAloud: "Under bron böjer sig vattnet från stenarna. Steg ovanför er pressar floden in över gången i korta stötar. Längre ut håller en ljusbärare sin lykta över huvudet och tecknar att ni ska vänta.",
            alternativeReadAloud: "Varje soldatsteg på bron ovanför er sänder en stöt genom vattnet i gången.",
            situation: "Följet kan gå torrskott under bron när arméerna gör halt. När marschen fortsätter krävs rep eller hjälp ovanifrån.",
            action: "få ett befäl att hålla marschen, säkra rep längs väggen eller ta hjälp av ljusbäraren",
            success: "Följet kommer igenom och kan meddela befälet att dammen vid nästa båge ännu håller.",
            failure: "Strömmen fyller gången och några resenärer måste ta vägen upp genom en öppning mitt i arméns led."
          }
        ],
        discovery: [
          {
            title: "De döda vill lämna vakten", place: "bron där de dödas följe har gjort halt",
            background: "De döda soldaterna håller fortfarande övergången öppen genom en gammal ed. Ingen har meddelat dem att människorna på de båda stränderna överlevde kriget.",
            echo: "Ett gravsigill på brons räcke bär namn från alla tre rikena.",
            sign: "Längs räcket har de döda ristat namnen på dem de vaktat för. De sista namnen tillhör barn som enligt bygdernas krönikor växte upp och dog för länge sedan.",
            reveal: "De döda kan lämna bron till de levande om någon tar över vakten och lovar att släppa igenom folk från alla tre rikena.",
            decision: "Ni kan sätta gränsfolkets egen vakt på bron, förhandla med alla tre kungarna eller låta de döda ta med sig bron tillbaka.",
            cost: "En öppen bro kräver folk som vaktar den trots krig. Om de döda tar den med sig kan ingen kung stänga leden för andra, men de sämst försörjda städerna behöver hjälp omedelbart.",
            readAloud: "Soldaterna står uppställda under sina fanor med rustningar genomrostade av vattnet. En äldre vakt sätter sin lykta på broräcket. ”Har byarna klarat sig?” frågar han. Bakom honom väntar de andra på ert svar.",
            alternativeReadAloud: "När den äldre brovakten sätter ned sin lykta ser ni genom märkena där rustningens järn rostat bort.",
            situation: "De döda kan lämna sin tjänst när de får ett trovärdigt besked om byarna och en överenskommelse om vilka som håller bron öppen.",
            success: "En ny vakt kan ta över medan soldaterna får lägga ned sina vapen.",
            failure: "De döda återgår till sina poster. De kan vänta en natt till, men vägrar låta någon kung ta bron ensam."
          },
          {
            title: "Bron till rikena före kronorna", place: "den sjunde brons äldre strand",
            background: "På andra sidan leder bron till floddalen som den såg ut före kungarnas tid. Den som följer den gamla landsvägen kan gå runt dagens gränsfästen.",
            echo: "På bågens mitt finns ett vägskäl. Stenen där anger samma bynamn som de nyare vägskyltarna, men inga kungamärken.",
            sign: "Ni ser samma flod men inga gränsmurar. En vagn anländer med vintermat som ännu inte hunnit säljas.",
            reveal: "Leden över den äldre stranden kan öppnas för alla som behöver komma förbi de nya vägspärrarna. Utan en vakt kan kungarnas härar ta samma genväg.",
            decision: "Ni kan öppna den gamla leden för handelsföljen, ge brofolket rätt att avvisa soldater eller stänga den när den första hjälpsändningen kommit över.",
            cost: "En öppen väg låter matföljen nå de avskurna städerna men ger också kungarna skäl att ta bron. Om ni stänger vägen efter första turen får de som inte hunnit dit klara sig utan hjälpen.",
            readAloud: "Bortanför den sista bågen står en ensam vagn med tunnor som ännu är helt rena. Bakom den breder samma dal ut sig utan murar och fanor. Vid vägskälet väntar en kvinna som frågar vems land bron leder till.",
            alternativeReadAloud: "Vid slutet av bron möter ni samma dal innan någon kung hunnit resa en mur över den.",
            situation: "Resenärer kan nå vägskälen före kriget, men någon måste bestämma vad som hindrar en här från att följa efter.",
            success: "Brofolket samlas och kan enas om vem som släpps över först.",
            failure: "Den första vagnen kommer över utan regler. Kungarnas spejare ser redan hur leden fungerar."
          }
        ]
      }
    ];

    const epicJourneyRealms = {
      heartlands: [
        ["Milstolpen har kvar stenarna som resande lagt där för de vägar som är gemensamma.", "Ingen gårdsägare får ge upp byarnas gemensamma väg på egen hand. De byar som delar den behöver egna vittnen vid övergången.", "Innan någon ritar om gränsen behöver byarna märka ut vägarna som utsädet fraktas på. Annars kan nästa streck skära av vårens transporter."],
        ["Vid väghelgedomen ligger torra skålar där de första gårdarna förr lämnade en klunk åt resande.", "Gårdarna kan släppa ut färdföljen över betesmarkerna, om de själva får veta vilken bäck som får vatten först.", "Regnet måste räcka till byar utan egna brunnar om städernas förråd också ska fyllas."],
        ["Små stenar vid de saknade broarnas fästen visar vilka byar som fortfarande väntar på skjuts.", "Byarnas egna vägombud kan hålla ihop ett följe medan kungarnas vagnar försöker tränga sig före.", "Byarna behöver få föra sina transporter över bron även när en kung har stängt sin sida."]
      ],
      north: [
        ["Vid långhuset hänger en runrem över dörren där två gårdar i olika land skrivit in samma väg.", "Tingsvittnena från båda gårdarna kan ge namn åt samma led, så att den inte försvinner ur någon av deras kartor.", "Om gårdarnas vinterled delas av kan varje långhus behöva försörja dubbelt så många familjer."],
        ["I långhusets dörr står herdar och räknar hur många dagar djuren kan klara sig utan den övre källan.", "Gårdarnas vittnen håller alpängarna öppna för följet om de får ett löfte om återvägen.", "Ett regn över fjället når vintergårdarnas källor före odlingarna. Leds det åt kusten måste gårdarna låna vatten länge."],
        ["Vid långhusets härd ligger runremmar för dem som redan försökt korsa den brutna leden.", "Följen från flera gårdar kan hålla ihop längs bron om minst två vittnen ger samma namn åt stranden de söker.", "Nordländernas vinterförråd räcker längst om bron förblir tillgänglig för dem som saknar eget båthus."]
      ],
      south: [
        ["Vid marknaden pekar karavanmästaren på två ritade brunnar. Båda har hamnat på fel sida om tullgränsen.", "Väglagen kan leda folk över med lastkrus om ingen kung tar ensamrätt till den sista vattenplatsen.", "Om kusten flyttas behöver karavanfolket få in sina brunnar på den nya kartan. Annars kan en kung lägga en tullbom mellan dem och vattnet."],
        ["I den nedre bassängen är mosaiken torr ända upp till solskivans fot.", "Karavanfolket kan lägga ut vatten vid bergets fot om följet avstår ett lastdjur som hämtar vatten åt dem på återvägen.", "Terrasserna behöver regn tidigt för att avrinningen ska nå både odlingarna och kustens cisterner."],
        ["Karavanernas krus står redan lastade vid det tomma brofästet.", "Karavaner kan ledsaga andra följen över den sista bågen om det finns vatten också åt dem som blir kvar längst på bron.", "Med bron öppen kan vattenkaravanerna nå städerna på den torra stranden. Utan dem får folk lämna sina hus."]
      ],
      elves: [
        ["Ett ungt träd har dragit in sina rötter när den gamla kartan ritades om under det.", "Vårdarna kan få en rotbro att hålla båda kartskikten samman tills de sista resenärerna passerat.", "En ny kartgräns kan skilja moderträden från lundarna som behöver dem. Vårdarna vill pröva varje nytt streck innan bläcket torkar."],
        ["Silverträdens yngsta löv har rullat ihop sig runt det sista vattnet i barken.", "En lundvårdare kan öppna den skuggade leden upp till berget, om ingen använder levande träd som bränsle under färden.", "Regn över moderträden ger snart vatten vidare längs rotlederna, men några öppna dalar saknar fortfarande sådan väg."],
        ["Rotbroarnas spetsar rör sig i luften där floden tidigare hade fasta stenfästen.", "De levande rotlederna kan hålla en grupp samlad genom en föränderlig övergång, så länge båda stränderna lämnar rötterna i fred.", "Vårdarna vill att brovakterna ska kunna avvisa härar innan de når lundarnas sista rotgångar."]
      ],
      orcs: [
        ["Vindflöjlarna har vänt sig mot en betesmark som kartan nu placerar på andra sidan landet.", "Spejarna kan leda två följen genom den öppna leden om klanerna ger dem var sitt vittne till den gamla gränsen.", "På en ny karta måste både betesmarkerna och klanernas tillträde till vattnet räknas."],
        ["Köttdjuren trängs vid edstenen där den högsta brunnen fortfarande ger vatten.", "Spejarna går först upp mot födelseberget om klanerna får veta var de kan möta ett följe som återvänder utan vatten.", "Om åskan går över de öppna betena först kan hjordarna stanna kvar. Då behöver de större gårdarna dela källvatten med byarna."],
        ["Vid vadet står klanernas vattenflöjlar vända mot olika stränder trots att ingen kan ta sig över.", "Två lägers spejare kan hålla ett följe samlat vid brobågarna om båda lägren får ta ansvar för samma väg tillbaka.", "När den sista bron öppnas måste vattenfolk kunna gå före de härar som vill säkra leden för egen del."]
      ],
      dwarves: [
        ["Portregistret visar ett mässingsmärke för en gång som nu leder in bakom ett främmande sigill.", "Portvakterna kan märka ut en väg som håller ihop mellan de båda kartorna. Då måste de lämna ett mässingsmärke vid vägskälet där följet kan vända hem.", "Om kartbordet flyttar portarna behöver de inre salarna egna företrädare. De kan annars bli kvar när deras handelsgångar flyttas."],
        ["I de djupaste salarna har vattenmärket i cisternen sjunkit under den sista mässingsranden.", "Gruvfolk kan hålla en säker bergsgång öppen till födelseberget om följet hjälper dem säkra de svaga schakten på vägen.", "Cisternerna fylls bäst via bergets vattentrappor. Städerna utanför behöver avtala om hur mycket som rinner vidare."],
        ["I portregistret har skrivaren redan dragit ett streck mot den sjunde bron. Ingen ville skriva in en väg tillbaka.", "Portvakterna kan märka in återvägen vid brons mitt så länge ett följe ansvarar för att låta andra använda märket.", "Den som tar över bron behöver skriva in vilka salars varor som får komma fram även när yttre portar är stängda."]
      ]
    };

    const epicJourneyCompanions = [
      {
        npc: {
          name: "Rin Vägmätare", role: "en gränsmätare med kartor från båda rikena", place: "mellan två gränsstenar vid samma gård",
          readAloud: "En kvinna mäter avståndet mellan två gränsstenar på gårdsplanen. Från den ena stenen till huset är det elva steg. Från den andra leder samma elva steg raka vägen ut i vatten.",
          alternativeReadAloud: "Mitt på gårdsplanen mäter en kvinna två lika långa vägar som leder till helt olika platser.",
          situation: "Rin har kvar båda rikenas uppmätningar. Hennes familj har dragits in på den sida som nu kräver tull för hemvägen.",
          action: "jämföra hennes mått, skicka ett följe efter familjen eller lova att låta byarna själva tala vid kartbordet",
          success: "Rin visar var vägen skrevs in på båda kartorna samtidigt.",
          failure: "Rin går för att söka familjen och tar med sin karta. Den ena gränsstenen visar ännu ledens början."
        },
        extra: {
          title: "En by ska räknas vid båda borden", place: "vid kvarnen som flyttas mellan två stränder",
          readAloud: "Kvarnen står mitt i strömmen med hjul på båda sidor om floden. En kvinna håller en säck ovanför vattnet och frågar vid vilket av de två brofästena familjen ska ställa sig.",
          alternativeReadAloud: "En mjölsäck hålls upp över vattnet från den kvarn som just dragits ut i strömmen.",
          situation: "Landfästena tar varsin tull. Mjölnarna vill hinna undan vattnet utan att uppge sin rätt på någondera stranden.",
          action: "förhandla med båda brovakterna, få loss säden eller hjälpa mjölnarna visa sina gamla och nya märken samtidigt",
          success: "Mjölnarna räddas och kan vittna om hur orter delas när någon ritar en ny gräns.",
          failure: "Kvarnen dras fast vid ett av fästena. Den andra stranden förlorar sitt mjöl tills en ny passage öppnas."
        }
      },
      {
        npc: {
          name: "Sila Gråvinge", role: "en före detta drakryttare som tagit av sig järnet", place: "i lä under ett övergivet jakttorn",
          readAloud: "En kvinna skrapar ett kungligt märke från sin lädertygel. Tornet bakom henne saknar tak. När de första molnen drar förbi vänder hon in den blanka spännsidan mot handflatan.",
          alternativeReadAloud: "Det sista som återstår av den kungliga ryttaren är märket som hon håller på att skrapa från tygeln.",
          situation: "Sila känner en drakfamiljs färdväg. Hon vill se att hjälpen går dit vattnet behövs mest.",
          action: "visa kartor över de sinande källorna, lova att stanna med dem som saknar regn eller fråga vad som fick henne att överge jakten",
          success: "Sila pekar ut en plats där de äldre drakarna brukar lyssna innan någon lyfter.",
          failure: "Sila föredrar att gå ensam. Hennes övergivna tygel bär ett gammalt ledmärke."
        },
        extra: {
          title: "En brunn åt två härar", place: "vid den sista brunnen nedanför berget",
          readAloud: "Från vardera sidan om brunnen kommer en rad soldater med tomma vattenkärl. Mellan dem står en herde som ännu håller i repet. Den första hinken kommer upp till hälften full.",
          alternativeReadAloud: "Brunnens första halvfulla hink får två härar att kliva närmare samtidigt.",
          situation: "Brunnen kan räcka till den här dagens färd om bägge lägren hämtar vatten i tur. Den som vinner brunnen åt sig ensam kan hålla den tom för resten.",
          action: "fördela vattnet, föra den minsta flaskan till dem som är sjukast eller förhandla om gemensamma bärare uppför berget",
          success: "Båda lägren lånar ut folk för att bära nyheter om när regnet kan komma.",
          failure: "Båda lägren spärrar vägen till brunnen och följet måste fortsätta med den packning det redan har."
        }
      },
      {
        npc: {
          name: "broväkterskan Rist", role: "ett vittne till den gamla broeden", place: "i grindhuset vid den yttersta bågen",
          readAloud: "En vakt sitter på trappan till grindhuset med tre nycklar i knät. Hon lyfter den äldsta när ni kommer och säger att den passar en dörr på en strand som inte funnits på mycket länge.",
          alternativeReadAloud: "Tre nycklar klingar till på grindhustrappan när den äldre vakten reser sig.",
          situation: "Rist ärvde en nyckel från varje rike. Hon vill bara öppna rätt grind om någon kan visa att den inte används till att stänga en annan.",
          action: "jämföra nycklarna, visa vilka följen som redan står strandsatta eller lova att bära nyckeln tillbaka",
          success: "Rist visar när det gamla grindhuset blir synligt vid övergången.",
          failure: "Rist håller kvar nyckeln. Ni behöver få fram de dödas egna brovakter om ni vill öppna grinden."
        },
        extra: {
          title: "Vintermaten på väg ner i vattnet", place: "vid en lastplats under den sjunde bron",
          readAloud: "En pråm med säckar har fastnat under bron. Ovanför står folk från båda stränderna och ropar åt dem på däcket att skära loss lastnätet. Nätet täcker också de två människor som håller fast vid relingen.",
          alternativeReadAloud: "Repnätet över matlasten håller även två människor kvar vid pråmens räcke.",
          situation: "En av besättningarna måste ta emot människorna medan den andra håller lasten borta från strömmen.",
          action: "samordna de två stränderna, rädda folket först eller säkra lasten med det sista dragrepet",
          success: "Båda stränderna får tillbaka ett lager vintermat och skickar vittnen till den nya broeden.",
          failure: "Pråmen går sönder. De strandsatta måste räddas medan vintermaten driver bort."
        }
      }
    ];

    const epicJourneyOtherCompanions = [
      {
        npc: {
          name: "tullskrivaren Nes", role: "en tjänsteman som vägrar bokföra samma stad två gånger", place: "vid en rullande tullbom",
          readAloud: "Nes försöker hålla bommen stilla medan vägen vrider sig runt hjulen. I den öppna boken står två nästan likadana listor över dem som passerat.",
          alternativeReadAloud: "Namnen i tullboken tillhör samma människor trots att listorna anger två olika länder.",
          situation: "Skrivaren vet vad som händer med städerna när deras namn förs in i fel räkenskaper.",
          action: "jämföra listorna, hålla bommen fri för skrivaren eller låta de registrerade vittna",
          success: "Nes visar på vilken sida kartan ännu kan ändras utan att människor flyttas.",
          failure: "Skrivaren stänger boken och för bort den innan följet hinner läsa det andra rikets anteckningar."
        },
        extra: {
          title: "Löftet som hamnat på fel strand", place: "vid kyrkogården som skilts från sin väg",
          readAloud: "Ett följe bär en kista fram till en grind. Genom grinden syns en åker där familjens gravar borde ligga. En skattvakt sträcker fram en blankett och ber dem säga vilket rike de nu tillhör.",
          alternativeReadAloud: "Bakom kyrkogårdsgrinden ligger främmande åkrar där gravarna stod i går.",
          situation: "Följet kan bära sin kista tillbaka över gränsen om någon kan visa att den äldre sockenvägen ännu leder rätt.",
          action: "peka ut den äldre sockenvägen, få skattvakten att vänta eller hjälpa följet stanna tillsammans",
          success: "Familjen finner vägen till gravarna och kan berätta hur kartan bar dem dit.",
          failure: "Skattvakten låser grinden. Följet stannar på er sida medan någon försöker få tillstånd att korsa gränsen."
        }
      },
      {
        npc: {
          name: "stormherden Pera", role: "en herde som känner drakarnas flyttleder från marken", place: "i vindskydd vid övre betet",
          readAloud: "Pera sätter tre flata stenar i askan. Ovanför varje sten går ett hål i molntäcket upp. Han tittar bara på den plats där hans getter vägrar beta.",
          alternativeReadAloud: "Vid det övre betet står getterna samlade längst från den öppna himlen.",
          situation: "Stormherden känner igen luftvägen som de äldsta drakarna brukar visa de yngre.",
          action: "läsa märkena med honom, föra getterna tillbaka eller fråga vilka mänskliga följen som redan har gått upp",
          success: "Pera visar en trygg stund att gå genom den första ravinen.",
          failure: "Pera flyttar djuren före ovädret och ni får tolka stenarna själva."
        },
        extra: {
          title: "Regn på väg ned i ravinen", place: "vid en damm av löst lagd sten",
          readAloud: "Över en ensam damm faller regnet rakt ner från ett moln mindre än en lada. Bakom vallen står en väntande vagn. På andra sidan springer barn utefter den nästan torra rännan för att hinna varna byn.",
          alternativeReadAloud: "Ett litet moln håller sig kvar över dammen medan alla byns diken ligger torra.",
          situation: "Om den plötsliga lokala skuren bryter vallen riskerar de nedersta husen att sköljas bort fast bygden i stort fortfarande torkar.",
          action: "öppna en sidofåra, varna byn eller få den väntande vagnen från vallen",
          success: "Avrinningen når torra trädgårdar utan att riva husen.",
          failure: "En våg går genom byn innan varningen kommer fram. Följet behöver stanna för att hjälpa de drabbade."
        }
      },
      {
        npc: {
          name: "färjskrivaren Adi", role: "en skrivare som för listor åt båda stränderna", place: "under den tömda färjestugans tak",
          readAloud: "Adi väntar där färjan brukar gå in. Pennan går från en lista till en annan utan att något namn stryks. Mellan pappren ligger en handfull mynt som sedan länge tagits ur bruk.",
          alternativeReadAloud: "Föråldrade färjmynt håller skrivaren Adis båda namnlistor på plats.",
          situation: "Adi fick gamla mynt av människor som påstår sig ha färdats lätt mellan alla tre rikena.",
          action: "fråga var mynten kom ifrån, söka ett namn i båda listorna eller lova att föra över ett brev",
          success: "Adi visar vilken brygga som fortfarande går att nå från den äldre stranden.",
          failure: "Ett vågslag tar den ena listan. Gruppen får leta efter ett vittne som minns namnen."
        },
        extra: {
          title: "Fyrljuset som syns från båda stränderna", place: "i den lilla fyrkammaren mitt i floden",
          readAloud: "En fyrvakt sitter med ryggen mot spegeln och händerna om en kall låga. Ljuset når båda stränderna. Därute börjar tre vakttorn samtidigt kalla samma flodarm sin.",
          alternativeReadAloud: "Lågan framför fyrvakten lyser över tre vakttorn utan att värma hans händer.",
          situation: "Fyrvakten kan hålla ett gemensamt riktmärke tänt om ingen av kungarna tar över spegelns riktning.",
          action: "skydda spegeln, förmedla en gemensam signal eller ordna en ny fyr under brofolkets vakt",
          success: "Alla följen får ett gemensamt riktmärke även när strandlinjen försvinner.",
          failure: "En armé tar över signalen. Resenärer måste lita på rop från den närmaste stranden."
        }
      }
    ];


    const journeyCampaigns = [
      { id: "free", ...journeyOptions, npc: journeyNpcs, extra: journeySideScenes },
      ...epicJourneys.map((seed, index) => ({
        ...seed, id: "epic-" + index,
        npc: [epicJourneyCompanions[index].npc, epicJourneyOtherCompanions[index].npc],
        extra: [epicJourneyCompanions[index].extra, epicJourneyOtherCompanions[index].extra]
      }))
    ];
    const journeyReadAloudOpeners = [
      [
        "Ni hör ett klockslag under vattenytan.",
        "I fjällpassets mörker lyser snön blå.",
        "När ni smakar på brunnsvattnet smakar det hav.",
        "Arket som skrivaren lägger på bordet är lika grått som askan utanför.",
        "Marken under era fötter vibrerar som strängen på en harpa."
      ],
      [
        "Vid vägmärket sitter en kvinna och skrapar med knivspetsen över en gammal bläckfläck.",
        "Snön yr i små virvlar kring mannen som sopar kapellets tröskel.",
        "Det knackar tre gånger mot berget alldeles intill er.",
        "En trasig hjulring blänker i händerna på mannen vid den omkullvälta vagnen.",
        "Vid den slocknade elden sitter en främling och vaggar en kopparmask i knät."
      ],
      [
        "På håll ser ni ett litet härbärge med dörrar åt två håll.",
        "Mellan två klippväggar ser ni ett tält som står vänt med öppningen bort från leden.",
        "Ni ser brons första spann tydligt, men längre ut tar dimman vid.",
        "Varor ligger framme till försäljning, men bakom stånden står ingen.",
        "Precis utanför ert följe ligger dammet torrt trots att regnet vräker ned över er."
      ],
      [
        "Bergskammen framför er börjar röra på sig i vindstillan.",
        "En stengata visar sig fot för fot när vattnet sjunker undan.",
        "Längs stigen bär några träd knoppar och andra vissnade löv.",
        "Vid gränsstenen väntar två väktare med händerna synliga.",
        "Inte ens lågorna i er lägereld rör sig åt sidan."
      ],
      {
        south: "Vattenkrusen står i en prydlig cirkel på karavanserajens innergård.",
        north: "Tre par skidor står på rad vid vaktstugans vägg.",
        heartlands: "På härbärgets bord håller en ring av små stenar en karta på plats.",
        elves: "En ny rot spärrar stigen mitt i rådsgläntan.",
        orcs: "Spjut och tomma vattenläglar ligger på marken runt klanernas eld.",
        dwarves: "Tre mässingsmärken ligger framme bredvid portvakternas öppna register."
      },
      [
        "Lampans sken sträcker sig över väggkanten där rummets tak borde sitta.",
        "Genom porten ser ni ett tomt bårtäcke mellan två rader av lyktor.",
        "Levande ljus rör sig mellan rötterna som omsluter det ni sökt.",
        "Framför er delar sig vägen i tre, på en plats där kartan visar en enda led.",
        "Vid den lilla elden sitter en ensam budbärare och väntar."
      ]
    ];
    const epicProtectionRealms = {
      heartlands: [
        ["Askporten", "Vid väghelgedomarna kommer säden från båda rikena in över samma broar. En brand där skulle stänga även de oberoende häradernas enda försörjningsväg.", "Byarnas bärarlag drar kärror tvärs över sina gårdar för att gömma dem undan kronornas rekvisitioner.", "Samla bärarlagen vid väghelgedomen och ordna säkra turer för skadade och för vittnen från båda rikena."],
        ["Sjuporten", "Muren skär genom gårdar som länge brukat samma mark från båda sidor. Om gränsen blir en front skiljs hela härader från sina kvarnar.", "Vid väghelgedomen ligger två uppsättningar stenar efter familjer som bor på varsin sida om muren.", "Låt vägombuden samla familjer med band på båda sidor och be dem ta med sina gamla gränsbrev."],
        ["Krongryning", "Öarnas skepp för vinterspannmål till de stora flodmarknaderna. När hamnarna mörknar får inlandets städer snart lika tomma förråd som öarna.", "Brofolket har riggat lastfärjor för att ta emot människor från kusten, men behöver veta vilken strand som blir kvar ovanför vattnet.", "Skicka vägbud mellan färjelägena och håll länken mellan öbornas båtar och inlandets spannmålsförråd öppen."]
      ],
      north: [
        ["Rimgränsen", "Brinner passen förlorar kustens gårdar vägen till fjällens vinterförråd. Fartygen kan inte ersätta vårens slädar medan fjordarna fryser.", "I långhusen binds runremmar för de slädar som ännu kan färdas säkert mellan fjäll och kust.", "Låt gårdarnas vittnen skriva fast vem som ansvarar för varje slädfölje och var de kan mötas utom sikte för drakarna."],
        ["Frostporten", "Vid ett fältslag kommer vinterns dragdjur att drivas ur gårdarna. När snön faller blir hela kusten utan slädar för att föra fram mat.", "Långhusens vittnen har ännu äldre remmar med namn från båda rikenas gårdar.", "Hämta de gamla runremmarna och använd tingsvärdens vittnen för att få dem hörda över gränsen."],
        ["Skärgryning", "Kustgårdarna har sparat vintermjölet på öarna, där det brukar stå torrt ovanför havet. Om öarna sjunker kommer svälten innan isen går.", "Från långhusen bär gårdsfolket ved till lotsarna som ska hålla liv i elden ute på vattnet.", "Få båtfolket att välja turer som både kan hämta människor från öarna och hålla lotsarna med bränsle."]
      ],
      south: [
        ["Kopparpasset", "Går passen förlorade mister kuststäderna vägen till höglandets källor. I de lägsta hamnarna finns vatten kvar för en enda vecka.", "Karavanfolket gömmer fulla krus under de öppna skuggvalven längs leden.", "Få karavanserajerna att öppna sina reservbrunnar för båda rikenas flyktingar och för dem som bär fredsbudet."],
        ["Solmuren", "Muren löper över två rikens vattenleder. När stenhjältarna trampar sönder dem kan härarna tävla om samma sista brunn utan att någon strid hunnit börja.", "Slussvakterna väntar på besked om vilka terrasser som måste försörjas först när vattnet leds om.", "Låt rännvakterna meddela vilka byar som redan hjälper varandra över gränsen och ge deras sändebud plats i fredsmötet."],
        ["Dadelhamn", "Skeppens lotsleder förbinder de törstiga kuststäderna med källorna på öarna. Mörknar sunden når varken sötvatten eller hjälp fram till fastlandet.", "Bärarna har fyllt lastkrus åt flyktingbåtarna. De behöver en strand där båda rikenas vakter släpper in dem.", "Ordna ett gemensamt landställe vid en känd vattenkälla och håll en led öppen för de mindre lotsbåtarna."]
      ],
      elves: [
        ["Rotspiran", "När drakeld bränner de gamla vandringsskogarna dör rotlederna mellan lundarna. De yttersta husen blir då lika isolerade som öar.", "Lundarnas vårdare håller de unga rötterna fuktiga för att kunna resa en tillfällig bro om kriget når skogen.", "Låt vårdarna visa vilka levande broar som bär flyktingar utan att röja de sista kläckningsplatserna."],
        ["Silverporten", "Hjältarnas marsch sliter upp rotgångarna som lundarna delar. Ensamma lundar kan rädda sina hus men förlorar förbindelsen med dem på andra sidan.", "Minnessångarna har kvar de gravvisor där hjältarnas löften går att höra, även när själva muren rämnar.", "För samman sångare från två lundar och låt dem framföra båda versionerna av eden inför hjältarna."],
        ["Glansrevet", "När öarna sjunker tystnar moderträden vid stränderna. Fastlandets lundar får då inga nya frön från träden som klarar salt och storm.", "Vårdarna lägger de sista levande ympkvistarna i vaggor av bark för att hinna föra dem i land.", "Samordna rotbroar vid landningen och ge lotsarna en plats där både människor och de levande ymparna får komma i skydd."]
      ],
      orcs: [
        ["Askeden", "Drakarna har nått de öppna vinterbetena. När klanernas köttdjur drivs samman vid samma vad behöver människor från båda rikena dela ett foderförråd.", "Två läger har satt sina vindflöjlar vid samma edsten eftersom deras hjordar redan gått ihop.", "Låt spejarna leda hjordarna förbi härarnas vägar och be de berörda klanerna tala för sina egna kläckningsberg."],
        ["Edspasset", "Gränsmuren löper tvärs över de fria vinterlederna. Om härarna stänger passen blir klanernas köttdjur kvar på mark som redan betats av.", "Edbärarna har kallat dem som minns vilka löften som gavs när klanerna delade leden för första gången.", "Låt två läger vars hjordar gått samman bära sitt gamla färdlöfte inför båda härarna."],
        ["Vindsundet", "Öarnas sund brukar föra foderskeppen mellan kustens läger. Om fyrarna slocknar blir både fastlandets folk och klanernas hjordar kvar på fel sida om vinterförråden.", "Kustens spejare reser vindflöjlar vid de landställen där de väntar sig båtar från öarna.", "Kom överens med klanerna om vilka landställen som ska hålla fyr och vem som möter båtarna när de kommer in mörklagda."]
      ],
      dwarves: [
        ["Kopparporten", "Brinner bergsportarna förlorar de djupa salarna sina friskluftsschakt. De som redan flytt undan kriget kan tvingas upp till bergen igen.", "Portvakterna flyttar sina mässingsmärken till höga gångar som går förbi fästenas spärrar.", "Skriv in de säkra gångarna åt båda rikenas följen och be vakterna kontrollera att schakten kan hållas öppna hela vägen."],
        ["Järnvalvet", "När de inhuggna gestalterna lämnar bergsmuren rasar stödet under dalarnas handelsgång. Flera hallar riskerar att stängas inne innan någon här har hunnit segra.", "Mästarnas ritningar visar vilka portar och schakt som bar vikten redan innan den gemensamma muren byggdes.", "Ordna stöd åt gångarna och samla portväktare från båda sidor som kan tala om vilka hallar som redan sitter fast."],
        ["Mässingskajen", "Om öarnas sjömärken försvinner står bergssalarna utan de matlaster som brukar lossas direkt i deras kusttunnlar.", "Lastvakterna flyttar lyktor till den övre tunnelmynningen och gör plats för människor där säckarna brukade stå.", "Håll en öppen kusttunnel bemannad från båda håll och låt portvakterna föra register över vilka laster som fortfarande kan tas emot."]
      ]
    };

    const regionalContacts = {
      heartlands: [
        ["väghelgedomens stenläggare", "vid väghelgedomens bänk", "märken som visar gårdarna som kan ta emot ett följe", "Stenläggaren vill höra hur gruppen tänker meddela byarna vart följet faktiskt är på väg."],
        ["den grinige färjkarlen", "vid den gamla färjerampen", "en grundgående färja och ett rep som når över vattnet", "Färjkarlen kräver att få veta vem som blir sist kvar på stranden."],
        ["hertiginnans ridbud", "vid hästbytet bakom gränsstenen", "hästbyten och en budkedja över häradsgränsen", "Ridbudet vill att någon tar ansvar för vilka hushåll som får budet först."]
      ],
      north: [
        ["vinterledens spejare", "vid en radda snötäckta skidspår", "ledmärken som fortfarande syns när ny snö faller", "Spejaren vill se hur gruppen tänker hitta tillbaka om vinden vänder."],
        ["långhusets husfru", "vid utgången bakom den stora härden", "torr ved och sängplatser längs leden", "Husfrun vill ha vittnen till vad utmattade resande lovats."],
        ["runristaren", "vid en läderskärm ristad med gårdarnas märken", "en runrem som öppnar gårdarnas reservförråd", "Runristaren kräver att minst två gårdar står bakom löftet."]
      ],
      south: [
        ["karavanens vattenbärare", "mellan karavanserajens öppna vattenkrus", "fyllda krus och en väg mellan drickbara brunnar", "Vattenbäraren frågar vem som ska få dricka ur de sista krusen."],
        ["terrassernas rännvakt", "vid valvet där vattenrännorna delar sig", "en passage genom terrasserna med vakter vid grindarna", "Rännvakten vill veta vilka gårdar som drabbas om leden måste stängas."],
        ["marknadens bokhållare", "vid en stängd bod med öppna räkenskaper", "bärare, packdjur och förnödenheter på kredit", "Bokhållaren vill att någon garanterar att resurserna kommer tillbaka dit de behövs."]
      ],
      elves: [
        ["rotbrons vårdare", "på en rotbro som ännu växer över sänkan", "en levande bro som orkar bära även den svagaste i följet", "Vårdaren vill veta vem som tar hand om bron efter att de sista har passerat."],
        ["fröhusets bärare", "vid ett fröhus öppet mot gläntan", "bärlag och skydd under fröhusets levande tak", "Bärarna vill att de ömtåliga fröerna hålls undan från nästa följe."],
        ["lundarnas minnessångare", "i ringen av silverträd", "vittnen som kan återge löften mellan avlägsna lundar", "Sångaren behöver höra löftet från både dem som blir kvar och dem som vill vidare."]
      ],
      orcs: [
        ["klanförbundets spejare", "vid två vindflöjlar som pekar mot samma led", "spejare som kan föra ett följe mellan lägren", "Spejarna ber om ett tecken som båda klanerna kan känna igen."],
        ["hjordarnas väktare", "vid den nedersta vattenplatsen", "dragdjur och kunskap om vad som går att vada över", "Väktaren frågar vem som ska ordna foder åt djuren om resan drar ut på tiden."],
        ["edstenens väktare", "vid edstenens läsida", "ett löfte om hjälp från två av de närmaste lägren", "Väktaren kräver att båda lägren får säga vad de tänker bidra med."]
      ],
      dwarves: [
        ["portregistrets skrivare", "vid en mässingsmärkt dörr med öppet register", "passermärken och en markerad väg tillbaka", "Skrivaren vill ha ett namn att anteckna för det sista följet genom porten."],
        ["gruvlagets förkvinna", "vid lyftdonet innanför den nedre porten", "ett arbetslag som känner de säkra lastgångarna", "Förkvinnan behöver veta vilka gångar som får belastas innan hon skickar in sitt lag."],
        ["förrådsmästaren", "vid bärkistorna under lastgångens lyktor", "förseglade proviantkistor och folk som kan bära dem", "Förrådsmästaren vill höra vilken sal som tar emot det som blir över."]
      ]
    };

    function capitalizeName(name) {
      return name[0].toLocaleUpperCase("sv") + name.slice(1);
    }

    function journeyContactScene(contact) {
      const [name, place, resource, terms] = contact;
      return {
        title: "Mötet med " + name,
        place,
        readAloud: `Ni blir vinkade åt sidan av ${name}. ${terms} När ni stannar visar kontakten vad som finns att låna för färden.`,
        alternativeReadAloud: `${capitalizeName(name)} väntar på er innan ni kan gå vidare.`,
        situation: `Gruppen kan få ${resource}. ${terms}`,
        action: "fråga hur tidigare följen löst saken, förhandla om ett löfte eller ta ansvar för en konkret del av färden",
        success: `${capitalizeName(name)} hjälper er att ordna ${resource}.`,
        failure: "Kontakten håller inne hjälpen tills villkoret är uppfyllt. Ni kan söka en annan väg eller återvända med besked."
      };
    }

    const journeyLocalScenes = Object.fromEntries(Object.entries(journeyRealms).map(([key, realm]) => [
      key,
      [{ ...realm.localScene, place: realm.scenePlaces[4] }, ...regionalContacts[key].map(journeyContactScene)]
    ]));

    const journeyParts = ["lure", "route", "discovery"];
    const journeyMotifColors = { lureEcho: "blue", routeEcho: "red", discoveryEcho: "green" };
    const journeyTemplates = {
      lure: {
        short: [
          "{realmOpening} {lureBackground} {lureSign}",
          "{lureBackground} {realmOpening} {routeEcho}",
          "{lureSign} {lureBackground} {realmOpening}"
        ],
        long: [
          "{realmOpening} {lureBackground} {lureCustom} {lureSign} {routeEcho} {lureHorizon}",
          "{lureBackground} {lureCustom} {realmOpening} {routeEcho} {lureHorizon}",
          "{lureSign} {lureBackground} {realmOpening} {lureCustom} {lureHorizon}"
        ]
      },
      route: {
        short: ["{routeBackground} {routeCondition} {realmRouteEcho} {lureEcho}", "{routeCondition} {routeBackground} {discoveryEcho} {realmRouteEcho}", "{lureEcho} {routeBackground} {routePrice} {realmRouteEcho}"],
        long: ["{routeBackground} {routeCondition} {routePrice} {realmRouteEcho} {routeChoice} {discoveryEcho}", "{lureEcho} {routeCondition} {routeBackground} {routePrice} {routeChoice} {realmRouteEcho}", "{routePrice} {routeBackground} {discoveryEcho} {routeCondition} {realmRouteEcho} {routeChoice}"]
      },
      discovery: {
        short: ["{discoveryBackground} {discoveryReveal} {realmDecisionEcho}", "{discoverySign} {discoveryReveal} {discoveryDecision}", "{realmDecisionEcho} {discoveryReveal} {discoveryCost}"],
        long: ["{discoveryBackground} {discoverySign} {discoveryReveal} {realmDecisionEcho} {discoveryDecision} {discoveryCost}", "{discoverySign} {discoveryReveal} {discoveryDecision} {realmDecisionEcho} {discoveryCost}", "{realmDecisionEcho} {discoveryBackground} {discoveryReveal} {discoveryDecision} {discoveryCost}"]
      }
    };
    const epicJourneyTemplates = {
      lure: {
        short: ["{realmOpening} {lureBackground} {lureHorizon}", "{lureBackground} {realmOpening} {lureHorizon}", "{lureSign} {lureBackground} {realmOpening}"],
        long: ["{realmOpening} {lureBackground} {lureCustom} {lureHorizon}", "{lureBackground} {realmOpening} {lureEcho} {lureHorizon}", "{lureSign} {lureBackground} {realmOpening} {lureCustom} {lureHorizon}"]
      },
      route: {
        short: ["{routeBackground} {realmRouteEcho} {routePrice}", "{routeCondition} {routeBackground} {routePrice}", "{realmRouteEcho} {routeBackground} {routeCondition}"],
        long: ["{routeBackground} {routeCondition} {realmRouteEcho} {routePrice} {routeChoice}", "{routeCondition} {routeEcho} {realmRouteEcho} {routePrice} {routeChoice}", "{realmRouteEcho} {routeBackground} {routeCondition} {routePrice} {routeChoice}"]
      },
      discovery: {
        short: ["{discoveryBackground} {realmDecisionEcho} {discoveryDecision}", "{discoverySign} {discoveryReveal} {discoveryCost}", "{realmDecisionEcho} {discoveryReveal} {discoveryDecision}"],
        long: ["{discoveryBackground} {realmDecisionEcho} {discoveryDecision} {discoveryCost}", "{discoverySign} {discoveryReveal} {realmDecisionEcho} {discoveryDecision} {discoveryCost}", "{realmDecisionEcho} {discoveryEcho} {discoveryReveal} {discoveryDecision} {discoveryCost}"]
      }
    };
    const journeyAdventureParts = ["opening", "npc", "extra", "route", "realm", "discovery"];
    const epicProtectionStories = [
      {
        title: "När drakarna tar tillbaka himlen",
        crises: [
          {
            opening: "I trehundra år har drakarna hållit sig ovanför molnen när de flugit över de två gränsrikena. I natt brann en kunglig här från första ledet till sista.",
            alternativeOpening: "Av hela hären vid Askporten kommer bara fanbäraren tillbaka. Över gränsen brinner ännu kungens fanor, och under molnen flyger drakarna fritt för första gången på trehundra år.",
            sign: "Drakarna har vänt sig mot båda rikena. Vid gryningen stod båda rikenas gränstorn i lågor.",
            stakes: "Om drakarna tänder eld på städerna där säden lagras förlorar båda rikena sina vinterförråd. Då finns det ingen mat åt dem som redan flyr från gränsen.",
            scene: "En ryttare kommer över Askportens bro med en stång utan fana. Bakom honom driver ett moln av aska genom portvalvet. Han kastar av sig hjälmen och ropar att bron är full av sårade. Från tornen börjar folk dra ned järngallret medan askan tätnar.",
            alternativeScene: "Järngallret skakar i kedjorna över bron när den siste fanbäraren kommer ridande."
          },
          {
            opening: "Solrikets kung kom till Askporten för att visa upp en drake i kedjor. Vid middagstid slet draken sig loss. Gränsmuren rasade över vägen nedanför.",
            alternativeOpening: "Kungens drake sitter på den raserade muren vid Askporten. Halva kedjan hänger kvar från halsen. I gruset under muren ligger vakternas tomma hjälmar.",
            sign: "På andra sidan gränsen tänder Nattkungens folk vårdkasarna. Ingen har sett så många drakvingar sedan den första kungafreden.",
            stakes: "Innan gryningen kan drakarna bränna de broar där båda rikenas flyktingar söker sig mot flodslätten.",
            scene: "En söndersliten kedja släpar över stenarna under Askporten. Ovanför muren slår draken ena vingen mot luften utan att kunna lyfta. En vagn full av barn har tappat ett hjul intill den andra kedjeänden. En av kuskarna ropar att länken sitter fast under vagnen.",
            alternativeScene: "En vagn står på sned nedanför muren med en drakkedja hårt spänd under framaxeln."
          }
        ],
        causes: [
          {
            evidence: "I den gamla eden lovade kungarna att lämna drakarnas bon i bergen i fred. Drakarna lovade i gengäld att aldrig bränna en stad i dalen. En kunglig expedition har tömt det största boet. Äggen har lastats på två vagnar, en till vardera kungens läger.",
            direct: "Drakarna kan gå med på fred om båda kungarna lämnar tillbaka äggen där drakarna kan se det och drar sina soldater bort från kläckningsbergen. Kungarna måste då överge de fästen som håller deras fiender borta från högpassen."
          },
          {
            evidence: "Draken som Solkungen lät kedja fast brukar vakta bona i båda rikenas berg. På låset till kedjan sitter Nattkungens sigill under Solkungens. Kungarna hade tänkt dela äggen sinsemellan och sedan anklaga varandra för stölden.",
            direct: "Om kungarna för den tillfångatagna draken tillbaka till bona och utrymmer fästena vid passen kan de andra drakarna gå med på fred. Bevisen måste visas öppet, även om soldaterna därmed får veta vem som förrådde dem."
          }
        ],
        methods: [
          {
            path: "Om de fria städerna öppnar drakarnas gamla flyttleder kan drakarna röra sig mellan sina berg utan att behöva passera kungarnas fästen.",
            cost: "För att hålla flyttlederna öppna måste städerna riva tornen utefter passen. Där tar de i dag upp tullen som försörjer gränsvakterna.",
            action: "Samla städernas bud vid Askporten och använd drakarnas gamla flyttmärken för att visa vilka torn och spärrar som måste bort.",
            result: "Städerna kan sluta fred med drakarna utan kungarnas hjälp. Utan pengarna från passen måste de själva komma överens om hur gränsen ska försvaras."
          },
          {
            path: "Båda rikenas drakryttare känner till en obebodd högplatå där ett fredsmöte kan hållas utom räckhåll för kronornas härar.",
            cost: "Ryttarna måste föra dit det som togs från drakarna och offentligt gå emot sina kungars order.",
            action: "Övertala ryttarna att flyga till högplatån tillsammans och ordna så att båda rikenas folk kan bevittna vad som lämnas tillbaka.",
            result: "Drakarna kan skona städerna. Ryttarna riskerar att dömas för förräderi när kungarna får veta att de gick emot ordern."
          }
        ],
        experts: [
          { person: "Drakryttaren Ilyra", clue: "ritar leden med sot på en vagnsläm. Hon flög över båda rikena innan kungarna förbjöd ryttarna att hälsa på varandra.", pronoun: "Hon" },
          { person: "Gränsmålaren Vek", clue: "plockar fram en blekt segelduk med flyttmärken från tiden före kriget. Han har sett unga drakar följa dem i snö.", pronoun: "Han" }
        ],
        refuges: [
          {
            opposition: "Solkungens marskalk har spärrat bron för att hinna gömma kungens andel av stöldgodset innan rikenas sändebud anländer.",
            shelter: "Nattkungens deserterade båtmän håller en passage öppen under brovalven. De kan föra vittnen över floden men håller sig undan båda härarna.",
            action: "Få vittnen från båda rikena över floden och lägg fram vad marskalken gömmer innan kungarnas sändebud hinner lägga skulden på varandra."
          },
          {
            opposition: "Nattkungens tronföljare bevakar fästena med order att hålla dem även om fadern sluter fred.",
            shelter: "I ett övergivet ryttarstall ovanför vägen finns vattentunnor och en bred ramp ner mot gränsen.",
            action: "Visa tronföljaren vilka städer som brinner. Få ett offentligt löfte om att trupperna lämnar fästena när drakarna får tillbaka det som togs."
          }
        ]
      },
      {
        title: "Hjältarnas mur går till anfall",
        crises: [
          {
            opening: "I går natt steg de gamla hjältarnas stenbilder ut ur gränsmuren. I fyrahundra år hade de hållit rikenas härar på varsin sida. Före gryningen stod den ena armén på grannrikets odlingar.",
            alternativeOpening: "Stensteg får marken att darra vid Sjuporten. Krigshjältarna som förr stod orörliga i muren marscherar nu under två olika kungafanor.",
            sign: "Där fötterna lämnar muren står öppna hål vid vägar som båda härarna länge saknat.",
            stakes: "Om härarna möts på flodslätten marscherar stenhjältarna vidare mot huvudstäderna, även om de levande soldaterna lägger ned sina vapen.",
            scene: "Ur muren vid Sjuporten drar en stenhjälte loss sin sköld. En familj har sökt skydd i den nisch där hjälten stod; nu lossnar blocken ovanför dem. På varsin sida om porten blåser härolder till samling. Ingen märker hur fort sprickan löper över valvet.",
            alternativeScene: "En nisch som nyss rymde en staty är plötsligt full av människor som söker skydd."
          },
          {
            opening: "När huvudstaden firade hjälten Arvens seger lyfte hon sin stenklinga för första gången på fyrahundra år. Under natten slöt hela muren upp bakom henne.",
            alternativeOpening: "Hjälten Arven går mot grannriket med stadens fyrtio stenstatyer i följe. Vid Sjuporten försöker de levande soldaterna hålla hennes takt.",
            sign: "På andra sidan gränsen trampar stenhjältarna ut nya härvägar rakt genom byarna.",
            stakes: "Om hjältarna når kungagravarna väcker de alla som föll i rikenas första krig. Då står båda kungarna med härar de saknar makt att kalla hem.",
            scene: "Sjuportens väktare lägger en gammal fana över vägen framför Arven. Hon stannar och böjer sig för att se vem som bar den sist. Där bakom pressar hennes följe på och stenflisor slår i marken. Väktaren räcker er fanstången och ber er vinna tid åt människorna i porten.",
            alternativeScene: "En stenklinga stannar ett finger över den blekta fanan som väktaren lagt över vägen."
          }
        ],
        causes: [
          {
            evidence: "Hjältarna lovade att vaka över gränsbyarna så länge båda kungarna respekterade gränsen. I natt lät båda kungarna läsa upp nya gränsanspråk för hjältarna i muren.",
            direct: "Om kungarna inför vittnen erkänner den gamla gränsen kan hjältarna återvända till muren. Då måste båda lämna ifrån sig de guldgruvor de nyligen utlovat åt sina krigsherrar."
          },
          {
            evidence: "Fredens ursprungliga ed bar båda rikenas sigill. Vid ett fredsmöte strök varje kung grannens sigill ur sitt exemplar. Hjältarna lydde sedan varsin ed och började kalla gränsbefolkningen till strid.",
            direct: "Båda kungarna kan erkänna den gemensamma eden igen. Då måste de visa upp de ändrade edsbreven och låta gränsbyarnas vittnen avgöra vem som har rätt till den omstridda marken."
          }
        ],
        methods: [
          {
            path: "De som bor längs muren kan själva ge den en ny ed. Hjältarna svor en gång att lyda dem som bär sina döda över samma gräns.",
            cost: "Medan härarna närmar sig måste familjer från båda sidor samlas vid Sjuporten. För att eden ska gälla måste de låta rista in sina släktnamn i muren.",
            action: "Hämta vittnen längs båda sidor av muren och håll porten öppen tills de har läst den nya eden.",
            result: "Hjältarna kan återvända till muren sedan de hört byarnas ed. Från den dagen är det byarna själva som måste hävda sin rätt till passen."
          },
          {
            path: "En hjälte från varje rike kan bära vit fana och kräva att alla deras stenkämpar hör ett gemensamt fredsbud.",
            cost: "Enligt gammal sed måste hjältarna bryta sina vapen inför båda härarna innan någon får tala under vit fana. Deras egna befäl kommer att se det som vanära.",
            action: "Hitta två hjältar som frivilligt lägger ned sina vapen och för dem till slagplatsen innan någon hinner blåsa till anfall.",
            result: "Stenhärarna lägger ned vapnen. De två hjältarna måste leva bland dem som anser att de gav upp segern."
          }
        ],
        experts: [
          { person: "Murens edskrivare Nima", clue: "lägger fram de namn hon kalkerat från stensocklarna. Hon känner igen märken som tillhör båda rikena.", pronoun: "Hon" },
          { person: "Den landsflyktige hjälten Arvid", clue: "ritar ett tecken med svärdsspetsen i leran. Han har själv burit vit fana och vet vad stenhjältarna lyssnar efter.", pronoun: "Han" }
        ],
        refuges: [
          {
            opposition: "Guldgruvornas milis håller portarna till bakvägen. Deras befäl har fått rätt att ta gruvornas guld så länge kriget pågår.",
            shelter: "Gruvarbetarna har en gång ut till slagplatsen som bara används vid ras. De släpper in vittnen om gruppen hjälper dem att tömma den nedre brytningen.",
            action: "Visa milisens avtal för gruvarbetarna och få folk från båda rikena att kräva att portarna hålls öppna under fredsmötet."
          },
          {
            opposition: "En kunglig härold vill läsa nästa anfallsorder innan någon hinner tala till stenhjältarna.",
            shelter: "På gravhöjdens baksida finns en gammal väg som båda härarna lämnat tom av respekt för de döda.",
            action: "Få häroldens egna trumpetare att vänta. De behöver se att motståndarens trumpetare också håller inne sin signal."
          }
        ]
      },
      {
        title: "Sista ljuset före kunganatten",
        crises: [
          {
            opening: "Vid Krongryning uteblev solen i går. I dag har dagsljuset uteblivit i tre riken. I mörkret har vattnet redan nått taken på de lägsta öarna.",
            alternativeOpening: "Havsfolket bär sina barn upp på hustaken vid Krongryning. Först när de tänder de sista lamporna ser de att landet självt sjunker.",
            sign: "Längs kusten lyser fyrlågorna nedåt i vattnet. Skeppen följer dem allt längre ut från land.",
            stakes: "Om rikenas sista gryningsfyr slocknar dras hela ökedjan ner till de dödas hav. Hundratusen människor står då utan en strand att återvända till.",
            scene: "Mitt på dagen tänder ni en lampa på Krongrynings kaj. Ljuset faller ned genom vattnet och visar en stad som ännu speglar en sol. En sjunkande ö skickar ut sin sista signal. Bredvid er står en båtkapten med två tomma fartyg och frågar vilken ö ni vill undsätta först.",
            alternativeScene: "Under kajen syns ett torg i solljus, fast hamnen ovanför det ligger i mörker."
          },
          {
            opening: "Drottningen av de sju öarna kröntes under stjärnorna och väntade på gryningen. När solen skulle gå upp ryckte hennes egen skugga till sig kronan. Sedan bredde mörkret ut sig över fastlandet.",
            alternativeOpening: "Tre rikens gränsvakter ser samma skugga gå över solen. Vid Krongryning står drottningen kvar på kajen utan den krona hon bar i går.",
            sign: "I de låga städerna flyttar sig strandlinjen för varje gång en kunglig fyr slocknar.",
            stakes: "När natten når hamnstäderna går skeppen och förråden förlorade på samma gång. Människor i hela ökedjan får välja mellan mörkret till havs och en kust under belägring.",
            scene: "Vid Krongryning går en ljus rand över den tomma horisonten och slocknar. En budbärare lägger två sigill i er hand, ett från ön och ett från fastlandet. Han har fått order att ta den sista lotsbåten åt sin drottning. Från stranden ser ni människor vada mot båten med mat och torra kläder över huvudet.",
            alternativeScene: "Budbärarens båda sigill glimmar till när den sista ljusranden dör över havet."
          }
        ],
        causes: [
          {
            evidence: "I den första morgoneden lovade vart och ett av de tre rikena att hålla sin fyr tänd. Så länge alla tre fyrarna brann kunde havet inte ta öarna. Den nykrönta drottningen lät hämta de andra fyrarnas glöd till sin egen fyr för att ensam bestämma vilka skepp som fick passera.",
            direct: "Om drottningen lämnar tillbaka glöden och ger upp sin ensamrätt kan alla tre fyrarna tändas på nytt. Då måste öarna också släppa igenom de fartyg som de båda andra rikena hållit bakom blockaden."
          },
          {
            evidence: "När en ny härskare kröns ska de tre rikenas fyrar kasta varsin skugga över kröningsplatsen. Först då kan morgoneden förnyas. Drottningens motståndare lät släcka sina fyrar när eden skulle förnyas. Då återstod bara en skugga. Den reste sig bakom drottningen och tog kronan från hennes huvud.",
            direct: "Rikenas ledare kan själva bära ljuset till sina fyrar och svära eden inför varandra. Om ett rike håller fast vid blockaden kommer lotsarna inte fram med glöd till dess fyr. Där sjunker öarna vidare i mörkret."
          }
        ],
        methods: [
          {
            path: "Lotsarna kan dela glöden mellan flera mindre fyrar. Varje hamnstad måste då svära samma ed och hålla sin egen fyr tänd.",
            cost: "Det sista levande ljuset måste delas. Om en lots låga slocknar blir den sträckan av leden mörk. Öarna närmast farleden börjar då sjunka.",
            action: "Fördela den levande elden mellan lotsarna och ordna skydd på rutterna som ännu förbinder de tre rikena.",
            result: "Hamnstäderna kan hålla öarna ovanför vattenytan genom att dela på vakten vid fyrarna. Varje hamn blir ansvarig för sitt ljus även när rikena åter går i krig."
          },
          {
            path: "Draken som såg den första solen gå upp sover under det yttersta sjömärket. Den kan få solen att stiga igen, om den får det gamla soltemplet som boplats.",
            cost: "Soltemplet är öarnas enda höga mark. Alla som sökt skydd där måste få plats ombord innan draken öppnar ögonen.",
            action: "Säkra skepp för dem som väntar vid soltemplet, väck morgondraken och lägg fram villkoren inför dess väktare.",
            result: "Gryningen återvänder över riken som accepterar drakens villkor. Soltemplets flyktingar måste finna en ny plats att leva på."
          }
        ],
        experts: [
          { person: "Fyrbyggaren Taris", clue: "visar en modell av tre kuster och låter ljuset vandra mellan dem. Hon har själv flyttat en fyr och vet vad elden tål till havs.", pronoun: "Hon" },
          { person: "Sjökungen Velas tidigare lots", clue: "märker ut vägen med tre saltfläckar på ett sjökort. Han känner strömmarna från tiden före blockaden.", pronoun: "Han" }
        ],
        refuges: [
          {
            opposition: "Drottningens blockadbefäl tar fartyg vid kajen och gör dem till örlogsskepp. Befälet vill kunna styra vem som kommer igenom när ljuset återvänder.",
            shelter: "I den gamla lotsbassängen ligger fartyg som kan ta flyktingar ombord, men den yttre öppningen är kedjad.",
            action: "Få blockadbefälet att släppa lotsarna förbi kedjan. Erbjud folk från alla tre rikena platser på samma fartyg."
          },
          {
            opposition: "En man har utropat sig till kung och seglar mellan öarna under mörkrets kronmärke. Han erbjuder ljus åt de hamnar som först ger honom sina förnödenheter.",
            shelter: "Pärldykarna har en väg genom reven där en följebåt kan bära nyheter och mat även när fyrarna är släckta.",
            action: "Låt pärldykarna föra ihop vittnen från låtsaskungens hamnar så att deras berättelser kan höras före hans nästa förhandling."
          }
        ]
      }
    ];

    const protectionStories = [
      {
        title: "När floden tar Vassport",
        crises: [
          {
            opening: "I trehundra år har floden stigit till den nedersta trappan i Vassport och sedan vänt. I natt bar fiskarna sina barn uppför den sjunde.",
            alternativeOpening: "Fiskarna i Vassport fick bära sina barn sju trappsteg upp från vattnet i natt. Förr stannade floden vid det nedersta steget.",
            sign: "Nedanför dem gled näckens vita hästar mellan taken.",
            stakes: "Vid kvällen väntas nästa flodvåg. Tar den vallen når vattnet de tre städer som förvarar dalens vinterförråd.",
            scene: "En vit häst slår mot en stängd port nere i gränden. För varje hovslag knuffas porten längre in. På andra sidan försöker två barn hissa upp en granne till ett fönster. En av dem ser er från fönsterkarmen och ropar att repet håller på att glida ur händerna. Bakom hästen rinner vattnet redan över det första trappsteget upp till torget.",
            alternativeScene: "Nere i gränden tar en stängd port emot slag efter slag från en vit hästs hovar."
          },
          {
            opening: "I Vassport brukade färjan ligga still mitt i vårfloden. I morse rycktes förtöjningen loss. Färjan fastnade på tvären under stadsbron.",
            alternativeOpening: "Vassports färja sitter på tvären under stadsbron. Strömmen slet loss den i morse, vid ett vattenstånd då den förr låg still.",
            sign: "Sedan dess har näckens vita hästar börjat vada upp på torget.",
            stakes: "Om bron ger vika följer muren med. Då når kvällens flodvåg de tre städer som förvarar dalens vinterförråd.",
            scene: "Färjan vrider sig i brovalvet. På däcket håller tre resande i samma rep medan plankorna glider isär under dem. Uppe på bron börjar folk kasta loss förtöjningen. En kvinna vid räcket försöker få dem att vänta. ”När ni kapar den driver de in under bron”, ropar hon. ”Ge mig ett rep från andra sidan!”",
            alternativeScene: "Under er gnisslar brons valv när färjan vrider sig mot stenarna."
          }
        ],
        causes: [
          {
            evidence: "I dag lade näcken den gamla edsringen på färjebryggan bredvid en död vandringsfisk. Han hade svurit att hålla floden inom dess stränder så länge fisken nådde sina lekvatten. Nu spärrar kungens nya damm vägen.",
            direct: "Om dammluckorna öppnas före kvällen får fisken fri väg och näcken håller sin ed igen. Medan luckorna står öppna översvämmas gårdarna som försörjer dalen."
          },
          {
            evidence: "På färjebryggan ligger näckens gamla edsring. I ristningarna sitter lera från fiskarnas lekbottnar. När kungens damm togs i bruk slutade vårfloden spola rent gruset, och årets rom dog under leran.",
            direct: "Om dammluckorna öppnas ordentligt kan strömmen spola bort leran från lekbottnarna innan flodvågen kommer. Då håller näcken sin ed igen, men gårdarna nedströms översvämmas när luckorna öppnas."
          }
        ],
        methods: [
          {
            path: "Flodens gamla fåra ligger under Vassports lägsta kvarter. Om näcken får tillbaka den kan han styra flodvågen förbi gårdarna när dammluckorna öppnas.",
            cost: "Då måste kvarteret tömmas och muren brytas upp innan flodvågen kommer.",
            action: "Utrym det lägsta kvarteret och öppna muren mot den gamla fåran innan dammluckorna öppnas.",
            result: "Gårdarna klarar sig. De som bor längs den gamla fåran behöver nya hem."
          },
          {
            path: "Vid kungens stenbrott finns en kanal som kan leda dammvattnet förbi gårdarna och tillbaka till lekbottnarna.",
            cost: "Kanalen måste röjas först. När vattnet släpps på fyller det stenbrottet och byarna förlorar sitt gemensamma stenförråd.",
            action: "Röj stenbrottets kanal och samordna arbetet med dem som sköter dammluckorna.",
            result: "Gårdarna klarar sig. Byarna måste avstå från stenen de lagt undan för att förstärka sina vallar."
          }
        ],
        experts: [
          { person: "Färjkvinnan Hille", clue: "ritar vägen på insidan av ett uppbrutet tunnlock. Hon har fört både folk och byggsten mellan de platser vägen passerar.", pronoun: "Hon" },
          { person: "Vallmästaren Borin", clue: "märker ut vägen med spikar på sin karta. Han har själv loddat marken och vet var vattnet kan vända.", pronoun: "Han" }
        ],
        refuges: [
          {
            opposition: "Gårdsägarna har dragit sina kärror tvärs över dammvägen. De vägrar flytta kärrorna innan de vet var familjerna får sova och var utsädet kan hållas torrt.",
            shelter: "I klostrets sovsal finns tak över huvudet. Abbedissan kan låna ut sitt loft till säden om någon hinner föra dit säckarna.",
            action: "Förhandla med gårdsägarna om transport av familjerna och utsädet innan luckorna öppnas."
          },
          {
            opposition: "Dammvakten har beslagtagit luckornas vev på kungens order. Fogden kan häva ordern om någon för honom till dammen och visar vilka städer som riskerar att svämma över.",
            shelter: "Vid fogdens gård finns båtar och ett tomt brygghus där de evakuerade kan vänta. Bryggan ligger uppströms om dammen.",
            action: "Få fogden att häva kungens order och använd hans båtar för att hämta dem som bor närmast dammen före öppningen."
          }
        ]
      },
      {
        title: "När vårdkasarna slocknar",
        crises: [
          {
            opening: "I trehundra år har vårdkasarna hållit vintern norr om Hornpasset. I morse slocknade den sydligaste kasen.",
            alternativeOpening: "Den sydligaste vårdkasen slocknade i morse. I trehundra år har den och de andra kasarna hållit vintern norr om Hornpasset.",
            sign: "På sluttningen nedanför frös bäckarna medan herdarna ännu drev djuren mot vårbetet.",
            stakes: "När kvällsskuggan når nästa kase kan frosten följa dalen till låglandets fruktodlingar. Knopparna har redan brustit.",
            scene: "Lammen halkar på isen som brer ut sig över bäcken. En herde kastar sin kappa över de två minsta. På andra stranden står resten av hjorden och vägrar följa efter. Ett lamm har gått ut på isen och slår med klövarna där strömmen går under. Herden räcker er den långa staven han använt för att mota hjorden och vadar ut mot lammet.",
            alternativeScene: "Bäckens yta fryser framför er medan lammen ännu försöker ta sig över."
          },
          {
            opening: "Under Hornpassets äldsta kase har snön legat kvar hela våren. I går började den växa under fötterna på dem som försökte bära upp ny ved.",
            alternativeOpening: "I går började snön växa under fötterna på vedbärarna vid Hornpassets äldsta kase. Drivan där hade legat kvar sedan vintern.",
            sign: "Nu stiger rimfrosten över märkena som vallarna högg in under den långa vintern.",
            stakes: "Slocknar nästa kase i kväll kan frosten nå låglandets blommande fruktodlingar före morgonen.",
            scene: "En vedsläde har fastnat under kasen. En av bärarna sitter med benet under meden. Hans kamrater har börjat mata elden med slädens rep. En av dem sträcker fram en yxa. ”Om vi hugger sönder meden får vi loss honom och har ved till glöden”, säger hon. Nedanför er stampar dragdjuren för att hålla värmen.",
            alternativeScene: "Under vårdkasen står vedsläden på sned, med den ena meden fast i drivan."
          }
        ],
        causes: [
          {
            evidence: "De sista lågorna böjer sig mot den stängda porten i Hornpasset. Varje klan skulle ha fått gå genom porten med glöd till vårens första gemensamma eld. Kungen har låtit stänga leden.",
            direct: "Om porten öppnas i tid kan alla klaner bära fram sin glöd och förnya eden. Då måste kungen upphäva förbudet också för de klaner han lovat sina bundsförvanter att hålla ute."
          },
          {
            evidence: "I askan ligger en sprucken skål som skulle ha fyllts med glöd från alla klaners härdar. Kungens vakt har tvingat utbyarna att tömma sina skålar vid porten. De har hämtat ny glöd vid sina lägereldar. Eden kräver att varje klan får bära fram sin egen skål.",
            direct: "Om vakten släpper igenom alla klaner med sin egen glöd kan de tända den gemensamma elden och förnya eden. Då måste kungen ge dem fritt tillträde, trots avtalet med sina bundsförvanter."
          }
        ],
        methods: [
          {
            path: "En gammal vandringsled går över Korpklippan. Där kan alla klaner ta sig fram till den gemensamma elden på samma sida av passet som vårdkasarna.",
            cost: "Leden korsar stenfältet där ravnklanen begraver sina döda. De måste själva avgöra vem som får leda följet över fältet.",
            action: "Be ravnklanen utse en vägvisare och för samman klanernas följen före skymningen.",
            result: "Vårdkasarna kan tändas. Ravnklanens tillstånd och villkor kommer att forma hur leden används framöver."
          },
          {
            path: "I låga dalen går en nedlagd handelsled över de sju broarna. Den går runt passet och når edsplatsen från söder.",
            cost: "De två lägsta broarna har rivits. Flottarna kan låna ut sina timmerflottar, men förlorar vårens enda chans att få timret till marknaden.",
            action: "Ordna med flottarna och för klanernas glödbärare över vattnet före skymningen.",
            result: "Vårdkasarna kan tändas. Flottarna behöver ersättning för de lass som inte längre kan säljas i vår."
          }
        ],
        experts: [
          { person: "Eldvaktaren Yrsa", clue: "visar vägen på en karta där sotet markerar hennes senaste nattläger. Hon kan säga hur länge den glöd som klanerna bär kommer att räcka.", pronoun: "Hon" },
          { person: "Getherden Maret", clue: "pekar ut vägen med stenar på ett bord. Han har gått den i snö och kan visa var ett helt följe behöver stanna för att hålla ihop.", pronoun: "Han" }
        ],
        refuges: [
          {
            opposition: "Kungens vakt spärrar porten med hillebarder. Befälet har själv syskon bland fruktodlarna och kan ge efter om klanerna går med på att färdas tillsammans och under uppsikt.",
            shelter: "Väghuset nedanför har en varm sal där följen kan samlas och tala med befälet. Elden där räcker också för dem som redan fått köldskador.",
            action: "Samla klanerna i väghuset och förhandla fram ett gemensamt följe som vakten släpper igenom."
          },
          {
            opposition: "Bergsköpmännen står framför porten med sina hyrda vakter. Kungens stängning ger dem ensamrätt på varorna som fortfarande kommer över bergen.",
            shelter: "I gilleshuset på sluttningen finns ved och mat till följet. Där har skrivaren också kungens brev, som ger kasväktarna rätt att kalla alla klaner till edsplatsen.",
            action: "Hämta kungens brev och samla kasväktarna vid porten för att kräva fri väg för glödbärarna."
          }
        ]
      }
    ];


    // Each realm supplies a place, a consequence, a local response and a way the players can earn help.
    protectionStories.push(...epicProtectionStories);

    const protectionRealms = {
      heartlands: [
        ["Vassport", "Via stadsbron kör de tre rikenas byar sitt utsäde till grannarna som saknar eget. Går bron förlorad blir också de torra byarna utan vårsådd.", "Vid brofästet har resande lagt ut stenarna de brukar lägga vid väghelgedomarna. Varje sten står nu för en by som kan ta emot människor och utsäde.", "Be skjutsfolket i varje by ta med sig en familj eller en last. Visa på kartan vilka vägar som fortfarande går att köra och markera dem med stenarna från väghelgedomen."],
        ["Hornpasset", "Om äppelblommorna fryser blir det inga nya äpplen till hösten. Då får byarna leva på det som finns kvar i källarna. Byarna har redan lovat hälften av förrådet åt häraderna längs leden.", "Följen från båda sidor väntar vid milstolpen. Byarna längs den nya leden behöver få säga vilka gårdsplaner och broar glödbärarna får använda.", "Samla byarnas vägombud vid milstolpen. Fördela med dem vilka gårdar som kan ge tak och vilka broar som tål flera följen i taget."]
      ],
      north: [
        ["Rimvad", "Gårdarna nedanför dammen odlar dalens vårkorn. Om åkrarna översvämmas måste långhusen börja äta av det spannmål de har sparat till vintern.", "Vid långhusets dörr har gårdarnas ombud hängt upp sina runremmar. De vill höra inför vittnen vilka förråd som ställs till förfogande om gårdarna översvämmas.", "Låt en gård och ett långhus bevittna varje överenskommelse om mat eller härbärge och rista villkoren på samma rem."],
        ["Köldsundet", "Betet ovanför passet är redan fruset. Fryser även odlingarna i dalen måste gårdarna använda reservfodret och slakta fler djur före nästa vinter.", "Tingets vittnen har gått ned från långhuset till färdleden. De vill höra glödbärarna lova att alla följen får komma fram även efter att kasarna tänts.", "Få vittnen från gårdarna och långhuset att följa de första bärarna och säga vad tinget lovat när de når de andra följenas läger."]
      ],
      south: [
        ["Solrännan", "När slätten svämmar över tränger slammet in i städernas grunda cisterner. Vårsäden kan bärgas, men karavanerna måste då föra in både utsäde och dricksvatten.", "Bärarna har ställt fulla krus vid helgedomens solskivor. De kan föra vatten till de evakuerade om flodvakten visar vilka brunnar som ännu går att dricka ur.", "Kalla på karavanserajens vägvisare och använd deras krus för att märka ut säkra vattenställen innan familjerna ger sig av."],
        ["Solstigen", "På terrasserna odlas citroner och mandel till städerna längs karavanvägen. Om blommorna fryser mister odlarnas gårdar både skörd och det de hade tänkt byta mot vatten.", "Följen söderifrån har delat på det sista dricksvattnet. Innan de viker av från passet vill de veta vilken cistern som finns längs den andra vägen.", "Be karavanserajens vägvisare möta glödbärarna med vatten vid den första rastplatsen på den väg ni väljer."]
      ],
      elves: [
        ["Silverbädden", "Vid stadsbron tar de unga silverträden sitt vatten direkt ur floden. Om stranden rasar följer brons levande fästen med och vårens frötransporter måste söka en annan övergång.", "Lundens vårdare har lett en lång rot mellan två hus ovanför vattenlinjen. De använder den som rep när de för folk från det ena huset till det andra. De behöver veta åt vilket håll barnen och fröbåtarna ska föras när strömmen vänder.", "Gör upp med vårdarna om vilka rotbroar som får belastas och be dem öppna en väg från husen till den torra rådsgläntan."],
        ["Lövkrönet", "En frostnatt dödar nästa års ympkvistar på de levande husens moderträd. Då får de lundar som mist sina hus i vinter vänta ännu ett år på nya.", "Lundens vårdare har lagt grenar över två sidostigar. De kan öppna en av dem som väg till edsplatsen om följet tar ansvar för rötterna längs leden.", "Låt en vårdare gå först med glödbärarna och visa var de kan ställa ned sina fat utan att bränna de levande rötterna."]
      ],
      orcs: [
        ["Edsvadet", "De som brukar odla vid dammen odlar också vinterfoder åt klanernas köttdjur. Om vattnet når lägren i dalbottnen måste hjordarna föras upp till grannklanens betesmarker.", "Klanernas vindflöjlar har vridit sig mot det torra vadstället. Två spejare står vid edstenen och väntar på besked om vilka läger som kan ta emot varsin hjord.", "Låt klanerna vid edstenen säga vilka hjordar de kan ta emot och skicka spejare till de beten som fortfarande kan nås."],
        ["Vindporten", "Klanernas läger har redan tömt sitt reservfoder för att hålla köttdjuren vid liv. Om frosten tar dalens foder måste de klaner som har hö kvar ta emot djur från de andra.", "Vid edstenen ligger vindflöjlarna nedtagna. Spejarna kan sätta upp dem längs den valda leden, men två läger har länge vägrat gå under samma tecken.", "Låt de berörda lägren utse varsin spejare. Be dem märka upp vägen tillsammans och säg inför båda lägren när märkena får tas ned."]
      ],
      dwarves: [
        ["Mässingsbron", "Om vattnet når lastgången spärras den enda torra vägen från dalens sädesgårdar till salarna under berget. Lastvakterna har redan börjat hissa upp säckarna för hand.", "I portregistret har skrivaren satt ett mässingsmärke för varje hiss som ännu går. Portvakterna kan hålla den övre gången öppen så länge någon antecknar vart de evakuerade förs.", "Be portvakten skriva upp vilka familjer som kommer in genom de övre gångarna. Då slipper deras anhöriga ge sig ut i vattnet för att leta efter dem."],
        ["Järntröskeln", "De öppna terrasserna vid portarna ger salarna den frukt de inte kan odla under jord. Fryser knopparna tvingas hushållen byta bort vinterns kol för att fylla lagren.", "I portregistret finns en mässingsbricka som visar var glödbärare får gå när passet är stängt. Två portar längs den leden kan spärras från insidan.", "Be portvakterna öppna från båda håll och skriv in vem som möter det sista följet om de främsta hinner fram före de andra."]
      ]
    };

    for (const [realm, profiles] of Object.entries(epicProtectionRealms)) {
      protectionRealms[realm].push(...profiles);
    }

    const protectionArchetypes = [
      {
        short: [
          "{blue:opening} {blue:realmStakes} {violet:opposition}",
          "{blue:alternativeOpening} {blue:stakes} {violet:opposition}"
        ],
        long: [
          "{blue:opening} {blue:sign} {violet:opposition} {blue:realmStakes}",
          "{blue:alternativeOpening} {blue:stakes} {blue:realmStakes} {blue:sign}"
        ]
      },
      {
        short: [
          "{red:evidence} {red:direct}",
          "{red:evidence} {violet:shelter} {red:direct}"
        ],
        long: [
          "{red:evidence} {red:direct} {violet:localResponse}",
          "{red:evidence} {violet:localResponse} {red:direct} {violet:shelter}"
        ]
      },
      {
        short: [
          "{green:path} {amber:expert} {green:cost}",
          "{amber:expertLead} {green:path} {green:cost}"
        ],
        long: [
          "{green:path} {amber:expert} {green:cost} {green:result}",
          "{amber:expertLead} {green:path} {amber:clue} {green:cost}"
        ]
      },
      {
        short: [
          "{violet:localAction}",
          "{violet:action}"
        ],
        long: [
          "{violet:action} {violet:localAction}",
          "{violet:localAction} {violet:action}"
        ]
      }
    ];

    const protectionPackages = [
      ["crisis", "crises", "Kris och följd"],
      ["cause", "causes", "Orsak och pris"],
      ["method", "methods", "Utväg"],
      ["expert", "experts", "Person"],
      ["refuge", "refuges", "Fiende och fristad"]
    ];
    const protectionTitleVariants = {
      heartlands: ["Vassport står under vatten", "Eden brister vid Vassport"],
      north: ["Eden brister vid Rimvad", "Dammen når Rimvad"],
      south: ["Flodvågen hotar Solrännan", "Eden sätts på prov vid Solrännan"],
      elves: ["Floden bryter vid Silverbädden", "Eden brister under silverrötterna"],
      orcs: ["Eden bryts vid Edsvadet", "Floddemonens ed sätts på prov vid Edsvadet"],
      dwarves: ["Floden når Mässingsbron", "Eden brister vid Mässingsbron"]
    };
    const sidequestSeeds = [
      {
        id: "mill", title: "Kvarnhjulet står stilla", site: "mill",
        mission: [
          { opening: "Kvarnhjulet har stannat mitt under malningen och säckarna med säd står kvar på fel sida om ån.", deadline: "Före kvällsfrosten måste mjölet nå gårdarna som saknar egen kvarn.", stakes: "En dag till utan malning gör att de minsta hushållen får vänta längst på brödet." },
          { opening: "Kvarnhjulet står stilla trots att bäcken fortfarande rinner och vattenrännan är öppen.", deadline: "Säcken med säd måste malas innan kvarnstenarna spricker av hettan.", stakes: "Utan malning får byn inget mjöl till veckans marknadsdag." },
          { opening: "Kvarnhjulet har stannat för andra gången den här veckan, och mjölnaren vet inte om det håller för ett försök till.", deadline: "Den väntande säden behöver bli mald innan den blir fuktig i säckarna.", stakes: "Förstörd säd lämnar byn utan förråd nog till nästa sådd." }
        ],
        obstacle: [
          { sign: "Vid rännan ligger färska träflisor och en våt repände.", complication: "Någon har kilat fast luckan från andra sidan, där marken nu är för mjuk för att bära en vuxen.", read: "Vattnet pressar mot dammluckan. En repände slår mot stenarna och färska träflisor fastnar i gallret.", situation: "Luckan kan öppnas, men marken på andra sidan håller på att ge vika.", action: "säkra kanten med rep, leda om vattnet eller ta sig fram från dammens torra sida", success: "Luckan går att rubba utan att dammkanten rasar.", failure: "En del av vallen ger vika och vattnet rinner bort från rännan." },
          { sign: "Hjulet rycker till varje gång ett metalliskt skrap hörs under stenarna.", complication: "Föremålet sitter fast bakom skyddet, och ett felaktigt slag kan spräcka den gamla kvarnstenen.", read: "Kvarnhjulet rör sig ett halvt varv och stannar med ett skärande ljud. Under stenen svarar ett dovt klonk.", situation: "Det som fastnat måste lossas utan att skada kvarnstenen.", action: "lyfta stenen med hävstänger, följa ljudet till axeln eller låta hjulet röra sig långsamt medan någon lyssnar", success: "Föremålet lossnar och stenen håller.", failure: "Stenen spricker; hjulet går att laga, men inte före nästa marknadsdag." },
          { sign: "En flock änder simmar i en enda rad genom rännan och försvinner under kvarnhuset.", complication: "Ett bo har byggts vid luckan, och vattnet når inte fram utan att boet flyttas.", read: "Vattnet porlar genom en springa under kvarnhuset. En andunge fastnar mellan två pinnar medan de vuxna simmar runt dammluckan.", situation: "Boet behöver flyttas innan rännan kan öppnas helt.", action: "bygga en torr passage, locka änderna till en skyddad vik eller öppna rännan lite i taget", success: "Änderna flyttar sig och vattnet når hjulet.", failure: "Strömmen river upp boet och kvarnens gårdsfolk vägrar låta luckan öppnas igen förrän allt är säkrat." }
        ],
        choice: [
          { question: "Kvarnen kan börja mala genast, men orsaken till stoppet är inte undanröjd.", options: "Ni kan få hjulet i gång direkt eller lägga tiden på att säkra rännan och axeln först.", success: "Kvarnen går i gång utan att samma fel uppstår igen.", failure: "Hjulet stannar på nytt och säden får ligga kvar till nästa arbetsdag.", reward: "Mjölnaren erbjuder gruppen första malningen nästa marknadsdag." },
          { question: "Flera hushåll väntar på mjöl och alla har skäl att vilja gå före.", options: "Ni kan dela upp malningen mellan hushållen eller låta den mest brådskande lasten gå först.", success: "En tydlig ordning gör att alla vet när deras säd blir mald.", failure: "Några hushåll lämnar sina säckar kvar om någon annan går före utan överenskommelse.", reward: "Byborna delar med sig av verktyg och mat för färden." },
          { question: "Det kan finnas fler fel bakom stoppet än det som syns utifrån.", options: "Ni kan undersöka hjulet noga innan ni startar det, eller pröva det försiktigt och lyssna efter förändringar.", success: "En varsam prövning visar vad som behöver lagas innan kvarnen belastas.", failure: "Hjulet stannar igen om det pressas för hårt, och reparationen tar längre tid.", reward: "Mjölnaren låter er låna redskap och visar var kvarnen har reservdelar." }
        ]
      },
      {
        id: "well", title: "Brunnen behöver hjälp", site: "well",
        mission: [
          { opening: "Vattnet i bybrunnen har fått en bitter smak, och djuren vägrar dricka ur hinkarna.", deadline: "Innan solen går ned behöver någon hitta en trygg vattenkälla åt hushållen.", stakes: "Utan en annan källa måste byn bära vatten från nästa gård om brunnen stängs." },
          { opening: "Brunnens vatten har sjunkit flera alnar på en enda natt, fast ingen torka råder.", deadline: "Byborna måste hitta vart vattnet tar vägen innan brunnen töms helt.", stakes: "Utan brunnen kan vävstugan och gårdarna inte hålla dagens arbete i gång." },
          { opening: "En blå hinna täcker brunnen och rör sig mot vinden när någon lutar sig över kanten.", deadline: "Vattnet måste undersökas innan någon tömmer nästa kanna.", stakes: "En spridning till vattenkärlen tvingar hushållen att tömma hela sitt förråd." }
        ],
        obstacle: [
          { sign: "En tunn strimma av klart vatten rinner ut ur muren bakom brunnen.", complication: "Den gamla rännan leder genom en stängd gård där markägaren inte vill släppa in någon.", read: "Bakom brunnens stenkrans sipprar en klar vattenstråle ut ur muren. Marken runt den är mörk och nyligen uppgrävd.", situation: "Rännan kan visa var smaken kommer ifrån, men går genom en låst gård.", action: "be om tillträde, följa rännan från utsidan eller ta sig in via den gamla avledningen", success: "Ni hittar en spricka där ett annat vatten tränger in.", failure: "Rännan rasar samman innan ni hinner följa den." },
          { sign: "Små silverfiskar simmar i en cirkel längst nere i brunnen.", complication: "De följer en kall ström som leder till en bortglömd sidogång under gårdsplanen.", read: "Hinkens vatten krusar sig fast repet står stilla. Långt nere syns silverblänk röra sig mot en spricka i brunnsväggen.", situation: "Sidogången är trång och vattennivån stiger när brunnens stenlucka flyttas.", action: "sänka en lykta och läsa strömmen, stötta luckan eller tömma brunnen i omgångar", success: "Ni finner var den främmande strömmen går in.", failure: "Vattnet stiger över brunnskanten och gårdsplanen blir lerig och hal." },
          { sign: "En näve bleka frön har fastnat i brunnens rep.", complication: "Rötterna växer in genom en spricka och drar med sig jord från den gamla trädgården intill.", read: "När repet dras upp följer bleka frön med. Tunna rötter sitter lindade runt det och fortsätter ned i mörkret.", situation: "Rötterna behöver tas bort utan att slita upp brunnens mur.", action: "skära av rötterna ovanifrån, leta efter deras källa eller leda om vattnet till en annan brunn", success: "Rötterna lossnar och vattnet klarnar.", failure: "En större rot spräcker fogen och brunnen måste stängas för reparation." }
        ],
        choice: [
          { question: "Den gamla brunnen kan räddas, men bara om den hålls stängd tills muraren har undersökt den.", options: "Ni kan ordna vatten från gårdarna runtom eller öppna brunnen tidigare på egen risk.", success: "En tillfällig vattenväg ger muraren tid att laga brunnen.", failure: "Alla kärl måste tömmas och sköljas på nytt om brunnen öppnas för tidigt.", reward: "Byborna erbjuder ett rum i härbärget och hjälp med nästa uppdrag." },
          { question: "En närliggande källa räcker till byn, men den bevattnar också en liten fruktgård.", options: "Ni kan dela flödet efter tid på dygnet eller be odlaren avstå från en del av skörden.", success: "Ett gemensamt schema ger både hushållen och fruktgården vatten.", failure: "Tar ni vatten utan överenskommelse stänger odlaren rännan efter er.", reward: "Odlaren ger er en korg av årets första frukt." },
          { question: "Det går att få fram dricksvatten, men ingen vet ännu om källan är säker.", options: "Ni kan låta några invånare pröva vattnet efter en enkel rening eller ordna en annan källa medan brunnen undersöks.", success: "En försiktig prövning visar hur brunnen kan användas utan att riskera hela byns vattenförråd.", failure: "Kärlen måste tömmas och sköljas på nytt om vattnet delas ut för tidigt.", reward: "Vaktlaget visar er en säker väg till den gamla trädgården." }
        ]
      },
      {
        id: "store", title: "Det som saknas i förrådet", site: "storehouse",
        mission: [
          { opening: "En säck med byns utsäde har försvunnit ur förrådet, och sådden börjar i gryningen.", deadline: "Säcken måste hittas innan fröna blandas med resten av lasten.", stakes: "Utan utsädet får en av gårdarna vänta till nästa år med att bruka sin jord." },
          { opening: "Förrådsboken visar att en säck salt saknas, men dörrens sigill är obrutet.", deadline: "Saltet behövs före kvällens slakt, annars går köttet inte att förvara.", stakes: "Stannar arbetet förlorar hushållen den mat som skulle räcka genom vintern." },
          { opening: "En liten kista med verktyg har flyttats från sin plats och lämnats öppen mitt på golvet.", deadline: "Smidet börjar i gryningen och ingen vet vem som lånade nyckeln.", stakes: "Utan verktygen kan gårdens trasiga plog inte lagas före nästa regn." }
        ],
        obstacle: [
          { sign: "Små leriga fotspår går från förrådet till en gammal dräneringslucka.", complication: "Spåren är för små för en vuxen, men luckan hålls fast av en rostig järnbult.", read: "På det rena golvet slingrar sig en rad leriga fotspår mot väggen. Där står en låda lutad över en nästan dold lucka.", situation: "Någon har flyttat varan för att skydda den, men luckan går inte att öppna utan att säkra lasten först.", action: "följa spåren, lossa järnbulten eller fråga dem som hade tillgång till förrådet", success: "Ni hittar varan och får veta varför den flyttades.", failure: "Luckan öppnas för snabbt och en del av förrådets last rasar ned i gången." },
          { sign: "Ett avtryck av blå krita sitter på insidan av dörren.", complication: "Flera personer har lämnat samma märke på sina arbetskläder, så avtrycket pekar inte ut en enda misstänkt.", read: "På dörrens insida finns ett blått handavtryck. Under det ligger en nyckel som ingen säger sig känna igen.", situation: "Flera i arbetslaget har varit nära förrådet och vill inte anklaga varandra utan bevis.", action: "jämföra arbetslistan, undersöka kritan eller låta var och en beskriva sin väg hem", success: "Ni upptäcker att märket kom från den som försökte återlämna nyckeln.", failure: "Misstankarna sprids och ingen vill längre ansvara för förrådet." },
          { sign: "Förrådets last står i en prydlig cirkel runt en tom fläck i golvet.", complication: "Någon har försökt dölja ett draghandtag som leder ned till den gamla källaren.", read: "Säckar och lådor har skjutits ihop kring en fyrkantig lucka. När en av dem flyttas hörs ett knackande svar under golvet.", situation: "Den saknade varan har hamnat i källaren tillsammans med någon som inte kan komma upp.", action: "öppna luckan, ropa ned genom springan eller leta efter källarens andra ingång", success: "Ni får upp varan och den som fastnat där nere.", failure: "Luckan slår igen och källaren blir svårare att nå." }
        ],
        choice: [
          { question: "Den som flyttade varan ville hjälpa, men skrev inte in det i förrådsboken.", options: "Ni kan fråga varför varan flyttades och återställa förrådet, eller föra saken inför byns ansvariga.", success: "Ni hittar varan och får förrådet öppnat igen.", failure: "Utan besked om vad som hänt låses förrådet tills alla varor räknats om.", reward: "Förrådsvakten lånar er en kärra och låter er ta med det som blir över." },
          { question: "Förrådet innehåller mindre än vad som står i boken, och flera arbeten väntar på det som saknas.", options: "Ni kan dela det som finns mellan alla eller prioritera det arbete som inte kan vänta.", success: "En överenskommelse gör att förrådet räcker till det mest brådskande.", failure: "Utan en redovisning av fördelningen vägrar några lämna ut sina egna reserver.", reward: "Förrådsvakten lånar er en kärra och låter er ta med det som blir över." },
          { question: "Den saknade varan kan ha flyttats av någon som försökte hjälpa, men förrådsboken visar inget lån.", options: "Ni kan följa spåren och fråga dem som hade nyckel, eller ordna en tillfällig ersättning så arbetet kan börja.", success: "Ni hittar varan och får veta varför den flyttades.", failure: "Utan besked om vad som hänt låses förrådet tills alla varor räknats om.", reward: "Smederna lånar ut en uppsättning verktyg för färden." }
        ]
      },
      {
        id: "bridge", title: "Broklockan ringer", site: "bridge",
        mission: [
          { opening: "En liten klocka ringer under bron varje gång någon går över den.", deadline: "Bron måste undersökas innan kvällens vagnar ska passera.", stakes: "En stängd bro stoppar leveranserna av mjöl och ved till husen på andra sidan." },
          { opening: "Broklockan ringer om nätterna, fast ingen går över bron.", deadline: "Någon behöver hitta vad som rör sig under bärverket före nästa last.", stakes: "En vagn kan tippa ned i vattnet om bron används som vanligt." },
          { opening: "Broklockan ringer varje gång vattnet stiger under bron. De som går över kommer tillbaka med blöta stövlar, även när vägen är torr.", deadline: "Före nästa regn måste någon ta reda på var vattnet samlas.", stakes: "En underminerad bropelare tar ifrån gårdarna deras närmaste förbindelse." }
        ],
        obstacle: [
          { sign: "Klockslagen kommer i par, men det finns bara ett rep under bron.", complication: "Repet håller en lös bjälke på plats och får inte kapas utan stöd.", read: "Under bron svänger en liten klocka i draget. När den ringer rör sig en bjälke i samma takt.", situation: "Klockan varnar för en bjälke som håller på att lossna.", action: "stötta bjälken, klättra ned från landfästet eller leda om trafiken medan ni undersöker", success: "Ni hittar ett säkert fäste och klockan tystnar.", failure: "Bjälken lossnar och bron måste stängas tills den lagats." },
          { sign: "En rad våta fjädrar sitter fast i stenfogen.", complication: "En fågel har byggt bo i en spricka där vattnet tränger in mot bropelaren.", read: "Vattnet droppar från samma fog varje gång bron skakar. I sprickan sitter våta fjädrar och en tunn kvist.", situation: "Boet kan flyttas, men vattenflödet måste också stoppas.", action: "bygga en torr hylla åt fågeln, täta fogen eller leda vattnet runt bropelaren", success: "Boet får en ny plats och fogen går att täta.", failure: "Fågeln flyger iväg och ett nytt regn vidgar sprickan." },
          { sign: "Någon har ristat en pil på undersidan av räcket.", complication: "Pilen pekar mot en gammal gång under bron som bara går att nå från den branta stranden.", read: "Under räcket syns en pil som inte fanns där i går. Den pekar ned mot en stenavsats precis ovanför vattenlinjen.", situation: "Gången kan visa varför plankorna rör sig, men strömmen går nära avsatsen.", action: "säkra ett rep från räcket, vänta tills vattnet sjunker eller följa gången från andra stranden", success: "Ni finner en kil som går att slå tillbaka på plats.", failure: "Kilen glider djupare in och bron måste stängas tills någon når den från andra sidan." }
        ],
        choice: [
          { question: "Bron går att hålla öppen för fotgängare, men inte för alla vagnar.", options: "Ni kan ordna turordning och bära de tyngsta varorna för hand, eller stänga bron tills förstärkningen är klar.", success: "En uppdelad last når fram utan att bron överbelastas.", failure: "En tung vagn förstärker sprickan om den släpps över bron, som då måste stängas för resten av dagen.", reward: "Brokontakten lämnar er en nyckel till gångarna under landfästet." },
          { question: "Två byar behöver bron samma dag och båda har redan skickat sina vagnar.", options: "Ni kan låta dem dela på överfarten eller be en by ta den längre vägen runt.", success: "En gemensam överfart låter båda få fram sina varor.", failure: "Den andra byns vagnar blir kvar om den första går före.", reward: "Vagnslagen erbjuder skjuts till nästa ort." },
          { question: "Klockan kan varna nästa vagn, men den kommer att ringa så högt att den skrämmer dragdjuren.", options: "Ni kan behålla varningen och lugna djuren, eller ta ned klockan och själva vakta bron.", success: "En tydlig signal låter alla passera i rätt ordning.", failure: "Utan varning går nästa vagn upp på bron innan den är redo.", reward: "Brokontakten visar er en genväg längs strandkanten." }
        ]
      },
      {
        id: "pasture", title: "Spåren vid vinterhagen", site: "pasture",
        mission: [
          { opening: "Hjorden har brutit genom vinterhagens grind och spridit sig mot skogsbrynet.", deadline: "Djuren måste samlas innan nattfrosten täcker spåren.", stakes: "Går djuren in bland klipporna förlorar gården sitt dragdjur inför plöjningen." },
          { opening: "En ensam get har kommit tillbaka från betet med ett främmande klockmärke runt halsen.", deadline: "Herdarna vill hitta resten av flocken före nästa storm.", stakes: "Utan flocken saknar gården både mjölk och ull till vintern." },
          { opening: "Hjordens vattenho är torr och färska klövspår leder bort från den vanliga leden.", deadline: "Djuren behöver vatten innan solen går ned bakom höjden.", stakes: "En hjord som fortsätter åt fel håll hinner inte tillbaka till nattens skydd." }
        ],
        obstacle: [
          { sign: "Spåren delar sig vid en gammal gärdesgård.", complication: "Den ena raden går mot vatten, den andra mot en ravin där ljuden studsar mellan väggarna.", read: "Klövspår leder åt två håll. Från ravinen hörs ett ensamt bräkande och från bäcken svarar en klocka.", situation: "Hjorden kan ha delat sig, och varje väg kräver att någon håller uppsikt över de andra.", action: "följa spåren i mindre grupper, locka djuren med foder eller säkra vägen vid ravinen först", success: "Ni hittar den första delen av hjorden och kan följa den andra stigen.", failure: "Spåren blandas när djuren vänder tillbaka mot skogen." },
          { sign: "En trasig grind ligger framför en smal passage.", complication: "Hjorden har fastnat på andra sidan och den lösa grinden kan rasa ned i passet.", read: "Grinden hänger på ett enda gångjärn. Bakom den trängs djuren mot en stig som smalnar av mellan stenarna.", situation: "Grinden måste säkras innan hjorden kan ledas ut.", action: "staga grinden, öppna en bredare väg genom gärdet eller locka ut djuren ett i taget", success: "Hjorden kommer ut utan att någon skadas.", failure: "Grinden faller och blockerar den enda säkra vägen tillbaka." },
          { sign: "En ulltuss sitter fast på en tagg och är varm trots kylan.", complication: "Ett litet skogsväsen har samlat ull till sitt bo och tänker inte släppa fram hjorden.", read: "Ulltrådar hänger mellan buskarna som ett lågt nät. På andra sidan glimmar två ögon ovanför ett bo av kvistar.", situation: "Väsendet skyddar sitt bo, men dess nät stänger hjordens väg till vatten.", action: "byta till sig en fri passage, leda hjorden runt boet eller hjälpa väsendet flytta sitt bo", success: "Väsendet öppnar en väg och djuren når vattnet.", failure: "Väsendet drar åt nätet och hjorden skingras i snåren." }
        ],
        choice: [
          { question: "Hjorden går att föra hem, men då måste den dela nattfålla med grannens djur.", options: "Ni kan ordna en tillfällig fålla eller söka ett vindskydd längre bort.", success: "En säker fålla låter djuren vila tills grinden är lagad.", failure: "Utan uppsikt går flera djur inte att skilja åt om flockarna blandas.", reward: "Herdarna ger er ett varmt mål och visar vägen till nästa gård." },
          { question: "Den gamla vattenplatsen räcker till en flock åt gången.", options: "Ni kan låta de yngsta djuren dricka först eller leda hjorden vidare till en längre men säkrare bäck.", success: "En ordnad tur ger alla djur vatten innan mörkret.", failure: "Vattenrännan trampas sönder om hjorden trängs vid källan.", reward: "Herdarna lånar er en sadlad packget för vägen." },
          { question: "Skogsväsendet kan visa var hjorden gick, om ni hjälper det att flytta boet från passagen.", options: "Ni kan bära boet tillsammans, lämna väsendet i fred och hitta en annan väg, eller be om bara en ledtråd.", success: "Väsendet visar en stig som håller sig borta från de branta klipporna.", failure: "Väsendet försvinner och tar med sig den enda säkra vägbeskrivningen om boet skadas.", reward: "Väsendet lämnar kvar en fjäder som pekar mot den närmaste vattenkällan." }
        ]
      }
    ];

    const sidequestRealmProfiles = {
      heartlands: [
        { detail: "Vid väghelgedomarna lämnar resande små stenar för att minnas vilka byar som hjälpt dem.", sites: { mill:"kvarnen vid Vassportens brofäste", well:"brunnen vid häradets vägkors", storehouse:"spannmålsboden vid tingets gård", bridge:"stenbron över Mjölnarbäcken", pasture:"vinterhagen bakom väghelgedomen" }, contacts: [
          ["byäldsten Runa", "vid rådets bänk", "kan samla grannar och öppna byns förråd", "vill veta vilka hushåll som påverkas av ert beslut"],
          ["den grinige vakten Malte", "vid bommen på landsvägen", "kan släppa in er och hålla vägen fri en stund", "kräver att någon tar ansvar för dem som väntar utanför"],
          ["hertiginnans ridbud Sela", "vid hästbytet bakom gränsstenen", "kan ordna en kärra och kalla på hjälp från gårdarna", "vill ha ett besked som går att föra vidare utan att förvrängas"]
        ] },
        { detail: "Häradsbyarna delar på broar och förråd; ingen vägägare får ensam bestämma vem som släpps fram.", sites: { mill:"kvarnen på andra sidan Vassports gamla bro", well:"allmänbrunnen vid marknadsvalven", storehouse:"byns sädesmagasin vid landsvägen", bridge:"träbron över en av häradets bäckar", pasture:"allmänningshagen mellan gårdarna" }, contacts: [
          ["markägaren Oda", "vid gärdesgården mot allmänningen", "kan låna ut redskap och kalla in dagsverksfolk", "vill att de berörda gårdarna själva får säga ja"],
          ["väghelgedomens stenläggare", "vid stenringen kring milstolpen", "kan läsa de gamla vägmärkena och hitta en reservväg", "vill veta hur ni tänker återgälda hjälpen"],
          ["den grinige färjkarlen", "vid den gamla färjerampen", "kan låna ut rep och en grundgående färja", "frågar vem som blir sist kvar på stranden"]
        ] }
      ],
      north: [
        { detail: "Gårdarna kring långhusen håller sina löften inför vittnen och delar vinterförråd när kylan kommer.", sites: { mill:"kvarnen vid den frusna ån", well:"källan under granarna vid långhuset", storehouse:"kornboden intill den gemensamma härden", bridge:"stockbron över bäckravinen", pasture:"vinterhagen nedanför fäboden" }, contacts: [
          ["den grinige portvakten Hald", "vid långhusets yttre grind", "kan kalla in två gårdar och låta er låna deras verktyg", "vill att ett vittne hör vilka som får hjälp först"],
          ["vinterledens spejare Torvi", "där skidspåren delar sig", "kan läsa spår och visa en väg som inte täcks av snön", "vill veta hur ni tänker hitta tillbaka"],
          ["gårdsäldsten Eydis", "vid den stora härden", "kan öppna gårdarnas reservförråd", "vill att löftet sägs inför dem som delar maten"]
        ] },
        { detail: "Vid tingelden räknas ett löfte först när både gårdens folk och vittnena har hört det.", sites: { mill:"vadkvarnen under Rödkammen", well:"källan vid den gamla vaktstugan", storehouse:"vinterförrådet bakom runporten", bridge:"bron vid fårleden genom passet", pasture:"fäbodens hage vid skogsbrynet" }, contacts: [
          ["den grinigaste av tingets vakter, Aslak", "vid vaktelden på passleden", "kan hålla en stig öppen tills nästa snöfall", "kräver att ni visar vem som följer med er"],
          ["runristaren Signe", "vid läderskärmen med gårdarnas märken", "kan läsa gårdarnas tecken och kalla på hjälp", "vill se två gårdars märken innan hon ger sitt ord"],
          ["långhusets husfru Ragna", "bakom den stora härden", "kan ordna varm mat och en bärare", "vill veta om någon i gruppen har skadats"]
        ] }
      ],
      south: [
        { detail: "Karavanserajerna delar vatten med dem som ska fortsätta färden, men varje krus måste räcka till nästa brunn.", sites: { mill:"kvarnen vid Solrännan", well:"brunnen under marknadsvalven", storehouse:"sädmagasinet intill karavanserajen", bridge:"den låga bron över bevattningsrännan", pasture:"gethagen vid den skuggade cisternen" }, contacts: [
          ["karavanens vattenbärare Amira", "bland de öppna vattenkrusen", "kan ordna vatten och en guide till nästa brunn", "frågar vem som ska få dricka ur de sista krusen"],
          ["den grinige stadsportvakten Jamil", "vid portens skuggade valv", "kan öppna en sidogrind och kalla på bärare", "vill veta vilken last ni för med er"],
          ["marknadens bokhållare Nadi", "vid bodens öppna räkenskaper", "kan låna ut en kärra och förnödenheter på kredit", "vill att någon garanterar att det som lånas kommer tillbaka"]
        ] },
        { detail: "Vattenrännorna går genom flera gårdar; den som ändrar flödet måste också svara inför dem som väntar längre ned.", sites: { mill:"kvarnen ovanför terrassernas nedersta ränna", well:"brunnen vid karavanserajens innergård", storehouse:"kryddboden intill den gamla cisterngången", bridge:"stenbron mellan de övre terrasserna", pasture:"hjorden vid den skuggade vattenrännan" }, contacts: [
          ["terrassernas rännvakt Laleh", "där vattenrännorna delar sig", "kan leda er till en avstängningslucka", "vill veta vilka gårdar som får mindre vatten"],
          ["den grinige karavanvakten Farid", "vid packdjurens grind", "kan ordna folk som bär och vakar", "kräver att ni säger när ni tänker återvända"],
          ["värdshusvärden Safiya", "i karavanserajens gård", "kan låna ut tältduk och verktyg", "vill att ingen lämnas ensam efter mörkrets inbrott"]
        ] }
      ],
      elves: [
        { detail: "Lundens vårdare håller stigarna öppna så länge rötter, källor och levande hus får stå kvar.", sites: { mill:"kvarnen vid den levande rotbron", well:"källan under silverbladen", storehouse:"fröboden i den öppna lunden", bridge:"rotbron över den mörka sänkan", pasture:"betet bakom de gamla silverträden" }, contacts: [
          ["lundens vårdare Elen", "vid roten som växer över stigen", "kan öppna en levande led och kalla på bärare", "vill veta hur ni lämnar platsen efteråt"],
          ["den grinige portväktaren Sael", "vid grinden av sammanflätade grenar", "kan hålla en passage öppen en kort stund", "kräver att ni visar vad ni tänker ta med er"],
          ["fröhusets bärare Lira", "vid fröhusets öppna tak", "kan ordna skydd och hjälp från lundens arbetare", "vill att de ömtåliga fröna hålls undan från nästa följe"]
        ] },
        { detail: "I lunden får den som vårdar en plats också säga hur en förändring ska genomföras.", sites: { mill:"vattenhjulet i den gamla eken", well:"källan bakom rådsgläntan", storehouse:"förrådet mellan två levande hus", bridge:"den slingrande rotbron vid ravinen", pasture:"den öppna ängen vid lundens rand" }, contacts: [
          ["minnessångaren Awen", "i ringen av silverträd", "kan samla vittnen som minns gamla överenskommelser", "vill höra de berörda själva berätta vad de behöver"],
          ["den grinige grindväktaren Teren", "vid den böjda rotporten", "kan visa en stig som inte skadar den gamla lunden", "vill veta vad ni tänker göra om vägen växer igen"],
          ["rotbrons vårdare Nima", "på bron över sänkan", "kan stötta bron och leda en liten grupp över", "vill att någon stannar tills alla har kommit fram"]
        ] }
      ],
      orcs: [
        { detail: "Klanerna delar beten och vatten kring edstenen; den som ber om hjälp måste säga vad den själv bidrar med.", sites: { mill:"kvarnen vid klanernas gemensamma vad", well:"vattenplatsen nedanför edstenen", storehouse:"förrådet vid den gemensamma elden", bridge:"stockbron mellan två läger", pasture:"vinterhagen vid vindflöjlarna" }, contacts: [
          ["klanens spejare Korga", "där två vindflöjlar möts", "kan läsa spår och kalla in en mindre arbetsgrupp", "vill veta vem som tar första vakten"],
          ["den grinige portvakten Brakka", "vid lägrets hornport", "kan låta er passera och låna ut en repstege", "kräver att ni förklarar vad ni tänker bära med er"],
          ["hjordarnas väktare Usha", "vid den nedersta vattenplatsen", "kan ordna ett dragdjur och visa en säker stig", "vill veta vem som ser till att djuret får foder"]
        ] },
        { detail: "Vid edstenen gäller ett löfte först när de läger som delar följden har fått säga sitt.", sites: { mill:"kvarnen mellan de två lägren", well:"källan vid den väderbitna edstenen", storehouse:"köttboden bakom den gemensamma elden", bridge:"vadstället under klanernas vakttorn", pasture:"betet där tre vindflöjlar möts" }, contacts: [
          ["edstenens väktare Mok", "vid edstenens läsida", "kan kalla vittnen från två läger", "vill höra vad varje läger tar ansvar för"],
          ["den grinige vägposten Varka", "vid stenarna som markerar klangränsen", "kan öppna en omarkerad led", "vill att ni lämnar ett tydligt tecken på återvägen"],
          ["hjordföraren Duma", "vid den inhägnade vattenplatsen", "kan samla djuren och kalla på fler händer", "vill att ingen tar hjordens sista vatten utan att fråga"]
        ] }
      ],
      dwarves: [
        { detail: "Portvakterna antecknar vem som lånar redskap och vem som ansvarar för att gångarna lämnas säkra.", sites: { mill:"kvarnen vid den nedre porten", well:"cisternen under mässingsmärkena", storehouse:"förrådet vid den djupa lastgången", bridge:"stenbron över gruvrännan", pasture:"gethagen på den öppna bergsterrassen" }, contacts: [
          ["portregistrets skrivare Belda", "vid den mässingsmärkta dörren", "kan hitta rätt nyckel och föra in ett lån i registret", "vill ha ett namn att anteckna för återlämningen"],
          ["den grinige portvakten Dorr", "vid vaktkammaren av järnsten", "kan öppna en reservgång och hålla den fri", "kräver att ni inte lämnar lösa verktyg i gången"],
          ["gruvlagets förkvinna Hilda", "vid lyftdonet i den nedre salen", "kan kalla in ett litet arbetslag", "vill veta vilka gångar som får belastas"]
        ] },
        { detail: "I Dvärgrikena kräver även ett litet arbete en anteckning om vad som ändrades och vem som kan laga det.", sites: { mill:"kvarnhjulet vid mässingsbron", well:"brunnen i portvaktarnas sidokammare", storehouse:"redskapsboden nära klanporten", bridge:"gångbron över den gamla vattenrännan", pasture:"betesvallen ovanför lastgången" }, contacts: [
          ["förrådsmästaren Katta", "vid bärkistorna under lastgångens lyktor", "kan låna ut redskap och försegla en reservlåda", "vill höra vilken sal som tar emot det som blir över"],
          ["den grinige portvakten Rask", "vid portens inre bom", "kan ge er tillträde och en lykta som räcker hela natten", "vill att ni skriver in alla som följer med"],
          ["bergmätaren Orla", "vid den ristade gångkartan", "kan bedöma om en passage håller för folk och last", "vill inte att någon går före hennes mätning"]
        ] }
      ]
    };

    const sidequestColors = [
      ["mission", "blue", "Uppdrag och insats"],
      ["obstacle", "red", "Hinder och ledtråd"],
      ["choice", "green", "Val och följd"]
    ];
    const sidequestArchetypes = {
      mission: {
        short: ["{mission.opening} {mission.deadline} {realm.detail}", "{realm.detail} {mission.opening} {mission.stakes}"],
        long: ["{mission.opening} {mission.deadline} {mission.stakes} {realm.detail}", "{realm.detail} {mission.opening} {mission.deadline} {mission.stakes}"]
      },
      obstacle: {
        short: ["{obstacle.sign} {obstacle.complication}", "{obstacle.complication} {obstacle.sign}"],
        long: ["{obstacle.sign} {obstacle.complication} {obstacle.situation}", "{obstacle.situation} {obstacle.sign} {obstacle.complication}"]
      },
      choice: {
        short: ["{choice.question} {choice.options} {choice.failure}", "{choice.options} {choice.question} {choice.success}"],
        long: ["{choice.question} {choice.options} {choice.success} {choice.failure}", "{choice.options} {choice.question} {choice.success} {choice.reward}"]
      }
    };

export { capitalizeExpert, namedSkill, stories, adventures, decisionMakers, realms, realmVariants, templates, heldThreats, seedReadAlouds, priceTemplates, epicProtectorStories, epicProtectorRealms, epicProtectorOffset, epicSceneColors, journeyColors, journeyOptions, lureDetails, lureSignals, lureDetailOrder, routeDetails, discoveryDetails, journeyRealms, journeyNpcs, journeySideScenes, epicJourneys, epicJourneyRealms, epicJourneyCompanions, epicJourneyOtherCompanions, journeyCampaigns, journeyReadAloudOpeners, epicProtectionRealms, regionalContacts, capitalizeName, journeyContactScene, journeyLocalScenes, journeyParts, journeyMotifColors, journeyTemplates, epicJourneyTemplates, journeyAdventureParts, epicProtectionStories, protectionStories, protectionRealms, protectionArchetypes, protectionPackages, protectionTitleVariants, sidequestSeeds, sidequestRealmProfiles, sidequestColors, sidequestArchetypes };
