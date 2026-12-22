export function scenarioOverviewMarkup(a,{esc,text,play=false}){
  const p=a.scenario;if(!p)return '';
  const title=text(p.grundhistoria.namn),opening=text(p['öppning']['läs högt']);
  return `<section class="generated-adventure-overview"><h3>${title}</h3>${play?'<p><strong>Uppdraget</strong> '+text(p['öppning'].uppdrag)+'</p>':''}<blockquote>${opening}</blockquote><p><strong>Om rollpersonerna misslyckas:</strong> ${text(p.misslyckande)}</p><p><strong>Mål:</strong> ${text(p.slutmal.mal)}</p></section><p class="meta">${esc(p.rike.namn)}</p>`;
}

export function scenarioBackgroundMarkup(p,text){
  const parts=p?.bakgrund?.delar??[];
  const groups=p?.generator?.format==='protector'?[[0],[1],[2,3],[4]]:parts.map((_,index)=>[index]);
  return groups.map(indexes=>{
    const paragraph=indexes.map(index=>parts[index]?.text).filter(Boolean).map(text).join(' ');
    return paragraph?(indexes[0]===2&&p.bakgrund.methodHead?'<h4>'+text(p.bakgrund.methodHead)+'</h4>':'')+'<p>'+paragraph+'</p>':'';
  }).join('');
}

const requirementLabel=requirement=>{
 if(!requirement)return '';
 if(requirement.kind==='path')return 'En fungerande väg till platsen krävs.';
 if(requirement.kind==='mandate')return 'Rätt person måste kunna ge sitt medgivande.';
 if(requirement.kind==='item')return 'Ett relevant föremål måste finnas till hands.';
 if(requirement.kind==='item-effect')return 'Föremålet måste kunna användas för den här metoden.';
 if(requirement.kind==='stock')return 'Den nödvändiga resursen måste räcka.';
 if(requirement.kind==='resolution-open')return 'Avgörandet måste fortfarande vara öppet.';
 if(requirement.kind==='cargo-pending')return 'Lastens faktiska läge måste fortfarande vara oavgjort.';
 if(requirement.kind==='known-route')return 'Den lokala vägen måste vara känd.';
 if(requirement.kind==='journey-route')return 'En fungerande färdled krävs.';
 if(requirement.kind==='knowledge-supported')return 'Belägget måste vara styrkt.';
 if(requirement.kind==='commitment-capacity')return 'Det lokala åtagandet måste räcka.';
 if(requirement.kind==='capacity')return 'Det måste finnas plats för åtgärden.';
 return '';
};
const technicalCheck=value=>typeof value==='string'&&/^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u.test(value.trim());
const structuredText=value=>{
 if(value==null)return '';
 if(typeof value==='string')return value;
 if(Array.isArray(value))return value.map(structuredText).filter(Boolean).join('; ');
 if(typeof value==='object'){
  const parts=[];
  if(value.actionId||value.action)parts.push('Efter den valda handlingen.');
  if(value.outcome)parts.push(({success:'Vid framgång.',failure:'Vid misslyckande.',waiting:'Vid väntan.'}[value.outcome]??'Efter det valda utfallet.'));
  for(const [key,item] of Object.entries(value))if(!['actionId','action','outcome'].includes(key)){const copy=structuredText(item);if(copy)parts.push(copy);}
  return parts.join(' ');
 }
 return String(value);
};
// Scene IDs such as "vid B1" are not part of player-facing conditions.
// Apply this at presentation time only; generator and saved source data remain intact.
export function displayConditionText(value){
 return String(value??'')
  .replace(/\b(?:vid|på|i|under|från|till|se)\s+[A-C]\d{1,2}\b/gi,'')
  .replace(/\b[A-C]\d{1,2}\b/gi,'')
  .replace(/\s+([,.;:!?])/g,'$1')
  .replace(/\s{2,}/g,' ')
  .trim();
}
export function actionCardPresentation(action,index=0){
 const requirements=action?.requirements??action?.condition?.requirements??[],checks=action?.checks??action?.condition?.checks??[],condition=action?.conditionText||[...requirements.map(requirementLabel),...checks.filter(check=>!technicalCheck(check))].filter(Boolean).join(' ');
 const routes=(action?.routes??[]).map((route,routeIndex)=>{
  const routeCondition=route.conditionText||[...(route.requirements??[]).map(requirementLabel),...(route.checks??[]).filter(check=>!technicalCheck(check))].filter(Boolean).join(' ');
  const routeCopy=route.approach||route.description,description=route.description&&route.description!==action.label?route.description:'';
  return {label:routeCopy?`Tillträde via ${routeCopy}`:`Alternativ väg ${routeIndex+1}`,description,condition:routeCondition&&routeCondition!==condition?displayConditionText(routeCondition):''};
 });
 return {label:action?.label||`Handling ${index+1}`,condition:displayConditionText(condition),routes,success:action?.success||action?.consequences?.success||'',failure:action?.failure||action?.consequences?.failure||''};
}
export function afterplayPresentation(afterplay){
 return {title:afterplay?.title??'Efterspel',condition:displayConditionText(afterplay?.conditionText??structuredText(afterplay?.condition)),guidance:afterplay?.guidanceText??structuredText(afterplay?.guidance),consequences:afterplay?.consequencesText??structuredText(afterplay?.consequences)};
}
export function scenarioActionCardsMarkup(actions,esc){
 return (actions??[]).map((action,index)=>{
  const model=actionCardPresentation(action,index),routes=model.routes.map((route,routeIndex)=>{
   const body=[route.description,route.condition?'<p><b>Villkor:</b> '+esc(route.condition)+'</p>':''].filter(Boolean).map(value=>typeof value==='string'&&value.startsWith('<p>')?value:'<p>'+esc(value)+'</p>').join('');
   return body?'<details class="optimal-action-route" '+(routeIndex?'':'open')+'><summary>'+esc(route.label)+'</summary>'+body+'</details>':'<div class="optimal-action-route"><span class="optimal-action-route-label">'+esc(route.label)+'</span></div>';
  }).join('');
  return '<details class="optimal-action-card"><summary><span>'+esc(model.label)+'</span></summary><div class="optimal-action-body">'+(model.condition?'<p class="optimal-action-condition"><b>Villkor:</b> '+esc(model.condition)+'</p>':'')+(routes||'')+'<div class="optimal-action-outcomes"><p><b>Framgång</b> '+esc(model.success)+'</p><p><b>Misslyckande</b> '+esc(model.failure)+'</p></div></div></details>';
 }).join('');
}
export function scenarioAfterplayCardsMarkup(afterplays,esc){
 return (afterplays??[]).map(afterplay=>{const model=afterplayPresentation(afterplay);return '<details class="optimal-afterplay-card"><summary>'+esc(model.title)+'</summary><div class="optimal-afterplay-body"><p><b>Villkor:</b> '+esc(model.condition)+'</p><p><b>Spelledarstöd:</b> '+esc(model.guidance)+'</p><p><b>Konsekvenser:</b> '+esc(model.consequences)+'</p><small>Utfallet avgörs i spel; det är inte markerat som inträffat.</small></div></details>';}).join('');
}

export function scenarioSceneMarkup(a,scene,{text,btn,placeLink,play=false,active=false}){
  const p=a.scenario,source=p?.scener?.find(item=>item.id===scene.id);
  if(!source)return '';
  if(source.trials)return '<section class="generated-scene-support"><blockquote>'+text(source['läs högt'])+'</blockquote>'+scenarioFieldsMarkup(source,text)+'</section>';
  const location=placeLink?placeLink(scene.placeId):text(source.plats.name);
  const actions=play&&active?btn('Notera spelat utfall','scene-outcome',{adventureId:a.id,sceneId:scene.id},'small ghost','edit'):'';
  const actionCards=source.actions?.length?scenarioActionCardsMarkup(source.actions,text):'<p><strong>Rollpersonerna kan:</strong> '+text(source.handling)+'</p><dl><dt>Framgång</dt><dd>'+text(source.framgang)+'</dd><dt>Bakslag</dt><dd>'+text(source.misslyckande)+'</dd></dl>';
  const afterplays=source.afterplays?.length?'<section class="optimal-afterplays"><h4>Villkorade efterspel</h4>'+scenarioAfterplayCardsMarkup(source.afterplays,text)+'</section>':'';
  return `<section class="generated-scene-support"><p><strong>Plats:</strong> ${location}</p><blockquote>${text(source['läs högt'])}</blockquote><p><strong>Situation:</strong> ${text(source.situation)}</p>${actionCards}${afterplays}${actions}</section>`;
}

export function scenarioBriefMarkup(a,{text},controls=''){
  const p=a.scenario;if(!p)return '';
  return '<details class="situation-options" open><summary>Äventyrsinnehåll för spelledaren</summary>'+controls+
    '<h3>'+text(p.bakgrund.titel)+'</h3>'+scenarioBackgroundMarkup(p,text)+
    '<p><strong>Orsak:</strong> '+text(p.bakgrund.fakta.orsak)+'</p><p><strong>Bevis:</strong> '+text(p.bakgrund.fakta.bevis)+'</p></details>';
}

// Keep contract fields available for export; suppress duplicate presentation only.
export function visibleScenarioFields(scene){const fields=scene.fields??[];if(scene.trials)return [...fields.slice(0,4),...(scene.testNote?[{label:"Så prövar ni spåren",text:scene.testNote}]:[]),fields[4],fields[7]];const hasActions=Array.isArray(scene.actions)&&scene.actions.length>0;return fields.filter(f=>!(f.id==='quest'&&fields.some(x=>x.id==='gm-situation'&&x.text===f.text))&&!(hasActions&&['possible-paths','success-consequences','failure-consequences'].includes(f.id)));}
export function scenarioFieldsMarkup(scene,esc){
 if(scene.trials){
  const para=f=>'<p><b>'+esc(f.label)+'</b> '+esc(f.text)+'</p>';
  const group=(kind,title)=>{
   const rows=scene.trials.filter(t=>!t.methodFor&&t.kind===kind);if(!rows.length)return '';
   const evidence=kind==='evidence';
   const line=(label,value,cls)=>'<div class="roll-line '+cls+'"><b>'+label+'</b><span>'+esc(value)+'</span></div>';
   return '<div class="roll-group"><h4>'+title+'</h4>'+(evidence?'<p>'+esc(scene.testNote)+'</p>':'')+rows.map((t,i)=>'<details class="roll-card" '+(i?'':'open')+'><summary>'+(t.condition?'<small>'+esc(displayConditionText(t.condition))+'</small>':'')+esc(t.task)+'</summary>'+line(evidence?'Stöd':'Lyckas',t.yes,'positive')+(evidence?line('Talar emot',t.against,'negative'):'')+line(evidence?'Oklart':'Misslyckas',t.no,evidence?'unclear':'negative')+(t.detail?'<details class="roll-more"><summary>'+(evidence?'Tolkning och nästa steg':'Villkor och tillvägagångssätt')+'</summary><p>'+esc(t.detail)+'</p></details>':'')+'</details>').join('')+'</div>';
  };
  return para(scene.fields[1])+group('evidence','Vad går att ta reda på?')+group('action','Vad gör rollpersonerna?')+para(scene.fields[7])+'<details><summary>Situation, personer och ledtrådar</summary>'+[0,2,3].map(i=>para(scene.fields[i])).join('')+'</details>';
 }
 const fields=visibleScenarioFields(scene);
 return fields.map(field=>'<p><b>'+esc(field.label)+'</b> '+esc(field.text)+'</p>').join('')+(scene.actions?.length?scenarioActionCardsMarkup(scene.actions,esc):'')+(scene.afterplays?.length?'<section class="optimal-afterplays"><h4>Villkorade efterspel</h4>'+scenarioAfterplayCardsMarkup(scene.afterplays,esc)+'</section>':'');
}
