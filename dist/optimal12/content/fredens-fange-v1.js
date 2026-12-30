// Fredens fånge · kandidatversion 1 · Optimal 1.2.1
const story = {
  "id": "fredens-fange-v1",
  "title": "Fredens fånge",
  "schema": "optimal-12-function-story/4",
  "falt": {
    "historia": "För 1 100 år sedan avslutade två rivaliserande riken sitt blodigaste krig med ett avtal om att varje generation skulle skicka ett kungligt barn till det andra hovet. Traditionen överlevde dynastier och religionsskiften; barnen blev diplomater, rådgivare och härskare. Monument, skolor, sånger och berättelser vördar deras offer."
  },
  "randomNames": true,
  "reproducerbarhet": {
    "innehallsversion": "1"
  },
  "riken": {
    "south": {
    },
    "north": {
    },
    "heartlands": {
    },
    "elves": {
    },
    "orcs": {
    },
    "dwarves": {
    }
  },
  "functionAxesByCause": {
    "A": [
      "homeClaim",
      "aIngress"
    ],
    "B": [
      "homeClaim",
      "bFlight"
    ],
    "C": [
      "homeClaim",
      "cMassacre"
    ]
  },
  "threadLabels": {
    "homeClaim": "Hem och tronanspråk gör freden personlig",
    "aIngress": "A · Mordvarning och försvinnande",
    "bFlight": "B · Kärlek och attack",
    "cMassacre": "C · Massaker och räddningsval"
  },
  "functionValues": {
    "homeClaim": {
      "R1": {
        "signal": "Sändebuden kräver arvtagarens svar vid monumentet.",
        "scenes": [
          {
            "place": "Monumentsgården",
            "person": "härold",
            "read": "Vid monumentet hör sändebuden namnen på barnen som skickats mellan rikena och hur deras personliga band bevarat freden. Den unga fredsgisslan vägrar födelserikets krav på återkomst: fosterfamiljen och vännerna här är hennes hem. Oväntade dödsfall gjorde henne till födelserikets enda arvinge, men hon valde varken rollen som dotter där eller som drottning.",
            "support": "Båda hoven kräver svar före kvällsrådet.",
            "action": {
              "label": "Läs upp hennes villkor inför sändebuden",
              "villkor": "Rådet har ännu inte öppnat.",
              "via": "Låt henne läsa upp sitt eget villkor med ett vittne från vartdera hovet. eller Lämna en grupp i skydd och följ därefter den alternativa vägen.",
              "stöd": "Monumentets väktare kan bekräfta hennes exakta ord.",
              "framgång": "Hennes önskan förs in i rådets protokoll.",
              "bakslag": "Utan två vittnen kan ett hov förneka att det hört henne.",
              "routes": [
                {
                  "approach": "Låt henne läsa upp sitt eget villkor med ett vittne från vartdera hovet.",
                  "description": "Monumentets väktare kan bekräfta hennes exakta ord."
                },
                {
                  "approach": "Lämna en grupp i skydd och följ därefter den alternativa vägen.",
                  "description": "Monumentets väktare kan bekräfta hennes exakta ord."
                }
              ]
            }
          },
          {
            "place": "Monumentstrappan",
            "person": "skrivare",
            "read": "En härold frågar om hon tänker korsa gränsen. Rollpersonerna kan hjälpa henne göra ett offentligt uttalande eller begära en bevittnad uppskovstid. Offentliga ord bevarar hennes självbestämmande men låser positionerna; uppskov köper tid men låter hoven tolka hennes tystnad.",
            "support": "Inget hov får fatta beslutet åt henne; det gamla fredsavtalet anger inget förfarande för detta.",
            "action": {
              "label": "Välj hur svaret ska dokumenteras",
              "villkor": "Härolden ger sig av vid skymningen.",
              "via": "Offentlig uppläsning eller uppskov bevittnat av båda sidor.",
              "stöd": "Skrivaren antecknar villkoren ordagrant medan båda delegationerna är närvarande.",
              "framgång": "Hennes val kan följas i protokollet.",
              "bakslag": "Ett uppskov lämnar utrymme för motstridiga anspråk.",
              "routes": [
                {
                  "approach": "Offentlig uppläsning",
                  "description": "Skrivaren antecknar villkoren ordagrant medan båda delegationerna är närvarande."
                },
                {
                  "approach": "uppskov bevittnat av båda sidor.",
                  "description": "Skrivaren antecknar villkoren ordagrant medan båda delegationerna är närvarande."
                }
              ]
            }
          }
        ]
      },
      "R2": {
        "signal": "En kallelse att återvända når fosterhemmet.",
        "scenes": [
          {
            "place": "Fosterfamiljens bord",
            "person": "fosterfamiljens släkting",
            "read": "En kallelse hem ligger bredvid en skolbok med generationer av utväxlade barn. Hon vägrar lämna riket där hon växte upp och där familj och vänner är hennes hem. Efter oväntade dödsfall är hon ensam arvinge i födelseriket, men hon har aldrig bett om att bli drottning eller fosterhovets dotter.",
            "support": "Hennes vägran är personlig; kronans anspråk är politiskt.",
            "action": {
              "label": "Skicka hennes uttalande med vittnen",
              "villkor": "Kuriren ger sig av före skymningen.",
              "via": "Låt henne skriva sina villkor; två i hushållet bevittnar och undertecknar. eller Lämna en grupp i skydd och följ därefter den alternativa vägen.",
              "stöd": "Fosterhushållet kan bekräfta hennes hem och vägran.",
              "framgång": "Hennes egna ord når rådet.",
              "bakslag": "Om kuriren stoppas kan hovet hinna offentliggöra sin version först.",
              "routes": [
                {
                  "approach": "Låt henne skriva sina villkor; två i hushållet bevittnar och undertecknar.",
                  "description": "Fosterhushållet kan bekräfta hennes hem och vägran."
                },
                {
                  "approach": "Lämna en grupp i skydd och följ därefter den alternativa vägen.",
                  "description": "Fosterhushållet kan bekräfta hennes hem och vägran."
                }
              ]
            }
          },
          {
            "place": "Fosterhushållets port",
            "person": "skrivare",
            "read": "Skrivaren är redo att föra hovets version av hennes val vidare. Rollpersonerna kan skicka hennes bevittnade vägran eller hålla brevet tills hon talar offentligt. En undertecknad vägran kan följas men kan utlösa en anklagelse; väntan låter hoven hinna först.",
            "support": "Utväxlingen under elva sekler har skapat personliga band men ger inget hov automatisk äganderätt till hennes val.",
            "action": {
              "label": "Bevara den första redogörelsen korrekt",
              "villkor": "Skrivaren har ännu inte förseglat kallelsen.",
              "via": "Skicka den bevittnade vägran eller invänta ett offentligt tal.",
              "stöd": "Uttalandet bevaras i hushållets register.",
              "framgång": "En kopia kan föras till båda hoven.",
              "bakslag": "Dröjsmål låter ett hov publicera sin version först.",
              "routes": [
                {
                  "approach": "Skicka den bevittnade vägran",
                  "description": "Uttalandet bevaras i hushållets register."
                },
                {
                  "approach": "invänta ett offentligt tal.",
                  "description": "Uttalandet bevaras i hushållets register."
                }
              ]
            }
          }
        ]
      }
    },
    "aIngress": {
      "R1": {
        "signal": "En dold journal binder samman kungafamiljens dödsfall.",
        "scenes": [
          {
            "place": "Fredshögtidens festsal",
            "person": "sändebud",
            "read": "Under festen meddelar sändebudet att hennes sista levande bror dött i en jaktolycka, överlämnar faderns krona och ber henne återvända för kröningen. I enrum varnar han rollpersonerna för att kungafamiljens dödsfall var mord och lämnar dem en vikt jaktjournal med ett hovsigill.",
            "support": "En kammarherre närmar sig; journalen och en vakt i närheten är möjliga vittnen.",
            "action": {
              "label": "Säkra det första beviset",
              "villkor": "Journalen har ännu inte lämnats vidare.",
              "via": "Göm den i gästboken eller visa den för en vakt.",
              "stöd": "Journalen eller vaktens vittnesmål bevaras.",
              "framgång": "Ett spår kan leda till de sammansvurna.",
              "bakslag": "Mördaren får tid eller får veta att rollpersonerna hört varningen.",
              "routes": [
                {
                  "approach": "Göm den i gästboken",
                  "description": "Journalen eller vaktens vittnesmål bevaras."
                },
                {
                  "approach": "visa den för en vakt.",
                  "description": "Journalen eller vaktens vittnesmål bevaras."
                }
              ]
            }
          },
          {
            "place": "Sändebudets gästrum",
            "person": "kammarherre",
            "read": "På morgonen hittas sändebudet mördat i gästrummet, fredsgisslan är borta och hennes rum visar spår av våldsam kamp. Födelseriket anklagar fosterfamiljen för att hålla dess rättmätiga drottning fången. Släktingen som undanröjt arvingarna tänker tvinga henne att gifta sig med sin son och styra genom henne; han har bundsförvanter vid båda hoven.",
            "support": "Rollpersonerna måste hitta henne före bröllopet.",
            "actions": [
              {
                "label": "Följ mordspåret",
                "villkor": "Bröllopet förbereds.",
                "via": "Jämför journalens sigill med vaktens berättelse eller sök efter ett andra spår i rummet.",
                "stöd": "Ett vittne eller fysiskt spår pekar ut transportvägen.",
                "framgång": "Räddningen kan börja före bröllopet.",
                "bakslag": "Om första spåret sviker kan gästrummets tjänare förhöras.",
                "routes": [
                  {
                    "approach": "Jämför journalens sigill med vaktens berättelse",
                    "description": "Ett vittne eller fysiskt spår pekar ut transportvägen."
                  },
                  {
                    "approach": "sök efter ett andra spår i rummet.",
                    "description": "Ett vittne eller fysiskt spår pekar ut transportvägen."
                  }
                ]
              },
              {
                "label": "Jaga kidnapparna genom gränslandets borgar och skogar",
                "villkor": "Följ hovets färjekedja eller ta en genväg genom skogen.",
                "via": "Transportens nästa mål blir känt. / Följ spåret direkt eller säkra en stigfinnare; vägarna skiljs vid vadet.",
                "stöd": "Kidnapparnas hästspår leder in i skogsborgen.",
                "framgång": "Fångvaktarna vinner ett dygn.",
                "bakslag": "Spåra kidnapparna före bröllopet.",
                "routes": [
                  {
                    "approach": "Transportens nästa mål blir känt.",
                    "description": "Kidnapparnas hästspår leder in i skogsborgen."
                  },
                  {
                    "approach": "Följ spåret direkt eller säkra en stigfinnare; vägarna skiljs vid vadet.",
                    "description": "Kidnapparnas hästspår leder in i skogsborgen."
                  }
                ]
              },
              {
                "label": "Undersöka kungafamiljens misstänkta dödsfall",
                "villkor": "Jämför sigill i arkivet eller förhör den kungliga jägaren.",
                "via": "Ett dödsfall binds till samma konspiration. / Ett vittne skräms till tystnad.",
                "stöd": "Jaktjournalen motsäger dödsattesten.",
                "framgång": "Säkra en oberoende kopia före förhöret.",
                "bakslag": "Pröva om dödsfallen var mord.",
                "routes": [
                  {
                    "approach": "Ett dödsfall binds till samma konspiration.",
                    "description": "Jaktjournalen motsäger dödsattesten."
                  },
                  {
                    "approach": "Ett vittne skräms till tystnad.",
                    "description": "Jaktjournalen motsäger dödsattesten."
                  }
                ]
              },
              {
                "label": "Befria tronföljaren från hennes tilltänkta makes familj",
                "villkor": "Smuggla ut henne via köken eller skapa tumult vid porten.",
                "via": "Hon undkommer utan att vigseln börjar. / Fästet stänger och hon flyttas.",
                "stöd": "Hon hålls i släktens gränsfäste inför vigseln.",
                "framgång": "Hitta en tjänare som vet vaktskiftet.",
                "bakslag": "Förhindra tvångsäktenskapet.",
                "routes": [
                  {
                    "approach": "Hon undkommer utan att vigseln börjar.",
                    "description": "Hon hålls i släktens gränsfäste inför vigseln."
                  },
                  {
                    "approach": "Fästet stänger och hon flyttas.",
                    "description": "Hon hålls i släktens gränsfäste inför vigseln."
                  }
                ]
              },
              {
                "label": "Avslöja förrädare inom hennes fosterfamilj",
                "villkor": "Jämför hushållets bok eller låt två tjänare vittna.",
                "via": "Förrädaren namnges inför båda hoven. / Den misstänkte hinner fly.",
                "stöd": "Ett hovsigill finns på transportordern.",
                "framgång": "Säkra boken innan konfrontationen.",
                "bakslag": "Hitta bundsförvanter i fosterfamiljen.",
                "routes": [
                  {
                    "approach": "Förrädaren namnges inför båda hoven.",
                    "description": "Ett hovsigill finns på transportordern."
                  },
                  {
                    "approach": "Den misstänkte hinner fly.",
                    "description": "Ett hovsigill finns på transportordern."
                  }
                ]
              },
              {
                "label": "Rädda överlevande vittnen från tidigare lönnmord",
                "villkor": "Förkläd vittnet som kurir eller eskortera det längs floden.",
                "via": "Vittnet når ett säkert hov. / Lönnmördaren finner gömstället.",
                "stöd": "Ett äldre vittne göms i gränsbyn.",
                "framgång": "Lämna ett falskt spår åt förföljarna.",
                "bakslag": "Bevara bevis mot konspiratörerna.",
                "routes": [
                  {
                    "approach": "Vittnet når ett säkert hov.",
                    "description": "Ett äldre vittne göms i gränsbyn."
                  },
                  {
                    "approach": "Lönnmördaren finner gömstället.",
                    "description": "Ett äldre vittne göms i gränsbyn."
                  }
                ]
              },
              {
                "label": "Avbryta ett kungligt bröllop inför hundratals gäster",
                "villkor": "Läs upp bevisen eller begär att brudens vittnesmål hörs.",
                "via": "Vigseln avbryts och hennes vägran protokollförs. / Bevisens källa röjs och gästerna splittras.",
                "stöd": "Vigseln har nått löftena inför gästerna.",
                "framgång": "Låt två hovsvittnen kontrollera handlingarna.",
                "bakslag": "Stoppa vigseln utan att ta hennes val ifrån henne.",
                "routes": [
                  {
                    "approach": "Vigseln avbryts och hennes vägran protokollförs.",
                    "description": "Vigseln har nått löftena inför gästerna."
                  },
                  {
                    "approach": "Bevisens källa röjs och gästerna splittras.",
                    "description": "Vigseln har nått löftena inför gästerna."
                  }
                ]
              },
              {
                "label": "Störta konspiratörerna och hjälpa tronföljaren att göra anspråk på kronan på egna villkor",
                "villkor": "Säkra rådssalen eller få gränsvakterna att vägra order.",
                "via": "Kuppen faller och hon kan själv formulera kronans villkor. / Ett maktvakuum lämnar hovet utan kontroll.",
                "stöd": "Konspiratörerna samlas för att utropa den nye kungen.",
                "framgång": "Säkra stöd från två oberoende grupper.",
                "bakslag": "Återta kronan på hennes villkor.",
                "routes": [
                  {
                    "approach": "Kuppen faller och hon kan själv formulera kronans villkor.",
                    "description": "Konspiratörerna samlas för att utropa den nye kungen."
                  },
                  {
                    "approach": "Ett maktvakuum lämnar hovet utan kontroll.",
                    "description": "Konspiratörerna samlas för att utropa den nye kungen."
                  }
                ]
              }
            ],
            "ending": true
          }
        ]
      },
      "R2": {
        "signal": "Sändebudet tystas efter att ha varnat rollpersonerna.",
        "scenes": [
          {
            "place": "Treaty feast chapel",
            "person": "sändebud",
            "read": "Sändebudet lägger faderns krona framför den enda arvingen och meddelar att hennes sista bror dött under jakt; han ber henne återvända. I ett tomt kapell varnar han rollpersonerna för att kungafamiljens dödsfall var mord. En angripare försöker tysta honom.",
            "support": "Varningen har ännu inte förts in i hovets protokoll.",
            "action": {
              "label": "Välj vittne eller förföljelse",
              "villkor": "Angriparen når kapellets dörr.",
              "via": "Barrikadera dörren med sändebudet eller jaga angriparen.",
              "stöd": "Sändebudet hinner berätta allt eller en budbärare grips.",
              "framgång": "En av vägarna identifierar en sammansvuren.",
              "bakslag": "Angriparen flyr eller sändebudet röjs.",
              "routes": [
                {
                  "approach": "Barrikadera dörren med sändebudet",
                  "description": "Sändebudet hinner berätta allt eller en budbärare grips."
                },
                {
                  "approach": "jaga angriparen.",
                  "description": "Sändebudet hinner berätta allt eller en budbärare grips."
                }
              ]
            }
          },
          {
            "place": "Palace guest room",
            "person": "vakt",
            "read": "Nästa morgon hittas sändebudet mördat, hon är försvunnen och hennes rum visar spår av våldsam kamp. Födelseriket anklagar fosterfamiljen. Den mäktiga släktingen som undanröjde arvingarna planerar ett tvångsäktenskap med sin son och kontroll genom kronan; bundsförvanter finns vid båda hoven.",
            "support": "Hon måste hittas före det planerade bröllopet.",
            "actions": [
              {
                "label": "Öppna ett andra sökspår",
                "villkor": "Det första vittnet kan försvinna.",
                "via": "Sök i gästrummet eller fråga den gripne budbäraren efter transportordern.",
                "stöd": "Ett spår i rummet eller en order öppnar en väg till henne.",
                "framgång": "Sökandet kan fortsätta utifrån endera ledtråden.",
                "bakslag": "De sammansvurna vinner tid om båda spåren lämnas.",
                "routes": [
                  {
                    "approach": "Sök i gästrummet",
                    "description": "Ett spår i rummet eller en order öppnar en väg till henne."
                  },
                  {
                    "approach": "fråga den gripne budbäraren efter transportordern.",
                    "description": "Ett spår i rummet eller en order öppnar en väg till henne."
                  }
                ]
              },
              {
                "label": "Jaga kidnapparna genom gränslandets borgar och skogar",
                "villkor": "Följ hovets färjekedja eller ta en genväg genom skogen.",
                "via": "Transportens nästa mål blir känt. / Följ spåret direkt eller säkra en stigfinnare; vägarna skiljs vid vadet.",
                "stöd": "Kidnapparnas hästspår leder in i skogsborgen.",
                "framgång": "Fångvaktarna vinner ett dygn.",
                "bakslag": "Spåra kidnapparna före bröllopet.",
                "routes": [
                  {
                    "approach": "Transportens nästa mål blir känt.",
                    "description": "Kidnapparnas hästspår leder in i skogsborgen."
                  },
                  {
                    "approach": "Följ spåret direkt eller säkra en stigfinnare; vägarna skiljs vid vadet.",
                    "description": "Kidnapparnas hästspår leder in i skogsborgen."
                  }
                ]
              },
              {
                "label": "Undersöka kungafamiljens misstänkta dödsfall",
                "villkor": "Jämför sigill i arkivet eller förhör den kungliga jägaren.",
                "via": "Ett dödsfall binds till samma konspiration. / Ett vittne skräms till tystnad.",
                "stöd": "Jaktjournalen motsäger dödsattesten.",
                "framgång": "Säkra en oberoende kopia före förhöret.",
                "bakslag": "Pröva om dödsfallen var mord.",
                "routes": [
                  {
                    "approach": "Ett dödsfall binds till samma konspiration.",
                    "description": "Jaktjournalen motsäger dödsattesten."
                  },
                  {
                    "approach": "Ett vittne skräms till tystnad.",
                    "description": "Jaktjournalen motsäger dödsattesten."
                  }
                ]
              },
              {
                "label": "Befria tronföljaren från hennes tilltänkta makes familj",
                "villkor": "Smuggla ut henne via köken eller skapa tumult vid porten.",
                "via": "Hon undkommer utan att vigseln börjar. / Fästet stänger och hon flyttas.",
                "stöd": "Hon hålls i släktens gränsfäste inför vigseln.",
                "framgång": "Hitta en tjänare som vet vaktskiftet.",
                "bakslag": "Förhindra tvångsäktenskapet.",
                "routes": [
                  {
                    "approach": "Hon undkommer utan att vigseln börjar.",
                    "description": "Hon hålls i släktens gränsfäste inför vigseln."
                  },
                  {
                    "approach": "Fästet stänger och hon flyttas.",
                    "description": "Hon hålls i släktens gränsfäste inför vigseln."
                  }
                ]
              },
              {
                "label": "Avslöja förrädare inom hennes fosterfamilj",
                "villkor": "Jämför hushållets bok eller låt två tjänare vittna.",
                "via": "Förrädaren namnges inför båda hoven. / Den misstänkte hinner fly.",
                "stöd": "Ett hovsigill finns på transportordern.",
                "framgång": "Säkra boken innan konfrontationen.",
                "bakslag": "Hitta bundsförvanter i fosterfamiljen.",
                "routes": [
                  {
                    "approach": "Förrädaren namnges inför båda hoven.",
                    "description": "Ett hovsigill finns på transportordern."
                  },
                  {
                    "approach": "Den misstänkte hinner fly.",
                    "description": "Ett hovsigill finns på transportordern."
                  }
                ]
              },
              {
                "label": "Rädda överlevande vittnen från tidigare lönnmord",
                "villkor": "Förkläd vittnet som kurir eller eskortera det längs floden.",
                "via": "Vittnet når ett säkert hov. / Lönnmördaren finner gömstället.",
                "stöd": "Ett äldre vittne göms i gränsbyn.",
                "framgång": "Lämna ett falskt spår åt förföljarna.",
                "bakslag": "Bevara bevis mot konspiratörerna.",
                "routes": [
                  {
                    "approach": "Vittnet når ett säkert hov.",
                    "description": "Ett äldre vittne göms i gränsbyn."
                  },
                  {
                    "approach": "Lönnmördaren finner gömstället.",
                    "description": "Ett äldre vittne göms i gränsbyn."
                  }
                ]
              },
              {
                "label": "Avbryta ett kungligt bröllop inför hundratals gäster",
                "villkor": "Läs upp bevisen eller begär att brudens vittnesmål hörs.",
                "via": "Vigseln avbryts och hennes vägran protokollförs. / Bevisens källa röjs och gästerna splittras.",
                "stöd": "Vigseln har nått löftena inför gästerna.",
                "framgång": "Låt två hovsvittnen kontrollera handlingarna.",
                "bakslag": "Stoppa vigseln utan att ta hennes val ifrån henne.",
                "routes": [
                  {
                    "approach": "Vigseln avbryts och hennes vägran protokollförs.",
                    "description": "Vigseln har nått löftena inför gästerna."
                  },
                  {
                    "approach": "Bevisens källa röjs och gästerna splittras.",
                    "description": "Vigseln har nått löftena inför gästerna."
                  }
                ]
              },
              {
                "label": "Störta konspiratörerna och hjälpa tronföljaren att göra anspråk på kronan på egna villkor",
                "villkor": "Säkra rådssalen eller få gränsvakterna att vägra order.",
                "via": "Kuppen faller och hon kan själv formulera kronans villkor. / Ett maktvakuum lämnar hovet utan kontroll.",
                "stöd": "Konspiratörerna samlas för att utropa den nye kungen.",
                "framgång": "Säkra stöd från två oberoende grupper.",
                "bakslag": "Återta kronan på hennes villkor.",
                "routes": [
                  {
                    "approach": "Kuppen faller och hon kan själv formulera kronans villkor.",
                    "description": "Konspiratörerna samlas för att utropa den nye kungen."
                  },
                  {
                    "approach": "Ett maktvakuum lämnar hovet utan kontroll.",
                    "description": "Konspiratörerna samlas för att utropa den nye kungen."
                  }
                ]
              }
            ],
            "ending": true
          }
        ]
      }
    },
    "bFlight": {
      "R1": {
        "signal": "Ett anfall vid porten skiljer de älskande åt.",
        "scenes": [
          {
            "place": "Capital gate",
            "person": "fredsgisslan",
            "read": "Hon och uppväxtrikets unge tronföljare växte upp tillsammans, delade hemligheter och kärlek och drömde om ett liv bortom hovet. Äktenskap kan ena kronorna; mäktiga familjer kräver att de skiljs åt, religiösa ledare fördömer dem och främmande riken hotar att ingripa.",
            "support": "De försöker fly om natten medan motståndare vid båda hoven bevakar dem.",
            "action": {
              "label": "Håll porten öppen",
              "villkor": "Paret passerar genom porten.",
              "via": "Håll den öppen för att förhöra en gripen angripare eller eskortera henne i skydd.",
              "stöd": "En fånge eller ett vittne kan identifiera rutten.",
              "framgång": "Räddningsspåret stannar i närheten.",
              "bakslag": "Hon lämnas oskyddad eller angriparen flyr.",
              "routes": [
                {
                  "approach": "Håll den öppen för att förhöra en gripen angripare",
                  "description": "En fånge eller ett vittne kan identifiera rutten."
                },
                {
                  "approach": "eskortera henne i skydd.",
                  "description": "En fånge eller ett vittne kan identifiera rutten."
                }
              ]
            }
          },
          {
            "place": "Capital gate watch",
            "person": "arvtagare",
            "read": "Följet angrips: tronföljaren förs bort och hon skadas svårt. På båda sidor kräver människor redan hämnd. Den främmande allians som finansierar motståndare vid båda hoven planerar att mörda honom och skylla på hennes födelserike. Hon ber rollpersonerna hitta honom och ska följa efter när hon återhämtat sig. Efter räddningen riskerar abdikation att fredsmotståndare tar båda rikena; anspråk på båda kronorna riskerar ett stort krig.",
            "support": "På båda sidor kräver människor redan hämnd.",
            "actions": [
              {
                "label": "Skydda henne eller förfölj honom",
                "villkor": "Fångvaktarna flyttar honom före gryningen.",
                "via": "Bär henne till en läkare eller följ angriparnas vagn.",
                "stöd": "Hon är i säkerhet eller en väg till fången hittas.",
                "framgång": "Det bortvalda målet förlorar tid.",
                "bakslag": "Fråga portvakten efter nästa kontrollpost.",
                "routes": [
                  {
                    "approach": "Bär henne till en läkare",
                    "description": "Hon är i säkerhet eller en väg till fången hittas."
                  },
                  {
                    "approach": "följ angriparnas vagn.",
                    "description": "Hon är i säkerhet eller en väg till fången hittas."
                  }
                ]
              },
              {
                "label": "Följa spåren efter de älskandes angripare",
                "villkor": "Följ vagnen genom tullporten eller färjemärket längs floden.",
                "via": "Spåret pekar ut nästa fångtransport. / Angriparna byter färdväg.",
                "stöd": "Blodspår och färjemärke leder från flyktplatsen.",
                "framgång": "Lämna ett vittne vid varje vägskäl.",
                "bakslag": "Hitta tronföljaren.",
                "routes": [
                  {
                    "approach": "Spåret pekar ut nästa fångtransport.",
                    "description": "Blodspår och färjemärke leder från flyktplatsen."
                  },
                  {
                    "approach": "Angriparna byter färdväg.",
                    "description": "Blodspår och färjemärke leder från flyktplatsen."
                  }
                ]
              },
              {
                "label": "Jaga utländska legosoldater och lönnmördare",
                "villkor": "Följ deras betalare eller stoppa båten vid nästa brygga.",
                "via": "En uppdragsgivare och rutt identifieras. / Gruppen splittras och hotar vittnen.",
                "stöd": "En legosoldatgrupp lämnar hamnen före gryningen.",
                "framgång": "Säkra hamnlistan innan förföljelsen.",
                "bakslag": "Hindra mordet och falsk skuldbeläggning.",
                "routes": [
                  {
                    "approach": "En uppdragsgivare och rutt identifieras.",
                    "description": "En legosoldatgrupp lämnar hamnen före gryningen."
                  },
                  {
                    "approach": "Gruppen splittras och hotar vittnen.",
                    "description": "En legosoldatgrupp lämnar hamnen före gryningen."
                  }
                ]
              },
              {
                "label": "Befria tronföljaren från en avlägsen fästning",
                "villkor": "Ta dig in genom vattenrännan eller få fångvakten att öppna porten.",
                "via": "Han förs ut innan mordplanen verkställs. / Han flyttas till en okänd plats.",
                "stöd": "Tronföljaren hålls i ett fäste långt från gränsen.",
                "framgång": "Spåra proviantleveranserna.",
                "bakslag": "Rädda honom före mordet.",
                "routes": [
                  {
                    "approach": "Han förs ut innan mordplanen verkställs.",
                    "description": "Tronföljaren hålls i ett fäste långt från gränsen."
                  },
                  {
                    "approach": "Han flyttas till en okänd plats.",
                    "description": "Tronföljaren hålls i ett fäste långt från gränsen."
                  }
                ]
              },
              {
                "label": "Avslöja främmande makters inblandning",
                "villkor": "Jämför bokföringen eller förhör kuriren.",
                "via": "Finansieringen knyts till alliansen. / Bevisen beslagtas av ett hov.",
                "stöd": "Samma främmande mynt betalar motståndare vid båda hoven.",
                "framgång": "Gör två kopior med olika kurirer.",
                "bakslag": "Hindra att rikena görs till fiender.",
                "routes": [
                  {
                    "approach": "Finansieringen knyts till alliansen.",
                    "description": "Samma främmande mynt betalar motståndare vid båda hoven."
                  },
                  {
                    "approach": "Bevisen beslagtas av ett hov.",
                    "description": "Samma främmande mynt betalar motståndare vid båda hoven."
                  }
                ]
              },
              {
                "label": "Skydda de älskande från deras egna familjer",
                "villkor": "Göm paret i karavanen eller förhandla fram ett bevittnat möte.",
                "via": "Paret kan tala och välja gemensamt. / En familj tar den ena i förvar.",
                "stöd": "Familjerna skickar vakter för att skilja paret åt.",
                "framgång": "Låt ett oberoende vittne följa med.",
                "bakslag": "Skydda deras möjlighet att välja.",
                "routes": [
                  {
                    "approach": "Paret kan tala och välja gemensamt.",
                    "description": "Familjerna skickar vakter för att skilja paret åt."
                  },
                  {
                    "approach": "En familj tar den ena i förvar.",
                    "description": "Familjerna skickar vakter för att skilja paret åt."
                  }
                ]
              },
              {
                "label": "Förhindra att en falsk berättelse om tronföljarens öde utlöser krig",
                "villkor": "Visa vittnesmålet vid porten eller sänd en neutral kurir till befälhavarna.",
                "via": "Arméerna håller inne ordern. / Båda sidor mobiliserar.",
                "stöd": "Ett falskt dödsbud når gränsvakten.",
                "framgång": "Säkra namn och tidpunkt på budbäraren.",
                "bakslag": "Stoppa vedergällningen.",
                "routes": [
                  {
                    "approach": "Arméerna håller inne ordern.",
                    "description": "Ett falskt dödsbud når gränsvakten."
                  },
                  {
                    "approach": "Båda sidor mobiliserar.",
                    "description": "Ett falskt dödsbud når gränsvakten."
                  }
                ]
              },
              {
                "label": "Hjälpa dem att gifta sig, avsäga sig sina kronor eller skapa en ny politisk ordning",
                "villkor": "Ordna bevittnad vigsel eller förhandla om abdikation och råd.",
                "via": "De väljer själva en ordning och uttalar dess kostnad. / Maktvakuum eller dubbelkrona väcker krigshot.",
                "stöd": "Paret måste välja framtid innan främmande styrkor anländer.",
                "framgång": "Begär svar från båda hov och gränsstäder.",
                "bakslag": "Låt paret välja mellan abdikationens maktövertagande och dubbelkronans krigsrisk.",
                "routes": [
                  {
                    "approach": "De väljer själva en ordning och uttalar dess kostnad.",
                    "description": "Paret måste välja framtid innan främmande styrkor anländer."
                  },
                  {
                    "approach": "Maktvakuum eller dubbelkrona väcker krigshot.",
                    "description": "Paret måste välja framtid innan främmande styrkor anländer."
                  }
                ]
              }
            ],
            "ending": true
          }
        ]
      },
      "R2": {
        "signal": "Ett färjeanfall gör en av de älskande försvunnen.",
        "scenes": [
          {
            "place": "Flodhamnen",
            "person": "fredsgisslan",
            "read": "De växte upp tillsammans och älskar varandra; ett äktenskap kan ena kronorna och väcker motstånd från mäktiga familjer, religiösa ledare och främmande kungar. De försöker lämna platsen i tjänstefolkets kläder med färja.",
            "support": "Den främmande alliansen betalar motståndare vid båda hoven och vill göra rikena till fiender.",
            "action": {
              "label": "Identifiera färjerutten",
              "villkor": "Båten ska just avgå.",
              "via": "Rädda en hamntjänare som såg färjemärket eller följ de våta spåren.",
              "stöd": "Ett vittne namnger uppdragsgivaren eller spåren identifierar landstigningen.",
              "framgång": "Rollpersonerna får en konkret räddningsväg.",
              "bakslag": "Färjan avgår eller spåret saknar namn.",
              "routes": [
                {
                  "approach": "Rädda en hamntjänare som såg färjemärket",
                  "description": "Ett vittne namnger uppdragsgivaren eller spåren identifierar landstigningen."
                },
                {
                  "approach": "följ de våta spåren.",
                  "description": "Ett vittne namnger uppdragsgivaren eller spåren identifierar landstigningen."
                }
              ]
            }
          },
          {
            "place": "Avlägsen landstigning",
            "person": "hamntjänare",
            "read": "Följet angrips, tronföljaren försvinner med färja och hon hittas svårt skadad. Hon ber rollpersonerna rädda honom innan fångvaktarna mördar honom och skyller på hennes födelserike. När hon läkt insisterar hon på att följa med. Senare kan paret abdikera, med risk att fredsmotståndare tar makten, eller göra anspråk på båda kronorna och riskera krig.",
            "support": "Den falska anklagelsen kan utlösa omedelbar vedergällning.",
            "actions": [
              {
                "label": "Nå fången före nästa överfart",
                "villkor": "Färjan har gått men en tjänare eller ett vittne finns kvar.",
                "via": "Skydda tjänaren och skriv ned berättelsen eller följ märket till nästa landstigning.",
                "stöd": "Uppdragsgivaren eller nästa landstigning blir känd.",
                "framgång": "Räddningen kan fortsätta med bevis.",
                "bakslag": "Fångvaktarna vinner tid om vittnet tystas.",
                "routes": [
                  {
                    "approach": "Skydda tjänaren och skriv ned berättelsen",
                    "description": "Uppdragsgivaren eller nästa landstigning blir känd."
                  },
                  {
                    "approach": "följ märket till nästa landstigning.",
                    "description": "Uppdragsgivaren eller nästa landstigning blir känd."
                  }
                ]
              },
              {
                "label": "Följa spåren efter de älskandes angripare",
                "villkor": "Följ vagnen genom tullporten eller färjemärket längs floden.",
                "via": "Spåret pekar ut nästa fångtransport. / Angriparna byter färdväg.",
                "stöd": "Blodspår och färjemärke leder från flyktplatsen.",
                "framgång": "Lämna ett vittne vid varje vägskäl.",
                "bakslag": "Hitta tronföljaren.",
                "routes": [
                  {
                    "approach": "Spåret pekar ut nästa fångtransport.",
                    "description": "Blodspår och färjemärke leder från flyktplatsen."
                  },
                  {
                    "approach": "Angriparna byter färdväg.",
                    "description": "Blodspår och färjemärke leder från flyktplatsen."
                  }
                ]
              },
              {
                "label": "Jaga utländska legosoldater och lönnmördare",
                "villkor": "Följ deras betalare eller stoppa båten vid nästa brygga.",
                "via": "En uppdragsgivare och rutt identifieras. / Gruppen splittras och hotar vittnen.",
                "stöd": "En legosoldatgrupp lämnar hamnen före gryningen.",
                "framgång": "Säkra hamnlistan innan förföljelsen.",
                "bakslag": "Hindra mordet och falsk skuldbeläggning.",
                "routes": [
                  {
                    "approach": "En uppdragsgivare och rutt identifieras.",
                    "description": "En legosoldatgrupp lämnar hamnen före gryningen."
                  },
                  {
                    "approach": "Gruppen splittras och hotar vittnen.",
                    "description": "En legosoldatgrupp lämnar hamnen före gryningen."
                  }
                ]
              },
              {
                "label": "Befria tronföljaren från en avlägsen fästning",
                "villkor": "Ta dig in genom vattenrännan eller få fångvakten att öppna porten.",
                "via": "Han förs ut innan mordplanen verkställs. / Han flyttas till en okänd plats.",
                "stöd": "Tronföljaren hålls i ett fäste långt från gränsen.",
                "framgång": "Spåra proviantleveranserna.",
                "bakslag": "Rädda honom före mordet.",
                "routes": [
                  {
                    "approach": "Han förs ut innan mordplanen verkställs.",
                    "description": "Tronföljaren hålls i ett fäste långt från gränsen."
                  },
                  {
                    "approach": "Han flyttas till en okänd plats.",
                    "description": "Tronföljaren hålls i ett fäste långt från gränsen."
                  }
                ]
              },
              {
                "label": "Avslöja främmande makters inblandning",
                "villkor": "Jämför bokföringen eller förhör kuriren.",
                "via": "Finansieringen knyts till alliansen. / Bevisen beslagtas av ett hov.",
                "stöd": "Samma främmande mynt betalar motståndare vid båda hoven.",
                "framgång": "Gör två kopior med olika kurirer.",
                "bakslag": "Hindra att rikena görs till fiender.",
                "routes": [
                  {
                    "approach": "Finansieringen knyts till alliansen.",
                    "description": "Samma främmande mynt betalar motståndare vid båda hoven."
                  },
                  {
                    "approach": "Bevisen beslagtas av ett hov.",
                    "description": "Samma främmande mynt betalar motståndare vid båda hoven."
                  }
                ]
              },
              {
                "label": "Skydda de älskande från deras egna familjer",
                "villkor": "Göm paret i karavanen eller förhandla fram ett bevittnat möte.",
                "via": "Paret kan tala och välja gemensamt. / En familj tar den ena i förvar.",
                "stöd": "Familjerna skickar vakter för att skilja paret åt.",
                "framgång": "Låt ett oberoende vittne följa med.",
                "bakslag": "Skydda deras möjlighet att välja.",
                "routes": [
                  {
                    "approach": "Paret kan tala och välja gemensamt.",
                    "description": "Familjerna skickar vakter för att skilja paret åt."
                  },
                  {
                    "approach": "En familj tar den ena i förvar.",
                    "description": "Familjerna skickar vakter för att skilja paret åt."
                  }
                ]
              },
              {
                "label": "Förhindra att en falsk berättelse om tronföljarens öde utlöser krig",
                "villkor": "Visa vittnesmålet vid porten eller sänd en neutral kurir till befälhavarna.",
                "via": "Arméerna håller inne ordern. / Båda sidor mobiliserar.",
                "stöd": "Ett falskt dödsbud når gränsvakten.",
                "framgång": "Säkra namn och tidpunkt på budbäraren.",
                "bakslag": "Stoppa vedergällningen.",
                "routes": [
                  {
                    "approach": "Arméerna håller inne ordern.",
                    "description": "Ett falskt dödsbud når gränsvakten."
                  },
                  {
                    "approach": "Båda sidor mobiliserar.",
                    "description": "Ett falskt dödsbud når gränsvakten."
                  }
                ]
              },
              {
                "label": "Hjälpa dem att gifta sig, avsäga sig sina kronor eller skapa en ny politisk ordning",
                "villkor": "Ordna bevittnad vigsel eller förhandla om abdikation och råd.",
                "via": "De väljer själva en ordning och uttalar dess kostnad. / Maktvakuum eller dubbelkrona väcker krigshot.",
                "stöd": "Paret måste välja framtid innan främmande styrkor anländer.",
                "framgång": "Begär svar från båda hov och gränsstäder.",
                "bakslag": "Låt paret välja mellan abdikationens maktövertagande och dubbelkronans krigsrisk.",
                "routes": [
                  {
                    "approach": "De väljer själva en ordning och uttalar dess kostnad.",
                    "description": "Paret måste välja framtid innan främmande styrkor anländer."
                  },
                  {
                    "approach": "Maktvakuum eller dubbelkrona väcker krigshot.",
                    "description": "Paret måste välja framtid innan främmande styrkor anländer."
                  }
                ]
              }
            ],
            "ending": true
          }
        ]
      }
    },
    "cMassacre": {
      "R1": {
        "signal": "Röken skiljer vittnet från den överlevande arvtagaren.",
        "scenes": [
          {
            "place": "Gränspalatsets sal",
            "person": "arvtagare",
            "read": "Vid den årliga fredssammankomsten fyller före detta fredsgisslan och båda delegationerna det gamla palatset över gränsfloden. Angripare tänder eld; bron rasar, människor flyr åt båda håll och respekterade försvarare mördas. Den unga arvtagaren överlever.",
            "support": "Den nuvarande fredsgisslan, uppvuxen i hennes födelserike och känd sedan barndomen som en bror, dödas.",
            "action": {
              "label": "Välj vem som räddas först",
              "villkor": "Röken skiljer arvtagaren från ett vittne.",
              "via": "Bär den svårt skadade äldre fredsgisslan genom trappan eller dra arvtagaren ur en kammare.",
              "stöd": "Den valda personen når flodens skydd.",
              "framgång": "Den andra personen eller det enda identifierande beviset går förlorat.",
              "bakslag": "Trappan brinner och bron har rasat.",
              "routes": [
                {
                  "approach": "Bär den svårt skadade äldre fredsgisslan genom trappan",
                  "description": "Den valda personen når flodens skydd."
                },
                {
                  "approach": "dra arvtagaren ur en kammare.",
                  "description": "Den valda personen når flodens skydd."
                }
              ]
            }
          },
          {
            "place": "Flodens skydd",
            "person": "äldre fredsgisslan",
            "read": "Den äldre fredsgisslan kan identifiera angriparna. Båda rikena anklagar varandra och arméerna marscherar inom några dagar. Revanschistiska ledare från båda rikena planerade attacken för att förstöra banden som kunde ha hindrat krig. Arvtagaren återvänder till födelseriket för att försöka stoppa arméerna utan att godta äganderättsanspråk; soldater kan kalla henne förrädare.",
            "support": "Hennes val kan kosta henne fosterhemmet och framtiden.",
            "actions": [
              {
                "label": "Rädda vittnesmålet eller samla familjerna",
                "villkor": "Den första räddningsvägen är blockerad.",
                "via": "Dokumentera vittnet med två hovrepresentanter eller led splittrade familjer genom köksgången.",
                "stöd": "Ett vittne eller familjerna når säkerhet.",
                "framgång": "Den andra gruppen blir avskuren eller vittnet tystas.",
                "bakslag": "Signalera den andra palatshalvan för att få tillgång till vattentrappan.",
                "routes": [
                  {
                    "approach": "Dokumentera vittnet med två hovrepresentanter",
                    "description": "Ett vittne eller familjerna når säkerhet."
                  },
                  {
                    "approach": "led splittrade familjer genom köksgången.",
                    "description": "Ett vittne eller familjerna når säkerhet."
                  }
                ]
              },
              {
                "label": "Rädda människor ur det brinnande gränspalatset",
                "villkor": "För en grupp genom köket eller en annan via vattentrappan.",
                "via": "Människor når flodstranden. / Den andra gruppen blir avskuren.",
                "stöd": "Rök fyller salen och bron har rasat.",
                "framgång": "Öppna en passage genom arkivflygeln.",
                "bakslag": "Rädda överlevande ur palatset.",
                "routes": [
                  {
                    "approach": "Människor når flodstranden.",
                    "description": "Rök fyller salen och bron har rasat."
                  },
                  {
                    "approach": "Den andra gruppen blir avskuren.",
                    "description": "Rök fyller salen och bron har rasat."
                  }
                ]
              },
              {
                "label": "Skydda överlevande vittnen från nya attentat",
                "villkor": "Göm vittnet i ett följe eller för det till två hovvakter.",
                "via": "Vittnet kan namnge angriparen offentligt. / Vittnet skadas eller tystas.",
                "stöd": "En angripare söker efter den äldre fredsgisslan.",
                "framgång": "Byt eskort vid varje gränspost.",
                "bakslag": "Bevara vittnesmålet.",
                "routes": [
                  {
                    "approach": "Vittnet kan namnge angriparen offentligt.",
                    "description": "En angripare söker efter den äldre fredsgisslan."
                  },
                  {
                    "approach": "Vittnet skadas eller tystas.",
                    "description": "En angripare söker efter den äldre fredsgisslan."
                  }
                ]
              },
              {
                "label": "Befria tillfångatagna fredsförespråkare",
                "villkor": "Byt fångar genom vittne eller smyg in via flodporten.",
                "via": "Fångarna ansluter till räddningsgruppen. / Borgen låser in fler fångar.",
                "stöd": "Fredsförespråkare hålls i en återöppnad gränsborg.",
                "framgång": "Larma familjer på båda sidor om muren.",
                "bakslag": "Befria fredsförespråkarna.",
                "routes": [
                  {
                    "approach": "Fångarna ansluter till räddningsgruppen.",
                    "description": "Fredsförespråkare hålls i en återöppnad gränsborg."
                  },
                  {
                    "approach": "Borgen låser in fler fångar.",
                    "description": "Fredsförespråkare hålls i en återöppnad gränsborg."
                  }
                ]
              },
              {
                "label": "Rädda familjer som splittrats av den stängda gränsen",
                "villkor": "För dem genom köksgången eller ledsaga dem längs flodbanken.",
                "via": "Familjer återförenas i skydd. / En grupp fastnar på fel sida.",
                "stöd": "Familjer står åtskilda medan portarna stängs.",
                "framgång": "Lämna en signal och återvänd efter den andra gruppen.",
                "bakslag": "Återförena splittrade familjer.",
                "routes": [
                  {
                    "approach": "Familjer återförenas i skydd.",
                    "description": "Familjer står åtskilda medan portarna stängs."
                  },
                  {
                    "approach": "En grupp fastnar på fel sida.",
                    "description": "Familjer står åtskilda medan portarna stängs."
                  }
                ]
              },
              {
                "label": "Avslöja de sammansvurna krigarätterna",
                "villkor": "Jämför fanan med garnisonens register eller låt vittnet peka ut ledaren.",
                "via": "Sammansvärjningen namnges med belägg. / Befälhavarna avfärdar vittnet.",
                "stöd": "En fana från krigarätten finns bland angriparnas utrustning.",
                "framgång": "Säkra två oberoende vittnesmål.",
                "bakslag": "Avslöja dem som ordnade massakern.",
                "routes": [
                  {
                    "approach": "Sammansvärjningen namnges med belägg.",
                    "description": "En fana från krigarätten finns bland angriparnas utrustning."
                  },
                  {
                    "approach": "Befälhavarna avfärdar vittnet.",
                    "description": "En fana från krigarätten finns bland angriparnas utrustning."
                  }
                ]
              },
              {
                "label": "Förhindra att gamla gränsborgar åter blir centrum för kriget",
                "villkor": "Förstöra förrådet eller övertala vakterna att öppna porten.",
                "via": "Borgen kan inte användas som krigsbas. / Vapen flyttas till nästa borg.",
                "stöd": "En gammal borg fylls med vapen.",
                "framgång": "Följ proviantvägen mellan borgarna.",
                "bakslag": "Hindra återupprustningen.",
                "routes": [
                  {
                    "approach": "Borgen kan inte användas som krigsbas.",
                    "description": "En gammal borg fylls med vapen."
                  },
                  {
                    "approach": "Vapen flyttas till nästa borg.",
                    "description": "En gammal borg fylls med vapen."
                  }
                ]
              },
              {
                "label": "Hjälpa soldater från båda rikena att göra gemensamt motstånd mot krigshetsarna",
                "villkor": "Visa dem vittnesmålet eller ordna ett möte under vapenvila.",
                "via": "De vägrar anfalla och skyddar varandras civila. / Krigshetsare tar befälet.",
                "stöd": "Soldater på var sida får order att anfalla varandra.",
                "framgång": "Låt en soldat från vardera sidan föra första budet.",
                "bakslag": "Bygg gemensamt motstånd.",
                "routes": [
                  {
                    "approach": "De vägrar anfalla och skyddar varandras civila.",
                    "description": "Soldater på var sida får order att anfalla varandra."
                  },
                  {
                    "approach": "Krigshetsare tar befälet.",
                    "description": "Soldater på var sida får order att anfalla varandra."
                  }
                ]
              },
              {
                "label": "Föra den unga tronföljaren inför hennes egen armé innan det avgörande slaget börjar",
                "villkor": "Följ vattenvägen med vittnet eller gå genom borgporten med en vapenvila.",
                "via": "Hon hinner tala innan slaget och kan avvisa anspråk på henne. / Vägen röjer henne och slaget börjar.",
                "stöd": "Hennes armé marscherar mot gränsen före slaget.",
                "framgång": "Skicka hennes ord i förväg med familjer över gränsen.",
                "bakslag": "Ge henne möjlighet att försöka stoppa armén.",
                "routes": [
                  {
                    "approach": "Hon hinner tala innan slaget och kan avvisa anspråk på henne.",
                    "description": "Hennes armé marscherar mot gränsen före slaget."
                  },
                  {
                    "approach": "Vägen röjer henne och slaget börjar.",
                    "description": "Hennes armé marscherar mot gränsen före slaget."
                  }
                ]
              }
            ],
            "ending": true
          }
        ]
      },
      "R2": {
        "signal": "En raserad bro skiljer familjer och bevis åt.",
        "scenes": [
          {
            "place": "Gränspalatsets brofäste",
            "person": "före detta fredsgisslan",
            "read": "Den årliga sammankomsten fyller gränspalatsets båda halvor med diplomater, veteraner, präster och före detta fredsgisslan. En samordnad attack träffar brofästet och arkivflygeln; elden sprider sig och bron rasar. Försvarare mördas.",
            "support": "Den unga arvtagaren överlever, men hennes barndomsvän från födelseriket som hon betraktat som en bror dödas.",
            "action": {
              "label": "För familjerna i säkerhet eller rädda vittnet",
              "villkor": "Köksgången stängs snart.",
              "via": "Led splittrade hushåll genom köket eller för den skadade äldre fredsgisslan till vattentrappan.",
              "stöd": "Familjerna når skydd eller vittnet bevaras.",
              "framgång": "Den andra gruppen blir avskuren.",
              "bakslag": "Innan elden blockerar köket.",
              "routes": [
                {
                  "approach": "Led splittrade hushåll genom köket",
                  "description": "Familjerna når skydd eller vittnet bevaras."
                },
                {
                  "approach": "för den skadade äldre fredsgisslan till vattentrappan.",
                  "description": "Familjerna når skydd eller vittnet bevaras."
                }
              ]
            }
          },
          {
            "place": "Palatsets andra halva",
            "person": "äldre fredsgisslan",
            "read": "Den äldre fredsgisslan känner igen en angripares fana. Båda rikena anklagar varandra och arméerna marscherar inom några dagar. Revanschistiska adelsmän och militära ledare planerade attacken för att undanröja dem vars band kunde ha hindrat krig. Arvtagaren återvänder för att stoppa arméerna utan att godta deras anspråk; många längs vägen kallar henne förrädare.",
            "support": "Resan kan kosta henne fosterhemmet och framtiden.",
            "actions": [
              {
                "label": "För beviset till befälhavarna",
                "villkor": "En falsk berättelse sprids redan.",
                "via": "Överlämna vittnet som känner igen fanan till en befälhavare eller eskortera henne via vattentrappan mot armén.",
                "stöd": "Vittnet når en befälhavare eller hon når sina soldater.",
                "framgång": "Den direkta vägen röjer henne eller vittnet grips.",
                "bakslag": "En överlevande familj med band över gränsen kan föra vidare hennes budskap.",
                "routes": [
                  {
                    "approach": "Överlämna vittnet som känner igen fanan till en befälhavare",
                    "description": "Vittnet når en befälhavare eller hon når sina soldater."
                  },
                  {
                    "approach": "eskortera henne via vattentrappan mot armén.",
                    "description": "Vittnet når en befälhavare eller hon når sina soldater."
                  }
                ]
              },
              {
                "label": "Rädda människor ur det brinnande gränspalatset",
                "villkor": "För en grupp genom köket eller en annan via vattentrappan.",
                "via": "Människor når flodstranden. / Den andra gruppen blir avskuren.",
                "stöd": "Rök fyller salen och bron har rasat.",
                "framgång": "Öppna en passage genom arkivflygeln.",
                "bakslag": "Rädda överlevande ur palatset.",
                "routes": [
                  {
                    "approach": "Människor når flodstranden.",
                    "description": "Rök fyller salen och bron har rasat."
                  },
                  {
                    "approach": "Den andra gruppen blir avskuren.",
                    "description": "Rök fyller salen och bron har rasat."
                  }
                ]
              },
              {
                "label": "Skydda överlevande vittnen från nya attentat",
                "villkor": "Göm vittnet i ett följe eller för det till två hovvakter.",
                "via": "Vittnet kan namnge angriparen offentligt. / Vittnet skadas eller tystas.",
                "stöd": "En angripare söker efter den äldre fredsgisslan.",
                "framgång": "Byt eskort vid varje gränspost.",
                "bakslag": "Bevara vittnesmålet.",
                "routes": [
                  {
                    "approach": "Vittnet kan namnge angriparen offentligt.",
                    "description": "En angripare söker efter den äldre fredsgisslan."
                  },
                  {
                    "approach": "Vittnet skadas eller tystas.",
                    "description": "En angripare söker efter den äldre fredsgisslan."
                  }
                ]
              },
              {
                "label": "Befria tillfångatagna fredsförespråkare",
                "villkor": "Byt fångar genom vittne eller smyg in via flodporten.",
                "via": "Fångarna ansluter till räddningsgruppen. / Borgen låser in fler fångar.",
                "stöd": "Fredsförespråkare hålls i en återöppnad gränsborg.",
                "framgång": "Larma familjer på båda sidor om muren.",
                "bakslag": "Befria fredsförespråkarna.",
                "routes": [
                  {
                    "approach": "Fångarna ansluter till räddningsgruppen.",
                    "description": "Fredsförespråkare hålls i en återöppnad gränsborg."
                  },
                  {
                    "approach": "Borgen låser in fler fångar.",
                    "description": "Fredsförespråkare hålls i en återöppnad gränsborg."
                  }
                ]
              },
              {
                "label": "Rädda familjer som splittrats av den stängda gränsen",
                "villkor": "För dem genom köksgången eller ledsaga dem längs flodbanken.",
                "via": "Familjer återförenas i skydd. / En grupp fastnar på fel sida.",
                "stöd": "Familjer står åtskilda medan portarna stängs.",
                "framgång": "Lämna en signal och återvänd efter den andra gruppen.",
                "bakslag": "Återförena splittrade familjer.",
                "routes": [
                  {
                    "approach": "Familjer återförenas i skydd.",
                    "description": "Familjer står åtskilda medan portarna stängs."
                  },
                  {
                    "approach": "En grupp fastnar på fel sida.",
                    "description": "Familjer står åtskilda medan portarna stängs."
                  }
                ]
              },
              {
                "label": "Avslöja de sammansvurna krigarätterna",
                "villkor": "Jämför fanan med garnisonens register eller låt vittnet peka ut ledaren.",
                "via": "Sammansvärjningen namnges med belägg. / Befälhavarna avfärdar vittnet.",
                "stöd": "En fana från krigarätten finns bland angriparnas utrustning.",
                "framgång": "Säkra två oberoende vittnesmål.",
                "bakslag": "Avslöja dem som ordnade massakern.",
                "routes": [
                  {
                    "approach": "Sammansvärjningen namnges med belägg.",
                    "description": "En fana från krigarätten finns bland angriparnas utrustning."
                  },
                  {
                    "approach": "Befälhavarna avfärdar vittnet.",
                    "description": "En fana från krigarätten finns bland angriparnas utrustning."
                  }
                ]
              },
              {
                "label": "Förhindra att gamla gränsborgar åter blir centrum för kriget",
                "villkor": "Förstöra förrådet eller övertala vakterna att öppna porten.",
                "via": "Borgen kan inte användas som krigsbas. / Vapen flyttas till nästa borg.",
                "stöd": "En gammal borg fylls med vapen.",
                "framgång": "Följ proviantvägen mellan borgarna.",
                "bakslag": "Hindra återupprustningen.",
                "routes": [
                  {
                    "approach": "Borgen kan inte användas som krigsbas.",
                    "description": "En gammal borg fylls med vapen."
                  },
                  {
                    "approach": "Vapen flyttas till nästa borg.",
                    "description": "En gammal borg fylls med vapen."
                  }
                ]
              },
              {
                "label": "Hjälpa soldater från båda rikena att göra gemensamt motstånd mot krigshetsarna",
                "villkor": "Visa dem vittnesmålet eller ordna ett möte under vapenvila.",
                "via": "De vägrar anfalla och skyddar varandras civila. / Krigshetsare tar befälet.",
                "stöd": "Soldater på var sida får order att anfalla varandra.",
                "framgång": "Låt en soldat från vardera sidan föra första budet.",
                "bakslag": "Bygg gemensamt motstånd.",
                "routes": [
                  {
                    "approach": "De vägrar anfalla och skyddar varandras civila.",
                    "description": "Soldater på var sida får order att anfalla varandra."
                  },
                  {
                    "approach": "Krigshetsare tar befälet.",
                    "description": "Soldater på var sida får order att anfalla varandra."
                  }
                ]
              },
              {
                "label": "Föra den unga tronföljaren inför hennes egen armé innan det avgörande slaget börjar",
                "villkor": "Följ vattenvägen med vittnet eller gå genom borgporten med en vapenvila.",
                "via": "Hon hinner tala innan slaget och kan avvisa anspråk på henne. / Vägen röjer henne och slaget börjar.",
                "stöd": "Hennes armé marscherar mot gränsen före slaget.",
                "framgång": "Skicka hennes ord i förväg med familjer över gränsen.",
                "bakslag": "Ge henne möjlighet att försöka stoppa armén.",
                "routes": [
                  {
                    "approach": "Hon hinner tala innan slaget och kan avvisa anspråk på henne.",
                    "description": "Hennes armé marscherar mot gränsen före slaget."
                  },
                  {
                    "approach": "Vägen röjer henne och slaget börjar.",
                    "description": "Hennes armé marscherar mot gränsen före slaget."
                  }
                ]
              }
            ],
            "ending": true
          }
        ]
      }
    }
  },
  "opening": {
    "scene": {
      "plats": "fredsavtalets-samling",
      "personer": [
      "expert"
      ]
    },
    "place": {
      "krav": "Samlingsplats där delegater från två hov möts under fredsavtalets högtid."
    },
    "people": {
      "expert": {
        "kind": "person",
        "roll": "ceremonivärd",
        "krav": "Håller ordningen under fredsavtalets högtid och kan föra rollpersonerna till båda hovens delegater."
      }
    },
    "read": "Delegater från två rivaliserande riken har samlats för fredsavtalets högtid. Rollpersonerna finns på plats när en akut händelse ändrar tronföljdens framtid.",
    "choice": "Håll delegater och vittnen samlade medan de berörda själva anger sina villkor.",
    "goal": "Hjälp den unga fredsgisslan och de berörda människorna att fatta egna beslut innan hovens kris blir krig.",
    "actionId": "samla-delegater",
    "action": {
      "label": "Samla delegaterna kring deras egna vittnesmål",
      "villkor": "En av hovens delegater försöker lämna platsen innan uppgifterna har hörts.",
      "via": "Be ceremonivärden öppna rummet för ett gemensamt vittnesmål; låt varje berörd part tala själv.",
      "stöd": "Ceremonivärden känner mötesordningen och kan samla ett vittne från vardera hovet.",
      "framgång": "Delegaterna hör samma redogörelse och kan inte hänvisa till olika versioner.",
      "bakslag": "En delegat går innan vittnet hunnit tala och hovet börjar agera på sin egen berättelse."
    }
  },
  "paket": {
    "A": {
      "titel": "En krona av blod",
      "orsak": "En mäktig släkting undanröjer arvingar för att tvinga fram ett sonäktenskap och ta kontroll över kronan.",
      "hot": "Den bortförda tronföljaren ska giftas bort innan rollpersonerna når henne.",
      "mal": "Hitta henne och bryt kuppens kontroll före tvångsäktenskapet.",
      "belagg": "Sändebudets varning knyter de kungliga dödsfallen till samma mordkedja.",
      "avgorande": "Tronföljaren räddas men måste välja om hon gör anspråk på kronan; rollpersonerna kan rädda hennes liv utan att rädda det liv hon önskar.",
      "utanIngripande": "Kuppmakaren för tronföljaren hem, tvingar fram äktenskapet och tar makten medan fosterfamiljen får skulden.",
      "efterspel": [
        {
          "villkor": "Hon gör anspråk på kronan på egna villkor.",
          "fojld": "Kuppen faller; hon bär kronan och förlorar möjligheten till det tidigare livet."
        },
        {
          "villkor": "Hon vägrar kronan efter att ha räddats.",
          "fojld": "Hennes val består men kuppens maktvakuum hotar fosterhemmet och freden."
        }
      ]
    },
    "B": {
      "titel": "De älskande vid världens gräns",
      "orsak": "En utländsk allians finansierar motstånd vid båda hoven och vill förhindra en möjlig kronförening.",
      "hot": "Den bortförde tronföljaren ska mördas och födelseriket skuldbeläggas.",
      "mal": "Rädda tronföljaren och hindra att en falsk dödsberättelse startar krig.",
      "belagg": "Alliansens finansiering och planerade falska skuld måste kunna avslöjas.",
      "avgorande": "Efter räddningen väljer paret mellan abdikation och att göra anspråk på båda kronorna.",
      "utanIngripande": "Tronföljaren mördas, födelseriket anklagas och fredens slut görs till förevändning för krig.",
      "efterspel": [
        {
          "villkor": "De abdikerar.",
          "fojld": "Fredsmotståndare kan ta makten i båda rikena."
        },
        {
          "villkor": "De gör anspråk på dubbelkronan.",
          "fojld": "En politisk förening kan utlösa storkrig."
        },
        {
          "villkor": "De skapar en ny ordning.",
          "fojld": "Hoven bestrider ordningen; stöd måste vinnas hos gränsstäder och båda arméerna."
        }
      ]
    },
    "C": {
      "titel": "När fredens barn dör",
      "orsak": "Revanschister från båda rikena iscensätter en massaker för att bryta de personliga fredsbanden.",
      "hot": "Brand, ras och samlande arméer gör räddningen och fredsförsöket brådskande.",
      "mal": "Rädda överlevande och föra arvtagaren till armén innan slaget börjar.",
      "belagg": "En svårt skadad äldre fredsgisslan känner igen några angripare.",
      "avgorande": "Freden kan räddas om arvtagaren accepterar kronan och lämnar fosterlandet; hon kan vägra bli ännu ett barn offrat för traditionen.",
      "utanIngripande": "Överlevande splittras, revanschisterna får krig och arvtagaren förlorar sitt hem utan att kunna påverka arméerna.",
      "efterspel": [
        {
          "villkor": "Hon återvänder och accepterar kronan.",
          "fojld": "Hon försöker stoppa arméerna men offrar sin framtid och sitt älskade fosterland."
        },
        {
          "villkor": "Hon återvänder men avvisar äganderättsanspråket.",
          "fojld": "Hon riskerar att kallas förrädare och kan förlora hemmet; fredens utgång beror på arméernas svar."
        }
      ]
    }
  },
  "bindningar": [

  ],
  "tidsforlopp": [

  ]
};
export default story;
