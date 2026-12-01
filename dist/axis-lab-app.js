import {generateAxisLab,compareAxisLab,labText,newAxisWorld,axisActionEligibility,performAxisAction,advanceAxisResistance,checkAxisLab,labEnvironments,labResistances} from './axis-lab-engine.js';

const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const raw=value=>labText(lab,value),text=value=>esc(raw(value));
let lab,world,comparison=[],toastTimer;
for(const [id,pool]of [['environment',labEnvironments],['resistance',labResistances]])$(id).innerHTML=pool.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.label)+'</option>').join('')+'<option value="Slumpa">Slumpa</option>';
$('environment').value='canal';$('resistance').value='profiteer';

function notify(message){$('toast').textContent=message;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',4000);}
function load(next){lab=next;world=newAxisWorld(lab);render();}
function generate(){const error=$('form-error');try{load(generateAxisLab({environment:$('environment').value,resistance:$('resistance').value,seed:$('seed').value}));error.hidden=true;$('comparison').innerHTML='';comparison=[];}catch(e){error.textContent=e.message;error.hidden=false;}}

function actionMarkup(p){
  const ready=axisActionEligibility(lab,world,p.id);
  const requirements=Object.entries(p.requires).map(([key,value])=>'<li class="'+(world.conditions[key]===value?'ready':'')+'">'+esc(key==='routeBlocked'&&!value?'Reservens passage behöver vara framkomlig.':!value&&['aAvailable','bAvailable'].includes(key)?'Den efterfrågade hjälpen är ännu inte frigjord.':lab.adventure.situation.conditionLabels[key]??key)+'</li>').join('');
  return '<div class="method"><h4>'+text(p.label)+'</h4><p>'+text(p.action)+'</p><p class="muted mini"><strong>Pris eller risk:</strong> '+text(p.cost)+'</p><ul class="requirements">'+requirements+'</ul><button type="button" data-action="perform" data-id="'+esc(p.id)+'"'+(ready.ready?'':' disabled')+'>Markera genomfört</button></div>';
}

function oppositionMarkup(){
  const r=lab.resistance,c=world.conditions,done=!c.peopleExposed&&!c.partnerWaiting;
  const clock=r.clock?'<ol class="clock">'+r.clock.map((step,i)=>'<li class="'+(i<world.stage?'happened':'')+'"><strong>'+esc(step.label)+(i<world.stage?' · inträffat':'')+'</strong><p class="muted mini">'+text(step.text)+'</p></li>').join('')+'</ol><button type="button" data-action="advance"'+(done||!c.resistanceActive||world.stage>=r.clock.length?' disabled':'')+'>Stormen når nästa steg</button>':'';
  const event=r.event?'<p class="muted mini">Registrera följande om det faktiskt inträffar i spelet.</p><button type="button" data-action="advance"'+(done||!c.resistanceActive||!Object.entries(r.event.requires).every(([k,v])=>c[k]===v)?' disabled':'')+'>'+esc(r.event.label)+'</button>':'';
  const actor=r.actor?'<p class="mini muted">'+esc(r.actor.name)+' · '+esc(r.actor.role)+'</p>':'';
  return '<section class="panel" id="resistance-panel"><div class="eyebrow">Motstånd</div><h2>'+esc(r.label)+'</h2>'+actor+(c.resistanceActive?'<p>'+text(r.intro)+'</p><p class="notice">'+text(r.signs)+'</p>':'<p class="notice">Motståndet har hanterats. Genomförda kostnader och löften finns kvar.</p><details><summary>Motståndets utgångsläge</summary><div><p>'+text(r.intro)+'</p><p>'+text(r.signs)+'</p></div></details>')+clock+event+'</section>';
}

function render(){
  const s=lab.adventure.situation,c=world.conditions,checks=checkAxisLab(lab),done=!c.peopleExposed&&!c.partnerWaiting;
  const remaining=[c.peopleExposed?lab.objective.first:null,c.partnerWaiting?lab.objective.second:null].filter(Boolean);
  const actors=s.actors.map(actor=>'<div class="fact"><h4>'+esc(lab.names[actor.key])+' · '+esc(actor.label)+'</h4><p>'+text(actor.goal)+'</p><p class="muted mini">'+text(actor.limit)+'</p></div>').join('');
  const places=s.locations.map(site=>'<article class="place"><h3>'+esc(site.name)+'</h3><p>'+text(site.see)+'</p><p><strong>Att göra:</strong> '+text(site.do)+'</p><p class="muted mini"><strong>Hinder:</strong> '+text(site.resistance)+'</p><p class="muted mini"><strong>Kan ge:</strong> '+text(site.gain)+'</p></article>').join('');
  const localControls=['aAvailable','bAvailable','routeBlocked'].map(key=>'<label class="check"><input type="checkbox" data-world="'+key+'"'+(c[key]?' checked':'')+'><span>'+esc(s.conditionLabels[key])+'</span></label>').join('');
  const history=world.events.length?'<ol class="log">'+world.events.map(e=>'<li>'+text(e.text)+(e.cost?'<p class="mini">'+text(e.cost)+'</p>':'')+'</li>').join(''):'<p class="muted mini">Inga insatser eller följder är registrerade.</p>';
  $('result').innerHTML='<div class="columns"><div><section class="panel"><div class="eyebrow">Grundhistoria: '+esc(s.story.label)+'</div><h2>'+esc(lab.environment.label)+'</h2><p class="mini muted">Samma mål och personer hålls fasta när du jämför axlarna.</p><h3>Startläge</h3><p>'+text(lab.adventure.hook)+'</p><div class="goal"><div class="eyebrow">Mål</div><p>'+text(s.goal)+'</p></div></section><section class="panel"><div class="eyebrow">Miljön formar möjligheterna</div><div class="facts"><div class="fact"><h3>Transport</h3><p>'+esc(lab.environment.vehicle.label)+'</p></div><div class="fact"><h3>Färdväg</h3><p>'+text('[site.source]')+'</p></div></div><p class="muted" style="margin-top:18px">'+text(lab.environment.setting)+'</p><details><summary>Personerna och deras behov</summary><div>'+actors+'</div></details><details><summary>Spelbara platser</summary><div>'+places+'</div></details></section></div><div>'+oppositionMarkup()+'<section class="panel"><div class="eyebrow">Pröva följderna</div><h2>Vad har gruppen gjort?</h2><div class="status"><strong>'+esc(done?'Båda målen är uppnådda':'Arbete återstår')+'</strong><p class="muted mini">'+(done?'Registrerade kostnader och löften finns kvar.':remaining.map(esc).join(' '))+'</p></div><details><summary>Möjliga insatser</summary><div id="methods">'+s.approaches.map(actionMarkup).join('')+'</div></details><details><summary>Notera egna lösningar</summary><div><p class="muted mini">Markera ett faktiskt åtagande eller en fungerande passage. Ett sådant besked utför inte huvuduppgifterna.</p><div class="checks">'+localControls+'</div></div></details><details'+(world.events.length?' open':'')+'><summary>Genomförda insatser och följder</summary><div>'+history+'</div></details><div class="actions" style="margin-top:18px"><button type="button" data-action="reset">Börja om provet</button></div></section></div></div><details class="panel"><summary>'+checks.checks.filter(x=>x.ok).length+' av '+checks.checks.length+' kontroller godkända</summary><div><ul>'+checks.checks.map(x=>'<li>'+esc(x.label)+'</li>').join('')+'</ul><p class="muted mini">Kontrollerna granskar sambanden. Läs även texten och bedöm om situationen känns spelbar.</p></div></details>';
}

function showComparison(){
  comparison=compareAxisLab({seed:$('seed').value});
  const goal=comparison[0].adventure.situation.goal;
  const sameGoal=comparison.every(x=>x.adventure.situation.goal===goal);
  $('comparison').innerHTML='<p class="notice">'+(sameGoal?'Alla nio har samma skelett och samma mål. Miljön och motståndet väljs var för sig.':'Målen skiljer sig. Granska kombinationerna.')+'</p><div class="comparison-grid">'+comparison.map((item,i)=>'<article class="comparison-card"><div class="eyebrow">'+esc(item.environment.label)+'</div><h3>'+esc(item.resistance.label)+'</h3><p><strong>Transport:</strong> '+esc(item.environment.vehicle.label)+'</p><p>'+esc(labText(item,item.resistance.intro))+'</p><button type="button" data-action="open" data-index="'+i+'">Öppna kombinationen</button></article>').join('')+'</div>';
}

$('lab-controls').addEventListener('submit',e=>{e.preventDefault();generate();});
$('compare').addEventListener('click',showComparison);
document.addEventListener('click',e=>{
  const button=e.target.closest('button[data-action]');if(!button||button.disabled)return;
  try{
    if(button.dataset.action==='perform'){world=performAxisAction(lab,world,button.dataset.id);render();notify('Insatsen är registrerad.');}
    if(button.dataset.action==='advance'){world=advanceAxisResistance(lab,world);render();notify('Motståndets följd är registrerad.');}
    if(button.dataset.action==='reset'){world=newAxisWorld(lab);render();}
    if(button.dataset.action==='open'){const next=comparison[Number(button.dataset.index)];$('environment').value=next.environment.id;$('resistance').value=next.resistance.id;load(next);$('result').scrollIntoView({behavior:'smooth',block:'start'});}
  }catch(error){notify(error.message);}
});
document.addEventListener('change',e=>{if(e.target.matches('input[data-world]')){world={...world,conditions:{...world.conditions,[e.target.dataset.world]:e.target.checked}};render();}});
generate();
