import {generateName} from './names.js';

// Presentation is selected only after the situation and its requirements exist.
// A profile declares its capabilities; the matcher knows no profile pairs.
export const worldProfiles={
  places:[
    {id:'dry-cave',label:'Torrgrottan',caps:['land','shelter','naturalShelter'],layouts:['open'],description:'En torr grotta med fast golv, bred ingång och en hög avsats där ett vaktlag kan hålla uppsikt.'},
    {id:'rock-hall',label:'Bergsalen',caps:['land','shelter','naturalShelter'],layouts:['open'],description:'En naturlig bergsal med torr sovyta och en tydligt avgränsad plats för lastdjur.'},
    {id:'rune-circle',label:'Runringen',caps:['land','work','runeSite'],layouts:['open'],description:'En ring av resta stenar med bevarade skyddsrunor och fri arbetsyta för en skyddsrit.'},
    {id:'rune-court',label:'Rungården',caps:['land','work','runeSite'],layouts:['open'],description:'En stensatt gård med en hel skyddsruna och plats för dem som ska omfattas av riten.'},
    {id:'ford',label:'Stenvadet',caps:['land','water','travel','shallowCrossing'],layouts:['open'],description:'Ett grunt vad med fast botten och fästpunkter för en ledlina på båda stränderna.'},
    {id:'gravel-ford',label:'Grusvadet',caps:['land','water','travel','shallowCrossing'],layouts:['open'],description:'En grund grusbank korsar vattnet. Träd på båda stränderna kan bära en ledlina.'},
    {id:'well-yard',label:'Brunnsgården',caps:['land','water','waterwork','work','shelter','storage','travel'],layouts:['entries','critical','split','changing','cutoff','guarded','hazard','open'],description:'En gård med en djup brunn, vattenrännor och ett tak över arbetsytan.'},
    {id:'mill-yard',label:'Kvarngården',caps:['land','water','waterwork','work','shelter','storage','travel','embarkation'],layouts:['entries','critical','split','changing','cutoff','guarded','hazard','open'],description:'En kvarngård med en uppsamlingsdamm, lastbrygga och separata arbetsrum.'},
    {id:'water-house',label:'Vattenhuset',caps:['land','water','waterwork','work','shelter','storage'],layouts:['entries','critical','split','changing','cutoff','guarded','hazard','open'],description:'Ett stenhus med en brunn och träledningar som för vatten till flera behållare.'},
    {id:'toll-yard',label:'Tullgården',caps:['land','work','shelter','storage','travel','controlledPassage'],layouts:['entries','critical','split','cutoff','guarded','hazard','open'],description:'En inhägnad gård med magasin och en port som reglerar vägen genom området.'},
    {id:'gate-bridge',label:'Portbron',caps:['land','water','work','shelter','travel','controlledPassage'],layouts:['entries','critical','split','changing','cutoff','guarded','hazard','open'],description:'En bro med bevakningsrum, gångbana och ett verk som öppnar och stänger porten.'},
    {id:'canal-station',label:'Slussgården',caps:['land','water','waterwork','work','storage','shelter','travel','controlledPassage','embarkation'],layouts:['entries','critical','split','changing','cutoff','guarded','hazard','open'],description:'En slussgård med gångbro, portverk och en lastbrygga vid färdvägen.'},
    {id:'quay',label:'Lastbryggan',caps:['land','water','work','shelter','storage','travel','embarkation'],layouts:['entries','critical','split','changing','cutoff','guarded','hazard','open'],description:'En brygga med väntplats, lastskjul och två vägar upp till land.'},
    {id:'supply-yard',label:'Lastgården',caps:['land','work','shelter','storage','travel'],layouts:['entries','critical','split','cutoff','guarded','hazard','open'],description:'En lastgård med magasin, uppställningsplatser och en avskild gårdsport.'},
    {id:'shelter',label:'Gästgården',caps:['land','work','shelter','storage','travel'],layouts:['entries','critical','split','cutoff','guarded','hazard','open'],description:'En gård där resande kan vila och lägga sin packning under tak.'},
    {id:'temple',label:'Tempelgården',caps:['land','work','shelter','storage','travel'],layouts:['entries','critical','split','cutoff','guarded','hazard','open'],description:'En tempelgård med en stor sal, förrådsrum och en avskild ingång.'},
    {id:'camp',label:'Rastlägret',caps:['land','shelter','travel'],layouts:['entries','critical','split','cutoff','guarded','hazard','open'],description:'En rastplats med eldstäder, enkla vindskydd och tydliga stigar åt flera håll.'},
    {id:'tower',label:'Varningstornet',caps:['land','signal','shelter','travel'],layouts:['entries','critical','split','cutoff','guarded','hazard','open'],description:'Ett varningstorn med en klocka och fri sikt till nästa signalplats.'},
    {id:'wall-post',label:'Murposten',caps:['land','signal','shelter','travel'],layouts:['entries','critical','split','cutoff','guarded','hazard','open'],description:'En bevakad murpost med en klocka och ett skyddat rum för signaljournalerna.'},
    {id:'bell-yard',label:'Klockgården',caps:['land','signal','shelter','travel'],layouts:['entries','critical','split','cutoff','guarded','hazard','open'],description:'En gård kring en varningsklocka, med en öppen signalplats och ett litet förråd.'},
    {id:'trade-caravan',label:'Handelsföljet',caps:['land','mobile','travel','storage','work','shelter'],layouts:['moving'],description:'Ett följe med kärror, lastdjur och ett läger som flyttas efter dagens färd.'},
    {id:'work-caravan',label:'Arbetsföljet',caps:['land','mobile','travel','storage','work','shelter'],layouts:['moving'],description:'Ett resande arbetslag med lastkärror, verktyg och flyttbara tält.'}
  ],
  support:[
    {id:'separate-water',kind:'support',caps:['waterwork','carriesSupplies','providesSafety'],resources:'en separat brunn och rena vattenkärl som inte varit i kontakt med det påverkade vattnet',action:'Hämta vatten ur den separata brunnen, håll kärlen åtskilda från de tidigare använda och lämna vattnet direkt till dem som behöver det.'},
    {id:'separate-goods',kind:'support',caps:['storage','carriesSupplies','carriesRelief','providesSafety'],resources:'ett avskilt förråd med mat, virke och skyddsamuletter som aldrig har öppnats bland de märkta kollina',action:'Kontrollera packningen i det avskilda förrådet. För den nödvändiga hjälpen direkt till mottagarna utan att blanda den med de påverkade varorna.'},
    {id:'isolated-care',kind:'support',caps:['travel','carriesSupplies','carriesPeople','carriesRelief','providesSafety'],resources:'en avskild rastplats med mat, skydd och hjälp mot runans verkan',action:'Ordna en frivillig evakuering till den avskilda rastplatsen. Håll de påverkade resandena skilda från den vanliga färdvägen och för över mat och hjälp utan nya besök mellan lägren.'},
    {id:'light-warning',kind:'support',caps:['signal','providesSafety'],resources:'signallyktor, överenskomna ljussignaler och bud som kan nå de andra posterna',action:'Kom överens med de andra posterna om ljussignaler och skicka bud till dem som inte kan se lyktorna. Kontrollera att en varning når fram innan klocksignalen stängs av.'}
  ],
  objects:[
    {id:'well-ox',kind:'animal',caps:['mobile','hauling','cloven','heavy'],definite:'brunnsoxen',indefinite:'en brunnsoxe',description:'Ett stort dragdjur som kan driva vattenuttagets verk.',trace:'Färska klövavtryck',effect:'Tunga lass har nyligen släpats där inga hjulspår syns.'},
    {id:'draft-buffalo',kind:'animal',caps:['mobile','hauling','cloven','heavy'],definite:'dragbuffeln',indefinite:'en dragbuffel',description:'Ett tungt, tränat dragdjur med klövar och bred dragsele.',trace:'Djupa klövavtryck',effect:'Breda släpmärken visar att ett tungt lass dragits fram utan vagn.'},
    {id:'rye',kind:'material',caps:['mobile','divisible','germinates','grain'],definite:'såddrågen',indefinite:'ett parti såddråg',description:'Grobart utsäde som behöver hållas torrt och räcker till den planerade sådden.',trace:'Spillda rågkorn och hjulspår efter en säckkärra',effect:'En provsådd remsa innehåller samma mörka rågkorn som det saknade partiet.'},
    {id:'barley',kind:'material',caps:['mobile','divisible','germinates','grain'],definite:'rödkornet',indefinite:'ett parti rödkorn',description:'Grobart korn med ett igenkännligt rött skal, avsett för nästa sådd.',trace:'Spillda röda sädeskorn och hjulspår efter en säckkärra',effect:'Någon har provsått en remsa med samma röda korn som det saknade partiet.'},
    {id:'seal',kind:'tool',caps:['mobile','opensGate','contactActivation','fragile'],definite:'öppningssigillet',indefinite:'ett öppningssigill',description:'Ett ömtåligt redskap som öppnar den spärrade förbindelsen vid beröring.',trace:'Släpmärken efter en transportkista med särpräglade järnbeslag',effect:'Ett sidolås med samma gamla låssystem har nyligen öppnats utan åverkan.'},
    {id:'rune-key',kind:'tool',caps:['mobile','opensGate','contactActivation','fragile'],definite:'runnyckeln',indefinite:'en runnyckel',description:'Ett ömtåligt redskap vars runor måste läggas mot förbindelsens låsfäste.',trace:'Släpmärken efter en transportkista med ett ovanligt mönster av järnbeslag',effect:'Ett sidolås av samma slag har öppnats med ett runredskap utan att brytas upp.'},
    {id:'ledger',kind:'records',caps:['names','times','routes','written'],definite:'räkneboken',indefinite:'en räknebok',description:'Daterade anteckningar visar mottagare, mängder och färdvägar.'},
    {id:'journal',kind:'records',caps:['names','times','routes','written'],definite:'journalen',indefinite:'en journal',description:'En bunden journal med namn, tidpunkter och uppgifter om vad som förts vidare.'},
    {id:'lists',kind:'records',caps:['names','times','routes','written'],definite:'förteckningarna',indefinite:'ett knippe förteckningar',description:'Daterade blad som anger mottagare och vilka färdvägar som använts.'},
    {id:'rune-stone',kind:'cause',caps:['damaged','rune','submersible','stationary'],definite:'den spruckna runstenen',indefinite:'en sprucken runsten',description:'En skadad runsten vars skyddsruna nu sprider en förbannelse.'},
    {id:'rune-slab',kind:'cause',caps:['damaged','rune','submersible','stationary'],definite:'den kluvna runplattan',indefinite:'en kluven runplatta',description:'En kluven stenplatta med en felvänd skyddsruna.'},
    {id:'packing-mark',kind:'cause',caps:['damaged','mark','transferable'],definite:'det gamla packmärket',indefinite:'ett gammalt packmärke',description:'Ett förbannat märke som överförs mellan kollin när de öppnas tillsammans.'},
    {id:'stamp-mark',kind:'cause',caps:['damaged','mark','transferable'],definite:'den brutna lagerstämpeln',indefinite:'en bruten lagerstämpel',description:'En förbannad stämpelbild som fastnar på packningen och kan föras vidare.'},
    {id:'tone-plate',kind:'cause',caps:['damaged','resonant'],definite:'den spruckna tonplattan',indefinite:'en sprucken tonplatta',description:'En skadad klockdel som förvränger signalen till en förbannad tonföljd.'},
    {id:'bell-tongue',kind:'cause',caps:['damaged','resonant'],definite:'den spruckna klockkläppen',indefinite:'en sprucken klockkläpp',description:'En skadad klockkläpp som får klockan att återge en förbannad tonföljd.'},
    {id:'old-charter',kind:'document',caps:['ancient','legal'],definite:'det gamla fribrevet',indefinite:'ett gammalt fribrev',description:'En äldre handling på ett språk som styrker den berörda gruppens rätt.'},
    {id:'old-agreement',kind:'document',caps:['ancient','legal'],definite:'det gamla rättsbrevet',indefinite:'ett gammalt rättsbrev',description:'En äldre rättshandling vars lydelse behöver tydas före rådets prövning.'},
    {id:'water-barrel',kind:'stock-water',caps:['stored','countable'],definite:'vattentunnan',indefinite:'en vattentunna',description:'Ett förråd av rent vatten, uppmätt i lika stora hinkar.'},
    {id:'water-cistern',kind:'stock-water',caps:['stored','countable'],definite:'vattenbehållaren',indefinite:'en vattenbehållare',description:'En behållare med uppmätt rent vatten och ett avskilt tappställe.'},
    {id:'sleeping-hall',kind:'stock-shelter',caps:['stored','countable'],definite:'skyddssalen',indefinite:'en skyddssal',description:'En skyddad sal där golvytan kan delas i tydliga platser för människor och lastdjur.'},
    {id:'shelter-court',kind:'stock-shelter',caps:['stored','countable'],definite:'vindskydden',indefinite:'en samling vindskydd',description:'Skyddade platser som kan användas av olika grupper vid olika tider.'},
    {id:'cure-chest',kind:'stock-cure',caps:['stored','countable'],definite:'motmedelskistan',indefinite:'en motmedelskista',description:'Ett förråd med förseglade, lika stora flaskor av det magiska motmedlet.'},
    {id:'cure-cabinet',kind:'stock-cure',caps:['stored','countable'],definite:'motmedelsförrådet',indefinite:'ett motmedelsförråd',description:'Ett låst förråd med förseglade flaskor som kan räknas inför mottagarna.'},
    {id:'ferry',kind:'stock-transport',caps:['stored','countable'],definite:'färjan',indefinite:'en färja',description:'En färja med avgränsade lastplatser och möjlighet att återvända efter en överfart.'},
    {id:'ferry-barge',kind:'stock-transport',caps:['stored','countable'],definite:'färjepråmen',indefinite:'en färjepråm',description:'En flatbottnad färjepråm med avgränsade platser för resande och djur.'}
  ]
};

export const profileFits=(profile,need)=>profile.kind===need.kind||need.kind==='place'
  ?(need.requires??[]).every(cap=>(profile.caps??[]).includes(cap))&&(!need.layout||profile.layouts?.includes(need.layout))
  :false;

const genitive=name=>/[sxz]$/iu.test(name)?name:name+'s';
const professionTitle={'färjevakt':'Färjevakten','örtmästare':'Örtmästaren','arkivarie':'Arkivarien','värdshusvärd':'Värdshusvärden','kurir':'Kuriren','stigfinnare':'Stigfinnaren','handelsombud':'Handelsombudet','tidigare vakt':'Den före detta vakten','reliksamlare':'Reliksamlaren','tempelvakt':'Tempelvakten'};
export const personName=(npc,form)=>form==='possessive'?genitive(npc.name):form==='introduction'?(professionTitle[npc.profession]?professionTitle[npc.profession]+' ':'')+npc.name:npc.name;

export function materializeBlueprint(data,{choose,npcFactory,makeId,settlement,recentNames=[],profiles=worldProfiles}={}){
  if(!data.situation?.requirements||!data.situation.goal)throw Error('Bygg handling och krav innan världen rollbesätts.');
  const s=data.situation,npcs=[],cast=[];
  for(const actor of s.actors){
    const npc=npcFactory(actor,[...recentNames,...npcs.map(x=>x.name)]);
    if(!npc?.id||!npc.name||!npc.profession)throw Error('NPC-generatorn lämnade ingen fullständig person.');
    npcs.push(npc);cast.push({key:actor.key,label:actor.label,need:actor.goal,tags:[...actor.tags],npcId:npc.id});
  }
  const bindings={objects:{},groups:{},places:{},stages:['handling','krav','personer','värld','text']};
  if(s.requirements.support){
    const pool=profiles.support.filter(profile=>profileFits(profile,s.requirements.support));
    if(!pool.length)throw Error('Ingen fristående hjälp uppfyller kraven.');
    bindings.support={...structuredClone(choose(pool)),entityId:makeId()};
  }
  for(const [key,need] of Object.entries(s.requirements.objects)){
    const pool=profiles.objects.filter(profile=>profileFits(profile,need));
    if(!pool.length)throw Error('Inget föremål uppfyller kraven för '+key+'.');
    const profile=choose(pool);
    bindings.objects[key]={id:makeId(),...structuredClone(profile),subject:profile.definite[0].toLocaleUpperCase('sv-SE')+profile.definite.slice(1)};
    bindings.objects[key].entityId=makeId();
  }
  const places=s.locations.map(site=>{
    const need=s.requirements.places[site.key],pool=profiles.places.filter(profile=>profileFits({...profile,kind:'place'},need));
    if(!pool.length)throw Error('Ingen plats uppfyller kraven för '+site.key+'.');
    const profile=choose(pool),suffix=generateName({kind:'place',placeKind:'Ort',pick:choose,exclude:[settlement,...Object.values(bindings.places).map(p=>p.suffix)]}).name;
    const id=makeId(),name=profile.label+' vid '+suffix;
    bindings.places[site.key]={entityId:id,profileId:profile.id,name,suffix,description:profile.description,caps:[...profile.caps],layout:need.layout??'open',requirements:structuredClone(need)};
    return {id,name,kind:'Äventyrsplats',blueprintProfile:structuredClone(profile),description:profile.description+' '+(site.physical??''),use:'Platsens funktion: '+site.function+'.',notes:'',campaignIds:[],archived:false,fingerprint:'blueprint|'+s.fingerprint+'|'+site.key};
  });
  for(const [key,need]of Object.entries(s.requirements.groups)){
    const origin=generateName({kind:'place',placeKind:'Ort',pick:choose}).name;
    const name=need.type==='transport'?genitive(origin)+' fraktfölje':need.type==='armed'?genitive(origin)+' väpnade följe':need.type==='affected'?'de drabbade från '+origin:'folket från '+origin;
    bindings.groups[key]={entityId:makeId(),name,subject:name[0].toLocaleUpperCase('sv-SE')+name.slice(1),possessive:genitive(name),function:need.function,type:need.type};
  }
  return {npcs,cast,places,bindings};
}

export function validateBlueprintBindings(adventure,npcs,places){
  const s=adventure.situation,b=adventure.bindings;
  if(!b||JSON.stringify(b.stages)!==JSON.stringify(['handling','krav','personer','värld','text']))return false;
  if(adventure.cast.length!==s.actors.length||s.actors.some(a=>!adventure.cast.some(slot=>slot.key===a.key&&npcs.some(n=>n.id===slot.npcId))))return false;
  for(const [key,need]of Object.entries(s.requirements.objects))if(!b.objects[key]||!profileFits(b.objects[key],need)||!b.objects[key].entityId)return false;
  for(const [key,need]of Object.entries(s.requirements.places)){
    const bound=b.places[key],scene=adventure.scenes.find(x=>x.key===key),place=places.find(p=>p.id===scene?.placeId);
    if(!bound||!place||bound.entityId!==place.id||!(need.requires??[]).every(cap=>bound.caps?.includes(cap))||need.layout&&need.layout!==bound.layout)return false;
  }
  for(const [key,need]of Object.entries(s.requirements.groups))if(!b.groups[key]||b.groups[key].type!==need.type||!b.groups[key].entityId)return false;
  if(s.requirements.support&&(!b.support||!profileFits(b.support,s.requirements.support)))return false;
  return true;
}
