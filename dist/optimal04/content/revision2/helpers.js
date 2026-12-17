// Authoring helpers only. A cause package declares a coherent local relation
// bundle; independent forms and implements are selected by the same O04 API.
import {action,actor,implement} from '../../contracts.js';
export const A=action;
export const N=actor;
export const I=(name,appearance,history,limits,op,way,check,success,failure,reveal)=>({tool:implement(name,appearance,history,limits,op,way,check,success,failure),reveal});
export const K=(name,fact,criteria,setup,support,against,reserve,proposal)=>({name,fact,criteria,setup,support,against,reserve,proposal});
export const S=(title,place,domain,heads,body,situation,clues,waiting,actions,foreground,atmosphere,access='open')=>({title,place,domain,reads:heads.map(h=>h+' '+body),readParts:{heads,body},situation,clues,waiting,actions,foreground,atmosphere,access,focus:place});
export const P=(label,premise,secret,goal,stakes,relations,actors,scenes,tools,extra={})=>({label,premise,secret,goal,stakes,relations,actors:Object.fromEntries(['contact','expert','authority'].map((k,i)=>[k,actors[i]])),scenes,implements:tools.map(t=>t.tool),itemReveals:tools.map(t=>t.reveal),...extra});
// Each baseline keeps its original causal relationships; these are the local
// opening-to-ending connecting paragraphs, not a second version of its plot.
export const B=(label,background,foreground,access,extra={})=>({label,background,foreground,access,...extra});
