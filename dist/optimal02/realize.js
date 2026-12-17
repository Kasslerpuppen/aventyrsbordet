// The authored and versioned O01 text remains the literary basis. All new
// binding is performed before this projection; no string/name replacement.
import {clone} from './world.js';
const join=(...parts)=>parts.flat().filter(Boolean).join('\n\n');
export function realize(s,w,routes){
 const original=clone(s.original.v20),scenes=[];
 for(const [idx,slot] of ['opening','middle','finale'].entries()){
  const old=original.adventure[idx],p=w.places.find(x=>x.slot===slot),sceneRoutes=routes.filter(r=>r.slot===slot),support={...old['gm-support']};
  const routeOptions=[...new Map(sceneRoutes.filter(r=>r.approach).map(r=>[r.approach,r])).values()];
  // Preserve the source's action consequences. New local strategies only refine
  // how to reach a position, perform a bounded operation or obtain evidence.
  const additions=routeOptions.map(r=>r.approach);
  if(additions.length)support['possible-paths']=join(support['possible-paths'],'Lokala handlingsvägar:',additions);
  const contact=w.people.find(n=>n.slot==='contact');
  if(slot==='opening')support['clues']=join(support['clues'],`${contact.generatedRole.charAt(0).toUpperCase()+contact.generatedRole.slice(1)} ${contact.name} ${w.selection.person==='keeper'?'kan förhandla inom ett avgränsat mandat.':'känner vägen från '+p.geography.rooms.find(r=>r.id==='opening.approach').label+' men får inte ge bort andras resurser.'}`);
  const res=w.resources.find(x=>x.place===slot&&x.kind==='loan');if(res)support['possible-paths']=join(support['possible-paths'],`Bokför högst ${res.maximum} ${res.unit}; ${res.minimum} stannar, inklusive eventuell buffert. Lån kräver både samtycke och faktisk överlämning.`);
  const personSlots=[...new Set([...w.people.filter(n=>n.story.station===slot).map(n=>n.slot),...sceneRoutes.map(r=>r.person).filter(Boolean),...(slot==='opening'&&s.format==='transmission'?['expert']:[]),...(slot==='finale'?['authority','expert']:[])])];
  scenes.push({...old,'gm-support':support,slot,personSlots});
 }
 const v20={background:original.background,adventure:scenes.map(({slot,personSlots,...scene})=>scene)};
 return {v20,scenes,goal:s.format==='departure'?s.finalOffer:s.format==='protector'?s.finalOffer:s.finalIssue,reward:original.adventure[2]['gm-support']['success-consequences'],continuation:s.claim,stakes:s.stakes,secret:s.hiddenFact};
}
export function exportText(v){return ['Äventyrets namn: '+v.background['adventure-name'],'Bakgrund',...v.background.background,...v.adventure.map(s=>[s['scene-name'],'Plats: '+s.place,'Läs högt för spelarna: '+s['read-aloud'],...Object.entries(s['gm-support']).map(([k,t])=>k+': '+t)].join('\n'))].join('\n\n');}
