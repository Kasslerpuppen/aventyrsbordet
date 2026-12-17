// A strategy is an executable proposal, not a narrated success. World facts, player
// observations, time/stock costs and resulting state are separate.
import {clone,invariant,paths,mechanismCapabilities} from './world.js';
import {baseEngine} from './base-bundle.js';
const person=(w,id)=>w.people.find(x=>x.slot===id);
const place=(w,id)=>w.places.find(x=>x.slot===id);
const item=(w,id)=>w.items.find(x=>x.slot===id);
const resource=(w,id)=>w.resources.find(x=>x.id===id);
const hasMandate=(w,id,stock,verb)=>person(w,id)?.story.mandates.some(m=>m.resource===stock&&m.verbs.includes(verb));
const knows=(w,id,slot,edge)=>person(w,id)?.story.knowledge.some(k=>k.kind==='route'&&k.place===slot&&k.references.includes(edge));
const req=(kind,args={})=>({kind,...args});
const labelOf=(g,id)=>g.rooms.find(r=>r.id===id)?.label;
const operations={signal:'signal',access:'move',allocate:'allocate','reserve-return':'reserve',renegotiate:'agreement',loan:'loan',witness:'evidence',mitigate:'mitigate','interrupt-trigger':'suppress-trigger','interrupt-transmission':'suppress-carrier',solve:'solve'};
function siteFor(source,a){if(a.id==='opening')return 'opening';if(source.format==='departure')return 'middle';if(['reserve','rights'].includes(a.id))return 'middle';if(source.format==='transmission'&&a.id==='other')return 'opening';return 'finale';}

// Physical approach is calculated from the place generator's route graph.
// A person can get to a work position without gaining its resource or mandate.
function accessRoutes(w,slot,mobility){
 const g=place(w,slot).geography,stock=slot==='middle'?'middle.stock':'opening.stock',out=[];
 for(const [i,from] of g.entrances.entries()){
  const path=paths(g,from,g.target,{mobility,permit:true,known:true})[0];if(!path)continue;
  const edges=path.map(id=>g.edges.find(e=>e.id===id)),permit=edges.some(e=>e.gate),hidden=edges.find(e=>e.condition==='route-known');
  const holder=slot==='middle'?'expert':slot==='opening'&&hasMandate(w,'contact',stock,'permit')?'contact':'authority';
  const guide=hidden&&knows(w,'contact',slot,hidden.id)?'contact':null;
  const requires=[req('path',{place:slot,from,to:g.target,edges:path,mobility,permit,known:!!hidden})];
  if(permit)requires.push(req('mandate',{person:holder,resource:stock,verb:'permit'}));
  if(guide)requires.push(req('known-route',{person:guide,place:slot,edge:hidden.id}));
  const remote=permit&&person(w,holder).story.station!==slot;
  const extraChecks=[...edges.map(e=>e.test),...(hidden&&!guide?['route-found']:[])];
  const modes=edges.map(e=>e.mode),label=edges[0].label;
  const detail=[`Vid ${labelOf(g,from)}: ${label}.`,...edges.slice(1).map(e=>`Från ${labelOf(g,e.from)} går det att nå ${labelOf(g,e.to)}.`),permit?`${person(w,holder).name} kan ge tillträde till arbetsplatsen${remote?' via bud':''}; tillstånd är inte ett godkännande av hela åtgärden.`:'',guide?`${person(w,guide).name} känner denna väg.`:hidden?'Undersök var arbetsvägen faktiskt går innan ni använder den.':''].filter(Boolean).join(' ');
  out.push({id:i?'local-route':'main',label,person:permit?holder:guide,requires,time:edges.reduce((n,e)=>n+e.time,0)+(remote?1:0)+(hidden&&!guide?1:0),extraChecks,detail,modes});
 }
 return out;
}
function actionSource(s,a){const {T,K,R,F}=s.ctx;
 if(s.format==='departure')return a.id==='opening'?{way:K.action,check:K.proof,success:K.good,failure:K.bad}:{way:R.test,check:R.proof,success:R.bridge??R.proof,failure:'Färdleden eller den lokala uppgörelsen är ännu inte styrkt. '+R.cost};
 if(s.format==='protector'){
  if(a.id==='opening')return {way:T.action,check:T.clue,success:T.success,failure:T.failure};
  if(a.id==='reserve'||a.id==='rights')return {way:R.test,check:R.asset,success:R.success??R.cost,failure:'Ingen utlämning eller rättighetsändring utan belägg och samtycke. '+R.cost};
  if(a.id==='direct')return {way:K.direct,check:K.directCheck,success:K.directResult,failure:K.directFailure};
  if(a.id==='alternative')return {way:F.offer,check:F.check,success:F.result,failure:F.failure};
  return {way:F.check,check:F.offer,success:'Samordningen är faktiskt kontrollerad. Ingen härd förnyas automatiskt.',failure:'Samordningen saknar kvittens; avbryt eller försök på nytt.'};
 }
 const t=a.id==='opening'?T:a.id==='other'?s.ctx.other:null;
 if(a.fn==='signal'||a.fn==='access')return {way:t?.ways??(a.fn==='signal'?s.safeChannel:'Frigör en frivillig, avskärmad väg.'),check:t?.clue??s.claim,success:t?.success??(a.fn==='signal'?'Mottagaren har kvitterat beskedet.':'Frivilliga har nått en avskild plats.'),failure:t?.failure??'Pröva en säker alternativ väg utan att utsätta nya personer.'};
 const knowledge=a.id==='apply-investigation'?K:s.ctx.otherKnowledge;
 return {way:knowledge?.proposal??(a.fn==='interrupt-trigger'?`Byt ${s.trigger} mot ${s.safeChannel}.`:`Hindra överföring av ${s.carrier}.`),check:knowledge?.factText??s.hiddenFact,success:knowledge?.finalSuccess??'Endast den faktiskt avbrutna delen av förloppet är säkrad.',failure:'Avbryt om någon ny riskerar att utsättas. Inget botemedel är visat.'};
}
function body(s,w,a,slot,route){
 const fn=a.fn,local=actionSource(s,a),stock=resource(w,slot==='middle'?'middle.stock':'opening.stock'),owner=slot==='opening'&&hasMandate(w,'contact',stock.id,'transfer')?'contact':stock.owner,who=person(w,owner).name,expert=person(w,'expert').name;
 const obs=a.requirements.slice(),requirements=[...route.requires],costs={time:route.time,stock:[]},effects=[],pieces=[route.detail];
 const stockUse=(amount,kind)=>{requirements.push(req('stock',{id:stock.id,amount}),req('mandate',{person:owner,resource:stock.id,verb:'transfer'}));costs.stock.push({id:stock.id,amount});effects.push({kind,id:stock.id,amount});};
 let consequence=local.success,fail=local.failure;
 switch(fn){
 case 'signal':{const signal=item(w,'signal');requirements.push(req('item',{slot:'signal',function:'signal'}));pieces.push(local.way,`${signal.name}: ${signal.limits}`);effects.push({kind:'signal',id:a.id});break;}
 case 'access':{const g=place(w,slot).geography,bypass=s.format==='departure'&&slot==='middle'&&s.ctx.r.id==='bypass',target=`${slot}.${bypass?'destination':'shelter'}`,path=paths(g,g.target,target,{mobility:'foot',roadVerified:bypass})[0],amount=1;
  invariant(path,'Färdväg eller säker viloplats saknas');const crossing=path.map(id=>g.edges.find(e=>e.id===id));requirements.push(req('capacity',{place:slot,room:target,amount}),req('path',{place:slot,from:g.target,to:target,edges:path,mobility:'foot',permit:false,known:false,roadVerified:bypass}));obs.push(...crossing.map(e=>e.test));costs.time+=crossing.reduce((n,e)=>n+e.time,0);pieces.push(bypass?`${local.way}. ${s.roadPrice}. ${crossing[0].label}; börja med provlast och kontrollera mottagandet.`:`${local.way} Kontrollera att ${labelOf(g,target)} har fri utgång och avskärmning. Ingen tvingas dit.`);
  consequence=bypass?'En prövad färd och mottagande på andra sidan har faktiskt genomförts för ett första ekipage; resten är fortfarande kvar. '+s.roadClaim:local.success;effects.push({kind:'move',place:slot,room:target,amount,mode:crossing[0].mode});break;}
 case 'allocate':case 'reserve-return':case 'renegotiate':{stockUse(stock.maximum,operations[fn]);pieces.push(local.way,`Pröva ${stock.label}. ${who} kan godkänna den avgränsade ändringen; kontrollera ${s.ctx.K.measure}.`);if(fn==='reserve-return')obs.push('return-verified');break;}
 case 'loan':{const amount=Math.min(2,stock.maximum);stockUse(amount,'loan');pieces.push(local.way,`${stock.available} ${stock.unit}; minst ${stock.minimum} måste stanna, inklusive eventuell buffert. ${who} kan godkänna ${amount} ${stock.unit} om de bofasta samtycker. ${s.roadPrice??s.ctx.R.cost}`);consequence=`${amount} ${stock.unit} lämnas faktiskt ut mot avtalad återgäldning. ${stock.available-amount} stannar hos ägaren.`;break;}
 case 'witness':{requirements.push(req('item',{slot:'record',function:'record'}));const g=place(w,slot).geography,path=paths(g,g.target,`${slot}.evidence`,{permit:true})[0];requirements.push(req('mandate',{person:'expert',resource:'middle.stock',verb:'permit'}),req('path',{place:slot,from:g.target,to:`${slot}.evidence`,edges:path,permit:true}));obs.push('independent-evidence');pieces.push(`${expert}: ${item(w,'record').name}. ${local.way}. ${local.check}.`);effects.push({kind:'witness',id:a.id});consequence='En styrkt rätt kan läggas fram inför dem som fattar beslutet. Ingen rättighet överlåts automatiskt.';break;}
 case 'mitigate':pieces.push(local.way,local.check,`Pris: ${s.ctx.T.cost}`);requirements.push(req('mandate',{person:owner,resource:stock.id,verb:'permit'}));effects.push({kind:'mitigate',id:a.id});break;
 case 'interrupt-trigger':case 'interrupt-transmission':pieces.push(local.way,'Kontrollera med den redan drabbades samtycke och utan att någon ny utsätts. Skilj utlösare, överföring och kvarstående tillstånd.');effects.push({kind:operations[fn],id:a.id});break;
 case 'solve':{requirements.push(req('resolution-open'));const alt=a.id==='alternative';if(alt)requirements.push(req('item',{slot:'method',function:'method'}),req('method-compatible'));pieces.push(local.way,local.check,alt?`Arbetsredskap: ${item(w,'method').name}. Pris: ${s.finalPrice}`:'');effects.push({kind:'solve',id:a.id});break;}
 default:throw Error('Okänd handlingsfunktion '+fn);}
 return {id:`${a.id}/${route.id}`,actionId:a.id,fn,operation:operations[fn],slot,label:route.label,person:route.person??(['allocate','reserve-return','renegotiate','loan','mitigate'].includes(fn)?owner:null),routeModes:route.modes,requirements,checks:[...new Set([...obs,...route.extraChecks])],costs,effects,approach:route.detail,description:pieces.filter(Boolean).join(' '),success:consequence||'Kontrollera resultatet innan något annat antas.',failure:fail||'Åtgärden är inte säkrad.',dependsOn:a.dependsOn.slice()};
}
export function compileStrategies(s,w){const all=[];
 for(const a of s.plan.actions){const slot=siteFor(s,a);const mobility=a.fn==='allocate'&&['keld','vindex'].includes(s.story)||a.fn==='loan'?'stretcher':'foot';
  // Final decisions are independent of previous travel. A new encounter can begin
  // at the actual decision point; earlier arrivals are not prerequisites.
  const routes=slot==='finale'?[{id:'decision',label:'Pröva vid själva avgörandet',person:'authority',requires:[],time:1,extraChecks:[],detail:'',modes:[]}]:accessRoutes(w,slot,mobility);
  for(const route of routes)all.push(body(s,w,a,slot,route));}
 invariant(s.plan.actions.every(a=>all.some(r=>r.actionId===a.id)),'Handlingsfunktion saknar möjlig väg');
 if(s.format!=='protector'){const local=s.original.v20.adventure[2]['gm-support'];all.push({id:'final-decision/council',actionId:'final-decision',fn:'renegotiate',operation:'civic-agreement',slot:'finale',label:'Förhandla om den nya ordningen',person:'authority',routeModes:[],requirements:[req('mandate',{person:'authority',resource:'opening.stock',verb:'permit'})],checks:['terms-understood','voluntary-agreement','access-secured'],costs:{time:1,stock:[]},effects:[{kind:'agreement',id:'final-decision'}],approach:'',description:local['possible-paths'],success:local['success-consequences'],failure:local['failure-consequences'],dependsOn:[]});}return all;
}

export function initialState(w){return {clock:0,stock:Object.fromEntries(w.resources.map(r=>[r.id,r.available])),fulfilled:[],effects:[],occupancy:{},loans:[],agreements:[],findings:{},...(w.travel?{cargo:{slot:w.travel.cargo,place:w.travel.start,status:'pending'}}:{})};}
function reqOk(w,source,state,q){switch(q.kind){
 case 'mandate':return hasMandate(w,q.person,q.resource,q.verb);
 case 'known-route':return knows(w,q.person,q.place,q.edge);
 case 'path':{const g=place(w,q.place).geography;return paths(g,q.from,q.to,q).some(p=>JSON.stringify(p)===JSON.stringify(q.edges));}
 case 'capacity':{const room=place(w,q.place).geography.rooms.find(r=>r.id===q.room);return room&&room.freeExit&&room.capacity-(state.occupancy[q.room]??0)>=q.amount;}
 case 'stock':{const s=resource(w,q.id);return s.transferable&&state.stock[q.id]-s.minimum>=q.amount&&s.available-state.stock[q.id]+q.amount<=s.maximum;}
 case 'item':{const i=item(w,q.slot);return i?.kind==='story'&&i.function===q.function&&i.effects.length>0;}
 case 'commitment-capacity':{const s=resource(w,q.id);return s.kind==='commitment'&&state.stock[q.id]-s.minimum>=q.amount&&s.maximum>=q.amount;}
 case 'cargo-pending':return state.cargo?.status==='pending';
 case 'journey-route':return state.cargo?.status==='pending'&&state.cargo.slot===q.cargo&&w.travel?.routes.some(r=>r.id===q.id&&r.from===q.from&&r.to===q.to&&w.places.some(p=>p.slot===r.via));
 case 'knowledge-supported':{const k=source.plan?.knowledge?.find(x=>x.id===q.id);return !!k&&baseEngine.resolveKnowledge(k,state.findings[q.id]??[]).status==='supported';}
 case 'item-effect':{const i=item(w,q.slot);return i?.effects.some(e=>e.type===q.type&&e[q.key]===q.value)??false;}
 case 'resolution-open':return !state.effects.some(e=>e.kind==='solve');
 case 'method-compatible':return source.causeRequires.every(x=>mechanismCapabilities(w.mechanism).includes(x));
 default:throw Error('Okänt handlingsvillkor '+q.kind);}}
export function evaluateStrategy(w,source,state,r,observations={}){
 invariant(Object.keys(observations).every(k=>r.checks.includes(k)&&typeof observations[k]==='boolean'),'Ogiltiga observationer');
 const blocked=r.requirements.filter(q=>!reqOk(w,source,state,q));const missing=r.checks.filter(k=>observations[k]!==true),counter=r.checks.filter(k=>observations[k]===false),deps=r.dependsOn.filter(id=>!state.fulfilled.includes(id));
 if(state.fulfilled.includes(r.actionId))return {status:'already-fulfilled',blocked,missing,counter,deps};
 return {status:blocked.length||deps.length||counter.length?'blocked':missing.length?'provisional':'verified',blocked,missing,counter,deps};
}
export function applyStrategy(w,source,state,r,observations={},attempt=false){
 const result=evaluateStrategy(w,source,state,r,observations),next=clone(state);
 if(result.status!=='verified'){if(attempt&&result.status!=='already-fulfilled')next.clock+=r.costs.time;return {state:next,result};}
 next.clock+=r.costs.time;for(const x of r.costs.stock)next.stock[x.id]-=x.amount;
 for(const effect of r.effects){if(effect.kind==='move')next.occupancy[effect.room]=(next.occupancy[effect.room]??0)+effect.amount;if(effect.kind==='loan')next.loans.push(effect);if(effect.kind==='agreement')next.agreements.push(effect);if(effect.kind==='cargo-location')next.cargo={slot:effect.id,place:effect.place,status:'resolved',route:effect.route};next.effects.push({...effect,action:r.actionId});}
 next.fulfilled.push(r.actionId);return {state:next,result};
}
// Names and prose are excluded. Compare actual routes, costs, requirements and effects.
export function strategySignature(routes){return routes.map(({fn,slot,operation,routeModes,requirements,checks,costs,effects,dependsOn})=>({fn,slot,operation,routeModes,requirements,checks,costs,effects,dependsOn}));}
