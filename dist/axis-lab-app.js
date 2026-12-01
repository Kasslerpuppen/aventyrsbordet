import {generateAxisLab,compareAxisLab,labText,newAxisWorld,axisActionEligibility,performAxisAction,advanceAxisResistance,checkAxisLab,labEnvironments,labResistances} from './axis-lab-engine.js';
import {labNPCMarkup} from './lab-npc-view.js';

const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const raw=value=>labText(lab,value),text=value=>esc(raw(value));
let lab,world,comparison=[],toastTimer;
for(const [id,pool]of [['environment',labEnvironments],['resistance',labResistances]])$(id).innerHTML=pool.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.label)+'</option>').join('')+'<option value="Slumpa">Slumpa</option>';
$('environment').value='canal';$('resistance').value='profiteer';
function notify(message){$('toast').textContent=message;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',6000);}
function load(next){lab=next;world=newAxisWorld(lab);render();}
function generate(){const error=$('form-error');try{load(generateAxisLab({environment:$('environment').value,resistance:$('resistance').value,seed:$('seed').value}));error.hidden=true;$('comparison').innerHTML='';comparison=[];}catch(e){error.textContent=e.message;error.hidden=false;}}
function requirement(key,value){
  if(['peopleExposed','partnerWaiting'].includes(key))return (value?'Återstår: ':'Uppnått: ')+raw(lab.adventure.situation.conditionLabels[key]);
  if(['aAvailable','bAvailable'].includes(key)&&!value)return 'Hjälpen är ännu inte frigjord.';
  if(key==='routeBlocked'&&!value)return 'Reservens passage är öppen.';
  if(key==='workProtected'&&!value)return 'Arbetsplatsen saknar ännu väderskydd.';
  if(key==='routeProtected'&&!value)return 'En skyddad färdväg återstår att ordna.';
  if(key==='reliefDelivered'&&!value)return 'Den första hjälpen återstår att leverera.';
  return lab.adventure.situation.conditionLabels[key]??key;
}
function actionMarkup(p){
  const ready=axisActionEligibility(lab,world,p.id);
  const requirements=Object.entries(p.requires).map(([key,value])=>'<li class="'+(world.conditions[key]===value?'ready':'')+'">'+esc(requirement(key,value))+'</li>').join('');
  const time=lab.resistance.clock?'<label class="mini">Tid att registrera (minuter)<input type="number" id="time-'+esc(p.id)+'" data-time="'+esc(p.id)+'" min="0" max="600" step="1" value="'+p.minutes+'"></label>':'';
  return '<div class="method" data-method="'+esc(p.id)+'"><h4>'+text(p.label)+'</h4><p>'+text(p.action)+'</p><p class="muted mini"><strong>Pris eller risk:</strong> '+text(p.cost)+'</p><ul class="requirements">'+requirements+'</ul><p class="mini error" data-blocker>'+(!ready.ready?esc(ready.missing.join(' ')):'')+'</p>'+time+'<button type="button" data-action="perform" data-id="'+esc(p.id)+'"'+(ready.ready?'':' disabled')+'>Markera genomfört</button></div>';
}
function oppositionMarkup(){
  const r=lab.resistance,c=world.conditions,done=!c.peopleExposed&&!c.partnerWaiting;
  const clock=r.clock?'<p class="notice"><strong>'+world.elapsedMinutes+' minuter har gått.</strong> Insatserna för tiden framåt när de registreras.</p><ol class="clock">'+r.clock.map((step,i)=>'<li class="'+(i<world.stage?'happened':'')+'"><strong>'+step.atMinutes+' min · '+esc(step.label)+(i<world.stage?' · inträffat':'')+'</strong><p class="muted mini">'+text(step.text)+'</p></li>').join('')+'</ol><button type="button" data-action="advance"'+(done?' disabled':'')+'>Registrera 15 minuter utan insats</button>':'';
  const event=r.event?'<p class="muted mini">Registrera om det inträffar i spelet.</p><button type="button" data-action="advance"'+(done||!c.resistanceActive||!Object.entries(r.event.requires).every(([k,v])=>c[k]===v)?' disabled':'')+'>'+esc(r.event.label)+'</button>':'';
  const actor=r.actor?'<p class="mini muted">'+esc(r.actor.name)+' · '+esc(r.actor.role)+'</p>':'';
  const initial='<p>'+text(r.intro)+'</p><p class="notice">'+text(r.signs)+'</p>'+(r.details?'<p>'+text(r.details)+'</p>':'');
  return '<section class="panel" id="resistance-panel"><div class="eyebrow">Motstånd</div><h2>'+esc(r.label)+'</h2>'+actor+(c.resistanceActive?initial:'<p class="notice">'+(r.clock?'Båda skydden är ordnade. Stormen kan fortsätta utan att stoppa insatserna.':'Motståndet har hanterats.')+'</p><details><summary>Motståndets utgångsläge</summary><div>'+initial+'</div></details>')+clock+event+'</section>';
}
function render(){
  const s=lab.adventure.situation,c=world.conditions,checks=checkAxisLab(lab),done=!c.peopleExposed&&!c.partnerWaiting;
  const remaining=[c.peopleExposed?lab.objective.first:null,c.partnerWaiting?lab.objective.second:null].filter(Boolean);
  const actors=s.actors.map(actor=>'<div class="fact"><h4>'+esc(lab.names[actor.key])+' · '+esc(actor.label)+'</h4><p>'+text(actor.goal)+'</p><p class="muted mini">'+text(actor.limit)+'</p></div>').join('');
  const places=s.locations.map(site=>'<article class="place"><h3>'+esc(site.name)+'</h3><p>'+text(site.see)+'</p><p><strong>Att göra:</strong> '+text(site.do)+'</p><p class="muted mini"><strong>Hinder:</strong> '+text(site.resistance)+'</p><p class="muted mini"><strong>Här finns:</strong> '+text(site.gain)+'</p></article>').join('');
  const localControls=['aAvailable','bAvailable','routeBlocked'].map(key=>'<label class="check"><input type="checkbox" data-world="'+key+'"'+(c[key]?' checked':'')+'><span>'+esc(s.conditionLabels[key])+'</span></label>').join('');
  const history=world.events.length?'<ol class="log">'+world.events.map(e=>'<li>'+(lab.resistance.clock?'<strong>'+e.atMinutes+' min · </strong>':'')+text(e.text)+(e.cost?'<p class="mini">'+text(e.cost)+'</p>':'')+'</li>').join(''):'<p class="muted mini">Inga insatser eller följder är registrerade.</p>';
  $('result').innerHTML='<div class="columns"><div><section class="panel"><div class="eyebrow">Grundhistoria: '+esc(s.story.label)+'</div><h2>'+esc(lab.environment.label)+'</h2><h3>Startläge</h3><p>'+text(lab.adventure.hook)+'</p><div class="goal"><div class="eyebrow">Mål</div><p>'+text(s.goal)+'</p></div><p class="muted mini" style="margin-top:16px">'+text(lab.adventure.stakes)+'</p></section><section class="panel"><div class="eyebrow">Miljön formar möjligheterna</div><div class="facts"><div class="fact"><h3>Transport</h3><p>'+esc(lab.environment.vehicle.label)+'</p></div><div class="fact"><h3>Lastens färdväg</h3><p>'+esc(lab.environment.deliveryRoute)+'</p></div></div><p style="margin-top:18px">'+text(lab.environment.setting)+'</p><p class="muted">'+text(lab.environment.routeDescription)+'</p><p class="mini muted"><strong>Väg till den extra transporten:</strong> '+text('[site.source]')+'.</p><details><summary>Personerna och deras behov</summary><div>'+actors+'</div></details><details><summary>Platsernas utgångsläge</summary><div>'+places+'</div></details></section>'+labNPCMarkup(lab,esc,value=>labText(lab,value))+'</div><div>'+oppositionMarkup()+'<section class="panel"><div class="eyebrow">Pröva följderna</div><h2>Vad har gruppen gjort?</h2><div class="status"><strong>'+esc(done?'Båda målen är uppnådda':'Arbete återstår')+'</strong><p class="muted mini">'+(done?'Notera kvarvarande löften och följder.':remaining.map(esc).join(' '))+'</p></div><p class="mini muted">Registrera insatsen när gruppen har genomfört den i spelet.</p><details><summary>Möjliga insatser</summary><div id="methods">'+s.approaches.map(actionMarkup).join('')+'</div></details><details><summary>Notera egna lösningar</summary><div><p class="muted mini">Notera hjälpen som gruppen ordnat och om reservens passage är framkomlig. Uppgifterna behöver fortfarande utföras.</p><div class="checks">'+localControls+'</div></div></details><details'+(world.events.length?' open':'')+'><summary>Genomförda insatser och följder</summary><div>'+history+'</div></details><div class="actions" style="margin-top:18px"><button type="button" data-action="reset">Börja om provet</button></div></section></div></div><details class="panel"><summary>'+checks.checks.filter(x=>x.ok).length+' av '+checks.checks.length+' kontroller godkända</summary><div><ul>'+checks.checks.map(x=>'<li>'+esc(x.label)+'</li>').join('')+'</ul><p class="muted mini">Sambanden kontrolleras. Spelledaren avgör vad gruppens insatser åstadkommer i spelet.</p></div></details>';
}
function showComparison(){
  comparison=compareAxisLab({seed:$('seed').value});
  $('comparison').innerHTML='<p class="notice">Samma skelett, mål och personer. Miljön och motståndet väljs var för sig.</p><div class="comparison-grid">'+comparison.map((item,i)=>'<article class="comparison-card"><div class="eyebrow">'+esc(item.environment.label)+'</div><h3>'+esc(item.resistance.label)+'</h3><p><strong>Transport:</strong> '+esc(item.environment.vehicle.label)+'</p><p>'+esc(labText(item,item.resistance.intro))+'</p><button type="button" data-action="open" data-index="'+i+'">Öppna kombinationen</button></article>').join('')+'</div>';
}
$('generate').addEventListener('click',generate);$('seed').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();generate();}});$('lab-controls').addEventListener('change',()=>generate());$('lab-controls').addEventListener('submit',e=>{e.preventDefault();generate();});$('compare').addEventListener('click',showComparison);
document.addEventListener('click',e=>{
  const button=e.target.closest('button[data-action]');if(!button||button.disabled)return;
  try{
    if(button.dataset.action==='perform'){const input=$('time-'+button.dataset.id);world=performAxisAction(lab,world,button.dataset.id,input?{minutes:Number(input.value)}:{});render();notify('Insatsen är registrerad.');}
    if(button.dataset.action==='advance'){world=advanceAxisResistance(lab,world,lab.resistance.clock?15:undefined);render();notify('Följden är registrerad.');}
    if(button.dataset.action==='reset'){world=newAxisWorld(lab);render();}
    if(button.dataset.action==='open'){const next=comparison[Number(button.dataset.index)];$('environment').value=next.environment.id;$('resistance').value=next.resistance.id;load(next);$('result').scrollIntoView({behavior:'smooth',block:'start'});}
  }catch(error){notify(error.message);}
});
document.addEventListener('change',e=>{
  if(e.target.matches('input[data-world]')){world={...world,conditions:{...world.conditions,[e.target.dataset.world]:e.target.checked}};render();}
  if(e.target.matches('input[data-time]')){try{const ready=axisActionEligibility(lab,world,e.target.dataset.time,Number(e.target.value)),method=e.target.closest('[data-method]');method.querySelector('button').disabled=!ready.ready;method.querySelector('[data-blocker]').textContent=ready.ready?'':ready.missing.join(' ');}catch(error){e.target.closest('[data-method]').querySelector('button').disabled=true;notify(error.message);}}
});
generate();
