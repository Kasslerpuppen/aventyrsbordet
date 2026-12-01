import {chooseExpedition,expeditionRows,expeditionFamily,supportsExpedition} from './expedition11-rules.js';

export const supportsExpedition12=supportsExpedition;
export const expeditionFamily12=expeditionFamily;
export const expeditionRows12=expeditionRows;
export function chooseExpedition12(options={},history=[]){
 const comparable=history.map(x=>typeof x==='string'?x.replace(/^v3\.12\|/,'v3.11|'):{...x,fingerprint:String(x.fingerprint??'').replace(/^v3\.12\|/,'v3.11|')});
 const chosen=chooseExpedition({...options,contentVersion:11},comparable);
 return{...chosen,contentVersion:12};
}
