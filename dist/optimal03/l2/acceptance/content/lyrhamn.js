// Locally authored content. No executable selection logic.
export default {
  "schema": "optimal.literary-pack/1",
  "id": "lyrhamn",
  "family": "transmission",
  "opening": {
    "dark": "En kvinna ser upp varje gång en klocka rör sig.",
    "frames": {
      "event": "En handklocka hörs från färjan. En lastare tappar greppet om sin vagn. Han pressar händerna mot munnen, men mellan fingrarna tränger början av en visa fram.",
      "encounter": "En lastare pressar handflatorna mot läpparna. När klockan tystnar försöker han tala igen: ”Jag vill gå undan.”",
      "choice": "Vid kajen ligger en handklocka med kläppen inlindad. En lots ser på den, men låter den ligga.",
      "fact": "Den yttersta utkikens svar saknas; kärrorna spärrar vägen till det ljudavskilda vilorummet. Nästa klocksignal riskerar att föra visan vidare med färjorna.",
      "access": "Kan vi ge dem som själva vill vila en fri väg utan att utsätta nya åhörare?",
      "signal": "Kan vi få utkiken och skeppen att förstå det nya tecknet och verkligen svara?",
      "other": "Samtidigt behöver både vilorummet och lotsningen fungera.",
      "human": "En sångare försöker forma ett vanligt ord och stannar när rösten inte lyder.",
      "scale": "Också de små fiskelägena är beroende av att kunna skilja lotsbeskedet från ett brandlarm.",
      "echo": "En tyst klocka är inte samma sak som en människa som fått sin egen röst tillbaka."
    },
    "tasks": {
      "access": [
        "En lastare visar den ljudavskilda dörren bakom kärrorna.",
        "Gången är spärrad. Samtidigt väntar skeppen på kvällens lotsbesked, men den yttersta utkikens svar saknas.",
        "Flytta kärrorna och ge dem som själva vill vila en fri väg, utan att låta omkvädet nå fler."
      ],
      "signal": [
        "En flagga vecklas ut. På den bortre udden väntar utkiken ännu på ett begripligt tecken.",
        "Vid kajen håller två lastare på att göra vägen till vilorummet fri; ute på redden måste skeppen fortfarande få sitt besked.",
        "Få utkiken och skeppen att förstå tecknet och sända svar. Vi får inte ringa dem rätt."
      ]
    },
    "requests": {
      "access": [
        "Öppna gången, inte rummet med våld. De som går in måste också kunna gå ut.",
        "Låt dem själva komma till dörren. Jag vill inte att någon ska behöva sjunga för att få vila.",
        "Hjälp lastarna få kärrorna ur vägen och lämna en fri utgång."
      ],
      "signal": [
        "Udden har inte svarat. Få dem att visa vilket besked de verkligen uppfattat.",
        "Det är människor ombord som ska hem. Låt ingen båt gå in förrän den förstår flaggan.",
        "Ta en flagga var. Få svar från udden och skeppen innan någon börjar ro."
      ]
    },
    "observation": "En man som gick innan sista raden i går står alldeles tyst."
  },
  "middle": {
    "observe": {
      "default": {
        "frames": [
          [
            "En man bakom glaset höjer en skylt: JAG VILL VETA. Han håller den kvar medan träklubban och handklockan läggs fram på den ljudavskilda sidan.",
            "Han bär redan visan; ingen ny får höra den. Mannen bestämmer själv när provet avbryts.",
            "Hjälp mig jämföra två ljud efter vila, utan att någon ny lyssnar till omkvädet."
          ],
          [
            "En närstående vill att den drabbade mannen ska få sova. Genom glaset visar han själv sin skylt: JAG VILL VETA.",
            "Mannens samtycke och en fungerande ljudavskärmning är viktigare än ett snabbt svar.",
            "Kontrollera rummet och kom överens med honom om stoppsignalen före de två ljudproven."
          ],
          [
            "Två redskap väntar bakom den ljudtäta dörren: en träklubba och en handklocka. Mannen på andra sidan glaset har ännu inte fått någon ny ljudsignal.",
            "Samma drabbade deltagare, jämförbara ljud och vila mellan proven; läs svaret genom glaset.",
            "Vill ni ordna säkra, lika villkor innan vi gör ett prov som mannen kan avbryta?"
          ]
        ],
        "asks": [
          "Vi jämför träslaget och klockan för samma drabbade deltagare efter vila. Kontrollera glaset; ingen ny får höra visan. Avbryt vid hans tecken.",
          "Han behöver få veta, om han själv vill. Låt honom sova mellan försöken, och sluta så fort han visar sin stoppsignal. Ingen annan ska höra omkvädet.",
          "Håll dörren ljudtät. En av er läser hans svar genom glaset, en annan håller reda på vilan mellan de jämförbara ljudproven. Han avgör när vi avbryter."
        ],
        "touch": [
          "Mannen håller den nötta skiffertavlan mot glaset för att kunna svara utan att någon hör honom.",
          "Mannen ställer den skiffertavla som fått en ny matt ram mot glaset; orden kan läsas utan att ljudet släpps ut."
        ],
        "specific": "",
        "record": [
          "Skiffertavlans träram är nött där den burits mellan lotsarnas rum.",
          "En ny matt ram skyddar skiffertavlans hörn; den kan läsas genom glaset."
        ]
      }
    },
    "records": {
      "default": {
        "frames": [
          [
            "En dagbok slår igen när dörrvakten ser tiden i körmästarens anteckningar. ”Så sent var jag inte där.”",
            "Tre dagböcker och rumsskissen kan jämföras utan att någon behöver sjunga omkvädet.",
            "Ta tiderna var för sig och se vilka som faktiskt hörde hela sången."
          ],
          [
            "En körsångare hävdar att alla på gården hörde samma sak. En resande säger att dörren var stängd när sista raden sjöngs.",
            "Deras platser och tider kan kontrolleras mot originalen. Ingen ny exponering behövs.",
            "Hör dem oberoende och skilj den första exponeringen från senare ljud."
          ],
          [
            "På rumsskissen har någon dragit en linje mellan dörren och körens plats. Tre dagböcker ligger öppna på olika klockslag.",
            "Originalens tider och vittnenas lägen behövs; omkvädet ska inte återges.",
            "Kan ni kontrollera vilka som verkligen hörde hela omkvädet och vilka som gick tidigare?"
          ]
        ],
        "asks": [
          "Läs tiderna i originaldagböckerna mot dörrens läge. Vilka hörde hela raden och vilka hade redan gått? Ingen ska sjunga den.",
          "Den man som säger att han gick tidigt ska få säga var han stod utan att kören svarar åt honom. Ta reda på vem som faktiskt hörde sista raden.",
          "Hör dörrvakten och körmästaren var för sig, och jämför med de tre dagböckerna. Vi behöver tider, inte sång."
        ],
        "touch": [
          "De böjda bokryggarna öppnar sig nästan av sig själva vid de gamla anteckningarna. Ingen vill skriva över tiderna.",
          "Dörrvaktens och körmästarens böcker ligger i varsin ny segelduksficka. Ingen får blanda ihop bladen."
        ],
        "specific": "",
        "record": [
          "Dagböckernas ryggar är böjda efter många kvällars anteckningar.",
          "Originalen ligger i varsin segelduksficka så att bladen inte blandas ihop."
        ]
      }
    }
  },
  "finale": {
    "dark": "Ingen har fått sin egen röst tillbaka bara för att repet ligger stilla.",
    "motifs": {
      "care": "En kvinna ställer sin pall nära dörren. Hon vill kunna vänta på sin anhörig utan att behöva gå in.",
      "duty": "En lots har lagt en extra flagga på bänken åt den som ska ta nästa vakt.",
      "inheritance": "En lärling följer ringarens hand på det stilla repet."
    },
    "frames": {
      "access": [
        "Ringaren håller det stora repet i sin hand. Ute på redden ligger skeppen som behöver kvällens lotsbesked. Vid porten står en sångare med väskan i handen. ”Jag skulle vilja sova innan ni ringer igen.”\n\n{{object}} {{proposal}}\n\n{{motif}}\n\nSångaren lägger väskan på tröskeln. ”Men när jag vaknar, vem öppnar för mig?”",
        "En lots kommer från kajen. ”Jag måste kunna varna skeppen.” En sångare drar sin väska till sig. ”Jag vill vila, men jag tänker inte stanna bakom lås för att ni ska kunna ringa.”\n\n{{motif}} {{object}} {{proposal}}\n\nLotsen ser bort mot udden. Sångaren håller dörren på glänt. Ingen har dragit i repet.",
        "Vid vilorummets dörr står en tom stol. Ringaren har lagt repet på marken. Lotsen visar en flagga för dem ute vid redden, men har ännu inte fått svar.\n\n{{object}} {{proposal}}\n\n{{motif}}\n\nEn sångare går fram till den öppna dörren. ”Kan jag också få gå hem när jag vill, även om lotsarna behöver oss här?”"
      ],
      "signal": [
        "På signalrådets gård lyfter en ringare sin hand mot repet. En utkik på udden har ännu inte svarat på flaggan. Skeppen ute på redden väntar på besked.\n\n{{object}} {{proposal}}\n\n{{motif}}\n\nEn fiskare pekar mot sin egen lilla hamn. ”Om huset börjar brinna i kväll, vilket tecken ska mina barn hålla utkik efter?”",
        "En skeppare vill ge sig av vid kvällsklockan. En fiskare har kommit från en liten hamn utan eget flaggspel. ”Vi har inget torn att hänga en sådan där i.”\n\n{{object}} {{proposal}}\n\n{{motif}}\n\nFiskaren håller upp båda sina tomma händer. ”Ge mig ett tecken som jag kan visa dem där hemma.”",
        "{{object}} Ringaren pekar på brandtecknet. En utkik får flaggan i handen, men det går ännu inte att se om de längst bort uppfattar den.\n\n{{proposal}}\n\n{{motif}}\n\nRingaren låter bli att röra repet. ”Be dem visa vad de tror att vi just sa.”"
      ]
    },
    "proposals": {
      "access": [
        "Låt varje hamn ge frivillig vila, ledsagning, mat och arbete där visan inte kan nå nya människor. Dörrarna måste vara fria åt båda håll. Lotsarna och brandvakterna behöver andra tecken än klockan.",
        "Vi behöver rum där människor själva kan gå in och ut, få mat och välja ett säkert arbete. Låt oss ge också småhamnarna ett begripligt brand- och lotstecken utan sång.",
        "Låt bryggvärdarna ordna fria vägar till och från vilorummen och säkra frivilliga arbetsplatser. Ge lotsarna ett nytt tecken som varje hamn kan svara på."
      ],
      "signal": [
        "Ge alla utkikar flaggor och lyktor vars betydelse de måste kvittera, och skicka skriftliga bud till avlägsna fiskelägen. Låt de drabbade få vila frivilligt med fri utgång.",
        "Ingen liten hamn ska brinna för att vi inte får ringa. Ordna flaggor, lyktor och bud åt dem alla och låt varje utkik svara vad de förstått. Sångarna ska kunna gå undan själva.",
        "Fördela flaggor, lyktor och skriftliga bud mellan hamnarna. Varje mottagare får visa vad beskedet betyder innan det används; de som behöver vila får en fri väg ut."
      ]
    },
    "objects": {
      "access": [
        "Ringaren lägger flaggbokens gamla flaggor på bordet. Vinden har nött kanterna.",
        "Ringaren lägger flaggorna med de nya fållarna över flaggboken. Tecknen måste fortfarande förstås."
      ],
      "signal": [
        "Ringaren lägger flaggbokens gamla flaggor på bordet. Vinden har nött kanterna.",
        "Ringaren lägger flaggorna med de nya fållarna över flaggboken. Tecknen måste fortfarande förstås."
      ]
    }
  },
  "motifs": {
    "care": [
      "En kvinna håller en varm rock åt den som själv vill lämna färjan.",
      "På en stol utanför provrummet ligger en filt åt den som vill vila efteråt.",
      "En sångare håller sin väska intill sig. ”Jag vill ha en plats att vila på, inte en plats där andra får bestämma när jag får gå.”"
    ],
    "duty": [
      "En lots väntar hellre med sin båt än låtsas ha uppfattat ett tecken som hon inte förstått.",
      "En hamnarbetare skiljer på det som någon faktiskt hört och det som bara förts vidare som rykte.",
      "En lots ber den minsta hamnen få tala först; det är där en utebliven varning är svårast att ersätta."
    ],
    "inheritance": [
      "På bryggan försöker en lärling läsa den gamla signalordningen utan att ringa klockan.",
      "En äldre lots visar en lärling hur tiderna vid dörren kan kontrolleras utan att själva visan behöver återges.",
      "En ringare lägger sin hand på det stilla repet. ”Om barnen aldrig mer ska lära sig vår gamla kvällssignal, vad ska vi lära dem i stället?”"
    ]
  },
  "method": {
    "access": [
      "Flaggornas kanter är slitna av år vid kustens vind.",
      "Flaggorna har fått nya förstärkta fållar; teckenbokens betydelser måste fortfarande förstås."
    ],
    "signal": [
      "Flaggornas kanter är slitna av år vid kustens vind.",
      "Flaggorna har fått nya förstärkta fållar; teckenbokens betydelser måste fortfarande förstås."
    ]
  },
  "reserve": ""
};
