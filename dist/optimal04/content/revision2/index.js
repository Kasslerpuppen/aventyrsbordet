import {catalog} from '../index.js';
import {createCatalog} from '../../catalog.js';
import {invariant} from '../../../optimal02/world.js';
import {established} from './established.js';
import {order} from './order.js';
import {past} from './past.js';
import {journey} from './journey.js';
import {alliance} from './alliance.js';
import {discovery} from './discovery.js';
import {ryttare} from './ryttare.js';
import {huvudstad} from './huvudstad.js';
import {underSnonVariants} from './under-snon.js';
import {deBrutnaEdarnasVariants} from './de-brutna-edarnas-tid.js';
import {riketVariants} from './riket-som-offrades.js';
import {deSistaArvtagarnaVariants} from './de-sista-arvtagarna.js';
import {echoes} from './echoes.js';
// A catalog revision is immutable after delivery. Compose complete semantic
// plans from the original family identity + local relation bundles before binding.
export function createRevisionCatalog(base,extensions,motifs=echoes){const result={};for(const [id,variants] of Object.entries(extensions)){const original=base[id];invariant(original&&variants.length===3,'Tre lokala orsakspaket krävs: '+id);const [first,...rest]=variants;
 const {label:firstLabel,background:firstBackground,foreground:firstForeground,access:firstAccess,knot:_firstKnot,...firstPatch}=first;
 const basePack={...structuredClone(original),...firstPatch,presentation:{label:firstLabel,background:firstBackground,foreground:firstForeground,access:firstAccess}};
 const resolved=[basePack,...rest.map(({label,knot,background,scenes,...patch})=>({...structuredClone(original),...patch,scenes,presentation:{label,background:background??[patch.premise,knot,'För spelledaren: '+patch.secret],foreground:scenes.map(s=>s.foreground),access:scenes.map(s=>s.access)}}))];
 result[id]=Object.freeze(Object.fromEntries(['a','b','c'].map((key,i)=>[key,createCatalog([{...resolved[i],presentation:{...resolved[i].presentation,...(motifs[id]?.[key]?{echoes:motifs[id][key]}:resolved[i].presentation.echoes?{echoes:resolved[i].presentation.echoes}:{})}}])[id]])));}return Object.freeze(result);}
export const revisionCatalog=createRevisionCatalog(catalog,{...established,...order,...past,...journey,...alliance,...discovery,...ryttare,...huvudstad,'under-snon':underSnonVariants,'de-brutna-edarnas-tid':deBrutnaEdarnasVariants,'riket-som-offrades':riketVariants,'de-sista-arvtagarna':deSistaArvtagarnaVariants});
