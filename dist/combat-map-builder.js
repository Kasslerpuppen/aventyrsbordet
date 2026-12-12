import {withoutLibraryMaterial} from './library-materials.js';
import {COMBAT_MAP_TEMPLATE_VERSION,nearestWallCellAtPoint,normalizeCombatMapTemplate} from './combat-map-model.js';
import {backgroundImageMarkup,terrainSvgMarkup} from './combat-map-view.js';

export const COMBAT_MAP_BUILDER_VERSION='combat-map-builder-1.6.0';
const root=document.querySelector('#combat-map-builder-root');
const overlay=document.querySelector('#combat-map-editor-view');
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const copy=value=>JSON.parse(JSON.stringify(value));
const id=()=>globalThis.crypto?.randomUUID?.()??`map-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`;
let selectedId=null,draft=null,draftOwnerId=null,draftDeskId=null,replaceDeskItemId=null,dirty=false,isNewDraft=false,saveMode=false,tool='wall',painting=false,libraryFilter='all',attachToCombat=false;
const host=()=>window.avbordCombatHost;
const campaign=()=>host()?.getCampaign?.()??null;

function mapsFor(current=campaign()){
 if(!current)return [];
 return (Array.isArray(current.combatMaps)?current.combatMaps:[]).map(map=>{try{return normalizeCombatMapTemplate(map)}catch{return null}}).filter(Boolean);
}
function openEditor(){host()?.showPage?.('create');overlay?.classList.add('show');overlay?.setAttribute('aria-hidden','false');overlay?.querySelector('[data-map-editor-close]')?.focus();}
function closeEditor(){
 if(dirty&&draft&&!confirm('Kartan har osparade ändringar. Stäng ändå?'))return;
 overlay?.classList.remove('show');overlay?.setAttribute('aria-hidden','true');
 if(attachToCombat){attachToCombat=false;host()?.showPage?.('battle')}
}
function saveDraft(){
 if(!draft||(!dirty&&!isNewDraft))return true;
 const current=campaign();if(!current||current.id!==draftOwnerId)return false;
 if(!draft.name.trim())draft.name=host()?.defaultResourceName?.('Stridskarta',mapsFor(current))??'Ny stridskarta';
 try{
  const normalized=normalizeCombatMapTemplate(draft),maps=mapsFor(current),index=maps.findIndex(map=>map.id===normalized.id);
  if(index<0)maps.push(normalized);else maps[index]=normalized;
  if(replaceDeskItemId){const placeholder=current.items?.find(item=>item.id===replaceDeskItemId&&item.type==='Stridskarta'&&!item.mapTemplate&&!String(item.note??'').trim());if(placeholder){current.items=current.items.filter(item=>item!==placeholder);for(const state of Object.values(current.layouts??{})){state.hidden=(state.hidden??[]).filter(id=>id!==placeholder.id);state.extra=(state.extra??[]).filter(id=>id!==placeholder.id);delete state.positions?.[placeholder.id];delete state.folds?.[placeholder.id];}}replaceDeskItemId=null;}
  current.combatMaps=maps;if(isNewDraft){const deskId=draftDeskId,layouts=current.layouts??={};if(deskId){const layout=layouts[deskId]??(layouts[deskId]={hidden:[],extra:[],positions:{},folds:{}});layout.extra??=[];const cardId=`combat-map-${normalized.id}`;if(!layout.extra.includes(cardId))layout.extra.push(cardId);}}host()?.saveCampaign?.();window.dispatchEvent(new CustomEvent('ab:combat-map-templates-change',{detail:{id:normalized.id,attachToCombat}}));draft=copy(normalized);selectedId=normalized.id;dirty=false;isNewDraft=false;saveMode=false;return true;
 }catch(error){const status=root?.querySelector('[data-map-save-status]');if(status)status.textContent=error.message;return false;}
}
function markDirty(){dirty=true;const status=root?.querySelector('[data-map-save-status]');if(status)status.textContent='Osparade ändringar';}
function gridMarkup(map){
 const cells=[];
 for(let y=0;y<map.height;y++)for(let x=0;x<map.width;x++){
  const key=`${x},${y}`,water=map.terrain[key]==='water',wall=map.walls?.[key]==='wall'||map.walls?.[key]===true,label=[water?'vatten':'',wall?'vägg':''].filter(Boolean).join(' + ')||'tom',layers=[water?'water':'',wall?'wall':''].filter(Boolean).join(' ');
  cells.push(`<button type="button" class="terrain-cell ${layers}" data-terrain-cell data-x="${x}" data-y="${y}" aria-label="Ruta ${x+1}, ${y+1} · ${label}"></button>`);
 }
 return cells.join('');
}
function renderEditor(){
 const editor=root?.querySelector('[data-map-editor]');if(!editor)return;
 if(!draft){editor.innerHTML='<div class="map-editor-empty"><strong>Ingen karta vald</strong><p>Välj ＋ Lägg till för en ny karta eller öppna en sparad karta i Biblioteket.</p></div>';return;}
 const hasPaintedTerrain=Object.keys(draft.terrain??{}).length>0||Object.keys(draft.walls??{}).length>0;
 editor.innerHTML=`<div class="map-editor-heading"><div class="map-editor-settings"><label>Kolumner<input data-map-size="width" type="number" min="8" max="60" value="${draft.width}"></label><label>Rader<input data-map-size="height" type="number" min="8" max="60" value="${draft.height}"></label><label>Fot per ruta<select data-map-size="gridFeet"><option value="5" ${draft.gridFeet===5?'selected':''}>5 fot</option><option value="10" ${draft.gridFeet===10?'selected':''}>10 fot</option></select></label><label class="map-name-existing">Kartnamn<input data-map-name maxlength="80" value="${esc(draft.name)}"></label></div><div class="map-editor-actions"><button type="button" class="secondary" data-save-map>${isNewDraft?'Spara karta':'Spara ändringar'}</button>${!isNewDraft?'<button type="button" class="danger" data-delete-map>Radera</button>':''}</div></div><div class="map-background-tools"><label class="secondary">${draft.backgroundImage?'Byt bakgrundsbild':'＋ Lägg till bakgrundsbild'}<input type="file" accept="image/*" data-map-background-file></label>${draft.backgroundImage?'<button type="button" class="secondary" data-remove-map-background>Ta bort bild</button>':''}<small data-map-image-status role="status">Bilden anpassas till kartans rutnät.</small></div><div class="map-paint-tools" role="toolbar" aria-label="Kartpensel"><button type="button" data-map-tool="wall" aria-pressed="${tool==='wall'}"><span class="tool-swatch wall"></span>Vägg</button><button type="button" data-map-tool="water" aria-pressed="${tool==='water'}"><span class="tool-swatch water"></span>Vatten</button><button type="button" data-map-tool="erase" aria-pressed="${tool==='erase'}">× Radera</button><button type="button" class="danger" data-clear-map aria-label="Radera alla väggar och vattenmarkeringar" ${hasPaintedTerrain?'':'disabled'}>Radera allt</button><small data-map-save-status role="status">${dirty?'Osparade ändringar':isNewDraft?'Inte sparad':'Sparad'}</small></div><div class="map-editor-scroll"><div class="combat-map-editor-grid ${draft.backgroundImage?'has-background':''}" data-map-editor-grid style="--map-cols:${draft.width};--map-rows:${draft.height}">${backgroundImageMarkup(draft)}${gridMarkup(draft)}${terrainSvgMarkup(draft).replace('class="combat-map-terrain"','class="combat-map-terrain terrain-editor-layer"')}</div></div><p class="map-editor-help">Väggpenseln fäster vid närmaste rutkorsning. Klicka eller dra för att måla; sammanhängande väggar binds ihop till en smal linje och vatten fyller sammanhängande hörn. Bilden skalas till kartans yttermått. Rutnät och terräng är visuella och påverkar inte rörelse eller pjäsplacering.</p>`;
}
function render(){
 if(!root)return;
 const maps=mapsFor();
 root.innerHTML=`<div class="map-saved-list" aria-label="Sparade stridskartor">${maps.map(map=>`<button type="button" class="map-saved-chip ${map.id===selectedId?'selected':''}" data-select-map="${esc(map.id)}">${esc(map.name)} <small>${map.width} × ${map.height}</small></button>`).join('')||'<span>Inga sparade stridskartor ännu.</span>'}</div><div data-map-editor></div>`;
 renderEditor();renderLibrary();
}
function refreshGrid(){const grid=root?.querySelector('[data-map-editor-grid]');if(grid&&draft){grid.innerHTML=backgroundImageMarkup(draft)+gridMarkup(draft)+terrainSvgMarkup(draft).replace('class="combat-map-terrain"','class="combat-map-terrain terrain-editor-layer"');const clear=root.querySelector('[data-clear-map]');if(clear)clear.disabled=!Object.keys(draft.terrain??{}).length&&!Object.keys(draft.walls??{}).length;markDirty();}}
function paint(cell,event){
 if(!draft||!cell)return;
 let x=Number(cell.dataset.x),y=Number(cell.dataset.y);
 if(tool==='wall'||tool==='erase'){
  const grid=root?.querySelector('[data-map-editor-grid]'),rect=grid?.getBoundingClientRect();
  if(rect&&event){const style=getComputedStyle(grid),borderLeft=parseFloat(style.borderLeftWidth)||0,borderRight=parseFloat(style.borderRightWidth)||0,borderTop=parseFloat(style.borderTopWidth)||0,borderBottom=parseFloat(style.borderBottomWidth)||0,pointerX=(event.clientX-rect.left-borderLeft)/(rect.width-borderLeft-borderRight),pointerY=(event.clientY-rect.top-borderTop)/(rect.height-borderTop-borderBottom),snapped=nearestWallCellAtPoint(draft.width,draft.height,pointerX,pointerY),snappedKey=`${snapped.x},${snapped.y}`;if(tool==='wall'||draft.walls[snappedKey]==='wall'){x=snapped.x;y=snapped.y}}
 }
 const key=`${x},${y}`,hasWater=draft.terrain[key]==='water',hasWall=draft.walls[key]==='wall';
 if(tool==='wall'){if(hasWall)return;draft.walls[key]='wall'}
 else if(tool==='water'){if(hasWater)return;draft.terrain[key]='water'}
 else{if(!hasWater&&!hasWall)return;delete draft.terrain[key];delete draft.walls[key]}
 refreshGrid();
}
function paintFromPointer(event){
 const grid=root?.querySelector('[data-map-editor-grid]'),rect=grid?.getBoundingClientRect();if(!draft||!rect)return;
 const style=getComputedStyle(grid),borderLeft=parseFloat(style.borderLeftWidth)||0,borderRight=parseFloat(style.borderRightWidth)||0,borderTop=parseFloat(style.borderTopWidth)||0,borderBottom=parseFloat(style.borderBottomWidth)||0,paddingLeft=parseFloat(style.paddingLeft)||0,paddingRight=parseFloat(style.paddingRight)||0,paddingTop=parseFloat(style.paddingTop)||0,paddingBottom=parseFloat(style.paddingBottom)||0;
 const paintLeft=rect.left+borderLeft+paddingLeft,paintTop=rect.top+borderTop+paddingTop,paintWidth=rect.width-borderLeft-borderRight-paddingLeft-paddingRight,paintHeight=rect.height-borderTop-borderBottom-paddingTop-paddingBottom;
 if(event.clientX<paintLeft||event.clientX>=paintLeft+paintWidth||event.clientY<paintTop||event.clientY>=paintTop+paintHeight)return;
 const x=Math.max(0,Math.min(draft.width-1,Math.floor((event.clientX-paintLeft)/paintWidth*draft.width))),y=Math.max(0,Math.min(draft.height-1,Math.floor((event.clientY-paintTop)/paintHeight*draft.height)));
 paint({dataset:{x:String(x),y:String(y)}},event);
}
function beginNewMap(event){
 if(dirty&&!saveDraft())return;
 const current=campaign();if(!current){host()?.toast?.('Öppna en kampanj för att skapa och spara stridskartor.');return;}
 const placeholderId=event?.detail?.replaceDeskItemId??null,placeholder=current.items?.find(item=>item.id===placeholderId&&item.type==='Stridskarta'&&!item.mapTemplate&&!String(item.note??'').trim());
 selectedId=null;isNewDraft=true;saveMode=false;dirty=false;draftOwnerId=current.id;draftDeskId=host()?.getCurrentDeskId?.()??'root';replaceDeskItemId=placeholder?.id??null;
 draft={version:COMBAT_MAP_TEMPLATE_VERSION,id:id(),name:placeholder?.name??(host()?.defaultResourceName?.('Stridskarta',mapsFor(current))??'Ny stridskarta'),width:24,height:16,gridFeet:5,terrain:{},walls:{}};
 openEditor();render();
}
function resizeDraft(field,value){
 if(!draft)return;
 if(field==='gridFeet'){draft.gridFeet=Number(value)===10?10:5;markDirty();return;}
 const size=Math.max(8,Math.min(60,Math.round(Number(value)||8)));draft[field]=size;
 draft.terrain=Object.fromEntries(Object.entries(draft.terrain).filter(([key])=>{const [x,y]=key.split(',').map(Number);return x<draft.width&&y<draft.height}));draft.walls=Object.fromEntries(Object.entries(draft.walls??{}).filter(([key])=>{const [x,y]=key.split(',').map(Number);return x<draft.width&&y<draft.height}));
 renderEditor();markDirty();
}
function deleteStoredMap(mapId){
 const current=campaign(),map=mapsFor(current).find(map=>map.id===mapId);if(!current||!map)return;
 if(!confirm(`Radera stridskartan ”${map.name}” från biblioteket? Redan startade strider behåller sina kartor.`))return;
 const previous=copy(current);Object.assign(current,withoutLibraryMaterial(current,mapId,{kind:'combat-map'}));
 if(host()?.saveCampaign?.()===false){Object.assign(current,previous);host()?.toast?.('Stridskartan kunde inte raderas.');return;}
 if(draft?.id===mapId){selectedId=null;draft=null;dirty=false;overlay?.classList.remove('show');overlay?.setAttribute('aria-hidden','true');}
 window.dispatchEvent(new CustomEvent('ab:combat-map-templates-change'));render();
}
function renderLibrary(){
 const tabs=document.querySelectorAll('[data-library-filter]'),grid=document.querySelector('#asset-grid');if(!grid)return;
 tabs.forEach(tab=>{tab.classList.toggle('active',tab.dataset.libraryFilter===libraryFilter);tab.setAttribute('aria-pressed',String(tab.dataset.libraryFilter===libraryFilter))});
 grid.querySelectorAll('[data-asset-kind]').forEach(tile=>{tile.hidden=libraryFilter!=='all'&&tile.dataset.assetKind!==libraryFilter});
 grid.querySelectorAll('.saved-combat-map').forEach(tile=>tile.remove());
 const maps=mapsFor();if(libraryFilter==='all'||libraryFilter==='combat-maps')for(const map of maps){
  const tile=document.createElement('article');tile.className='asset-tile saved-combat-map';tile.dataset.assetKind='combat-maps';tile.dataset.libraryMapId=map.id;const open=document.createElement('button');open.type='button';open.className='asset-open';open.setAttribute('aria-label','Öppna stridskarta '+map.name);open.innerHTML=`<span class="asset-battlemap-preview" style="--map-cols:${map.width};--map-rows:${map.height};--map-cell-width:${100/map.width}%;--map-cell-height:${100/map.height}%">${backgroundImageMarkup(map)}${terrainSvgMarkup(map)}<span class="combat-map-grid"></span></span><strong>${esc(map.name)}</strong><small>Stridskarta · ${map.width} × ${map.height} rutor · ${map.gridFeet} fot</small>`;
  open.addEventListener('click',()=>{if(dirty&&!saveDraft())return;selectedId=map.id;isNewDraft=false;saveMode=false;draft=copy(map);draftOwnerId=campaign()?.id??null;dirty=false;openEditor();render();});const remove=document.createElement('button');remove.type='button';remove.className='danger library-delete';remove.textContent='Radera';remove.setAttribute('aria-label','Radera '+map.name);remove.onclick=()=>deleteStoredMap(map.id);tile.append(open,remove);grid.append(tile);
 }
 let empty=grid.querySelector('[data-map-library-empty]');if(libraryFilter==='combat-maps'&&!maps.length){if(!empty){empty=document.createElement('p');empty.className='map-builder-empty';empty.dataset.mapLibraryEmpty='';grid.append(empty)}empty.textContent='Inga stridskartor sparade ännu. Skapa en under Skapa.';}else empty?.remove();
}

root?.addEventListener('click',event=>{
 const select=event.target.closest('[data-select-map]');if(select){if(dirty&&!saveDraft())return;selectedId=select.dataset.selectMap;isNewDraft=false;saveMode=false;draft=copy(mapsFor().find(map=>map.id===selectedId));draftOwnerId=campaign()?.id??null;dirty=false;render();return;}
 const toolButton=event.target.closest('[data-map-tool]');if(toolButton){tool=toolButton.dataset.mapTool;root.querySelectorAll('[data-map-tool]').forEach(button=>button.setAttribute('aria-pressed',String(button===toolButton)));return;}
 if(event.target.closest('[data-save-map]')){
  const nameInput=root.querySelector('[data-map-name]');if(nameInput&&draft)draft.name=nameInput.value.trim();
  if(saveDraft()){saveMode=false;render();if(attachToCombat)closeEditor();}return;
 }
 if(event.target.closest('[data-delete-map]')){if(campaign()?.id===draftOwnerId&&draft)deleteStoredMap(draft.id);}
 if(event.target.closest('[data-clear-map]')){if(!draft)return;const hasPaint=Object.keys(draft.terrain??{}).length||Object.keys(draft.walls??{}).length;if(!hasPaint)return;if(!confirm('Radera alla väggar och vattenmarkeringar?'))return;draft.terrain={};draft.walls={};refreshGrid();}
 if(event.target.closest('[data-remove-map-background]')){if(!draft)return;draft.backgroundImage='';renderEditor();markDirty();}
});
root?.addEventListener('input',event=>{
 if(event.target.matches('[data-map-name]')&&draft){draft.name=event.target.value;event.target.setCustomValidity('');markDirty();}
});
root?.addEventListener('change',event=>{if(event.target.matches('[data-map-size]'))resizeDraft(event.target.dataset.mapSize,event.target.value)});
root?.addEventListener('change',async event=>{if(!event.target.matches('[data-map-background-file]'))return;const file=event.target.files?.[0];if(!file||!draft)return;const status=root.querySelector('[data-map-image-status]');try{if(!file.type.startsWith('image/'))throw Error('Välj en bildfil.');const bitmap=await createImageBitmap(file);try{const scale=Math.min(1,1800/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);let quality=.84,data=canvas.toDataURL('image/jpeg',quality);while(data.length>1_800_000&&quality>.48){quality-=.08;data=canvas.toDataURL('image/jpeg',quality)}if(data.length>1_800_000)throw Error('Bilden är för stor att spara i kartan.');draft.backgroundImage=data;}finally{bitmap.close()}renderEditor();markDirty();}catch(error){if(status)status.textContent=error.message==='Bilden är för stor att spara i kartan.'?error.message:'Bilden kunde inte läsas. Prova en annan bild.'}});
root?.addEventListener('pointerdown',event=>{const grid=event.target.closest('[data-map-editor-grid]');if(!grid||!draft)return;event.preventDefault();painting=true;grid.setPointerCapture?.(event.pointerId);paintFromPointer(event)});
root?.addEventListener('pointermove',event=>{if(painting)paintFromPointer(event)});
for(const name of ['pointerup','pointercancel'])window.addEventListener(name,()=>{painting=false});
document.querySelector('[data-open-map-editor]')?.addEventListener('click',beginNewMap);
overlay?.querySelector('[data-new-map]')?.addEventListener('click',beginNewMap);
overlay?.querySelectorAll('[data-map-editor-close]').forEach(button=>button.addEventListener('click',closeEditor));
overlay?.addEventListener('click',event=>{if(event.target===overlay)closeEditor()});
document.querySelectorAll('[data-library-filter]').forEach(tab=>tab.addEventListener('click',()=>{libraryFilter=tab.dataset.libraryFilter;renderLibrary()}));
window.addEventListener('ab:campaign-change',()=>{if(dirty&&!isNewDraft)saveDraft();render()});
window.addEventListener('ab:edit-combat-map',event=>{const id=event.detail?.id,map=mapsFor().find(item=>item.id===id);if(!map)return;selectedId=id;isNewDraft=false;saveMode=false;draft=copy(map);draftOwnerId=campaign()?.id??null;draftDeskId=host()?.getCurrentDeskId?.()??'root';dirty=false;openEditor();render()});
window.addEventListener('ab:focus-combat-map-creator',event=>{attachToCombat=event.detail?.attachToCombat===true;openEditor()});
window.addEventListener('ab:new-combat-map',event=>{attachToCombat=event.detail?.attachToCombat===true;beginNewMap(event)});
render();
