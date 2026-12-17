import {optimalAPI as frozen} from '../../optimal02/product-entry.js';
import {optimal03 as l1} from '../api.js';
import {invariant,picker,validateWorld} from '../../optimal02/world.js';
import {exportText} from '../../optimal02/realize.js';
import {bindL2World,realizeL2} from './realize.js';
export const version='0.3.1';
export const axes=Object.freeze({...l1.axes,item:['kept','worked'],middle:['incident','dispute','demonstration'],finale:['threshold','claimant','pledge'],motif:['care','duty','inheritance']});
const keys=['layout','person','entrance','tone','length','item','portrait','middle','finale','motif'];
const encode=d=>['O03','l2',d.baseCode,d.layout,d.person,d.seed,d.entrance,d.tone,d.length,d.item,d.portrait,d.middle,d.finale,d.motif].join('~');
export function decodeL2(code){const [id,rev,baseCode,layout,person,seed,entrance,tone,length,item,portrait,middle,finale,motif,...rest]=String(code).trim().split('~'),d={baseCode,layout,person,seed,entrance,tone,length,item,portrait,middle,finale,motif};invariant(id?.toUpperCase()==='O03'&&rev==='l2'&&/^O01\./i.test(baseCode)&&/^[a-z0-9_-]{1,60}$/i.test(seed)&&!rest.length&&keys.every(k=>axes[k].includes(d[k])),'Ogiltig eller inkompatibel O03/L2-kod');return d;}
export function selectL2(options={}){const raw=frozen.select(options),[,,baseCode,layout,person,seed]=raw.split('~'),pick=k=>picker(seed+'|l2|'+k)(axes[k]),d={baseCode,layout,person,seed};for(const k of keys.slice(2))d[k]=options[k]|| (k==='length'?'long':pick(k));const code=encode(d);decodeL2(code);return code;}
export function generateL2(code){const d=decodeL2(code),base=frozen.generate(['O02','w2',d.baseCode,d.layout,d.person,d.seed].join('~')),canonical=encode({...d,baseCode:base.baseCode}),{baseCode,...selection}=d,world=bindL2World(base.world,base.source,selection);world.requirementReport=validateWorld(world);const plan={...base.plan,code:canonical,knowledge:base.plan.knowledge.map(k=>({...k,code:canonical}))},render=realizeL2(base.source,world,base.render,selection);return {...base,version,code:canonical,selection,world,plan,render,v20:render.v20,text:exportText(render.v20)};}
export function rerollL2(code,axis,value){const d=decodeL2(code);invariant(Object.hasOwn(axes,axis),'Okänd L2-omvalsaxel');const list=axes[axis];d[axis]=value??list[(list.indexOf(d[axis])+1)%list.length];const next=encode(d);decodeL2(next);return next;}
export const optimalL2=Object.freeze({...frozen,version,axes,select:selectL2,generate:generateL2,decode:decodeL2,reroll:rerollL2});
// Product dispatch must never reinterpret archived L1 code as L2.
export const optimalLiterary=Object.freeze({...optimalL2,generate:code=>/^O03~l1~/i.test(code)?l1.generate(code):generateL2(code),decode:code=>/^O03~l1~/i.test(code)?l1.decode(code):decodeL2(code),reroll:(code,axis,value)=>/^O03~l1~/i.test(code)?l1.reroll(code,axis,value):rerollL2(code,axis,value)});
