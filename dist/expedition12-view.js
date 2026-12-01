import {expeditionStoryMarkup as baseStory} from './expedition11-view.js';

export function routeChoicesMarkup(a,{text,esc}){
 const s=a.situation,plans=new Map(s.approaches.map(p=>[p.id,p])),sceneFor=key=>a.scenes.find(scene=>scene.key===key);
 const rows=s.edges.filter(edge=>edge.decisionApproachIds?.length).map(edge=>{
  const left=text('[site.'+edge.from+']'),right=text('[site.'+edge.to+']');
  const options=edge.decisionApproachIds.map(id=>plans.get(id)).filter(Boolean).map(plan=>{
   const scene=sceneFor(plan.sceneKey),changes=Object.entries(plan.effects).map(([key,value])=>(value?'Efter handlingen gäller: ':'Efter handlingen gäller inte längre: ')+text(s.conditionLabels[key])).join(' ');
   return '<li><a href="#scene-'+esc(scene.id)+'">'+text(plan.label)+'</a> <span class="meta">vid '+text('[site.'+plan.sceneKey+']')+'</span><p>'+esc(changes)+'</p></li>';
  }).join('');
  return '<article class="route-choice"><h4>'+left+' ↔ '+right+'</h4><ul>'+options+'</ul></article>';
 }).join('');
 if(!rows)return '';
 return '<section class="causal-section route-choices"><h3>Val längs förbindelserna</h3><p class="field-help">Kartan länkar varje väg till handlingar vid dess ändpunkter och visar vad de faktiskt ändrar. Välj vilka rum som spelas; linjerna låser inte scenordningen.</p><div class="intervention-grid">'+rows+'</div></section>';
}

export function expeditionStoryMarkup(a,o,h){return baseStory(a,o,{...h,routeMarkup:routeChoicesMarkup});}
