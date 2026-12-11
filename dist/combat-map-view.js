import {waterCornerFills} from './combat-map-model.js';

export const COMBAT_MAP_VIEW_VERSION='combat-map-view-1.4.0';
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const initials=name=>String(name??'?').trim().split(/\s+/).slice(0,2).map(part=>part[0]??'').join('').toLocaleUpperCase('sv-SE');
export function backgroundImageMarkup(map){const source=typeof map.backgroundImage==='string'&&/^data:image\/(?:jpeg|png|webp);base64,[a-z\d+/]+=*$/i.test(map.backgroundImage)?map.backgroundImage:'';return source?`<img class="combat-map-background" src="${esc(source)}" alt="" aria-hidden="true" draggable="false">`:''}

export function terrainSvgMarkup(map){
 const cells=map.terrain??{},waterShapes=[],wallShapes=[];
 for(const [key,type] of Object.entries(cells))if(type==='water'){const [x,y]=key.split(',').map(Number);waterShapes.push(`<rect x="${x}" y="${y}" width="1" height="1" class="combat-terrain-water"/>`)}
 const wallLayer=map.walls??Object.fromEntries(Object.entries(cells).filter(([,type])=>type==='wall').map(([key])=>[key,'wall']));
 const hasWall=key=>wallLayer[key]==='wall'||wallLayer[key]===true;
 const walls=Object.keys(wallLayer).filter(hasWall),linked=new Set(),connect=(x,y,nx,ny)=>{wallShapes.push(`<path d="M ${x+.5} ${y+.5} L ${nx+.5} ${ny+.5}" class="combat-terrain-wall"/>`);linked.add(`${x},${y}`);linked.add(`${nx},${ny}`)};
 for(const key of walls){const [x,y]=key.split(',').map(Number);
  if(hasWall(`${x+1},${y}`))connect(x,y,x+1,y);
  if(hasWall(`${x},${y+1}`))connect(x,y,x,y+1);
  for(const dx of [-1,1])if(hasWall(`${x+dx},${y+1}`)&&!hasWall(`${x+dx},${y}`)&&!hasWall(`${x},${y+1}`))connect(x,y,x+dx,y+1);
 }
 for(const key of walls)if(!linked.has(key)){const [x,y]=key.split(',').map(Number);wallShapes.push(`<circle cx="${x+.5}" cy="${y+.5}" r=".08" class="combat-terrain-wall-dot"/>`)}
 for(let y=0;y<map.height;y++)for(let x=0;x<map.width;x++)if(!cells[`${x},${y}`])for(const corner of waterCornerFills(cells,x,y)){
  const points={nw:`${x},${y} ${x+1},${y} ${x},${y+1}`,ne:`${x},${y} ${x+1},${y} ${x+1},${y+1}`,se:`${x+1},${y} ${x+1},${y+1} ${x},${y+1}`,sw:`${x},${y} ${x},${y+1} ${x+1},${y+1}`}[corner];
  waterShapes.push(`<polygon points="${points}" class="combat-terrain-water"/>`);
 }
 const wallWidth=(map.width+1)/map.width*100,wallHeight=(map.height+1)/map.height*100;
 return `<svg class="combat-map-terrain" viewBox="0 0 ${map.width} ${map.height}" preserveAspectRatio="none" aria-hidden="true">${waterShapes.join('')}</svg><svg class="combat-map-walls" style="width:${wallWidth}%;height:${wallHeight}%" viewBox="0 0 ${map.width+1} ${map.height+1}" preserveAspectRatio="none" aria-hidden="true"><g transform="translate(.5 .5)">${wallShapes.join('')}</g></svg>`;
}

globalThis.avbordCombatMapView=Object.freeze({terrainSvgMarkup,backgroundImageMarkup});
if(typeof globalThis.dispatchEvent==='function'&&typeof globalThis.CustomEvent==='function')globalThis.dispatchEvent(new CustomEvent('ab:combat-map-view-ready'));

export function minimapMarkup(combat,map){
 if(!combat.participants.length)return '';
 const people=combat.participants.map(participant=>{const position=map.positions[participant.id];return `<span class="combat-minimap-token ${esc(participant.side)} ${participant.dead?'dead':''}" style="left:${(position.x+.5)/map.width*100}%;top:${(position.y+.5)/map.height*100}%" aria-hidden="true">${esc(initials(participant.name))}</span>`}).join('');
 return `<section class="combat-minimap-panel"><div class="combat-minimap-heading"><div><strong>Stridskarta</strong><small>Översikt · klicka för att öppna full karta</small></div><button type="button" class="secondary" data-open-combat-map>Öppna karta ↗</button></div><button type="button" class="combat-minimap" data-open-combat-map aria-label="Öppna stridskartan i full vy">${backgroundImageMarkup(map)}${terrainSvgMarkup(map)}<span class="combat-minimap-grid" style="--map-cols:${map.width};--map-rows:${map.height};--map-cell-width:${100/map.width}%;--map-cell-height:${100/map.height}%"></span>${people}</button></section>`;
}

export function fullMapMarkup(combat,map){
 const tokens=combat.participants.map(participant=>{const position=map.positions[participant.id];return `<button type="button" class="combat-map-token ${esc(participant.side)} ${participant.dead?'dead':''} ${participant.knockedOut?'knocked-out':''}" data-map-token="${esc(participant.id)}" aria-label="${esc(participant.name)} · ${participant.hp} av ${participant.maxHp} HP · ruta ${position.x+1}, ${position.y+1}" aria-roledescription="Dra för att flytta markör" style="left:${(position.x+.5)/map.width*100}%;top:${(position.y+.5)/map.height*100}%"><strong>${esc(initials(participant.name))}</strong><small>${esc(participant.name)}</small><span class="combat-map-move-distance" data-map-move-distance aria-live="polite" hidden></span></button>`}).join('');
 return `<section class="combat-map-full" role="dialog" aria-modal="true" aria-label="Stridskarta"><header class="combat-map-full-header"><div><div class="eyebrow">STRIDSKARTA · ${esc(map.templateName??'STANDARDKARTA')}</div><h1>${esc(map.width)} × ${esc(map.height)} rutor</h1><p>En ruta motsvarar ${map.gridFeet} fot. Dra markörer för att visa positioner. Avståndsmätaren räknar växelvis diagonalkostnad och påverkas inte av hastighet, terräng eller hinder.</p><div class="combat-map-measure-bar"><button type="button" class="secondary" data-toggle-map-measure aria-pressed="false">↔ Mät avstånd</button><small data-map-measure-readout role="status" aria-live="polite">Klicka för att mäta mellan två rutor.</small></div></div><button type="button" class="secondary" data-close-combat-map>Stäng karta ×</button></header><div class="combat-map-scroll"><div class="combat-map-board" data-map-board style="--map-cols:${map.width};--map-rows:${map.height};--map-cell-width:${100/map.width}%;--map-cell-height:${100/map.height}%;aspect-ratio:${map.width}/${map.height}">${backgroundImageMarkup(map)}${terrainSvgMarkup(map)}<div class="combat-map-grid"></div><svg class="combat-map-distance-overlay" data-map-measure-layer viewBox="0 0 ${map.width} ${map.height}" preserveAspectRatio="none" aria-hidden="true"></svg>${tokens}</div></div>${widgetMarkup(combat)}</section>`;
}

function widgetMarkup(combat){
 const active=combat.participants.find(participant=>participant.id===combat.activeId);
 if(combat.phase==='active'&&active)return `<aside class="combat-map-widget" aria-label="Stridsledarwidget"><header><span>RUNDA ${combat.round}</span><button type="button" class="map-widget-close" data-close-combat-map aria-label="Tillbaka till stridsledningen">×</button></header><strong>${esc(active.name)}</strong><small>${active.dead?'Död':active.knockedOut?'Utslagen':`${active.hp}/${active.maxHp} HP`} · AC ${active.ac}</small><div class="map-widget-actions"><button type="button" class="secondary" data-hp="-1" data-hp-id="${esc(active.id)}" ${active.dead?'disabled':''}>−1 HP</button><button type="button" class="secondary" data-hp="1" data-hp-id="${esc(active.id)}" ${active.dead?'disabled':''}>+1 HP</button><button type="button" class="primary" data-next-turn>Nästa tur →</button></div></aside>`;
 return `<aside class="combat-map-widget" aria-label="Stridsledarwidget"><header><span>${combat.phase==='setup'?'FÖRBEREDELSER':'STRIDEN AVSLUTAD'}</span><button type="button" class="map-widget-close" data-close-combat-map aria-label="Tillbaka till stridsledningen">×</button></header><strong>${combat.participants.length} deltagare</strong><small>${combat.phase==='setup'?'Placera markörer före stridsstart.':'Granska kartan eller stäng vyn.'}</small><div class="map-widget-actions"><button type="button" class="secondary" data-close-combat-map>Till stridsledningen</button></div></aside>`;
}
