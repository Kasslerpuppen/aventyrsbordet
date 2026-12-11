export const COMBAT_MAP_VERSION=2;
export const COMBAT_MAP_TEMPLATE_VERSION=3;
export const DEFAULT_COMBAT_MAP=Object.freeze({width:24,height:16,gridFeet:5});

const validSize=(value,min,max)=>Number.isInteger(value)&&value>=min&&value<=max;
const validBackgroundImage=value=>typeof value==='string'&&value.length<=2_000_000&&/^data:image\/(?:jpeg|png|webp);base64,[a-z\d+/]+=*$/i.test(value)?value:'';
const cellKey=(x,y)=>`${x},${y}`;
export function normalizeMapTerrain(value,width,height){
 const terrain={};if(!value||typeof value!=='object'||Array.isArray(value))return terrain;
 for(const [key,type] of Object.entries(value)){const match=/^(\d+),(\d+)$/.exec(key);if(!match||type!=='water')continue;const x=Number(match[1]),y=Number(match[2]);if(validSize(x,0,width-1)&&validSize(y,0,height-1))terrain[cellKey(x,y)]='water';}
 return terrain;
}
export function normalizeMapWalls(value,width,height){
 const walls={};if(!value||typeof value!=='object'||Array.isArray(value))return walls;
 for(const [key,type] of Object.entries(value)){const match=/^(\d+),(\d+)$/.exec(key);if(!match||!(type===true||type==='wall'))continue;const x=Number(match[1]),y=Number(match[2]);if(validSize(x,0,width-1)&&validSize(y,0,height-1))walls[cellKey(x,y)]='wall';}
 return walls;
}
const wallsFromTerrain=(terrain,width,height)=>normalizeMapWalls(terrain,width,height);
export function nearestWallCellAtPoint(width,height,x,y){
 if(!validSize(width,1,60)||!validSize(height,1,60)||!Number.isFinite(x)||!Number.isFinite(y))throw Error('Väggens position är ogiltig.');
 const vertexX=Math.max(1,Math.min(width,Math.round(Math.max(0,Math.min(1,x))*width)));
 const vertexY=Math.max(1,Math.min(height,Math.round(Math.max(0,Math.min(1,y))*height)));
 return {x:vertexX-1,y:vertexY-1};
}
export function waterCornerFills(terrain,x,y){
 const water=(dx,dy)=>terrain[cellKey(x+dx,y+dy)]==='water',north=water(0,-1),east=water(1,0),south=water(0,1),west=water(-1,0),corners=[];
 if(north&&west)corners.push('nw');if(north&&east)corners.push('ne');if(south&&east)corners.push('se');if(south&&west)corners.push('sw');return corners;
}
export function createCombatMapTemplate({id=globalThis.crypto?.randomUUID?.()??`map-${Date.now().toString(36)}`,name='Ny stridskarta',width=24,height=16,gridFeet=5,terrain={},walls={},backgroundImage=''}={}){
 if(typeof name!=='string'||!name.trim())throw Error('Stridskartan behöver ett namn.');if(!validSize(width,8,60)||!validSize(height,8,60))throw Error('Kartans storlek måste vara mellan 8 och 60 rutor.');if(![5,10].includes(gridFeet))throw Error('Rutstorleken måste vara 5 eller 10 fot.');
 return {version:COMBAT_MAP_TEMPLATE_VERSION,id:String(id),name:name.trim(),width,height,gridFeet,terrain:normalizeMapTerrain(terrain,width,height),walls:{...wallsFromTerrain(terrain,width,height),...normalizeMapWalls(walls,width,height)},backgroundImage:validBackgroundImage(backgroundImage)};
}
export function normalizeCombatMapTemplate(value){
 if(!value||![1,2,COMBAT_MAP_TEMPLATE_VERSION].includes(value.version)||typeof value.id!=='string'||!value.id||typeof value.name!=='string'||!value.name.trim()||!validSize(value.width,8,60)||!validSize(value.height,8,60)||![5,10].includes(value.gridFeet))throw Error('Stridskartans mall stöds inte.');
 return {...value,version:COMBAT_MAP_TEMPLATE_VERSION,name:value.name.trim(),terrain:normalizeMapTerrain(value.terrain,value.width,value.height),walls:{...wallsFromTerrain(value.terrain,value.width,value.height),...normalizeMapWalls(value.walls,value.width,value.height)},backgroundImage:validBackgroundImage(value.backgroundImage)};
}
function spawnPoint(participant,index,width,height){
 const sideIndex=index;
 const x=participant.side==='ally'?2+sideIndex%4*2:width-3-sideIndex%4*2;
 const y=2+Math.floor(sideIndex/4)*2;
 return {x:Math.min(width-1,Math.max(0,x)),y:Math.min(height-1,Math.max(0,y))};
}
export function createCombatMap(participants=[],settings={}){
 const width=settings.width??DEFAULT_COMBAT_MAP.width,height=settings.height??DEFAULT_COMBAT_MAP.height;
 if(!validSize(width,8,60)||!validSize(height,8,60))throw Error('Kartans storlek måste vara mellan 8 och 60 rutor.');
 const positions={};const sideCounts={ally:0,opponent:0,neutral:0};
 for(const participant of participants){const side=['ally','opponent'].includes(participant.side)?participant.side:'neutral',index=sideCounts[side]++;positions[participant.id]=spawnPoint({...participant,side},index,width,height)}
 return {version:COMBAT_MAP_VERSION,width,height,gridFeet:settings.gridFeet===10?10:5,positions,templateId:typeof settings.templateId==='string'?settings.templateId:null,templateName:typeof settings.templateName==='string'?settings.templateName:null,terrain:normalizeMapTerrain(settings.terrain,width,height),walls:{...wallsFromTerrain(settings.terrain,width,height),...normalizeMapWalls(settings.walls,width,height)},backgroundImage:validBackgroundImage(settings.backgroundImage)};
}

export function normalizeCombatMap(value,participants=[]){
 if(value==null)return createCombatMap(participants);
 if(!value||![1,COMBAT_MAP_VERSION].includes(value.version)||!validSize(value.width,8,60)||!validSize(value.height,8,60)||![5,10].includes(value.gridFeet)||!value.positions||typeof value.positions!=='object'||Array.isArray(value.positions))throw Error('Kartdatan stöds inte.');
 const map={version:COMBAT_MAP_VERSION,width:value.width,height:value.height,gridFeet:value.gridFeet,positions:{},templateId:typeof value.templateId==='string'?value.templateId:null,templateName:typeof value.templateName==='string'?value.templateName:null,terrain:normalizeMapTerrain(value.terrain,value.width,value.height),walls:{...wallsFromTerrain(value.terrain,value.width,value.height),...normalizeMapWalls(value.walls,value.width,value.height)},backgroundImage:validBackgroundImage(value.backgroundImage)};
 const validIds=new Set(participants.map(participant=>participant.id));
 for(const [id,position] of Object.entries(value.positions))if(validIds.has(id)&&position&&validSize(position.x,0,map.width-1)&&validSize(position.y,0,map.height-1))map.positions[id]={x:position.x,y:position.y};
 const counts={ally:0,opponent:0,neutral:0};
 for(const participant of participants){const side=['ally','opponent'].includes(participant.side)?participant.side:'neutral';if(!map.positions[participant.id])map.positions[participant.id]=spawnPoint({...participant,side},counts[side],map.width,map.height);counts[side]++;}
 return map;
}

export function moveCombatToken(value,participantId,x,y,participants=[]){
 const map=normalizeCombatMap(value,participants);
 if(!participants.some(participant=>participant.id===participantId))throw Error('Markören finns inte på kartan.');
 if(!validSize(x,0,map.width-1)||!validSize(y,0,map.height-1))throw Error('Markören måste placeras innanför kartans kant.');
 return {...map,positions:{...map.positions,[participantId]:{x,y}}};
}

export function measureCombatDistance(value,from,to){
 const map=normalizeCombatMap(value),validPoint=point=>point&&validSize(point.x,0,map.width-1)&&validSize(point.y,0,map.height-1);
 if(!validPoint(from)||!validPoint(to))throw Error('Avståndets start och slut måste ligga på kartan.');
 const dx=Math.abs(to.x-from.x),dy=Math.abs(to.y-from.y),diagonalSteps=Math.min(dx,dy),straightSteps=Math.max(dx,dy)-diagonalSteps;
 const distanceUnits=straightSteps+diagonalSteps+Math.floor(diagonalSteps/2);
 return {straightSteps,diagonalSteps,distanceUnits,distanceFeet:distanceUnits*map.gridFeet};
}
