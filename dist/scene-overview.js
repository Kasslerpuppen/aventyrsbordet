// Read-only scene projection. Adventure background and navigation stay outside it.
export const SCENE_OVERVIEW_VERSION='1.0.0';
export function sceneOverviewFor(entry){
 if(entry?.type!=='Scen')return null;
 const scene=entry.scene??{},sections=[];
 const add=(title,text,kind='support')=>{if(String(text??'').trim())sections.push({title,text:String(text),kind});};
 add('Läs högt för spelarna',scene.opening??entry.note,'read-aloud');
 add('Vad står på spel?',scene.stakes);
 if(Number(scene.minutes)>0)add('Speltid',`${scene.minutes} minuter`);
 add('Möjliga vägar',scene.paths);
 add('Alternativ uppläsning',scene.alternativeOpening?.read,'read-aloud');
 add('Alternativt uppdrag',scene.alternativeOpening?.assignment);
 add('Ledtrådar och spelledarstöd',scene.notes);
 add('Utfall',scene.outcome);
 return {id:'scene-overview-'+entry.id,type:'Scenöversikt',name:entry.name,sceneId:entry.id,parent:entry.id,contract:'aventyrsbordet.scene-overview',version:SCENE_OVERVIEW_VERSION,sections};
}
export function sceneOverviewBody(overview){
 const body=document.createElement('div');body.className='scene-overview-content';
 for(const section of overview.sections){const block=document.createElement('section'),title=document.createElement('h3'),copy=document.createElement(section.kind==='read-aloud'?'blockquote':'p');title.textContent=section.title;copy.textContent=section.text;block.append(title,copy);body.append(block);}
 if(!overview.sections.length){const empty=document.createElement('p');empty.textContent='Scenen saknar innehåll ännu.';body.append(empty);}
 return body;
}
