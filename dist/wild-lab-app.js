import {generateWildLab,compareWildLab,compareInvestigationLab,wildText,wildEnvironments,disappearanceCauses,investigationResistanceBindings,newAxisWorld,axisActionEligibility,performAxisAction,advanceAxisResistance,labGoalReached,checkWildLab,recordWildOutcome,personIdentifiers,relevantObjects,searchTrails,wildComponentChoices} from './wild-lab-engine.js';
import {labResistances} from './axis-lab-engine.js';
import {wildResistanceBindings} from './wild-lab-content.js';
import {labNPCMarkup} from './lab-npc-view.js';
import {seededRandom} from './random.js';
const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lab,world,comparison=[],timer;
const text=value=>esc(wildText(lab,value));
const options=(pool,labels)=>pool.map(x=>'<option value="'+esc(x.id)+'">'+esc(labels?.(x)??x.label)+'</option>').join('');
$('environment').innerHTML=options(wildEnvironments,e=>e.wildLabel);$('environment').value='mountain';
$('cause').innerHTML=options(disappearanceCauses);$('cause').value='shadow';
$('resistance').innerHTML=options(labResistances,r=>wildResistanceBindings.find(b=>b.id===r.id).label);
$('identifier').innerHTML=options(personIdentifiers);$('identifier').value='raven_clasp';
$('object').innerHTML=options(relevantObjects);$('object').value='moon_crystal';
$('trail').innerHTML=options(searchTrails);$('trail').value='broken_token';
function updateParts(){
  const choices=wildComponentChoices({cause:$('cause').value,identifier:$('identifier').value,resistance:$('resistance').value,environment:$('environment').value});
  for(const [id,pool]of [['object',choices.objects],['trail',choices.trails]]){
    const previous=$(id).value;$(id).innerHTML=pool.map(x=>'<option value="'+esc(x.id)+'"'+(x.compatible?'':' disabled')+'>'+esc(x.label)+(x.compatible?'':' · passar inte här')+'</option>').join('');
    $(id).value=pool.some(x=>x.compatible&&x.id===previous)?previous:pool.find(x=>x.compatible)?.id??'';
  }
}
updateParts();
const notify=message=>{$('toast').textContent=message;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',6000);};
function isSearch(){return lab?.adventure.situation.story.id==='missing_person';}
function isInvestigation(){return lab?.adventure.situation.story.id==='investigation';}
function mode(){const search=$('skeleton').value==='missing_person';if(search){
  if($('cause').disabled){$('cause').innerHTML=options(disappearanceCauses);$('cause').value='shadow';}
  $('lab-heading').textContent='Någon saknas.';
  $('lab-intro').textContent='Följ spåren in i ruinerna. Ta reda på vad som har hänt och hitta en väg hem. Kännetecken, spår och föremål väljs efter sina egenskaper.';
  $('comparison-title').textContent='Samma försvinnande, olika äventyr';
}else{
  $('lab-heading').textContent='Vägen går i cirkel.';
  $('lab-intro').textContent='Undersök en sluten väg, prova vad som styr den och bryt slingan.';
  $('comparison-title').textContent='Samma fenomen, olika miljöer och motstånd';
}
$('cause').disabled=!search;const environment=$('environment').value,resistance=$('resistance').value;$('environment').innerHTML=options(wildEnvironments,e=>e.wildLabel);$('resistance').innerHTML=options(labResistances,r=>search?wildResistanceBindings.find(b=>b.id===r.id).label:investigationResistanceBindings[r.id].label);$('environment').value=environment;$('resistance').value=resistance;for(const label of document.querySelectorAll('[data-search-only]'))label.hidden=!search;$('component-help').hidden=!search;if(search)updateParts();}
function load(next){lab=next;world=newAxisWorld(lab);render();}
function generate(){try{load(generateWildLab({skeleton:$('skeleton').value,environment:$('environment').value,cause:$('cause').value,resistance:$('resistance').value,identifier:$('identifier').value,trail:$('trail').value,object:$('object').value,seed:$('seed').value}));$('form-error').hidden=true;$('comparison').innerHTML='';comparison=[];}catch(error){$('form-error').textContent=error.message;$('form-error').hidden=false;}}
function generateFromSeed(skeleton,seed){try{
  const next=generateWildLab({skeleton,seed});
  $('skeleton').value=skeleton;$('seed').value=next.seed;mode();
  $('environment').value=next.environment.id;$('resistance').value=next.resistance.id;
  if(next.cause){$('cause').value=next.cause.id;$('identifier').value=next.identifier.id;updateParts();$('object').value=next.object.id;$('trail').value=next.trail.id;}
  load(next);$('form-error').hidden=true;$('comparison').innerHTML='';comparison=[];
}catch(error){$('form-error').textContent=error.message;$('form-error').hidden=false;}}
function randomAdventure(){
  const entropy=crypto.getRandomValues(new Uint32Array(4)),seed='slump-'+Array.from(entropy,n=>n.toString(36)).join('-');
  const skeleton=seededRandom(seed+'-grundhistoria')()<.5?'missing_person':'investigation';
  generateFromSeed(skeleton,seed);
}
function recordOwnSolution(){if(!$('own-form').reportValidity())return;world=recordWildOutcome(lab,world,$('own-result').value,$('own-note').value.trim());render();notify('Den egna lösningen är registrerad.');}
function requirement(key,value){
  if(isInvestigation()){
    const unresolved={traceKnown:'En provvandring återstår',witnessClueKnown:'Vägfararen behöver höras',patternSeen:'Slingan behöver följas från utsikten',ruleKnown:'Regeln är ännu inte bekräftad',proofKnown:'Ett kontrollerat prov återstår',phenomenonStopped:'Slingan är fortfarande aktiv',causeDanger:'Markören kan börja verka igen',aAccess:'Vägen till markören behöver öppnas',bAccess:'Återvägen behöver säkras',workProtected:'Arbetsplatsen behöver skyddas',routeProtected:'En skyddad väg återstår att ordna',releaseAAllowed:'Vägfararen behöver övertalas att hjälpa till',reliefDelivered:'Provet behöver visas för skaran'};
    return !value&&unresolved[key]?unresolved[key]:lab.adventure.situation.conditionLabels[key]??key;
  }
  if(key==='partnerWaiting'&&isSearch())return value?'Personen återstår att hitta':'Personen är hittad';
  if(key==='peopleExposed'&&isSearch())return value?'Räddningen återstår':'Personen är i säkerhet';
  const negative={personFree:'Personen är ännu fast',routeKnown:'Vägen behöver hittas',routeProtected:'En skyddad väg in återstår att ordna',workProtected:'En skyddad återväg återstår att ordna',reliefDelivered:'Livstecknet återstår att förmedla',aAvailable:'Hantverkarna behöver frigöras',bAvailable:'Transporten behöver frigöras',routeBlocked:'Passagen är öppen'};
  return !value&&negative[key]?negative[key]:lab.adventure.situation.conditionLabels[key]??key;
}
function actionMarkup(p){
  const s=lab.adventure.situation,ready=axisActionEligibility(lab,world,p.id);
  const requirements=Object.entries(p.requires).map(([k,v])=>'<li class="'+(world.conditions[k]===v?'ready':'')+'">'+esc(requirement(k,v))+'</li>').join('');
  const time=lab.resistance.clock?'<label>Tid att registrera (minuter)<input type="number" id="time-'+esc(p.id)+'" data-time="'+esc(p.id)+'" min="0" max="600" step="1" value="'+p.minutes+'"></label>':'';
  return '<div class="method" data-method="'+esc(p.id)+'"><h4>'+text(p.label)+'</h4><p>'+text(p.action)+'</p><p class="muted mini"><strong>Risk eller följd:</strong> '+text(p.cost)+'</p><ul class="requirements">'+requirements+'</ul><p class="error mini" data-blocker>'+(!ready.ready?esc(ready.missing.join(' ')):'')+'</p>'+time+'<button type="button" data-action="perform" data-id="'+esc(p.id)+'"'+(ready.ready?'':' disabled')+'>Registrera genomförd insats</button></div>';
}
function pressureMarkup(){
  const r=lab.resistance,done=labGoalReached(lab,world.conditions),initial='<p>'+text(r.intro)+'</p><p class="notice">'+text(r.signs)+'</p><p>'+text(r.details)+'</p>';
  const clock=r.clock?'<p class="notice"><strong>'+world.elapsedMinutes+' minuter har gått.</strong></p><ol class="clock">'+r.clock.map((c,i)=>'<li class="'+(i<world.stage?'happened':'')+'"><strong>'+c.atMinutes+' min · '+esc(c.label)+(i<world.stage?' · inträffat':'')+'</strong><p class="mini muted">'+text(c.text)+'</p></li>').join('')+'</ol><button type="button" data-action="advance"'+(done?' disabled':'')+'>Registrera 15 minuter utan insats</button>':'';
  const event=r.event?'<p class="mini muted">Registrera när skaran eller motparten ingriper i spelet.</p><button type="button" data-action="advance"'+(done||!world.conditions.resistanceActive||!Object.entries(r.event.requires).every(([k,v])=>world.conditions[k]===v)?' disabled':'')+'>'+esc(r.event.label)+'</button>':'';
  const resolved=isInvestigation()?'Motståndet kan inte längre hindra undersökningen. Tidigare följder och löften finns kvar.':'Motståndet kan inte längre stoppa den genomförda hjälpen. Tidigare följder och löften finns kvar.';
  return '<section class="panel"><div class="eyebrow">Motstånd</div><h2>'+esc(r.label)+'</h2>'+(world.conditions.resistanceActive?initial:'<p class="notice">'+resolved+'</p><details id="old-pressure"><summary>Motståndets utgångsläge</summary><div>'+initial+'</div></details>')+clock+event+'</section>';
}
function render(){
  const open=new Set([...document.querySelectorAll('#result details[open]')].map(d=>d.id));
  const s=lab.adventure.situation,c=world.conditions,search=isSearch(),investigation=isInvestigation(),check=checkWildLab(lab);
  const people=labNPCMarkup(lab,esc,value=>wildText(lab,value));
  const places=s.locations.map(p=>'<article class="place"><h3>'+esc(p.name)+'</h3><p>'+text(p.see)+'</p><p><strong>Möjligheter:</strong> '+text(p.do)+'</p><p class="muted"><strong>Hinder och risk:</strong> '+text(p.resistance)+'</p></article>').join('');
  const clues=search?'<section class="panel"><div class="eyebrow">Tre oberoende vägar till platsen</div><h2>Spår, vittne eller utsikt</h2><div class="clues">'+s.approaches.filter(a=>['track','witness','overlook'].includes(a.id)).map(a=>'<div class="clue"><h3>'+text(a.label)+'</h3><p>'+text(a.action)+'</p></div>').join('')+'</div></section>':investigation?'<section class="panel"><div class="eyebrow">Undersök fenomenet</div><h2>Spår, vittne eller utsikt</h2><div class="clues">'+s.approaches.filter(a=>['trace_loop','ask_witness','watch_the_path'].includes(a.id)).map(a=>'<div class="clue"><h3>'+text(a.label)+'</h3><p>'+text(a.action)+'</p></div>').join('')+'</div><p class="mini muted">Varje observation öppnar ett eget kontrollerat prov. Bekräfta regeln innan ni försöker bryta slingan.</p></section>':'';
  const parts=search?'<details id="parts" class="panel"><summary>Valda byggdelar</summary><div class="facts">'+[['Kännetecken',lab.identifier.label],['Spår',lab.trail.label],['Föremål',lab.object.label],['Personens läge',lab.cause.personFree?'Kan röra sig fritt':'Behöver komma loss']].map(([label,value])=>'<div class="fact"><h4>'+esc(label)+'</h4><p>'+esc(value)+'</p></div>').join('')+'</div></details>':'';
  const secret=search?'<details id="cause-truth" class="panel"><summary>Bakom försvinnandet · för spelledaren</summary><div><h3>'+esc(lab.cause.label)+'</h3><p>'+text(lab.cause.departure)+'</p><p>'+text(lab.cause.truth)+'</p><h3>'+esc(lab.cause.magic?'Magins regel':lab.cause.personFree?'Personens läge':'Det fysiska hindret')+'</h3><p>'+text(lab.cause.rule)+'</p><h3>Personens egen vilja</h3><p>'+text(lab.cause.targetWish)+'</p><h3>Följder efter räddningen</h3><p>'+((!lab.cause.danger||c.causeDanger)?text(lab.cause.aftermath):'Gruppen har brutit den verksamma faran. Redan inträffade skador och löften finns kvar.')+'</p></div></details>':investigation?'<details id="case-truth" class="panel"><summary>Bakom fenomenet · för spelledaren</summary><div><h3>'+esc(lab.investigation.label)+'</h3><p>'+text(lab.investigation.truth)+'</p><h3>Efter ingripandet</h3><p>'+(c.causeDanger?'Täckningen behöver kontrolleras. Bindningen kan återkomma om markören flyttas.':'Markören är säkrad i ett nytt läge. Vägen går att färdas igen.')+'</p></div></details>':'';
  const stages=search?[['Hittad',!c.partnerWaiting],...(!lab.cause.personFree?[['Fri att lämna platsen',c.personFree]]:[]),['I säkerhet',!c.peopleExposed]]:[['Regeln bekräftad',c.ruleKnown],['Slingan bruten',c.phenomenonStopped]];
  const status='<div class="steps">'+stages.map(([label,done])=>'<span class="step '+(done?'done':'')+'">'+esc(label)+(done?' · klart':' · återstår')+'</span>').join('')+'</div>';
  const history=world.events.length?'<ol class="log">'+world.events.map(e=>'<li>'+(lab.resistance.clock?'<strong>'+e.atMinutes+' min · </strong>':'')+text(e.text)+(e.cost?'<p class="mini">'+text(e.cost)+'</p>':'')+'</li>').join('')+'</ol>':'<p class="muted">Inget har registrerats.</p>';
  const own=search?'<details id="own-solution"><summary>Gruppen hittade en annan lösning</summary><form id="own-form" class="own-solution"><p class="mini muted">Beskriv det som genomförts och registrera den följd det fick. Räddningen registreras först när personen är fri och har kommit fram.</p><label>Följd<select aria-label="Följd av egen lösning" id="own-result"><option value="route">Vägen till platsen blev känd</option><option value="entry">En väg in öppnades</option><option value="exit">En återväg öppnades</option>'+(!c.personFree?'<option value="free">Personen frigjordes</option>':'')+'</select></label><label>Vad genomförde gruppen?<textarea id="own-note" maxlength="1000" required></textarea></label><button type="button" data-action="own">Registrera egen lösning</button></form></details>':'';
  $('result').innerHTML='<div class="columns"><div><section class="panel"><div class="eyebrow">'+esc(s.story.label)+' · '+esc(search||investigation?lab.environment.wildLabel:lab.environment.label)+'</div><h2>'+esc(search?lab.cause.label:lab.adventure.title)+'</h2><h3>Startläge</h3><p>'+text(lab.adventure.hook)+'</p><div class="goal"><div class="eyebrow">Mål</div><p>'+text(s.goal)+'</p></div></section><section class="panel"><div class="eyebrow">Det gruppen märker</div><p>'+text(s.locations.find(p=>p.key==='entry').see)+'</p></section>'+parts+people+secret+clues+'<details id="places" class="panel"><summary>Spelbara platser och vägar</summary><div>'+places+'</div></details></div><div>'+pressureMarkup()+'<section class="panel"><div class="eyebrow">Följder i spel</div><h2>'+esc(labGoalReached(lab,c)?'Målet är uppnått':'Vad har gruppen gjort?')+'</h2>'+status+'<p class="reader-note">Registrera först när insatsen genomförts i spelet. Att läsa en plats eller lösning ändrar inget.</p><details id="methods"><summary>Möjliga insatser</summary><div>'+s.approaches.map(actionMarkup).join('')+'</div></details>'+own+'<details id="history"'+(world.events.length?' open':'')+'><summary>Genomfört och följder</summary><div>'+history+'</div></details><button type="button" data-action="reset">Börja om provet</button></section><details id="checks" class="panel"><summary>'+check.checks.filter(c=>c.ok).length+' av '+check.checks.length+' kontroller godkända</summary><div><ul>'+check.checks.map(c=>'<li>'+esc(c.label)+'</li>').join('')+'</ul></div></details></div></div>';
  for(const id of open){const d=$(id);if(d)d.open=true;}
}
function compare(){try{
  const search=$('skeleton').value==='missing_person';comparison=search?compareWildLab({seed:$('seed').value,identifier:$('identifier').value,trail:$('trail').value}):compareInvestigationLab({seed:$('seed').value});
  $('comparison-title').textContent=search?wildEnvironments.length+' miljöer × '+disappearanceCauses.length+' orsaker × '+labResistances.length+' motstånd':wildEnvironments.length+' miljöer × '+labResistances.length+' motstånd';
  $('comparison').innerHTML='<p class="notice">'+comparison.length+' kombinationer med samma grundhistoria och frö. Miljö och motstånd varierar.</p><div class="comparison-grid">'+comparison.map((x,i)=>'<article class="comparison-card"><div class="eyebrow">'+esc(x.environment.wildLabel)+'</div><h3>'+esc(x.cause?.label??x.investigation?.label??x.adventure.situation.story.label)+'</h3><p><strong>'+esc(x.resistance.label)+'</strong></p>'+(x.identifier?'<p class="mini muted">'+esc(x.identifier.label)+' · '+esc(x.trail.label)+' · '+esc(x.object.label)+'</p>':'')+'<p>'+esc(wildText(x,x.resistance.intro))+'</p><button type="button" data-action="open" data-index="'+i+'">Öppna kombinationen</button></article>').join('')+'</div>';
}catch(error){notify(error.message);}}
// Preview frames may block native form submission before a submit event fires.
// Buttons and Enter therefore run the local generator directly.
$('generate').addEventListener('click',generate);$('randomize').addEventListener('click',randomAdventure);$('seed').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();generate();}});
$('recreate').addEventListener('click',()=>generateFromSeed($('skeleton').value,$('seed').value));
$('wild-controls').addEventListener('change',e=>{if(e.target.id==='skeleton')mode();else if(['cause','identifier','resistance','environment'].includes(e.target.id)&&$('skeleton').value==='missing_person')updateParts();generate();});$('wild-controls').addEventListener('submit',e=>{e.preventDefault();generate();});$('compare').addEventListener('click',compare);
document.addEventListener('submit',e=>{if(e.target.id!=='own-form')return;e.preventDefault();try{recordOwnSolution();}catch(error){notify(error.message);}});
document.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b||b.disabled)return;try{
  if(b.dataset.action==='own')recordOwnSolution();
  if(b.dataset.action==='perform'){const input=$('time-'+b.dataset.id);world=performAxisAction(lab,world,b.dataset.id,input?{minutes:Number(input.value)}:{});render();notify('Insatsen är registrerad.');}
  if(b.dataset.action==='advance'){world=advanceAxisResistance(lab,world,lab.resistance.clock?15:undefined);render();}
  if(b.dataset.action==='reset'){world=newAxisWorld(lab);render();}
  if(b.dataset.action==='open'){const next=comparison[Number(b.dataset.index)];$('environment').value=next.environment.id;$('resistance').value=next.resistance.id;if(next.cause){$('cause').value=next.cause.id;$('identifier').value=next.identifier.id;updateParts();$('object').value=next.object.id;$('trail').value=next.trail.id;}load(next);$('result').scrollIntoView({behavior:'smooth',block:'start'});}
}catch(error){notify(error.message);}});
document.addEventListener('change',e=>{if(!e.target.matches('input[data-time]'))return;const method=e.target.closest('[data-method]');try{const ready=axisActionEligibility(lab,world,e.target.dataset.time,Number(e.target.value));method.querySelector('button').disabled=!ready.ready;method.querySelector('[data-blocker]').textContent=ready.ready?'':ready.missing.join(' ');}catch(error){method.querySelector('button').disabled=true;notify(error.message);}});
generate();
