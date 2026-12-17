// Locally authored content. No executable selection logic.
export default {
  "schema": "optimal.literary-pack/1",
  "id": "vindex",
  "family": "departure",
  "opening": {
    "dark": "En herde spanar efter dem som ännu inte nått vagnarna.",
    "frames": {
      "advance": "En hare rusar förbi vagnarna med glöd i pälsen. Hela sommarbetet brinner och nio vandrande släkter måste över stenöknen med sina hjordar. Den första vägstenen är redan borta i röken.",
      "strain": "Ett barn lyfter ett stycke gräsmatta; under rötterna faller jorden som mjöl. Efter tre torra somrar sinade den sista brunnen i morse. Nio släkter måste nå nästa vattenhål före middagstid. Vattenvagnarna bär bara nog för en överfart."
    },
    "claims": {
      "priority": {
        "event": "En herde med benet i skenor når vagnens flak. Korn till tävlingshästarna lyfts upp där båren skulle ligga.",
        "encounter": "visar var en bår kunde få plats på flaket medan fodersäckarna lyfts upp",
        "choice": "tar tag i en fodersäck vid flakets kant. En del av fodret kan bäras av friska hästar; de skadade kan inte rida",
        "request": "Kan ni hjälpa oss väga om fodret och frigöra plats åt dem som inte kan rida?",
        "echo": "Den som inte längre kan sitta i sadeln har ändå ett liv att leva vid nästa brunn.",
        "motif": "båren"
      },
      "return": {
        "event": "En häst utan ryttare kommer med tomma läglar. Vid tunnorna fyller gillets folk spejarnas kärl med det vatten som efterryttarna väntar på.",
        "encounter": "lyfter en tom lägel. Efterryttarna måste hålla fållorna öppna till sist, men deras vatten går till spejarna",
        "choice": "visar de tomma läglarna som måste märkas åt efterryttarna. Under kalkstensvalven finns en reserv att hämta om någon hinner dit",
        "request": "Kan ni ordna vatten åt dem som håller fållorna öppna innan gillets spejare tar resten?",
        "echo": "De som rider sist måste ändå få höras när nästa brunn fördelas.",
        "motif": "läglarna"
      },
      "debt": {
        "event": "Hästgillets äldste håller ett hett brännjärn över ett föl. Flickan som leder det ser gillets ägarmärke och drar undan djuret från vattentunnan.",
        "encounter": "ställer sig mellan ett föl och gillets glödheta brännjärn. Flickan vid tömmarna försöker dra fölet bort från järnet",
        "choice": "pekar på brännjärnets ägarmärke. Det finns krita till ett räknetecken som inte gör djuret till någon annans",
        "request": "Kan ni hjälpa oss få vatten åt djuren med ett räknetecken i stället för gillets ägarmärke?",
        "echo": "Vattnet som räddar ett föl får inte bli betalning för att äga det resten av livet.",
        "motif": "räknetecknet"
      }
    },
    "replies": {
      "priority": [
        "Väg fodret. Det går att bära en del på de friska hästarna; visa hur mycket som måste av flaket.",
        "Den som ligger på båren kan inte sitta till häst. Vem ska bära henne om säckarna ligger kvar?",
        "Be gillets ryttare ta varsin fodersäck. Hjälp oss pröva lastningen så att de skadade får plats."
      ],
      "return": [
        "Under kalkstensvalven finns reservvatten. Hjälp oss hämta det innan efterryttarna kommer.",
        "De håller fållorna öppna tills vi är ute. Ska deras hästar törsta för att spejarna redan har gett sig av?",
        "Låt någon räkna kärlen med mig och ordna hämtning åt dem som rider sist."
      ],
      "debt": [
        "Det där är gillets ägarmärke, inte ett brunnsmärke. Låt herdarna räkna sina djur inför vittnen.",
        "Mitt föl behöver vatten. Jag tänker inte ge bort det för att det ska få dricka.",
        "Vi kan hjälpa till vid brunnen. Men kan ni få gillet att låta våra märken sitta kvar på djuren?"
      ]
    },
    "offers": {
      "advance": "Sätt de sista plogskären bakom hjulen. Då får herdarna en fåra att följa när röken tar sikten. Skären får vi aldrig med oss hela.",
      "strain": "Lånar gillet ut tävlingsstona kan de bära vattnet i täta sadelsäckar. Då får vi plats på flaken."
    },
    "motifs": {
      "care": "En herde fäster sin lägel lågt på vagnen så att även barnen kan nå den.",
      "duty": "En ryttare väntar vid den sista öppna fållan i stället för att ta genvägen förbi vagnarna.",
      "inheritance": "På en sadel sitter ett gammalt släktmärke, blankslitet där flera generationer hållit sig fast."
    },
    "clockCovered": []
  },
  "middle": {
    "bypass": {
      "default": {
        "frames": [
          [
            "En häst sträcker sig efter gräset på den vilande betesremsan. En herde får tag i tygeln innan djuret trampar över snöret.",
            "De knutna snörena visar vilka remsor som måste vila. En passage kan prövas utan att öppna hela betet.",
            "Hjälp oss märka ut en väg och pröva den innan de lastade vagnarna kommer."
          ],
          [
            "En vagnförare vill kapa snöret mellan två stolpar. En odlare ställer sin spade framför hjulet. ”Här ska nästa bete växa.”",
            "Passagen måste tjäna färden utan att förbruka de vilande remsorna.",
            "Låt båda visa sin väg och pröva hur mycket mark ett ekipage faktiskt behöver."
          ],
          [
            "Vid den första stolpen sitter två olika knutar. Längre bort försvinner snöret bakom en låg vall.",
            "Vagnarna får vänta tills någon undersökt var passage kan ske utan att skada vilande mark.",
            "Följ stolparna och märk ut en provsträcka."
          ]
        ],
        "asks": [
          "Gå hela provsträckan längs stolparna innan ni låter ett ekipage följa. De vilande remsorna får inte trampas upp.",
          "Gräset måste räcka också när våra egna barn rider här nästa år. Hjälp oss hitta en passage som inte gör det till bara damm.",
          "Jag håller i snöret. Gå med odlaren och vagnföraren och mät en väg som lämnar de vilande remsorna i fred."
        ],
        "touch": [
          "En herde visar var solen blekt snörena; knuten är det som måste läsas när färgen försvunnit.",
          "En herde provar den nya omknytningen vid stolpen. Den syns bättre, men ger ingen rätt att trampa ner gräset."
        ],
        "specific": "",
        "record": [
          "Snörena vid stolparna är blekta där solen legat på dem.",
          "Några snören har nya omknytningar för att synas mot den torra marken."
        ]
      }
    },
    "loan": {
      "default": {
        "frames": [
          [
            "En tom lägel faller mot en tunna. Den som bar den ser upp när det inte hörs något skvalp.",
            "Odlarnas räknetecken finns på tunnornas lock; en reserv är avsedd för dem som redan bor här.",
            "Räkna och mät vattnet innan vi lovar bort en tunna."
          ],
          [
            "En odlare lägger handen över tunnans lock. En herde håller upp en lägel åt sitt barn. ”Vi bad inte om hela brunnen.”",
            "Odlarnas hjordar behöver också dricka. Ingen har ännu samtyckt till lån.",
            "Hjälp dem skilja vatten till färden från vattnet som måste stanna."
          ],
          [
            "Tunnorna står i skuggan vid muren. Vid varje lock finns ett räknetecken, och en tom lägel ligger på marken framför den första raden.",
            "Det går att mäta förrådet utan att hälla ut det.",
            "Låt oss räkna tunnorna och bestämma vad ett verkligt lån skulle kosta."
          ]
        ],
        "asks": [
          "Mät tunnorna. Vi ska inte räkna en halv tunna som en hel bara för att någon törstar.",
          "Barnet behöver dricka. Odlarnas hushåll behöver sådden. Hjälp oss se vad som kan lånas utan att deras vatten tar slut.",
          "Hör odlarna om de kan avstå vatten och vem som kan fylla tunnorna före sådden. Jag räknar det som faktiskt finns här."
        ],
        "touch": [
          "Odlaren öppnar tunnans nötta lock vid greppet. Den som räknat varje uttag i år vet vad ett enda fel kostar.",
          "Odlaren visar det nya räknetecknet på locket. Han vill inte att samma tunna räknas två gånger."
        ],
        "specific": "",
        "record": [
          "Tunnornas lock är blankslitna vid greppen efter många räkningar.",
          "Nya lockmarkeringar gör det lättare att hålla räkningen."
        ]
      }
    },
    "witness": {
      "default": {
        "frames": [
          [
            "En arbetare lägger sin tyngd på en hävstång. Stenen tippar till. På undersidan syns början till ett gammalt märke.",
            "Nio släktmärken finns på de flata stenarna. Den tionde stenen har ett rött handavtryck.",
            "Hjälp oss lyfta stenen varsamt och jämför märkena med oberoende vittnen."
          ],
          [
            "En ryttare kallar de nio stenarna släkternas egendom. En människa utan hjord pekar på den tionde och ber att få tala.",
            "Tvisten handlar om mer än hur många märken som syns ovan jord.",
            "Hör dem var för sig och undersök sedan stenarna; låt ingen tala för båda."
          ],
          [
            "I det sneda ljuset syns handavtrycket på den tionde stenen bättre än släktmärkena. Någon har lagt två hävstänger intill den.",
            "Märket på undersidan kan undersökas om flera hjälps åt utan att slå sönder stenen.",
            "Vill ni kontrollera märkena och jämföra dem med vad vittnena minns?"
          ]
        ],
        "asks": [
          "Stötta stenen när vi vänder den. Jämför märket under den med eden och hör dem som minns var för sig.",
          "Jag vill inte att någon ska behöva visa upp en häst för att få säga vad hans mor lovades här. Hör också den som står utan hjord.",
          "Ta en hävstång var. Låt en av er tala med den som pekade på tionde stenen och en annan med släktens ombud innan vi jämför svaren."
        ],
        "touch": [
          "Människan utan hjord följer med fingertoppen det nednötta handavtrycket på stenen.",
          "Dammet är bortborstat kring den tionde stenen. Det röda handavtrycket har inte målats dit på nytt."
        ],
        "specific": "",
        "record": [
          "Vind och sand har nött kanterna på de gamla märkta stenarna.",
          "Vid den tionde stenen ligger färska borstspår efter försök att få bort dammet."
        ]
      }
    }
  },
  "finale": {
    "dark": "En vagn står vid lägrets ytterkant utan något släktmärke.",
    "motifs": {
      "care": "En äldre herde för undan en häst så att ett barn når fram till de vuxna.",
      "duty": "En herde som ska ta nästa vakt håller sin tygel i handen.",
      "inheritance": "En gammal sadel med släktens märke ligger bredvid de nya märkena."
    },
    "frames": {
      "common": [
        "En ryttare lyfter en träklubba över det första fasta gränsmärket. På andra sidan betet finns ännu mark åt de sena hjordarna. En gammal kvinna kliver över den tilltänkta gränsen. ”Min mor ligger begravd här.”\n\n{{claim}} {{road}}\n\n{{proposal}}\n\nRyttaren håller klubban över stenen. Kvinnan står kvar på andra sidan.",
        "Vid brunnen har en tidig hjordägare ställt sitt fulla kärl intill en tom lägel. ”Vi röjde den här marken.” En sen familj ber om en tur vid samma brunn.\n\n{{claim}} {{road}}\n\n{{proposal}}\n\nFamiljens barn håller fram lägeln. Hjordägaren väntar med handen över brunnen.",
        "En herde har lagt ut snören runt brunnen och de vilande betesremsorna. Gillets folk kommer med fasta gränsstenar. Snörets ena ände ligger lös vid era fötter.\n\n{{proposal}}\n\n{{road}} {{claim}}\n\nHerden räcker er snöret i stället för klubban."
      ],
      "compact": [
        "Nio eldar lyser i en ring. Vid en tionde vagn står en kvinna med ett eldstål men ingen hjord. Gillets folk börjar lägga lägermärken vid eldarna.\n\n{{claim}} {{road}}\n\n{{proposal}}\n\nKvinnan slår gnistor i handen, men lägger eldstålet åt sidan innan hon tänder.",
        "En släktäldste vill ha sitt eget läger där gillet inte råder. Utanför eldringen står en familj utan ett enda djur. ”Vilken eld är vår?” frågar fadern.\n\n{{claim}} {{road}}\n\n{{proposal}}\n\nDen äldste flyttar undan sitt lägermärke från marken. Det finns rum där ett eldstål ännu väntar.",
        "Nio lägermärken ligger runt ett tomt vattenkärl. En kvinna med eldstål väntar bredvid den öppna platsen där inget märke ännu ligger.\n\n{{proposal}}\n\n{{claim}} {{road}}\n\nKvinnan räcker en hand mot elden. ”Får jag slå mig ned här medan ni väljer?”"
      ]
    },
    "proposals": {
      "common": [
        "Låt brunnen och betesremsorna stå under en gemensam vinterordning. Inga fasta gränser före vårtinget. De första hjordarna får lämna betet när deras öppet bestämda tur är slut.",
        "Barnen längst bak behöver samma vatten som de första hästarna. Håll gränsstenarna ovan jord till våren och dela brunnen och betet i turer. Även den som kom först måste lämna sin plats.",
        "Märk ut turerna vid brunnen och betet i stället för fasta gränser. Även den som kom först får lämna betet när turen är slut. Vänta med egna märken till vårtinget."
      ],
      "compact": [
        "Nio egna läger kan dela en brunn. Varje läger måste bidra till den och ta emot hushåll utan hjord. Ingen ska behöva visa ett djur för att få vatten.",
        "Låt de nio eldarna vara deras egna, men brunnen gemensam. Ge rum åt dem som förlorade djuren. Varje läger får hjälpa till att hålla vattnet tillgängligt.",
        "Låt varje läger säga hur de håller brunnen i skick och var ett hushåll utan hjord får ställa sin vagn. Sedan kan de välja varsin eldring."
      ]
    },
    "claims": {
      "priority": [
        "Var ska de som inte längre kan rida få vatten?",
        "De som bär fodret får dricka. Den som ligger på en bår behöver det också.",
        "När barnen själva rider nästa vår, ska då deras rätt till vatten bero på hur mycket foder de äger?"
      ],
      "return": [
        "Finns det vatten kvar åt de hästar som kommer sist?",
        "De sista ryttarna håller fållorna öppna åt alla andra. Har de mindre rätt till brunnen?",
        "Vi måste lära barnen att den som rider sist har samma rätt till vatten som den som visar vägen."
      ],
      "debt": [
        "Mitt föl behöver vatten även här. Ska jag lämna ifrån mig det för en klunk?",
        "Vi räknar djuren och hjälper till vid brunnen. Men ska de bli gillets bara för det?",
        "Ska vårt föl bära gillets märke nästa vår, eller ska barnen få äga sina egna djur?"
      ]
    },
    "roads": {
      "bypass": "Om passagen håller måste de nyanlända också hjälpa oss flytta stolparna och låta betet vila.",
      "loan": "Om vi lånar ut vatten måste tunnorna fyllas före sådden. Vem kommer med det vattnet?",
      "witness": "Hör den som inte äger en enda häst innan vi avgör vem som får dricka. Vi kan pröva eden här också."
    }
  },
  "motifs": {
    "care": [
      "En flicka håller en lägel mot en hästs mule och låter sedan ett mindre barn dricka.",
      "En arbetare ställer ett kärl i skuggan så att också den som inte rider kan komma åt det.",
      "En människa utan hjord väntar med sitt kärl. ”Jag behöver inte mycket mark. Men jag behöver vatten.”"
    ],
    "duty": [
      "En ryttare lämnar plats åt den som måste hålla ihop djuren längst bak i följet.",
      "En odlare stannar för att rätta till en lös knut vid arbetsplatsen. ”Den som kommer efter oss ska också kunna läsa den.”",
      "En herde vill att även de som tar sista vakten ska få en tur vid brunnen."
    ],
    "inheritance": [
      "På en gammal sadel syns märken som har följt samma familj genom många vårar.",
      "En äldre människa visar ett barn hur man skiljer ett arbetsmärke från ett ägarmärke.",
      "En ung ryttare frågar om nästa års läger ska avgöras av de märken de ärvde eller av de löften de själva ger i dag."
    ]
  },
  "method": {},
  "reserve": "{{minimum}} tunnor måste stanna hos odlarna. Högst {{maximum}} kan lånas om de vill avstå dem."
};
