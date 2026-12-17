import {PlaceEngine} from '../place-engine.js';
import {nameFormsFor} from '../names.js';
import {generateNPC} from '../npc-generator/index.js';
import {generateFunctionalItem,validStoryItem} from '../items.js';
import {createGeography,validateGeography,paths,independentEntrances,describeGeography} from '../functional-geography.js';
export {validateGeography,paths,independentEntrances};
export const WORLD_SCHEMA='aventyrsbordet.optimal.world/0.2.0';
export const invariant=(test,message)=>{if(!test)throw Error(message);};
export const clone=value=>JSON.parse(JSON.stringify(value));
export const hash=seed=>{let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
export const picker=seed=>{let h=hash(seed);return list=>{invariant(list.length,'Tomt val');h=(h+0x6d2b79f5)|0;let t=Math.imul(h^h>>>15,1|h);t^=t+Math.imul(t^t>>>7,61|t);return list[((t^t>>>14)>>>0)%list.length];};};
export const genitive=name=>/[sxz]$/iu.test(name)?name:name+'s';

export function protectorMechanism(source){
 if(source.story==='rorkrona')return source.methodId==='regulate'?{kind:'ebb-gate',outlet:'sea',link:'intact',freshwater:'retained',control:{sleeve:true,reserveRule:true,tide:'ebb'}}:{kind:'flodarm',outlet:'sea',link:'intact',freshwater:'retained',control:{bank:true,affectedFarms:3,trialChannel:true}};
 return source.methodId==='regulate'?{kind:'oath',hearths:7,fuel:'ordinary-wood',independent:true,renewable:true,borderEmbers:0,control:{synchronized:true,releaseOath:true}}:{kind:'hearthstones',hearths:7,fuel:'ordinary-coal',independent:true,renewable:true,borderEmbers:0,control:{stamp:true,trialKiln:true,firings:1}};
}
export function mechanismCapabilities(m){if(!m)return [];const out=[];if(m.outlet==='sea'&&(m.kind==='ebb-gate'&&m.control.sleeve&&m.control.reserveRule&&m.control.tide==='ebb'||m.kind==='flodarm'&&m.control.bank&&m.control.trialChannel&&m.control.affectedFarms===3))out.push('sea-return');if(m.link==='intact')out.push('link-kept');if(m.freshwater==='retained')out.push('freshwater-retained');if(m.hearths===7&&m.renewable&&m.independent&&(m.kind==='oath'&&m.control.synchronized&&m.control.releaseOath&&m.fuel==='ordinary-wood'||m.kind==='hearthstones'&&m.control.stamp&&m.control.trialKiln&&m.control.firings===1&&m.fuel==='ordinary-coal'))out.push('renewable-fire','independent-hearthstone');if(m.borderEmbers===0)out.push('no-border-embers');return out;}
export const layouts=Object.freeze({court:{label:'Smal lokal väg'},service:{label:'Bred arbetsväg'}});
export const personProfiles=Object.freeze({keeper:{label:'Lokalt delegerat mandat'},guide:{label:'Lokalkunnig vägvisare'}});
// This is the reference-world content bank, not a physical generator. It specifies
// which reusable environments the authored sites can actually support.
const openingDomains={keld:'lift',salo:'quay',vindex:'caravan',rorkrona:'sluice',asktronen:'hearth',lyrhamn:'quietHarbor',mahr:'shadeOasis'};
const bypassDomains={keld:'rail',salo:'channel',vindex:'pasture'};
const localRoles={
 keld:['hisslagets ombud','spårkunnig bergsarbetare','myntrådets ombud'],
 salo:['lastlagets ombud','roddkunnig lotslärling','rederiets ombud'],
 vindex:['vagnlagets ombud','stigkunnig herde','hästgillets ombud'],
 rorkrona:['vallagets ombud','vallens mätare','vallrådets ordförande'],
 asktronen:['arbetslagets ombud','bränslekunnig hantverkare','kröningsrådets ordförande'],
 lyrhamn:['bryggvärd','lotsbåtens roddare','signalrådets ombud'],
 mahr:['lastlagets ombud','skuggvägens vägvisare','källrådets ombud']
};
const namesByRole={keld:'Yrsa',salo:'Disa',vindex:'Oda',lyrhamn:'Jara',mahr:'Samit'};
const loanStock={keld:[12,6,4,'korgar kol'],salo:[12,8,4,'torkrader fisk'],vindex:[18,9,9,'tunnor vatten'],rorkrona:[12,6,4,'kornlådor'],asktronen:[18,10,5,'vedlass']};
function domainFor(s,slot){const r=s.ctx.r?.id;if(slot==='opening')return s.story==='asktronen'&&s.ctx.t.id==='advance'?'quay':openingDomains[s.story];
 if(slot==='middle'){if(s.format==='departure'&&r==='bypass')return bypassDomains[s.story];if(r==='loan')return ({keld:'coalStore',salo:'fishRacks',vindex:'cisternStore',rorkrona:'grainStore',asktronen:'timberYard'})[s.story];if(r==='witness')return ({keld:'tollVault',salo:'coastalHouse',vindex:'stoneRing',rorkrona:'councilYard',asktronen:'hearth'})[s.story];if(s.story==='rorkrona')return 'sluice';if(s.story==='asktronen')return 'hearth';return s.story==='lyrhamn'||s.ctx.k.id==='records'?'archive':'screenedWorkshop';}
 return ({keld:s.ctx.f?.id==='compact'?'crossroad':'spring',salo:'coastLanding',vindex:s.ctx.f?.id==='compact'?'campCircle':'pasture',rorkrona:'sluice',asktronen:'hearth',lyrhamn:'councilYard',mahr:'councilYard'})[s.story];}
// Binding authored actor names uses the structured source role, never prose search.
function splitRole(text){const words=String(text).trim().split(/\s+/),last=words.at(-1);return words.length>1&&/^\p{Lu}/u.test(last)?{fixedName:last,label:words.slice(0,-1).join(' ')}:{label:String(text)};}
const requirement=(id,kind,subject,args={},level='required')=>({id,kind,subject,level,args});
function requirementsFor(s){const out=[requirement('local-access','approach','opening'),requirement('unassisted-access','accessible-alternative','opening',{},'preferred'),requirement('decision-mandate','mandate','people',{resource:'opening.stock'}),requirement('local-evidence','knowledge','people',{kind:'evidence',place:'middle'})];
 if(s.format==='transmission')out.push(requirement('voluntary-refuge','refuge','opening',{privacy:s.story==='lyrhamn'?'quiet':'screened',capacity:1}),requirement('signal','item','items',{function:'signal'}));
 if(s.format==='departure'&&s.ctx.r.id==='bypass')out.push(requirement('real-crossing','crossing','middle'));
 if(s.ctx.r?.id==='loan')out.push(requirement('limited-loan','stock','middle.stock',{amount:1}));
 if(s.plan.actions.some(a=>a.fn==='witness'))out.push(requirement('witness-material','item','items',{function:'record'}));
 if(s.format==='protector'){out.push(requirement('method-tool','item','items',{function:'method'}),requirement('mechanism','mechanism','world',{capabilities:s.causeRequires}));if(s.plan.actions.some(a=>a.fn==='signal'))out.push(requirement('signal','item','items',{function:'signal'}));}return out;
}
export function assessRequirement(world,q){const p=world.places.find(p=>p.slot===q.subject),g=p?.geography;
 switch(q.kind){case 'approach':return g&&independentEntrances(g)?g.entrances:[];case 'refuge':return (g?.rooms??[]).filter(r=>r[q.args.privacy]&&r.freeExit&&r.capacity>=q.args.capacity&&paths(g,g.target,r.id,{mobility:'foot'}).length).map(r=>r.id);
 case 'accessible-alternative':return g?.entrances.slice(1).filter(id=>paths(g,id,g.target,{mobility:'stretcher',permit:true,known:true}).length)??[];
 case 'crossing':return g?.edges.filter(e=>e.condition==='road-verified'&&paths(g,g.target,e.to,{roadVerified:true}).length).map(e=>e.id)??[];
 case 'mandate':return world.people.filter(n=>n.story.mandates.some(m=>m.resource===q.args.resource&&m.verbs.includes(q.args.verb??'permit'))).map(n=>n.slot);
 case 'knowledge':return world.people.filter(n=>n.story.knowledge.some(k=>k.kind===q.args.kind&&k.place===q.args.place&&k.references.length)).map(n=>n.slot);
 case 'item':return world.items.filter(i=>validStoryItem(i)&&i.function===q.args.function).map(i=>i.slot);
 case 'stock':{const s=world.resources.find(r=>r.id===q.subject);return s&&s.available-s.minimum>=q.args.amount&&s.transferable&&s.maximum>=q.args.amount?[s.id]:[];}
 case 'mechanism':return q.args.capabilities.every(c=>mechanismCapabilities(world.mechanism).includes(c))?q.args.capabilities:[];
 default:throw Error('Okänd kravtyp '+q.kind);}}
export function validateWorld(world){
 invariant(world.schema===WORLD_SCHEMA,'Fel världskontrakt');const all=[...world.people,...world.places,...world.items];invariant(new Set(all.map(x=>x.slot)).size===all.length,'Dubblerad slot');
 const people=new Set(world.people.map(x=>x.slot)),resources=new Set(world.resources.map(x=>x.id)),places=new Map(world.places.map(x=>[x.slot,x]));
 for(const p of world.places){validateGeography(p.geography);invariant(p.name&&p.description,'Tom platsbeskrivning');for(const r of p.geography.rooms)invariant(!r.guard||people.has(r.guard),'Vakt saknas');for(const e of p.geography.edges)invariant(!e.gate||people.has(e.gate),'Okänt mandat till passage');}
 for(const n of world.people){invariant(n.name&&n.rules&&n.story&&places.has(n.story.station)&&n.functional,'NPC saknar statblock eller faktisk funktion');for(const m of n.story.mandates)invariant(resources.has(m.resource)&&m.verbs.length,'Mandat utan resurs');for(const k of n.story.knowledge){const g=places.get(k.place)?.geography;invariant(g&&k.references.every(id=>g.edges.some(e=>e.id===id)||g.rooms.some(r=>r.id===id)||world.items.some(i=>i.slot===id)),'Kunskap hänvisar inte till världen');}}
 for(const r of world.resources)invariant(people.has(r.owner)&&places.has(r.place)&&Number.isInteger(r.available)&&Number.isInteger(r.minimum)&&r.available>=r.minimum&&r.minimum>=0&&r.maximum<=r.available-r.minimum,'Fel resurs eller ägare');
 for(const i of world.items)invariant(people.has(i.owner)&&validStoryItem(i),'Ogiltigt föremål');
 const report=world.requirements.map(q=>({...q,evidence:assessRequirement(world,q)}));invariant(report.every(q=>q.level!=='required'||q.evidence.length),'Inkompatibel värld: '+report.filter(q=>q.level==='required'&&!q.evidence.length).map(q=>q.id).join(', '));return report;
}
function openingAllocation(s){if(s.format!=='departure')return {unit:'arbetsuppgift',available:1,minimum:0,maximum:1,label:'lokalt mandat (inte ett varulager)',kind:'authorization'};
 const k=s.ctx.k.id;if(k==='return'&&s.story==='vindex')return {label:'efterryttarnas märkta läglar',unit:'läglar',available:9,minimum:0,maximum:9,kind:'trial'};
 const labels={priority:{keld:'en bädd i stället för fyra tackor',salo:'omfördelning av ballast åt en grupp barn',vindex:'en bårplats genom omlastning'},return:{keld:'ett obemannat provlyft och en reserverad korg',salo:'tjänstebåten för fyrvakterna'},debt:{keld:'fri hissplats för en familj',salo:'fri färjeplats för en familj',vindex:'vatten utan ägarbyte för ett djur'}};
 return {label:labels[k]?.[s.story]??s.resource,unit:'avgränsad insats',available:1,minimum:0,maximum:1,kind:'trial'};}
function evidenceFor(s){const {K,R,w}=s.ctx;if(s.format==='departure')return R.proof;if(s.format==='protector')return R.test??K.proof;if(s.format==='transmission')return K.clues;return '';}
function dialogueFor(s,role,person,places){
 const {K,R,F,w}=s.ctx;
 if(role.slot==='contact'){
  const side=places[0].geography.edges.find(e=>e.id==='opening.approach');
  if(person==='guide')return `Jag känner en annan väg: ${side.label}. Men vi får pröva om den håller innan vi skickar fram folk.`;
  return ({keld:'Jag kan tala för hisslaget. Visa mig vad korgarna faktiskt tål.',salo:'Jag får tala för lastlaget, inte lova en färja som redan är full.',vindex:'Vagnarna hör till släkterna. Jag kan kalla fram dem som bestämmer över lasten.',rorkrona:'Jag kan samla arbetslaget vid vallen. Visa vilken insats ni vill pröva.',asktronen:'Jag kan tala med dem som sköter lasten och värmen, men ingen glöd räcker i evighet.',lyrhamn:'Jag kan ordna tillträde åt dem som vill vila. Ingen ska behöva stanna mot sin vilja.',mahr:'Jag kan få lastlaget att hjälpa till. Vi får inte leda någon förbi ännu en spegel.'})[s.story];
 }
 if(role.slot==='expert')return s.format==='departure'?(R.ask??`Vill ni hjälpa oss att ${R.test}?`):s.format==='protector'?(R.ask??'Vi måste pröva uppgifterna innan vi råder någon att handla.'):(s.story==='lyrhamn'?'Han bär redan visan. Ingen ny får höra den när vi prövar.':'Vi måste kunna se handen utan att se figuren. Han avgör själv när vi slutar.');
 if(role.slot==='method-speaker')return s.story==='rorkrona'?'Det måste finnas en väg för havsvattnet utan att vi offrar källan.':'Den nya elden måste kunna leva vidare utan glöden från gränsvärnen.';
 if(role.slot==='authority')return ({keld:'Vem ska få vintervärme när de sista verkstäderna kommer fram?',salo:'Vilka får använda stranden när den sista färjan kommer?',vindex:'Vem har rätt till vatten när även de sista hjordarna nått fram?',rorkrona:'Vems förråd försvinner om vi öppnar luckan?',asktronen:'Vilka härdar ska bära vintern, och vem vakar över dem?',lyrhamn:'Alla hamnar måste förstå signalen och kunna varna för brand.',mahr:'Även den minsta sandposten behöver veta var vattnet finns.'})[s.story];
 return s.format==='departure'?K.voice:'Vem bär priset om vi väljer fel?';
}
function makeItem(s,slot,owner,name,appearance,history,limits,effects){const functionalProfile=slot==='record'||slot.startsWith('evidence-')?(s.knowledgeMode==='observe'?'measurement':'ledger'):undefined;return generateFunctionalItem({slot,owner,name,appearance,history,limits,function:slot,require:effects,functionalProfile});}
export function constructWorld(s,{layout,person,seed}){
 invariant(Object.hasOwn(layouts,layout)&&Object.hasOwn(personProfiles,person),'Okänt omval');const spec=s.setting,{ctx}=s,variant=layout==='service'?1:0,choose=key=>picker(seed+'|'+s.code+'|'+key);
 const required=requirementsFor(s);const places=[],people=[],items=[],used=[];const [keeper,guide,authorityLabel]=localRoles[s.story];const native='PlaceEngine 0.4 / NPC-generator 0.12 / föremål 1.1';
 for(const [idx,slot] of ['opening','middle','finale'].entries()){
  const profile=s.sites[slot],anchor=profile.label,domain=domainFor(s,slot),functional={id:slot,domain,variant:slot==='opening'?variant:(slot==='middle'?(variant+1)%2:variant),guard:slot==='middle'?'expert':'authority',refuge:slot==='opening'&&s.format==='transmission',privacy:s.story==='lyrhamn'?'quiet':s.story==='mahr'?'screened':null,crossing:slot==='middle'&&s.format==='departure'&&ctx.r.id==='bypass',evidence:slot==='middle'?evidenceFor(s):null,requirements:[{kind:'independent-entrances'},...(slot==='middle'?[{kind:'guarded-area'}]:[]),...(slot==='opening'&&s.format==='transmission'?[{kind:'refuge',privacy:s.story==='lyrhamn'?'quiet':'screened',capacity:1}]:[]),...(slot==='middle'&&s.format==='departure'&&ctx.r.id==='bypass'?[{kind:'crossing'}]:[])]};
  // Preserve the actual named site. Its generator constructs only local extensions;
  // no invented route creates extra ferry seats, lift cages, water or magical power.
  const engine=PlaceEngine.create(seed+'|'+s.code+'|'+slot,{type:profile.type,size:2,setting:spec.setting,nameStyle:spec.nameStyle,nameKind:profile.nameKind,fixedName:anchor,use:profile.use,functional,excludeNames:used.slice(),pick:choose('place|'+slot)}),root=engine.root;used.push(root.name);
  const businesses=profile.type==='site'?[]:[{...root,operations:engine.operations(root),staff:[]}];
  places.push({slot,name:root.name,kind:'Äventyrsplats',description:root.description,use:root.use,geography:root.geography,hiddenFacts:root.hiddenFacts,affordances:root.affordances,placeContext:{type:root.type,setting:root.setting,size:root.size,population:root.population,businesses},businesses});
 }
 const refs=places[0].geography.edges.filter(e=>e.id==='opening.approach').map(e=>e.id),resources=[{id:'opening.stock',place:'opening',owner:'authority',...openingAllocation(s),transferable:true}];
 const loan=ctx.r?.id==='loan'?loanStock[s.story]:null;resources.push(loan?{id:'middle.stock',place:'middle',owner:'expert',label:ctx.R.asset??loan[3],unit:loan[3],available:loan[0],minimum:loan[1]+(loan[0]-loan[1]-loan[2]),protectedMinimum:loan[1],maximum:loan[2],transferable:true,kind:'loan'}:{id:'middle.stock',place:'middle',owner:'expert',label:'lokal rätt till undersökning',unit:'undersökning',available:1,minimum:0,maximum:1,transferable:false,kind:'authorization'});
 const roles=[];const add=(slot,label,station,opts={})=>roles.push({slot,label,station,mandates:[],knowledge:[],goal:'hjälpa de berörda utan att dölja priset',secret:'Inget villkor är uppfyllt förrän det faktiskt kontrollerats.',...opts});
 const mandate=(resource,verbs)=>({resource,verbs});const routeKnowledge={kind:'route',place:'opening',references:refs};
 add('contact',person==='keeper'?keeper:guide,'opening',{goal:person==='keeper'?'låta de berörda nå ett rättvist beslut inom det lokala mandatet':'hjälpa arbetslaget att nå rätt arbetsplats utan att lova resurser som inte finns',secret:person==='keeper'?'Har ett avgränsat förhandlingsmandat, inte rätt att kringgå säkerhetskraven.':'Känner den alternativa arbetsvägen men får inte överlåta andras egendom.',mandates:person==='keeper'?[mandate('opening.stock',['permit','transfer'])]:[],knowledge:person==='guide'?[routeKnowledge]:[]});
 add('authority',authorityLabel,'finale',{goal:'få en uppgörelse som kan genomföras även för dem som ännu inte kommit fram',mandates:[mandate('opening.stock',['permit','transfer']),mandate('middle.stock',['permit'])],secret:s.format==='departure'?ctx.K.fact:s.format==='protector'?s.finalPrice:s.claim});
 const expertRole=s.format==='transmission'?{fixedName:namesByRole[s.story],label:s.story==='lyrhamn'?'lotsvakt':'färgare'}:splitRole(ctx.R.speaker??s.expertRole);
 add('expert',expertRole.label,'middle',{fixedName:expertRole.fixedName,goal:s.expertGoal,secret:s.hiddenFact,mandates:[mandate('middle.stock',['permit',...(loan?['transfer']:[])])],knowledge:[{kind:'evidence',place:'middle',references:['middle.evidence','record']}]});
 if(s.format==='departure'){const affected=splitRole(ctx.K.person),localGuide=splitRole(ctx.w.guide);add('affected',affected.label,'opening',{fixedName:affected.fixedName,goal:ctx.K.mandate,secret:ctx.K.proof,line:ctx.K.voice});add('local-guide',localGuide.label,'opening',{fixedName:localGuide.fixedName,goal:'hjälpa dem som väntar att pröva den verkliga färdvägen',secret:ctx.K.proof});}
 if(s.format==='protector'){const speaker=ctx.F.speaker;if(speaker&&speaker!==expertRole.fixedName)add('method-speaker','metodkunnig hantverkare','finale',{fixedName:speaker,goal:'pröva den nya utvägen utan att upprepa den gamla skadan',secret:ctx.F.price});}
 const reservedNames=roles.map(r=>r.fixedName).filter(Boolean);
 for(const role of roles){const f={station:role.station,mandates:role.mandates,knowledge:role.knowledge,goals:[role.goal],loyalty:role.slot==='expert'?'de berörda vittnena':'de berörda och det egna arbetslaget',limits:role.secret,relations:[{to:role.slot==='authority'?'contact':'authority',kind:role.slot==='authority'?'delegates':'consults'}]};
  const n=generateNPC({id:'optimal:'+role.slot,seed:seed+'|'+s.code+'|'+role.slot,ancestry:spec.ancestry,nameStyle:spec.nameStyle,excludeNames:[...used,...reservedNames.filter(name=>name!==role.fixedName)],fixedName:role.fixedName??null,catalog:[{id:'functional-'+role.slot,name:role.label,goal:role.goal,goalVariants:[role.goal],tags:['kontakt',role.slot==='expert'?'expert':'commoner'],secrets:[role.secret]}],professionId:'functional-'+role.slot,functional:f,line:role.line??dialogueFor(s,role,person,places)});
  used.push(n.name);people.push({...n,slot:role.slot,generatedRole:role.label,naming:nameFormsFor(n.name,role.label),story:n.functional});}
 const recordName=s.format==='departure'?(ctx.r.id==='witness'?ctx.R.asset:ctx.r.id==='loan'?'lagrets räkneunderlag':'färdledens provunderlag'):s.format==='protector'?(ctx.r.id==='witness'?ctx.R.asset:ctx.r.id==='loan'?'lagrets och rådets räkenskaper':'provets kontrollunderlag'):(ctx.k.id==='records'?(s.story==='lyrhamn'?'lotsarnas anteckningar':'karavanskrivarnas anteckningar'):(s.story==='lyrhamn'?'skiffertavlan för klockprovet':'den matta tavlan för ljusprovet'));
 items.push(makeItem(s,'record','expert',recordName,evidenceFor(s),`Hör till den valda undersökningen vid ${places[1].name}.`,'Ett belägg måste prövas oberoende; ingen lösning följer automatiskt av innehavet.',[{type:'provide-evidence',fact:s.plan.knowledge[0].factId}]));
 for(const [i,k] of s.plan.knowledge.slice(1).entries())items.push(makeItem(s,'evidence-'+(i+2),'expert',s.story==='lyrhamn'?'Kontrollanteckningar om klockslag':s.story==='mahr'?'Avskärmade provanteckningar':'Det lokala kontrollunderlaget',k.fact??k.proposal,'En självständig undersökning, skild från huvudbelägget.','Båda prövningarna måste göras; innehavet är inget bevis.',[{type:'provide-evidence',fact:k.factId}]));
 if(s.plan.actions.some(a=>a.fn==='signal')){const name=s.story==='lyrhamn'?'Flaggboken och signalflaggorna':s.story==='mahr'?'Vattenlistan och de matta dukarna':'Sju härdars tidstecken';items.push(makeItem(s,'signal','authority',name,s.signalAppearance,'Hör till den lokala samordningen.','Mottagaren måste förstå och kvittera utan att någon ny utsätts.',[{type:'send-signal',channel:s.signalChannel}]));}
 if(s.format==='protector'){const name=s.story==='rorkrona'?(s.methodId==='regulate'?'Reglerverkets järnhylsa':'Flodarmens mätstavar'):(s.methodId==='regulate'?'De sju edslyktorna':'Drottningens brännstämpel');items.push(makeItem(s,'method','authority',name,s.methodAppearance,ctx.F.offer,'Pröva metodens verkliga villkor. Äventyrsegen funktion, ingen officiell regelprofil.',[{type:'enable-method',method:s.methodId}]));}
 const world={schema:WORLD_SCHEMA,provider:native,places,people,items,resources,mechanism:s.format==='protector'?protectorMechanism(s):null,requirements:required,relations:s.plan.graph,selection:{layout,person,seed}};world.requirementReport=validateWorld(world);return world;
}
