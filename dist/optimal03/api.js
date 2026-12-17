import {optimalAPI as frozen} from '../optimal02/product-entry.js';
import {invariant,picker,hash,validateWorld,clone} from '../optimal02/world.js';
import {exportText} from '../optimal02/realize.js';
import {bindLiteraryWorld,realize03} from './realize.js';
export const version='0.3.0';
export const axes=Object.freeze({layout:['court','service'],person:['keeper','guide'],entrance:['event','encounter','choice'],tone:['human','dark','epic'],length:['short','long','mixed'],item:['slate','folio'],portrait:['first','second']});
const keyList=Object.keys(axes);
export function decode03(code){const [id,rev,baseCode,layout,person,seed,entrance,tone,length,item,portrait,...rest]=String(code).trim().split('~');const selection={layout,person,seed,entrance,tone,length,item,portrait};invariant(id?.toUpperCase()==='O03'&&rev==='l1'&&/^O01\./i.test(baseCode)&&/^[a-z0-9_-]{1,60}$/i.test(seed)&&!rest.length&&keyList.every(k=>axes[k].includes(selection[k])),'Ogiltig eller inkompatibel O03-kod');return {baseCode,...selection};}
const encode=d=>['O03','l1',d.baseCode,d.layout,d.person,d.seed,d.entrance,d.tone,d.length,d.item,d.portrait].join('~');
export function select03(options={}){
 const raw=frozen.select(options),[, ,baseCode,layout,person,seed]=raw.split('~');const pick=axis=>picker(seed+'|l1|'+axis)(axes[axis]);const d={baseCode,layout,person,seed,entrance:options.entrance||pick('entrance'),tone:options.tone||pick('tone'),length:options.length||'long',item:options.item||pick('item'),portrait:options.portrait||pick('portrait')};const code=encode(d);decode03(code);return code;
}
export function generate03(code){
 const d=decode03(code),base=frozen.generate(['O02','w2',d.baseCode,d.layout,d.person,d.seed].join('~')),canonical=encode({...d,baseCode:base.baseCode});
 const {baseCode,...selection}=d,world=bindLiteraryWorld(base.world,selection,base.source);world.requirementReport=validateWorld(world);
 const plan={...base.plan,code:canonical,knowledge:base.plan.knowledge.map(k=>({...k,code:canonical}))};
 const render=realize03(base.source,world,base.render,selection);
 return {...base,version,code:canonical,selection,world,plan,render,v20:render.v20,text:exportText(render.v20)};
}
export function reroll03(code,axis,value){const d=decode03(code);invariant(Object.hasOwn(axes,axis),'Okänd litterär omvalsaxel');const list=axes[axis];d[axis]=value??list[(list.indexOf(d[axis])+1)%list.length];const next=encode(d);decode03(next);return next;}
export const optimal03=Object.freeze({...frozen,version,select:select03,generate:generate03,reroll:reroll03,decode:decode03,axes});
