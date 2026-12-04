export function scenarioOverviewMarkup(a, {esc, text, play = false}) {
  const snapshot = a.scenario;
  return (play?'<p><strong>Uppdraget</strong> '+text(snapshot.fields.assignment)+'</p>':'')+
    '<details class="situation-options"><summary>Förlopp om gruppen väntar</summary><dl>'+
    snapshot.clock.map(step=>'<dt>'+text(step.trigger)+'</dt><dd>'+text(step.consequence)+'</dd>').join('')+
    '</dl></details><p><strong>Vid avslut:</strong> '+text(a.reward)+'</p>'+
    '<p class="meta">Frö: '+esc(snapshot.seed)+'</p>';
}

export function scenarioSceneMarkup(a, scene, {text, btn, placeLink, play = false, active = false}) {
  const {hearths,dogs}=a.scenario;
  const towns=hearths&&(scene.key==='refuge'||play&&scene.key==='focus')
    ? '<details class="situation-options"><summary>De sju härdorterna</summary><ul>'+hearths.map(row=>
      '<li>'+placeLink(row.placeId)+'<p>'+text(row.brief)+'</p></li>').join('')+'</ul></details>' : '';
  const pack=dogs?.site===scene.key
    ? '<div class="situation-option"><h4>De vita hundarna</h4><p>'+dogs.count+' hundar. '+text(dogs.action)+'</p><p><strong>Passera utan strid</strong> '+text(dogs.avoid)+'</p></div>' : '';
  const links = play ? a.scenes.filter(other=>other.id!==scene.id).map(other=>
    btn('Visa '+text(other.title,true),'preview-scene',{id:other.id},'ghost small')).join('') : '';
  const details = a.scenario.routes.map((route,index)=>{
    if(!route.sites.includes(scene.key))return '';
    const support=a.scenario.epicBrief?.heading===route.label
      ? '<p>'+text(a.scenario.fields.expertRole)+' '+text(a.scenario.fields.briefAssignment)+'</p>' : '';
    return '<article class="situation-option"><h4>'+text(route.label)+'</h4><p>'+
      text(route.action)+'</p>'+support+'<dl>'+[['Möjligt utfall',route.success],['Pris eller följd',route.cost],['Vid bakslag',route.setback]]
        .map(([label,value])=>'<dt>'+label+'</dt><dd>'+text(value)+'</dd>').join('')+'</dl>'+
      (play&&active?btn('Notera spelat utfall','scene-outcome',{adventureId:a.id,sceneId:scene.id,scenarioRoute:index},'small ghost','edit'):'')+
      '</article>';
  }).join('');
  return towns+pack+(details?'<details class="situation-options" open><summary>Handlingsvägar här</summary>'+details+'</details>':'')+
    (links?'<div class="actions" aria-label="Visa annan spelplats">'+links+'</div>':'');
}

export function scenarioBriefMarkup(a, {text}, controls='') {
  const {epicBrief,paragraphs}=a.scenario;
  const paragraph=value=>'<p>'+text(value)+'</p>';
  const content=epicBrief
    ? paragraphs.slice(0,2).map(paragraph).join('')+'<h3>'+text(epicBrief.heading)+'</h3>'+
      paragraph(paragraphs.slice(2,4).join(' '))+paragraph(paragraphs[4])
    : paragraphs.map(paragraph).join('');
  return '<details class="situation-options" open><summary>Berättelseöverblick för DM</summary>'+
    (epicBrief?.crisisLabel?'<h3>'+text(epicBrief.crisisLabel)+'</h3>':'')+controls+content+'</details>';
}
