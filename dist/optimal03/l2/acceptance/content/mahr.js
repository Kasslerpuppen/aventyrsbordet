// Locally authored content. No executable selection logic.
export default {
  "schema": "optimal.literary-pack/1",
  "id": "mahr",
  "family": "transmission",
  "opening": {
    "dark": "Någon går en omväg förbi en övertäckt spegel.",
    "frames": {
      "event": "Ett solblänk rör sig över brunnstorget. En vattenbärare tappar räkningen och börjar dra streck i dammet. En filt hålls framför handen innan någon ny hel figur syns.",
      "encounter": "En kvinna håller en filt framför sina händer. ”Jag vill få vatten utan att någon behöver se vad jag ritar.” Borta vid lastgången står saltsäckarna ännu i vägen.",
      "choice": "En färgare håller en hopvikt duk mellan brunnen och den stängda porten. En vakt ser på sin spruckna spegel men låter den ligga.",
      "fact": "Den bortre sandposten har inte kvitterat duktecknet; lastgången till färgarnas skuggrum är spärrad. Nattens vattenbesked måste fram utan ännu ett spegelblänk.",
      "access": "Kan vi öppna en skärmad väg åt dem som själva vill vila, med fri utgång och vatten?",
      "signal": "Kan vi få sandposten och karavanerna att förstå duktecknet och kvittera det?",
      "other": "De som behöver vila får inte glömmas medan beskeden ordnas.",
      "human": "Vattenbäraren håller sin egen hand fast med den andra. Hon ber inte om att få bli inlåst.",
      "scale": "Nio karavaner väntar på besked om nattens öppna brunnar; utan dem riskerar resande att stå utan vatten.",
      "echo": "Att täcka en spegel är inte detsamma som att ge någon frihet att leva och arbeta igen."
    },
    "tasks": {
      "access": [
        "En saltsäck står på tvären framför skuggrummets port.",
        "Borta vid tornet väntar vakten på sandpostens svar. Vid lastgången vill de drabbade få dricka och vila utan att passera ännu en spegel.",
        "Öppna en skärmad väg med vatten och fri utgång åt dem som själva vill gå."
      ],
      "signal": [
        "Karavanvakten vecklar ut den vita duken för Nadirbrunnen och den röda för den stängda Kharakällan. Inget svar kommer från den bortre posten.",
        "Lastarna försöker göra gång till färgarnas skuggrum utan att lyfta undan den matta duken.",
        "Låt sandposten och karavanerna svara med rätt brunn, inte bara med en duk. Ingen spegel får användas för att rätta dem."
      ]
    },
    "requests": {
      "access": [
        "Se till att det inte blänker längs vägen. Den som vill gå ut måste kunna göra det.",
        "De behöver vatten, inte fångvaktare. Kan ni ge dem en skuggad väg dit?",
        "Ta bort lasten och håll duken matt. Låt var och en välja om de vill gå in."
      ],
      "signal": [
        "Fråga posten vilken brunn som är öppen. Jag vill inte ha ett svar som bara betyder att de sett duken.",
        "Om de går mot Kharakällan får barnen inget vatten i natt. Se till att beskedet blir förstått.",
        "Få ut dukarna till vakterna och vänta på svar från både posten och karavanerna."
      ]
    },
    "observation": "En pojke som gick innan det sista strecket i går håller händerna stilla."
  },
  "middle": {
    "observe": {
      "default": {
        "frames": [
          [
            "En kameldrivare höjer handen över den svarta tavlan och väntar. Duken mellan honom och er släpper bara fram sikten på handen.",
            "Han är redan drabbad och har själv valt att delta; tavlan är vänd bort från alla utanför.",
            "Kontrollera skärmen. Jämför stadigt ljus med ett kort blänk efter vila, aldrig själva figuren."
          ],
          [
            "En närstående vill dra för även den lilla öppningen i duken. Kameldrivaren ber att få försöka så länge han själv kan säga stopp.",
            "Ingen ny får se figuren. Samtycke gäller hela tiden, även mitt i provet.",
            "Kan ni säkra siktlinjen och komma överens med honom om hur provet avbryts?"
          ],
          [
            "På ena sidan om den matta dukväggen finns ett stadigt ljus, på den andra väntar redskapet för ett kort blänk. Den svarta tavlan är vänd bort.",
            "Samma redan drabbade deltagare ska kunna vila mellan två jämförbara ljus; endast handen får synas.",
            "Ordna provet så att han kan stoppa det utan att någon ny ser figuren."
          ]
        ],
        "asks": [
          "Kontrollera att vi bara ser handen. Jämför stadigt ljus med ett kort blänk efter vila, på samma deltagare. Han ger stoppsignalen; ingen ny får se figuren.",
          "Han har själv bett om att få veta. Om han vill vila längre väntar vi. Dra för duken och avbryt på hans tecken; ingen får se figuren.",
          "Se till att bara handen syns för oss. En håller reda på vilan mellan de två jämförbara ljusproven, en annan ser efter hans stoppsignal. Han bestämmer."
        ],
        "touch": [
          "På den bortvända tavlans matta ram syns äldre färgfläckar. Bara kameldrivarens hand får visas.",
          "Det nya matta tyget runt tavlan håller kanten fri från blänk. Bildytan är vänd bort."
        ],
        "specific": "",
        "record": [
          "Den matta tavlans ram har fläckar av gamla färgprov.",
          "Nytt matt tyg sitter runt tavlans kanter. Bildytan är fortfarande vänd bort."
        ]
      }
    },
    "records": {
      "default": {
        "frames": [
          [
            "En vattenlista glider över skuggkartan i vinden. En färgvakt fångar den vid kanten. ”Där stod jag. Solen låg rakt i ögonen.”",
            "Målarens tider och vattenlistor kan jämföras med gårdagens ställningar utan att figuren avbildas.",
            "Ta reda på vad vittnena verkligen såg och när de gick."
          ],
          [
            "En karavanskrivare säger att alla vid muren såg målningen. En vattenbärare hävdar att en ställning skymde det sista strecket.",
            "Siktlinje, tid och senare blänk måste hållas isär; deras berättelser kan prövas utan en ny bild.",
            "Hör dem oberoende och jämför originalens tid och plats."
          ],
          [
            "En karta visar gårdagens ställningar, men ingen figur. På den ligger målarens tidsnoter och vattenlistorna.",
            "Solens riktning och vittnenas placering kan kontrolleras utan att någon ser målningen.",
            "Vill ni följa siktlinjerna och reda ut vilka som verkligen såg hela figuren?"
          ]
        ],
        "asks": [
          "Jämför tiderna och ställningarnas lägen med vattenlistan. Skilj dem som såg hela målningen från dem som bara mötte ett senare blänk. Ingen figur behövs.",
          "Låt vattenbäraren berätta var hon stod, utan att någon visar vad hon påstås ha sett. Vi får inte göra fler människor illa för att få ett svar.",
          "Två av er kan höra skrivaren och vattenbäraren var för sig. Vi andra jämför tider och siktlinjer med originalen, utan att avbilda figuren."
        ],
        "touch": [
          "På de solblekta listorna finns nattens vattenuttag kvar. Färgvakten håller handen över de blad som inte behövs.",
          "Målarens och vattenvaktens original har fått skilda tygomslag. Lägg dem inte i samma ordning innan vittnena har talat."
        ],
        "specific": "",
        "record": [
          "Vattenlistornas kanter har bleknat i solen efter många nattfärder.",
          "Målarens tidsnoter och vattenlistor ligger i skilda matta tygomslag."
        ]
      }
    }
  },
  "finale": {
    "dark": "De övertäckta speglarna säger ännu ingenting om nattens brunnar.",
    "motifs": {
      "care": "En vattenbärare håller den fria gången åt dem som inte kan bära sina kärl själva.",
      "duty": "En sandvakt står kvar med duken tills han får ett svar från nästa post.",
      "inheritance": "En färgarlärling håller sin matta duk framför handen som lärt sig familjens hantverk."
    },
    "frames": {
      "access": [
        "En karavanvakt sträcker handen mot den övertäckta spegeln. En tecknare ställer sin vattenkruka mitt på gården. ”Får jag själv gå till brunnen i natt?”\n\n{{object}} {{proposal}}\n\n{{motif}}\n\nBrunnsvakten håller kvar handen på reservkärlet. Karavanvakten väntar vid spegeln utan att lyfta duken.",
        "En färgare öppnar handen framför en karavanledare. ”Vi vill arbeta i skuggan.” Han pekar mot skuggrummet. Karavanledaren har inget vattenbesked till sina kameler.\n\n{{object}} {{proposal}}\n\n{{motif}}\n\nFärgaren ställer sin kruka vid den fria öppningen. ”Jag behöver vatten. Men jag vill inte be en vakt om lov varje gång.”",
        "Vid skuggtältet står en kruka. En färgare visar med sin matta duk hur en fri gång skulle kunna gå ända till vattnet. Karavanledarna väntar på svar från sandposten.\n\n{{object}} {{proposal}}\n\n{{motif}}\n\nFärgaren räcker er dukens lösa ände. ”Prövar ni vägen med mig utan att stänga den efteråt?”"
      ],
      "signal": [
        "Den röda duken går upp över gården. Ingen säker kvittens syns från sandposten. En karavanledare lyfter sitt tomma kärl; nästa nattfärd behöver ett riktigt besked.\n\n{{object}} {{proposal}}\n\n{{motif}}\n\nBrunnsvakten står vid nattens reservvatten. ”Vilken brunn tror de att vi skickar dem till?”",
        "En sandvakt lägger sin spruckna mässingsspegel med baksidan upp. En karavanledare ber om ett snabbt besked från nästa brunn. ”Vi måste iväg innan vattnet tar slut.”\n\n{{object}} {{proposal}}\n\n{{motif}}\n\nSandvakten skjuter spegeln åt sidan. ”Vem ger oss ett besked som också den minsta posten förstår?”",
        "{{object}} En röd och en vit duk väntar vid nattens brunnar. Löparna står redo med tomma händer.\n\n{{proposal}}\n\n{{motif}}\n\nEn vattenhandlare håller locket på reservkärlet. ”Låt dem säga vilken brunn de uppfattat innan vi skickar i väg någon.”"
      ]
    },
    "proposals": {
      "access": [
        "Gör en skärmad väg till vattnet och frivilliga rum och arbetsplatser i varje oas. Låt dörrarna vara fria. Karavanerna måste få begripliga besked om nattens brunnar utan blänk.",
        "De som ritar behöver vatten och arbete, inte lås. Låt dem själva välja skuggan och kunna gå ut. Under tiden får karavanerna vänta med reservvatten tills de förstår brunnsbeskedet.",
        "Ordna skärmade vattenvägar och frivilliga arbetsplatser med fri utgång. Fördela reservvattnet åt dem som måste vänta på ett nytt tecken från sandposten."
      ],
      "signal": [
        "Ge sandposterna duktecken och löpare, inte speglar. Varje post måste återge vilken brunn som är öppen. Dela reservvattnet medan karavanerna väntar och ge de drabbade fria vattenvägar.",
        "Ingen människa ska dö av törst för att den minsta sandposten inte känner igen ett nytt tecken. Låt buden bära rätt brunnsbesked och få ett svar tillbaka. Håll skuggrummen frivilliga och vattnet tillgängligt.",
        "Sänd dukar och bud till varje post och invänta ett begripligt svar om nattens brunnar. Ordna vatten åt dem som väntar och fria skuggvägar åt dem som vill vila."
      ]
    },
    "objects": {
      "access": [
        "Sandvakten vecklar ut dukarna över vattenlistan. Damm från färdvägarna sitter kvar i vecken.",
        "Sandvakten vecklar ut dukarna med de nya matta fållarna över vattenlistan. Inget ska blänka när de används."
      ],
      "signal": [
        "Sandvakten vecklar ut dukarna över vattenlistan. Damm från färdvägarna sitter kvar i vecken.",
        "Sandvakten vecklar ut dukarna med de nya matta fållarna över vattenlistan. Inget ska blänka när de används."
      ]
    }
  },
  "motifs": {
    "care": [
      "En vattenbärare ställer sitt kärl i skuggan så att också de väntande kan dricka utan blänk.",
      "Någon ställer fram ett kärl med vatten åt den som väntar. Ingen behöver visa en figur för att få dricka.",
      "En färgare ber att få arbeta i skuggan och att själv få välja när det är dags att hämta vatten."
    ],
    "duty": [
      "En karavanvakt väntar på ett faktiskt svar från sandposten innan han låter nästa bud gå.",
      "En arbetare riktar en matt duk så att den andre kan se var han står utan att behöva se vad någon ritar.",
      "En sandvakt vägrar lämna ett vattenbesked vidare innan mottagaren verkligen uppfattat det."
    ],
    "inheritance": [
      "En färgarlärling håller sin matta duk framför handen som lärt sig familjens hantverk.",
      "En färgare visar en yngre hur en avskärmning ska hållas utan att en bild behöver visas.",
      "En lärling frågar om de gamla färgarhusens arbete kan fortsätta utan att nästa generation måste leva bakom stängda dörrar."
    ]
  },
  "method": {
    "access": [
      "De matta dukarna bär damm från karavanernas gamla teckenplatser.",
      "Dukarna har fått nya matta fållar för att kunna hanteras utan blänk."
    ],
    "signal": [
      "De matta dukarna bär damm från karavanernas gamla teckenplatser.",
      "Dukarna har fått nya matta fållar för att kunna hanteras utan blänk."
    ]
  },
  "reserve": ""
};
