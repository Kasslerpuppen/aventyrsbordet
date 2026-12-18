import {rooms,goals} from './desk.js';
import {after,returnsWon} from './after.js';
import {arrange} from './trials.js';
import {conflicts,visible} from './conflicts.js';
import {returns,disputes} from './returns.js';
import {projectProduct} from '../optimal02/projection.js';
import {invariant} from '../optimal02/world.js';
import {validScenario} from '../scenario-contract.js';
import {books} from './shelf.js';
import {direction,origin,readScene,reviseCast,endings} from './stage.js';
import {bindText} from '../optimal04/compile.js';

export const scopes={side:'Sidouppdrag · en konflikt',adventure:'Äventyr · tre sammanhängande scener',campaign:'Kort kampanj · två äventyr med gemensamt minne'};
export function unpack(code){
 const match=/^O05~(side|adventure|campaign)~(O0(?:3~l2c|4~library3)~.+)$/i.exec(code);
 invariant(match,'Ogiltig omfattning eller grundkod.');
 return {scope:match[1].toLowerCase(),base:match[2]};
}
const join=(...parts)=>parts.flat().filter(Boolean).join('\n\n');
const first=t=>t.split('\n')[0].replace(/^1\. /,'');
const clean=t=>t.replace(/\.\.(?!\.)/g,'.')
 .replace(/ har lokalt mandat att även medge den avgränsade utlämningen\./g,' får också lämna ut den överenskomna mängden.')
 .replace(/Kontrollunderlaget finns vid (.+?); följ vägen till beläggets plats och begär tillträde av ([^.]+)\./g,'Vid $1 kan $2 visa vägen till fyndet.')
 .replace(/ kan medge utlämning/g,' kan ge sitt lov')
 .replace(/ett avgränsat hjälpmedel/g,'hjälp')
 .replace(/Tillträde (\d):/g,'Väg $1 ·')
 .replace(/Vill låta de berörda nå ett rättvist beslut inom det lokala mandatet\./g,'Vill att de som berörs ska få säga sitt.')
 .replaceAll('Jämför de två kriterierna i samma fall. Ett föremål är inte ett styrkt fynd.','Båda spåren måste gälla samma händelse.')
 .replace(/Tillgodosett anspråk: /g,'').replace(/Den faktiska, tysta transporten/g,'Att få fram klockan tyst')
 .replace(/Spela på: /g,'').replace(/ett verifierat färdkvitto/g,'ett styrkt färdkvitto')
 .replace(/Inga förkunskaper eller tidigare handlingar antas\. ?/g,'').trim();
const labels=['Situation','Rollpersonernas uppgift','Viljor och gränser','Ledtrådar','Möjliga vägar','Vid framgång','Vid bakslag','Om ingen ingriper'];
const ids=['gm-situation','task','actors','clues','possible-paths','success-consequences','failure-consequences','waiting-consequences'];
function support(s,values){
 s.fields=values.map((text,i)=>({id:ids[i],label:labels[i],text:clean(text)}));
 for(const [key,i] of Object.entries({situation:0,handling:4,framgang:5,misslyckande:6}))s[key]=s.fields[i].text;
}
function asCard(s,i){
 const v=j=>s.fields[j].text;
 return {id:s.id,key:['opening','scene-1','finale','return','reckoning'][i],kind:i===0?'opening':s.role==='finale'?'focus':'lead',title:s.title,read:s['läs högt'],text:s.handling,clue:v(3),challenge:join(v(0),v(1),v(2)),npcSlots:s.personIds,placeId:s.plats.id,sessionNotes:''};
}
function branchOptions(s){
 const paths=s.handling.split('\n\n').filter(t=>/^\d+\. /.test(t));
 const results=s.framgang.split('\n\n');
 const choices=paths.length&&paths.length===results.length?paths.map((v,i)=>[v.replace(/^\d+\. /,''),results[i].replace(/^\d+\. /,'')]):[['Uppgiften lyckades',s.framgang]];
 return [...choices,['Bakslag',s.misslyckande],['Ingen ingrep',s.fields[7].text]];
}
function sequel(scenes,m,name,dilemma){
 const [title,read,problem,left,right,debtA,debtB,claim]=(returns[m.story]||returns[origin(m.story)]);
 const contact=name('contact'),expert=name('expert'),chief=name('authority');
 const [test,setback,delay]=(disputes[m.story]||disputes[origin(m.story)]);
 const [mission,wonA,wonB]=returnsWon[m.story]||['Ordna '+claim+'.','De får '+claim+'.','De får '+claim+'.'];
 const base=scenes[2];base.role='middle';
 const again=(title,site,read,values)=>{
  const s={id:globalThis.crypto.randomUUID(),title,role:site===2?'finale':'middle',plats:structuredClone(scenes[site].plats),personIds:['contact','expert','authority'],'läs högt':read};
  support(s,values);scenes.push(s);return s;
 };
 const next=again('Återkomst · '+title,0,read,[
  problem+' '+contact+' ber om hjälp.',
  mission,
  contact+' tar den som ber om hjälp i försvar. '+chief+' vill veta vem som betalar nästa gång och avvaktar tills någon svarar.',
  test,
  '1. '+left+'\n\n2. '+right,
  '1. '+wonA+' '+debtA+'\n\n2. '+wonB+' '+debtB,
  setback,delay
 ]);
 next.memory=[[left,debtA],[right,debtB],...branchOptions(next).slice(-2)];
 const end=again('Efterspelet · '+title,2,chief+' lägger två stolar mitt emot varandra. '+contact+' blir stående. ”Den där är till den som får betala. Tänker ni vänta tills vi är här allihop?”',[
  'Vem står för '+claim+' nästa gång? '+contact+' vill höra den som bar kostnaden innan fler får samma löfte. Om frågan är olöst finns båda förslagen kvar.',
  'Få fram vem som frivilligt kan stå för '+claim+' och när överenskommelsen upphör.',
  chief+' kan kalla de berörda men vill slippa en stående skuld. '+expert+' vill höra båda sidor var för sig och drar sig ur om någon utesluts.',
  test+' Be '+contact+' och den som tog på sig arbetet beskriva vad som faktiskt lämnades över. Om berättelserna går isär kan '+expert+' söka upp mottagaren. Ett löfte räcker inte som kvitto.',
  'Efter det första förslaget · '+debtA+' Efter det andra · '+debtB+'\n\nErsätt den som redan gjort en insats innan fler tillfrågas. Det hjälper nu men lämnar nästa anspråk öppet.\n\nLåt frivilliga turas om med rätt att lämna. Utan en ersättare får '+chief+' vänta med nya löften.',
  'De som tackar ja delar ansvaret för '+claim+'. De som avstår står fria.',
  'Ingen tar på sig nästa tur. '+contact+' kan fortfarande be om hjälp för en enda gång.',
  chief+' skjuter upp frågan. Den som väntar på '+claim+' måste på nytt söka hjälp på egen hand.'
 ]);
 if(after[m.story]){
  const [ask,a,aw,al,b,bw,bl]=after[m.story];
  support(end,[ask,ask,contact+' minns vad ni lovade. '+chief+' vill höra dem som fick vänta.','Om gruppen valde den första vägen — '+debtA+'\nOm den valde den andra — '+debtB,'1. '+a+'\n\n2. '+b,'1. '+aw+'\n\n2. '+bw,'1. '+al+'\n\n2. '+bl,delay]);
 }
 for(const s of scenes)s.memory??=branchOptions(s);
 // Consequences are private. Offer only the corresponding follow-up in live play.
 next.reactions=[
  contact+' tar med den som fick hjälp som vittne. '+test,
  expert+' söker upp den som fortfarande väntar. '+setback,
  chief+' får höra den försenade begäran först. '+delay
 ];
 end.reactions=[debtA+' '+contact+' vill göra upp den skulden innan fler tillfrågas.',debtB+' '+chief+' kallar in de berörda innan nästa tur.',setback,delay];
}
export function composeEdition(r,scope){
 const out=projectProduct(r,{mode:r.selection.length}),a=out.adventure,p=a.scenario,m=a.generatedScenario.optimal;
 const side=scope==='side',campaign=scope==='campaign',k=m.plan.knowledge;
 const [goal,question]=direction(m);reviseCast(out,m);
 const name=slot=>out.npcs.find(n=>n.id===m.bindings[slot])?.name??'de berörda';
 const opening=goal;
 const code='O05~'+scope+'~'+r.code;
 m.edition={version:'1.1.0',base:r.code,scope};m.profile.scope=[scope];m.code=a.generatedScenario.seed=code;
 p.generator.dependencies.text='Optimal 1.1.0 · '+scopes[scope];
 const scenes=p.scener;
 const [start,middle,end]=scenes;
 const room=rooms[m.story]?.['abc'.indexOf(m.selection.cause)];
 if(room){
  middle.plats.description=room[1];
  const place=out.places.find(o=>o.id===middle.plats.id);
  if(place)place.description=room[1];
 }

 const witness=m.world.items.find(o=>o.slot==='record')??m.world.items[0];
 const other='';
 const actor=slot=>{
  const n=out.npcs.find(n=>n.id===m.bindings[slot]),role=n.optimalRole;
  const limit=role.limits.includes('avgränsat förhandlingsmandat')||role.limits.includes(a.secret)?n.line:role.limits;
  const goal=n.goal.includes('inom det lokala mandatet')||n.goal.includes('nå rätt arbetsplats')?role.loyalty?'Står på samma sida som '+role.loyalty+'.':'':n.goal;
  return n.name+' · '+n.generatedRole+'. '+goal+' '+limit;
 };
 const resources=slot=>m.world.resources.filter(x=>x.place===slot&&x.minimum>0&&!actor(x.owner).includes('minst '+x.minimum)).map(x=>name(x.owner)+' · '+x.label+'. '+x.available+' '+x.unit+' finns, minst '+x.minimum+' måste stanna.');

 const task=[opening,k.length?k.map(h=>h.setup.split(/(?<=[.!?]) /)[0]).join(' '):first(middle.handling),question];
 for(const [i,s] of scenes.entries()){
  const by=id=>s.fields.find(f=>f.id===id).text;
  const slot=['opening','middle','finale'][i],lead=['contact','expert','authority'][i];
  const people=[...new Set([lead,...s.personIds,...m.world.resources.filter(x=>x.place===slot).map(x=>x.owner)])].filter(x=>a.cast.some(n=>n.key===x));
  s.personIds=people;
  s['läs högt']=readScene(r,i,name);
  const situation=s.situation.split('\n\n').filter(t=>!t.startsWith('Spela på:')&&!people.some(key=>t.startsWith(name(key)+', ')||t.startsWith(name(key)+': Tala'))).join('\n\n')||first(s.situation);
  const discovery=i===1&&k.length?join(by('clues').split('\n\n').filter(t=>!k.some(h=>t.includes(h.setup))))||witness.appearance:i===2?join(by('clues'),k.map(h=>h.reserve).filter(t=>!s.handling.includes(t))):by('clues');
  const who=join(people.map(actor),resources(slot),!i&&other);
  support(s,[situation,task[i],who,discovery,s.handling,s.framgang,s.misslyckande,by('waiting-consequences')]);
 }
 const wait=start.fields[7].text;
 if(side){
  scenes.splice(1);a.title=p.grundhistoria.namn=p.bakgrund.titel=start.title+' · '+start.plats.name;
  p.slutmal={mal:opening,beloning:'',fortsattning:question};
  a.stakes=p.misslyckande=wait;a.reward='';a.secret=first(start.situation);
  p.bakgrund.delar=[p.bakgrund.delar[0],{id:'part-1',text:actor('contact')},{id:'part-2',text:question}];
  start.role='opening';
 }else if(campaign){
  sequel(scenes,m,name,question);
  scenes[4]['läs högt']=endings[m.story]||scenes[4]['läs högt'];
 }
 const source=books[m.story]?.[m.selection.cause];

 const summary=source?bindText(source.presentation.background[0],r.world):p.bakgrund.delar[0].text;
 const contact=out.npcs.find(n=>n.id===m.bindings.contact);
 const storyHook=summary.replace('Bröd fryser i ugnarna','Degen fryser i trågen');
 const voice=contact.name+' '+contact.goal.replace(/^Vill /,'vill ');

 const central=question;
 if(m.story==='de-andra-gravarna'&&m.selection.cause==='c'&&!side){
  middle.fields[0].text=middle.situation='Familjen visar gärna lagets gemensamma brev. Ingen här har lovat att läsa upp det som de döda skrev hem.';
  middle.fields[3].text='Titta på tummen i avtrycket. På lönebrevet syns hela handen i ljuset från fönstret.';
 }
 p.bakgrund.delar=[storyHook,voice,central].filter(Boolean).map((text,i)=>({id:'part-'+i,text:clean(text)}));
 if(!side){
  p.slutmal.mal=(source&&['nasta-vinter','fjarde-fyren'].includes(m.story)?source.goal:null)||goals[m.story]?.['abc'.indexOf(m.selection.cause)]||goals[m.story]?.[0]||source?.goal||question;
  p.slutmal.beloning=source?bindText(source.reward,r.world).replace(/ faktiskt /g,' '):'';
  if(source)p.slutmal.fortsattning=bindText(source.continuation,r.world);
  a.reward=p.slutmal.beloning;
 }

 const known={
 'nasta-vinter':['Två vedlass har samma yxhugg.','Båda kvinnorna har samma bricka. En av dem bär ett barn.','Bakom väggen finns en skolsal.'][ 'abc'.indexOf(m.selection.cause)],
 'fjarde-fyren':['Den fjärde fyren lyser och båtplatsen är tom.','Signalerna ute på vattnet stämmer inte överens.','Skrivaren vill ha ett kryss innan sjömannen har fått äta.']['abc'.indexOf(m.selection.cause)],
 salo:'Öborna måste över innan isen stänger leden.',keld:'Hissarna är i bruk medan berget ger vika.',vindex:'Vattnet ska räcka hela vägen över.',
 mahr:'Blänk och ritande följs åt. Ingen har visat om det räcker att se en del av mönstret.',
 lyrhamn:'Sången hörs vid klockslag. Det är ännu oklart vem som bär den vidare.'
 };
 scenes.forEach((s,i)=>arrange(s,i,m));
 if(room&&!side){middle.fields[1].text=room[0];if(m.selection.middle==='demonstration')middle.plats.description=room[1].split(/(?<=[.!?]) /).slice(1).join(' ')||middle.plats.name;}
 if(after[m.story]&&campaign){
  const last=scenes[4];

  last.fields[1].text=after[m.story][0];
 }
 const overview=[
 ['Orsaken · bara för spelledaren',side?first(start.situation):a.secret],
 ['Det spelarna märker vid '+start.plats.name,known[m.story]||visible[origin(m.story)]?.['abc'.indexOf(m.selection.cause)]||start['läs högt'].split(/(?<=[.!?])\s/)[0]],
 ['Gruppens ansvar',opening],


 ...side?[]:[['Vem kan hjälpa?',name('expert')+' · '+witness.name+'. '+witness.appearance]],
];
 if(campaign)overview.push(['Nästa äventyr',(returns[m.story]||returns[origin(m.story)])[2]]);
 p.guide=overview.map(([label,text])=>({label,text:clean(text)}));
 p.spelstod=p.guide.map(x=>x.label+' · '+x.text).join('\n\n');
 p['öppning'].uppdrag=opening;a.hook=p['öppning']['läs högt']=start['läs högt'];
 a.scenes=scenes.map(asCard);
 m.edition.episodes=campaign?[[0,1,2],[3,4]]:[scenes.map((_,i)=>i)];
 invariant(validScenario(a,new Set(out.places.map(p=>p.id))),'Ogiltig spelutgåva');
 return out;
}
