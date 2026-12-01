import {expeditionStoryMarkup as expeditionStoryMarkup11} from './expedition11-view.js';
import {expeditionRemaining as expeditionRemaining11,expeditionConditionVisible as expeditionConditionVisible11} from './expedition11-engine.js';
import {expeditionStoryMarkup as expeditionStoryMarkup12} from './expedition12-view.js';
import {expeditionRemaining12,expeditionConditionVisible12} from './expedition12-engine.js';
import {expeditionStoryMarkup} from './expedition-view.js';
import {expeditionRemaining,expeditionConditionVisible} from './expedition-engine.js';
import {reviewRemaining,reviewConditionVisible} from './review-engine.js';
import {spreadStoryMarkup} from './spread-view.js';
import {spreadRemaining} from './spread-engine.js';
import {rescueRemaining,rescueConditionVisible} from './rescue-engine.js';
import {rescueStoryMarkup} from './rescue-view.js';
import {adventureRemaining} from './adventure-edition6.js';
import {blueprintRemaining} from './blueprint-view.js';
import {compositionRemaining} from './composition-view.js';
import {checkSituation,triggerLabels,conditionLabelsFor,threatEligibility,threatConsequence} from './causal-engine.js';
import {monsterReferencesMarkup} from './monster-view.js';
import {supportsType,typeSupportHint} from './type-support.js';
import {focusMarkup,interventionsMarkup,endingsMarkup,resolutionMarkup} from './modular-view.js';

export function actorNetwork(a,{text,esc}){
  const points={guide:[150,55],opponent:[475,55],witness:[a.situation.actors.length>3?150:312,235],ally:[475,235]},connections=a.situation.relation.connections??[{label:'Tillgång och ersättning'},{label:'Kunskap och hjälp'},{label:'Bevittnat avtal'}];
  const relationshipLines=[5,6,7,8,9,10,11,12].includes(a.situation.contentVersion)?connections.map(connection=>{const [x1,y1]=points[connection.from],[x2,y2]=points[connection.to];return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';}).join(''):null;
  const nodes=a.situation.actors.map(actor=>{
    const [x,y]=points[actor.key],slot=a.cast.find(slot=>slot.key===actor.key),name=text('['+actor.key+']',true);
    return '<a href="#actor-'+esc(slot.npcId)+'" data-action="npc-profile" data-p="'+esc(JSON.stringify({id:slot.npcId}))+'" aria-label="Öppna '+esc(name)+'"><rect x="'+(x-130)+'" y="'+(y-32)+'" width="260" height="64" rx="8"/><text x="'+x+'" y="'+(y-2)+'">'+esc(name)+'</text><text class="actor-role-label" x="'+x+'" y="'+(y+20)+'">'+esc(actor.label.length>36?actor.label.slice(0,33)+'…':actor.label)+'</text></a>';
  }).join('');
  return '<div class="location-network actor-network"><svg viewBox="0 0 625 285" role="group" aria-label="Aktörernas beroenden"><g class="relationship-lines">'+(relationshipLines??'<path d="M150 87V110H475V87M150 110L270 203M475 110L352 203"/><text x="312" y="131">'+text(connections[0].label)+'</text><text x="130" y="170">'+text(connections[1].label)+'</text><text x="493" y="170">'+text(connections[2].label)+'</text>')+'</g><g class="network-nodes">'+nodes+'</g></svg></div>';
}

export function locationNetwork(a,{text,esc,btn,play=false,currentKey=null}){
  const s=a.situation,positions=s.version===3?Object.fromEntries(s.locations.map((site,index)=>[site.key,[170+(index%2)*285,62+Math.floor(index/2)*160]])):{entry:[170,62],witness:[455,62],control:[455,204],source:[170,204],reserve:[310,342]};
  const lines=s.edges.map(edge=>{if(s.version===2&&edge.from==='entry'&&edge.to==='reserve')return '<path d="M40 62H20V342H180"/>';if(s.version===2&&edge.from==='reserve'&&edge.to==='witness')return '<path d="M585 62H605V342H440"/>';const [x1,y1]=positions[edge.from],[x2,y2]=positions[edge.to];return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';}).join('');
  const nodes=s.locations.map(site=>{
    const [x,y]=positions[site.key],scene=a.scenes.find(scene=>scene.key===site.key),label=text('[site.'+site.key+']',true);
    const short=label.split(' i ')[0];
    return '<a href="#scene-'+esc(scene.id)+'" aria-label="Öppna platsen '+esc(label)+'"'+(play?' data-action="preview-scene" data-p="'+esc(JSON.stringify({id:scene.id}))+'"':'')+'><rect x="'+(x-130)+'" y="'+(y-30)+'" width="260" height="60" rx="8" class="'+(currentKey===site.key?'current':'')+'"/><text x="'+x+'" y="'+(y+5)+'">'+esc(short)+'</text></a>';
  }).join('');
  return '<div class="location-network"><svg viewBox="0 0 625 '+(s.version===3?Math.ceil(s.locations.length/2)*160-35:s.locations.length===5?'400':'265')+'" role="group" aria-label="Platsnät med öppna förbindelser"><g class="network-lines">'+lines+'</g><g class="network-nodes">'+nodes+'</g></svg></div><p class="field-help">Linjerna visar förbindelser som gruppen kan använda åt båda håll. Välj en plats för att öppna dess spelstöd.</p>';
}

export function evidenceMarkup(a,{text,esc},locationKey=null){
  const s=a.situation;
  return s.facts.map(fact=>{
    const clues=s.clues.filter(clue=>clue.factId===fact.id&&(!locationKey||clue.locationKey===locationKey));if(!clues.length)return '';
    return '<details class="evidence-fact"'+(locationKey?' open':'')+'><summary>'+text(fact.text)+' <span class="meta">'+clues.length+' '+(locationKey?(clues.length===1?'källa här':'källor här'):(clues.length===1?'oberoende källa':'oberoende källor'))+'</span></summary><div class="evidence-sources">'+clues.map(clue=>'<article><div class="eyebrow">'+esc(clue.channel)+' · '+text('[site.'+clue.locationKey+']')+'</div><p>'+text(clue.text)+'</p><p class="field-help">'+text(clue.acquire)+'</p></article>').join('')+'</div></details>';
  }).join('');
}

export function threatsMarkup(a,{text,esc,btn,world=null,active=false,play=false,displayDate}){
  const s=a.situation,labels=conditionLabelsFor(a),w=world??{conditions:s.initialConditions,steps:{},events:[]},next=threatEligibility(a,w),pending=(s.contentVersion===4||s.config.family==='dependency')?(w.conditions.peopleExposed||w.conditions.partnerWaiting):[5,6,7,8,9,10,11,12].includes(s.contentVersion)&&s.config.family==='conflict'?(w.conditions.peopleExposed||!w.conditions.secondaryDone||w.conditions.newDemand&&!w.conditions.secondaryExtra):w.conditions.peopleExposed;
  return '<section class="causal-section threat-board"><div class="panel-head"><div><div class="eyebrow">OM INGEN INGRIPER</div><h3>'+esc(s.threat.label)+'</h3></div><span class="badge dim">'+(world?'Detta spelmöte':'Förberedelse')+'</span></div><p class="field-help">'+(play?'Registrera en utlösare när den inträffar i spelet. Ändra villkoren när gruppen faktiskt har förändrat dem.':'Varje steg kräver både sin utlösare och de angivna villkoren. Ett stoppat villkor ändrar vilka följder som kan inträffa.')+'</p>'+
    '<ol class="threat-steps">'+s.threat.steps.map(step=>{
      const status=w.steps[step.id],blocked=step.requires.filter(k=>!w.conditions[k]);
      return '<li class="'+(status==='happened'?'happened':status==='averted'||blocked.length?'averted':'')+'"><div class="actions"><span class="eyebrow">'+esc(step.triggerText??triggerLabels[step.trigger])+'</span><strong>'+(status==='happened'?'Inträffat':status==='averted'?'Stoppat':blocked.length?'Kan inte inträffa nu':'Möjligt nästa läge')+'</strong></div><p>'+text(threatConsequence(a,step,w))+'</p><p class="field-help">Kräver: '+step.requires.map(k=>text(labels[k])).join(' · ')+'.</p></li>';
    }).join('')+'</ol><div class="exposure-risk"><strong>'+(pending?(s.version===3?'De berörda behöver fortfarande hjälp':'De utsatta behöver fortfarande hjälp'):(s.version===3?'De berörda har fått den hjälp som behövdes':'De utsatta har fått säkert skydd'))+'</strong><p>'+text(s.contentVersion===12&&s.config.family==='expedition'?expeditionRemaining12(a,w):s.contentVersion===11?expeditionRemaining11(a,w):s.contentVersion===10?expeditionRemaining(a,w):s.contentVersion===9?reviewRemaining(a,w):s.contentVersion===8?spreadRemaining(a,w):s.contentVersion===7?rescueRemaining(a,w):s.contentVersion===6?adventureRemaining(a,w):s.contentVersion===5?blueprintRemaining(a,w):s.contentVersion===4?(pending?'Återstående mål: '+compositionRemaining(a,w):'Båda verksamheternas behov är uppfyllda. Registrerade följder och löften finns kvar.'):(w.conditions.peopleExposed?s.threat.exposure.consequence:'Den genomförda hjälpen räknas separat från motpartens plan och tillgångens fortsatta läge.'))+'</p></div>'+(play?'<div class="world-conditions"><h4>Vad gäller fortfarande?</h4>'+Object.entries(labels).filter(([key])=>s.contentVersion===12&&s.config.family==='expedition'?expeditionConditionVisible12(a,key):s.contentVersion===11?expeditionConditionVisible11(a,key):s.contentVersion===10?expeditionConditionVisible(a,key):s.contentVersion===9?reviewConditionVisible(a,key):s.contentVersion!==7||rescueConditionVisible(a,key)).map(([key,label])=>'<label class="check-row"><input type="checkbox" data-world-condition="'+key+'" data-adventure="'+esc(a.id)+'"'+(w.conditions[key]?' checked':'')+(!active?' disabled':'')+'><span>'+text(label)+'</span></label>').join('')+'<p class="field-help">Markera de villkor som fortfarande gäller. En genomförd insats kan ändra flera villkor; att bara besöka en plats ändrar inget.</p>'+
    (next?btn(next.blocked.length?'Registrera att hotsteget stoppats':'Registrera: '+(next.step.triggerText??triggerLabels[next.step.trigger]),'advance-threat',{adventureId:a.id,trigger:next.step.trigger},'ghost small','',active?'':'disabled'):([7,9,10,11].includes(s.contentVersion)&&!s.threat.steps.length?'<p>Ingen bestämd tidsgräns eller förutbestämd upptrappning. Låt personerna och farorna reagera på det som händer.</p>':'<p>Alla hotsteg har hanterats i detta spelmöte.</p>'))+(!active?'<p class="field-help">Starta en plats för att registrera förändringar i ett nytt spelmöte.</p>':'')+'</div>':'')+
    resolutionMarkup(a,world,{text,esc})+(world?.events.length?'<details class="world-history"><summary>Registrerade förändringar · '+world.events.length+'</summary>'+world.events.map(e=>'<p><span class="meta">'+esc(displayDate(e.at))+'</span> '+esc(e.text)+'</p>').join('')+'</details>':'')+'</section>';
}

export function causalStoryMarkup(a,o){
  if(a.situation.contentVersion===12&&a.situation.config.family==='expedition')return expeditionStoryMarkup12(a,o,{locationNetwork,actorNetwork,evidenceMarkup,threatsMarkup,endingsMarkup});
  if(a.situation.contentVersion===11)return expeditionStoryMarkup11(a,o,{locationNetwork,actorNetwork,evidenceMarkup,threatsMarkup,endingsMarkup});
  if(a.situation.contentVersion===10)return expeditionStoryMarkup(a,o,{locationNetwork,actorNetwork,evidenceMarkup,threatsMarkup,endingsMarkup});
  if(a.situation.contentVersion===8)return spreadStoryMarkup(a,o,{locationNetwork,actorNetwork,evidenceMarkup,threatsMarkup,endingsMarkup});
  if(a.situation.contentVersion===7)return rescueStoryMarkup(a,o,{locationNetwork,actorNetwork,evidenceMarkup,threatsMarkup,endingsMarkup});
  const {text,esc,btn,parts,footer,party,displayDate}=o,s=a.situation,modular=s.version===3,story=s.contentVersion>=3,quality=checkSituation(a);
  const strengthText=s.config.strengths.length?s.config.strengths.join(', '):'Öppna angreppssätt';
  const olderType=!modular&&!supportsType(s.config.cause,s.config.type)?'<div class="memory-note"><strong>Det sparade typvalet behöver ses över</strong><p>'+esc(typeSupportHint(s.config.cause))+' Välj en av dem under Äventyrets delar för att omarbeta upplägget. Spelad historik behålls i originalet.</p></div>':'';
  return '<section class="panel story causal-story"><div class="story-title"><div class="actions"><span class="badge gold">'+(story?'Grundhistoria: ':modular?'Upplägg: ':'Äventyrstyp: ')+esc(story?s.story.label:s.config.type)+'</span><span class="meta">Miljö: '+esc(a.terrain)+' · Spelton: '+esc({Mysterium:'Undersökande',Hjältedåd:'Heroisk',Intrig:'Intrigfylld'}[a.theme]??a.theme)+' · Farlighet: '+esc(s.config.danger)+'</span></div><h2>'+esc(a.title)+'</h2><p class="eyebrow story-overview-label">'+(story?'Startläge':'Överblick för DM')+'</p><p>'+text(a.hook)+'</p>'+(story?'<div class="story-goal"><div class="eyebrow">Mål</div><p>'+text(s.goal)+'</p></div>':'')+'</div><div class="situation-opening"><div class="eyebrow">DET GRUPPEN MÄRKER</div><p>'+text(s.cause.visible)+'</p></div>'+focusMarkup(a,o)+parts+
    olderType+'<div class="story-facts">'+(!story?'<div class="fact"><div class="eyebrow">Ett mål att påverka</div><p>'+text(s.goal)+'</p></div>':'')+'<div class="fact"><div class="eyebrow">Vad står på spel?</div><p>'+text(a.stakes)+'</p></div><div class="fact"><div class="eyebrow">Varför just nu?</div><p>'+text(s.cause.whyNow)+'</p></div><div class="fact"><div class="eyebrow">Belöning & fortsättning</div><p>'+text(a.reward)+'</p></div></div>'+
    '<section class="causal-section"><div class="eyebrow">AKTÖRERNAS RELATION</div><h3>'+esc(s.relation.label)+'</h3><p>'+text(a.secret)+'</p>'+actorNetwork(a,o)+'<p class="field-help">En möjlig öppning: '+text(s.relation.offer)+'</p></section>'+
    '<section class="causal-section"><h3>'+esc(s.structure.label)+'</h3><dl class="structure-details">'+s.structure.details.map(([label,value])=>'<div><dt>'+text(label)+'</dt><dd>'+text(value)+'</dd></div>').join('')+'</dl></section>'+
    interventionsMarkup(a,o)+monsterReferencesMarkup(a,o)+
    '<section class="causal-section"><div class="panel-head"><h3>Platser som hänger ihop</h3><span class="meta">'+s.locations.length+' platser · '+s.edges.length+' förbindelser</span></div>'+locationNetwork(a,o)+'</section>'+
    '<section class="causal-section"><div class="panel-head"><h3>Slutsatser och ledtrådar</h3><span class="badge dim">Bara för DM</span></div><p class="field-help">Källorna nedan belägger samma fakta från olika håll. Låt en undersökning ge grundinformationen även om ett slag misslyckas.</p>'+evidenceMarkup(a,o)+'</section>'+
    threatsMarkup(a,{...o,displayDate})+endingsMarkup(a,o)+
    '<section class="causal-section"><div class="panel-head"><h3>Spelbara platskort</h3><span class="meta">'+esc(party)+'</span></div><p class="field-help">Börja vid '+text('[site.entry]')+'. Därefter väljer gruppen väg, kan återvända och får lösa situationen på egna sätt.</p><div class="scene-list">'+a.scenes.map(scene=>{
      const site=s.locations.find(site=>site.key===scene.key);
      return '<article class="scene-card" id="scene-'+esc(scene.id)+'"><div class="panel-head"><div><div class="eyebrow">'+esc(site.function)+'</div><h3>'+text(scene.title)+'</h3></div>'+btn('Redigera','edit-scene',{adventureId:a.id,sceneId:scene.id,draft:!!o.draft},'ghost small','edit')+'</div><dl class="site-details">'+[['Det de märker',scene.read],['Det de kan försöka',scene.text],['Det platsen kan ge',site.gain],['Om gruppen ingriper',site.change]].map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+text(value)+'</dd></div>').join('')+'</dl>'+o.sceneOptions(scene)+'</article>';
    }).join('')+'</div></section>'+
    '<details class="causal-section quality-report"><summary>'+quality.checks.filter(c=>c.ok).length+' av '+quality.checks.length+' strukturkontroller godkända</summary><ul>'+quality.checks.map(check=>'<li><strong>'+esc(check.label)+'</strong><p>'+esc(check.detail)+'</p></li>').join('')+'</ul><p class="field-help">Kontrollerna granskar strukturen. Tempo, formuleringar och egna ändringar behöver bedömas vid spelbordet.</p></details>'+
    '<details class="generation-receipt"><summary>Ramar och återskapande</summary><dl class="structure-details"><div><dt>Omfattning</dt><dd>'+esc(s.config.length)+' · cirka '+(s.config.length==='Längre äventyr'?'4–6':'2–3')+' timmar</dd></div><div><dt>Gruppens styrkor</dt><dd>'+esc(strengthText)+'</dd></div><div><dt>Slumptalsfrö</dt><dd><code>'+esc(s.config.seed)+'</code></dd></div></dl><p class="field-help">Samma frö och ingångsvärden återskapar samma förberedelse. Spelhistorik skapas när platser spelas. '+(s.contentVersion===4?'Behov, resurser, platser och hinder sätts ihop efter sina egenskaper. Den konkreta parhistorien är inte förskriven.':story?'Grundhistorier och gestaltningar väljs var för sig. Samma grundhistoria kan ge olika konkreta äventyr.':'Variation bygger på ett avgränsat urval av byggdelar. Namn och miljö räknas inte som nya spelstrukturer.')+'</p></details>'+
    (a.authoredOverview?.length||a.scenes.some(scene=>scene.authoredFields?.length)?'<p class="field-help rule-line">Egen text har behållits vid ändringar. Granska den mot situationens aktuella fakta.</p>':'')+footer+'</section>';
}

export function causalActorMarkup(actor,{text}){
  return '<dl class="actor-resources">'+[['Vill',actor.goal],['Kan använda',actor.resources],['Vet',actor.knowledge],['Begränsas av',actor.limit],['Gör utan ingripande',actor.next]].map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+text(value)+'</dd></div>').join('')+'</dl>';
}

export function causalSceneSupport(a,scene,o){
  const s=a.situation,site=s.locations.find(site=>site.key===scene.key);
  const fit={Förhandling:'Be motparten ange minsta godtagbara villkor och jämför med aktörernas faktiska resurser.',Smygande:'Låt gruppen observera rutiner och servicevägar. Upptäckt kan öka uppmärksamheten utan att stänga alla andra vägar.',Hantverk:'Låt verktyg och undersökning visa hur anläggningen fungerar. Ett säkrat ingrepp kan ändra själva grundorsaken.',Kunskap:'Ge grundfakta när rätt källa undersöks. Specialkunskap kan spara tid eller förklara en ytterligare följd.',Rörlighet:'Låt gruppen säkra en alternativ passage eller transport. Ange vilka andra som också kan använda den efteråt.'};
  const priorities=scene.key==='entry'&&s.structure.priorities?'<details class="situation-options" open><summary>Fördela försvarets resurser</summary>'+s.structure.priorities.map(item=>'<article class="situation-option"><h4>'+o.esc(item.label)+' · '+o.text('[site.'+item.siteKey+']')+'</h4><p>'+o.text(item.effect)+'</p></article>').join('')+'<p class="field-help">Välj vem som ansvarar för varje prioriterad uppgift och vad som blir utan hjälp. Världsläget ändras när insatsen faktiskt har fått en följd.</p></details>':'';
  return '<div class="site-gain"><h3>Resurser och möjligheter</h3><p>'+o.text(site.gain)+'</p></div>'+priorities+monsterReferencesMarkup(a,o,scene.key)+evidenceMarkup(a,o,scene.key)+(s.config.strengths.length?'<details class="situation-options"><summary>Spela på gruppens styrkor</summary>'+s.config.strengths.map(strength=>'<p><strong>'+o.esc(strength)+':</strong> '+o.esc(fit[strength])+'</p>').join('')+'</details>':'');
}
