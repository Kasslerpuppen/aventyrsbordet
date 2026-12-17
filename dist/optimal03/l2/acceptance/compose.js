// L2b composition, with authored data separated from the selection logic.
// This module knows families and semantic axes, never individual story IDs.
import {clone,invariant,validateWorld} from '../../../optimal02/world.js';
import {persona,alternatePortrait,introduce,quote} from '../../people.js';
import {literaryPlace} from '../../places.js';
import {catalog,contentFor} from './catalog.js';
const join=(...v)=>v.flat(Infinity).filter(Boolean).join(' ');
const paras=(...v)=>v.flat(Infinity).filter(Boolean).join('\n\n');
const get=(a,k)=>a.find(x=>x.slot===k);
const required=(v,key)=>{invariant(v!==undefined&&v!==null,`Litterärt innehåll saknas: ${key}`);return v;};
const groups=[0,2,1,1,0,2,0,2,0,1],styles=['bound','delegate','promise','protect','verify','reciprocity','sequence','inquire','doubt','act'];
const voice=(n,lines)=>required(lines?.[groups[n.literary.index]],'respons');
const say=(n,line)=>`${n.name} säger: ${quote(line)}`;
const itemIndex=o=>o.item==='kept'?0:1;
const middleKey=s=>s.format==='transmission'?s.ctx.k.id:s.ctx.r.id;
const finalKey=s=>s.ctx.f?.id??s.ctx.t.id;
function knowledge(pack,s){const axis=middleKey(s),entries=required(pack.middle[axis],`${pack.id}.middle.${axis}`);return required(entries[s.ctx.k.id]??entries.default,`${pack.id}.middle.${axis}.${s.ctx.k.id}`);}
// Binding is identical to L2b, except object texts now come from the same
// authored pack as the scene. Nothing in that pack changes a rule or mandate.
export function bindWorld(base,s,o,pack){
 const w=clone(base);
 w.places=w.places.map(p=>{const l=literaryPlace(p);return {...p,literary:l,description:l.stable};});
 w.people=w.people.map(n=>{const a=o.portrait==='second'?alternatePortrait(n,o.seed+'|'+n.slot):n,p=persona(a);return {...a,literary:{...p,strategy:styles[p.index]}};});
 if(o.portrait==='second')w.people=w.people.map((n,i)=>{const original=base.people[i],group=groups[persona(original).index];if(groups[n.literary.index]!==group)return n;
  for(let j=0;j<64;j++){const alt=alternatePortrait(original,o.seed+'|l2b-contrast|'+n.slot+'|'+j),p=persona(alt);if(groups[p.index]!==group)return {...alt,literary:{...p,strategy:styles[p.index]}};}throw Error('Ingen alternativ litterär NPC-respons');});
 const put=(slot,line)=>{const item=get(w.items,slot);invariant(item&&line,'Saknad föremålsbindning '+slot);item.literary={visible:line,variant:o.item,source:slot,phase:'available'};item.appearance+=' '+line;item.history+=' '+line;};
 put('record',knowledge(pack,s).record[itemIndex(o)]);
 if(s.format!=='departure')put(s.format==='protector'?'method':'signal',required(pack.method[finalKey(s)],pack.id+'.method')[itemIndex(o)]);
 w.requirementReport=validateWorld(w);return w;
}
function contactLine(c){const {contact,w,o,guides}=c;if(o.person==='guide'){const p=get(w.places,'opening'),edge=p.geography.edges.find(e=>e.id==='opening.approach');return join(say(contact,voice(contact,required(guides[edge.label],'vägvisarreplik '+edge.label))),p.literary.publicRoute);}return say(contact,contact.line);}
function opening(c){
 const {s,w,o,contact,expert,affected,guide,pack}=c,p=pack.opening,form=o.entrance,full=c.full(0),mot=pack.motifs[o.motif][0],id=pack.id,k=s.ctx.k.id,t=s.ctx.t.id,location=get(w.places,'opening');let text,refs=['opening','contact'],blocks=[];
 const route=o.person!=='guide'?location.literary.publicRoute:'';
 // A scene has one leading image, a personal conflict and an intervention.
 // Atmosphere never duplicates a clock or the already authored hazard.
 const tint=join(o.tone==='epic'?location.literary.visit:'',o.tone==='dark'?p.dark:'',route);
 if(s.format==='departure'){
  const b=required(p.claims[k],id+'.claim.'+k),frame=required(p.frames[t],id+'.hazard.'+t),claim=say(affected,voice(affected,p.replies[k])),offer=say(guide,p.offers[t]);refs.push('affected','local-guide');blocks=[`${id}.hazard.${t}`,`${id}.claim.${k}.${form}`,`${id}.time-offer.${t}`];
  const encounter=`${introduce(affected)} ${b.encounter}.`,choice=`${introduce(affected)} ${b.choice}.`,echo=p.motifs[o.motif],clock=p.clockCovered.includes(t)?'':s.ctx.T.clock;
  if(form==='event')text=paras(join(frame,tint),join(b.event,claim),join(echo,clock),join(contactLine(c),offer));
  else if(form==='encounter')text=paras(join(encounter,claim),join(frame,tint),join(echo,clock),join(contactLine(c),offer));
  else text=paras(join(choice,claim),join(frame,tint),join(echo,clock),join(contactLine(c),offer));
 }else if(s.format==='protector'){
  const b=required(p.frames[t],id+'.threat.'+t),request=voice(contact,p.requests[t]),clock=s.ctx.T.clock;blocks=[`${id}.threat.${t}.${form}`,`${id}.request.${t}`,`${id}.omen.${k}`];
  // Guide's concrete request and route form one utterance, not two restarts
  // with the same named speaker. The route and the role's mandate stay fixed.
  const local=o.person==='guide'?join(request,voice(contact,required(c.guides[location.geography.edges.find(e=>e.id==='opening.approach').label],'vägvisarreplik'))):request;
  const speech=say(contact,local),path=o.person==='guide'?location.literary.publicRoute:'';
  if(form==='event')text=paras(join(b.event,tint),join(b.fact,mot),join(clock,full?s.ctx.K.omen:''),join(path,speech));
  else if(form==='encounter')text=paras(join(b.encounter,tint),join(b.fact,clock),join(mot,full?s.ctx.K.omen:''),join(path,speech));
  else text=paras(join(b.choice,tint),join(b.fact,clock),join(mot,full?s.ctx.K.omen:''),join(path,speech));
 }else{
  const b=p.frames,task=required(p.tasks[t],id+'.task.'+t),line=say(expert,voice(expert,p.requests[t]));refs.push('expert');blocks=[`${id}.phenomenon.${form}`,`${id}.task.${t}`,`${id}.parallel-task`];
  // Both independent tasks stay visible in every form, but not repeated
  // generic summaries of those same tasks. The scale is only in long form.
  if(form==='event')text=paras(join(b.event,p.observation,tint),join(task[0],task[1],full?b.scale:''),mot,join(line,contactLine(c)));
  else if(form==='encounter')text=paras(join(b.encounter,p.observation,tint),join(task[0],task[1],full?b.scale:''),mot,join(line,contactLine(c)));
  else text=paras(join(task[0],tint),join(b.choice,p.observation),join(task[1],full?b.scale:''),mot,join(line,contactLine(c)));
 }
 return {read:text,refs,form,event:{event:'urgent-intervention',encounter:'personal-appeal',choice:'choice-before-action'}[form],object:null,blocks};
}
function middle(c){
 const {s,w,o,expert,pack}=c,id=pack.id,axis=middleKey(s),b=knowledge(pack,s),form=o.middle,i=['incident','dispute','demonstration'].indexOf(form),full=c.full(1),p=get(w.places,'middle'),stock=w.resources.find(x=>x.id==='middle.stock');
 const [lead,condition]=b.frames[i],object=b.touch[itemIndex(o)],motif=pack.motifs[o.motif][1],specific=axis==='loan'?`Vi har ${stock.available} ${stock.unit}; ${template(pack.reserve,{minimum:stock.minimum,maximum:stock.maximum,protected:stock.protectedMinimum,reserve:stock.minimum-stock.protectedMinimum})}`:b.specific;
 // The stock quantities and permission are a single utterance of the expert;
 // their personality selects the appeal, not a second explanation of numbers.
 const line=say(expert,join(voice(expert,b.asks),axis==='loan'?specific:''));
 const place=full?p.literary.visit:'';
 const evidence=join(condition,b.specific);
 let read;
 if(form==='incident')read=paras(join(lead,evidence),join(object,place),motif,line);
 else if(form==='dispute')read=paras(join(lead,evidence),join(object,place,motif),line);
 else read=paras(join(lead,evidence),join(object,place),motif,line);
 // The local tension is a tonal ordering choice. Never put a result before
 // its cause or leave a dry explanatory tail after the invitation to act.
 if(o.tone==='dark'&&form==='incident')read=paras(lead,evidence,join(object,place,motif),line);
 return {read,refs:['middle','expert','record',...(stock?['middle.stock']:[])],form,event:['material-interruption','independent-claims','bounded-test'][i],object:'record',blocks:[`${id}.knowledge.${axis}.${i}`,`${id}.implement.${axis}.${o.item}`,`${id}.response.${axis}.${expert.literary.index}`]};
}
function template(frame,bindings){return frame.replace(/\{\{([a-z.]+)\}\}/g,(_,k)=>required(bindings[k],'slutramens bindning '+k));}
function finale(c){
 const {s,w,o,authority,expert,pack}=c,id=pack.id,f=pack.finale,axis=finalKey(s),i=['threshold','claimant','pledge'].indexOf(o.finale),motif=f.motifs[o.motif];let refs=['finale','authority'],object=null,blocks=[`${id}.climax.${axis}.${i}`,`${id}.motif.${o.motif}.finale`],bindings={'authority.name':authority.name,'method.name':c.method.name,motif};
 const frame=required(f.frames[axis],id+'.finale.'+axis)[i];
 if(s.format==='departure'){
  bindings.claim=join(motif,say(c.affected,f.claims[s.ctx.k.id][['care','duty','inheritance'].indexOf(o.motif)]));bindings.road=say(expert,f.roads[s.ctx.r.id]);bindings.proposal=say(authority,voice(authority,f.proposals[axis]));refs.push('affected','expert');blocks.push(`${id}.claim.${s.ctx.k.id}.${o.motif}`,`${id}.road-claim.${s.ctx.r.id}`,`${id}.proposal.${axis}.${authority.literary.index}`);
 }else if(s.format==='protector'){
  const directIntro=f.directIntro?template(f.directIntro,bindings):'';bindings.direct=join(directIntro,say(authority,voice(authority,f.direct[s.ctx.k.id])));bindings.object=template(f.objects[axis][itemIndex(o)],bindings);
  const words=join(voice(c.method,f.proposals[axis]),f.bridge[s.ctx.k.id]);
  // A proposal following the speaker's own action uses direct speech; a
  // proposal elsewhere retains its name. This is decided before rendering.
  bindings.proposal=frame.includes('{{object}} {{proposal}}')?quote(words):say(c.method,words);object='method';refs.push(c.method.slot,'method');blocks.push(`${id}.direct.${s.ctx.k.id}.${authority.literary.index}`,`${id}.alternative.${axis}.${c.method.literary.index}`,`${id}.method.${axis}.${o.item}`);
 }else{
  bindings.proposal=say(authority,voice(authority,f.proposals[axis]));bindings.object=template(f.objects[axis][itemIndex(o)],bindings);object='signal';refs.push('signal');blocks.push(`${id}.proposal.${axis}.${authority.literary.index}`,`${id}.signal.${o.item}`);
 }
 const p=get(w.places,'finale'),[first,...rest]=template(frame,bindings).split('\n\n');
 // The final image/question is always last. Optional atmosphere is separate
 // from the scene's leading action so it does not interrupt an exchange.
 const atmosphere=join(c.full(2)?p.literary.visit:'',o.tone==='dark'?f.dark:'');
 const read=paras(first,atmosphere,...rest);
 return {read,refs,form:o.finale,event:['intervene-before-operation','competing-human-costs','rehearse-commitment'][i],object,blocks};
}
function background(c){
 const {s,contact,expert,authority,affected,guide,method,w,o}=c,{T,K,R,F}=s.ctx;
 const openingPlace=get(w.places,'opening').name,middlePlace=get(w.places,'middle').name,finalPlace=get(w.places,'finale').name;
 const local=`${introduce(contact)} finns vid ${openingPlace}. ${contact.goal}`;let facts;
 if(s.format==='departure')facts=[join(s.crisis,s.premise,T.clock,K.fact),join(local,`${affected.name} företräder ${K.group}. ${K.claimText} ${guide.name} kan föreslå att ${T.option}. Priset: ${T.price}.`),join(`Vid ${middlePlace} kan ${expert.name} hjälpa rollpersonerna att undersöka ${R.asset}.`,R.proof,`En möjlighet är att ${R.test}. Priset är att ${R.cost}.`),join(`Vid ${finalPlace} väntar ${authority.name}, som behöver en uppgörelse som också fungerar för dem som ännu inte kommit fram.`,F.decision,`En möjlig ordning är att ${F.local}. Priset är att ${F.cost}.`,R.bridge)];
 else if(s.format==='protector')facts=[join(s.premise,s.crisis,T.clock),join(s.conflict,local,K.secret),join(`${expert.name} kan hjälpa till vid ${middlePlace}.`,K.whyAlt),join(`Vid ${finalPlace} måste ${authority.name} och de berörda välja mellan olika priser.`,K.direct,`${method.name} kan föreslå en annan väg:`,F.offer,F.price)];
 else facts=[join(s.premise,s.crisis),join(local,s.conflict,s.hiddenFact),join(`Vid ${middlePlace} kan ${expert.name} undersöka skillnaden mellan vad som sätter i gång tvånget och hur det förs vidare.`,s.claim),join(`Vid ${finalPlace} väntar ${authority.name}.`,s.finalIssue,s.stakes)];
 return o.tone==='dark'?[facts[0],facts[2],facts[1],facts[3]]:facts;
}
function supportBridge(c){const {s,expert,affected}=c;if(s.format==='protector')return s.ctx.K.backup+' Om tidigare belägg saknas: pröva dem här eller erbjud de tillgängliga oberoende vägarna. Ingen tidigare framgång förutsätts.';if(s.format==='departure'){const {K,R}=s.ctx;return join(R.bridge,s.ctx.r.id==='loan'?'Ett lån får inte skrivas in som en redan gjord överlämning.':'Om det finns ett styrkt fynd från vägen kan det förändra vilka löften som ska gälla.',`Om ${affected.name} är närvarande kan personen föra talan för ${K.group}; annars får ett ombud göra det. Låt ${expert.name} styrka lokala fynd endast om rollpersonerna skaffat belägg eller väljer att pröva dem här.`);}return `${expert.name} kan hjälpa till att pröva de oberoende beläggen om någon väljer det. Ett besked eller en avskärmning är inte ett botemedel.`;}
export function composeAuthored(s,w,old,o,resolved){
 const {pack,guides,variants}=resolved,c={s,w,o,pack,guides,contact:get(w.people,'contact'),expert:get(w.people,'expert'),authority:get(w.people,'authority'),affected:get(w.people,'affected'),guide:get(w.people,'local-guide'),method:get(w.people,'method-speaker')??get(w.people,'expert'),full:i=>o.length==='long'||o.length==='mixed'&&i!==1};
 const texts=[opening(c),middle(c),finale(c)],slots=new Set([...w.places,...w.people,...w.items].map(x=>x.slot).concat(w.resources.map(x=>x.id)));
 const scenes=old.scenes.map((scene,i)=>{const t=texts[i],gm=clone(scene['gm-support']),n=[c.contact,c.expert,c.authority][i];invariant(t.read.length>80&&!/\{\{|\}\}|\bundefined\b|\[object Object\]/.test(t.read)&&t.refs.every(ref=>slots.has(ref)),'Ogiltigt litterärt block '+t.blocks);gm['gm-situation']=paras(gm['gm-situation'],`${n.name}: ${n.voice} ${n.pressure}`);if(i===2)gm['possible-paths']=paras(gm['possible-paths'],supportBridge(c));return {...scene,'read-aloud':t.read,'gm-support':gm,personSlots:[...new Set([...scene.personSlots,...t.refs.filter(ref=>w.people.some(n=>n.slot===ref))])]};});
 const v20={background:{'adventure-name':s.title,background:background(c)},adventure:scenes.map(({slot,personSlots,...scene})=>scene)};
 const literary={schema:'aventyrsbordet.optimal.literary/0.3.3',selection:clone(o),composition:'authored-local-blocks',content:{pack:pack.id,schema:pack.schema,variants},motif:{id:o.motif,world:s.story,relation:s.format==='departure'?s.ctx.k.id:s.format==='protector'?s.ctx.f.id:s.ctx.t.id,phase:'available',scope:['opening','middle','finale']},scenes:texts.map((t,i)=>({slot:scenes[i].slot,refs:t.refs,form:t.form,event:t.event,object:t.object,motif:o.motif,phase:'available',audience:'players',view:get(w.places,scenes[i].slot).literary.refs,blocks:t.blocks})),privateFacts:s.plan.knowledge.map(k=>k.factId)};
 return {...old,v20,scenes,literary};
}
export function realize(s,baseWorld,old,o,registry=catalog){const resolved=contentFor(registry,s,o.seed),world=bindWorld(baseWorld,s,o,resolved.pack);return {world,render:composeAuthored(s,world,old,o,resolved)};}
