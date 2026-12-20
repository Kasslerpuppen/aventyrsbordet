// Read-only scene projection. Adventure background and navigation stay outside it.
import {actionCardPresentation,afterplayPresentation} from './scenario-view.js';
export const SCENE_OVERVIEW_VERSION='1.0.0';
export function sceneOverviewFor(entry){
 if(entry?.type!=='Scen')return null;
 const scene=entry.scene??{},sections=[],actions=Array.isArray(scene.actions)?scene.actions:[],afterplays=Array.isArray(scene.afterplays)?scene.afterplays:[];
 const add=(title,text,kind='support')=>{if(String(text??'').trim())sections.push({title,text:String(text),kind});};
 add('Läs högt för spelarna',scene.opening??entry.note,'read-aloud');
 add('Vad står på spel?',scene.stakes);
 if(Number(scene.minutes)>0)add('Speltid',`${scene.minutes} minuter`);
 if(!actions.length)add('Möjliga vägar',scene.paths);
 add('Alternativ uppläsning',scene.alternativeOpening?.read,'read-aloud');
 add('Alternativt uppdrag',scene.alternativeOpening?.assignment);
 add('Ledtrådar och spelledarstöd',scene.notes);
 add('Utfall',scene.outcome);
 return {id:'scene-overview-'+entry.id,type:'Scenöversikt',name:entry.name,sceneId:entry.id,parent:entry.id,contract:'aventyrsbordet.scene-overview',version:SCENE_OVERVIEW_VERSION,sections,...(actions.length?{actions}:{}),...(afterplays.length?{afterplays}: {})};
}
export function sceneOverviewBody(overview){
 const body=document.createElement('div');body.className='scene-overview-content';
 for(const section of overview.sections){const block=document.createElement('section'),title=document.createElement('h3'),copy=document.createElement(section.kind==='read-aloud'?'blockquote':'p');title.textContent=section.title;copy.textContent=section.text;block.append(title,copy);body.append(block);}
 if(overview.actions?.length){
  const block=document.createElement('section'),title=document.createElement('h3');title.textContent='Spelarhandlingar';block.append(title);
  for(const [index,action] of overview.actions.entries()){
   const model=actionCardPresentation(action,index);
   const card=document.createElement('details');card.className='scene-action-card';
   const summary=document.createElement('summary');summary.textContent=model.label;card.append(summary);
   const body=document.createElement('div');body.className='scene-action-card-body';
   const condition=document.createElement('p');condition.textContent='Villkor: '+(model.condition||'Villkor finns i handlingsunderlaget.');body.append(condition);
   const success=document.createElement('p');success.textContent='Framgång: '+model.success;body.append(success);
   const failure=document.createElement('p');failure.textContent='Misslyckande: '+model.failure;body.append(failure);
   if(model.routes.length){const routes=document.createElement('details');routes.className='scene-action-routes';const routeSummary=document.createElement('summary');routeSummary.textContent='Alternativa vägar';routes.append(routeSummary);for(const route of model.routes){const row=document.createElement('p');row.textContent=route.label+(route.description?`: ${route.description}`:'')+(route.condition?` Villkor: ${route.condition}`:'');routes.append(row);}body.append(routes);}
   card.append(body);block.append(card);
  }
  body.append(block);
 }
 if(overview.afterplays?.length){
  const block=document.createElement('section'),title=document.createElement('h3');title.textContent='Villkorade efterspel';block.append(title);
  for(const afterplay of overview.afterplays){const model=afterplayPresentation(afterplay),card=document.createElement('details');card.className='scene-afterplay-card';const summary=document.createElement('summary');summary.textContent=model.title;card.append(summary);const content=document.createElement('div');content.className='scene-afterplay-card-body';for(const [label,value] of [['Villkor',model.condition],['Spelledarstöd',model.guidance],['Konsekvenser',model.consequences]]){const p=document.createElement('p');p.textContent=label+': '+value;content.append(p);}const note=document.createElement('small');note.textContent='Utfallet avgörs i spel; det är inte markerat som inträffat.';content.append(note);card.append(content);block.append(card);}
  body.append(block);
 }
 if(!overview.sections.length){const empty=document.createElement('p');empty.textContent='Scenen saknar innehåll ännu.';body.append(empty);}
 return body;
}
