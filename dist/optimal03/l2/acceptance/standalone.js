import {hash} from '../../../optimal02/world.js';
import {persona} from '../../people.js';
import {literaryPlace} from '../../places.js';
import {goalVoices,staffVoices,businessViews,settlementViews,businessMentions} from './content/standalone.js';
const cap=s=>s[0].toLocaleUpperCase('sv-SE')+s.slice(1);
const join=(...v)=>v.flat(Infinity).filter(Boolean).join(' ');
const groups=[0,2,1,1,0,2,0,2,0,1];
const encounterHabits=['Vill kontrollera underlaget innan ett åtagande. Låt personen först be om ett konkret exempel.','Börjar med att fråga vem som drabbas. Ett erbjudande som skyddar den personen gör samtalet mer öppet.','Föreslår en arbetsfördelning och vill veta vad motparten faktiskt tar ansvar för.'];
export function literaryPerson(n,{explicitLine=false}={}){
 const p=persona(n),index=groups[p.index],goal=n.goal?.replace(/^Vill /,'').replace(/\.$/,'');
 const lines=goalVoices[goal]??staffVoices[n.professionId],line=explicitLine||!lines?n.line:lines[index];
 return {...n,line,literary:{...p,revision:'0.3.3',approach:['verify','care','coordinate'][index],interaction:encounterHabits[index],grounded:lines?goalVoices[goal]?'goal':'work':'original-line'}};
}
const pick=(arr,seed)=>arr[hash(seed)%arr.length];
function distinctChildren(children){const seen=new Set();return children.filter(c=>c.operations&&!seen.has(c.type)&&seen.add(c.type));}
export function literaryStandalonePlace(root,children,seed){
 const p=literaryPlace(root),byType=businessViews[root.type];let main;
 if(byType){main=pick(byType,`${seed}|${root.type}|visit`);}
 else {
  const size=({village:'Husen ligger kring den gemensamma vägen.',city:'Flera kvarter hör till samma stad, men arbetet är fördelat mellan dem.',district:'Kvarteret har egna arbetsplatser inom den större bebyggelsen.'})[root.type]??'';
  const list=distinctChildren(children).slice(0,3).map(c=>businessMentions[c.type]).filter(Boolean);
  const details=list.length?cap(list.join('; '))+'.':'';
  main=join(size,pick(settlementViews[root.setting],`${seed}|${root.type}|visit`),details);
 }
 // Public route, shelter and water are factual geography. The business image
 // is chosen by actual type, not the shared spatial profile's narrative.
 const shelter=root.geography.rooms.find(r=>r.id===p.refs.shelter)?.description;
 const focus=root.geography.rooms.find(r=>r.id===root.geography.target)?.description;
 const water=root.supplyNetwork?'Här hämtar hushållen sitt dricksvatten; om brunnen eller bärvägen blir obrukbar måste en annan källa ordnas.':'',stable=join(main,focus,p.publicRoute,shelter,water);
 const literary={...p,revision:'0.3.3',stable,visit:main,profile:byType?root.type:root.setting};
 return {...root,description:stable,literary};
}
export function literaryChild(child,seed){if(!child.operations||!businessViews[child.type])return child;const main=pick(businessViews[child.type],`${seed}|${child.id}|visit`);return {...child,description:main,staff:child.staff.map(n=>literaryPerson(n))};}
