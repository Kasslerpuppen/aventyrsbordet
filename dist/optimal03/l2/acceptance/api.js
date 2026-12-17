// Final editorial revision of L2, not a new engine. Archived code paths stay
// byte-for-byte routed to their original versions.
import {optimalAuthor as previous,optimalLiterary as archived} from '../author/api.js';
import {optimalAPI as frozen} from '../../../optimal02/product-entry.js';
import {invariant} from '../../../optimal02/world.js';
import {exportText} from '../../../optimal02/realize.js';
import {realize} from './compose.js';
export const version='0.3.3';
const prefix='O03~l2c~',oldPrefix='O03~l2b~';
const encode=code=>prefix+code.split('~').slice(2).join('~');
function oldCode(code){invariant(/^O03~l2c~/i.test(String(code).trim()),'Ogiltig eller inkompatibel O03/L2c-kod');return oldPrefix+String(code).trim().split('~').slice(2).join('~');}
export const decode=code=>previous.decode(oldCode(code));
export const select=(options={})=>encode(previous.select(options));
export const reroll=(code,axis,value)=>encode(previous.reroll(oldCode(code),axis,value));
export function generate(code){const d=decode(code),base=frozen.generate(['O02','w2',d.baseCode,d.layout,d.person,d.seed].join('~')),canonical=encode(previous.select({...d,baseCode:base.baseCode})),{baseCode,...selection}=d;const {world,render}=realize(base.source,base.world,base.render,selection);const plan={...base.plan,code:canonical,knowledge:base.plan.knowledge.map(k=>({...k,code:canonical}))};return {...base,version,code:canonical,selection,world,plan,render,v20:render.v20,text:exportText(render.v20)};}
export const optimalAcceptance=Object.freeze({...previous,version,select,generate,decode,reroll});
export const optimalLiterary=Object.freeze({...optimalAcceptance,generate:code=>/^O03~l2c~/i.test(code)?generate(code):archived.generate(code),decode:code=>/^O03~l2c~/i.test(code)?decode(code):archived.decode(code),reroll:(code,axis,value)=>/^O03~l2c~/i.test(code)?reroll(code,axis,value):archived.reroll(code,axis,value)});
