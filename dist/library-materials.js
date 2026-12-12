// Delete saved library material and its placements, while preserving combat snapshots.
export const LIBRARY_MATERIALS_VERSION='1.0.0';
export function withoutLibraryMaterial(campaign,id,{kind='item'}={}){
 const next=structuredClone(campaign),removed=new Set();
 if(kind==='combat-map'){
  if(!(next.combatMaps??[]).some(map=>map.id===id))throw Error('Stridskartan finns inte längre.');
  next.combatMaps=next.combatMaps.filter(map=>map.id!==id);removed.add('combat-map-'+id);
 }else{
  const item=next.items?.find(item=>item.id===id);if(!item||!['Bild','Karta'].includes(item.type))throw Error('Materialet kan inte raderas från biblioteket.');
  next.items=next.items.filter(item=>item.id!==id);removed.add(id);
 }
 for(const item of next.items??[]){
  if(item.scene){for(const key of ['links','media'])if(Array.isArray(item.scene[key]))item.scene[key]=item.scene[key].filter(ref=>!removed.has(ref)&&!removed.has('media-'+ref));}
 }
 for(const state of Object.values(next.layouts??{})){
  for(const key of ['extra','hidden'])if(Array.isArray(state[key]))state[key]=state[key].filter(ref=>!removed.has(ref));
  for(const key of ['positions','folds'])for(const ref of removed)if(state[key])delete state[key][ref];
 }
 if(removed.has(next.selected))next.selected=null;
 return next;
}
