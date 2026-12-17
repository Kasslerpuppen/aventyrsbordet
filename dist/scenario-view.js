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
  if(source.trials)return '<section class="generated-scene-support"><blockquote>'+text(source['läs högt'])+'</blockquote>'+scenarioFieldsMarkup(source,text)+'</section>';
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

// Keep contract fields available for export; suppress duplicate presentation only.
export function visibleScenarioFields(scene){const fields=scene.fields??[];if(scene.trials)return [...fields.slice(0,4),...(scene.testNote?[{label:"Så prövar ni spåren",text:scene.testNote}]:[]),fields[4],fields[7]];return fields.filter(f=>!(f.id==='quest'&&fields.some(x=>x.id==='gm-situation'&&x.text===f.text)));}
export function scenarioFieldsMarkup(scene,esc){
 if(scene.trials){
  const para=f=>'<p><b>'+esc(f.label)+'</b> '+esc(f.text)+'</p>';
  const group=(kind,title)=>{
   const rows=scene.trials.filter(t=>!t.methodFor&&t.kind===kind);if(!rows.length)return '';
   const evidence=kind==='evidence';
   const line=(label,value,cls)=>'<div class="roll-line '+cls+'"><b>'+label+'</b><span>'+esc(value)+'</span></div>';
   return '<div class="roll-group"><h4>'+title+'</h4>'+(evidence?'<p>'+esc(scene.testNote)+'</p>':'')+rows.map((t,i)=>'<details class="roll-card" '+(i?'':'open')+'><summary>'+(t.condition?'<small>'+esc(t.condition)+'</small>':'')+esc(t.task)+'</summary>'+line(evidence?'Stöd':'Lyckas',t.yes,'positive')+(evidence?line('Talar emot',t.against,'negative'):'')+line(evidence?'Oklart':'Misslyckas',t.no,evidence?'unclear':'negative')+(t.detail?'<details class="roll-more"><summary>'+(evidence?'Tolkning och nästa steg':'Villkor och tillvägagångssätt')+'</summary><p>'+esc(t.detail)+'</p></details>':'')+'</details>').join('')+'</div>';
  };
  return para(scene.fields[1])+group('evidence','Vad går att ta reda på?')+group('action','Vad gör rollpersonerna?')+para(scene.fields[7])+'<details><summary>Situation, personer och ledtrådar</summary>'+[0,2,3].map(i=>para(scene.fields[i])).join('')+'</details>';
 }
 return visibleScenarioFields(scene).map(field=>'<p><b>'+esc(field.label)+'</b> '+esc(field.text)+'</p>').join('');
}
