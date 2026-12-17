// Locally authored content. No executable selection logic.
export default {
  "schema": "optimal.literary-pack/1",
  "id": "asktronen",
  "family": "protector",
  "opening": {
    "dark": "En kvinna drar upp kragen mot kölden.",
    "frames": {
      "advance": {
        "event": "Ett rep kastas från spannmålsskeppet och faller över kajkanten. Isen sluter sig kring skrovet medan glödlyktan i hamntornet lyser allt svagare.",
        "encounter": "En sjukvårdare kommer ut från sjukstugan och stannar vid hamntornets glödlykta. ”Tar ni elden till isen måste vi hålla våra patienter varma på något annat sätt.”",
        "choice": "Hamnvakten lossar spärren på släden vid glödlyktan. Kopparröret från lyktan värmer ännu sjukstugan; ute på vattnet väntar spannmålsskeppet mellan isflaken.",
        "fact": "Lyktan kan tina en råk åt skeppet, men då förbrukas en del av sjukstugans återstående värme. Pollare och vinsch ger en annan möjlighet att dra in lasten.",
        "request": "Hur får vi in säden innan isen stänger sig utan att lämna de sjuka att frysa?",
        "human": "Sjukvårdaren håller en filt tätt intill kroppen. Blicken följer repet ut till skeppet, inte bort från det.",
        "scale": "Kuststädernas mjöl räcker bara några dagar; i lastrummet finns det bröd som ännu inte hunnit bakas.",
        "echo": "Samma glöd håller en sjuk vid liv och kan ge tusentals människor bröd."
      },
      "strain": {
        "event": "Glöden svartnar när tre spjäll öppnas samtidigt. En bagare lyfter den kalla degen från härdens kant medan ugnsmästaren kastar sig mot rören.",
        "encounter": "En smed väntar vid ugnshuset med beslag till vinterledens vagnar. Bredvid står en bagare med deg; sjukstugans rör står redan öppet.",
        "choice": "Ugnsmästaren håller handen på de tre spjällen. Ett kopparrör leder till brödugnen, ett till sjukstugan och ett till smedernas ugn. Härden tål inte full dragning i alla tre.",
        "fact": "Utan glöden får Vinterlanden varken bröd, värme till vården eller nya beslag till vinterleden. Spjällen går att dela och ställa halvöppna.",
        "request": "Vilket rör behöver värmen först, och hur gör vi medan de andra får vänta?",
        "human": "Bagaren håller fram en degbit som inte ens blivit ljummen. Smeden låter tången hänga orörd.",
        "scale": "Brödet från ugnshuset går till flera städer. Vagnarna som ska bära det behöver smedernas beslag.",
        "echo": "En härd är inte en lösning förrän människorna som behöver den faktiskt kan få värmen."
      }
    },
    "requests": {
      "advance": [
        "Ge mig en hand med vinschen. Om repet håller kanske vi får säden i land utan att flytta lyktan.",
        "Tänk på patienterna innan ni tar lyktan ut på isen. Finns det någon som kan hålla sjukstugan varm?",
        "Vi kan dra in skeppet, föra ut lyktan eller lossa lasten i småbåtar. Men vi måste välja innan råken stängs."
      ],
      "strain": [
        "Håll i spjället! Tre öppna rör tar all glöd vi har kvar. Hjälp oss pröva ett i taget.",
        "Bagarna och smederna står här. De sjuka ligger i sina sängar. Låt inte deras rör bli det första som stängs bara för att de inte kan komma hit.",
        "Om bagarna får en kort het omgång kan vi hålla sjukstugans rör halvöppet. Men vem ordnar kol åt smederna?"
      ]
    }
  },
  "middle": {
    "trial": {
      "diversion": {
        "frames": [
          [
            "En gränsbudbärare lyfter en liten provlykta med kronans sigill. En eldväktare ställer fram två stenar, den ena från ett gränsvärn, den andra från den tomma Asktronen.",
            "Ingen ny kunglig glöd behöver föras ut; stenarna och de gamla journalerna kan jämföras.",
            "Hjälp mig se om stenarna bär samma glöd och jämför vad journalerna faktiskt säger."
          ],
          [
            "Gränsbudet håller hårt om provlyktan. En stadsväktare säger att den hör hemma i stadens härd.",
            "Lyktan är lånad till undersökningen. Inget gränsvärn ska förlora sin eld bara för att ett prov görs.",
            "Låt gränsbudet visa den märkta lyktan vid de båda härdstenarna och hör dem som förde journalerna."
          ],
          [
            "Två härdstenar ligger på provbänken. Den ena bär kronans märke; intill den andra finns ett tomt utrymme för den lånade provlyktan.",
            "Glödjournalerna ska kunna jämföras med vad som faktiskt iakttas vid båda stenarna.",
            "Ordna jämförbara villkor och läs journalernas tider innan någon ber kronan återkalla glöden."
          ]
        ],
        "asks": [
          "Håll provet bakom gallret och släckmedlen nära. Vi jämför två lika varma prov, inte två olika förhållanden.",
          "Städerna behöver eld, men jag tänker inte sända en ny gnista till dem för att få ett svar. Hjälp mig pröva den här inne.",
          "En av er följer vad som händer vid det ena provet och en vid det andra. Ingen kunglig glöd får bäras ut när vi är färdiga."
        ],
        "touch": [
          "Sotet på provbänken har blivit kvar från äldre eldprov. Här finns plats att undersöka eld utan att värma hela riket.",
          "Den ljusa stenen på provbänken skiljer den nya provytan från den sotiga kanten."
        ],
        "specific": "Jämför provlyktans glöd med den tomma tronen och journalernas tider innan någon ber kronan återkalla elden.",
        "record": [
          "Provbänkens sten har mörknat där tidigare eldprov gjordes.",
          "En ny, ljus sten på provbänken skiljer den avsatta provytan från den sotiga kanten."
        ]
      },
      "seal": {
        "frames": [
          [
            "En iskristall lossnar från järngallret och faller på provbänken. Bakom järnet hålls två provglas redo.",
            "Ingen ny kunglig glöd får lämna gallret under försöket.",
            "Stanna på den säkra sidan. Hjälp mig jämföra glasen utan att öppna något."
          ],
          [
            "En eldväktare från gränsen står med armarna i kors. En klockare vill att provet ska göras innan rådet beslutar om städernas härdar.",
            "Båda har sett elden falna; det de säger om orsaken måste kunna skiljas från det som går att iaktta.",
            "Hjälp oss bestämma vad som ska jämföras och vad som skulle motsäga våra antaganden."
          ],
          [
            "Två platser på den låga provbänken är fria. Vid järngallret ligger släckmedel färdigt.",
            "Glasens eller härdstenarnas svar måste jämföras under samma villkor. Ännu har inget prov gett svar.",
            "Välj iakttagelserna och håll all ny kunglig glöd innanför gallret."
          ]
        ],
        "asks": [
          "Håll provet bakom gallret och släckmedlen nära. Vi jämför två lika varma prov, inte två olika förhållanden.",
          "Städerna behöver eld, men jag tänker inte sända en ny gnista till dem för att få ett svar. Hjälp mig pröva den här inne.",
          "En av er följer vad som händer vid det ena provet och en vid det andra. Ingen kunglig glöd får bäras ut när vi är färdiga."
        ],
        "touch": [
          "Sotet på provbänken har blivit kvar från äldre eldprov. Här finns plats att undersöka eld utan att värma hela riket.",
          "Den ljusa stenen på provbänken skiljer den nya provytan från den sotiga kanten."
        ],
        "specific": "Två förseglade provglas väntar: i det ena en gnista från Asktronens härd, i det andra en lika varm gnista från vanlig vedeld. Ingen behöver öppna dem.",
        "record": [
          "Provbänkens sten har mörknat där tidigare eldprov gjordes.",
          "En ny, ljus sten på provbänken skiljer den avsatta provytan från den sotiga kanten."
        ]
      }
    },
    "loan": {
      "default": {
        "frames": [
          [
            "En vedkörare spänner loss repet runt sitt lass. Kronans bud kommer fram med en order men bergsbyarnas märke sitter redan på lasset.",
            "Bergsbyarna behöver sin ved för att hålla passen bebodda.",
            "Räkna de märkta lassen innan någon ger order att köra iväg dem."
          ],
          [
            "En bergsbonde håller i tömmarna. Kronans bud säger att bagarna inte kan vänta en dag till. ”Inte mina barn heller”, svarar bonden.",
            "Det som är nödvändigt för byarna kan inte göras till ett lån bara genom en kunglig order.",
            "Vilka lass kan avvaras, på vilka villkor, och vem står för återleveransen?"
          ],
          [
            "Arton vedlass står under taket; tio bär bergsbyarnas märken. Ett tomt seldon hänger på en stolpe.",
            "Det finns både ett nödbehov och en reserv för oväntad kyla. Gamla anteckningar kan jämföras utan att något lass flyttas.",
            "Hjälp oss räkna och kontrollera vad som kan lämnas ut med samtycke."
          ]
        ],
        "asks": [
          "Läs vedmärkena med mig. Jag vill veta vems lass som står här innan kronans bud spänner för hästarna.",
          "Budet talar om bagarnas barn. Bonden här har också barn. Hjälp oss hitta ved eller arbete som kan ges tillbaka efter tövädret.",
          "Tala med vedkörarna om fem lass och hur de kan återställas. Jag jämför märkena och räkenskaperna innan någon spänner för hästarna."
        ],
        "touch": [
          "En vedkörare vänder sitt lass så att byns gamla märke går att läsa. Det är veden som ska hålla hans gård varm.",
          "De nya märkbrickorna sitter hårt bundna; vedköraren pekar ut sin by utan att lossa ett enda lass."
        ],
        "specific": "På bänken ligger glödjournalen bredvid vednotorna och färdbreven. Läs dem var för sig; en last ved är inte samma sak som en last kunglig glöd.",
        "record": [
          "Veden bär gamla inristade bymärken vid de torra snittytorna.",
          "Nya märkbrickor har bundits vid lassen så att byarnas märken inte försvinner i snön."
        ]
      }
    },
    "witness": {
      "default": {
        "frames": [
          [
            "Ett stadsmärke lossnar från kistans lock. En stadsväktare fångar det innan det når stengolvet.",
            "Härdstadgan bär flera sigill. Kronans och städernas vittnen måste få berätta utan att styra varandra.",
            "Jämför märket och härdstadgan, men fråga först vad var och en såg."
          ],
          [
            "En kronvakt ber en stadsväktare tiga om den natt då elden förändrades. Stadsväktaren sätter sig i stället närmare kistan.",
            "Deras lojaliteter skiljer sig. Bådas berättelser behöver en oberoende kontroll.",
            "Kan ni höra dem utan att den ene får lägga orden i den andres mun?"
          ],
          [
            "På kistans lock sitter sju stadsmärken. Mellan två väntande vittnen ligger härdstadgan.",
            "Det går att jämföra märkena och berättelsernas tider utan att öppna härden.",
            "Börja med det var och en själv bevittnade, inte med vad rådet tror hände."
          ]
        ],
        "asks": [
          "Börja med vad vakterna såg själva. Kontrollera tiderna och sigillen på originalstadgan utan att öppna härden.",
          "Jag vill höra stadsväktaren utan att kronans vakt står bredvid. Den som sov vid en kall härd har också något att berätta.",
          "Hör kronans och städernas vittnen i skilda rum. Ta sedan fram stadgan och jämför deras tider med sigillen och de gamla anteckningarna."
        ],
        "touch": [
          "En stadsväktare drar fingret över sotet i det gamla stadsmärket på kistan. Märket tillhör staden, inte den som för tillfället bär kronan.",
          "Det nya järnbeslaget sitter runt kistan. De gamla stadsmärkena finns kvar under det."
        ],
        "specific": "Hör vad vittnena till den förändrade elden faktiskt såg, inte vad någon sagt åt dem att berätta.",
        "record": [
          "Härdstadgans kista bär sot i springorna kring stadsmärkena.",
          "Ett nytt järnbeslag håller kistans gamla stadsmärken på plats."
        ]
      }
    }
  },
  "finale": {
    "dark": "Ute i kylan väntar ännu bud från städerna.",
    "motifs": {
      "care": "En lärling sveper händerna i sin förklädessnibb för att hålla dem varma.",
      "duty": "En väktare har ställt en extra lykta intill sin egen, åt den som ännu måste hålla vakt.",
      "inheritance": "En ung lärling håller en svartnad ugnsskyffel från ett äldre hantverk."
    },
    "frames": {
      "regulate": [
        "Innanför gallret sitter drottningen vid den stora härden. Aska lossnar från klänningens fåll. Framför henne står sju lyktbärare från varsin stad.\n\n{{direct}}\n\n{{object}} {{proposal}}\n\n{{motif}}\n\nEn väktare lyfter sin vedsticka till lyktan. ”Inte eden än. Låt oss höra om också den sista kan svara.” Drottningen håller kronan kvar i knät.",
        "En stadsväktare ställer sin kalla lykta vid gallret. ”Varför ska någon annan få avgöra om mina barn får eld?” Kronvakten håller det gamla edsbandet hårt om handleden. Drottningen öppnar handen mot dem båda.\n\n{{direct}} {{object}} {{proposal}}\n\n{{motif}}\n\nDrottningen lyfter kronan. ”Om jag ger er elden att förvalta, vad svarar ni den dag grannens barn fryser?”",
        "{{object}} Sex väktare står kring lyktorna. En sjunde väntar vid dörren där ett tecken kan föras vidare.\n\n{{proposal}}\n\n{{motif}} {{direct}}\n\nDrottningen lyfter eden från stenen. ”Pröva ert tecken. Ingen av er behöver svära något förrän även den sista har svarat.”"
      ],
      "distribute": [
        "Drottningen sitter bakom järngallret. Framför henne ligger en liten glödande skärva fast kolet runt omkring är svart. En glasmästare ställer fram sitt tegelprov.\n\n{{direct}} {{object}} {{proposal}}\n\n{{motif}}\n\nDrottningen låter handen vila på gallret. ”Vi har en enda bränning. Se först att deras ugn bär den.”",
        "En glasmästare lägger sin blåspipa framför drottningen. ”Tre lärlingar lever av min ugn.” En stadsbudbärare lägger en tom glödlykta intill den.\n\n{{object}} {{proposal}}\n\n{{direct}}\n\n{{motif}}\n\nDrottningen tar kronan ur knät. ”Vilken av er kan lova bröd åt glasmästarna när deras ugnar är borta?”",
        "{{object}} Sju tomma lyktor väntar vid bänken. Glasmästarna har fört dit provtegel, men deras ugnar står fortfarande hela.\n\n{{proposal}}\n\n{{motif}} {{direct}}\n\nEn lärling håller provteglet framför stämpeln. Drottningen säger: ”Pröva ugnen och låt dem tala innan den första hela ugnen rivs.”"
      ]
    },
    "direct": {
      "seal": [
        "Drottningen kan öppna den kungliga härden och ge städerna ny glöd. Men varenda härd som tar emot den blir en port för de vita hundarna.",
        "Ni ber om eld till era barn. Öppnar drottningen härden får de värme, men de vita hundarna kan gå in genom varenda härd som tar emot den.",
        "Om ni vill att drottningen öppnar Asktronens härd måste ni också vara redo för de vita hundarna. Den kungliga glöden öppnar deras väg till alla härdar som tar emot den."
      ],
      "diversion": [
        "Ringer vi återkallelseklockan får vi tillbaka all glöd från de sju gränsvärnen. Drottningen kan förnya stadshärdarna, men värnen blir kalla innan de har annat försvar.",
        "Drottningen kan ge städerna värme igen med ett enda slag på återkallelseklockan. Då står gränsvärnens folk utan glöd innan de har hunnit samla andra försvarare.",
        "Om drottningen ringer hem glöden kan städerna åter få eld. Vem tar över vakten vid de sju gränsvärnen när deras fyrar genast slocknar?"
      ]
    },
    "proposals": {
      "regulate": [
        "Lös städerna från kröningseden. Om sju väktare svär den gamla härdeden samtidigt vid varsin vanlig vedeld kan varje härd förnya sin glöd. Kronan avstår för alltid rätten till elden; varje stad måste hålla en reserv åt de andra, också när det egna folket fryser.",
        "Varje stad kan få råda över sin egen härd. Låt sju väktare svära den gamla härdeden samtidigt vid varsin vanlig vedeld. Men även en stad som själv fryser måste dela sin reserv; kronan får aldrig mer neka någon eld.",
        "Ge sju väktare varsin vedeld och ett gemensamt tecken. Svär de den gamla härdeden samtidigt förnyar härdarna sig själva. Kronan avstår för alltid rätten till elden. Städerna måste lova varandra reserv, även när de själva fryser."
      ],
      "distribute": [
        "Med den första drottningens brännstämpel kan vi bränna sju härdstenar vid vanlig kolhetta. Den räcker till en enda bränning. Men det enda tegel som håller finns i kustens glasugnar. River vi dem blir glasmästarna utan arbete tills de får nya.",
        "Brännstämpeln räcker till en enda bränning vid vanlig kolhetta. Varje stad kan få en sten som förnyar sin egen eld. Men teglet finns i kustens glasugnar. Vem ger mästarna arbete när deras ugnar rivs?",
        "Låt glasmästarna kontrollera teglet och ugnen innan vi använder brännstämpeln. En enda bränning vid vanlig kolhetta kan ge sju förnybara härdstenar; det kräver deras eldfasta ugnstegel och kostar dem verkstäderna."
      ]
    },
    "bridge": {
      "seal": "Den nya elden behöver aldrig gå genom Asktronens härdsten. Då får hundarna ingen ny port.",
      "diversion": "Den nya elden behöver inte tas från gränsvärnen. Deras fyrar kan fortsätta brinna."
    },
    "directIntro": "",
    "objects": {
      "regulate": [
        "{{method.name}} ställer fram sju lyktor med mörka trägrepp. De har plats för vanlig vedeld.",
        "{{method.name}} ställer fram sju lyktor. De nya trägreppen gör att väktarna kan hålla dem även med kalla fingrar."
      ],
      "distribute": [
        "{{method.name}} lägger brännstämpeln med första drottningens sigill uppåt. Handtaget är nött efter äldre hantverkare.",
        "{{method.name}} har lagt brännstämpeln med sitt nya trähandtag på bänken. Första drottningens sigill är orört."
      ]
    }
  },
  "motifs": {
    "care": [
      "En kvinna sticker händerna under en filt och låter ett barn värma sina fingrar först.",
      "En arbetare gnider liv i stela fingrar innan nästa handgrepp. En annan håller upp dörren så att kölden inte förlänger arbetet.",
      "En av de väntande håller sin lykta med båda händerna trots att den är kall. ”Min mor väntar fortfarande på att ugnen ska bli varm.”"
    ],
    "duty": [
      "En eldvakt räknar de kärl som ännu kan hålla värme; någon måste vaka också när de andra går hem.",
      "En arbetare lämnar det känsliga redskapet först när nästa person står redo.",
      "En stadsväktare erbjuder sig att ta sin del av nattvakten, men vill veta vem som kan avlösa henne när hennes egen härd falnar."
    ],
    "inheritance": [
      "En bagare bär en svartnad ugnsskyffel som äldre släktingar en gång arbetade med. Nu är degen kall.",
      "På en arbetares händer syns sotet från ett hantverk som har gått mellan generationerna. En lärling ber att få se nästa handgrepp.",
      "En ung lärling ser på de gamla väktarna. ”Vad ska vi lära våra barn om elden inte längre tillhör kronan ensam?”"
    ]
  },
  "method": {
    "regulate": [
      "Edslyktorna har mörka handtag och enkla lykthus. De rymmer vanlig vedeld.",
      "Edslyktorna har nya trägrepp på handtagen. De ska ännu prövas med vanlig vedeld."
    ],
    "distribute": [
      "Brännstämpelns sigill bär den första drottningens märke. Det mörka handtaget är nött där tidigare hantverkare hållit det.",
      "Brännstämpeln har fått ett nytt trähandtag kring det gamla sigillet. Det gamla sigillet är orört."
    ]
  },
  "reserve": "{{protected}} är bergsbyarnas, {{reserve}} är reserv. Högst {{maximum}} kan lånas med deras samtycke."
};
