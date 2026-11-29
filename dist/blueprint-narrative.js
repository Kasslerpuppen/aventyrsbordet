const upper=s=>s[0].toLocaleUpperCase('sv-SE')+s.slice(1);
export function formatPart(text,values){return String(text).replace(/\{([a-z_]+)\}/gi,(_,key)=>{if(!Object.hasOwn(values,key))throw Error('Byggdelen saknar '+key+'.');return String(values[key]);});}
const bullets=items=>items.map(x=>x.replace(/^[- ]+/, '')).join('\n');
const normalizeReferences=text=>text.replace(/\[(guide|opponent|witness|ally)\]s\b/g,'[person.$1.possessive]');

export function reach(sources,edges,blocked=[]){
  const excluded=new Set(blocked.map(edge=>edge.join('|'))),seen=new Set(sources),queue=[...sources];
  while(queue.length){const node=queue.shift();for(const [a,b]of edges)if(a===node&&!excluded.has(a+'|'+b)&&!seen.has(b)){seen.add(b);queue.push(b);}}
  return seen;
}
export function spreadStep(affected,edges,blocked=[],isolated=[]){
  const current=new Set(affected),excluded=new Set(blocked.map(x=>x.join('|'))),isolation=new Set(isolated);
  return new Set([...current,...edges.filter(([a,b])=>current.has(a)&&!excluded.has(a+'|'+b)&&!isolation.has(a)&&!isolation.has(b)).map(([,b])=>b)]);
}
export function minimumCuts(sources,target,edges){
  function* sets(size,start=0,selected=[]){if(!size){yield selected;return;}for(let i=start;i<=edges.length-size;i++)yield* sets(size-1,i+1,[...selected,edges[i]]);}
  for(let size=1;size<=edges.length;size++){const found=[...sets(size)].filter(cut=>!reach(sources,edges,cut).has(target));if(found.length)return found;}
  return [];
}
export const requiredCapacity=(reusable,relation,a=6,b=6)=>reusable&&relation==='different_time'?Math.max(a,b):a+b;

function recovery(v){
  const {target:t,cause,clue,place,contact,complication,clock}=v,person=t.kind==='person';
  const focus=person?'[witness]':'[object.focus.definite]';
  const clean=text=>normalizeReferences(String(text).replace(/tillgången/gi,focus).replace(/\bOxen\b/g,'[object.focus.subject]').replace(/\boxen\b/g,'[object.focus.definite]').replace(/\bSigillet\b/g,'[object.focus.subject]').replace(/\bsigillet\b/g,'[object.focus.definite]').replace(/sigillfäste/g,'låsfäste').replace(/det gamla fribrevet/gi,'[object.document.definite]').replace(/fribrevet/gi,'[object.document.definite]').replace(/bergspassagen/gi,'förbindelsen vid [site.entry]').replace(/Kontakten|kontakten/g,'[opponent]'));
  let noticed;
  if(clue.id==='trail')noticed=t.trace+' lämnar [site.entry]. Spåren pekar mot [site.source]. Vid en förgrening behöver det färska spåret skiljas från äldre trafik.';
  else if(clue.id==='witnesses')noticed='Två vittnen såg samma följe färdas åt olika håll vid olika tider. Genom att jämföra tider och följesmärken går färdvägen att lägga ihop.';
  else if(clue.id==='effects')noticed=t.effect+' Ett vittne kan beskriva följet och dess nästa rastplats vid [site.source].';
  else noticed=cause.message+' Uppgifterna pekar mot [site.source] och kan kontrolleras mot dem som såg avfärden.';
  let contactText;
  if(contact.id==='trade')contactText='[opponent] kan ordna åtkomst men begär att gruppen ska '+place.bargain+'. Ett annat byte eller betalning kan också godtas.';
  else if(contact.id==='help')contactText='[opponent] vill hjälpa men kan inte lämna sitt febersjuka barn. Ordna en avlösare eller en lösning som kan genomföras utan att personen följer med.';
  else if(contact.id==='need')contactText='[opponent] vill behålla det som saknas för ett annat verkligt behov. '+t.shared;
  else contactText='[opponent] får ordna åtkomst men saknar lov att ändra förflyttningen. En rättad handling eller ett uttryckligt ansvar från någon med befogenhet kan öppna en väg.';
  const difficulty=complication.id==='transport'?t.transport:complication.id==='shared'?t.shared:complication.id==='route'?'En tullpatrull har spärrat färjeläget på hemvägen. Ordna ett pass, förhandla om överfarten eller undersök en annan väg.':t.restoration;
  const pressure=clock.id==='home'?t.home:clock.id==='rival'?'Ett annat följe har fått i uppdrag att söka samma resurs och är på väg till [opponent].':clock.id==='control'?'Vid gryningen ersätts [opponent] av en ny ansvarig, som river upp tidigare överenskommelser.':person?'Vid gryningen får [witness] order om ett annat uppdrag. Att vägra får följder för personens ställning.':'Vid gryningen kommer en transport som för det saknade vidare till en annan mottagare.';
  const deadline=clock.id==='home'?'före nästa morgon':clock.id==='transfer'?'innan transporten går i gryningen':clock.id==='control'?'innan den ansvariga ersätts i gryningen':'innan det andra följet hinner före';
  const sections={start:(person?'[witness]':'[object.focus.subject]')+' saknas från [site.entry]. '+t.absence,goal:'Se till att '+t.need+' '+deadline+'. En möjlig ersättning är '+t.backup+'.',noticed,truth:cause.fact,originProblem:cause.problem,place:place.fact+' '+place.obstacle+' '+place.affordances,contact:contactText,properties:t.behavior,complication:difficulty,actions:bullets([cause.opening,contactText,place.affordances,difficulty]),clock:pressure};
  return {sections:Object.fromEntries(Object.entries(sections).map(([key,text])=>[key,clean(text)])),model:{kind:t.kind,person,contact:contact.id,complication:complication.id,place:place.id,clock:clock.id,placeCaps:t.placeCapabilities,sourceCaps:place.siteCapabilities,objectCaps:t.objectCapabilities},values:v};
}

function defense(v){
    const {target:t,intent,method,layout:terrain,resources,constraint,event}=v;
  const context={...t,...terrain,demand:intent.id==='surrender'?'[witness]':t.demand,a_cap:upper(t.a),nearby_cap:upper(terrain.nearby)},f=text=>normalizeReferences(formatPart(text,context));
  return {sections:{start:t.label+' fungerar ännu. [opponent] leder '+intent.enemy+' och försöker '+f(intent.purpose)+'. Försvaret behöver hålla till gryningen.',goal:'Se till att '+t.function+'. '+t.damage,noticed:method.sign+' '+f(event.warning),truth:f(intent.reason)+' '+f(method.act)+' '+f(intent.finish),place:f(terrain.problem)+' '+terrain.useful+' En möjlig sidoväg går via '+terrain.flank+'.',resources:f(resources.fact),complication:f(constraint.fact),actions:bullets([method.response,intent.leverage,resources.decision,constraint.decision].map(f)),clock:f(event.warning)+' '+f(event.change)+' '+f(event.end)},model:{target:t.id,continuous:t.continuous,layout:terrain.id,placeCaps:t.placeCapabilities,method:method.id,intent:intent.id,groupType:intent.groupType,ally:resources.id==='ally',wanted:intent.id==='surrender',demand:t.demand,event:event.id},values:v};
}

function spread(v){
  const {effect,carrier,network,discovery,actor,cost,pace}=v,nodes=carrier.nodes,edges=network.edges,planned=[...edges,...(pace.future_edge?[[0,nodes.length-1]]:[])];
  const context={...carrier,first:nodes[1],symptom:effect.symptom,actor_cap:'[opponent]'},f=text=>normalizeReferences(formatPart(text,context));
  let affected=new Set([0,1]),protectedAt=null;const events=[];
  pace.hops.forEach((hops,index)=>{
    const before=new Set(affected),active=pace.future_edge&&index>=1?planned:edges;
    for(let n=0;n<hops;n++)affected=spreadStep(affected,active);
    const added=[...affected].filter(n=>!before.has(n));
    if(added.includes(nodes.length-1)&&protectedAt===null)protectedAt=pace.hours[index];
    events.push('Efter '+pace.hours[index]+' timmar: '+(added.length?'nya påverkade platser är '+added.map(n=>nodes[n]).join(', ')+'.':'inga nya platser drabbas just nu; den tidigare påverkan finns kvar.')+(pace.future_edge&&index===1?' Ett nytt flöde tillkommer: '+carrier.jump+'.':''));
  });
  const cuts=minimumCuts([0,1],nodes.length-1,planned),need=cost.id==='supply'?carrier.supply_goal:cost.id==='safety'?carrier.safety_goal:cost.id==='cure'?'hjälpen når dem som redan drabbats':'de resande kan lämna den rasutsatta rastplatsen';
  return {sections:{start:'En magisk påverkan finns vid '+nodes[0]+' och '+nodes[1]+'. Den förs vidare när '+carrier.transfer+'. '+effect.consequence,goal:'Hindra att '+nodes.at(-1)+' drabbas; utan ingripande sker det om '+protectedAt+' timmar. Se samtidigt till att '+need+'.',noticed:f(discovery.clue),truth:carrier.source+' Det gör att '+effect.symptom+'.',network:edges.map(([a,b])=>nodes[a]+' → '+nodes[b]).join('; ')+'. '+network.lesson,contact:f(actor.fact),complication:f(cost.text),actions:bullets([carrier.inspect,discovery.decision,actor.decision,carrier.source_action].map(f)),clock:events.join('\n'),cuts:'För att bryta alla kända vägar till målplatsen behöver minst '+cuts[0].length+' förbindelser stoppas. Redan drabbade platser behöver fortfarande hanteras.'},model:{nodes,edges,planned,initial:[0,1],target:nodes.length-1,protectedAt,cuts,waves:pace.hops,hours:pace.hours,future:pace.future_edge,carrier:carrier.id,placeCaps:carrier.siteCapabilities,causeCaps:carrier.causeCapabilities,cost:cost.id},values:v};
}

function conflict(v){
  const {resource:r,need,right,scarcity,power,barrier,event}=v,context={...r,a_cap:'[group.first.subject]',b_cap:'[group.second.subject]'},f=text=>normalizeReferences(formatPart(text,context));
  let relation;
  if(need.id==='different_time')relation='[group.first.subject] behöver sex '+r.unit+' nu och [group.second.name] sex vid nästa tillfälle. '+(r.reusable?'Samma platser kan användas igen när den första användningen verkligen är avslutad.':'Det som använts är förbrukat; båda grupperna behöver fortfarande tolv sammanlagt.');
  else if(need.id==='alternative')relation='[group.second.subject] har en möjlig ersättning: '+r.substitute+'. Den första gruppen saknar en motsvarande lokal ersättning.';
  else if(need.id==='harm')relation=r.harm;
  else relation='Båda grupperna behöver sin del samtidigt. Tolv '+r.unit+' krävs för att möta båda behoven fullt ut.';
  return {sections:{start:'[group.first.subject] behöver sex '+r.unit+' för att '+r.need_a+'. [group.second.subject] behöver sex för att '+r.need_b+'. Åtta går säkert att använda nu.',goal:'Säkra sex '+r.unit+' åt [group.first.name] '+f(event.deadline)+'. Ta också reda på följderna för [group.second.name].',noticed:'Båda grupperna har kommit till [site.source] med sina listor och märken. '+event.warning,truth:f(right.text)+' '+f(scarcity.fact),needs:relation,power:f(power.text),contact:f(barrier.fact),actions:bullets([need.decision,scarcity.action,power.decision,barrier.action].map(f)),clock:event.warning+' '+event.change+' '+event.final,quantity:'Det krävs '+requiredCapacity(r.reusable,need.id)+' '+r.unit+' med de valda användningsvillkoren. '+scarcity.available+' går säkert att använda nu; efter en möjlig reparation eller återfunnen reserv finns '+scarcity.after_repair+'.'},model:{reusable:r.reusable,relation:need.id,available:scarcity.available,afterRepair:scarcity.after_repair,required:requiredCapacity(r.reusable,need.id),unit:r.unit,alternative:need.id==='alternative',unsafe:need.id==='harm',event:event.id,scarcity:scarcity.id,stockKind:r.stockKind,stockCaps:r.stockCapabilities,placeCaps:r.placeCapabilities,aGroupKind:r.aGroupKind,bGroupKind:r.bGroupKind},values:v};
}

export function blueprintNarrative(family,values){
  const result=({recovery,defense,spread,conflict})[family](values);
  result.sections=Object.fromEntries(Object.entries(result.sections).map(([key,text])=>[key,normalizeReferences(text)]));
  return result;
}
