export function scenarioOverviewMarkup(a, {esc, text, play = false}) {
  const snapshot = a.scenario;
  return (play?'<p><strong>Uppdraget</strong> '+text(snapshot.fields.assignment)+'</p>':'')+
    '<details class="situation-options"><summary>Förlopp om gruppen väntar</summary><dl>'+
    snapshot.clock.map(step=>'<dt>'+text(step.trigger)+'</dt><dd>'+text(step.consequence)+'</dd>').join('')+
    '</dl></details><p><strong>Vid avslut:</strong> '+text(a.reward)+'</p>'+
    '<p class="meta">Frö: '+esc(snapshot.seed)+'</p>';
}

export function scenarioSceneMarkup(a, scene, {text, btn, play = false, active = false}) {
  const links = play ? a.scenes.filter(other=>other.id!==scene.id).map(other=>
    btn('Visa '+text(other.title,true),'preview-scene',{id:other.id},'ghost small')).join('') : '';
  const details = a.scenario.routes.map((route,index)=>{
    if(!route.sites.includes(scene.key))return '';
    return '<article class="situation-option"><h4>'+text(route.label)+'</h4><p>'+
      text(route.action)+'</p><dl>'+[['Möjligt utfall',route.success],['Pris eller följd',route.cost],['Vid bakslag',route.setback]]
        .map(([label,value])=>'<dt>'+label+'</dt><dd>'+text(value)+'</dd>').join('')+'</dl>'+
      (play&&active?btn('Notera spelat utfall','scene-outcome',{adventureId:a.id,sceneId:scene.id,scenarioRoute:index},'small ghost','edit'):'')+
      '</article>';
  }).join('');
  return (details?'<details class="situation-options" open><summary>Handlingsvägar här</summary>'+details+'</details>':'')+
    (links?'<div class="actions" aria-label="Visa annan spelplats">'+links+'</div>':'');
}

export function scenarioBriefMarkup(a, {text}) {
  return '<details class="situation-options" open><summary>Berättelseöverblick för DM</summary>'+
    a.scenario.paragraphs.map(paragraph=>'<p>'+text(paragraph)+'</p>').join('')+'</details>';
}
