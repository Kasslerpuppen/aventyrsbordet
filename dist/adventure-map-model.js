import {ADVENTURE_MAP_ASSETS} from './adventure-map-art.js';

export const ADVENTURE_MAP_CONTRACT='aventyrsbordet.adventure-map';
export const ADVENTURE_MAP_VERSION=4;
const ASSET_KEYS=new Set(ADVENTURE_MAP_ASSETS.map(asset=>asset.key));
const ASSETS_BY_CATEGORY=Object.fromEntries(['settlements','terrain','water','bridges','symbols'].map(category=>[category,ADVENTURE_MAP_ASSETS.filter(asset=>asset.category===category)]));
const elementTypes=new Set(['place','decoration','person']);
const validId=value=>typeof value==='string'&&value.length>0&&value.length<=160;
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const id=()=>globalThis.crypto?.randomUUID?.()??`map-part-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`;
const safeAsset=(key,fallback='bro-53')=>ASSET_KEYS.has(key)?key:(ASSET_KEYS.has(fallback)?fallback:ADVENTURE_MAP_ASSETS[0].key);
const pick=(category,seed='')=>{const assets=ASSETS_BY_CATEGORY[category]??[];if(!assets.length)return ADVENTURE_MAP_ASSETS[0].key;let hash=0;for(const char of String(seed))hash=(Math.imul(hash,31)+char.charCodeAt(0))|0;return assets[(hash>>>0)%assets.length].key};
const WATER_KINDS=new Set(['flod','river','stream','vattendrag','watercourse','alv','a','back','sjo','lake','hav','sea','ocean','water']);
const FOREST_KINDS=new Set(['skog','forest','woodland','woods','lund','vildmark']);
const MOUNTAIN_KINDS=new Set(['berg','mountain','mountains','fjall','klippa','cliff']);
function kindTokens(...values){return values.filter(value=>typeof value==='string').join(' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('sv-SE').split(/[^a-z0-9]+/).filter(Boolean)}
const hasKind=(tokens,kinds)=>tokens.some(token=>kinds.has(token));

function legacyArtKey(element,map){
 const old=String(element.artKey??'');
 if(element.type==='place'){
  const kinds=kindTokens(element.placeKind,element.kind,element.placeData?.kind,element.placeData?.type,element.placeData?.category,element.placeData?.placeContext?.type);
  if(hasKind(kinds,WATER_KINDS))return pick('water',element.id??kinds.join(' '));
  if(hasKind(kinds,FOREST_KINDS))return pick('terrain',`skog ${element.id??kinds.join(' ')}`);
  if(hasKind(kinds,MOUNTAIN_KINDS))return pick('terrain',`berg ${element.id??kinds.join(' ')}`);
  if(old==='forest')return pick('terrain','skog');
  if(old==='mountains')return pick('terrain','berg');
  return pick('settlements',element.id??element.label);
 }
 const aliases={forest:'skog-41',mountains:'berg-31',water:'sjo-05',river:'flod-01',riverAlt:'flod-03',compass:'kompassros-29'};
 if(aliases[old])return safeAsset(aliases[old]);
 const match=old.match(/^ornament(\d+)$/);if(match)return safeAsset('bro-53');
 return safeAsset(old);
}

export function normalizeAdventureMap(value){
 if(!value||value.contract!==ADVENTURE_MAP_CONTRACT||![1,2,3,ADVENTURE_MAP_VERSION].includes(value.version)||!validId(value.id)||!validId(value.adventureId)||!Array.isArray(value.elements))throw Error('Äventyrskartan har ett format som inte stöds.');
 const elements=value.elements.slice(0,200).flatMap(element=>{
  if(!element||!validId(element.id)||!elementTypes.has(element.type))return [];
  const x=Number(element.x),y=Number(element.y),size=Number(element.size),rotation=Number(element.rotation??0);
  if(![x,y,size,rotation].every(Number.isFinite))return [];
  const artKey=value.version===1?legacyArtKey(element,value):safeAsset(element.artKey);
  return [{id:element.id,type:element.type,sourceId:validId(element.sourceId)?element.sourceId:null,label:String(element.label??'').slice(0,100),artKey,artKeyManual:value.version>=3&&element.artKeyManual===true,x:clamp(x,0,100),y:clamp(y,0,100),size:clamp(size,2,36),rotation:clamp(rotation,-180,180)}];
 });
 return {contract:ADVENTURE_MAP_CONTRACT,version:ADVENTURE_MAP_VERSION,id:value.id,adventureId:value.adventureId,name:String(value.name??'Äventyrskarta').trim().slice(0,100)||'Äventyrskarta',seed:String(value.seed??'').slice(0,120),backgroundArtKey:value.version===1?'bakgrund':safeAsset(value.backgroundArtKey,'bakgrund'),elements};
}

export function seededRandom(seed){
 let state=2166136261;
 for(const char of String(seed??'')){state^=char.charCodeAt(0);state=Math.imul(state,16777619)}
 return ()=>{state+=0x6D2B79F5;let t=state;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296};
}

function placeArt(place){
 // Names, notes and prose are not place types: ordinary Swedish words containing
 // å/ä/ö used to satisfy JavaScript's ASCII-only \b checks and produce false rivers.
 const kinds=kindTokens(place?.kind,place?.type,place?.placeKind,place?.placeData?.kind,place?.placeData?.type,place?.placeData?.category,place?.placeData?.placeContext?.type,place?.waterType,place?.placeData?.waterType);
 if(hasKind(kinds,WATER_KINDS))return pick('water',place?.id??kinds.join(' '));
 if(hasKind(kinds,FOREST_KINDS))return pick('terrain',`skog ${place?.id??kinds.join(' ')}`);
 if(hasKind(kinds,MOUNTAIN_KINDS))return pick('terrain',`berg ${place?.id??kinds.join(' ')}`);
 return pick('settlements',place?.id??place?.name);
}

function decorArt(kind,random,index){
 const category=kind==='forest'||kind==='mountains'?'terrain':kind==='river'||kind==='water'?'water':kind==='symbol'?'symbols':'bridges';
 const choices=ASSETS_BY_CATEGORY[category]??[];return choices[Math.floor(random()*Math.max(1,choices.length))]?.key??ADVENTURE_MAP_ASSETS[index%ADVENTURE_MAP_ASSETS.length].key;
}

export function createAdventureMap({adventure,scenes=[],places=[],seed=globalThis.crypto?.randomUUID?.()??String(Date.now()),mapId=id()}={}){
 if(!adventure?.id)throw Error('Välj ett sparat äventyr först.');
 const random=seededRandom(seed),elements=[],used=[];
 const base={contract:ADVENTURE_MAP_CONTRACT,version:ADVENTURE_MAP_VERSION,id:mapId,adventureId:adventure.id,name:`Karta · ${adventure.name||'Äventyret'}`,seed,backgroundArtKey:'bakgrund',elements};
 const add=(element)=>{elements.push({id:id(),...element})};
 const count=Math.max(1,places.length);
 places.forEach((place,index)=>{
  const column=index%Math.ceil(Math.sqrt(count)),row=Math.floor(index/Math.ceil(Math.sqrt(count))),columns=Math.ceil(Math.sqrt(count)),rows=Math.ceil(count/columns);
  let x=18+(column+.5)*(64/columns)+(random()-.5)*8,y=20+(row+.5)*(60/rows)+(random()-.5)*8;
  for(let tries=0;tries<8&&used.some(point=>Math.hypot(point.x-x,point.y-y)<14);tries++){x=14+random()*72;y=15+random()*68}
  used.push({x,y});
  add({type:'place',sourceId:place.id,label:place.name||'Plats',artKey:placeArt(place),x,y,size:12+random()*3,rotation:(random()-.5)*9});
 });
 const decorations=['forest','forest','mountains','mountains','river','water','forest','ornament','mountains','water','ornament','forest'];
 decorations.forEach((kind,index)=>{
  const x=7+random()*86,y=7+random()*86;
  if(used.some(point=>Math.hypot(point.x-x,point.y-y)<9))return;
  add({type:'decoration',sourceId:null,label:'',artKey:decorArt(kind,random,index),x,y,size:8+random()*9,rotation:(random()-.5)*20});
 });
 add({type:'decoration',sourceId:null,label:'Norr',artKey:'kompassros-29',x:91,y:15,size:10,rotation:0});
 return normalizeAdventureMap(base);
}

export function refreshAdventureMapPlaceArt(map,places=[]){
 const current=normalizeAdventureMap(map),byId=new Map(places.filter(place=>validId(place?.id)).map(place=>[place.id,place]));
 let changed=map.version!==ADVENTURE_MAP_VERSION;
 for(const element of current.elements){
  if(element.type!=='place'||element.artKeyManual)continue;
  const place=byId.get(element.sourceId);if(!place)continue;
  const artKey=placeArt(place);if(element.artKey!==artKey){element.artKey=artKey;changed=true}
 }
 return {map:current,changed};
}

export function createAdventureMapElement({type='decoration',label='',artKey='bro-53',sourceId=null,x=50,y=50,size=12,rotation=0}={}){
 return {id:id(),type,sourceId,label,artKey:safeAsset(artKey),artKeyManual:false,x,y,size,rotation};
}

export function moveAdventureMapElement(map,id,x,y){
 const current=normalizeAdventureMap(map),element=current.elements.find(part=>part.id===id);
 if(!element)throw Error('Kartdelen finns inte.');
 const nextX=clamp(Number(x),0,100),nextY=clamp(Number(y),0,100),moved=element.x!==nextX||element.y!==nextY;
 element.x=nextX;element.y=nextY;
 if(moved){current.elements.splice(current.elements.indexOf(element),1);current.elements.push(element)}
 return current;
}
export function resizeAdventureMapElement(map,id,size){
 const current=normalizeAdventureMap(map),element=current.elements.find(part=>part.id===id);
 if(!element)throw Error('Kartdelen finns inte.');element.size=clamp(Number(size),2,36);return current;
}
export function setAdventureMapElementArt(map,id,artKey){
 const current=normalizeAdventureMap(map),element=current.elements.find(part=>part.id===id);
 if(!element)throw Error('Kartdelen finns inte.');element.artKey=safeAsset(artKey);element.artKeyManual=true;return current;
}
export function setAdventureMapBackground(map,artKey){const current=normalizeAdventureMap(map);current.backgroundArtKey=safeAsset(artKey,'bakgrund');return current}
export function removeAdventureMapElement(map,id){const current=normalizeAdventureMap(map);current.elements=current.elements.filter(element=>element.id!==id);return current}
export function addAdventureMapElement(map,element){const current=normalizeAdventureMap(map);current.elements.push(createAdventureMapElement(element));return normalizeAdventureMap(current)}
