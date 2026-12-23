import {ADVENTURE_MAP_ART} from './adventure-map-art.js';
import {normalizeAdventureMap} from './adventure-map-model.js';

export const ADVENTURE_MAP_VIEW_VERSION='adventure-map-view-1.1.0';
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const initials=value=>String(value??'?').trim().split(/\s+/).slice(0,2).map(part=>part[0]??'').join('').toLocaleUpperCase('sv-SE');

function elementMarkup(element,{editable=false,selectedId=null,layer=2}={}){
 const name=esc(element.label||'Dekoration'),active=editable&&element.id===selectedId?' selected':'',selectable=editable?' tabindex="0" role="button" data-map-element="'+esc(element.id)+'" aria-label="'+name+' · dra för att flytta"':'';
 const img=`<img draggable="false" src="${ADVENTURE_MAP_ART[element.artKey]}" alt="">`;
 const marker=element.type==='person'?`<span class="adventure-map-person-token">${esc(initials(element.label))}</span>`:img;
 const caption=element.type==='place'?`<span class="adventure-map-label">${esc(element.label)}</span>`:'';
 return `<div class="adventure-map-element ${element.type}${active}" style="--map-layer:${layer};--map-x:${element.x}%;--map-y:${element.y}%;--map-size:${element.size}%;--map-rotation:${element.rotation}deg"${selectable} data-element-id="${esc(element.id)}">${marker}${caption}</div>`;
}

export function adventureMapMarkup(value,{preview=false,editable=false,selectedId=null}={}){
 const map=normalizeAdventureMap(value),elements=map.elements.map((element,index)=>elementMarkup(element,{editable,selectedId,layer:index+2})).join('');
 return `<div class="adventure-map-artboard${preview?' preview':''}${editable?' editable':''}" data-adventure-map-board data-map-id="${esc(map.id)}" role="${preview?'img':'group'}" aria-label="${esc(map.name)} · karta över äventyret">${`<img class="adventure-map-background" src="${ADVENTURE_MAP_ART[map.backgroundArtKey]}" alt="">`}${elements}</div>`;
}

export function adventureMapPreviewMarkup(value){return adventureMapMarkup(value,{preview:true})}

globalThis.avbordAdventureMapView=Object.freeze({adventureMapMarkup,adventureMapPreviewMarkup});
if(typeof globalThis.dispatchEvent==='function'&&typeof globalThis.CustomEvent==='function')globalThis.dispatchEvent(new CustomEvent('ab:adventure-map-view-ready'));
