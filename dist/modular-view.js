import {expeditionReading as expeditionReading11} from './expedition11-engine.js';
import {expeditionReading} from './expedition-engine.js';
import {reviewReading} from './review-engine.js';
import {spreadReading} from './spread-engine.js';
import {rescueReading} from './rescue-engine.js';
import {adventureReading} from './adventure-edition6.js';
import {modularResolution,threatConsequence} from './modular-engine.js';
import {compositionReading} from './composition-view.js';
import {blueprintReading} from './blueprint-view.js';

export const effectDescriptions = {
  controlHeld: 'Motparten kan inte längre genomföra sitt ursprungliga ingrepp här.',
  pressureActive: 'Motpartens ursprungliga plan är avbruten.',
  peopleExposed: 'De berörda har fått den hjälp eller passage som behövdes.',
  needSecured:'En kontrollerad oberoende ersättning finns även om originalet förloras.'
};

export const effectDescriptionsFor=a=>a.situation?.effectDescriptions??effectDescriptions;
export function effectText(a,plan,key){
  if(![5,6,7,8,9,10,11,12].includes(a.situation?.contentVersion)||plan.effects[key])return effectDescriptionsFor(a)[key];
  const negative={peopleExposed:'Det prioriterade behovet är tillgodosett.',controlHeld:'Det ursprungliga hindret eller angreppet är avbrutet.',pressureActive:'Den aktuella utvecklingen är stoppad.',turnReturned:'Den gemensamma kapaciteten är upptagen av den registrerade användningen.'};
  if(negative[key])return negative[key];
  if(/^link\d+$/.test(key))return 'Förbindelse '+(Number(key.slice(4))+1)+' kan inte längre föra påverkan vidare.';
  if(/^affected\d+$/.test(key))return 'Påverkan är avlägsnad vid plats '+(Number(key.slice(8))+1)+'.';
  return 'Detta gäller inte längre: '+effectDescriptionsFor(a)[key];
}

export function focusMarkup(a, {text, esc}) {
  const focus = a.situation.focus;
  if (!focus) return '';
  return '<section class="focus-brief"><div class="eyebrow">'+(a.situation.contentVersion===4?'VERKSAMHETER OCH RESURSER':a.situation.contentVersion===3?'GESTALTNING':'DET KONFLIKTEN KRETSAR KRING')+'</div><h3>' +
    esc(focus.label) + '</h3><p>' + text(focus.properties) + '</p></section>';
}

export function interventionsMarkup(a, {text, esc}) {
  const s = a.situation;
  if (s.version !== 3) return '';
  return '<section class="causal-section"><div class="panel-head"><h3>Insatser med olika följder</h3></div>' +
    '<p class="field-help">Välj, kombinera eller hitta på en egen insats. Förändringarna registreras först när de har genomförts i spelet.</p>' +
    '<div class="intervention-grid">' + s.approaches.map(plan => {
      const scene = a.scenes.find(scene => scene.key === plan.sceneKey);
      return '<article class="intervention-card"><h4><a href="#scene-' + esc(scene.id) + '">' + text(plan.label) +
        '</a></h4><p class="meta">'+([5,6,7,8,9,10,11,12].includes(s.contentVersion)?'Plats: ':'Vid ') + text('[site.' + plan.sceneKey + ']') + '</p><p>' + text([5,6,7,8,9,10,11,12].includes(s.contentVersion)?plan.action:plan.success) +
        '</p><ul>' + Object.keys(plan.effects).map(key => '<li>' + esc(effectText(a,plan,key)) + '</li>').join('') + '</ul></article>';
    }).join('') + '</div></section>';
}

export function endingsMarkup(a, {text, esc}) {
  const s = a.situation;
  if (s.version !== 3) return '';
  return '<section class="causal-section ending-options"><h3>När är situationen avgjord?</h3>' +
    '<p class="field-help">Avgör vad som faktiskt har förändrats. Ett avslut kräver ingen bestämd slutscen.</p>' +
    '<div class="ending-grid">' + s.endings.map(ending => '<article><h4>' + esc(ending.label) + '</h4><p>' +
      text(ending.text) + '</p></article>').join('') + '</div></section>';
}

export function resolutionMarkup(a, world, {text, esc}) {
  if (a.situation.version !== 3 || !world) return '';
  const result = modularResolution(a, world);
  return '<div class="resolution-note" role="status"><div class="eyebrow">LÄGET JUST NU</div><strong>' +
    esc(result?.label ?? 'Situationen är fortfarande öppen') + '</strong><p>' +
    (result?text(result.text):a.situation.contentVersion===8?'Förbannelsen är ännu inte bruten. Följ upp både källan och dem som redan drabbats.':'En stoppad plan hjälper inte automatiskt de berörda. Ange vilka insatser som faktiskt har genomförts.') +
    '</p><p class="field-help">Avsluta äventyret när gruppens faktiska utfall är noterat.</p></div>';
}

export function readingMarkup(a, scene, world, {text}) {
  const s = a.situation;
  if(s?.contentVersion===11){const current=expeditionReading11(a,scene,world);return '<div class="read-aloud"><div class="eyebrow">'+(current?'LÄGET PÅ PLATSEN':'LÄS UPP')+'</div><p>'+text(current??scene.read)+'</p></div>';}
  if(s?.contentVersion===12&&s.config.family==='expedition'){const current=expeditionReading11(a,scene,world);return '<div class="read-aloud"><div class="eyebrow">'+(current?'LÄGET PÅ PLATSEN':'LÄS UPP')+'</div><p>'+text(current??scene.read)+'</p></div>';}
  if(s?.contentVersion===10){const current=expeditionReading(a,scene,world);return '<div class="read-aloud"><div class="eyebrow">'+(current?'LÄGET PÅ PLATSEN':'LÄS UPP')+'</div><p>'+text(current??scene.read)+'</p></div>';}
  if(s?.contentVersion===9){const current=reviewReading(a,scene,world);return '<div class="read-aloud"><div class="eyebrow">'+(current?'LÄGET PÅ PLATSEN':'LÄS UPP')+'</div><p>'+text(current??scene.read)+'</p></div>';}
  if(s?.contentVersion===8){const current=spreadReading(a,scene,world);return '<div class="read-aloud"><div class="eyebrow">'+(current?'LÄGET PÅ PLATSEN':'LÄS UPP')+'</div><p>'+text(current??scene.read)+'</p></div>';}
  if(s?.contentVersion===7){const current=rescueReading(a,scene,world);return '<div class="read-aloud"><div class="eyebrow">'+(current?'LÄGET PÅ PLATSEN':'LÄS UPP')+'</div><p>'+text(current??scene.read)+'</p></div>';}
  if(s?.contentVersion===6){const current=adventureReading(a,scene,world);return '<div class="read-aloud"><div class="eyebrow">'+(current?'LÄGET PÅ PLATSEN':'LÄS UPP')+'</div><p>'+text(current??scene.read)+'</p></div>';}
  if(s?.contentVersion===5){const current=blueprintReading(a,scene,world);return '<div class="read-aloud"><div class="eyebrow">'+(current?'LÄGET PÅ PLATSEN':'LÄS UPP')+'</div><p>'+text(current??scene.read)+'</p></div>';}
  if(s?.contentVersion===4){const current=compositionReading(a,scene,world);return '<div class="read-aloud"><div class="eyebrow">'+(current?'LÄGET PÅ PLATSEN':'LÄS UPP')+'</div><p>'+text(current??scene.read)+'</p></div>';}
  const changed = s?.version === 3 && scene.key === s.focusKey && world?.steps[s.threat.steps.at(-1).id] === 'happened';
  if (!changed) return '<div class="read-aloud"><div class="eyebrow">LÄS UPP</div><p>' + text(scene.read) + '</p></div>';
  return '<div class="read-aloud"><div class="eyebrow">'+(s.contentVersion>=2?'EFTER DEN REGISTRERADE FÖLJDEN':'PLATSEN EFTER DET REGISTRERADE INGREPPET')+'</div><p>' +
    text(threatConsequence(a,s.threat.steps.at(-1),world)) + '</p><p class="field-help">Utgå även från gruppens senare handlingar och spelade utfall.</p>' +
    '<details><summary>Beskrivningen före ingreppet</summary><p>' + text(scene.read) + '</p></details></div>';
}
