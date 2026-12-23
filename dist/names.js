// Original fantasy names. Each tradition has its own sounds and family forms.
// The styles are inspiration for a campaign, not claims about official D&D lore.
const words=s=>s.split('|');
const tradition=(id,label,starts,ends,families,titles)=>({id,label,starts:words(starts),ends:words(ends),families:words(families),titles:words(titles)});
export const nameStyles=[
  tradition('human','Människonamn','Al|Am|An|Bel|Da|Ed|El|Em|Er|Es|Id|Il|Jo|Kar|Le|Lin|Mar|Mi|Na|Nor|Ot|Ra|Ro|Sa|Si|Ta|Te|Tor|Ul|Vi','a|an|ar|da|el|en|er|ia|in|is|la|na|o|on|ra|ri|sa|va','Ask|Björk|Bäck|Ek|Falk|Gran|Hassel|Holm|Lind|Lund|Myr|Ravn|Sten|Sälg|Tistel|Vass|Vide|Vinter','den stilla|den röda|den sköna|den envisa|den fåordiga|den långväga|Repslagaren|Slaktardotter|Målarson|Kopparhand|Sjuvägar|Sömnlös'),
  tradition('elf','Alviska namn','Ae|Ai|Al|Ara|Bel|Cael|Cele|Ela|Eli|Fael|Fera|Ili|Iri|Lae|Lia|Lue|Mae|Nael|Nim|Oli|Sael|Sha|Tha|Vael','a|ael|alas|an|ara|ath|elia|en|eth|iel|ien|ion|ira|is|ith|ora|riel|uin','Ael|Cele|Ela|Faer|Leth|Lora|Moon|Naer|Sila|Thal|Vael|Yl','Daggvandrare|Gryningsröst|Lövlyssnare|Månskådare|Senvår|Stjärnbärare|den återvända|den vintervakna'),
  tradition('dwarf','Dvärgiska namn','Bal|Bar|Bel|Bof|Bor|Dag|Dar|Dor|Dra|Dur|Far|Gar|Gim|Grun|Hal|Har|Hild|Kar|Mor|Or|Thar|Tor|Ur|Val','a|ak|ar|dis|dur|gan|grim|i|ik|in|li|or|ra|rik|run|vi','Berg|Brons|Flint|Glim|Granit|Järn|Kisel|Koppar|Malm|Stål|Sten|Tenn','Bergsdotter|Stenson|Smedshand|Rostskägg|den tålmodiga|Edsbärare|Niohammare|Svartförkläde'),
  tradition('orc','Orciska namn','Ag|Ark|Ash|Bor|Brak|Drog|Dur|Gar|Ghor|Gor|Grak|Gur|Hag|Kar|Kor|Krag|Lok|Mor|Naz|Or|Rag|Shag|Thar|Ur','a|ag|ak|ar|ash|at|ga|gor|ha|ik|ka|og|ra|rak|sha|uk','Ar|Brak|Dru|Ghar|Gor|Kra|Mog|Rag|Shar|Thur|Urg|Vrak','Brobyggare|Edsfast|Fjällvandrare|Gråfläta|Järnhand|Nattvakt|Sköldbärare|den sista|Stenröst|Stormdotter'),
  tradition('halfling','Halvlingsnamn','Bel|Bil|Bo|Bri|Da|Del|Eli|Fen|Flo|Hal|Jo|Kel|Li|Lin|Lo|Mer|Mil|Nor|Per|Ro|Ros|Sam|Te|Wil','a|an|bo|da|din|do|el|en|i|in|la|lo|na|ra|ri|sa','Björnbär|Dill|Hassel|Honung|Klöver|Kruse|Lingon|Mandel|Rönn|Smör|Sol|Äppel','Bagardotter|Fjärrfot|Gästvän|Klockräknare|Långfrukost|Trevisor|den nyfikna|den välkomna'),
  tradition('gnome','Gnomiska namn','Bim|Bip|Bod|Brim|Fizz|Fli|Fon|Gil|Glim|Igg|Jip|Kel|Lilli|Mim|Nim|Nip|Ori|Pim|Quil|Rim|Tink|Wim','a|bel|bin|bo|da|el|en|i|ik|in|ip|la|li|ra|rik|zin','Bärnsten|Fjäder|Glim|Glitter|Klock|Koppar|Kugge|Kvarts|Lins|Mässing|Nål|Skruv','Sjunde försöket|Ljusfångare|Snabbtänkt|den noggranna|Klick|Tick|Lillstorm|Tusenfrågor'),
  tradition('goblin','Goblinska namn','Bik|Briz|Dik|Drik|Fiz|Gak|Gik|Grib|Izz|Jik|Kib|Klik|Krik|Lug|Mik|Nik|Pik|Rik|Snik|Tik|Vik|Zik','a|ak|ba|et|ga|i|ik|in|it|ka|ki|la|na|ra|ri|ut','Blek|Brons|Dagg|Glöd|Kork|Ljus|Läder|Mossa|Natt|Rep|Skiffer|Vass','Fyraknop|Kartläsare|Långöra|Låsvän|Nattbud|Sjuöre|Tunnelfot|den vaksamma'),
  tradition('tiefling','Tieflingsnamn','Aki|Ama|Az|Dae|Dam|Eki|Ere|Ish|Ka|Kal|Le|Lil|Mal|Me|Na|Ne|Ori|Rav|Sa|Sha|Val|Ze','a|ah|an|ara|ash|ath|el|en|ia|iel|ira|is|ith|on|ra|za','Ask|Eben|Glas|Glöd|Karmosin|Koppar|Natt|Obsidian|Rök|Sot|Spegel|Svavel','Gryning|Hopp|Löfte|Minnet|Nåd|Sanning|Tålamod|Vägvisaren|den friköpta|den ljusa'),
  tradition('dragonborn','Drakföddas namn','Ar|Bal|Bel|Dar|Dra|Gar|Hes|Khar|Kor|Kriv|Med|Nar|Nes|Per|Ras|Rho|Sar|Sha|Tor|Ver|Vor|Zar','a|aar|adan|ak|ar|ash|axis|esh|eth|ian|is|ith|or|ra|rix|ul','Akra|Balas|Daard|Draar|Heshi|Kalar|Khar|Nork|Shesh|Tarn|Vora|Yar','Eldväktare|Klanröst|Kopparfjäll|Molnrygg|Saltvinge|Stjärnöga|den edsvurna|den lyssnande'),
  tradition('demon','Demoniska namn','Az|Bael|Draz|Ekh|Ghaz|Ish|Khar|Kraz|Mal|Maz|Nekh|Orz|Rhaz|Sha|Thaz|Urz|Vaz|Vhar|Xal|Xez|Yaz|Zhar','aal|akar|ath|az|ek|esh|gor|iel|ith|ok|oth|rak|raz|ul|uun|zeth','Azar|Bel|Draz|Ghaz|Khar|Mal|Nekh|Rhaz|Thar|Vhar|Xal|Zhar','Asklöftet|De sju rösterna|Den namnlösa|Edsätaren|Glödögat|Sista viskningen|Spegelbrottet|Tystnadens arvtagare')
];
const ancestryStyles={'Människa':'human','Alv':'elf','Dvärg':'dwarf','Orc':'orc','Halvorc':'orc','Halvling':'halfling','Gnom':'gnome','Goblin':'goblin','Tiefling':'tiefling','Drakfödd':'dragonborn','Demon':'demon'};
export const npcAncestries=Object.keys(ancestryStyles).filter(x=>!['Halvorc','Demon'].includes(x));
export const styleForAncestry=ancestry=>ancestryStyles[ancestry]??'human';
export const nameForms=['Blandat','Efternamn','Tillmäle','Bara förnamn'];
export const placeNameKinds=['Ort','Värdshus','Affär','Skog','Ruin','Berg','Vatten'];
const placeStarts=words('Al|Ask|Björk|Bred|Brun|Dagg|Djup|Ek|Falk|Frost|Gran|Grå|Hassel|Hav|Hjort|Järn|Korp|Kvarn|Lind|Ljus|Malm|Myr|Mån|Norr|Rönn|Salt|Skiffer|Sol|Sten|Storm|Säv|Söder|Tistel|Torn|Vass|Vide|Vind|Vinter|Älv|Öster|Backe|Berg|Blom|Brok|Eld|Fager|Fjärd|Glänt|Gyllen|Hög|Klock|Knut|Kust|Lång|Moss|Näck|Rav|Röd|Silver|Skogs|Sunnan|Sval|Tjärn|Ull|Väster|Vår|Åker|Äng|Övre');
const placeEnds={Ort:words('by|dal|fors|hamn|hed|hult|köping|lund|mark|näs|ryd|stad|torp|vad|vik|ås|bro|backe|berg|bäck|gård|gränd|kulle|kärr|lid|mo|myr|sund|äng|ö'),Skog:words('dungen|gläntan|lunden|marken|skogen|snåret'),Ruin:words('borgen|fästet|gården|hallen|tornet|valvet'),Berg:words('berget|branten|fjället|höjden|klippan|åsen'),Vatten:words('bäcken|fjärden|forsen|källan|sjön|strömmen')};
const placeTraditionEnds={
  elf:{Ort:'lian|riel|ael|eth',Värdshus:'lau|mel|riel|neth',Affär:'viel|del|ain|loth',Skog:'las|lorn|thel|wen',Ruin:'driel|eth|lior|vain',Berg:'ael|thar|viel|ien',Vatten:'sil|lune|rien|uin'},
  dwarf:{Ort:'dur|garh|rik|runn',Värdshus:'brokk|drom|gar|morr',Affär:'barak|drak|grimm|karn',Skog:'dahl|grun|lakk|rund',Ruin:'dek|grak|thum|var',Berg:'durn|kald|tharn|varg',Vatten:'bar|grom|keld|runn'},
  orc:{Ort:'gar|gor|nak|ruk',Värdshus:'gash|grom|ka|ogr',Affär:'grak|mogh|rag|thuk',Skog:'gath|kran|mog|og',Ruin:'drak|garn|rak|thar',Berg:'rak|shar|thok|vrak',Vatten:'gar|gash|og|shak'}
};
const surnameEnds={human:words('berg|blad|bäck|dal|gren|holm|kvist|lund|mark|näs|vik|åker'),elf:words('driel|lian|neth|rien|thel|viel'),dwarf:words('hammare|hjärta|näve|sköld|städ|yx'),orc:words('gar|gash|grim|nak|ruk|thar'),halfling:words('blad|bulle|fot|gren|korg|steg'),gnome:words('hjul|knäpp|kugge|skimmer|spiral|verk'),goblin:words('blad|fot|krok|steg|tand|öra'),tiefling:words('brand|eld|hjärta|ljus|spegel|vind'),dragonborn:words('akas|daar|esh|naar|thas|vash'),demon:words('arax|ekhet|orath|uth|zahar|zeth')};
const capital=s=>s.charAt(0).toLocaleUpperCase('sv-SE')+s.slice(1);
function defaultPick(items){const v=new Uint32Array(1),limit=2**32-2**32%items.length;do{crypto.getRandomValues(v);}while(v[0]>=limit);return items[v[0]%items.length];}
const join=(a,b)=>{const last=a.slice(-1).toLocaleLowerCase('sv-SE'),first=b.charAt(0).toLocaleLowerCase('sv-SE');return last===first&&(/[aeiouyåäö]/u.test(last)||a.toLocaleLowerCase('sv-SE').endsWith(first+first))?a+b.slice(1):a+b;};
export function generateName({style='human',form='Blandat',kind='person',placeKind='Ort',pick=defaultPick,exclude=[]}={}){
  const profile=nameStyles.find(s=>s.id===style);if(!profile||!nameForms.includes(form)||!['person','place'].includes(kind)||!placeNameKinds.includes(placeKind))throw Error('Välj en giltig namntradition och namnform.');
  const excluded=exclude.filter(x=>typeof x==='string'),used=new Set(excluded.map(x=>x.toLocaleLowerCase('sv-SE'))),givenUsed=new Set([...used].map(x=>x.split(' ')[0]));
  const draw=(items,attempt=0)=>items[(items.indexOf(pick(items))+attempt)%items.length];
  for(let attempt=0;attempt<240;attempt++){
    let name;
    if(kind==='place'){
      const endings=placeTraditionEnds[style]?.[placeKind];
      if(endings)name=capital(join(draw(profile.starts,attempt),draw(words(endings),Math.floor(attempt/3))));
      else if(placeKind==='Värdshus')name=draw(words('Den stilla|Den svarta|Den röda|Den sista|Den gyllene|Den blå|Den sjungande|Den haltande|Den vilande|Den gröna|Den glada|Den vandrande|Den gamla|Den öppna|Den sena|Den vänliga|Den rostiga|Den nyvakna|Den skeva|Den tysta|Den trogna|Den frusna|Den varma|Den nyfikna|Den långväga|Den mätta'),attempt)+' '+draw(words('hägern|hjorten|gäddan|kitteln|korpen|lyktan|räven|svanen|tunneln|vesslan|vargen|tranan|getabocken|björnen|bocken|draken|ekan|flöjten|grytan|hunden|hästen|klockan|kråkan|måsen|ugglan|valen|vandraren'),attempt);
      else if(placeKind==='Affär')name=draw(words('Bärnsten &|Koppar &|Läder &|Nål &|Rep &|Salt &|Skruv &|Vax &|Järn &|Ljus &|Lins &|Kryddor &|Blandvaror &|Vardagsvaror &|Vandringsvaror &|Gård &|Kust &|Smått &|Korg &|Hantverk &|Kartor &|Skriv &|Kärl &|Korn &|Trä &|Frö &|Färg &|Lås &|Kopp &|Packning &'),attempt)+' '+draw(words('linne|järn|silver|sten|glas|garn|böcker|tjära|silke|stål|såpa|skinn|papper|verktyg|facklor|salvor|kartor|kryddor|kärl|rep|spännen|ljus|frön|färg|läder|säckar|spikar|nötter|trävaror|burkar|krokar|snören'),attempt);
      else name=join(draw(placeStarts,attempt),draw(placeEnds[placeKind],Math.floor(attempt/3)));
    }else{
      const first=draw(profile.starts,attempt),short=pick(Array.from({length:40},(_,i)=>i))===0;
      const given=capital(short?first:join(first,draw(profile.ends,Math.floor(attempt/2))));
      const selected=form==='Blandat'?draw(['Efternamn','Efternamn','Efternamn','Efternamn','Tillmäle','Tillmäle','Tillmäle','Tillmäle','Bara förnamn'],Math.floor(attempt/10)):form;
      const ages=profile.titles.map(title=>({title,last:excluded.findLastIndex(n=>n.endsWith(' '+title))})),oldest=Math.min(...ages.map(x=>x.last));
      const titles=ages.filter(x=>x.last===oldest).map(x=>x.title);
      name=given+(selected==='Bara förnamn'?'':selected==='Tillmäle'?' '+draw(titles.length?titles:profile.titles,attempt):' '+capital(join(draw(profile.families,attempt),draw(surnameEnds[style],Math.floor(attempt/3)))));
    }
    if(!used.has(name.toLocaleLowerCase('sv-SE'))&&(kind==='place'||!givenUsed.has(name.split(' ')[0].toLocaleLowerCase('sv-SE'))||attempt>120))return {name,style,kind,form,placeKind};
  }
  throw Error('Namnrymden är tillfälligt uttömd. Välj en annan tradition eller namnform.');
}
export function nameBatch(options={},count=8){
  if(!Number.isInteger(count)||count<1||count>20)throw Error('Skapa mellan 1 och 20 namn åt gången.');
  const result=[],exclude=[...(options.exclude??[])];for(let i=0;i<count;i++){const item=generateName({...options,exclude});result.push(item);exclude.push(item.name);}return result;
}
export const validNameResult=n=>!!n&&typeof n.name==='string'&&n.name.trim().length>0&&n.name.length<=180&&nameStyles.some(s=>s.id===n.style)&&['person','place'].includes(n.kind)&&nameForms.includes(n.form)&&placeNameKinds.includes(n.placeKind);

// Name forms are bound from the actual generated name used by Optimal.
export function nameFormsFor(name,role=''){if(typeof name!=='string'||!name.trim())throw Error('Namn saknas');return {name,genitive:/[sxz]$/iu.test(name)?name:name+'s',introduction:role?role+' '+name:name};}
