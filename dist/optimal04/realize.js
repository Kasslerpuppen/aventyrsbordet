import {bindText} from './compile.js';
import {slots} from './contracts.js';
const join=(...v)=>v.flat().filter(Boolean).join('\n\n');
const copy=value=>value==null?value:JSON.parse(JSON.stringify(value));
const technicalCheck=value=>typeof value==='string'&&/^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u.test(value.trim());
const personName=(w,slot)=>w?.people?.find(person=>person.slot===slot)?.name??'den ansvariga personen';
const placeName=(w,slot)=>w?.places?.find(place=>place.slot===slot)?.name??'platsen';
const roomName=(w,slot,id)=>w?.places?.find(place=>place.slot===slot)?.geography?.rooms?.find(room=>room.id===id)?.label;
const itemName=(w,slot)=>w?.items?.find(item=>item.slot===slot)?.name??'föremålet';
const resourceName=(w,id)=>w?.resources?.find(resource=>resource.id===id)?.label??'den lokala resursen';
const verbText={permit:'ge tillträde',transfer:'lämna över',consent:'samtycka',pledge:'avge ett löfte'};
function naturalRequirement(requirement,w){
 if(!requirement)return '';
 if(requirement.kind==='path'){
  const place=placeName(w,requirement.place),from=roomName(w,requirement.place,requirement.from),to=roomName(w,requirement.place,requirement.to);
  return from&&to?`På ${place} måste vägen mellan ${from} och ${to} vara möjlig.`:`På ${place} måste arbetsvägen vara möjlig.`;
 }
 if(requirement.kind==='mandate')return `${personName(w,requirement.person)} behöver kunna ${verbText[requirement.verb]??'ge sitt medgivande'} för ${resourceName(w,requirement.resource)}.`;
 if(requirement.kind==='item')return `${itemName(w,requirement.slot)} måste finnas till hands.`;
 if(requirement.kind==='item-effect')return `${itemName(w,requirement.slot)} måste kunna användas för den här metoden.`;
 if(requirement.kind==='stock')return `${resourceName(w,requirement.id)} måste räcka.`;
 if(requirement.kind==='resolution-open')return 'Avgörandet måste fortfarande vara öppet.';
 if(requirement.kind==='cargo-pending')return 'Lastens läge måste fortfarande vara oavgjort.';
 if(requirement.kind==='known-route')return `${personName(w,requirement.person)} behöver känna vägen på ${placeName(w,requirement.place)}.`;
 if(requirement.kind==='journey-route')return `Färdleden från ${placeName(w,requirement.from)} till ${placeName(w,requirement.to)} måste vara möjlig.`;
 if(requirement.kind==='knowledge-supported')return 'Belägget måste vara styrkt.';
 if(requirement.kind==='commitment-capacity')return `Det lokala åtagandet ${resourceName(w,requirement.id)} måste räcka.`;
 if(requirement.kind==='capacity')return `På ${placeName(w,requirement.place)} måste det finnas plats för åtgärden.`;
 return '';
}
function naturalConditions(requirements,checks,w){
 return [...requirements.map(requirement=>naturalRequirement(requirement,w)),...checks.filter(check=>!technicalCheck(check))].filter(Boolean).filter((value,index,values)=>values.indexOf(value)===index).join(' ');
}

// The compiler is the source of truth for playable actions.  This projection
// keeps one card per compiled action and all of its executable alternatives;
// the prose summaries below remain only as a compatibility view for older V20
// consumers.
export function actionCardsFor(plan,slot,w){
 const definitions=plan.actions.filter(action=>action.slot===slot);
 return definitions.map(definition=>{
  const routes=plan.strategies.filter(route=>route.actionId===definition.id&&route.slot===slot);
  const primary=routes.find(route=>route.id.endsWith('/main'))??routes[0];
  return {
   id:definition.id,
   function:definition.fn,
   operation:definition.operation,
   label:primary?.label??definition.operation,
   condition:{requirements:copy(primary?.requirements??definition.requirements),checks:copy(primary?.checks??[])},
   conditionText:naturalConditions(primary?.requirements??definition.requirements,primary?.checks??[],w),
   requirements:copy(primary?.requirements??definition.requirements),
   checks:copy(primary?.checks??[]),
   routes:routes.map(route=>({
    id:route.id,
    label:route.label,
    description:route.description,
    approach:route.approach,
    requirements:copy(route.requirements),
    checks:copy(route.checks),
    conditionText:naturalConditions(route.requirements,route.checks,w),
    costs:copy(route.costs),
    effects:copy(route.effects),
    success:route.success,
    failure:route.failure,
    dependsOn:copy(route.dependsOn??[])
   })),
   success:primary?.success??'',
   failure:primary?.failure??'',
   consequences:{success:primary?.success??'',failure:primary?.failure??''},
   effects:copy(primary?.effects??[]),
   dependsOn:copy(definition.dependsOn??[])
  };
 });
}
const bindValue=(value,bind)=>{
 if(typeof value==='string')return bind(value);
 if(Array.isArray(value))return value.map(item=>bindValue(item,bind));
 if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,bindValue(item,bind)]));
 return value;
};
const readableKey={next:'Fortsättning',prompt:'Fråga',situation:'Situation',text:'Text',label:'',outcome:'Utfallet'};
function readableValue(value,bind,plan){
 if(value==null)return '';
 if(typeof value==='string')return bind(value);
 if(Array.isArray(value))return value.map(item=>readableValue(item,bind,plan)).filter(Boolean).join(' ');
 if(typeof value==='object'){
  const actionId=value.actionId??value.action;
  const action=actionId&&plan?.strategies?.find(strategy=>strategy.actionId===actionId);
  const parts=[];
  if(action)parts.push(`Efter handlingen ”${action.label}”`);
  if(value.outcome)parts.push(`vid ${({success:'framgång',failure:'misslyckande',waiting:'väntan'}[value.outcome]??'det valda utfallet')}`);
  for(const [key,item] of Object.entries(value))if(!['actionId','action','outcome'].includes(key)){const text=readableValue(item,bind,plan);if(text)parts.push(readableKey[key]===undefined?text:readableKey[key]?readableKey[key]+': '+text:text);}
  return parts.join(' ');
 }
 return String(value);
}
// Afterplays are deliberately inert. They describe a condition and the
// corresponding GM support; no outcome is marked as having happened.
export function afterplayCardsFor(p,bind=t=>t,plan){
 return (p.afterplays??[]).map(afterplay=>({
  id:afterplay.id,
  title:bindValue(afterplay.title,bind),
  condition:bindValue(afterplay.condition,bind),
  conditionText:readableValue(afterplay.condition,bind,plan),
  guidance:bindValue(afterplay.guidance??afterplay.support,bind),
  guidanceText:readableValue(afterplay.guidance??afterplay.support,bind,plan),
  consequences:bindValue(afterplay.consequences??afterplay.outcomes??afterplay.result,bind),
  consequencesText:readableValue(afterplay.consequences??afterplay.outcomes??afterplay.result,bind,plan),
  ...(afterplay.slot?{slot:afterplay.slot}:{}),
  structuredSupport:true,
  automatic:false
 }));
}
export function realize(p,w,plan,o){const bind=t=>bindText(t,w),im=w.items.find(x=>x.slot==='implement'),record=w.items.find(x=>x.slot==='record'),reserve=w.items.find(x=>x.slot==='reserve'),bySlot=Object.fromEntries(w.people.map(n=>[n.slot,n])),forms=[['event','encounter','choice'],['incident','dispute','demonstration'],['threshold','claimant','pledge']],selection=[o.entrance,o.middle,o.finale];
 const active=p.presentation,editorial=active?.editorial,motifIndex=['care','duty','inheritance'].indexOf(o.motif);
 const scenes=p.scenes.map((s,i)=>{const slot=slots[i],n=bySlot[['contact','expert','authority'][i]],local=plan.strategies.filter(r=>r.slot===slot),main=local.filter(r=>r.id.endsWith('/main')),approaches=[...new Set(local.map(r=>r.approach))],full=o.length==='long'||o.length==='mixed'&&i!==1,form=forms[i].indexOf(selection[i]),echo=s.readsByLength?undefined:active?.echoes?.[motifIndex]?.[i],lengthText=s.readsByLength?.[full?'long':'short'],read=bind(lengthText??(echo&&s.readParts?s.readParts.heads[form]+' '+echo+' '+s.readParts.body:s.reads[form]+(echo?' '+echo:''))),atmosphere=full?s.atmosphere:'',tone=i===0?bind(p.tones[['human','dark','epic'].indexOf(o.tone)]):'',routeCue=i===0?(o.person==='guide'?`${n.name} visar er en annan väg. ${w.places[0].literary.hiddenRoute||w.places[0].literary.publicRoute}`:w.places[0].literary.publicRoute):'',support={
 'gm-situation':join(bind(s.situation),editorial?.beats?.[i]?'Spela på: '+bind(editorial.beats[i]):'',i===2&&w.commitments?w.commitments.map(c=>{const d=bySlot[c.owner];return `${d.name}, ${d.generatedRole}: ${d.goal}. ”${d.line}”`;}):[],i===0&&w.travel?`Lasten ${w.items.find(x=>x.slot==='cargo').name} är bunden till uppdraget; kontrollera var den faktiskt befinner sig. Om transporten redan avslutats spelas inte ny lastning som om den ännu vore kvar.`:'',active?active.foreground[i].map(k=>{const a=bySlot[k];return `${a.name}, ${a.generatedRole}, vill ${p.actors[k]?.goal??a.story.goals[0]}. ”${a.line}” ${a.story.limits}`;}):`${n.generatedRole} ${n.name}: ${n.goal} ${n.voice} ${n.pressure} Gestaltning: ${n.name} ${n.literary.gesture}. Replik: ”${n.line}”`,i===0&&(!active||w.resources[0].transferable||o.person==='guide')?o.person==='keeper'?`${n.name} har lokalt mandat${w.resources[0].transferable?' att även medge den avgränsade utlämningen':''}.`:`${n.name} känner den alternativa vägen.${w.resources[0].transferable?' Utlämningen kräver medgivande från '+w.people.find(x=>x.slot===w.resources[0].owner).name+'.':''}`:''),''),clues:join(bind(s.clues),i===1&&im?`${im.name}: ${im.appearance} ${im.limits}`:'',i===1&&p.knowledge&&p.knowledge.sceneClues!==false?`${record?record.name+': ':''}${bind(p.knowledge.setup)} Stöd: ${p.knowledge.support} Motbelägg: ${p.knowledge.against}`:''),
 quest:bind(s.quest??(i===0?p.goal:'')),stakes:bind(s.stakes??''),
 'possible-paths':join(main.map((r,j)=>`${j+1}. ${r.description}`),local.filter(r=>r.itinerary&&r.id.endsWith('/local-route')).map(r=>`Alternativ färdled: ${r.description}`),approaches.map((a,j)=>`Tillträde ${j+1}: ${a}`),i===2&&p.knowledge&&p.knowledge.sceneClues!==false?`Om uppgifterna inte styrkts tidigare: ${bind(p.knowledge.reserve)}. ${reserve?`Kontrollunderlaget finns vid ${w.places[2].name}; följ vägen till beläggets plats och begär tillträde av ${bySlot.authority.name}.`:`Pröva uppgifterna på ${w.places[2].name} och följ den lokala vägen till belägget.`}`:''),
 'success-consequences':join(main.map((r,j)=>`${j+1}. ${r.success}`)), 'failure-consequences':join(main.map((r,j)=>`${j+1}. ${r.failure}`)), 'waiting-consequences':bind(s.waiting)};
 const polishedRead=()=>{const lead=editorial.invitations?.[i],parts=s.readParts;if(s.readsByLength)return read;const body=parts?bind(parts.body):read;const head=parts?bind(parts.heads[form]+' '+(echo??'')):'';const details=[i===1?bind(p.itemReveals?.[o.item==='first'?0:1]??''):'',full?bind(s.atmosphere):'',i===0?tone:''].filter(Boolean);return parts?join(head,details.join(' '),body+(lead?' '+bind(lead):'')):join(body,details.join(' '),lead?bind(lead):'');};
 const actions=actionCardsFor(plan,slot,w);
 return {slot,personSlots:[...new Set([n.slot,...(active?active.foreground[i]:[]),...(i===2?w.commitments?.map(c=>c.owner)??[]:[]),...local.map(r=>r.person),...local.flatMap(r=>r.requirements.filter(q=>q.person).map(q=>q.person))])],'scene-role':slot,'scene-name':s.title,place:w.places[i].name,'read-aloud':editorial?polishedRead():active?(s.readsByLength?read:s.readParts?join(bind(s.readParts.heads[form]+' '+(echo??'')),i===1?bind(p.itemReveals?.[o.item==='first'?0:1]??''):'',full?bind(s.atmosphere):'',i===0?tone:'',bind(s.readParts.body)):join(read,i===1?bind(p.itemReveals?.[o.item==='first'?0:1]??''):'',full?bind(s.atmosphere):'',i===0?tone:'')):join([tone,atmosphere,routeCue].filter(Boolean).join(' '), i===1?bind(p.itemReveals?.[o.item==='first'?0:1]??''):'',read),'gm-support':support,actions};});
 const afterplays=afterplayCardsFor(p,bind,plan);
 scenes.forEach(scene=>{scene.afterplays=afterplays.filter(afterplay=>afterplay.slot===scene.slot||(!afterplay.slot&&scene.slot==='finale'));});
 const background={ 'adventure-name':p.title,background:active?active.background.map(t=>bind(t.replace('@motiv',p.motifs[['care','duty','inheritance'].indexOf(o.motif)]))):[join(bind(p.premise),bind(p.motifs[['care','duty','inheritance'].indexOf(o.motif)])),...['contact','expert','authority'].map((slot,i)=>`${bySlot[slot].name}, ${bySlot[slot].generatedRole}, finns vid ${w.places[i].name}. ${bySlot[slot].goal} ${bind(p.actors[slot].limits)}`),`Dold orsak eller avsikt för spelledaren: ${bind(p.secret)}`,`Äventyrets fråga: ${bind(p.goal)}`]};
 const v20={background,adventure:scenes.map(({slot,personSlots,...s})=>s)},literary={schema:editorial?'aventyrsbordet.optimal.literary/1.0.0':active?'aventyrsbordet.optimal.literary/0.4.1':'aventyrsbordet.optimal.literary/0.4.0',selection:{...o},composition:active?'causal-local-composition':'authored-local-blocks',content:{pack:p.id,schema:editorial?'optimal.family-pack/3':active?'optimal.family-pack/2':'optimal.family-pack/1',...(active?{cause:o.cause,label:active.label}:{})},scenes:scenes.map((s,i)=>({slot:s.slot,refs:[s.slot,...s.personSlots,...(i===1?(im?['implement']:[]):[]),...(i===1&&record?['record']:[]),...(i===2&&reserve?['reserve']:[]),...(w.travel&&i!==1?['cargo']:[])],form:selection[i],audience:'players',blocks:[p.id+'.'+s.slot+'.'+selection[i]]})),privateFacts:plan.knowledge.map(k=>k.factId)};
 const spelstod=p.knowledge?.sceneClues===false?['Samlat kunskapsstöd för spelledaren:',...(p.knowledge.display??[]).map((q,index)=>['Kunskapsfråga '+(index+1)+': '+bind(q.question),q.scope?'Vad som prövas: '+bind(q.scope):'',q.evidence?'Belägg: '+bind(q.evidence):'',q.criteria?'Kriterier: '+bind(q.criteria):'',q.support?'Stöd: '+bind(q.support):'',q.against?'Motbelägg: '+bind(q.against):'',q.limit?'Slutsatsgräns: '+bind(q.limit):'',q.consequences?'Följder: '+bind(q.consequences):''].filter(Boolean).join(' · '))].join('  |  '):undefined;
 return {v20,scenes,literary,spelstod,goal:bind(p.goal),reward:bind(p.reward),continuation:bind(p.continuation),stakes:bind(p.stakes),secret:bind(p.secret),afterplays};
}
