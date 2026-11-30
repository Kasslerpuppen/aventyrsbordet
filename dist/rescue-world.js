import {questProfiles} from './quest-world.js';
import {materializeBlueprint,validateBlueprintBindings,personName} from './blueprint-world.js';
const source=(id,label,caps,description,features)=>({id,label,caps:['land','shelter','work',...caps],layouts:['open'],description,preposition:'i',features});
const ruinFeatures={
  approach:'Den yttre gården syns från stigen. En dörr under det trasiga tornet leder ner till fångarnas rum.',
  guardDescription:'Vaktposterna står på gården och vid dörren under tornet. Den raka vägen går genom båda posterna.',
  gapDescription:'Bron mellan gården och tornet har rasat. Under den öppna luckan ligger källarens stenlagda golv flera meter ner.',
  wardDescription:'Glödande linjer löper över dörren under tornet. När någon rör järnhandtaget slår en gnista över fingrarna.',
  climbEntrance:'ett öppet fönster i tornets andra våning',climbWork:'Säkra klätterutrustningen vid fönstrets stenpost och ta er ner i tornet bakom vaktposten.',
  crossingWork:'Förankra en lina mellan brofästena. Lägg plank över gapet och låt någon säkra dem från tornsidan.',
  hiddenWork:'Gången mynnar bakom tornets nedersta rum. Lyft undan den lösa stenluckan och kila fast den innan någon kryper igenom.',
  holding:'Fången sitter i ett låst rum under tornet. Genom gallret går det att tala med den som sitter där.',
  escapeDanger:'De sista trappstegen ner till utgången har släppt från väggen.',escapeWork:'Stötta trappan underifrån med bjälkar från gården och fäst en ledlina längs väggen.',
  anchorHiding:'en nisch under tornets nedersta trappa',floodRisk:'Bäcken nedanför gården stiger snabbt i regnet. När den går över sina bräddar försvinner den låga stigen tillbaka till byn.'
};
const cliffFeatures={
  approach:'Ett tillhåll ligger på en klipphylla ovanför ravinen. En smal bro leder till ingången.',
  guardDescription:'Två vaktposter kan se bron, men ingen av dem ser den smala hyllan under tillhållet.',
  gapDescription:'De mittersta plankorna i bron har brutits loss. Det är flera meter till andra brofästet och ett långt fall ner till ravinens botten.',
  wardDescription:'Ett rött tecken täcker dörren vid brons bortre ände. Dörren slår tillbaka den som försöker öppna den.',
  climbEntrance:'en klipphylla som fortsätter under bron',climbWork:'Fäst utrustningen i bergssprickan ovanför klipphyllan och klättra runt till öppningen bakom vaktposten.',
  crossingWork:'Säkra en lina mellan brofästena och lägg ersättningsplank över hålet. Förankra plankorna innan fler går ut på bron.',
  hiddenWork:'Den gamla gången mynnar i en förrådskammare bakom bron. Lossa de tre översta stenarna i den igensatta öppningen; resten av muren står kvar.',
  holding:'Fången hålls i en kammare längst in på klipphyllan. Ett galler skiljer kammaren från förrådet.',
  escapeDanger:'Klipphyllan mellan fångkammaren och bron är hal av lösgrus och saknar något att hålla sig i.',escapeWork:'Rensa bort lösgruset och fäst en ledlina i de fasta bergsprickorna längs hyllan.',
  anchorHiding:'ett gammalt förråd bakom fångkammaren',floodRisk:'Regnet fyller ravinens bäck. Vadstället på vägen till byn blir ofarbart när vattnet stiger.'
};
const rootFeatures={
  approach:'Trädrötter har brutit upp väggarna. Genom ett hål i ytterväggen går det att se en del av den inre gården.',
  guardDescription:'Vakter håller uppsikt över porten, men de ser inte hålet i väggen bakom den stora roten.',
  gapDescription:'Golvet i den vanliga ingången har rasat ner i en jordkällare. Hålets kanter håller för en förankrad övergång men inte för lösa plank.',
  wardDescription:'Blå ristningar lyser över dörren till fångarnas rum. Rötterna runt dörrkarmen rycker till när någon närmar sig.',
  climbEntrance:'ett hål bakom den stora roten på övervåningen',climbWork:'Fäst klätterutrustningen i den fasta roten och ta er in genom hålet ovanför den bevakade porten.',
  crossingWork:'Fäst en lina i bjälken på andra sidan hålet. Bind ihop plank till en övergång och säkra den mot de fasta golvreglarna.',
  hiddenWork:'Gången slutar under en lös golvlucka i det inre förrådet. Skär bort de tunna rötterna och lyft luckan ur sitt fäste.',
  holding:'Fången sitter i ett rum där rötter trängt genom väggen. En låst dörr är den enda vanliga vägen ut.',
  escapeDanger:'Golvbjälkarna utanför fångarnas rum har spruckit. Golvet sviktar när fler än en person går över det.',escapeWork:'Stötta golvet underifrån med stockar från gården och lägg bjälkar tvärs över den skadade delen.',
  anchorHiding:'en grop under rötterna i det inre förrådet',floodRisk:'En bäck rinner genom skogen nedanför. Kraftigt regn fyller den stig som går genom sänkan tillbaka mot byn.'
};
const buriedFeatures={
  approach:'En låg öppning i höjden leder ner till salar som är byggda för varelser större än människor.',
  guardDescription:'Vaktposterna står vid öppningen och där den stora trappan når ner till första salen. Brunnsschaktet ligger utanför deras sikt.',
  gapDescription:'Stentrappan ner till första salen har rasat. Ett brett hål skiljer de översta stegen från den nedre avsatsen, flera meter ovanför golvet.',
  wardDescription:'Ett band av glödande runor täcker gallerdörren till den inre salen. En gnista hoppar mellan stängerna när någon går nära.',
  climbEntrance:'ett gammalt brunnsschakt ner till den inre salen',climbWork:'Förankra klätterutrustningen i den fasta järnöglan vid brunnskanten och fira er ner bakom den stora trappan.',
  crossingWork:'Förankra en lina över hålet i trappan och bygg en gångbrygga till den nedre avsatsen. Fäst bryggan så att den också bär på återvägen.',
  hiddenWork:'Gången mynnar bakom första salen. Tre lösa stenblock täpper till den sista metern. Dra ut blocken ett i taget och staga valvet ovanför.',
  holding:'Fången hålls bakom ett galler i den inre salen. Fångvaktaren har lämnat vatten, men det finns ingen väg ut ur cellen.',
  escapeDanger:'Valvet mellan fångrummet och första salen har spruckit. Lösa stenblock hänger över passagen.',escapeWork:'Stötta valvet med bjälkar från första salen och dra ner de lösa blocken medan ingen står i passagen.',
  anchorHiding:'ett litet sidorum bakom den inre salen',floodRisk:'När regnet fyller bäcken rinner vattnet ner i brunnsschaktet. Gruppen behöver en torr väg tillbaka genom den högre öppningen.'
};
const auxiliary=(id,label,caps,description,cache)=>({id,label,caps:['land','work',...caps],layouts:['open'],preposition:'vid',description,features:{cache,cacheAt:(caps.includes('mine')?'på ':'i ')+cache,cacheFrom:(caps.includes('mine')?'från ':'ur ')+cache,retrieveRisk:'Platsen har stått övergiven länge. Undersök golv och fästen innan någon börjar lyfta eller klättra.'}});
const places=[
  {id:'rescue-home',label:'Byn',caps:['land','shelter','rescueHome'],layouts:['open'],preposition:'i',description:'En by där de som lyckats fly har samlats för att söka skydd.',features:{meeting:'värdshusets trappa'}},
  {id:'rescue-traces',label:'Bakhållet',caps:['land','rescueTrace'],layouts:['open'],preposition:'vid',description:'En vägkrök utanför byn där spår efter överfallet finns kvar.',features:{position:'vid vägkröken strax utanför byn'}},
  source('rescue-broken-keep','Borgspillran',['upperRuins','floodable'],'En borg med en yttre gård och ett sönderslaget torn.',ruinFeatures),
  source('rescue-bell-ruin','Klockruinen',['upperRuins'],'Ett öde klocktorn vars gård och nedersta salar står kvar.',{...ruinFeatures,floodRisk:''}),
  source('rescue-cliff-house','Klippborgen',['cliffHold','floodable'],'En liten borg på en klipphylla ovanför ravinen.',cliffFeatures),
  source('rescue-ravine-caves','Ravinkamrarna',['cliffHold'],'Uthuggna rum på en klipphylla, med förråd bakom en smal bro.',{...cliffFeatures,floodRisk:''}),
  source('rescue-root-house','Rotgården',['rootRooms','floodable'],'En stenbyggd gård vars väggar brutits upp av skogens rötter.',rootFeatures),
  source('rescue-root-tower','Rottornet',['rootRooms'],'Ett övergivet torn där rötter vuxit genom murar och golv.',{...rootFeatures,floodRisk:''}),
  source('rescue-stone-vaults','Stenvalven',['buriedRooms','floodable'],'Väldiga salar under jord, med slitna stentrappor och ett brunnsschakt.',buriedFeatures),
  source('rescue-buried-hall','Jättesalen',['buriedRooms'],'En gravhög med salar byggda för större varelser än människor.',{...buriedFeatures,floodRisk:''}),
  auxiliary('rescue-old-mine','Gruvhålet',['mine'],'En övergiven gruvgång i berget väster om byn.','en torr hylla bakom ett gammalt ras'),
  auxiliary('rescue-stone-cut','Stenbrottet',['mine'],'Ett övergivet stenbrott där en gammal gång leder in under bergväggen.','en torr spricka ovanför stenbrottets botten'),
  auxiliary('rescue-abandoned-chapel','Ödekapellet',['ruins'],'Ett litet kapell som stått tomt sedan taket rasade in.','en stenkista under det omkullvälta altaret'),
  auxiliary('rescue-workshop','Gamla verkstaden',['ruins'],'En ruin efter en verkstad där redskap lämnats kvar.','ett låst förråd under det återstående stengolvet'),
  auxiliary('rescue-burial-field','Gravhöjden',['burial'],'Ett litet gravfält ovanför vägen tillbaka till byn.','den öppnade gravkammaren under den största stenen'),
  auxiliary('rescue-stone-tombs','Rösena',['burial'],'Stenrösen vid skogens kant, med en gång ner till en gravkammare.','en nisch i den innersta gravkammaren'),
  auxiliary('rescue-climber-camp','Klätterlägret',['wild'],'Ett övergivet läger vid en låg bergvägg.','en packkista som fastnat på en klipphylla'),
  auxiliary('rescue-forester-hut','Skogshyddan',['wild'],'En tom hydda med ett vindskydd för dem som färdats genom skogen.','en timrad kista under hyddans golv')
];
const counterUse={
  climbing:{get:'Hämta [object.counter.definite] [site.control.cacheFrom] [site.control.at]. Kontrollera fästen och linor innan ni tar utrustningen med er.',use:'[site.source.routeWork]'},
  hiddenWay:{get:'Följ med [person.opponent.short] till [site.control]. Leta fram [object.counter.definite] [site.control.cacheAt] och jämför ristningarna med höjderna runt gömstället.',use:'[site.source.hiddenWork]'},
  powder:{get:'Ta er till [site.control] och samla ihop [object.counter.definite] [site.control.cacheFrom]. Håll ämnet torrt och ta med mer än ett litet prov.',use:'Mal [object.counter.definite] till ett torrt stoft och gnid in det i tecknets ristningar. Bryt sedan en av de glödande linjerna.'},
  resonance:{get:'Leta upp [object.counter.definite] [site.control.cacheAt] [site.control.at]. Kontrollera att redskapet kan ge en stadig ton innan ni lämnar platsen.',use:'Spela tonen vid tecknet och håll den stadig tills de glödande linjerna slocknar. Ljudet kan röja var gruppen finns.'},
  soulFinder:{get:'Hämta [object.counter.definite] [site.control.cacheFrom] [site.control.at]. Lossa föremålet varsamt och kontrollera att det är helt innan ni tar det med er.',use:'Följ redskapets reaktioner genom gömstället till [site.source.anchorHiding]. Där ligger [object.anchor.definite]. Förstör föremålet som håller själen kvar.'},
  spiritGuide:{get:'Hämta [object.counter.definite] [site.control.cacheFrom] [site.control.at]. [object.counter.test]',use:'[object.counter.follow] Hitta [object.anchor.definite] och förstör föremålet som håller själen kvar.'}
};
const objects=structuredClone(questProfiles.objects.filter(p=>['foe','counter','soulVessel'].includes(p.kind))).map(p=>{
  if(p.kind==='counter'){delete p.obtain;const mode=Object.keys(counterUse).find(k=>p.caps.includes(k));if(!mode)throw Error('Hjälpmedlet saknar användningssätt.');Object.assign(p,counterUse[mode]);}
  if(p.id==='soul-glass')p.use='Bär själsglaset genom gömstället. I glaset syns en mörk låga som blir starkare mot [site.source.anchorHiding]. Där ligger [object.anchor.definite]. Förstör föremålet som håller själen kvar.';
  if(p.id==='soul-compass')p.use='Följ kompassnålen genom gömstället till [site.source.anchorHiding]. Där ligger [object.anchor.definite]. Förstör föremålet som håller själen kvar.';
  if(p.id==='rune-fork')p.use='Håll stämgaffeln mot tecknet och slå an tonen. Håll den kvar tills de glödande linjerna slocknar. Ljudet kan röja var gruppen finns.';
  if(p.id==='star-chalk')p.description='Ett skört mineral som löser upp runor när det mals till stoft.';
  if(p.id==='grave-lantern'){p.test='Prova att tända lyktan och ordna ett skydd för lågan under färden.';p.follow='Bär lyktan genom gömstället. Lågan lutar mot [site.source.anchorHiding], där själen är gömd.';}
  if(p.id==='burial-bell'){p.test='Ring försiktigt och lär er känna igen klockans vanliga klang innan ni går vidare.';p.follow='Ring klockan medan ni går genom gömstället. Klangen blir starkare ju närmare [site.source.anchorHiding] ni kommer.';}
  if(p.id==='old-tunnel-markers'){p.id='marked-wood-map';p.definite='träskivan med gångmärkena';p.description='En träskiva med en ristning som visar en gammal gång.';}
  if(p.kind==='foe'){const category=p.caps.includes('raiders')?'raiders':p.caps.includes('spellcasters')?'casters':p.caps.includes('undying')?'undying':'predator';const traces={raiders:['avbrutna pilskaft och ett slitet rep','hjulspår och stövelavtryck'],casters:['brända tygstycken och ett sönderslaget kärl','fotspår och brända märken'],undying:['gravjord och avbrutna ben','stövelavtryck med släpspår mellan dem'],predator:['en sönderriven packning och hårtussar','djupa kloavtryck och släpspår']};p.trace=traces[category][0];p.trail=traces[category][1];p.trailSubject=p.trail[0].toLocaleUpperCase('sv-SE')+p.trail.slice(1);}
  if(p.kind==='foe'){p.short=p.caps.includes('raiders')?'rövarna':p.caps.includes('spellcasters')?'magikerna':p.caps.includes('undying')?'den odöda härskaren':'odjuret';p.shortSubject=p.short[0].toLocaleUpperCase('sv-SE')+p.short.slice(1);}
  return p;
});
for(const p of places)p.caps.push('rescueDetail');
export const rescueProfiles={places,objects,support:[]};
export function materializeRescue(data,options){
  const world=materializeBlueprint(data,{...options,profiles:rescueProfiles}),config=data.situation.config;
  for(const [key,binding]of Object.entries(world.bindings.places)){
    const profile=world.places.find(p=>p.id===binding.entityId).blueprintProfile;
    binding.name=key==='entry'?options.settlement:profile.label;binding.preposition=profile.preposition;binding.features=structuredClone(profile.features);
    binding.geography=key==='entry'?'hemorten':key==='witness'?'strax utanför '+options.settlement:key==='control'?'en kort omväg väster om '+options.settlement:'ett par timmars färd norr om '+options.settlement;
    const place=world.places.find(p=>p.id===binding.entityId);place.name=binding.name;place.description=profile.description;place.use=data.situation.locations.find(p=>p.key===key).do;
  }
  world.bindings.region={name:options.settlement};
  refreshRescueBindings({situation:data.situation,bindings:world.bindings},world.places);
  return world;
}
export function refreshRescueBindings(a,allPlaces){
  const config=a.situation.config;
  for(const [key,binding]of Object.entries(a.bindings.places)){
    const card=allPlaces.find(p=>p.id===binding.entityId),profile=card?.blueprintProfile;if(!profile?.features)continue;
    binding.name=card.name;binding.preposition=profile.preposition;binding.features=structuredClone(profile.features);
    binding.features.routeWork=profile.features[config.barrier==='chasm'?'crossingWork':'climbWork']??'';
    if(key==='control')binding.features.appearance=profile.description;
    if(key==='source'&&config.pressure==='storm'){const floodExit='Ta er ut på höjden bakom gömstället och märk ut en stig tillbaka till byn som går ovanför bäckens översvämmade delar.';binding.features.escapeWork=(config.twist==='collapse'?profile.features.escapeWork+' ':'')+floodExit;}
    binding.geography??=key==='entry'?'hemorten':key==='witness'?'strax utanför '+a.bindings.region.name:key==='control'?'en kort omväg väster om '+a.bindings.region.name:'ett par timmars färd norr om '+a.bindings.region.name;
  }
}
export function validateRescueBindings(a,npcs,places){
  if(!validateBlueprintBindings(a,npcs,places))return false;
  const b=a.bindings,s=a.situation;
  if(b.region?.name!==a.settlement)return false;
  return Object.entries(s.requirements.places).every(([key,need])=>{
    const p=b.places[key],card=places.find(c=>c.id===p.entityId);
    return card&&typeof p.preposition==='string'&&typeof p.geography==='string'&&need.requires.every(cap=>p.caps.includes(cap))&&(key!=='source'||['approach','guardDescription','gapDescription','wardDescription','hiddenWork','holding','escapeDanger','escapeWork','anchorHiding'].every(f=>typeof p.features?.[f]==='string'));
  });
}
export function rescuePersonName(npc,form,people){
  if(form==='full')return npc.name;
  if(form==='short'){const first=npc.name.split(' ')[0];return people.filter(n=>n.name.split(' ')[0]===first).length===1?first:npc.name;}
  if(form==='identification'){const intro=personName(npc,'introduction');return intro===npc.name?intro:intro[0].toLocaleLowerCase('sv-SE')+intro.slice(1);}
  return personName(npc,form);
}
