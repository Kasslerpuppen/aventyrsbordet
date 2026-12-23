import {addAdventureMapElement,createAdventureMap,moveAdventureMapElement,normalizeAdventureMap,refreshAdventureMapPlaceArt,removeAdventureMapElement,resizeAdventureMapElement,setAdventureMapBackground,setAdventureMapElementArt} from './adventure-map-model.js';
import {ADVENTURE_MAP_ART,ADVENTURE_MAP_ASSETS,ADVENTURE_MAP_CATEGORIES} from './adventure-map-art.js';
import {adventureMapMarkup} from './adventure-map-view.js';

export const ADVENTURE_MAP_BUILDER_VERSION='adventure-map-builder-1.2.0';
const overlay=document.querySelector('#adventure-map-view'),root=overlay?.querySelector('[data-adventure-map-root]');
const host=()=>window.avbordAdventureMapHost;
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
let mapId=null,editMode=false,selectedElementId=null,drag=null,pinch=null;
const pointers=new Map();
const categoryOrder=['background','settlements','terrain','water','bridges','symbols'];
const openPanels=new Set(['settlements']);

function campaign(){return host()?.getCampaign?.()??null}
function maps(){return campaign()?.adventureMaps??[]}
function currentMap(){const map=maps().find(item=>item.id===mapId);if(!map)return null;try{return normalizeAdventureMap(map)}catch{return null}}
function save(map){
 const current=campaign();if(!current||!map)return false;
 const normalized=normalizeAdventureMap(map),list=current.adventureMaps??[],index=list.findIndex(item=>item.id===normalized.id);
 if(index<0)list.push(normalized);else list[index]=normalized;
 current.adventureMaps=list;
 if(host()?.saveCampaign?.()===false)return false;
 window.dispatchEvent(new CustomEvent('ab:adventure-maps-change',{detail:{id:normalized.id}}));return true;
}
function status(message){const label=root?.querySelector('[data-adventure-map-status]');if(label)label.textContent=message}
function open(id,editing=false){
 let map=maps().find(item=>item.id===id);if(!map)return;
 const data=host()?.getAdventureData?.(map.adventureId),refreshed=refreshAdventureMapPlaceArt(map,data?.places??[]);
 if(refreshed.changed){save(refreshed.map);map=maps().find(item=>item.id===id)??refreshed.map}
 mapId=id;editMode=editing;selectedElementId=null;overlay?.classList.add('show');overlay?.setAttribute('aria-hidden','false');render();
 overlay?.querySelector('[data-adventure-map-close]')?.focus();
}
function close(){overlay?.classList.remove('show');overlay?.setAttribute('aria-hidden','true');mapId=null;editMode=false;drag=null;pinch=null;pointers.clear();host()?.refreshDesk?.()}

function addToMap({type='decoration',label='',artKey='bro-53',sourceId=null,x=50,y=50}={}){
 const map=currentMap();if(!map)return;
 const next=addAdventureMapElement(map,{type,label,artKey,sourceId,x,y,size:type==='person'?6:type==='place'?13:11,rotation:0});
 selectedElementId=next.elements.at(-1)?.id??null;
 if(save(next)){status('Kartdelen är tillagd och sparad.');render()}
}
function assetButton(asset,{background=false}={}){
 return `<button type="button" class="adventure-map-palette-item${background?' background-choice':''}" ${background?'data-map-background-art':'data-map-asset'}="${esc(asset.key)}" ${background?'':'draggable="true"'} aria-label="${background?'Använd som kartbakgrund: ':'Lägg till eller byt ikon: '}${esc(asset.name)}"><img src="${ADVENTURE_MAP_ART[asset.key]}" alt=""><span>${esc(asset.name)}</span></button>`;
}
function addMenuMarkup(map){
 const context=host()?.getAdventureData?.(map.adventureId)??{people:[],places:[]};
 const onMap=new Set(map.elements.map(element=>element.sourceId).filter(Boolean));
 const sections=categoryOrder.map(category=>{
  const assets=ADVENTURE_MAP_ASSETS.filter(asset=>asset.category===category);
  const help=category==='background'?'Välj vilken bakgrund kartan ska använda.':category==='settlements'?'Välj en ikon för en vald ort, eller lägg till en ny plats.':category==='water'?'Välj en ikon för vald kartdel, eller lägg till vatten på kartan.':category==='bridges'?'Välj en broillustration för kartan.':category==='symbols'?'Välj en symbol för kartan.':'Klicka för att lägga till, eller dra illustrationen till kartan.';
  return `<details class="adventure-map-editor-section adventure-map-asset-category" data-map-panel="${category}" ${openPanels.has(category)?'open':''}><summary><strong>${esc(ADVENTURE_MAP_CATEGORIES[category])}</strong><small>${assets.length} illustrationer</small></summary><small>${help}</small><div class="adventure-map-palette-grid">${assets.map(asset=>assetButton(asset,{background:category==='background'})).join('')}</div></details>`;
 }).join('');
 const places=(context.places??[]).filter(place=>!onMap.has(place.id)).map(place=>`<button type="button" class="adventure-map-palette-item" draggable="true" data-map-add-type="place" data-map-add-art="by-18" data-map-add-source="${esc(place.id)}" data-map-add-label="${esc(place.name)}"><img src="${ADVENTURE_MAP_ART['by-18']}" alt=""><span>${esc(place.name)}</span></button>`).join('');
 const people=(context.people??[]).filter(person=>!onMap.has(person.id)).map(person=>`<button type="button" class="adventure-map-palette-item person-choice" draggable="true" data-map-add-type="person" data-map-add-source="${esc(person.id)}" data-map-add-label="${esc(person.name)}"><span class="adventure-map-person-token">${esc(String(person.name??'?').split(/\s+/).slice(0,2).map(part=>part[0]??'').join('').toLocaleUpperCase('sv-SE'))}</span><span>${esc(person.name)}</span></button>`).join('');
 return `<div class="adventure-map-palette"><div class="adventure-map-editor-section"><strong>Grafikbibliotek</strong><small>Kartbiblioteket innehåller 58 illustrationer. Välj en ort först för att byta dess ikon.</small></div>${sections}<details class="adventure-map-editor-section" data-map-panel="places" ${openPanels.has('places')?'open':''}><summary><strong>Platser från äventyret</strong><small>${places?context.places.filter(place=>!onMap.has(place.id)).length:0} att lägga till</small></summary><small>Återställ platser som har tagits bort från kartan.</small><div class="adventure-map-palette-grid">${places||'<p class="adventure-map-no-people">Alla äventyrets platser visas redan på kartan.</p>'}</div></details><details class="adventure-map-editor-section" data-map-panel="people" ${openPanels.has('people')?'open':''}><summary><strong>Personer och rollpersoner</strong><small>${people?context.people.filter(person=>!onMap.has(person.id)).length:0} att lägga till</small></summary><small>Valfria markörer från äventyret och karaktärsbiblioteket.</small><div class="adventure-map-palette-grid">${people||'<p class="adventure-map-no-people">Alla tillgängliga personer är redan på kartan.</p>'}</div></details><small class="adventure-map-status" data-adventure-map-status role="status" aria-live="polite">Ändringar sparas direkt.</small></div>`;
}

function render(){
 const map=currentMap();if(!map||!root)return close();
 const selected=map.elements.find(element=>element.id===selectedElementId),title=editMode?`<input data-map-name class="adventure-map-heading-input" value="${esc(map.name)}" maxlength="100" aria-label="Kartnamn">`:`<h2>${esc(map.name)}</h2>`;
 const people=editMode?`<aside class="adventure-map-inspector">${addMenuMarkup(map)}<div class="adventure-map-selected"><strong>${selected?esc(selected.label||'Dekoration'):'Ingen kartdel vald'}</strong>${selected?`<label>Namn<input data-element-label data-element-id="${esc(selected.id)}" maxlength="100" value="${esc(selected.label)}"></label><label>Storlek <output data-map-size-value>${Math.round(selected.size)}</output><input type="range" min="2" max="36" step="1" value="${Math.round(selected.size)}" data-map-size data-element-id="${esc(selected.id)}" aria-label="Storlek på kartdelen"></label><small>Dra två fingrar isär eller ihop på kartdelen för att ändra storlek.</small><button type="button" class="danger" data-map-remove="${esc(selected.id)}">Radera kartdelen</button>`:'<small>Välj en kartdel på kartan för att flytta, namnge, byta ikon eller ändra storlek.</small>'}</div></aside>`:'';
 root.innerHTML=`<header class="adventure-map-view-header"><div class="adventure-map-view-title"><small>${editMode?'REDIGERA KARTA':'ÄVENTYR · KARTA'}</small>${title}</div><div class="adventure-map-view-actions">${editMode?'<button type="button" class="primary" data-map-done>Klar</button>':'<button type="button" class="secondary" data-map-edit>Redigera</button>'}<button type="button" class="close" data-adventure-map-close aria-label="Stäng kartan">×</button></div></header><div class="adventure-map-view-content${editMode?' editing':''}"><div class="adventure-map-canvas-scroll"><div class="adventure-map-canvas">${adventureMapMarkup(map,{editable:editMode,selectedId:selectedElementId})}</div></div>${people}</div>`;
 const board=root.querySelector('[data-adventure-map-board]');
 root.querySelectorAll('[data-map-panel]').forEach(panel=>panel.addEventListener('toggle',()=>{if(panel.open)openPanels.add(panel.dataset.mapPanel);else openPanels.delete(panel.dataset.mapPanel)}));
 root.querySelector('[data-adventure-map-close]')?.addEventListener('click',close);
 root.querySelector('[data-map-edit]')?.addEventListener('click',()=>{editMode=true;render()});
 root.querySelector('[data-map-done]')?.addEventListener('click',()=>{editMode=false;selectedElementId=null;render()});
 root.querySelector('[data-map-remove]')?.addEventListener('click',event=>{const next=removeAdventureMapElement(currentMap(),event.currentTarget.dataset.mapRemove);selectedElementId=null;if(save(next))render()});
 root.querySelector('[data-map-name]')?.addEventListener('change',event=>{const next=currentMap();next.name=event.currentTarget.value.trim()||'Äventyrskarta';save(next);render()});
 root.querySelector('[data-element-label]')?.addEventListener('change',event=>{const next=currentMap(),element=next.elements.find(item=>item.id===event.currentTarget.dataset.elementId);if(element){element.label=event.currentTarget.value.trim();save(next);render()}});
 root.querySelector('[data-map-size]')?.addEventListener('input',event=>{const value=Number(event.currentTarget.value),output=root.querySelector('[data-map-size-value]');if(output)output.value=String(value);const element=board?.querySelector(`[data-map-element="${CSS.escape(event.currentTarget.dataset.elementId)}"]`);element?.style.setProperty('--map-size',`${value}%`)});
 root.querySelector('[data-map-size]')?.addEventListener('change',event=>{const next=resizeAdventureMapElement(currentMap(),event.currentTarget.dataset.elementId,event.currentTarget.value);save(next);render()});
 root.querySelectorAll('[data-map-asset]').forEach(button=>button.addEventListener('click',()=>{
  const key=button.dataset.mapAsset,selected=currentMap()?.elements.find(element=>element.id===selectedElementId);
  if(selected){const next=setAdventureMapElementArt(currentMap(),selected.id,key);if(save(next)){status(selected.type==='place'?'Ortsikonen har bytts.':'Illustrationen har bytts.');render()}return}
  const asset=ADVENTURE_MAP_ASSETS.find(item=>item.key===key);if(asset?.category==='settlements')addToMap({type:'place',label:'Ny plats',artKey:key});else addToMap({type:'decoration',label:'',artKey:key});
 }));
 root.querySelectorAll('[data-map-asset]').forEach(button=>button.addEventListener('dragstart',event=>{const asset=ADVENTURE_MAP_ASSETS.find(item=>item.key===button.dataset.mapAsset);event.dataTransfer?.setData('text/plain',JSON.stringify({type:asset?.category==='settlements'?'place':'decoration',artKey:asset?.key??'bro-53',label:asset?.category==='settlements'?'Ny plats':''}));if(event.dataTransfer)event.dataTransfer.effectAllowed='copy'}));
 root.querySelectorAll('[data-map-background-art]').forEach(button=>button.addEventListener('click',()=>{const next=setAdventureMapBackground(currentMap(),button.dataset.mapBackgroundArt);if(save(next)){status('Kartbakgrunden har bytts.');render()}}));
 root.querySelectorAll('[data-map-add-type]').forEach(button=>{
  button.addEventListener('click',()=>addFromPalette(button,50,50));
  button.addEventListener('dragstart',event=>{event.dataTransfer?.setData('text/plain',JSON.stringify({type:button.dataset.mapAddType,artKey:button.dataset.mapAddArt||'bro-53',sourceId:button.dataset.mapAddSource||null,label:button.dataset.mapAddLabel||button.querySelector('span:last-child')?.textContent||''}));if(event.dataTransfer)event.dataTransfer.effectAllowed='copy'});
 });
 if(!editMode||!board)return;
 board.addEventListener('pointerdown',event=>{
  if(pointers.size&&drag&&event.pointerId!==drag.pointerId){pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});board.setPointerCapture?.(event.pointerId);const part=currentMap()?.elements.find(item=>item.id===drag.id);if(part){pinch={id:part.id,startDistance:pointerDistance(),startSize:part.size,pointerIds:[...pointers.keys()]};drag=null}event.preventDefault();return}
  const element=event.target.closest('[data-map-element]');if(!element)return;
  event.preventDefault();selectedElementId=element.dataset.mapElement;const rect=board.getBoundingClientRect(),part=currentMap().elements.find(item=>item.id===selectedElementId);
  pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});board.setPointerCapture?.(event.pointerId);
  drag={id:selectedElementId,pointerId:event.pointerId,startX:event.clientX,startY:event.clientY,x:Number(part.x),y:Number(part.y),width:rect.width,height:rect.height};element.classList.add('selected');
 });
 board.addEventListener('pointermove',event=>{
  if(pointers.has(event.pointerId))pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
  if(pinch){const element=board.querySelector(`[data-map-element="${CSS.escape(pinch.id)}"]`),distance=pointerDistance(pinch.pointerIds);if(element&&pinch.startDistance>0){const size=Math.max(2,Math.min(36,pinch.startSize*distance/pinch.startDistance));element.style.setProperty('--map-size',`${size}%`)}return}
  if(!drag||drag.pointerId!==event.pointerId)return;const x=drag.x+(event.clientX-drag.startX)/drag.width*100,y=drag.y+(event.clientY-drag.startY)/drag.height*100;
  const element=board.querySelector(`[data-map-element="${CSS.escape(drag.id)}"]`);if(element){element.style.setProperty('--map-x',`${Math.max(0,Math.min(100,x))}%`);element.style.setProperty('--map-y',`${Math.max(0,Math.min(100,y))}%`)}
 });
 const finishPointer=event=>{
  if(!pointers.has(event.pointerId))return;
  pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
  if(pinch){const gesture=pinch,part=currentMap()?.elements.find(item=>item.id===gesture.id),distance=pointerDistance(gesture.pointerIds),size=gesture.startDistance>0?Math.max(2,Math.min(36,gesture.startSize*distance/gesture.startDistance)):gesture.startSize;pointers.delete(event.pointerId);pinch=null;if(part){save(resizeAdventureMapElement(currentMap(),gesture.id,size));status('Storleken är sparad.')}const remaining=[...pointers.entries()][0];if(remaining&&part){const rect=board.getBoundingClientRect();drag={id:part.id,pointerId:remaining[0],startX:remaining[1].x,startY:remaining[1].y,x:part.x,y:part.y,width:rect.width,height:rect.height}}else{drag=null;render()}return}
  if(drag?.pointerId===event.pointerId){const info=drag,x=info.x+(event.clientX-info.startX)/info.width*100,y=info.y+(event.clientY-info.startY)/info.height*100,next=moveAdventureMapElement(currentMap(),info.id,x,y);pointers.delete(event.pointerId);drag=null;if(save(next)){status('Positionen är sparad.');render()}return}
  pointers.delete(event.pointerId);
 };
 board.addEventListener('pointerup',finishPointer);board.addEventListener('pointercancel',event=>{finishPointer(event);if(pointers.size===0){drag=null;pinch=null;render()}});
 board.addEventListener('click',event=>{const element=event.target.closest('[data-map-element]');if(element){selectedElementId=element.dataset.mapElement;render();return}if(selectedElementId){selectedElementId=null;render()}});
 board.addEventListener('dragover',event=>event.preventDefault());
 board.addEventListener('drop',event=>{event.preventDefault();let data;try{data=JSON.parse(event.dataTransfer?.getData('text/plain')??'{}')}catch{return}const rect=board.getBoundingClientRect();addFromPalette(data,(event.clientX-rect.left)/rect.width*100,(event.clientY-rect.top)/rect.height*100)});
}
function pointerDistance(ids= [...pointers.keys()]){const [a,b]=ids.map(pointerId=>pointers.get(pointerId));return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0}
function addFromPalette(source,x,y){
 if(source instanceof HTMLElement)source={type:source.dataset.mapAddType,artKey:source.dataset.mapAddArt||'bro-53',sourceId:source.dataset.mapAddSource||null,label:source.dataset.mapAddLabel||source.querySelector('span:last-child')?.textContent||''};
 addToMap({type:source.type==='person'?'person':source.type==='place'?'place':'decoration',label:source.label??(source.type==='place'?'Ny plats':''),artKey:source.artKey??'by-18',sourceId:source.sourceId??null,x,y});
}
function create(adventureId,{openEditor=true}={}){
 const data=host()?.getAdventureData?.(adventureId);if(!data?.adventure)return;
 const map=createAdventureMap({adventure:data.adventure,scenes:data.scenes,places:data.places});
 const current=campaign();current.adventureMaps??=[];current.adventureMaps.push(map);
 host()?.attachAdventureMapToDesk?.(map);
 if(host()?.saveCampaign?.()===false){current.adventureMaps=current.adventureMaps.filter(item=>item.id!==map.id);host()?.toast?.('Kartan kunde inte sparas.');return}
 window.dispatchEvent(new CustomEvent('ab:adventure-maps-change',{detail:{id:map.id}}));if(openEditor)open(map.id,true);
}
overlay?.addEventListener('click',event=>{if(event.target===overlay)close()});
overlay?.addEventListener('keydown',event=>{if(event.key==='Escape')close()});
window.addEventListener('ab:open-adventure-map',event=>open(event.detail?.id,false));
window.addEventListener('ab:edit-adventure-map',event=>open(event.detail?.id,true));
window.addEventListener('ab:new-adventure-map',event=>create(event.detail?.adventureId));
window.addEventListener('ab:adventure-generated',event=>create(event.detail?.adventureId,{openEditor:false}));
window.addEventListener('ab:adventure-maps-change',()=>{if(mapId&&!overlay?.classList.contains('show'))mapId=null});
