import {compileAdventure} from './adventure-edition6.js';
import {compileComposition,fillTemplate} from './composition-engine.js';
import {blueprintNarrative,formatPart} from './blueprint-narrative.js';
import {blueprintPlanEligibility,blueprintThreatPreview} from './blueprint-engine.js';
import {compositionPlanEligibility} from './composition-rules.js';
import {blueprintReading,blueprintRemaining} from './blueprint-view.js';
import {questReading,questRemaining} from './quest-engine.js';
import {compositionReading,compositionRemaining} from './composition-view.js';
import {chooseReview,reviewValues,reviewFingerprint,reviewParts,isReviewedQuest,supportsReview} from './review-rules.js';
export {reviewFingerprint,reviewParts,supportsReview};
const upper=t=>t?t[0].toLocaleUpperCase('sv-SE')+t.slice(1):t;
const join=xs=>xs.filter(Boolean).join(' ');
const action=(id,label,sceneKey,text,requires,effects)=>({id,label,sceneKey,siteKeys:[sceneKey],action:text,requires,effects,requiresCapabilities:[],success:'Den beskrivna handlingen har lyckats. Spela ut följderna på platsen.',cost:'Använd de skador, förluster och löften som faktiskt uppstod under försöket.',setback:'Visa hur fienden eller platsen svarar och låt gruppen pröva en annan väg.'});
function replaceText(value,replacements){
 if(typeof value==='string')return replacements.reduce((text,[from,to])=>from?text.split(from).join(to):text,value);
 if(Array.isArray(value))return value.map(v=>replaceText(v,replacements));
 if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,k==='config'?v:replaceText(v,replacements)]));
 return value;
}
function flag(s,key,value,label){s.initialConditions[key]=value;s.conditionLabels[key]=label;s.effectDescriptions[key]=label;}
function pressure(s,definition){
 s.synthesis.pressure=structuredClone(definition);
 flag(s,'clockRunning',Boolean(definition.steps.length),'Den valda faran kan fortfarande utvecklas');
 s.threat={label:definition.steps.length?'Om ingen ingriper':'Ingen förutbestämd upptrappning',steps:definition.steps.map((text,phase)=>({id:['warning','change','deadline'][phase],actorKey:'opponent',trigger:definition.trigger??'plan',triggerText:definition.triggers?.[phase]??['När de första tecknen visar sig','När faran faktiskt tilltar','När den sista förändringen inträffar'][phase],requires:['clockRunning'],phase,consequence:text})),exposure:{requires:['peopleExposed'],consequence:definition.steps.at(-1)??s.goal}};
}
function reviewRecovery(data,v){
 const s=data.situation,t=v.target,person=t.kind==='person',focus=person?'[witness]':'[object.focus.definite]',old=blueprintNarrative('recovery',v).sections;
 const alternative=t.backupAction?t.backupAction+' Kontrollera att '+t.need+'.':null;
 const p=v.clock.reviewPressure??(v.clock.id==='home'?{environmental:true,deadline:'',steps:['De första tecknen visar sig hemma. '+t.home,'[guide] skickar bud och ber om hjälp. '+t.home,t.home]}:v.clock.id==='rival'?{steps:['Ett annat följe följer samma spår.','Följet når [site.source] och gör anspråk på '+focus+'.','Följet försöker ge sig av med '+focus+'. Gruppen kan följa efter, stoppa det eller hitta en annan väg.']}:v.clock.id==='transfer'?{steps:['[opponent] gör sig redo att lämna [site.source].','Packningen lastas och de resande samlas.','Följet ger sig av med '+focus+'. Spåret går fortfarande att följa, men gruppen måste hinna ikapp.']}: {steps:['[opponent] får bud om att följet tänker bryta upp.','[opponent] packar och förbereder avfärden.','[opponent] lämnar platsen. Den nya vakten känner inte gruppen och vill få överlämningen förklarad.']});
 const opening=(person?'[person.witness.introduction]':'[object.focus.subject]')+' har försvunnit från [site.entry]. '+t.absence+' [person.guide.introduction] ber gruppen hitta '+focus+'.';
 const goal=person?'Hitta [witness] och få hjälp att tyda [object.document.definite].':t.finish;
 const replacements=[[data.hook,opening],[data.situation.goal,goal],[old.start,opening],[old.goal,goal],[old.clock,p.steps.join(' ')]];
 data=replaceText(data,replacements);const x=data.situation;
 data.hook=opening;x.goal=goal;x.cause.origin=opening;x.cause.relief=goal;x.cause.whyNow=p.steps[0]??t.absence;x.cause.alternative=alternative??('En annan möjlig lösning är '+t.backup+'. Den behöver hjälpa dem som faktiskt drabbas.');
 data.title=t.label;
 x.actors[0].goal=t.purpose;x.actors[0].limit='kan visa spåren men behöver hjälp av andra för att följa dem';
 x.actors[1].goal=({trade:'få hjälp med arbetet vid [site.source]',help:'få avlösning så att det sjuka barnet kan vårdas',need:'behålla hjälpen åt dem som behöver den här',authority:'få någon med befogenhet att ta ansvar för överlämningen'})[v.contact.id]??'hitta ett sätt att hjälpa utan att överge dem som behöver det';
 x.actors[2].label=person?'Den som behöver hittas':'Den som känner spåret';
 if(!person){x.actors[2].goal='hjälpa byn att följa spåret';x.actors[2].limit='kan berätta vad som setts men vet inte vad som hänt sedan dess';}
 if(person){x.actors[2].goal='ta sig hem och hjälpa byn att tyda brevet';x.actors[2].knowledge='kan tyda det gamla språket i [object.document.definite]';}
 const plan=id=>x.approaches.find(a=>a.id===id);
 Object.assign(plan('locate'),{label:person?'Hitta den försvunna':'Hitta det som försvunnit',action:'Följ spåren till [site.source] och leta efter '+focus+'.'});
 Object.assign(plan('access'),{label:person?'Ordna så att den försvunna kan följa med':'Få det saknade med er',action:join([v.cause.opening,old.contact])});
 Object.assign(plan('route'),{label:'Säkra hemvägen',action:join([v.place.affordances,['transport','route'].includes(v.complication.id)?old.complication:'','Välj en väg från [site.source] till [site.entry] som de resande och det som ska föras hem klarar.'])});
 Object.assign(plan('return'),{label:person?'Följ den försvunna hem':'För det saknade hem',action:'För '+focus+' tillbaka till [site.entry] längs den säkrade vägen.'});
 Object.assign(plan('restore'),{label:person?'Tyd brevet tillsammans':'Hjälp dem som väntar',action:t.finish});
 Object.assign(plan('alternative'),{label:'Hjälp byn på annat sätt',action:alternative??('Ordna '+t.backup+'. Genomför hjälpen och se att '+t.need+'.')});
 if(t.backupAction)plan('alternative').requires={peopleExposed:true};
 for(const a of x.actors)a.resources=a.resources.replace('[object.records.definite]','egna iakttagelser och kontakter');
 delete x.requirements.objects.records;
 x.conditionLabels.informationKnown='Gruppen har följt ett spår till det som saknas';
 x.conditionLabels.routeReady='Hemvägen fungerar för dem och det som ska föras tillbaka';
 x.focus.subject=focus;x.focus.label=t.label;x.focus.properties=t.behavior;
 for(const site of x.locations){if(site.key==='entry')site.resistance=t.absence;if(site.key==='witness')site.resistance='Den som såg spåren vet inte vad som hände efter att följet försvann.';if(site.key==='control')site.resistance=old.contact;}
 pressure(x,p);data.stakes=t.absence;
 return data;
}
function reviewDefense(data,v){
 const s=data.situation,t=v.target,old=blueprintNarrative('defense',v).sections,context={...t,...v.layout,a_cap:upper(t.a),nearby_cap:upper(v.layout.nearby),demand:v.intent.id==='surrender'?'[witness]':t.demand},f=text=>formatPart(text,context);
 const opening='[person.guide.introduction] har samlat dem som kan försvara [site.source]. [person.opponent.introduction] leder [group.hostile.name] och försöker '+f(v.intent.purpose)+'. '+t.ongoing;
 const goal=t.command;
 data=replaceText(data,[[old.start,opening],[old.goal,goal],['efter gryningen','när de väntande har kommit undan'],['före gryningen','på vägen hit']]);const x=data.situation;
 data.hook=opening;x.goal=goal;x.cause.origin=opening;x.cause.relief=goal;data.stakes=t.damage;
 data.title=t.label;
 x.focus.subject='[site.source]';x.focus.properties=t.damage;
 x.actors[0].goal=t.purpose;x.actors[0].limit=f(v.constraint.fact);
 x.actors[1].goal=f(v.intent.purpose);x.actors[1].limit=f(v.intent.leverage);x.actors[1].next=f(v.method.act);
 if(v.intent.id!=='surrender'){x.actors[2].label='Den som känner försvarsvägarna';x.actors[2].goal='visa var angriparen kan komma in';x.actors[2].limit='kan visa vägarna men kan inte bevaka dem alla';}
 for(const a of x.actors)a.resources=a.resources.replace('[object.records.definite]','egna iakttagelser');delete x.requirements.objects.records;
 flag(x,'defenseComplete',false,'De skyddade har kommit undan eller den skyddade handlingen är genomförd');
 x.conditionLabels.deadlineReached='Den valda upptrappningen har inträffat';x.conditionLabels.deadlineActive='Angriparen kan fortfarande utveckla sitt angrepp';
 x.approaches=x.approaches.filter(p=>p.id!=='alternative');
 x.approaches.push(action('complete-defense','För de skyddade till säkerhet','source',t.holdAction,{defenseComplete:false,functionLost:false},{defenseComplete:true}));
 const keep=x.approaches.find(p=>p.id==='keep-function');Object.assign(keep,{label:'Avsluta försvaret',action:t.holdAction+' Se att de berörda verkligen är utom fara.',requires:{defenseComplete:true,functionLost:false,peopleExposed:true},effects:{peopleExposed:false}});
 const stop=x.approaches.find(p=>p.id==='stop-attack');stop.action=join([f(v.method.response),f(v.intent.leverage)]);
 pressure(x,v.event.reviewPressure??{steps:[v.event.warning,v.event.change,v.event.end].map(f),triggers:['När förtruppen eller de nyanlända syns','När angreppet byter läge','När angriparen utnyttjar förändringen']});
 x.cause.whyNow=f(v.event.warning);return data;
}
function reviewConflict(data,v){
 const x=data.situation,r=v.resource,old=blueprintNarrative('conflict',v).sections;
 const goal='Hjälp båda grupperna så långt tillgången räcker. '+(r.reusable?'Pröva om samma '+r.unit+' kan användas i flera omgångar.':'Om inte alla kan få hjälp behöver gruppen välja vilka som får vänta och bära följderna.');
 const opening='[group.first.subject] behöver sex '+r.unit+' för att '+r.need_a+'. [group.second.subject] behöver också sex '+r.unit+' för att '+r.need_b+'. Åtta går att använda nu.';
 data=replaceText(data,[[old.start,opening],[old.goal,goal]]);const s=data.situation;data.hook=opening;s.goal=goal;s.cause.origin=opening;
 s.focus.subject='[object.stock.definite]';s.focus.label=r.label;s.focus.properties='Åtta '+r.unit+' går att använda nu. '+old.needs;
 const recover=s.approaches.find(p=>p.id==='recover-stock');
 if(recover)recover.action=v.scarcity.id==='hidden'?'Sök efter '+r.hidden+' och ta fram det som gömts undan. Låt båda grupperna se vad som finns.':v.scarcity.id==='blocked'?r.recoverAction:r.repair_action;
 const check=s.approaches.find(p=>p.id==='check');check.label='Ta reda på vad som finns och vem som behöver det';check.action=r.share_action+' '+formatPart(v.barrier.action,{...r,a_cap:'[group.first.subject]',b_cap:'[group.second.subject]'});
 s.actors[2].goal='hjälpa grupperna utan att någon luras på sin del';s.actors[2].next='visar det som finns och ber grupperna berätta vilka som behöver hjälp först';
 s.actors[2].resources='egen kunskap om '+r.ref;s.actors[2].limit=v.barrier.fact;
 s.relation.label='Två verkliga behov';s.relation.connections.forEach(e=>{e.label=e.from==='guide'?'Vill få hjälp':'Kan visa vad som finns';});
 s.locations.find(p=>p.key==='witness').do=r.share_action;
 pressure(s,v.event.reviewPressure??{steps:[v.event.warning,v.event.change,v.event.final]});
 data.stakes='Utan hjälp kan den första gruppen inte '+r.need_a+' och den andra inte '+r.need_b+'.';return data;
}
function reviewQuest(data,v){
 const s=data.situation,{target,foe,barrier,asset,lair,twist,clock}=v,exp=s.config.family==='expedition';
 const opening=exp?target.need+' '+foe.expeditionRelation:target.need+' [object.foe.subject] håller till [site.source.at].';
 const truth=join([exp?foe.expeditionRelation:'[object.foe.subject] '+foe.act+'.',foe.nightEntry&&target.requires?.includes('dreamTravel')?foe.nightEntry:'',barrier.rule]);
 const goal=target.command+(clock.deadline?' '+clock.deadline:'')+'.';
 data=replaceText(data,[[data.hook,opening],[s.goal,goal],[data.secret,truth],[lair.fact,'[site.source.approach]'],[lair.opportunity,'[site.source.escapeWork]']]);const x=data.situation;
 data.hook=opening;x.goal=goal;data.secret=truth;x.cause.origin=opening;x.cause.whyNow=clock.warning;
 const home=x.locations.find(p=>p.key==='entry');home.see=target.entryScene??target.need;home.resistance='De som väntar här kan berätta vad de sett men vet inte hur läget inne på platsen har förändrats.';
 x.facts.find(p=>p.id==='need').text=target.need;x.clues.find(p=>p.id==='need-entry').text='[guide] berättar vad som har hänt. '+target.need;
 x.actors[0].knowledge=target.need;x.actors[0].limit=exp?'hjälper dem som stannat hemma men har aldrig varit inne på den farliga platsen':'tar hand om dem som redan skadats och kan inte lämna dem ensamma';
 x.actors[2].label=exp?'Den som har varit inne på platsen':'Den som kom undan anfallet';
 x.actors[2].goal=exp?'hjälpa gruppen att hitta fyndet och komma levande tillbaka':'rädda dem som ännu är kvar och få slut på angreppen';
 const source=x.locations.find(p=>p.key==='source'),control=x.locations.find(p=>p.key==='control');
 x.requirements.places.source.requires=['land','rescueDetail',lair.detailCapability];
 x.requirements.places.witness.requires=['land','reviewTraces'];
 if(x.requirements.objects.anchor)x.requirements.objects.anchor.bindTo='foe';
 source.see='[site.source.approach]';source.physical='[site.source.approach]';
 source.function=exp?'Väktaren, fyndet och vägen tillbaka':'Fienden och dem som hålls instängda';
 const detail=barrier.breaksAnchor?barrier.rule:barrier.blocksWeapons?'[site.source.wardDescription]':barrier.canDistract?'[site.source.guardDescription]':'[site.source.gapDescription]';
 source.resistance=detail+' '+barrier.rule;source.do=barrier.attempt;
 control.see='[person.opponent.introduction] visar var [object.counter.definite] finns. '+asset.lead;
 control.do='[object.counter.get]';
 const p=id=>x.approaches.find(p=>p.id===id);
 Object.assign(p('get-counter'),{action:'[object.counter.get]'});
 Object.assign(p('enter'),{action:'[object.counter.use]',effects:{barrierCleared:true,...(barrier.opensRoute?{routeReady:true}:{}),...(barrier.breaksAnchor?{anchorBroken:true}:{})}});
 Object.assign(p('learn'),{label:'Undersök vägen in',action:'Spana på platsen från skydd. '+detail,sceneKey:'source',siteKeys:['source']});
 Object.assign(p('escape-route'),{action:'[site.source.escapeWork] Prova vägen innan någon bär ut ett tungt fynd eller för de befriade genom den.'});
 if(barrier.canDistract)x.approaches.push(action('divert','Dra bort bevakningen','source','Skapa en avledning bortom ingången. Ta er in först när vakterna faktiskt lämnat en lucka i bevakningen.',{informationKnown:true,barrierCleared:false},{barrierCleared:true}));
 // Immortality and access are independent. Finding a relic never requires killing its owner.
 if(foe.properties.soulBound&&!barrier.breaksAnchor){flag(x,'anchorKnown',false,'Själens gömställe har hittats');x.approaches.push(action('find-anchor','Leta efter den bundna själen','source','Undersök de dödas spår och de rum fienden håller mest välbevakade. Själens gömställe finns i [site.source.anchorHiding]. Här ligger [object.anchor.definite].',{barrierCleared:true,anchorKnown:false},{anchorKnown:true}),action('break-anchor','Förstör själens gömställe','source','Ta er fram till [object.anchor.definite] och krossa det som håller själen kvar. Fiendens kropp måste fortfarande övervinnas.',{anchorKnown:true,anchorBroken:false},{anchorBroken:true}));}
 const face=p('face-foe');face.requires={foeStopped:false,...(barrier.blocksWeapons?{barrierCleared:true}:{}),...(foe.properties.soulBound?{anchorBroken:true}:{})};delete face.conditionalEffects;face.success='Fienden kan inte fortsätta som tidigare. De som ännu är instängda behöver fortfarande hjälp.';
 if(foe.properties.soulBound){face.label='Förgör den odöda fienden';face.action='Besegra [object.foe.definite] i strid. När själens gömställe redan är förstört kan kroppen inte resa sig igen.';}
 x.approaches.push(action('contain-foe','Stäng fienden inne','source','Få ut dem som behöver räddas. Spärra sedan gömställets utgångar med sten och bjälkar och håll de andra öppningarna bevakade. Fienden måste verkligen vara förhindrad att ta sig ut eller angripa bygden.',{barrierCleared:true,foeStopped:false,...(!exp?{localPeopleFree:true}:{})},{foeStopped:true,controlHeld:false,pressureActive:false}));
 if(barrier.canDistract)face.effects.barrierCleared=true;
 if(twist.id==='seal'){flag(x,'sealDamaged',false,'Kedjans fäste har förstörts');x.approaches.push({...action('break-seal','Slå sönder kedjefästet','source','Slå sönder fästet för att få det tunga stenlocket att falla mot fiendens plats. Om sprickan inte redan spärrats öppnas den när kedjan släpper.',{barrierCleared:true,sealDamaged:false},{sealDamaged:true}),conditionalEffects:[{when:{riftClosed:false},effects:{riftOpen:true}}]});}
 if(!exp){
  flag(x,'localPeopleFree',false,'De bortförda eller instängda har kommit i säkerhet');
  x.approaches.push(action('rescue-locals','För de instängda i säkerhet','source','Öppna fångarnas lås och bryt spärrarna mot bygden. För dem som behöver hjälp längs den säkrade vägen.',{barrierCleared:true,routeReady:true,localPeopleFree:false},{localPeopleFree:true,...(twist.id==='captives'?{othersFree:true}:{})}));
  p('finish').requires={foeStopped:true,localPeopleFree:true,peopleExposed:true};
 }
 x.initialConditions.routeReady=!['collapse'].includes(twist.id)&&!clock.environmental&&!barrier.opensRoute;
 const clockDef={steps:clock.mode==='none'?[]:[clock.warning,clock.change,clock.final],environmental:Boolean(clock.environmental),trigger:clock.trigger,mode:clock.mode??'progression'};
 pressure(x,clockDef);
 // A collapse can obstruct a later visit without deleting the actual object from the world.
 if(exp&&clock.buriesTarget)x.approaches.push(action('recover-buried','Gräv fram fyndet efter raset','source','Sök vid fyndets tidigare plats, säkra lösa stenblock och gräv fram [object.focus.definite]. Det som vaknat kan fortfarande finnas kvar.',{targetLost:true,focusTaken:false},{focusTaken:true,targetLost:false}));
 x.endings=x.endings.filter(e=>(e.id!=='released-danger'||twist.id==='seal')&&(e.id!=='unfinished-rescue'||twist.id==='captives'));
 x.synthesis.model.review={barrier,foe,twist,clock};
 x.structure.details=[['Vad som väntar inne på platsen',truth],['En möjlig väg',asset.lead+' [object.counter.use]'],['Platsen','[site.source.approach]'],['Det som kan ändra läget',twist.fact],['Om gruppen dröjer',clock.mode==='none'?'Ingen bestämd tidsgräns. Låt platsens invånare reagera på gruppen.':clock.warning]];
 data.stakes=exp?target.need:target.need+' Fienden fortsätter om ingen hejdar den.';return data;
}
function reviewDependency(config){
 const data=compileComposition({...config,contentVersion:4}),s=data.situation,c=config.catalog,a=c.activities.find(x=>x.id===config.first),b=c.activities.find(x=>x.id===config.second),ar=a.offers.find(x=>x.id===config.aOffer),br=b.offers.find(x=>x.id===config.bOffer);
 const commands={care:'Behandla {{subject}}.',gather:'Samla {{subject}} i säkerhet.',deliver:'För {{subject}} till {{destination}}.',repair:'Återställ {{subject}}.'};
 const words=[a,b].map((activity,i)=>({infinitive:s.approaches.find(p=>p.id==='work'+(i?'B':'A')).label.toLocaleLowerCase('sv-SE').replace(activity.task.params.subject,activity.task.objectForm??activity.task.params.subject),command:fillTemplate(commands[activity.task.operation],{...activity.task.params,subject:activity.task.objectForm??activity.task.params.subject})}));
 data.title=a.label+' och '+b.label[0].toLocaleLowerCase('sv-SE')+b.label.slice(1);
 data.hook='[person.guide.introduction] behöver '+a.task.need.label+' för att '+words[0].infinitive+'. [person.opponent.introduction] har '+br.label+', men behöver först hjälp att '+words[1].infinitive+'. Där behövs '+b.task.need.label+'. [guide] har '+ar.label+', men kan inte avvara hjälpen förrän det egna arbetet är klart. Båda väntar på den andra.';
 s.cause.origin=data.hook;s.relation.text=data.hook;
 s.goal=words.map(x=>x.command).join(' ');data.stakes=s.cause.stakes;s.actors[0].goal=words[0].infinitive;s.actors[1].goal=words[1].infinitive;
 for(const [key,activity]of [['A',a],['B',b]]){const p=s.approaches.find(p=>p.id==='work'+key);p.label=words[key==='A'?0:1].command.replace(/\.$/,'');if(activity.task.verify){const old=p.action;p.action=p.action.replace(/(?:Jämför mottagarlistan|Genomför ett belastnings- eller funktionsprov)[^.]*\./,activity.task.verify);const oldVerify=old.match(/(?:Jämför mottagarlistan|Genomför ett belastnings- eller funktionsprov)[^.]*\./)?.[0];if(oldVerify)s.structure.details=s.structure.details.map(([k,v])=>[k,v.replace(oldVerify,activity.task.verify)]);for(const q of s.approaches.filter(p=>p.id==='reserve'+key))q.action=q.action.replace(/(?:Jämför mottagarlistan|Genomför ett belastnings- eller funktionsprov)[^.]*\./,activity.task.verify);}}
 for(const p of s.approaches.filter(p=>p.id.startsWith('release')))p.action=p.id==='releaseA'?'Be [guide] låta '+ar.label+' hjälpa till en kort stund. Ordna skydd eller avlösning för det som då lämnas obevakat.':'Be [opponent] låta '+br.label+' hjälpa till en kort stund. Ordna skydd eller avlösning för det som då lämnas obevakat.';
 s.requirements={objects:{},groups:{},places:Object.fromEntries(s.locations.map(site=>[site.key,{kind:'place',requires:['land','dependency-'+site.key+'-'+(site.key==='entry'?config.first:site.key==='control'?config.second:site.key==='source'?config.passage:site.key==='reserve'||site.key==='witness'?config.reserve:'extra')],layout:'open'}]))};
 for(const actor of s.actors){actor.functional=true;actor.tags=['kunskap','lokalkännedom'];}
 s.relation.connections=[{from:'guide',to:'opponent',label:a.task.need.label},{from:'opponent',to:'guide',label:b.task.need.label},{from:'guide',to:'witness',label:'Söker annan hjälp'}];
 pressure(s,c.pressures.find(p=>p.id===config.pressure));
 if(!s.threat.steps.length)s.endings=s.endings.filter(e=>!e.finalStepHappened);
 for(const e of s.endings)if(e.finalStepHappened){e.label='Faran hann fram medan uppgifter återstod';e.text='Följ upp de uppgifter som ännu inte är utförda. Den hjälp som redan har genomförts består.';}
 s.cause.whyNow=s.synthesis.pressure.steps[0]??'Båda uppgifterna står stilla medan de berörda väntar på varandras hjälp.';
 return data;
}
export function compileReview(input){
 const config=chooseReview(input);let data;
 if(config.family==='dependency')data=reviewDependency(config);
 else {const v=reviewValues(config);data=compileAdventure({...config,contentVersion:6});data=isReviewedQuest(config.family)?reviewQuest(data,v):config.family==='recovery'?reviewRecovery(data,v):config.family==='defense'?reviewDefense(data,v):reviewConflict(data,v);
  if(config.family==='defense'&&config.catalog.reviewEdition>=12){const witness=data.situation.locations.find(site=>site.key==='witness');witness.do='Jämför [witness]s bild av försvarsvägarna med platsens faktiska ingångar. Markera var vakten kan se en ankomst och var de skyddssökande kan passera utan att möta angriparen.';}
 }
 const s=data.situation;s.contentVersion=9;s.config=structuredClone(config);s.fingerprint=reviewFingerprint(config);
 // Layout references resolve against the chosen place, never an unrelated second settlement.
 for(const actor of s.actors)actor.functional=true;
 s.cause.stakes=data.stakes;s.cause.relief=s.goal;
 s.relation.label=config.family==='defense'?'De som försvarar och de som angriper':s.relation.label;
 for(const p of s.approaches){p.action=p.action.replace(/\[opponent\]s\b/g,'[person.opponent.possessive]');}
 data.scenes=s.locations.map(p=>({key:p.key,kind:p.key==='entry'?'entry':p.key==='source'?'focus':'site',title:'[site.'+p.key+']',read:p.see,text:p.do,clue:s.clues.filter(c=>c.locationKey===p.key).map(c=>c.text).join(' ')||p.gain,challenge:p.resistance,npcSlots:p.npcSlots,done:false,sessionNotes:''}));
 return data;
}
export function checkReview(a){
 try{
  const s=a.situation;if(s?.contentVersion!==9)return{passed:false,checks:[]};
  const expected=compileReview(s.config).situation,fields=['story','synthesis','requirements','focus','cause','goal','actors','locations','facts','clues','edges','approaches','entryKey','focusKey','relation','structure','initialConditions','conditionLabels','effectDescriptions','threat','endings'];
  const canonical=fields.every(k=>JSON.stringify(s[k])===JSON.stringify(expected[k])),keys=new Set(s.locations.map(p=>p.key)),atoms=new Set(Object.keys(s.initialConditions));
  const refs=a.scenes.length===keys.size&&new Set(a.scenes.map(x=>x.key)).size===keys.size&&a.scenes.every(p=>keys.has(p.key)&&p.npcSlots.every(k=>s.actors.some(a=>a.key===k)))&&s.approaches.every(p=>keys.has(p.sceneKey)&&p.siteKeys.every(k=>keys.has(k))&&[...Object.keys(p.requires),...Object.keys(p.effects),...(p.conditionalEffects??[]).flatMap(x=>[...Object.keys(x.when),...Object.keys(x.effects)])].every(k=>atoms.has(k)));
  const shape=s.fingerprint===reviewFingerprint(s.config)&&Number.isInteger(s.revision)&&s.revision>0&&Array.isArray(s.locks)&&s.locks.every(k=>reviewParts(a).some(p=>p.key===k))&&['seed','history'].includes(s.generation.mode)&&Array.isArray(s.generation.recent)&&Array.isArray(s.generation.freeKeys);
  const checks=[{label:'Byggdelarna ger samma handling när den återskapas',ok:canonical&&shape,detail:'Den sparade utgåvan och katalogen ligger fast.'},{label:'Handlingar och följder hör till verkliga platser',ok:refs,detail:'Förberedelse, genomförd hjälp och kvarvarande faror följs var för sig.'}];return{passed:checks.every(x=>x.ok),checks};
 }catch{return{passed:false,checks:[]};}
}
export function reviewEligibility(a,p,w){
 if(a.situation.config.family==='dependency')return compositionPlanEligibility(a,p,w);
 return blueprintPlanEligibility(a,p,w);
}
export function reviewEffects(a,p,w){const effects={...p.effects};for(const e of p.conditionalEffects??[])if(Object.entries(e.when).every(([k,v])=>w.conditions[k]===v))Object.assign(effects,e.effects);return effects;}
export function reviewThreatPreview(a,step,w){
 const s=a.situation,c=w.conditions,f=s.config.family,definition=s.synthesis.pressure,changes={};let consequence=step.consequence;
 if(isReviewedQuest(f)){
  if(!definition.environmental&&c.foeStopped)return{changes:{clockRunning:false},consequence:'Fienden är hejdad. De människor, vägar och fynd som ännu behöver hjälp finns kvar.'};
  if(step.phase===2){changes.clockRunning=false;changes.deadlineReached=true;const clock=s.synthesis.model.review.clock;if(f==='expedition'&&clock.buriesTarget&&!c.focusTaken){changes.targetLost=true;consequence+=' Fyndet begravs vid sin gamla plats. Det kan grävas fram om gruppen kan ta sig dit igen.';}}
 }else if(f==='conflict'){const p=blueprintThreatPreview(a,step,w);Object.assign(changes,p.changes);}
 else if(f==='dependency'&&step.phase===2){consequence+=' '+(c.peopleExposed?s.actors[0].goal+' återstår.':'Den första uppgiften är redan utförd.')+' '+(c.partnerWaiting?s.actors[1].goal+' återstår.':'Den andra uppgiften är redan utförd.');}
 if(step.phase===2)changes.clockRunning=false;
 return{changes,consequence};
}
export function reviewConsequence(a,step,w){const old=w?.steps?.[step.id]==='happened'?w.events.findLast(e=>e.kind==='happened'&&e.stepId===step.id):null;return old?.consequence??reviewThreatPreview(a,step,w??{conditions:a.situation.initialConditions}).consequence;}
export function reviewRemaining(a,w){const f=a.situation.config.family;return f==='dependency'?compositionRemaining(a,w)||'Båda uppgifterna är utförda.':isReviewedQuest(f)?questRemaining(a,w):blueprintRemaining(a,w);}
export function reviewReading(a,scene,w){
 if(a.situation.config.family==='defense'&&scene.key==='source'&&w?.events.length)return(w.conditions.defenseComplete?'De skyddade har kommit undan eller riten är genomförd. ':'De skyddade behöver fortfarande hjälp. ')+(w.conditions.controlHeld?'Angriparen finns fortfarande kvar.':'Angreppet är brutet.');
 return a.situation.config.family==='dependency'?compositionReading(a,scene,w):isReviewedQuest(a.situation.config.family)?questReading(a,scene,w):blueprintReading(a,scene,w);
}
export function reviewConditionVisible(a,key){
 const s=a.situation,c=s.config;
 if(['deadlineActive','deadlineReached'].includes(key)&&!s.threat.steps.length)return false;
 if(c.family==='recovery'&&c.catalog.reviewEdition>=12&&key==='alternativeReady')return false;
 if(c.family==='dependency')return key!=='deadlineActive';
 if(c.family==='defense')return !['deadlineReached','deadlineActive','alternativeReady','needSecured'].includes(key);
 if(c.family==='recovery'&&key==='consent')return s.synthesis.model.person;
 if(isReviewedQuest(c.family)){
  const {foe,twist,clock}=s.synthesis.model.review;
  if(['captiveFree','consent'].includes(key))return false;
  if(['anchorBroken','anchorKnown'].includes(key))return foe.properties.soulBound;
  if(key==='othersFree')return twist.id==='captives';
  if(key==='rivalSettled')return twist.id==='rival';
  if(['riftClosed','riftOpen','sealDamaged'].includes(key))return twist.id==='seal';
  if(key==='targetLost')return Boolean(clock.buriesTarget);
 }
 return true;
}
