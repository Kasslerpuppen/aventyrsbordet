import {materializeBlueprint,validateBlueprintBindings,profileFits} from './blueprint-world.js';
import {generateName} from './names.js';
const place=(id,label,caps,description,preposition='vid')=>({id,label,caps:['land','spreadPlace',...caps],layouts:['open'],description,preposition,features:{}});
const nodeSets={
  giftPlace:{origin:['Gravkammaren','Kummelporten'],originPhysical:'En sönderslagen stenlucka leder ner till nischer där silverföremål har legat. Omkullvälta offerkärl står kvar på golvet.',middle:['Brostugan','Askgården','Klövergården','Lyktboden'],physical:'Här har människor tagit emot silver och andra gåvor från resande. Smala stigar leder till de andra gårdarna.'},
  waterPlace:{origin:['Gravbrunnen','Kryptkällan'],originPhysical:'Vatten rinner genom en gravkammare och vidare ut i grunda rännor. En låg avsats når fram till platsen där fyndet ligger.',middle:['Stenkvarnen','Källhuset','Vattenrännorna','Lindbrunnen'],physical:'En brunn och öppna vattenrännor förbinder platsen med de närliggande gårdarna. Träskivor kan stänga varje ränna för sig.'},
  songPlace:{origin:['Klockruinen','Benhallen'],originPhysical:'Ett valv under den öppnade graven förstärker varje ljud. En smal trappa leder ner till en torr avsats.',middle:['Värdshuset','Tornbacken','Samlingssalen','Marknadsängen'],physical:'Folk brukar samlas här för sång och spel. Stigarna mellan gårdarna används av samma resande.'},
  restPlace:{origin:['Gravvalvet','Hällgraven'],originPhysical:'Besökare har sovit i skydd under gravens överhäng. Filtar och släckta eldar finns kvar intill den öppnade kammaren.',middle:['Vägstugan','Skogshärbärget','Vindskydden','Rastgården'],physical:'Eldstad och avskilda sovplatser ger skydd åt dem som färdas mellan gårdarna.'}
};
const places=[place('spread-home','Byn',['home','giftPlace','waterPlace','songPlace','restPlace'],'En by med brunn, värdshus och stigar till gårdarna omkring.','i')];
for(const [cap,set]of Object.entries(nodeSets)){
  set.origin.forEach((name,i)=>places.push(place('origin-'+cap+'-'+i,name,[cap,'origin'],'En gammal gravplats som öppnats på nytt. '+set.originPhysical,'i')));
  set.middle.forEach((name,i)=>places.push(place('node-'+cap+'-'+i,name,[cap,'middle'],set.physical)));
  ['Lindkapellet','Ängsgården'].forEach((name,i)=>places.push(place('refuge-'+cap+'-'+i,name,[cap,'refuge'],'En skyddad gård där barn och vuxna samlats undan faran. '+set.physical)));
}
places.push(
  place('spring-roots','Källan under rötterna',['holySpring'],'En källa rinner fram mellan tjocka rötter. Vattenytan speglar ansikten som inte står där. Använd en skopa på ett långt skaft; rötterna sluter sig om en hand som förs ner i vattnet.'),
  place('spring-stones','Silverögat',['holySpring'],'En klar källa ligger bakom en smal stenklyfta. Den som ska hämta vattnet behöver först säkra vägen tillbaka över de lösa stenarna.'),
  place('bell-spire','Den stumma stapeln',['bellRuin'],'En sönderfallen klockstapel har en nisch kvar under det lutande golvet. Säkra golvet innan någon klättrar ner i nischen.'),
  place('bell-vault','Klangvalvet',['bellRuin'],'En trappa leder ner till ett valv vars tak ger ifrån sig skarpa toner. De lösa stegen behöver fästas innan redskapet bärs upp.'),
  place('name-crypt','Stenhuggarboden',['nameFragments'],'Runbitarna som togs ur graven har lagts i bodens källare. Takbjälkarna har fallit ner över trappan. Stötta dem innan någon går ner för att hämta bitarna.'),
  place('name-mound','Runverkstaden',['nameFragments'],'De räddade runbitarna ligger i verkstadens förråd. En stor rot har tryckt loss väggen ovanför dörren. Håll stenen på plats medan bitarna bärs ut.')
);
const cause=(id,definite,caps,description)=>({id,kind:'curseSource',definite,indefinite:definite,caps:['curseAnchor','graspable','nameBound','toneBound',...caps],description});
const objects=[
  cause('grave-chest','gravkistan',['graveSilver','voiced'],'En öppnad gravkista med silver som svartnar när någon tar i det.'),
  cause('grave-purse','silverpungen',['graveSilver'],'En silverbroderad pung som togs ur en grav. Det finns mer silver i den än den kan rymma.'),
  cause('grave-crown','gravkransen',['submersible','voiced'],'En järnkrans från en grav. En svart spegelbild följer den i vatten.'),
  cause('grave-ring','silverringen',['submersible'],'En tung silverring med en bortskrapad namnruna.'),
  cause('bone-flute','benflöjten',['resonant','voiced'],'En benflöjt som spelar en kort melodi när ingen rör den.'),
  cause('grave-clapper','klockkläppen',['resonant'],'En klockkläpp med en felvänd gravruna. Även utan en klocka ger den ifrån sig en kort melodi.'),
  cause('shadow-idol','stenbilden',['shadowBound','voiced'],'En liten stenbild vars skugga rör sig oberoende av ljuset.'),
  cause('grave-mask','gravmasken',['shadowBound'],'En gravmask som kastar en människas skugga även när den ligger på marken.'),
  {id:'grave-ward',kind:'curseWard',caps:['wardsCurse'],definite:'gravskyddsamuletten',indefinite:'en gravskyddsamulett',description:'En amulett som skyddar bäraren och den burna utrustningen mot gravförbannelser. Skyddet upphör om amuletten tas av; den botar inte en förbannelse som redan har fäst.'},
  {id:'dawn-water',kind:'curseRemedy',caps:['cleansingWater'],definite:'källvattnet',indefinite:'vatten ur den heliga källan',description:'Klart källvatten vars kraft består även sedan solen gått upp.'},
  {id:'pure-bell',kind:'curseRemedy',caps:['trueTone'],definite:'den lilla silverklockan',indefinite:'en liten silverklocka',description:'En silverklocka vars klang får förbannelsens märken att spricka.'},
  {id:'pure-fork',kind:'curseRemedy',caps:['trueTone'],definite:'stämgaffeln av silver',indefinite:'en stämgaffel av silver',description:'En stämgaffel vars rena ton bryter den dödas grepp.'},
  {id:'grave-shards',kind:'curseRemedy',caps:['graveName'],definite:'de bortslagna runbitarna',indefinite:'runbitar från den namnlösa graven',description:'Stenbitar som tillsammans bildar namnet som slogs bort när graven öppnades.'}
];
export const spreadProfiles={places,objects,support:[]};
export function refreshSpreadBindings(a,allPlaces){
  for(const [key,b]of Object.entries(a.bindings.places)){
    const card=allPlaces.find(p=>p.id===b.entityId),p=card?.blueprintProfile;if(!p)continue;b.name=card.name;b.preposition=p.preposition;b.features={description:p.description};
    b.geography=key==='entry'?'hemorten':key==='origin'?'en timmes färd norr om '+a.settlement:key==='reserve'?'en halvtimmes färd väster om '+a.settlement:key==='source'?'på andra sidan skogsbrynet vid '+a.settlement:key==='east'?'strax öster om '+a.settlement:'strax väster om '+a.settlement;
  }
  const cause=a.bindings.objects.cause,remedy=a.bindings.objects.remedy;
  if(a.situation.requirements.objects.remedy.bindTo&&remedy.boundTo!==cause.entityId){remedy.boundTo=cause.entityId;remedy.trueName=cause.trueName;}
}
export function materializeSpread(data,options){
  const used=new Set(),world=materializeBlueprint(data,{...options,profiles:spreadProfiles,choose:pool=>{
    if(pool.every(p=>p.layouts)){const available=pool.filter(p=>!used.has(p.id));if(!available.length)throw Error('Det finns inte tillräckligt många olika platser.');const p=options.choose(available);used.add(p.id);return p;}return options.choose(pool);
  }});
  for(const [key,b]of Object.entries(world.bindings.places)){const card=world.places.find(p=>p.id===b.entityId);card.name=key==='entry'?options.settlement:card.blueprintProfile.label;card.description=card.blueprintProfile.description;card.use=data.situation.locations.find(p=>p.key===key).do;}
  world.bindings.region={name:options.settlement};world.bindings.objects.cause.trueName=generateName({kind:'person',ancestry:'Människa',pick:options.choose,exclude:world.npcs.map(n=>n.name)}).name;
  refreshSpreadBindings({situation:data.situation,bindings:world.bindings,settlement:options.settlement},world.places);
  return world;
}
export function validateSpreadBindings(a,npcs,places){
  if(!validateBlueprintBindings(a,npcs,places)||a.bindings.region?.name!==a.settlement)return false;
  for(const [key,need]of Object.entries(a.situation.requirements.places)){const b=a.bindings.places[key],card=places.find(p=>p.id===b.entityId);if(!card||!profileFits({...card.blueprintProfile,kind:'place'},need)||typeof b.preposition!=='string'||typeof b.geography!=='string')return false;}
  const {cause,remedy}=a.bindings.objects;return typeof cause.trueName==='string'&&(!a.situation.requirements.objects.remedy.bindTo||remedy.boundTo===cause.entityId&&remedy.trueName===cause.trueName);
}
