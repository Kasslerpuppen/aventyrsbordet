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

export function scenarioSceneMarkup(a,scene,{text,btn,placeLink,play=false,active=false}){
  const p=a.scenario,source=p?.scener?.find(item=>item.id===scene.id);
  if(!source)return '';
  const location=placeLink?placeLink(scene.placeId):text(source.plats.name);
  const actions=play&&active?btn('Notera spelat utfall','scene-outcome',{adventureId:a.id,sceneId:scene.id},'small ghost','edit'):'';
  return `<section class="generated-scene-support"><p><strong>Plats:</strong> ${location}</p><blockquote>${text(source['läs högt'])}</blockquote><p><strong>Situation:</strong> ${text(source.situation)}</p><p><strong>Rollpersonerna kan:</strong> ${text(source.handling)}</p><dl><dt>Framgång</dt><dd>${text(source.framgang)}</dd><dt>Bakslag</dt><dd>${text(source.misslyckande)}</dd></dl>${actions}</section>`;
}

export function scenarioBriefMarkup(a,{text},controls=''){
  const p=a.scenario;if(!p)return '';
  return '<details class="situation-options" open><summary>Äventyrsinnehåll för spelledaren</summary>'+controls+
    '<h3>'+text(p.bakgrund.titel)+'</h3>'+scenarioBackgroundMarkup(p,text)+
    '<p><strong>Orsak:</strong> '+text(p.bakgrund.fakta.orsak)+'</p><p><strong>Bevis:</strong> '+text(p.bakgrund.fakta.bevis)+'</p></details>';
}

export function scenarioFieldsMarkup(scene,esc){
 return scene.fields.map(field=>'<p><b>'+esc(field.label)+'</b> '+esc(field.text)+'</p>').join('');
}
