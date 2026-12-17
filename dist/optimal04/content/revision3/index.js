import {revisionCatalog} from '../revision2/index.js';
import {createCatalog} from '../../catalog.js';
import {invitation,corrections,beats} from './editorial.js';
import {siteDescriptions} from './sites.js';
const slots=['opening','middle','finale'];
// Freeze this edition independently of library2. Semantic fields are copied
// unchanged. All editing is local data; the existing realizer uses the same
// plan, binding and scene contract.
export function createPolishedCatalog(base,edits={invitation,corrections,beats,siteDescriptions}){
 return Object.freeze(Object.fromEntries(Object.entries(base).map(([id,plans])=>[id,Object.freeze(Object.fromEntries(Object.entries(plans).map(([cause,original])=>{
  const p=structuredClone(original),c=edits.corrections?.[id]?.[cause]??{},prompts=edits.invitation?.[id]?.[cause]??[];
  const replace=(t,pairs=[])=>pairs.reduce((s,[from,to])=>s.split(from).join(to),t);
  for(const key of ['premise','secret','goal','stakes'])p[key]=replace(p[key],c.background);
  p.presentation.background=p.presentation.background.map(t=>replace(t,c.background));
  p.scenes.forEach((s,i)=>{const pairs=c[slots[i]]??[];s.reads=s.reads.map(t=>replace(t,pairs));if(s.readParts){s.readParts.heads=s.readParts.heads.map(t=>replace(t,pairs));s.readParts.body=replace(s.readParts.body,pairs);} });
  // The added invitation is a local spoken intervention, not an outcome.
  // Empty slots are omitted, since catalog validation rejects empty text.
  p.presentation.editorial={revision:'library3',invitations:Object.fromEntries(prompts.flatMap((t,i)=>t?[[String(i),t]]:[])),beats:edits.beats?.[id]?.[cause]??[],sites:edits.siteDescriptions?.[id]?.[cause]??[]};
  return [cause,createCatalog([p])[id]];
 })))])));
}
export const polishedCatalog=createPolishedCatalog(revisionCatalog);
