// Innehållsutgåva 5. Funktionella byggdelar före rollbesättning.
export const blueprintCatalog = {
  "version": 1,
  "families": [
    {
      "id": "recovery",
      "label": "Återställ det som saknas",
      "start": "En nödvändig resurs saknas.",
      "goal": "Återställ den funktion som frånvaron har slagit ut.",
      "axes": [
        {
          "key": "target",
          "label": "Tillgång och funktion",
          "options": [
            {
              "id": "ox",
              "label": "Arbetskraft till vattenuttaget",
              "ref": "[object.focus.definite]",
              "origin": "[site.entry]",
              "need": "byn får upp sitt dricksvatten",
              "absence": "Handveven räcker bara till en liten del av byns vattenbehov.",
              "trace": "[object.focus.trace]",
              "effect": "[object.focus.effect]",
              "transport": "Oxen har skadat en klöv och kan inte gå hela hemvägen. Den behöver avlastning eller annan transport.",
              "shared": "Ett arbetslag behöver oxen för att dra undan stockar som spärrar vägen för skadade människor.",
              "restoration": "Brunnens drivverk har gått sönder under försöken att veva för hand. Det måste repareras eller ersättas för att oxen åter ska kunna göra nytta.",
              "home": "Byns sista vattenförråd tar slut nästa morgon.",
              "behavior": "Oxen följer lugna röster men drar sig undan rök och plötsliga oväsen.",
              "repair": "en skadad lastanordning",
              "backup": "en annan drivkraft till brunnen",
              "kind": "animal",
              "playFacets": [
                "target:ox"
              ],
              "placeCapabilities": [
                "waterwork"
              ],
              "objectCapabilities": [
                "hauling",
                "cloven",
                "heavy"
              ]
            },
            {
              "id": "reader",
              "label": "Någon som kan tyda en viktig text",
              "ref": "[witness]",
              "origin": "[site.entry]",
              "need": "byrådet får det gamla fribrevet uttytt",
              "absence": "Utan en läsning kan byn inte styrka sin rätt till den betesmark som ska avgöras vid nästa rådsmöte.",
              "trace": "Färska fotspår",
              "effect": "En vägskylt med uråldrig skrift har nyligen fått en korrekt översättning.",
              "transport": "[witness] har gått utan vila och klarar inte ännu en lång vandring. Färden behöver vila, avlastning eller ett färdmedel.",
              "shared": "Flyktingar behöver [witness] för att läsa en gammal karta över en säker väg ut ur området.",
              "restoration": "Det sista bladet i [object.document.definite] saknas. Läsningen måste kompletteras med en avskrift eller belägg ur andra handlingar.",
              "home": "Rådet avgör byns rätt till betesmarken nästa morgon.",
              "behavior": "[witness] vill återvända och kräver att själv delta när villkoren för hemfärden bestäms.",
              "repair": "en skadad lastanordning",
              "backup": "en läsbar avskrift som någon annan kan tyda",
              "kind": "person",
              "playFacets": [
                "target:reader"
              ],
              "placeCapabilities": [
                "work"
              ],
              "objectCapabilities": []
            },
            {
              "id": "seed",
              "label": "Utsäde till nästa sådd",
              "ref": "[object.focus.definite]",
              "origin": "[site.entry]",
              "need": "byn kan genomföra vårsådden",
              "absence": "Det som finns kvar räcker som mat några veckor men inte till sådd av hela byns åkerareal.",
              "trace": "[object.focus.trace]",
              "effect": "[object.focus.effect]",
              "transport": "Säckarna har blivit fuktiga. Kornen måste luftas och färdas torrt för att behålla grobarheten.",
              "shared": "Ett nybyggarläger behöver en del av kornen för sin egen sådd; deras tidigare utsäde har förstörts.",
              "restoration": "Byns såfält har blivit vattensjuka. Utsädet behöver brukbar jord eller ett annat sätt att komma till användning i tid.",
              "home": "Nästa morgon inleds det regn som väntas hålla såfälten ofarbara resten av såperioden.",
              "behavior": "Kornen kan delas mellan flera såddar. Korn som mals till mjöl kan inte längre fylla såfunktionen.",
              "repair": "en skadad lastanordning",
              "backup": "annat grobart utsäde eller en överenskommelse om sådd på annan mark",
              "kind": "material",
              "playFacets": [
                "target:seed"
              ],
              "placeCapabilities": [
                "storage"
              ],
              "objectCapabilities": [
                "grain",
                "germinates"
              ]
            },
            {
              "id": "seal",
              "label": "Ett redskap som öppnar en förbindelse",
              "ref": "[object.focus.definite]",
              "origin": "[site.entry]",
              "need": "bergspassagen kan öppnas för den väntande färden",
              "absence": "Porten är hel men förblir låst utan sigillet.",
              "trace": "[object.focus.trace]",
              "effect": "[object.focus.effect]",
              "transport": "Sigillets spruckna bärare tål inte stötar. Den måste stöttas, packas eller flyttas med särskild varsamhet.",
              "shared": "Människor på platsen behöver sigillet för att öppna en gammal skyddskammare innan nästa storm.",
              "restoration": "Portens sigillfäste har slagits skevt. Fästet måste riktas eller låsmekanismen nås på annat sätt.",
              "home": "Den väntande färdens sista proviant räcker bara till nästa morgon.",
              "behavior": "Sigillet kan bäras av vem som helst men öppnar bara låset vid fysisk beröring.",
              "repair": "en skadad lastanordning",
              "backup": "ett annat sätt att öppna eller passera porten",
              "kind": "tool",
              "playFacets": [
                "target:seal"
              ],
              "placeCapabilities": [
                "controlledPassage"
              ],
              "objectCapabilities": [
                "opensGate",
                "contactActivation",
                "fragile"
              ]
            }
          ]
        },
        {
          "key": "cause",
          "label": "Försvinnandets orsak",
          "options": [
            {
              "id": "taken",
              "label": "Bortfört som påtryckning",
              "fact": "Ett resande följe förde bort tillgången för att pressa byn till eftergifter. Följet lämnade ansvaret för den fortsatta färden till [opponent] och reste vidare. [opponent] deltog inte i bortförandet.",
              "problem": "Bortförarna står fast vid sitt krav även om gruppen ordnar åtkomst på målplatsen.",
              "opening": "Gruppen kan samla bevis om bortförandet, bryta påtryckningen eller använda [opponent] för att nå bortförarna.",
              "message": "Bortförarna har lämnat ett kravbrev som anger mottagningsplats och följesmärke.",
              "playFacets": [
                "cause:taken"
              ]
            },
            {
              "id": "mistake",
              "label": "Förväxling vid avfärd",
              "fact": "En förväxling under en gemensam avfärd gjorde att tillgången kom till fel mottagningsplats. [opponent] följde uppgifterna i en felaktig följesedel.",
              "problem": "Följesedeln pekar ut fel mottagare. Återförandet behöver kunna förklaras för dem som litade på den.",
              "opening": "Gruppen kan jämföra transportuppgifter, hitta den som skrev sedeln eller få mottagarna att godta en rättelse.",
              "message": "En följeslagare har upptäckt förväxlingen och lämnat en rättelse med mottagningsplats och följesmärke.",
              "playFacets": [
                "cause:mistake"
              ]
            },
            {
              "id": "order",
              "label": "Flyttat på order",
              "fact": "En utsänd fogde beordrade förflyttningen och reste sedan vidare. [opponent] på målplatsen är en annan person. Ordern är äkta, men byn fick aldrig veta att den utfärdats.",
              "problem": "En giltig order står i vägen för ett återförande som alla berörda kan acceptera.",
              "opening": "Gruppen kan få ordern ändrad, hitta ett undantag, uppfylla dess syfte på annat sätt eller trotsa den och bära följderna.",
              "message": "Fogdens anslag anger den nya mottagningsplatsen och vem som ska kunna förklara beslutet.",
              "playFacets": [
                "cause:order",
                "same_permission_issue"
              ]
            },
            {
              "id": "safety",
              "label": "Undanfört från fara",
              "fact": "Ett förbipasserande följe såg färska stenras från sluttningen ovanför ursprungsplatsen och flyttade tillgången i säkerhet. Följet lämnade ansvaret till [opponent] och fortsatte därefter sin färd.",
              "problem": "Sluttningen ovanför ursprungsplatsen är fortfarande instabil. En omedelbar återkomst kan sätta tillgången i fara igen.",
              "opening": "Gruppen kan säkra ursprungsplatsen, ordna en skyddad ersättningsplats eller återställa funktionen på annat sätt.",
              "message": "De som hjälpte till har lämnat ett meddelande om faran och vart de förde tillgången.",
              "playFacets": [
                "cause:safety"
              ]
            }
          ]
        },
        {
          "key": "clue",
          "label": "Spårbild",
          "options": [
            {
              "id": "trail",
              "label": "Fysiska spår",
              "playFacets": [
                "clue:trail"
              ]
            },
            {
              "id": "witnesses",
              "label": "Motstridiga vittnen",
              "playFacets": [
                "clue:witnesses"
              ]
            },
            {
              "id": "effects",
              "label": "Följder av användning",
              "playFacets": [
                "clue:effects"
              ]
            },
            {
              "id": "message",
              "label": "Avsiktligt meddelande",
              "playFacets": [
                "clue:message"
              ]
            }
          ]
        },
        {
          "key": "place",
          "label": "Målplats",
          "options": [
            {
              "id": "cutoff",
              "label": "Avskuren plats",
              "site": "[site.source]",
              "fact": "[site.source] ligger på andra sidan en ravin. Bron rasade efter förflyttningen.",
              "obstacle": "Den kvarvarande linbanan är avsedd för små laster. Större eller tyngre transporter kräver en annan lösning.",
              "affordances": "En gammal stig går runt ravinen. Vid brofästet finns rep, virke och ett fungerande vinschhjul.",
              "bargain": "reparera linbanan vid [site.source]",
              "actor": "[opponent]",
              "playFacets": [
                "place:cutoff"
              ],
              "siteCapabilities": [
                "land"
              ]
            },
            {
              "id": "moving",
              "label": "Plats som förflyttar sig",
              "site": "[site.source]",
              "fact": "[site.source] förflyttar sig under dagen och stannar för natten vid kända rastplatser.",
              "obstacle": "Gruppen behöver hinna ikapp eller förutse var följet kan mötas. Att följa gamla hjulspår räcker inte hela vägen.",
              "affordances": "En kortare ridstig följer leden. Vattenstället och färjeläget kan användas för ett möte.",
              "bargain": "reparera en av följets lastkärror",
              "actor": "[opponent]",
              "playFacets": [
                "place:moving"
              ],
              "siteCapabilities": [
                "mobile"
              ]
            },
            {
              "id": "guarded",
              "label": "Bevakad plats",
              "site": "[site.source]",
              "fact": "[site.source] har en bevakad ingång, en lastlucka och ett ofärdigt parti av inhägnaden.",
              "obstacle": "Vakterna släpper bara in resenärer med godtagbart ärende och har fått en beskrivning av tillgången.",
              "affordances": "Lastarbetet vid [site.source] ger ett möjligt ärende. Lastluckan och inhägnaden erbjuder andra sätt att nå insidan.",
              "bargain": "reparera lasttaljan vid [site.source]",
              "actor": "[opponent]",
              "playFacets": [
                "place:guarded"
              ],
              "siteCapabilities": [
                "land",
                "work",
                "storage"
              ]
            },
            {
              "id": "hazard",
              "label": "Öppen men farlig plats",
              "site": "[site.source]",
              "fact": "[site.source] är tillgänglig men ligger på instabil mark. Tyngd och vibrationer kan få underlaget att ge vika.",
              "obstacle": "Tyngd och vibrationer kan få golvet att ge vika. Den kortaste vägen in är riskabel.",
              "affordances": "Det finns virke att staga med, en liten roddbåt och ett lastspel som kan nås från stabil mark.",
              "bargain": "säkra lastspelet vid [site.source]",
              "actor": "[opponent]",
              "playFacets": [
                "place:hazard"
              ],
              "siteCapabilities": [
                "land",
                "water"
              ]
            }
          ]
        },
        {
          "key": "contact",
          "label": "Nyckelaktörens intresse",
          "options": [
            {
              "id": "trade",
              "label": "Vill ha ett byte",
              "playFacets": [
                "contact:trade"
              ]
            },
            {
              "id": "help",
              "label": "Behöver hjälp",
              "playFacets": [
                "contact:help"
              ]
            },
            {
              "id": "need",
              "label": "Behöver tillgången själv",
              "playFacets": [
                "contact:need",
                "same_secondary_need"
              ]
            },
            {
              "id": "authority",
              "label": "Saknar mandat",
              "playFacets": [
                "contact:authority",
                "same_permission_issue"
              ]
            }
          ]
        },
        {
          "key": "complication",
          "label": "Återställandets svårighet",
          "options": [
            {
              "id": "transport",
              "label": "Svår transport",
              "playFacets": [
                "complication:transport"
              ]
            },
            {
              "id": "shared",
              "label": "Flera berättigade behövande",
              "playFacets": [
                "complication:shared",
                "same_secondary_need"
              ]
            },
            {
              "id": "route",
              "label": "Spärrad hemväg",
              "playFacets": [
                "complication:route"
              ]
            },
            {
              "id": "restore",
              "label": "Mer krävs för funktionen",
              "playFacets": [
                "complication:restore"
              ]
            }
          ]
        },
        {
          "key": "clock",
          "label": "Förlopp utan ingripande",
          "options": [
            {
              "id": "transfer",
              "label": "Ny förflyttning",
              "playFacets": [
                "clock:transfer"
              ]
            },
            {
              "id": "home",
              "label": "Läget hemma försämras",
              "playFacets": [
                "clock:home"
              ]
            },
            {
              "id": "rival",
              "label": "En rival hinner fram",
              "playFacets": [
                "clock:rival"
              ]
            },
            {
              "id": "control",
              "label": "Kontakten förlorar inflytandet",
              "playFacets": [
                "clock:control"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "defense",
      "label": "Försvara det som behövs",
      "start": "Ett aktivt angrepp hotar något som ännu fungerar.",
      "goal": "Håll de utsattas skydd eller verksamhet fungerande genom angreppet.",
      "axes": [
        {
          "key": "target",
          "label": "Funktionen som försvaras",
          "options": [
            {
              "id": "refuge",
              "label": "Tillflykten",
              "ref": "tillflykten",
              "function": "de skyddssökande har en säker tillflykt fram till gryningen",
              "core": "skyddsrummet",
              "a": "sovdelen",
              "b": "utgången",
              "support": "vattenvägen",
              "ongoing": "De skyddssökande behöver kunna stanna under tak hela natten.",
              "demand": "den som ledde de skyddssökande hit",
              "damage": "En tömd tillflykt skyddar ingen, även om själva byggnaden står kvar.",
              "continuous": true,
              "playFacets": [
                "target:refuge"
              ],
              "placeCapabilities": [
                "shelter",
                "water"
              ]
            },
            {
              "id": "stock",
              "label": "Proviantförrådet",
              "ref": "proviantförrådet",
              "function": "den avtalade provianten finns kvar och kan fördelas vid gryningen",
              "core": "torrmagasinet",
              "a": "lagret",
              "b": "utlastningsplatsen",
              "support": "leveransvägen",
              "ongoing": "Lastarna behöver fortsätta packa och hämta säckar under hela natten, annars blir färden utan proviant.",
              "demand": "den som bestämmer över förrådet",
              "damage": "Proviant som bränns, förgiftas eller tas av angriparen räknas som förlorad.",
              "continuous": false,
              "playFacets": [
                "target:stock"
              ],
              "placeCapabilities": [
                "storage"
              ]
            },
            {
              "id": "passage",
              "label": "Passagen",
              "ref": "passagen",
              "function": "den väntande färden kan passera vid gryningen",
              "core": "gångbanan",
              "a": "det yttre brofästet",
              "b": "stängningsverket",
              "support": "tillfartsvägen",
              "ongoing": "Små sällskap behöver passera även före gryningen. Att stänga hela passagen lämnar dem kvar utanför skyddet.",
              "demand": "den som kan manövrera stängningsverket",
              "damage": "Att lämna en hel men obrukbar passage uppfyller inte gruppens uppdrag.",
              "continuous": false,
              "playFacets": [
                "target:passage"
              ],
              "placeCapabilities": [
                "controlledPassage"
              ]
            },
            {
              "id": "evacuation",
              "label": "Evakueringen",
              "ref": "evakueringen",
              "function": "den sista gruppen civila når säker mark före gryningen",
              "core": "färjeläget",
              "a": "uppsamlingsplatsen",
              "b": "bryggan",
              "support": "farleden",
              "ongoing": "Färjan behöver fortsätta ta ombord och föra över människor under natten.",
              "demand": "den som kan föra färjan säkert",
              "damage": "En räddad brygga hjälper inte de civila om avgångarna har upphört.",
              "continuous": true,
              "playFacets": [
                "target:evacuation"
              ],
              "placeCapabilities": [
                "embarkation",
                "water"
              ]
            }
          ]
        },
        {
          "key": "intent",
          "label": "Angriparens avsikt",
          "options": [
            {
              "id": "capture",
              "label": "Ta kontroll",
              "purpose": "ta kontroll över {ref}",
              "leader": "[opponent]",
              "enemy": "[group.hostile.name]",
              "reason": "[group.hostile.possessive] kärror har blivit stående i området. [opponent] vill reservera {core} för det egna följet och stänga ute andra.",
              "finish": "Angriparen försöker bemanna {core} och tvinga försvararna därifrån.",
              "leverage": "Erbjud [opponent] bevakad tillgång till {core} efter gryningen, mot att eskorten drar sig tillbaka nu.",
              "playFacets": [
                "intent:capture"
              ],
              "groupType": "transport"
            },
            {
              "id": "destroy",
              "label": "Förstöra funktionen",
              "purpose": "sätta {core} ur funktion",
              "leader": "[opponent]",
              "enemy": "[group.hostile.name]",
              "reason": "[opponent] har fått order att hindra en rival från att använda {core} efter gryningen. De som redan finns där betraktas som hinder för uppdraget.",
              "finish": "Angriparen lämnar först när den viktiga funktionen är utslagen.",
              "leverage": "Håll [opponent]s folk borta från {core} och flytta undan det som kan bäras från platsen innan de når fram.",
              "playFacets": [
                "intent:destroy"
              ],
              "groupType": "armed"
            },
            {
              "id": "isolate",
              "label": "Skära av stödet",
              "purpose": "skära av {support} och göra verksamheten ohållbar",
              "leader": "[opponent]",
              "enemy": "[group.hostile.name]",
              "reason": "[opponent] kräver betalning för en gammal skuld och tänker hålla {support} stängd tills någon betalar. De som behöver platsen har inte själva tagit lånet.",
              "finish": "Angriparen försöker hålla stödet borta tills försvararna måste ge upp.",
              "leverage": "Be [opponent] visa skuldbrevet. Erbjud en bestämd första betalning mot att provleveransen släpps förbi, eller sök upp den som faktiskt står som låntagare.",
              "playFacets": [
                "intent:isolate"
              ],
              "groupType": "armed"
            },
            {
              "id": "surrender",
              "label": "Tvinga fram en utlämning",
              "purpose": "tvinga försvararna att lämna ut {demand}",
              "leader": "[opponent]",
              "enemy": "[group.hostile.name]",
              "reason": "[opponent] påstår att {demand} har smitit från en tullavgift. Avgiften är redan betald; en av [person.opponent.possessive] egna följeslagare förde kassaboken den dagen.",
              "finish": "Angriparen använder skador på funktionen för att framtvinga utlämningen.",
              "leverage": "Låt {demand} berätta när avgiften betalades. Försök få fram kassaboken eller tala med den som tog emot pengarna, samtidigt som personen hålls skyddad.",
              "playFacets": [
                "intent:surrender"
              ],
              "groupType": "armed"
            }
          ]
        },
        {
          "key": "method",
          "label": "Angreppssätt",
          "options": [
            {
              "id": "assault",
              "label": "Öppet anfall",
              "sign": "Beväpnade förtrupper provar räckvidden till försvarslinjen.",
              "act": "En anfallsgrupp försöker med våld bryta igenom vid {core}.",
              "response": "Använd {barrier} för att stänga en väg till {core} och samla försvaret vid en bevakad öppning. Ett annat val är att slå mot förtruppen innan resten av styrkan hinner fram.",
              "hostile": true,
              "playFacets": [
                "method:assault"
              ]
            },
            {
              "id": "infiltration",
              "label": "Infiltration",
              "sign": "En falsk passersedel med en noggrann kopia av försvararnas igenkänningstecken har hittats i förfältet.",
              "act": "Infiltratörer tar sig in med dolda vapen och försöker slå ut vaktlaget vid {core}.",
              "response": "Jämför nyanländas passersedlar med vaktlagets egna och fråga vem som utfärdat dem. En misstänkt person kan följas under uppsikt för att se vem som möter upp.",
              "hostile": true,
              "playFacets": [
                "method:infiltration"
              ]
            },
            {
              "id": "sabotage",
              "label": "Sabotage",
              "sign": "Vaktlagets signalrep har skurits av och redskap har flyttats inför nattens angrepp.",
              "act": "Sabotörer angriper larm och skydd för att öppna vägen till {core}.",
              "response": "Knyt ihop det avskurna signalrepet och sätt en vakt där det skars av. Lägg tillbaka ett flyttat redskap och göm någon som kan se vem som återvänder efter det.",
              "hostile": true,
              "playFacets": [
                "method:sabotage"
              ]
            },
            {
              "id": "blockade",
              "label": "Väpnad blockad",
              "sign": "Beväpnade poster har rest spärrar och stoppat en provleverans.",
              "act": "Angriparen besätter tillfarterna, skjuter mot utbrytningsförsök och stoppar stödet till {ref}.",
              "response": "Pröva att föra en liten last genom {flank}. Gruppen kan också slå mot posten som stoppade provleveransen medan andra för lasten förbi.",
              "hostile": true,
              "playFacets": [
                "method:blockade"
              ]
            }
          ]
        },
        {
          "key": "layout",
          "label": "Platsens sårbarhet",
          "options": [
            {
              "id": "entries",
              "label": "Många ingångar",
              "problem": "Tre skilda infarter leder mot {core}; ingen vaktpost ser alla samtidigt.",
              "useful": "En central signalpunkt och lösa grindsektioner kan användas för att upptäcka eller styra framryckningen.",
              "flank": "en låg servicelucka bakom den tredje infarten",
              "nearby": "vattenrännan intill den tredje infarten",
              "barrier": "de lösa grindsektionerna",
              "playFacets": [
                "terrain:entries"
              ],
              "siteCapabilities": [
                "water"
              ]
            },
            {
              "id": "critical",
              "label": "En kritisk punkt",
              "problem": "Allt hänger på den smala förbindelsen mellan {a} och {b}.",
              "useful": "Bärlinor, virke och en arbetsplattform gör det möjligt att förstärka punkten eller bygga en tillfällig ersättning.",
              "flank": "arbetsplattformen under den kritiska förbindelsen",
              "nearby": "den gemensamma vattenledningen under förbindelsen",
              "barrier": "virket vid arbetsplattformen",
              "playFacets": [
                "terrain:critical"
              ],
              "siteCapabilities": [
                "water"
              ]
            },
            {
              "id": "split",
              "label": "Delade försvarsytor",
              "problem": "{a_cap} och {b} ligger så långt isär att samma reserv inte kan skydda båda omedelbart.",
              "useful": "En dold gångväg binder ytorna samman. Vid mynningen står två tomma lastkärror. Vakter som går den dolda vägen syns inte från den öppna gården.",
              "flank": "den dolda gångvägens bortre mynning",
              "nearby": "de boendes vattenförråd mellan försvarsytorna",
              "barrier": "de två tomma lastkärrorna",
              "playFacets": [
                "terrain:split"
              ],
              "siteCapabilities": []
            },
            {
              "id": "changing",
              "label": "Växlande framkomlighet",
              "problem": "Vatten stiger och sjunker i det låga förfältet. Samma väg är framkomlig till fots vid lågvatten och med båt vid högvatten.",
              "useful": "Gamla vattenmärken visar växlingarna. Det finns två flatbottnade båtar och högt liggande fästpunkter.",
              "flank": "en ränna som blir farbar när vattnet stiger",
              "nearby": "renvattenintaget vid det låga förfältet",
              "barrier": "de flatbottnade båtarna",
              "playFacets": [
                "terrain:changing"
              ],
              "siteCapabilities": [
                "water"
              ]
            }
          ]
        },
        {
          "key": "resources",
          "label": "Försvararnas resurser",
          "options": [
            {
              "id": "veterans",
              "label": "Få erfarna försvarare",
              "fact": "Tre erfarna försvarare kan hålla en punkt och lära andra en enkel uppgift, men de kan inte täcka hela området.",
              "decision": "Låt de tre erfarna hålla vägen till {core} medan gruppen bevakar sidovägen, eller låt var och en leda ett eget litet vaktlag.",
              "playFacets": [
                "resources:veterans"
              ]
            },
            {
              "id": "volunteers",
              "label": "Många ovana frivilliga",
              "fact": "Ett tjugotal frivilliga kan bära, vaka och bygga. De behöver tydliga uppgifter och fungerande samband för att hålla ihop under hot.",
              "decision": "Dela de frivilliga i bärare, vaktposter och ett lag som kan komma till undsättning. Bestäm ett enkelt larmtecken och vem som svarar på det.",
              "playFacets": [
                "resources:volunteers"
              ]
            },
            {
              "id": "materials",
              "label": "Gott om material",
              "fact": "Det finns rep, virke, redskap, presenningar och lastkärror men få personer som kan strida.",
              "decision": "Bygg en barrikad av lastkärror och virke vid {core}. Spänn ett rep med hängande redskap över en obevakad väg så att det hörs när någon tar sig förbi.",
              "playFacets": [
                "resources:materials"
              ]
            },
            {
              "id": "ally",
              "label": "Stark men opålitlig allierad",
              "fact": "[group.allied.subject] erbjuder hjälp med vapen och utrustning. [ally] vill ha ensam kontroll över den punkt som följet försvarar.",
              "decision": "Låt [group.allied.name] bevaka en bestämd infart men behåll egna vakter vid {core}. Kom överens om när följet ska lämna tillbaka sin post.",
              "playFacets": [
                "resources:ally"
              ]
            }
          ]
        },
        {
          "key": "constraint",
          "label": "Bindande hänsyn",
          "options": [
            {
              "id": "bystanders",
              "label": "Civila i förfältet",
              "fact": "Utanför det nuvarande skyddet finns civila som inte ingår i den verksamhet gruppen försvarar. Breda fällor och urskillningslösa angrepp kan träffa dem.",
              "decision": "Skicka en vägvisare till de civila och håll en vakt vid deras väg in. Vänta med fällor där de behöver passera tills de är förbi.",
              "requiresIntermittent": false,
              "playFacets": [
                "constraint:bystanders"
              ]
            },
            {
              "id": "inuse",
              "label": "Funktionen måste vara i bruk",
              "fact": "{ongoing}",
              "decision": "Förstärk en sida i taget. Låt arbetet vid {a} fortsätta medan {b} säkras och byt sedan sida.",
              "requiresIntermittent": true,
              "playFacets": [
                "constraint:inuse"
              ]
            },
            {
              "id": "collateral",
              "label": "En annan försörjning får inte skadas",
              "fact": "{nearby_cap} försörjer människor som står utanför konflikten. Den får inte offras som hinder eller vapen.",
              "decision": "Placera hindren så att {nearby} fortfarande går att nå. Sätt en vakt där i stället för att riva eller tömma den delen av platsen.",
              "requiresIntermittent": false,
              "playFacets": [
                "constraint:collateral"
              ]
            },
            {
              "id": "outpost",
              "label": "En utpost får inte överges",
              "fact": "Ett litet spaningslag befinner sig utanför den tänkta försvarslinjen. Deras återtåg behöver hållas möjligt även om huvudförsvaret flyttas.",
              "decision": "Skicka ett bud till spaningslaget och ange var de ska ta sig in. Håll ett par försvarare där tills laget har kommit tillbaka.",
              "requiresIntermittent": false,
              "playFacets": [
                "constraint:outpost"
              ]
            }
          ]
        },
        {
          "key": "event",
          "label": "Förändring under förloppet",
          "options": [
            {
              "id": "early",
              "label": "Angreppet kommer tidigare",
              "warning": "Förtruppen rör sig snabbare än väntat.",
              "change": "Angreppet börjar innan den sista förberedelsen är klar. Gruppen behöver välja vad som ska färdigställas först.",
              "end": "Angriparen försöker utnyttja den ofärdiga delen av försvaret.",
              "playFacets": [
                "event:early"
              ]
            },
            {
              "id": "flank",
              "label": "En ny angreppsväg",
              "warning": "Spår upptäcks vid {flank}.",
              "change": "Angriparen börjar använda {flank}. Den gamla försvarslinjen täcker inte längre alla vägar.",
              "end": "Angriparen pressar från den nya vägen samtidigt som det ursprungliga hotet består.",
              "playFacets": [
                "event:flank"
              ]
            },
            {
              "id": "support",
              "label": "Utlovad hjälp skärs av",
              "warning": "Budet från det hjälpfölje som väntas före gryningen uteblir.",
              "change": "Ett senare bud bekräftar att den väntade yttre hjälpen inte kan komma i tid. Resurserna på plats finns kvar.",
              "end": "Försvararna behöver hålla ut med det de har eller själva öppna en väg till hjälpen.",
              "playFacets": [
                "event:support"
              ]
            },
            {
              "id": "arrivals",
              "label": "Fler söker skydd",
              "warning": "En ny grupp civila syns vid den yttre vägen.",
              "change": "Gruppen når fram mitt under hotet. Nya människor, last och frågor om tillträde förändrar bevakningen.",
              "end": "Angriparen försöker dra nytta av den ökade trängseln och de ändrade vaktuppgifterna.",
              "playFacets": [
                "event:arrivals"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "spread",
      "label": "Bryt en spridning",
      "start": "En skadlig påverkan sprids genom flera förbindelser.",
      "goal": "Skydda den plats som ännu inte drabbats och bevara nödvändig försörjning.",
      "axes": [
        {
          "key": "effect",
          "label": "Påverkans verkan",
          "options": [
            {
              "id": "sleep",
              "label": "Trollsömn",
              "symptom": "människor faller i en sömn som inte bryts av vanliga väckningsförsök",
              "consequence": "De drabbade behöver skyddas och kan inte sköta sina vanliga uppgifter.",
              "playFacets": [
                "effect:sleep"
              ]
            },
            {
              "id": "memory",
              "label": "Förlorade vägminnen",
              "symptom": "människor glömmer färdvägar de tidigare kände väl",
              "consequence": "Vägvisare och tidigare vittnen kan inte längre lita på sina minnen av färden.",
              "playFacets": [
                "effect:memory"
              ]
            },
            {
              "id": "territory",
              "label": "Farlig revirhävdelse",
              "symptom": "människor bevakar en avgränsad plats och driver bort andra med våld",
              "consequence": "Vanliga möten och tillträden blir farliga; de drabbade har fortfarande egna behov och kan tala.",
              "playFacets": [
                "effect:territory"
              ]
            },
            {
              "id": "decay",
              "label": "Material som luckras upp",
              "symptom": "trä och läder förlorar sin hållfasthet utan synlig brand eller väta",
              "consequence": "Broar, bärremmar och hus kan bli farliga innan någon hunnit ersätta dem.",
              "playFacets": [
                "effect:decay"
              ]
            }
          ]
        },
        {
          "key": "carrier",
          "label": "Spridningsbärare",
          "options": [
            {
              "id": "water",
              "label": "Vatten",
              "transfer": "vatten från en påverkad plats leds vidare",
              "nodes": [
                "[site.origin]",
                "[site.entry]",
                "[site.east]",
                "[site.west]",
                "[site.source]"
              ],
              "actor": "[opponent]",
              "records": "[object.records.definite]",
              "source": "[object.cause.subject] har hamnat i [site.origin]. Förbannelsen följer vattnet genom de öppna ledningarna.",
              "source_action": "Stäng intaget från [site.origin] och ta reda på hur [object.cause.definite] kan lyftas ur. Redan fyllda behållare måste fortfarande skiljas från rent vatten.",
              "supply_goal": "byn får dricksvatten",
              "safety_goal": "släckvatten når dem som bekämpar bränderna vid byns förråd",
              "essential": "dricksvattnet",
              "safety": "släckvattnet mot de markbränder som närmar sig byns förråd",
              "bad_cure": "spolar ledningarna med mer vatten från den påverkade källan",
              "inspect": "Följ ledningarna och notera vilka ventiler som är öppna. Jämför med uppgifterna i [object.records.definite].",
              "jump": "en nödledning från källan öppnas direkt till [site.source]",
              "properties": {
                "carriesSupplies": true,
                "carriesPeople": false,
                "carriesRelief": false,
                "providesSafety": true
              },
              "playFacets": [
                "carrier:water"
              ],
              "siteCapabilities": [
                "waterwork"
              ],
              "causeCapabilities": [
                "damaged",
                "rune",
                "submersible"
              ]
            },
            {
              "id": "objects",
              "label": "Föremål som byter ägare",
              "transfer": "påverkade föremål lämnas vidare mellan mottagare",
              "nodes": [
                "[site.origin]",
                "[site.entry]",
                "[site.east]",
                "[site.west]",
                "[site.source]"
              ],
              "actor": "[opponent]",
              "records": "[object.records.definite]",
              "source": "[object.cause.subject] bär på en förbannelse. När märkta kollin öppnas tillsammans med andra varor förs märket vidare till deras packning.",
              "source_action": "Skilj ut kollin som bär [object.cause.definite]. Hindra att de öppnas bland andra varor och följ försändelserna i [object.records.definite].",
              "supply_goal": "mat och redskap når byn",
              "safety_goal": "virket till skyddsvallen kommer fram före vårfloden",
              "essential": "mat- och redskapsleveranserna",
              "safety": "leveranser av virke till vallen mot vårfloden",
              "relief": "Ett parti rena skyddsamuletter väntas med nästa leverans och kan lindra påverkan hos redan drabbade.",
              "bad_cure": "samlar föremålen för gemensam rengöring och skickar sedan vidare dem innan reningen visat sig fungera",
              "inspect": "Leta efter samma märke på flera kollin. Följ försändelserna bakåt i [object.records.definite].",
              "jump": "en stor direktleverans går från [site.origin] till [site.source]",
              "properties": {
                "carriesSupplies": true,
                "carriesPeople": false,
                "carriesRelief": true,
                "providesSafety": true
              },
              "playFacets": [
                "carrier:objects"
              ],
              "siteCapabilities": [
                "storage"
              ],
              "causeCapabilities": [
                "damaged",
                "mark",
                "transferable"
              ]
            },
            {
              "id": "travelers",
              "label": "Resande varelser",
              "transfer": "en påverkad resande kommer till en ny rastplats, gående eller buren",
              "nodes": [
                "[site.origin]",
                "[site.entry]",
                "[site.east]",
                "[site.west]",
                "[site.source]"
              ],
              "actor": "[opponent]",
              "records": "[object.records.definite]",
              "source": "Några resande har vilat intill [object.cause.definite] vid [site.origin]. De bär med sig förbannelsen och lämnar den efter sig där de slår läger.",
              "source_action": "Hindra fler från att slå läger intill [object.cause.definite]. Ordna en separat rastplats för dem som redan är påverkade och pröva hur verkan kan brytas.",
              "supply_goal": "bärarlagen kan lämna mat till [site.source]",
              "safety_goal": "väktarna fortfarande kan varna för rovdjursflocken",
              "essential": "de bärarlag som förser [site.source] med mat",
              "safety": "väktarpatrullerna som varnar människor för en kringströvande rovdjursflock",
              "relief": "En runkunnig hjälpare är på väg och kan lindra påverkan hos redan drabbade.",
              "bad_cure": "samlar de drabbade vid samma rastplats och låter obeprövade hjälpare färdas vidare mellan grupperna",
              "inspect": "Fråga efter samma resande vid flera rastplatser och jämför med [object.records.definite]. Rita in de färdvägar som faktiskt har använts.",
              "jump": "ett gemensamt följe går direkt från [site.origin] till [site.source]",
              "properties": {
                "carriesSupplies": true,
                "carriesPeople": true,
                "carriesRelief": true,
                "providesSafety": true
              },
              "playFacets": [
                "carrier:travelers"
              ],
              "siteCapabilities": [
                "travel"
              ],
              "causeCapabilities": [
                "damaged",
                "rune",
                "stationary"
              ]
            },
            {
              "id": "sound",
              "label": "Återgiven tonföljd",
              "transfer": "den påverkade tonföljden återges vid nästa signalplats",
              "nodes": [
                "[site.origin]",
                "[site.entry]",
                "[site.east]",
                "[site.west]",
                "[site.source]"
              ],
              "actor": "[opponent]",
              "records": "[object.records.definite]",
              "source": "[object.cause.subject] sitter i klockan vid [site.origin] och förvränger signalen. Förbannelsen följer tonföljden när den återges vid nästa signalplats.",
              "source_action": "Ta [object.cause.definite] ur bruk. Varna de andra signalplatserna med bud eller ljus så att de slutar återge tonföljden.",
              "supply_goal": "varningarna når fram",
              "safety_goal": "rasvarningarna fortfarande når de utsatta boplatserna",
              "essential": "varningssignalerna",
              "safety": "de varningar som får människor att lämna rasutsatta platser",
              "bad_cure": "ringer fler torn med samma tonföljd för att varna för förbannelsen",
              "inspect": "Jämför tonföljder och tider i [object.records.definite]. Skicka varningar med bud eller ljus medan signalen undersöks.",
              "jump": "alla torn ska återge den gamla tonföljden vid en gemensam signal, även direkt till byns klocka",
              "properties": {
                "carriesSupplies": false,
                "carriesPeople": false,
                "carriesRelief": false,
                "providesSafety": true
              },
              "playFacets": [
                "carrier:sound"
              ],
              "siteCapabilities": [
                "signal"
              ],
              "causeCapabilities": [
                "damaged",
                "resonant"
              ]
            }
          ]
        },
        {
          "key": "network",
          "label": "Förbindelsernas struktur",
          "options": [
            {
              "id": "hub",
              "label": "Central knutpunkt",
              "edges": [
                [
                  0,
                  1
                ],
                [
                  1,
                  2
                ],
                [
                  1,
                  3
                ],
                [
                  1,
                  4
                ]
              ],
              "lesson": "Flera grenar är beroende av samma knutpunkt. Ett ingripande där kan få stor verkan och stora följder för den normala användningen.",
              "playFacets": [
                "network:hub"
              ]
            },
            {
              "id": "chain",
              "label": "Kedja av platser",
              "edges": [
                [
                  0,
                  1
                ],
                [
                  1,
                  2
                ],
                [
                  2,
                  3
                ],
                [
                  3,
                  4
                ]
              ],
              "lesson": "Påverkan når platserna i följd. En fördröjning kan ge tid, men redan passerade led behöver undersökas.",
              "playFacets": [
                "network:chain"
              ]
            },
            {
              "id": "branches",
              "label": "Två spridningsgrenar",
              "edges": [
                [
                  0,
                  1
                ],
                [
                  0,
                  2
                ],
                [
                  1,
                  3
                ],
                [
                  2,
                  4
                ],
                [
                  3,
                  4
                ]
              ],
              "lesson": "Två skilda vägar når den skyddade platsen. Att bara bryta den synligaste grenen lämnar den andra öppen.",
              "playFacets": [
                "network:branches"
              ]
            },
            {
              "id": "cycle",
              "label": "Återkommande kretslopp",
              "edges": [
                [
                  0,
                  1
                ],
                [
                  1,
                  2
                ],
                [
                  2,
                  3
                ],
                [
                  3,
                  1
                ],
                [
                  3,
                  4
                ]
              ],
              "lesson": "En rensad plats kan påverkas igen från kretsloppet. Att stänga den ursprungliga källan tar inte bort det som redan cirkulerar.",
              "playFacets": [
                "network:cycle"
              ]
            }
          ]
        },
        {
          "key": "discovery",
          "label": "Hur påverkan upptäcks",
          "options": [
            {
              "id": "immediate",
              "label": "Syns direkt",
              "clue": "Vid {first} märks redan att {symptom}. De första rapporterna följer den senaste användningen av förbindelserna.",
              "decision": "Jämför drabbade och ännu opåverkade platser före nästa användning.",
              "playFacets": [
                "discovery:immediate"
              ]
            },
            {
              "id": "delayed",
              "label": "Fördröjda tecken",
              "clue": "Vid {first} märks att {symptom}, men rapporterna gäller gårdagens användning. Dagens spridning kan redan ha gått längre än de synliga tecknen.",
              "decision": "Spåra kontakter före symtomen och räkna med påverkade platser som ännu ser säkra ut.",
              "playFacets": [
                "discovery:delayed"
              ]
            },
            {
              "id": "condition",
              "label": "Märks under ett särskilt villkor",
              "clue": "Vid {first} har man upptäckt att en silvertråd mörknar vid det påverkade flödet. Först då kopplades fallen där {symptom} till förbindelserna.",
              "decision": "Ta med silvertråden till nästa plats och se var den mörknar. Anteckna vad som kommit dit sedan det senaste säkra tillfället.",
              "playFacets": [
                "discovery:condition"
              ]
            },
            {
              "id": "false_source",
              "label": "Verkar ha fel källa",
              "clue": "De första anmälda fallen där {symptom} finns vid {first}. Den platsen pekas ut som källan, men förbindelserna för även dit påverkan utifrån.",
              "decision": "Undersök även vad som kommer in till den misstänkta platsen och följ påverkan uppströms.",
              "playFacets": [
                "discovery:false_source"
              ]
            }
          ]
        },
        {
          "key": "actor",
          "label": "Vem som håller spridningsvägen igång",
          "options": [
            {
              "id": "unaware",
              "label": "Ovetande användare",
              "fact": "{actor_cap} vet inte vad som orsakar fallen. I {records} finns tider och namn som kan visa sambandet.",
              "decision": "Visa {actor} vilka tider och platser som hänger ihop. Be personen hjälpa till att spåra det som redan gått vidare.",
              "playFacets": [
                "actor:unaware"
              ]
            },
            {
              "id": "dependent",
              "label": "Saknar alternativ",
              "fact": "{actor_cap} känner till risken men vågar inte stoppa {essential}. De som väntar i byn har ännu ingen ersättning.",
              "decision": "Låt {actor} visa vilka mottagare som väntar. Ordna en separat överlämning från en ännu opåverkad plats innan den vanliga vägen stängs.",
              "playFacets": [
                "actor:dependent"
              ]
            },
            {
              "id": "profit",
              "label": "Tjänar på beroendet",
              "fact": "{actor_cap} hyr ut skyddsamuletter som bara hjälper tillfälligt. Personen håller {records} undan gruppen för att hindra att spridningen spåras och inkomsten försvinner.",
              "decision": "Be tidigare kunder berätta när amuletterna slutade hjälpa. Kräv att få läsa {records}, eller sök upp mottagarna och följ samma leveranser och besök därifrån.",
              "playFacets": [
                "actor:profit"
              ]
            },
            {
              "id": "wrong_cure",
              "label": "Förvärrar med sina botförsök",
              "fact": "{actor_cap} {bad_cure}. Personen tror att det hjälper och har skrivit upp försöken i {records}.",
              "decision": "Be {actor} pausa nästa försök. Jämför anteckningarna med när nya fall upptäcktes och följ det som skickades vidare efter förra försöket.",
              "playFacets": [
                "actor:wrong_cure"
              ]
            }
          ]
        },
        {
          "key": "cost",
          "label": "Priset för isolering",
          "options": [
            {
              "id": "supply",
              "label": "Försörjningen bryts",
              "text": "Ett fullständigt stopp bryter också {essential} till den skyddade platsen. En säker ersättning eller en fungerande rening behövs för att hålla båda problemen under kontroll.",
              "requires": [
                "carriesSupplies"
              ],
              "playFacets": [
                "cost:supply"
              ]
            },
            {
              "id": "stranded",
              "label": "Människor blir strandsatta",
              "text": "Flera resande behöver lämna en rastplats där stranden håller på att rasa. Ett totalt färdförbud håller dem kvar där. Gruppen behöver skilja säker evakuering från fortsatt spridning.",
              "requires": [
                "carriesPeople"
              ],
              "playFacets": [
                "cost:stranded"
              ]
            },
            {
              "id": "cure",
              "label": "Hjälpen stoppas också",
              "text": "{relief} Hjälpen färdas på samma förbindelser som påverkan. Ett totalt stopp håller den borta. Separata mottagningar, kontrollerad överlämning eller en annan väg kan göra skillnad.",
              "requires": [
                "carriesRelief"
              ],
              "playFacets": [
                "cost:cure"
              ]
            },
            {
              "id": "safety",
              "label": "En plats förlorar sitt skydd",
              "text": "Ett totalt stopp hindrar också {safety}. Gruppen behöver ordna ett annat skydd innan den vägen stängs.",
              "requires": [
                "providesSafety"
              ],
              "playFacets": [
                "cost:safety"
              ]
            }
          ]
        },
        {
          "key": "pace",
          "label": "Spridningens förlopp",
          "options": [
            {
              "id": "steady",
              "label": "Jämn spridning",
              "hops": [
                1,
                1,
                1
              ],
              "hours": [
                4,
                8,
                12
              ],
              "future_edge": false,
              "playFacets": [
                "pace:steady"
              ]
            },
            {
              "id": "accelerating",
              "label": "Tilltagande spridning",
              "hops": [
                1,
                2,
                3
              ],
              "hours": [
                2,
                3,
                4
              ],
              "future_edge": false,
              "playFacets": [
                "pace:accelerating"
              ]
            },
            {
              "id": "pulses",
              "label": "Återkommande utbrott",
              "hops": [
                0,
                1,
                0,
                2
              ],
              "hours": [
                2,
                4,
                6,
                8
              ],
              "future_edge": false,
              "playFacets": [
                "pace:pulses"
              ]
            },
            {
              "id": "jump",
              "label": "Ett stort kommande språng",
              "hops": [
                1,
                1,
                1
              ],
              "hours": [
                4,
                8,
                12
              ],
              "future_edge": true,
              "playFacets": [
                "pace:jump"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "conflict",
      "label": "Samma tillgång behövs på två håll",
      "start": "Två verkliga behov gör anspråk på samma begränsade tillgång.",
      "goal": "Säkra det prioriterade behovet och avgör följderna för den andra parten.",
      "axes": [
        {
          "key": "resource",
          "label": "Tillgång",
          "options": [
            {
              "id": "water",
              "label": "Dricksvatten",
              "unit": "hinkar vatten",
              "ref": "[object.stock.definite]",
              "reusable": false,
              "a": "[group.first.name]",
              "b": "[group.second.name]",
              "need_a": "klara dygnets vattenbehov",
              "need_b": "hålla verkstadens kylning i gång",
              "work": "bygga och underhålla vattenuttaget",
              "operation": "sköta pumpen och ventilerna",
              "hidden": "en tillsluten reservcistern",
              "blocked": "en avskuren cistern bakom ett stenras",
              "waste": "en läckande ledning",
              "substitute": "ett äldre vattenuttag vid [site.reserve], där [opponent] kan ansluta en reservpump",
              "inventory": "[object.records.definite]",
              "share_action": "Mät upp vattnet i märkta kärl medan en företrädare för varje grupp ser på. Håll verkstadens använda vatten skilt från dricksvattnet.",
              "repair_action": "Stäng den läckande ledningen, samla upp det som rinner ut och laga skarven innan mer vatten tappas upp.",
              "alternative_action": "Be [opponent] ansluta reservpumpen vid [site.reserve]. Genomför flytten och kontrollera att verkstadens kylning fungerar med det nya uttaget.",
              "harm": "Verkstadsfolket vill släppa tillbaka sitt använda vatten i samma behållare. Utan separat avledning förstör det hushållens möjlighet att använda återstoden.",
              "playFacets": [
                "resource:water"
              ],
              "stockKind": "stock-water",
              "stockCapabilities": [
                "stored",
                "countable"
              ],
              "placeCapabilities": [
                "waterwork"
              ],
              "aGroupKind": "community",
              "bGroupKind": "community",
              "alternateCaps": [
                "waterwork"
              ]
            },
            {
              "id": "shelter",
              "label": "Säker tillflykt",
              "unit": "platser under tak",
              "ref": "[object.stock.definite]",
              "reusable": true,
              "a": "[group.first.name]",
              "b": "[group.second.name]",
              "need_a": "vila på säker mark",
              "need_b": "skydda både följet och lastdjuren",
              "work": "resa och underhålla skyddet",
              "operation": "öppna och säkra tillträdet",
              "hidden": "en avskild sovdel som inte har redovisats",
              "blocked": "ett skyddsrum bakom en igenrasad ingång",
              "waste": "ett skadat tak som gör en del av ytan osäker",
              "substitute": "en torr grotta vid [site.reserve] som behöver ett ordnat vaktlag",
              "inventory": "[object.records.definite]",
              "share_action": "Markera vilka platser var och en får och sätt upp en skiljevägg där djuren ska stå.",
              "repair_action": "Staga upp den skadade takdelen och täck hålet innan ytterligare sovplatser blir blöta eller osäkra.",
              "alternative_action": "Låt [witness] undersöka grottan vid [site.reserve] tillsammans med ett vaktlag. Ordna vaktpass och för dit den andra gruppen och lastdjuren.",
              "harm": "Lastdjuren måste hållas åtskilda från de sovande familjerna. Utan skiljevägg eller olika användningstider blir en gemensam tillflykt farlig.",
              "playFacets": [
                "resource:shelter"
              ],
              "stockKind": "stock-shelter",
              "stockCapabilities": [
                "stored",
                "countable"
              ],
              "placeCapabilities": [
                "shelter"
              ],
              "aGroupKind": "community",
              "bGroupKind": "community",
              "alternateCaps": [
                "naturalShelter"
              ]
            },
            {
              "id": "cure",
              "label": "Medel mot stensjukan",
              "unit": "flaskor motmedel",
              "ref": "[object.stock.definite]",
              "reusable": false,
              "a": "[group.first.name]",
              "b": "[group.second.name]",
              "need_a": "hejda den magiska förstelningen",
              "need_b": "hejda samma förstelning bland gruvarbetarna",
              "work": "framställa och förvara motmedlet",
              "operation": "hantera förrådets förseglade kärl",
              "hidden": "ett förseglat reservkärl",
              "blocked": "ett förrådsrum vars lås har fastnat",
              "waste": "sprickor i kärlens skyddande sigill",
              "substitute": "en skyddsrit som [witness] kan utföra vid [site.reserve]",
              "inventory": "[object.records.definite]",
              "share_action": "Räkna flaskorna inför båda grupperna. Använd skilda kärl när gruvlagets tillsats blandas i, så att byns del förblir orörd.",
              "repair_action": "Be den som bryggde motmedlet visa hur kärlen kan förseglas på nytt innan sigillen brister.",
              "alternative_action": "Låt [witness] genomföra skyddsriten vid [site.reserve]. För dit den andra gruppens drabbade och kontrollera att förstelningen verkligen har hejdats.",
              "harm": "Gruvlagets motmedel måste blandas med en tillsats för deras särskilda förbannelse. Delas samma kärl blir återstoden obrukbar för byns drabbade.",
              "playFacets": [
                "resource:cure"
              ],
              "stockKind": "stock-cure",
              "stockCapabilities": [
                "stored",
                "countable"
              ],
              "placeCapabilities": [
                "storage"
              ],
              "aGroupKind": "affected",
              "bGroupKind": "affected",
              "alternateCaps": [
                "runeSite"
              ]
            },
            {
              "id": "transport",
              "label": "Transportkapacitet",
              "unit": "platser för överfarten",
              "ref": "[object.stock.definite]",
              "reusable": true,
              "a": "[group.first.name]",
              "b": "[group.second.name]",
              "need_a": "nå andra stranden",
              "need_b": "föra fåren bort från översvämningen",
              "work": "laga och bemanna färjan",
              "operation": "föra färjan säkert genom strömmen",
              "hidden": "en undanhållen reservpråm",
              "blocked": "en reservpråm som sitter fast bakom en blockerad brygga",
              "waste": "ett läckande sidoparti som gör flera platser oanvändbara",
              "substitute": "vadstället vid [site.reserve], där en ledlina behöver spännas",
              "inventory": "[object.records.definite]",
              "share_action": "Skriv upp vilka som reser på varje tur och håll fåren i en avgränsad del av färjan.",
              "repair_action": "Ös ur färjan och täta det läckande sidopartiet innan fler går ombord.",
              "alternative_action": "Spänn en ledlina vid [site.reserve]. Låt [opponent] pröva övergången och för sedan över den andra gruppen och fåren.",
              "harm": "Fåren kan inte gå lösa bland de resande. Utan avgränsning eller olika turer blir det farligt att använda alla platser samtidigt.",
              "playFacets": [
                "resource:transport"
              ],
              "stockKind": "stock-transport",
              "stockCapabilities": [
                "stored",
                "countable"
              ],
              "placeCapabilities": [
                "embarkation"
              ],
              "aGroupKind": "community",
              "bGroupKind": "community",
              "alternateCaps": [
                "shallowCrossing"
              ]
            }
          ]
        },
        {
          "key": "need",
          "label": "Behovens förhållande",
          "options": [
            {
              "id": "same_time",
              "label": "Båda behöver tillgången nu",
              "decision": "Räkna {unit} tillsammans med båda grupperna. Bestäm öppet vem som får de första sex och vad den andra gruppen ska få i gengäld.",
              "playFacets": [
                "need:same_time"
              ]
            },
            {
              "id": "different_time",
              "label": "Behoven gäller olika tider",
              "decision": "Skriv ned vilken grupp som får börja och vad som ska finnas kvar när nästa grupp tar vid. Låt båda grupperna bevittna överlämningen.",
              "playFacets": [
                "need:different_time"
              ]
            },
            {
              "id": "alternative",
              "label": "En part har en svår ersättning",
              "decision": "{alternative_action}",
              "playFacets": [
                "need:alternative"
              ]
            },
            {
              "id": "harm",
              "label": "Användningarna skadar varandra",
              "decision": "{share_action}",
              "playFacets": [
                "need:harm"
              ]
            }
          ]
        },
        {
          "key": "right",
          "label": "Anspråkens grund",
          "options": [
            {
              "id": "property",
              "label": "Ägande mot nödrätt",
              "text": "{b_cap} äger {ref}. {a_cap} behöver hjälp nu och kräver att få använda en del trots att den tillhör andra.",
              "playFacets": [
                "right:property"
              ]
            },
            {
              "id": "promise",
              "label": "Löfte mot sedvana",
              "text": "{a_cap} har fått löfte om att få använda {ref}. {b_cap} har i flera år räknat med att få fortsätta använda samma plats eller förråd.",
              "playFacets": [
                "right:promise"
              ]
            },
            {
              "id": "work",
              "label": "Arbete mot rådets beslut",
              "text": "{a_cap} har ordnat och bekostat arbetet med att {work}. {b_cap} har ett giltigt rådsbeslut som ger dem förtur.",
              "playFacets": [
                "right:work"
              ]
            },
            {
              "id": "protection",
              "label": "Skyddsansvar mot självbestämmande",
              "text": "Ett äldre skyddsavtal ger {a} företräde genom deras utsedda företrädare. {b_cap} kräver inflytande över en resurs som även deras säkerhet beror på.",
              "playFacets": [
                "right:protection"
              ]
            }
          ]
        },
        {
          "key": "scarcity",
          "label": "Tillgångens begränsning",
          "options": [
            {
              "id": "real",
              "label": "Fast begränsad tillgång",
              "available": 8,
              "after_repair": 8,
              "fact": "Här finns bara åtta {unit}. Det finns ingen reserv, och mer hinner inte ordnas här före solnedgången.",
              "action": "Be varje grupp peka ut vilka som kan vänta och vilka som inte kan det. Skriv ned vilka som blir utan och låt deras företrädare höra förslaget innan något delas ut.",
              "playFacets": [
                "scarcity:real"
              ]
            },
            {
              "id": "hidden",
              "label": "Undanhållen tillgång",
              "available": 8,
              "after_repair": 14,
              "fact": "Åtta {unit} redovisas. Ytterligare sex finns i {hidden}; den tidigare skötaren har hållit reservens plats hemlig.",
              "action": "Jämför {inventory} med det som faktiskt går att använda. Sök upp den tidigare skötaren och fråga efter {hidden}; låt båda grupperna räkna även den delen.",
              "playFacets": [
                "scarcity:hidden"
              ]
            },
            {
              "id": "blocked",
              "label": "Förstörd åtkomst",
              "available": 8,
              "after_repair": 14,
              "fact": "Åtta {unit} går att använda. Sex till finns i {blocked}. Båda parter känner till dem men kommer inte åt dem.",
              "action": "Ta med företrädare för båda grupperna till {blocked}. Kom överens om vem som arbetar och hur det som räddas ska fördelas innan hindret röjs.",
              "playFacets": [
                "scarcity:blocked"
              ]
            },
            {
              "id": "waste",
              "label": "Pågående förlust",
              "available": 8,
              "after_repair": 14,
              "fact": "Av fjorton {unit} riskerar sex att gå förlorade före solnedgången på grund av {waste}. Åtta går säkert att använda nu.",
              "action": "{repair_action}",
              "playFacets": [
                "scarcity:waste"
              ]
            }
          ]
        },
        {
          "key": "power",
          "label": "Maktfördelning",
          "options": [
            {
              "id": "force",
              "label": "Första gruppen har våldsmakten",
              "text": "{a_cap} har ett beväpnat följe som kan ta kontroll över resursen. {b_cap} kan inte vinna en öppen strid men har allierade som kommer att reagera.",
              "decision": "Låt de beväpnade stå åt sidan medan grupperna räknar tillsammans. Ett beslag är möjligt, men den som ger ordern får också svara för vad som händer dem som blir utan.",
              "playFacets": [
                "power:force"
              ]
            },
            {
              "id": "operation",
              "label": "Andra gruppen har nödvändig kunskap",
              "text": "{b_cap} är de enda på plats som kan {operation}. Ett beslag av själva resursen ger därför inte omedelbart fungerande användning.",
              "decision": "Be {b} visa hur de gör för att {operation}. Erbjud en bestämd andel eller hjälp med nästa arbete mot att de hjälper också den andra gruppen.",
              "playFacets": [
                "power:operation"
              ]
            },
            {
              "id": "veto",
              "label": "Båda kan stoppa användningen",
              "text": "{a_cap} har tillträdet till resursen; {b} har kunskapen som behövs för att {operation}. Var och en kan hindra den andra från att få full nytta.",
              "decision": "Låt en företrädare för varje grupp följa samma överlämning: den ena släpper fram folk medan den andra visar hur {ref} ska användas.",
              "playFacets": [
                "power:veto"
              ]
            },
            {
              "id": "third",
              "label": "En tredje part styr åtkomsten",
              "text": "[witness] har vakter vid {ref}. [witness] släpper inte fram någon innan personen vet vem som ska få vad och hur överlämningen ska gå till.",
              "decision": "Visa [witness] en lista med mottagare, mängder och underskrifter från båda grupperna. Be personen övervaka en första överlämning som båda får kontrollera.",
              "playFacets": [
                "power:third"
              ]
            }
          ]
        },
        {
          "key": "barrier",
          "label": "Hinder för en uppgörelse",
          "options": [
            {
              "id": "meeting",
              "label": "Parterna kan inte mötas",
              "fact": "En bevakad spärr skiljer företrädarna åt. Vakterna släpper igenom en budbärare åt gången men stoppar större följen.",
              "action": "Ta med ett märkt avtalsutkast genom spärren. Låt företrädarna skriva sina ändringar på samma blad, så att ingen behöver lita på ett muntligt referat.",
              "playFacets": [
                "barrier:meeting"
              ]
            },
            {
              "id": "mandate",
              "label": "Ombuden saknar mandat",
              "fact": "De som förhandlar har bara fått lov att lyssna på förslag. Deras ledare måste godkänna en ny fördelning; det är andra personer än den som vaktar tillgången.",
              "action": "Skriv ned en begränsad uppgörelse och hämta ledarnas underskrifter. Be dem ange vad ombuden får lova utan att fråga igen.",
              "playFacets": [
                "barrier:mandate"
              ]
            },
            {
              "id": "trust",
              "label": "Tidigare löften har brutits",
              "fact": "Vid förra uppgörelsen fick [group.first.name] sin del, men den utlovade hjälpen till [group.second.name] kom aldrig. Budet fastnade vid en stängd väg och är nu tillbaka. [group.second.subject] tror fortfarande att löftet bröts med avsikt.",
              "action": "Låt det försenade budet berätta vad som hände. Genomför nästa byte i små delar, med vittnen från båda grupperna, så att ingen behöver lämna ifrån sig allt först.",
              "playFacets": [
                "barrier:trust"
              ]
            },
            {
              "id": "facts",
              "label": "Olika uppgifter om behoven",
              "fact": "På den ena listan har två behov räknats två gånger. Parterna tvistar därför om antalet. De sex per grupp som anges här är de verkliga behoven.",
              "action": "Läs listorna högt för båda grupperna och låt dem peka ut varje mottagare. Stryk dubletterna inför vittnen innan fördelningen bestäms.",
              "playFacets": [
                "barrier:facts"
              ]
            }
          ]
        },
        {
          "key": "event",
          "label": "Förlopp utan ingripande",
          "options": [
            {
              "id": "seizure",
              "label": "Någon börjar ta med tvång",
              "deadline": "innan anhängarna tar {ref} med våld vid solnedgången",
              "warning": "En grupp anhängare samlar folk vid resursen och säger att de tänker ta den vid solnedgången.",
              "change": "Gruppen börjar ta kontroll och delar ut enheter utan överenskommelse.",
              "final": "Tillgången blir ett fullbordat faktum för dem som hunnit använda den.",
              "playFacets": [
                "event:seizure"
              ]
            },
            {
              "id": "decision",
              "label": "Ett beslut blir bindande",
              "deadline": "innan rådets utsända verkställer fördelningen vid solnedgången",
              "warning": "Ett bud meddelar att rådets utsända kommer vid solnedgången för att verkställa fördelningen.",
              "change": "Rådets utsända kommer för att låsa den nuvarande fördelningen.",
              "final": "En ändring kräver därefter att ett verkställt beslut bryts eller omprövas.",
              "playFacets": [
                "event:decision"
              ]
            },
            {
              "id": "arrivals",
              "label": "Fler behövande anländer",
              "deadline": "innan fler behövande når fram vid solnedgången",
              "warning": "Ett bud meddelar att fler behövande är på väg till [group.second.name] och väntas framme vid solnedgången.",
              "change": "De nya behövande når fram; den andra gruppens behov ökar från sex till åtta enheter.",
              "final": "Den större gruppen kräver att fördelningen omprövas.",
              "playFacets": [
                "event:arrivals"
              ]
            },
            {
              "id": "shrink",
              "label": "Tillgången minskar",
              "deadline": "innan den tredje gruppen hämtar sin del vid solnedgången",
              "warning": "Två av de åtta användbara enheterna är utlovade till en tredje grupp som kommer vid solnedgången.",
              "change": "Den tredje gruppen kommer för att ta sin utlovade del. Utan en ändrad uppgörelse återstår sex enheter för de båda grupperna.",
              "final": "Även en tidigare möjlig minimiuppgörelse kan då behöva ändras.",
              "playFacets": [
                "event:shrink"
              ]
            }
          ]
        }
      ]
    }
  ]
};
