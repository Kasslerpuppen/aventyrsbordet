import {situationPaths,situationApproaches,situationCondition} from './situation.js';
import {compositionRequirementsMarkup} from './composition-view.js';
export function situationOverviewMarkup(a,{text}){
  if(!a.situation)return '';
  return '<div class="situation-brief"><h3>En situation att påverka</h3><p>Scenerna är möjliga möten och spår. Följ gruppens plan, återvänd vid behov och hoppa över scener som inte behövs.</p><p><strong>Ett möjligt mål:</strong> '+text(situationCondition(a))+'</p><p class="field-help">Ett annat slut kan vara lika spelbart. Bestäm vilka behov som tillgodoses och vilka frågor som blir kvar.</p></div>';
}
export function sceneOptionsMarkup(a,s,{text,esc,btn,play=false,active=false,world=null}){
  if(!a.situation)return '';
  const paths=situationPaths(a,s),approaches=a.situation.version===3?situationApproaches(a).filter(plan=>plan.siteKeys.includes(s.key)):s.kind==='focus'||a.situation.version===2?situationApproaches(a):[];
  const navigation=path=>{const next=a.scenes.find(scene=>scene.id===path.sceneId);return next?(play?btn('Visa: '+text(next.title,true),'preview-scene',{id:next.id},'ghost small'):'<a class="text-link" href="#scene-'+esc(next.id)+'">Se scen: '+text(next.title)+'</a>'):'';};
  const ways='<details class="situation-options"'+(play?' open':'')+'><summary>Vägar vidare · '+paths.length+'</summary><p class="field-help">Förslag att följa, kombinera eller lämna. Att visa en scen skapar inget mötesminne.</p>'+paths.map(path=>'<article class="situation-option"><h4>'+text(path.label)+'</h4><p>'+text(path.action)+'</p><p><strong>Det kan ge:</strong> '+text(path.gain)+'</p><p><strong>Pris eller risk:</strong> '+text(path.risk)+'</p>'+navigation(path)+'</article>').join('')+'</details>';
  const plans=approaches.length?'<details class="situation-options"><summary>Möjliga lösningar & följder</summary><p class="field-help">Följderna är förslag att anpassa efter vad som faktiskt händer.</p>'+approaches.map(plan=>'<article class="situation-option"><h4>'+text(plan.label)+'</h4>'+compositionRequirementsMarkup(a,plan,{esc,world,play,text})+'<p>'+text(plan.action)+'</p><dl><dt>Om planen går igenom</dt><dd>'+text(plan.success)+'</dd><dt>Om det kostar något</dt><dd>'+text(plan.cost)+'</dd><dt>Vid ett bakslag</dt><dd>'+text(plan.setback)+'</dd></dl>'+(play&&active?btn('Notera spelat utfall','scene-outcome',{adventureId:a.id,sceneId:s.id,approachId:plan.id},'small ghost','edit'):'')+'</article>').join('')+'</details>':'';
  return ways+plans;
}
const outcomeLabels={success:'Planen gick igenom',cost:'En lösning med ett pris',setback:'Ett bakslag',custom:'Eget utfall'};
export function outcomesMarkup(outcomes,{esc,displayDate,btn,context=null}){
  if(!outcomes?.length)return '';
  return '<div class="played-outcomes">'+outcomes.map(item=>'<article class="played-outcome'+(item.retracted?' retracted':'')+'"><div class="eyebrow">'+esc(item.retracted?'Återtagen notering':item.concludes?'Äventyret avslutat':outcomeLabels[item.kind])+' · '+esc(displayDate(item.at))+'</div><p><strong>'+esc(item.action)+'</strong></p><p class="pre">'+esc(item.consequence)+'</p>'+(item.worldChangesRetained?'<p class="field-help">Världsläget har ändrats efter den här noteringen och har behållits. Granska berörda villkor separat.</p>':'')+(item.worldChangesReverted?'<p class="field-help">Noteringens ändringar av världsläget har återställts.</p>':'')+(context&&!item.retracted?btn('Ångra utfallsnotering','retract-outcome',{...context,outcomeId:item.id},'ghost small'):'')+'</article>').join('')+'</div>';
}
