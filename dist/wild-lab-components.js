// Lexical forms are owned by the component. The skeleton never assumes a
// garment, colour, light source or a particular way of identifying the target.
export const personIdentifiers=[
  {id:'wine_scarf',label:'Vinröd halsduk',tags:['fabric','footwear'],lastSeen:'bar en vinröd halsduk',visual:'den vinröda halsduken',fragment:'en vinröd tråd',fragments:'vinröda trådar',footprints:'stövelavtryck med ett snett hack i vänster häl',proof:'Be {{target}} lämna några trådar ur halsduken och ett personligt besked till {{sibling}}.'},
  {id:'green_coat',label:'Grön rock med lagad ärm',tags:['fabric','footwear'],lastSeen:'bar en grön rock med en ljust lagad ärm',visual:'den gröna rocken och den ljusa ärmlagningen',fragment:'en ljus tråd från ärmlagningen',fragments:'ljusa trådar från ärmlagningen',footprints:'smala stövelavtryck med tre nitar i sulan',proof:'Be {{target}} beskriva det som finns insytt i rockens lagade ärm och lämna ett personligt besked till {{sibling}}.'},
  {id:'raven_clasp',label:'Korpformat bronsspänne',tags:['token','footwear'],lastSeen:'bar ett stort korpformat bronsspänne på bröstet',visual:'det stora korpformade spännet',fragment:'en avbruten bronsfjäder från spännet',fragments:'små bronsfjädrar från det skadade spännet',footprints:'avtryck efter mjuka läderstövlar med en lagning tvärs över höger sula',proof:'Be {{target}} låna ut det korpformade spännet och lämna ett personligt besked till {{sibling}}.'}
];

export const relevantObjects=[
  {id:'candle',label:'Ljus i järnljusstake',tags:['light','rigid','portable'],indefinite:'ett ljus i en järnljusstake',definite:'ljuset'},
  {id:'silver_lantern',label:'Silverlykta',tags:['light','rigid','portable','valued'],indefinite:'en silverlykta',definite:'silverlyktan'},
  {id:'copper_lantern',label:'Kopparlykta med blått glas',tags:['light','rigid','portable','valued'],indefinite:'en kopparlykta med blått glas',definite:'kopparlyktan'},
  {id:'moon_crystal',label:'Lysande månkristall',tags:['light','rigid','portable','valued'],indefinite:'en lysande månkristall',definite:'månkristallen'},
  {id:'bronze_bell',label:'Bronsklocka',tags:['sound','clapper','rigid','portable','valued'],indefinite:'en liten bronsklocka',definite:'bronsklockan'},
  {id:'silver_bell',label:'Handklocka av silver',tags:['sound','clapper','rigid','portable','valued'],indefinite:'en handklocka av silver',definite:'silverklockan'},
  {id:'carved_staff',label:'Snidad stav',tags:['rigid','portable','valued'],indefinite:'en snidad stav med ett bärnstenshuvud',definite:'staven'},
  {id:'map_case',label:'Kartfodral av koppar',tags:['rigid','portable','valued'],indefinite:'ett kartfodral av koppar',definite:'kartfodralet'}
];

export const searchTrails=[
  {id:'footprints',label:'Avtryck',requiresTags:['footwear'],entry:'I {{trailSurface}} syns {{footprints}}. {{sibling}} känner igen mönstret i sulan.',follow:'Följ avtrycken fram till {{trailJunction}}. {{routeLink}}',
    byMedium:{water:'Vid kanten syns också färska dragmärken efter en båtköl. De pekar mot leden mellan de sjunkna taken.',ground:'Samma avtryck fortsätter längs leden. De är tydligare i sänkorna där marken fortfarande är fuktig.'}},
  {id:'fibres',label:'Tygrester',requiresTags:['fabric'],entry:'Vid {{snagPoint}} har {{fragment}} fastnat.',follow:'Fram till {{trailJunction}} finns {{fragments}} längs vägen. {{routeLink}}',
    byMedium:{water:'Resterna sitter på pålar och förtöjningsringar längs vattenleden.',ground:'Resterna sitter på de grenar som hänger ut över leden.'}},
  {id:'broken_token',label:'Delar av ett kännetecken',requiresTags:['token'],entry:'Vid {{snagPoint}} ligger {{fragment}}.',follow:'Små delar av samma skadade föremål ligger fram till {{trailJunction}}. {{routeLink}}',
    byMedium:{water:'En likadan del sitter i en spricka i bryggan där båtarna måste passera.',ground:'En likadan del ligger där leden viker av från den vanliga vägen.'}}
];
