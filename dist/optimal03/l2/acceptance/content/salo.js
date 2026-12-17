// Locally authored content. No executable selection logic.
export default {
  "schema": "optimal.literary-pack/1",
  "id": "salo",
  "family": "departure",
  "opening": {
    "dark": "En kusk lämnar sin tomma packkorg vid kajen.",
    "frames": {
      "advance": "En äppelgren flyter förbi kajen; stammen sitter kvar under ytan. Efter skalvet sjunker öarna. Vågorna går redan över kajkanten. Om en timme är kajen borta; bara en gemensam färjeavgång återstår.",
      "strain": "Ett kök glider förbi ute på isen. Ur en vält gryta rinner ännu soppa. Nordanvinden driver isen mot den enda rännan. Om en tung färja fastnar före ytterfyren stänger den vägen för alla som följer."
    },
    "claims": {
      "priority": {
        "event": "En pärltunna rullar uppför landgången. Barnen i främsta ledet backar tills deras skor står i vattnet vid kajens kant.",
        "encounter": "håller kvar skolbarnen i kön medan lastfolket för pärltunnorna förbi dem",
        "choice": "pekar på en pärltunna. Under pärlorna ligger sand som tjänar till ballast; barnen står kvar utanför färjan",
        "request": "Kan ni hjälpa oss lossa ballast och ordna plats för barnen utan att färjan blir osäker?",
        "echo": "Barnen behöver inte bara en färjeplats utan också någonstans att gå i land och leva.",
        "motif": "barnens färjeplats"
      },
      "return": {
        "event": "Från fyren blinkar en lykta. Vid tjänstebåten har redarnas släktingar börjat ta platserna som fyrvaktarna behöver.",
        "encounter": "står med ansiktet vänt mot fyren medan redarnas släktingar kliver i tjänstebåten",
        "choice": "lägger handen på linan som kan hållas från land längs piren. Tjänstebåten behövs åt fyrvaktarna men redarnas släktingar vill ha den",
        "request": "Kan ni få loss båten och ordna en säker lina så att fyrvaktarna kan hämtas?",
        "echo": "Fyrarnas ljus har fört andra i säkerhet. Frågan är om någon ännu väntar på dem som tände dem.",
        "motif": "fyrens lykta"
      },
      "debt": {
        "event": "Bodnycklarna slår mot varandra på tullhusets vägg. En tullare håller fram ännu en krok åt familjen närmast landgången.",
        "encounter": "håller kvar sin bodnyckel när tullaren sträcker ut handen. På väggen hänger nycklar från dem som redan fått gå ombord",
        "choice": "lägger ett kvitto bredvid sin bodnyckel. Kvittot gäller också rätten till en ersättningsbod på fastlandet",
        "request": "Läs kvittot innan jag lämnar nyckeln. Kan vi komma ombord utan att ge bort rätten till våra bodar?",
        "echo": "Den som går i land ska inte behöva hyra tillbaka det som en gång var deras eget.",
        "motif": "bodnyckeln"
      }
    },
    "replies": {
      "priority": [
        "Under pärlorna ligger sand. Hjälp oss väga ballast mot barnens vikt innan vi öppnar tunnorna.",
        "Jag kan inte hålla barnen här ute länge till. Kan ni ordna plats på färjan utan att göra den farlig?",
        "Be lastarna lätta en enda tunna och visa hur mycket som kan ersättas av passagerare lågt i skrovet."
      ],
      "return": [
        "Vi har en lina längs piren. Håll den sträckt medan vi ser om båten kan gå där.",
        "De håller fyren tänd åt hela flottan. Jag vill se deras båt komma tillbaka också.",
        "Be redarnas folk vänta här. Tjänstebåten måste kunna gå till fyrvaktarna innan någon lovar bort den."
      ],
      "debt": [
        "Se på kvittot, inte på nyckeln. Det gäller till och med boden vi ska få på fastlandet. Läs det mot sjöbrevet.",
        "Den här nyckeln öppnar det min familj byggde. Ska jag lämna ifrån mig allt för att få gå ombord?",
        "Vi kan ro och arbeta i hamnen när vi kommer fram. Men säg åt tullaren att räddningen inte är till salu."
      ]
    },
    "offers": {
      "advance": "Lägger vi färjorna längs lastbommen kan fler komma ombord från tullhuset. Spannmålen på vinden får vi lämna.",
      "strain": "Vi kan gå ut med halv last och ta ombord de andra från lastbommen. Vinterförråden får stå kvar på kajen."
    },
    "motifs": {
      "care": "En kvinna håller torra kläder över armen åt dem som måste vada.",
      "duty": "En båtkarl vägrar släppa tampen förrän nästa hand tagit emot den.",
      "inheritance": "En äldre fiskare har hängt bodnyckeln om halsen, utanför den blöta rocken."
    },
    "clockCovered": [
      "advance"
    ]
  },
  "middle": {
    "bypass": {
      "default": {
        "frames": [
          [
            "En lina sträcks under vågorna och blir plötsligt slak. En båtförare backar undan från något hårt under vattenytan.",
            "Mellan de sjunkna husens tak kan en gammal passage finnas. Den måste lodas innan färjorna får använda den.",
            "Håll båten på säkert vatten och mät djupet vid klocklinorna."
          ],
          [
            "En skeppare vill följa kyrktornet som sjömärke. En bofast fiskare tar ett hårt grepp om aktertampen. ”Tornet visar inte var taken slutar.”",
            "Båda känner en del av vattnet, men ingen har visat att hela passagen bär färjans djupgående.",
            "Låt dem peka ut sina farleder och loda den tänkta passagen innan någon styr in."
          ],
          [
            "En blöt klocklina ligger ringlad vid båtens reling. Längre ut sticker kyrktornet upp ur vattnet.",
            "Linorna kan användas för djupmätning; på kartan måste varje mätpunkt skiljas från ett antagande.",
            "Ta reda på var en lastad färja kan gå och var den måste vänta."
          ]
        ],
        "asks": [
          "Loda vid klocklinorna och över taken. Ett enda djupt ställe räcker inte för en lastad färja.",
          "Där ute väntar människor som inte kan simma. Följ med mig i ekan och loda hela vägen innan vi vinkar in dem.",
          "Håll ekan vid linan medan jag lodar. En av er får föra in måtten på kartan och jämföra det grundaste med färjans djupgående."
        ],
        "touch": [
          "På det tjärade repet sitter ett gammalt grepp för roddarens hand; kyrkklockan ligger fortfarande under vatten.",
          "Roddaren kontrollerar den nya lindningen innan någon lägger sin vikt på linan. Den säger inget om djupet."
        ],
        "specific": "",
        "record": [
          "Klocklinans rep är mörkt av saltvatten och gammal tjära.",
          "En ny lindning på klocklinan gör den lättare att hålla utan att visa något om djupet."
        ]
      }
    },
    "loan": {
      "default": {
        "frames": [
          [
            "En tom matpåse fladdrar vid bryggstolpen. En fiskare skär av en bit torkad fisk men stannar med kniven mitt i snittet.",
            "Torkraderna är fulla; på träbrickorna finns redan gårdarnas märken.",
            "Hjälp oss räkna vilka rader som verkligen kan lämna stranden."
          ],
          [
            "En mor håller fram en tom matsäck. En fiskare som själv har barn vägrar att ta bort träbrickan från en torkrad.",
            "Båda behöver samma fisk, den ena till färden, den andra till vintern.",
            "Vad kan vi byta eller återgälda utan att ta den fisk som redan behövs här?"
          ],
          [
            "Torkad fisk knastrar när vinden tar i raderna. På en bänk ligger träbrickor med gårdarnas märken och en tom säck.",
            "Förrådet kan räknas rad för rad innan något läggs i säcken.",
            "Skilj de lovade raderna från det verkliga överskottet och föreslå villkoren."
          ]
        ],
        "asks": [
          "Se vilka brickor som redan har en ägare innan ni rör fisken. Räkna raderna mot boken.",
          "Den lilla matsäcken är tom, men barnen på Gråskär behöver också äta i vinter. Om ni kan ordna en återgäldning kan vi fråga vad fiskarlaget vill avstå.",
          "Hjälp fiskarlaget räkna raderna. Tala sedan med gårdarna om fångst eller arbete så att den som lånar verkligen kan ge något tillbaka."
        ],
        "touch": [
          "En fiskare torkar saltet från den grå brickan innan den lämnas för räkning. Det är gårdens vinterfisk som den står för.",
          "De nya brickornas snören får inte skymma gårdarnas gamla märken. Fiskaren lägger dem sida vid sida."
        ],
        "specific": "",
        "record": [
          "Träbrickorna har blivit grå av saltet från torkraderna.",
          "Nya brickor har fästs med tunna snören bredvid gårdarnas gamla märken."
        ]
      }
    },
    "witness": {
      "default": {
        "frames": [
          [
            "Vågorna har sköljt bort sanden från en gammal förtöjningsring. I järnet syns ett djupt bomärke.",
            "En hamnkarta med tolv ankare ligger intill det saltvita fönstret.",
            "Jämför ringen med kartans märken. Vi behöver också höra dem som minns varför ringarna sattes dit."
          ],
          [
            "En redare gör anspråk på en ring i strandstenen. En kvinna från en av vikarna säger att hennes far satte dit den för alla båtar.",
            "Ingen av dem kan ensam avgöra vad stadgan faktiskt lovade.",
            "Hör dem oberoende av varandra och jämför med hamnstadgan och ringarna."
          ],
          [
            "Vid fönstret ligger den gamla hamnstadgan bredvid en karta med tolv ankare. Fiskaren håller kartans kant mot ljuset.",
            "Förtöjningsringarnas bomärken finns fortfarande kvar ute på stranden.",
            "Vill ni följa märkningen från kartan ut till ringarna och se vilka anspråk som går att styrka?"
          ]
        ],
        "asks": [
          "Jämför ringarna med de tolv ankarna på kartan och stadgan. Hör kustborna och redarna var för sig.",
          "De säger att den som kan köpa järnet också får köpa stranden. Jag vill höra dem som satte dit ringarna, eller deras egna vittnen.",
          "Låt någon följa kartan längs vattnet. Jag stannar med originalet medan de två får berätta vad de minns utan att höra varandra."
        ],
        "touch": [
          "En strandbo håller omslaget mot ljuset. Saltfläckarna får inte skymma ett enda av de gamla märkena.",
          "Fiskaren viker undan det nya skyddet av segelduk och visar de gamla ankarna på kartan."
        ],
        "specific": "",
        "record": [
          "Hamnstadgans kanter bär saltfläckar efter många besök vid stranden.",
          "Hamnstadgan har fått ett nytt skydd av segelduk över sitt slitna omslag."
        ]
      }
    }
  },
  "finale": {
    "dark": "Färjor kan ännu vara kvar på andra sidan vattnet.",
    "motifs": {
      "care": "Vid timret håller någon ett barns torra kläder över armen.",
      "duty": "En båtkarl håller kvar tampen medan de andra talar.",
      "inheritance": "En äldre fiskare har behållit en bodnyckel, grön av salt."
    },
    "frames": {
      "common": [
        "En timmerman håller den första pålen över vattnet. Rederiets flagga sitter i toppen. Längre ut ligger vatten där de sista färjorna ännu kan komma fram.\n\n{{claim}} {{road}}\n\n{{proposal}}\n\nTimmermannen räcker er kritan. ”Vilken plats ska vara fri när nästa färja kommer?”",
        "En redare vill sälja bryggplatserna före kvällen för att betala timret. En fiskare kommer från stranden med sin egen yxa och ber om plats för en båt som ännu inte är byggd.\n\n{{claim}}\n\n{{road}} {{proposal}}\n\nFiskaren lägger yxan på timret. ”Vad får vi för vårt arbete om vi måste köpa platsen sedan?”",
        "Byggarna lägger ett rep som en tänkt brygga längs stranden. Redaren flyttar den ena änden närmare den andra. Mellan repen måste en färja kunna gå in i nöd.\n\n{{proposal}}\n\n{{road}} {{claim}}\n\nTimmermannen ber er hålla den fria änden. Nästa påle avgör hur bred öppningen kan bli."
      ],
      "compact": [
        "Ett rep läggs runt en färjas förstäv. En kustbo håller fram en husnyckel åt besättningen. ”Dra upp båten för gott, så är huset ert.” En besättningsman håller emot vid tampen.\n\n{{claim}} {{road}}\n\n{{proposal}}\n\nFärjan gungar fortfarande fritt. Kustbon håller nyckeln över tampen.",
        "Tolv skålar jord står på stranden, en för varje vik. En öbo lyfter en skål men sätter den tillbaka. ”Min syster har fått hus i en annan vik. Vem hämtar mig dit?”\n\n{{claim}} {{proposal}}\n\n{{road}}\n\nKustbon erbjuder henne nyckeln. Hon tittar i stället mot båten.",
        "En åra ligger över tolv skålar jord. Kustens värdar står vid var sin skål. En båtförare ställer sig i mitten. ”Jag kan föra er mellan vikarna. Men inte om ni tar upp alla färjor.”\n\n{{proposal}}\n\n{{claim}} {{road}}\n\nBåtföraren skjuter åran åt ert håll. Vem i varje vik vill hålla nästa vakt?"
      ]
    },
    "proposals": {
      "common": [
        "Ett vinterbrev kan hålla nödangöringen fri och brygglistorna öppna. Inga permanenta köp före hamntinget i vår. Redarna förlorar kvällens försäljning, så alla besättningar måste bidra till bygget och underhållet.",
        "Ingen ska köpa sig ur sjönöd. Låt oss ha fria nödplatser och öppna listor över bryggorna till hamntinget. Redarna får vänta på sina pengar; vilka besättningar hjälper till med timret och underhållet?",
        "Låt brygglistorna vara öppna och nödangöringen fri. Besättningarna får dela på underhållet; redarna får vänta med försäljningen till hamntinget i vår."
      ],
      "compact": [
        "Behåll en färja som kan angöra fritt i alla tolv vikar. Varje vik håller en brygga öppen och avdelar folk till besättningen. Annars betyder en nyckel att ni är fast där.",
        "Ett hus är inget hem om ni aldrig får hälsa på dem ni älskar. Be vikarna hålla bryggorna öppna och dela besättningen på en enda gemensam färja.",
        "Låt varje vik ställa folk och en öppen brygga till den gemensamma färjans förfogande innan vi drar upp de andra båtarna."
      ]
    },
    "claims": {
      "priority": [
        "Var ska barnen få gå iland när pärlhandlarna äger bryggan?",
        "De som bär tunnorna behöver en hamn. Det gör också barnen som inte kan bära någonting.",
        "Jag vill att skolbarnen en dag ska kunna ro hem utan att köpa rätten till en brygga."
      ],
      "return": [
        "Finns det plats i land åt dem som ännu vakar vid fyrarna?",
        "Ska den som håller fyren tänd åt andra betala för att lägga till?",
        "När våra barn tar över fyrarna måste också de veta att de får komma hem."
      ],
      "debt": [
        "Den här bodnyckeln är allt jag har. Måste vi hyra av redarna när vi själva byggt bodarna?",
        "Vi kan laga nät och hålla bryggorna. Jag vill inte bli tvungen att ge bort boden för rätten att arbeta.",
        "Min familjs nyckel ska inte bli ett kvitto på någon annans bod. Vad får barnen bygga och kalla sitt?"
      ]
    },
    "roads": {
      "bypass": "Om gatan visar sig farbar kan en färja hämta våra familjer på klippan. Lämna en plats också åt dem.",
      "loan": "Om fiskarlaget lånar ut av sitt vinterförråd måste vi få fisken tillbaka före isen, eller kunna leva av vårt arbete.",
      "witness": "Vi kan visa vilka märken som finns på ringarna. Låt strandfolket tala innan någon säljer bodar och bryggor."
    }
  },
  "motifs": {
    "care": [
      "En vuxen håller ett barns skor ovanför kajens vatten medan barnet väntar på att få gå ombord.",
      "En fiskare drar en torr säck över en sittplats åt en frusen resande.",
      "En kvinna ser mot stranden där fler färjor kan behöva angöra. ”Vi måste lämna plats åt dem också.”"
    ],
    "duty": [
      "En båtkarl provar knuten på tampen innan han ser efter vilka som får gå ombord.",
      "En sjövan arbetare vägrar lägga ifrån sig ett rep förrän nästa hand tagit emot det.",
      "Vid stranden erbjuder en båtförare sin hjälp med underhållet, om även de övriga besättningarna får använda bryggorna."
    ],
    "inheritance": [
      "En gammal öbo håller en skev bodnyckel i handen. Den öppnar kanske snart ingenting, men den har inte blivit någon annans.",
      "På ett redskap syns en lagning utförd med fiskelagens vanliga handgrepp. En ung öbo frågar hur den gjordes.",
      "En gammal öbo tar fram sin egen bodnyckel och frågar om det nya hemmet ska tillhöra den som bor där eller den som äger marken."
    ]
  },
  "method": {},
  "reserve": "{{minimum}} rader är lovade åt gårdarna. Högst {{maximum}} återstår, och bara om ägarna säger ja."
};
