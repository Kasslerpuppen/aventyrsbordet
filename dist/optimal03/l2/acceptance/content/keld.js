// Locally authored content. No executable selection logic.
export default {
  "schema": "optimal.literary-pack/1",
  "id": "keld",
  "family": "departure",
  "opening": {
    "dark": "Längre in i berget hörs ännu ljudet av arbete.",
    "frames": {
      "advance": "En levande öring slår mot stenläggningen. Sjön har brutit in genom gruvgångarna. Åtta tusen dvärgar ska ut ur berget och de som inte klarar trappan måste åka i de sex hisskorgarna. Vattnet står en handsbredd under hisspelets röda märke.",
      "strain": "En järnnit studsar över golvet. Där uppe buktar bågen som bär hisspelet. Myntrådets folk har huggit bort det sista silvret ur pelarna under Keld. Åtta tusen dvärgar ska ut; järnet håller bara för två omgångar med alla sex hissar i gång samtidigt."
    },
    "claims": {
      "priority": {
        "event": "En myntare drar en bädd ur hisskorgen. Huvudkudden glider av och fyra silvertackor kommer in på dess plats.",
        "encounter": "tar tag i den tomma bäddens handtag medan myntarna fyller korgen med silver",
        "choice": "håller fram en av silvertackorna vid vågen. På andra vågskålen finns rum för en bår med patient",
        "request": "Hjälper ni mig att väga av silvret och ge en sjuk plats i korgen?",
        "echo": "Silvret kan inte värma en sjukstuga om de sjuka nekas tillträde.",
        "motif": "bädden"
      },
      "return": {
        "event": "En träbricka med ett namn glider över kanten på hissens lastplan. Rådets familjer går ombord i den korg som hisskötarna behöver efter sista skiftet.",
        "encounter": "visar en träbricka med namnet på en av hisskötarna medan rådets familjer går mot sista korgen",
        "choice": "pekar på returlinan. Den kan ännu hålla vid ett provlyft; rådets familjer har redan gjort anspråk på sista korgen",
        "request": "Håll returlinan fri. Kan vi reservera korgen tills hisskötarna kommer upp?",
        "echo": "Även den som höll spelet igång till sist måste få en plats i det nya hemmet.",
        "motif": "träbrickan"
      },
      "debt": {
        "event": "En skrivare räknar sju streck på en hissbiljett. Bakom skrivbordet väntar en familj på sin tur att sätta sina märken.",
        "encounter": "håller händerna knutna över biljetten. Skrivaren väntar på ett tumavtryck",
        "choice": "vänder på en hissbiljett så att de sju arbetsåren blir synliga. Intill sitter hissdörrens gamla beslut om fri uppfart vid fara",
        "request": "Läs vad det står på biljetten. Kan vi få uppfart utan att sälja våra arbetsår?",
        "echo": "Ett löfte som skrivs under vid hissarna kan följa en familj längre än färden ur berget.",
        "motif": "biljetten"
      }
    },
    "replies": {
      "priority": [
        "En bädd! Det är vad de fyra tackorna väger. Lägg dem på vågen med mig så får de själva se.",
        "Håll kvar båren här. Om de lyfter ut oss igen, vem tar hand om patienten på vägen upp?",
        "Säg åt myntarna att välja fyra tackor. Jag vill se en enda bädd få plats innan de fyller nästa korg."
      ],
      "return": [
        "Dra inte ur fästet! Håll i returlinan medan vi prövar motvikten.",
        "Min plats är inte där uppe än. Hisskötarna står kvar vid spelet. Vem ska lyfta dem när vi har kommit upp?",
        "De andra får åka före. Men be vakten låta den sista linan sitta, så att vi kan skicka korgen tillbaka."
      ],
      "debt": [
        "Vänd på biljetten. Sju år för varje vuxen! Läs också beslutet på hissdörren.",
        "Barnen kan gå uppför trappan. De gamla kan inte. Ska vi sälja sju år av våra liv för att få dem i säkerhet?",
        "Jag vill arbeta för min lön, inte för rätten att leva. Kan ni få skrivaren att erbjuda oss fri uppfart?"
      ]
    },
    "offers": {
      "advance": "Öppnar vi rådets valv kan vattnet ledas bort från spelet. Hela silverförrådet hamnar under vatten.",
      "strain": "Tre hissar åt gången. Vi kan ta stöttorna ur myntpressen, men då måste rådets press plockas isär."
    },
    "motifs": {
      "care": "En sjukbärare håller en filt färdig över armen.",
      "duty": "Från spelet hörs hisskötarnas rop; ingen har ännu fått avlösning.",
      "inheritance": "En smed har bundit fast sin mästares hammare vid bältet. Resten av verktygen ligger i byltet."
    },
    "clockCovered": []
  },
  "middle": {
    "bypass": {
      "default": {
        "frames": [
          [
            "En sten lossnar ur motvagnens last och slår mot rälsen. En banarbetare kastar sig mot bromsen.",
            "En provlast måste vägas om innan bromsen släpps. Den andra rälsen behövs åt motvagnen.",
            "Håll rälsen fri medan vi väger provlasten. Ingen får åka med vid första försöket."
          ],
          [
            "En banarbetare håller kvar en hand på bromsen. En flyende smed vill ställa hela sin verkstad på den tomma vagnen.",
            "Den ena behöver få upp lasten ur passet; den andra måste kunna hålla emot motvagnen.",
            "Kan ni väga det som ska med och visa vad som måste bäras en annan väg?"
          ],
          [
            "På vågen ligger en ensam sten. Rälsen stiger så brant att den tomma vagnen inte kan skjutas upp för hand. På spåret intill väntar motvikten.",
            "Banans skötare har lämnat plats åt en provlast, inte åt resande.",
            "Välj en provlast och ta reda på hur stor den får vara utan att blockera den andra rälsen."
          ]
        ],
        "asks": [
          "Väg provlasten mot stenen. Låt inte en enda människa sitta i vagnen förrän vi vet att bromsen håller.",
          "Jag vill inte ha ett barn till provlast. Ta sten på båda spåren och hjälp mig väga det som kan gå upp.",
          "Ni som står vid vagnen kan väga lasten. Vi som känner banan sköter bromsen. Håll den andra rälsen fri."
        ],
        "touch": [
          "Banlaget låter ingen slänga de gamla provstenarna. De är deras mått, inte last åt de flyende.",
          "Banlaget skiljer de nya kritstrecken från de gamla. Det gör det lättare att väga om lasten."
        ],
        "specific": "",
        "record": [
          "Motvagnens stenar har slipade kanter efter många lyft.",
          "På provvikterna syns färska kritstreck där banlaget skiljer lasten från motvikten."
        ]
      }
    },
    "loan": {
      "default": {
        "frames": [
          [
            "En vagn stannar utanför kolmagasinets galler. Ur den kalla kaminen lyfts en asklåda med bara grått stoft.",
            "En kolare ställer en korg på tröskeln men bär den inte över. Hushållen på berget väntar också på kol.",
            "Räkna med mig innan vi lämnar ut något. Vi måste veta hur lånet kan återställas före nästa köldknäpp."
          ],
          [
            "En kvinna lägger ett rött trämynt på en kolkorg. En smed vill köpa hela raden, men kvinnan drar tillbaka sitt mynt.",
            "För henne är myntet inte pengar utan ett löfte om värme i natt.",
            "Hör efter vilka korgar som redan är lovade. Hjälp oss hitta bränsle eller en återleverans i stället för att ta deras reserv."
          ],
          [
            "Kolarnas korgar står i rader innanför gallret. En tom dragkärra väntar utanför; lastytan är stor nog att fresta den som har bråttom.",
            "Vid korgarna ligger de röda trämynten som måste räknas mot vinterförrådet.",
            "Hur mycket kan den här kärran få bära med sig utan att gårdarnas nattförråd töms?"
          ]
        ],
        "asks": [
          "Räkna de röda mynten mot korgarna. Innan vi öppnar gallret ska vi veta att gårdarnas kol finns kvar.",
          "Jag vill ge dem värme. Men den kvinna som håller myntet i handen behöver också en varm kamin i natt. Vem kan ersätta kolet före nästa köldknäpp?",
          "En av er kan räkna korgarna, en annan höra vilka som kan hämta mer kol. Låt ägarna själva säga ja till det som blir över."
        ],
        "touch": [
          "En kolare vänder det slitna röda trämyntet i handen; varje gammalt märke har ett hushåll bakom sig.",
          "Kolaren lägger de nya mynten för sig. De får inte förväxlas med gårdarnas redan lovade korgar."
        ],
        "specific": "",
        "record": [
          "De röda trämynten är blankslitna av händer som räknat vinterförrådet.",
          "Nya röda trämynt ligger skilda från gårdarnas äldre, mörknade märken."
        ]
      }
    },
    "witness": {
      "default": {
        "frames": [
          [
            "En vakt drar fram en järnskodd bok ur en nisch. På insidan finns verkstadsmärken jämte gårdarnas egna märken.",
            "En gårdsbo pekar på sitt märke i järnet ovanför porten. En verkstadsman vill redan lägga boken under armen.",
            "Jämför bokens märken med portens sigill innan någon tar med sig den."
          ],
          [
            "Två äldre människor vill båda vara först genom porten. Den ena bär verkstadens bomärke, den andra gårdens. Båda säger att rätten fanns före deras födelse.",
            "Den järnskodda boken kan jämföras med märkena på porten, men ett märke räcker inte som bevis för hela löftet.",
            "Hör dem var för sig. Vilka villkor minns de själva, och vad kan kontrolleras i stadgan?"
          ],
          [
            "En sliten fördjupning i portens sten är full av sot. Någon har fört en trasa längs kanten utan att få fram hela märket.",
            "Vakten hämtar den gamla ledstadgan. Den ligger öppen vid en sida med flera skilda sigill.",
            "Läs märkena här och på porten. Se om uppgifterna håller för både gårdarnas och verkstädernas anspråk."
          ]
        ],
        "asks": [
          "Lägg bokens sigill mot portens avtryck. Hör sedan gårdsfolket och verkstäderna var för sig.",
          "Jag vill höra den som bor vid porten lika mycket som den som har smitt järnet till den. Vem av er kan tala med gårdsfolket utan verkstadsägaren här?",
          "Två av er får följa mig till porten med boken. De andra kan höra vittnena var för sig. Så jämför vi vad de faktiskt lovades."
        ],
        "touch": [
          "Portvakten låter inte den gamla boken lämna valvet. Gårdarnas märken finns kvar även där järnet mörknat.",
          "Portvakten lossar den nya remmen kring boken men håller kvar de gamla sigillen mellan pärmarna."
        ],
        "specific": "",
        "record": [
          "Ledstadgans järnbeslag har mörknat medan de inre bladen är skyddade.",
          "En ny läderrem håller ihop ledstadgans gamla beslag; märkena är ännu läsbara."
        ]
      }
    }
  },
  "finale": {
    "dark": "Några av de flyende har ännu inget hus att värma.",
    "motifs": {
      "care": "En bärare står med en hopvikt filt. Den har ingen köpares märke.",
      "duty": "En hisskötares arbetshandske ligger på ritningen, inte ett ägarbrev.",
      "inheritance": "En smed har lagt en gammal hammare bland de redskap som ska bygga husen."
    },
    "frames": {
      "common": [
        "En hammare ligger med skaftet mot er på städet. {{authority.name}} har brett ut ritningen till den nya staden. Muren går rakt över den varma källan. Skrivaren håller sigillet ovanför det första ägarbrevet.\n\n{{claim}}\n\n{{road}} {{proposal}}\n\nSkrivaren räcker er brevet innan sigillet faller.",
        "En verkstadsägare lägger en påse silver på källans kant. ”Mina arbetare ska ha värme i vinter.” En sjukbärare ställer sin tomma kanna bredvid påsen.\n\n{{claim}} {{road}}\n\n{{proposal}}\n\nVerkstadsägaren skjuter fram silvret. ”Vad lovar ni mitt folk om vi låter de andra komma in?”",
        "Åtta kopplingar ligger under städet. En smed pekar på de olika härdarna på kartan. ”Vi skulle kunna leda värmen åt alla håll, om trycket räcker.” Vid bordet väntar skrivaren med ägarbreven.\n\n{{road}} {{claim}}\n\n{{proposal}}\n\nSmeden håller en koppling mot den första röränden. Ingen har satt namn på den ännu."
      ],
      "compact": [
        "Åtta nycklar ligger i en mössa. En värd tar den första och går mot vägen till sin dal. Ett barn letar efter en nionde. ”Vilken öppnar när vi vill hälsa på varandra?”\n\n{{claim}} {{proposal}}\n\n{{road}}\n\nVärden håller kvar nyckeln i handen. Barnet ställer sig mitt på vägskälet.",
        "En dalvärd har plats för en hel verkstad, om den får råda ensam över porten. En hantverkare pekar på sin syster som har fått erbjudande i nästa dal.\n\n{{claim}} {{road}}\n\n{{proposal}}\n\nSystern viker ihop sitt bylte. ”Får jag komma till dig i morgon?” Värden väntar på ert svar.",
        "Åtta nycklar läggs på marken. En smed visar att de har samma urtag längst in. Värdarna har ritat de portar som leder till deras nya husrum.\n\n{{proposal}}\n\n{{claim}} {{road}}\n\nSmeden lägger en nyckel tvärs över två av de andra. Ingen port är ännu stängd."
      ]
    },
    "proposals": {
      "common": [
        "Låt ägarbreven ligga förseglade till vårtinget. Ett öppet vinterråd kan dela värmen efter behov. Då måste verkstäderna vänta på sina brev och avstå flöde när trycket sjunker.",
        "Vi behöver varma rum även åt den som inte kan betala. Försegla breven till vårtinget och låt ett öppet vinterråd dela värmen efter behov. När trycket sjunker måste också verkstäderna avstå värme.",
        "Kan verkstäderna vänta på sina ägarbrev till våren? Låt ett öppet vinterråd dela värmen efter behov. När trycket sjunker får de betalande verkstäderna avstå en del av flödet."
      ],
      "compact": [
        "Varje dal får behålla sitt husrum. Men vi behöver fria gångportar och en gemensam ved- och värmereserv. Ingen dal får stänga sin port och ändå kräva del av reserven.",
        "Jag vill inte skilja syskon åt med en nyckel. Låt varje dal hålla en gångport öppen och lägga ved och värme i en gemensam reserv.",
        "Lägg en nyckel och ett löfte från varje dal på bordet: fri gångport och bidrag till veden och värmen. Sedan kan verkstäderna välja sina hem."
      ]
    },
    "claims": {
      "priority": [
        "Jag har inget silver för en sjukstuga. Visa mig var vi får lägga de sjuka.",
        "Vem bär en sjuk om källan ligger på andra sidan en mur?",
        "Vi kan ha smitt järnet till hela staden utan att kunna betala för en varm bädd. Ska nästa generation få samma villkor?"
      ],
      "return": [
        "Hisskötarna ska ha ett varmt hem även om de kommer sist.",
        "Den som stannar vid spelet till sist måste också få välja sitt hem.",
        "När våra barn lär sig sköta hissarna, ska de veta att också den som tar sista skiftet får vara med och välja boplats."
      ],
      "debt": [
        "Jag vill kunna hålla mina barn varma utan att sälja deras arbetsår.",
        "Vi kan betala med arbete, men inte med ett löfte som gör oss till rådets arbetare i åratal.",
        "Ska barnen ärva de sju arbetsåren också? Låt oss välja hur vi arbetar när vi kommer hem."
      ]
    },
    "roads": {
      "bypass": "Om malmbanan kan öppnas behöver banlaget ändå få använda sitt andra spår och en plats vid den nya leden.",
      "loan": "Om kolet lånas ut måste gårdarna få det tillbaka före nästa köldknäpp. Vem kan bära hem nästa omgång?",
      "witness": "Vi behöver höra gårdarnas egna anspråk på leden och källan, inte bara verkstädernas."
    }
  },
  "motifs": {
    "care": [
      "En bärare lägger sin egen jacka under huvudet på en sjuk som väntar vid korgarna.",
      "En arbetare låter en trött resande sätta sig innan han själv återgår till arbetet.",
      "Ångan stiger ur den varma källans vatten eller vedröken från husen. En bärare frågar efter plats åt dem som inte kan arbeta."
    ],
    "duty": [
      "En hisskötare ser efter att ingen hand är i kläm innan korgen får röra sig.",
      "En arbetare vid passet stannar upp och lyssnar efter sitt arbetslags svar innan arbetet fortsätter.",
      "En representant för arbetsfolket vill få sitt lags skyldigheter fastställda innan någon lovar bort deras arbete."
    ],
    "inheritance": [
      "Vid korgarna bär en smed sin mästares gamla hammare. Den är värd mer för familjen än sitt järn.",
      "En äldre arbetare visar en yngre hur redskapet ska hanteras. Den kunskapen kan inte packas i en kista.",
      "En lärling ställer sig bredvid de äldre. ”Vad får vi själva bestämma när det här blir vårt hem?”"
    ]
  },
  "method": {},
  "reserve": "{{minimum}} måste stanna, inklusive {{reserve}} i reserv. Högst {{maximum}} korgar kan lånas om kolarnas hushåll säger ja."
};
