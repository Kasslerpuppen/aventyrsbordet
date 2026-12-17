// Locally authored content. No executable selection logic.
export default {
  "schema": "optimal.literary-pack/1",
  "id": "rorkrona",
  "family": "protector",
  "opening": {
    "dark": "Ett av de tomma vattenkärlen rullar mot gallret.",
    "frames": {
      "advance": {
        "event": "Skummet kommer uppför älven mot gallret där vattenbärarna fyller sina tunnor. Vallvakten får tag i järnstången vid sidoluckan, men saltarbetarna ställer en kärra framför den.",
        "encounter": "En saltarbetare håller kvar sin kärra med vita säckar när vallvakten försöker nå sidoluckan. ”Det här är hela vår vinterlön.”",
        "choice": "Vallvakten håller järnstången under sidoluckans spärr. Bakom gallret fylls de sista tunnorna med sött vatten; på andra sidan luckan ligger saltgårdarnas vinterförråd.",
        "fact": "En öppning av sidoluckan kan leda havsvattnet in i de invallade saltgårdarna i stället för i källan. Då kan saltarbetarnas lön lösas upp.",
        "request": "Kan vi rädda källan och få undan saltet innan vågen når gallret?",
        "human": "En saltarbetare håller kvar handen på den översta säcken. Inget i hennes blick säger att hon vill beröva städerna dricksvattnet.",
        "scale": "Fyra städer är beroende av den nedre källan. Deras tomma tunnor väntar på pråmarna.",
        "echo": "Vattnet som räddar städerna kan också ta ifrån andra deras vinterlön."
      },
      "strain": {
        "event": "En sädesbåt slår mot porten. De två andra pressar in den mellan skroven; järnet i lyftkedjan sjunger medan slussmästaren rycker i bromsen.",
        "encounter": "En skeppare försöker få de andra att kasta loss sin last. ”Om vi stänger blir säden kvar här ute. Om kedjan går får hela riket betala.”",
        "choice": "Slussmästaren visar den skadade länken i portens lyftkedja och den tomma sidokajen. Tre fullastade sädesbåtar ligger under tryck mot porten.",
        "fact": "Sädesporten håller havet borta från vintermagasinen. Ett fullt lyft under trycket från tre båtar kan bryta kedjan.",
        "request": "Ska vi lätta lasten, dra undan båtarna eller stänga porten innan nästa flod?",
        "human": "En skeppare lyfter en våt rågsäck. Han väger den i famnen som om säden redan var bröd på någon annans bord.",
        "scale": "Alla sju flodrikenas märken syns på säckarna. Säden bakom porten är deras gemensamma vinterförråd.",
        "echo": "Det spelar roll vilka säckar som räddas, men också vilka som får bröd när porten åter kan öppnas."
      }
    },
    "requests": {
      "advance": [
        "Ta stången, men dra inte än. Vi har en flodvåg på oss. Kan vi få vattnet förbi källan?",
        "Saltfolket har lön för hela vintern i de gårdarna. Hjälp oss bära undan säckarna om vi måste öppna luckan.",
        "Pröva den smala rännan först. Någon måste hålla ögonen på källgallret medan vi arbetar."
      ],
      "strain": [
        "Låt oss få ut två båtar innan porten lyfts. Hjälp mig med linan vid pollaren.",
        "Jag vill ha säden innanför vallen lika mycket som skepparna. Men inte saltvatten i magasinen. Kan vi lossa till sidokajen?",
        "En båt i taget. Eller stänger vi porten och bär säden landvägen? Visa vad vi hinner innan floden."
      ]
    }
  },
  "middle": {
    "trial": {
      "diversion": {
        "frames": [
          [
            "En flagga slår mot sten vid fördelningsluckan. En bonde visar vattenlinjen i diket; en källvakt pekar mot den torra stenrännan.",
            "Luckan får öppnas bara kort; en signal måste kunna stänga den igen efter provet.",
            "Följ Flodmoderns rörelse och nivån i diket från varsin plats. Ge signal när provet måste avbrytas."
          ],
          [
            "En bonde håller en mätstav vid diket. Källvakten visar den torra rännan under vallen.",
            "De är beroende av samma reglerverk. Ingen av dem vill att hela flödet ska ändras innan ett kort prov gjorts.",
            "Fördela iakttagelserna och stäng fördelningsluckan med signalflaggan efter försöket."
          ],
          [
            "Vid krönet hänger en signalflagga bredvid fördelningsluckan. Den torra rännan löper ned mot Flodmodern; på andra sidan går bevattningsdiket.",
            "Vattennivå och Flodmoderns rörelse måste följas samtidigt.",
            "Ordna ett kort prov där båda kan iakttas och luckan sedan stängas."
          ]
        ],
        "asks": [
          "Följ vattenmärket, inte bara Flodmodern. När vi ger tecken måste dykarna kunna stänga eller spänna tillbaka direkt.",
          "Jag vill inte att en gård eller en dykare ska få betala för att vi har bråttom. Håll utkik från båda sidor och avbryt innan ebbens slut.",
          "Vi behöver två utkikar och en som ger signal för återställning. Låt oss göra ett kort prov, inte ett ingrepp i hela vallen."
        ],
        "touch": [
          "På den gamla signalflaggans mörka kant syns hur många gånger den hållits intill slussen.",
          "Vallvakten kontrollerar den nya sömmen på signalflaggan innan den får användas."
        ],
        "specific": "Vid fördelningsluckan går den torra rännan åt ena hållet, bevattningsdiket åt det andra. Det korta provet måste följa både Flodmoderns rörelse och nivån i diket.",
        "record": [
          "Signalflaggans kant har mörknat efter år vid slussarna.",
          "Signalflaggan har fått ny söm längs den slitna kanten."
        ]
      },
      "seal": {
        "frames": [
          [
            "Ett dovt slag får kopparskålen på steget att skallra. Under ebbens torra steg syns kedjan.",
            "En enda länk kan slackas kort och måste spännas igen innan floden vänder.",
            "Håll utkik efter Flodmoderns hand och den svarta strömmen medan dykarna prövar länken."
          ],
          [
            "En dykare vill slacka länken medan en vallvakt står kvar vid vinschens spärr.",
            "Ebbens stund är kort; en dykare måste kunna återställa länken utan att någon har ändrat beskyddet permanent.",
            "Fördela iakttagelserna av handen och den svarta strömmen, och ordna en signal för att spänna kedjan igen."
          ],
          [
            "Kopparskålen står på det nedersta torra steget. Två dykarlinor ligger vid vinschen.",
            "En enda länk kan undersökas vid ebb; varken hela kedjan eller flodporten får lämnas öppen.",
            "Välj vem som följer Flodmoderns hand, vem som följer den svarta strömmen och vem som håller tid på försöket."
          ]
        ],
        "asks": [
          "Följ vattenmärket, inte bara Flodmodern. När vi ger tecken måste dykarna kunna stänga eller spänna tillbaka direkt.",
          "Jag vill inte att en gård eller en dykare ska få betala för att vi har bråttom. Håll utkik från båda sidor och avbryt innan ebbens slut.",
          "Vi behöver två utkikar och en som ger signal för återställning. Låt oss göra ett kort prov, inte ett ingrepp i hela vallen."
        ],
        "touch": [
          "Kopparskålens intryckta kant kommer från många år vid det våta järnet. Dykarna använder den fortfarande.",
          "Den putsade kopparskålen bär ännu gamla slagmärken. Den får inte förväxlas med ett nytt belägg."
        ],
        "specific": "På ebbens nedersta steg har dykarna plats att slacka en enda länk och spänna den igen. En behöver se Flodmoderns hand, en annan följa den svarta strömmen.",
        "record": [
          "Kopparskålen har en intryckt kant efter många år vid det våta järnet.",
          "Kopparskålen har nyligen putsats på insidan men bär ännu gamla slagmärken."
        ]
      }
    },
    "loan": {
      "default": {
        "frames": [
          [
            "En kornlåda har förts fram till tröskeln. En bybo sätter ned den och vägrar lyfta igen när vallrådets bud vinkar.",
            "På förseglingarna syns gårdarnas märken. Det finns korn även åt dem som redan är hungriga, men inte en obegränsad reserv.",
            "Kan vi räkna lådorna innan något förs bort?"
          ],
          [
            "Vallrådets bud vill fylla sin vagn. En bybo visar de förseglade lådor som gårdarna räknar med i vinter.",
            "Byarnas vinterförråd och städernas hunger är två verkliga behov.",
            "Hjälp oss enas om vad som kan lånas och hur det ska komma tillbaka."
          ],
          [
            "Tolv förseglade kornlådor står på trästöden. En tom vagn väntar utan last.",
            "Lådornas gårdsmärken kan jämföras med byarnas gamla anteckningar; samtycke krävs innan en enda låda flyttas.",
            "Räkna det som måste stanna och se vilka uppgifter om den gamla ordningen som faktiskt håller."
          ]
        ],
        "asks": [
          "Räkna gårdsmärkena med mig. Om vi blandar samman lådorna vet vi inte vems vintermat vi har lovat bort.",
          "Städernas hungriga finns inte här. Det gör bybornas barn. Låt dem själva avgöra om vi får låna av överskottet.",
          "Jag håller reda på gårdsmärkena. Hör budet om återgäldning med skörd eller vallarbete; ingen låda flyttas utan ägarnas samtycke."
        ],
        "touch": [
          "Bybon gnider bort dammet från sin gårds försegling. Inget lås behöver brytas för att han ska känna igen den.",
          "De nya snörena håller märkena synliga. Bybon vänder sin låda så att budet kan läsa dem utan att öppna den."
        ],
        "specific": "I magasinet finns de gamla slussböckerna och dagens vattenjournal. Låt tiderna ligga kvar som de skrevs.",
        "record": [
          "Kornlådornas förseglingar är grå av magasinets damm.",
          "Nya snören håller några av gårdarnas märken synliga utan att förseglingarna har brutits."
        ]
      }
    },
    "witness": {
      "default": {
        "frames": [
          [
            "En fiskare pressar ett gammalt sigill mot det våta avtrycket på vallporten. En slussbyggare ropar att märket inte sitter som det gjorde förr.",
            "Två grupper kan berätta om samma förändring från olika håll.",
            "Låt dem visa vad de såg själva och jämför med den gamla stadgan."
          ],
          [
            "En slussbyggare har kallat fiskarnas ombud för lögnare. Ombudet håller fram sitt sigill i stället för att svara.",
            "De har olika intressen; enighet i sig bevisar ingenting.",
            "Hör dem var för sig innan ni jämför tid, plats och märken."
          ],
          [
            "Avtrycken på vallporten framträder när vattnet rinner av järnet. Fiskarnas och slussbyggarnas sigill ligger bredvid varandra på en torr sten.",
            "Den gamla stadgan går att jämföra med originalen och de väntande vittnenas uppgifter.",
            "Vilka märken och berättelser stämmer överens, och vilka behöver prövas på nytt?"
          ]
        ],
        "asks": [
          "Läs stadgan mot originalavtrycken på porten. Låt fiskarna och byggarna berätta var för sig vad de såg när vallen sviktade.",
          "Den som lagar nät på ena stranden och den som arbetar vid porten lever båda av vattnet. Låt ingen av dem tala för den andre.",
          "Följ fiskarna till märkena och slussbyggarna till originalet. Sedan behöver vi höra deras egna minnen var för sig."
        ],
        "touch": [
          "Fiskaren lägger det mörka sigillet med avtrycket vänt uppåt, utom räckhåll för vattnet.",
          "Fiskaren lyfter sigillet ur den nya tygpåsen och lägger det vid vallportens gamla avtryck."
        ],
        "specific": "Hör också de vittnen som såg själva svikten från varsin sida av vallen.",
        "record": [
          "Fiskarnas sigill är mörka av år vid vattnet.",
          "En ny tygpåse skyddar de gamla sigillen när vittnena bär dem till vallen."
        ]
      }
    }
  },
  "finale": {
    "dark": "Havet stiger mot vallens sten.",
    "motifs": {
      "care": "En vattenbärare håller ett mindre ämbar intill sitt eget.",
      "duty": "En vallvakt håller spärren tills nästa hand är redo att avlösa honom.",
      "inheritance": "På vallens sten syns vattenmärken från dem som byggde den långt före de levande."
    },
    "frames": {
      "regulate": [
        "Ett slag fortplantar sig upp genom Kronvallens sten. På havssidan reser sig bottenkungens krona av svart tång. Flodmoderns hand syns mellan slussarna.\n\n{{direct}} {{object}} {{proposal}}\n\n{{motif}}\n\nEn vallvakt väntar vid spärren. ”Vilken regel vill ni pröva innan ebbens stund går förbi?”",
        "En hamnarbetare visar sin kaj på kartan över den nedre hamnen. En fiskare från den övre har lagt sin båttamp intill den. Nedanför Vallhuset reser sig Flodmoderns hand ur vattnet.\n\n{{object}} {{proposal}}\n\n{{direct}}\n\n{{motif}}\n\nFiskaren lyfter sin tamp. ”Här ligger alla våra båtar. Vad får vi för rum om handelsskeppen också ska in?”",
        "{{object}} En vallvakt visar var reservregeln kan sitta. Nedanför ligger bottenkungens svarta ström mot vallen.\n\n{{proposal}}\n\n{{direct}} {{motif}}\n\nVallvakten räcker er järnhylsan. ”Visa hur vi får igen luckan innan vi låter den stå öppen vid nästa ebb.”"
      ],
      "distribute": [
        "På vallen har arbetsfolket lagt fram spadarna. Nedanför ligger sädesfälten som gröna öar; Flodmodern syns ett ögonblick mellan slussarna.\n\n{{direct}} {{object}} {{proposal}}\n\n{{motif}}\n\nEn bonde håller kvar sitt jordbrev över den översta banken på kartan. ”Innan ni tar upp den här jorden vill jag veta var vi ska så nästa vår.”",
        "En bonde lägger sitt jordbrev över kartan så att en hel gård försvinner under det. ”Där bor vi.” Vid bordet väntar vallvakten med havets vatten upp till knäna nedanför.\n\n{{object}} {{proposal}}\n\n{{direct}}\n\n{{motif}}\n\nBonden räcker brevet mot de andra. ”Tre gårdar. Vem har jord nog att ge oss ett hem?”",
        "{{object}} Tre familjer står vid var sitt hus på kartan. Bortom banken ligger bottenkungens vatten.\n\n{{proposal}}\n\n{{direct}} {{motif}}\n\nLantmätaren räcker dem varsin stav. Ingen har ännu dragit upp gränsen för deras nya gårdar."
      ]
    },
    "direct": {
      "seal": [
        "Hugger vi av kedjan kommer Flodmodern fri. Hon kan driva undan bottenkungen, men hans första fria flod når våra kuståkrar innan hon samlar sin kraft.",
        "Vi kan befria Flodmodern genom att kapa kedjan. Men vilka hinner bärga skörden när bottenkungens första obundna flod går över åkrarna?",
        "Kedjan går att kapa och Flodmodern kan driva tillbaka havet. Först måste kustfolket leva med hans obundna första våg över sädeslandet."
      ],
      "diversion": [
        "Öppnar vi de gamla källrännorna får Flodmodern sötvattnet tillbaka och driver ut bottenkungen. Då mister högländerna vattnet till sin enda säkra skörd.",
        "Flodmodern behöver sitt sötvatten. Vi kan ge henne det genom de gamla rännorna; vad ska högländernas bönder äta när den enda säkra skörden torkar bort?",
        "Vi kan leda tillbaka de tre källorna så att Flodmodern orkar driva ut bottenkungen. Högländerna förlorar bevattningen; någon måste ordna deras mat."
      ]
    },
    "proposals": {
      "regulate": [
        "Skarvar vi regeln med järnhylsan kan den gamla luckan öppnas vid ebb och leda bottenkungens vatten rakt ut. Men strömmen gröper ur kajerna i nedre handelshamnen. Skeppen måste till fiskarnas övre hamn för gott.",
        "Vi kan ge havet en väg ut genom vallbyggarnas gamla avloppslucka vid ebb. Järnhylsan måste hålla regeln hel. Den nedre hamnen blir aldrig mer användbar. Vem ger hamnfolket arbete vid fiskarnas kajer?",
        "Pröva den gamla luckan med järnhylsan och reservregeln vid ebb. Håller den kan vi leda ut havsvattnet gång på gång. Men då måste handelns skepp flytta till den övre hamnen; de nedre kajerna gröps ur."
      ],
      "distribute": [
        "Öppnar vi den gamla flodarmen får bottenkungens vatten en väg förbi Kronvallen mot havet. Men tre bebodda sädesgårdar ligger i själva fåran. Familjerna förlorar sin jord för alltid och behöver få ny jord.",
        "Vi kan ge havet den gamla flodarmen. Men se de tre husen på kartan. Om vi väl öppnar banken kommer deras familjer aldrig tillbaka. Vem upplåter jord åt dem?",
        "Märk ut den gamla flodarmen och pröva en mindre fåra. Om den drar bottenkungens vatten mot havet behöver vi utrymma de tre gårdarna och ge dem ny jord innan banken bryts."
      ]
    },
    "bridge": {
      "seal": "Får havet en annan väg kan vi laga länken i stället för att hugga av den.",
      "diversion": "Får havet en annan väg kan Flodmodern hålla det ute med mindre sötvatten. Högländerna kan behålla sina källflöden."
    },
    "directIntro": "",
    "objects": {
      "regulate": [
        "{{method.name}} håller den oljemörka järnhylsan mot den gamla luckregeln.",
        "{{method.name}} vänder järnhylsan så att de nya filspåren syns. Regeln måste fortfarande prövas."
      ],
      "distribute": [
        "{{method.name}} lägger mätstavarna, mörka av våt jord, längs den gamla flodarmen på kartan.",
        "{{method.name}} lägger mätstavarna med sina förnyade streck längs den gamla flodarmen på kartan."
      ]
    }
  },
  "motifs": {
    "care": [
      "En vattenbärare håller ett mindre ämbar åt någon som ännu inte når fram till gallret.",
      "En äldre arbetare lämnar en torr plats intill sig åt en trött bybo.",
      "En kvinna kommer med ett tomt ämbar. ”Om vattnet vänder vill jag veta var mina barn kan dricka.”"
    ],
    "duty": [
      "Vallvakten kontrollerar att nästa hand är redo vid spärren innan järnstången flyttas.",
      "En arbetare räcker över ett redskap med handtaget först, så att den andra kan ta vid utan att släppa sin plats.",
      "En vallvakt ber arbetsfolket välja vem som ska kunna avbryta ett försök när nästa flod kommer."
    ],
    "inheritance": [
      "På en gammal sten syns vattenmärken från flera generationers arbete vid vallen.",
      "En äldre arbetare visar var den förra generationens märken sitter. De säger något om arbete som ingen längre minns i detalj.",
      "En ung vallvakt ser mot den gamla vallen. ”Vad blir det för oss att hålla vid liv när de som byggde den är borta?”"
    ]
  },
  "method": {
    "regulate": [
      "Järnhylsan är svart av gammal olja; den har lämnats fram för att prövas mot den spruckna regeln.",
      "Järnhylsan bär nya filspår från hantverkarnas försök att passa in den. Den måste fortfarande prövas."
    ],
    "distribute": [
      "Mätstavarna är mörka i ändarna efter arbete i våt jord.",
      "På mätstavarna har lantmätarna förnyat de blekta strecken; de ska kunna läsas även där marken är våt."
    ]
  },
  "reserve": "{{protected}} är byarnas vinterminimum och {{reserve}} är reserv. Högst {{maximum}} får lånas, om byarna säger ja."
};
