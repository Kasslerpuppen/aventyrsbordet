import {decisions} from './choices.js';
import {findings} from './desk.js';
import {origin} from './stage.js';
// Project one decision at a time. Never mutate the simulation plan or roll for truth.
const sentence=t=>t.split(/(?<=[.!?])\s/)[0];
const tidy=t=>t.trim().replace(/^[a-zåäö]/,c=>c.toUpperCase()).replace(/^Om handlingen faktiskt lyckas: /,'').replace(/; /g,'. ').replace(/\. ([a-zåäö])/g,(_,c)=>'. '+c.toUpperCase());
const numbered=t=>t.split('\n\n').filter(x=>/^\d+\. /.test(x)).map(x=>tidy(x.replace(/^\d+\. /,'')));
const act=(id,task,yes,no)=>({id,kind:'action',task:tidy(task),yes:tidy(yes),no:tidy(no)});
// The return visit has two independent plans. A failed plan need not close the other.
const setbacks={
 salo:['Fiskarna lämnar tillbaka säckarna. Modern får vänta på kajen.','Ingen kan ta emot modern över natten. Hon ber att få följa med.'],
 keld:['Smederna har inga lediga bäddar. Korgen stannar hos barnen.','Nästa bärare uteblir. Vattnet står kvar där förra skiftet slutade.'],
 lyrhamn:['Barnet vaknar när takten bryts. Fadern ber en annan förälder ta över.','Vakten hör röster genom väggen. Familjen behöver en tystare plats.'],
 vindex:['Hjordarna möts i passagen. Herdarna måste skilja dem åt igen.','Den andra släkten vägrar vänta till våren utan en säker plats för fölet.'],
 mahr:['Två tyger får samma knut. Köparen lämnar tillbaka båda.','Säljaren känner inte igen budet och behåller tyget.'],
 asktronen:['Eftervärmen räcker inte. Kruset måste brännas en annan natt.','Grannarna har inget bröd att avvara. Bagaren söker en annan ugn.'],
 rorkrona:['Vattnet rinner förbi provrutan. Stäng rännan innan det når karen.','Ägaren kräver mer än herdarna kan betala. Djuren står kvar på saltängen.'],
 rotvandrarna:['Ägaren avböjer bytet och tar hem tröskeln.','Stigen blir inte framkomlig före skoldagens början. Barnen väntar vid hindret.'],
 brojatten:['Båda byarna kräver första turen. Färjan ligger kvar.','Handlarna vägrar flytta stånden. Den andra stranden blir utan marknad.'],
 tennskulden:['Vågarna visar olika vikt. Mjölet stannar i säckarna.','Ett vittne drar sig ur. Bagaren väntar med att lämna ut brödet.'],
 'klockans-arvingar':['Ersättningsvirket duger inte. Lärlingen får vänta med försäljningen.','Parterna kan inte enas om andelarna. Spillbitarna blir kvar i verkstaden.'],
 'namn-vid-brunnen':['Ingen i kön kan avvara vatten. Kruset förblir tomt.','Lagningen läcker. Hushållet behöver låna ett kärl före nästa tur.'],
 'den-tysta-fanan':['Sömmen går inte att känna igen utan märkena. Åskådarna ber om ett annat prov.','Ingen vågar komma så länge det går att se vilka som går in.'],
 'de-andra-gravarna':['En familj saknar en plats vid bordet och vägrar sätta sig.','En skål blir stående. Ingen vill tala för den saknade.'],
 'frostens-sista-fro':['Ena halvan blir för kall. Återställ bädden innan något planteras.','Odlarna saknar plats. Lökarna måste tills vidare stanna kvar.'],
 'den-sista-tonen':['En båt driver ur läge. Nästa besättning ser inte ljuset.','Två lyktor syns inte från varandra. Den sista posten får inget besked.'],
 'sju-eldar-ett-tak':['Den som ska gå orkar inte hela vägen. Filten behövs vid rastplatsen.','Rummet blir fullt. De sista som kommer behöver värme på annat håll.'],
 'tre-segel-ett-hav':['Ett vaktpass blir tomt. Båtarna måste vänta med avfärden.','En stad saknar avlösare. Den sista utkiken blir ensam kvar.'],
 'himlen-under-marken':['Inget tecken syns från dalen. Behåll skärmen och vänta med nästa signal.','Gruvorna och dalen räknar tiden olika. Lamporna förblir släckta.'],
 'landet-som-svarar':['Bojarna glider isär. Nästa båt stannar utanför leden.','Lotsen tappar kontakten med båten. Besättningen väntar längre ut.']
};
Object.assign(setbacks,{'nasta-vinter':['Den lediga elden räcker inte. Filten behövs fortfarande på båda sidor om dörren.','Det gemensamma rummet är fullt. Värden får söka en annan varm plats.'],'fjarde-fyren':['En pråmbesättning saknar avlösning. Den kan inte ta vakten.','En hamn skickar ingen lots. Den sträckan saknar ännu vakt.']});
const signal={
 'lyrhamn-trigger':['Jämför ett träslag med en lika stark klockton. Låt brodern vila mellan ljuden och visa sitt svar med en skylt bakom glaset. Avbryt om han vill.','Byt ut klockorna mot ljus och flaggor.','De som redan bär sången får färre utbrott där klockorna tystnar.','En klocka hörs fortfarande. Flytta de drabbade utom hörhåll.'],
 'lyrhamn-transfer':['Jämför dörrvaktens tider med vittnenas platser. Vem hörde sista frasen? Uteslut dem som hört sången tidigare. Låt ingen sjunga.','Skilj sångarna från nya lyssnare innan sista frasen hörs.','De som kom undan i tid hör aldrig hela omkvädet. De som redan bär sången är kvar i samma tillstånd.','Några hör även slutet. Anteckna vilka och erbjud dem en avskild plats.'],
 'mahr-trigger':['Jämför stadigt ljus med spegelblänk efter vila. Följ handen utan att se figuren. Avbryt på begäran.','Täck speglarna, även de små.','Där blänken försvinner blir det färre nya ritningar.','Ett blänk når fram. Skärma av platsen där handen börjar rita.'],
 'mahr-transfer':['Jämför vittnenas platser med den tid då sista strecket drogs. Uteslut annan exponering. Visa inte figuren igen.','Skym ritningen innan någon ser sista strecket.','De som står bakom skärmen slipper se hela figuren. Tidigare bärare påverkas fortfarande.','Någon ser hela figuren. Täck den och erbjud personen en plats i skuggan.']
};
function evidence(k,r){
 const special=signal[k.factId];
 const task=r?.setup||special?.[0]||(k.id==='cause'?sentence(k.setup):k.setup);
 const no=r?'Det går inte att avgöra detta med det här provet. Välj ett annat som gäller samma fråga.':
 k.relation==='loan'?'Mängden som går att låna ut är ännu okänd. Räkna om innan någon lovar bort något.':
 k.method==='records'?'Uppgifterna går inte att jämföra. Sök en oberoende källa.':
 k.method==='observe'?'Avbryt försöket. Det går ännu inte att dra någon slutsats av det ni såg.':
 'Jämförelsen ger inget säkert svar. Låt frågan stå öppen.';
 return {id:k.id+(r?'/'+r.id:''),kind:'evidence',factId:k.factId,covers:r?.covers||k.criteria,
 task:tidy(task),yes:tidy(r?.support||k.support),no,against:tidy(r?.against||k.against),
 detail:[r?null:k.fact,k.guard,k.reserve!==task?'Om spåret saknas — '+k.reserve:null,k.proposal?'Möjligt nästa steg — '+k.proposal:null].filter(Boolean).join('\n')};
}
function older(s,i,m){
 const k=m.plan.knowledge,first=s.handling.split('\n')[0],yes=s.framgang.split('\n')[0],no=s.misslyckande.split('\n')[0];
 if(i===0){
  const task=first.split(/ En annan möjlighet|; eller | eller ordna | eller förmedla /)[0];
  const focus=task.startsWith('För lyktan')?'Få in spannmålsskeppet till kajen med hjälp av lyktan och vinschen.':
   task.startsWith('Skicka ett skriftligt')?'Få utkikarna att bekräfta rätt flaggtecken utan att ringa i klockan.':
   task.startsWith('Frigör gången')?'Hjälp dem som vill vila att nå en avskild plats.':
   task.startsWith('Använd dukar')?'Be posten svara med duktecken för att visa att vattenbeskedet gått fram.':task.split(';')[0];
  return [act('opening',/[.!?]$/.test(focus)?focus:focus+'.',yes,no)];
 }
 if(i===1){
  if(k.some(h=>signal[h.factId])||first.startsWith('Gör ett litet'))return [];
  const task=first.startsWith('Låt båda')?'Förhandla om ett lån som lämnar de utlovade förråden orörda. Låt båda grupperna godkänna mängd och återbetalning.':
   first.startsWith('Styrk')?'Lägg fram avtalet inför båda grupperna och be dem ange vilken rätt de erkänner.':sentence(first);
  return [act(m.plan.actions.find(x=>['reserve','middle','rights'].includes(x.id))?.id||'agreement',task,yes,no)];
 }
 if(first.startsWith('En direkt väg:')){
  const tasks=first.slice(15).split('En annan väg:');
  const wins=yes.replace(/^Om den direkta utvägen genomförs: /,'').split('Om den alternativa utvägen genomförs:');
  const losses=no.replace(/^Direkt utväg: /,'').split('Alternativ utväg:');
  return ['direct','alternative'].map((id,j)=>act(id,tasks[j].split(/ Med belägg:| Utan belägg/)[0],wins[j],losses[j]));
 }
 if(k.some(h=>signal[h.factId])){
  const result=[act('other',sentence(first),yes.split(' Belagt fynd')[0],sentence(no))];
  for(const h of k){
   const [,task,win,loss]=signal[h.factId];
   result.push({...act(h.target,task,win,loss),condition:'Om ni har visat att '+h.fact[0].toLowerCase()+h.fact.slice(1).replace(/\.$/,'')});
  }
  return result;
 }
 return [act('settlement',first.split(/ Låt tillfälliga| Gör den alternativa| Med belägg:/)[0].replace(/^Ett förslag är att (.)/,(_,c)=>c.toUpperCase()),yes.split(' Låt de lokala')[0],no)];
}
export function trialText(t){
 return [t.condition,t.task,...(t.kind==='evidence'?['Stöd — '+t.yes,'Talar emot — '+t.against,'Oklart — '+t.no]:['Lyckas — '+t.yes,'Misslyckas — '+t.no]),t.detail].filter(Boolean).join('\n');
}
export function arrange(s,i,m){
 const paths=numbered(s.handling),wins=numbered(s.framgang),losses=numbered(s.misslyckande);
 const chunks=s.handling.split('\n\n');
 const slot=['opening','middle','finale'][i],ids=m.plan.actions.filter(x=>x.slot===slot);
 let actions=[];
 if(i===4&&!paths.length){
  const [,repay,rotate]=chunks;
  actions=[act('repay',repay,'Den som redan hjälpt till får ersättning. Nästa tur är fortfarande öppen.','Skulden står kvar. Be den som väntar på ersättning ange vad som saknas.'),act('rotate',rotate,s.framgang,s.misslyckande)];
 }else if(paths.length){
  actions=paths.map((task,j)=>act(ids[j]?.id||'return-'+j,task,wins[j],losses[j]||s.misslyckande));
  if(i===2&&decisions[m.story]){
   const offset='abc'.indexOf(m.selection.cause)*2;
   actions.forEach((t,j)=>{
    const original=t.task;
    [t.task,t.yes,t.no]=decisions[m.story][offset+j];
    if(m.world.travel)t.detail=original;
    const strategy=m.plan.strategies.find(x=>x.actionId===t.id&&x.id.endsWith('/main'));
    const consent=strategy?.description.match(/[^.]* måste själv samtycka\./g);
    if(consent)t.detail=[t.detail,...consent].filter(Boolean).join(' ');
   });
  }
  const alt=chunks.find(x=>x.startsWith('Alternativ färdled:'));
  if(i===3)actions.forEach((t,j)=>{t.no=(setbacks[m.story]||setbacks[origin(m.story)])[j]});
  if(alt)actions[0].detail=[actions[0].detail,alt].filter(Boolean).join('\n');
 }else actions=older(s,i,m);
 for(const t of actions){
  if(t.task.length>185){
   const head=sentence(t.task);
   t.detail=[t.task.slice(head.length).trim(),t.detail].filter(Boolean).join('\n');
   t.task=head;
  }
 }
 const knowledge=i===1?m.plan.knowledge:[];
 const checks=knowledge.flatMap(k=>k.routes.length?k.routes.map(r=>evidence(k,r)):[evidence(k)]);
 // Preserve each strategy for simulation and editing. A check of the same
 // evidence is a method of doing the test, not a second independent roll.
 const merge={'rotvandrarna':[[],[0],[0]],brojatten:[[0],[0],[]],tennskulden:[[0,1],[0],[0]],'klockans-arvingar':[[0],[0],[1]],'namn-vid-brunnen':[[],[0,1],[0,1]],'den-tysta-fanan':[[0,1],[0,1],[0]],'de-andra-gravarna':[[0,1],[0],[0,2]],'himlen-under-marken':[[0],[0,1],[0]],'landet-som-svarar':[[0,1],[0],[0]]};
 const methods=merge[m.story]?.['abc'.indexOf(m.selection.cause)]||[];
 if(checks.length===1&&methods.length){
  const t=checks[0];t.methods=actions.filter((a,j)=>methods.includes(j)&&['witness','test','survey','listen'].includes(m.plan.actions.find(x=>x.id===a.id)?.operation)).map(a=>a.id);
  for(const a of actions)if(t.methods.includes(a.id))a.methodFor=t.id;
 }
 if(checks.length&&m.story==='de-andra-gravarna'&&m.selection.cause==='c'){
  Object.assign(checks[0],{task:'Stämmer handen på kistan med lönebrevets sigill? Läs sedan vad laget bad om.',yes:'Handen är densamma. I gravbrevet står att ingen av släkterna får sätta sitt namn över raden.',against:'Avtrycket tillhör ett annat lag. Brevet gäller en annan grav.',no:'Vaxet är för nött eller texten oläslig. Durar kan visa en avritning vid porten.'.replace('Durar','Sigillvårdaren'),detail:'Familjens privata brev behövs inte. Lagets val säger inget om enskilda namn.'});
  Object.assign(actions[1],{task:'Be familjerna visa det gemensamma gravbrevet utan att lämna ut sina privata brev.',yes:'Familjerna får behålla sina privata brev. De visar det gemensamma gravbrevet.',no:'Familjerna packar ihop och går. Bara sigillvårdarens avritning finns kvar.'});
 }
 const finding=findings[m.story]?.['abc'.indexOf(m.selection.cause)];
 if(checks.length===1&&finding){
  [checks[0].yes,checks[0].against,checks[0].no]=finding;
 }
 const tests=[...checks,...actions];
 if(!tests.length)throw Error('Tom scen '+m.story);
 s.trials=tests;
 const info=chunks.filter(x=>/^Väg |^Vid |^Om uppgifterna inte/.test(x));
 if(i===0&&!paths.length)actions[0].detail='Så kan gruppen gå till väga — '+chunks[0];
 const clues=s.fields[3].text.split(/\n(?:\n)?(?:Att belägga:|Talar för det|Reserv på plats:|Annan möjlig undersökning)/)[0].split(' Reserv på plats:')[0];
 const context=[clues,...info].filter(Boolean).join('\n\n');
 const intro=checks.length?'Lyckas slaget får ni ett fynd som talar för eller emot. Misslyckas det, läs raden Oklart.':'';
 const rule=knowledge.some(k=>k.routes.length)?'Ett prov per delfråga räcker. Båda måste ha stöd i samma fall. Om fynden går isär är sambandet öppet.':checks.length>1?'Bedöm varje fråga för sig. Ett svar gäller bara det prövade spåret.':checks.length?'Om tillförlitliga uppgifter går isär är frågan fortfarande öppen.':'';
 s.handling=tests.filter(t=>!t.methodFor).map(trialText).join('\n\n');
 s.framgang=tests.length===1?tests[0].yes:'Se utfallet vid den valda prövningen.';s.misslyckande=tests.length===1?tests[0].no:'Se utfallet vid den valda prövningen.';
 s.fields[3].text=context||s.plats.name;
 s.fields[4]={...s.fields[4],label:'Vid spelbordet',text:s.handling};
 s.fields[5]={...s.fields[5],label:'Undersökning',text:intro||'Välj den handling som gruppen försöker genomföra.'};
 s.fields[6]={...s.fields[6],label:'Villkor',text:rule||'Avgör bara den valda handlingen.'};
 s.testNote=[intro,rule].filter(Boolean).join(' ');
 if(checks.length)s.fields[1].text=knowledge.map(h=>h.name||({
   trigger:'Vad får en bärare att reagera?',loan:'Hur mycket finns kvar att låna ut?',witness:'Vilken rätt ger avtalet?',cause:signal[h.factId]?'Hur får någon ny smittan?':'Vad satte händelserna i rörelse?',
   'road-proof':'Vilka villkor gäller för dem som behöver hjälp?'
  })[h.relation]||sentence(h.setup)).join(' ');
 if(s.memory){
  s.memory=[...tests.filter(t=>!t.methodFor).flatMap(t=>[[(t.against?'Stöd · ':'Lyckades · ')+sentence(t.task),t.yes],...(t.against?[['Talar emot · '+sentence(t.task),t.against]]:[]),[(t.against?'Oklart · ':'Misslyckades · ')+sentence(t.task),t.no]]),['Ingen ingrep',s.fields[7].text]];
  const response=i===2?s.memory.map((x,j)=>j===s.memory.length-1?2:j%2):i===3?[0,2,1,2,3]:[];
  if(response.length)s.responseIndex=response;
  if(i===4)s.reactions[2]='Gå tillbaka till den sparade följden. Fråga vem som kan hjälpa till nu.';
 }
}
