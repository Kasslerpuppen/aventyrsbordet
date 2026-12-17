// L2 editorial revision, same semantic engine and axis contract. Old L2 is
// deliberately untouched, including its seed-to-text mapping.
import {optimalL2 as archived,optimalLiterary as legacy} from '../api.js';
import {optimalAPI as frozen} from '../../../optimal02/product-entry.js';
import {clone,invariant,validateWorld} from '../../../optimal02/world.js';
import {exportText} from '../../../optimal02/realize.js';
import {bindL2World,realizeL2} from '../realize.js';
import {persona,alternatePortrait} from '../../people.js';
import {motifFor} from '../motifs.js';
import {opening,paras,join} from './openings.js';
import {middle} from './middle.js';
import {finale} from './finale.js';
export const version='0.3.2';
const prefix='O03~l2b~',oldPrefix='O03~l2~';
const encode=code=>prefix+code.split('~').slice(2).join('~');
function oldCode(code){invariant(/^O03~l2b~/i.test(String(code).trim()),'Ogiltig eller inkompatibel O03/L2b-kod');return oldPrefix+String(code).trim().split('~').slice(2).join('~');}
export function decode(code){return archived.decode(oldCode(code));}
const groups=[0,2,1,1,0,2,0,2,0,1],styles=['bound','delegate','promise','protect','verify','reciprocity','sequence','inquire','doubt','act'];
function bindWorld(base,s,o){
 const w=bindL2World(base,s,o);
 if(o.portrait==='second')w.people=w.people.map((n,i)=>{
  const original=base.people[i],group=groups[persona(original).index];if(groups[n.literary.index]!==group)return n;
  for(let j=0;j<64;j++){const alt=alternatePortrait(original,o.seed+'|l2b-contrast|'+n.slot+'|'+j),p=persona(alt);if(groups[p.index]!==group)return {...alt,literary:{...p,strategy:styles[p.index]}};}
  throw Error('Ingen alternativ litterär NPC-respons');
 });
 w.requirementReport=validateWorld(w);return w;
}
const get=(a,k)=>a.find(x=>x.slot===k);
function background(c){
 const {s,contact,expert,authority,affected,guide,method,w,o}=c,{T,K,R,F}=s.ctx;
 const openingPlace=get(w.places,'opening').name,middlePlace=get(w.places,'middle').name,finalPlace=get(w.places,'finale').name;
 const local=`${contact.naming.introduction.charAt(0).toUpperCase()+contact.naming.introduction.slice(1)} finns vid ${openingPlace}. ${contact.goal}`;
 let facts;
 if(s.format==='departure')facts=[join(s.crisis,s.premise,T.clock,K.fact),join(local,`${affected.name} företräder ${K.group}. ${K.claimText} ${guide.name} kan föreslå att ${T.option}. Priset: ${T.price}.`),join(`Vid ${middlePlace} kan ${expert.name} hjälpa rollpersonerna att undersöka ${R.asset}.`,R.proof,`En möjlighet är att ${R.test}. Priset är att ${R.cost}.`),join(`Vid ${finalPlace} väntar ${authority.name}, som behöver en uppgörelse som också fungerar för dem som ännu inte kommit fram.`,F.decision,`En möjlig ordning är att ${F.local}. Priset är att ${F.cost}.`,R.bridge)];
 else if(s.format==='protector')facts=[join(s.premise,s.crisis,T.clock),join(s.conflict,local,K.secret),join(`${expert.name} kan hjälpa till vid ${middlePlace}.`,K.whyAlt),join(`Vid ${finalPlace} måste ${authority.name} och de berörda välja mellan olika priser.`,K.direct,`${method.name} kan föreslå en annan väg:`,F.offer,F.price)];
 else facts=[join(s.premise,s.crisis),join(local,s.conflict,s.hiddenFact),join(`Vid ${middlePlace} kan ${expert.name} undersöka skillnaden mellan vad som sätter i gång tvånget och hur det förs vidare.`,s.claim),join(`Vid ${finalPlace} väntar ${authority.name}.`,s.finalIssue,s.stakes)];
 if(o.tone==='human')return [facts[0],facts[1],facts[2],facts[3]];
 if(o.tone==='dark')return [facts[0],facts[2],facts[1],facts[3]];
 return facts;
}
function renderAuthored(s,w,old,o){
 const c={s,w,o,contact:get(w.people,'contact'),expert:get(w.people,'expert'),authority:get(w.people,'authority'),affected:get(w.people,'affected'),guide:get(w.people,'local-guide'),method:get(w.people,'method-speaker')??get(w.people,'expert'),full:i=>o.length==='long'||o.length==='mixed'&&i!==1,motif:i=>motifFor(s.story,o.motif,i,s.ctx.f?.id??s.ctx.t.id)};
 // Reuse the already validated L2 GM projection (including reserve evidence
 // and conditional routes). None of its public read-aloud prose is reused or
 // scanned. The three authored projections are independently constructed.
 const support=realizeL2(s,w,old,o),texts=[opening(c),middle(c),finale(c)];
 const slots=new Set([...w.places,...w.people,...w.items].map(x=>x.slot).concat(w.resources.map(x=>x.id)));
 const scenes=support.scenes.map((scene,i)=>{const t=texts[i];invariant(t.read?.length>80&&t.refs.every(ref=>slots.has(ref)),'Ogiltigt litterärt block '+t.blocks);return {...scene,'read-aloud':t.read,personSlots:[...new Set([...scene.personSlots,...t.refs.filter(ref=>w.people.some(n=>n.slot===ref))])]};});
 const v20={background:{'adventure-name':s.title,background:background(c)},adventure:scenes.map(({slot,personSlots,...scene})=>scene)};
 const literary={...support.literary,schema:'aventyrsbordet.optimal.literary/0.3.2',composition:'authored-local-blocks',scenes:texts.map((t,i)=>({...support.literary.scenes[i],refs:t.refs,form:t.form,event:t.event,object:t.object,blocks:t.blocks}))};
 return {...support,scenes,v20,literary};
}
export function generate(code){
 const d=decode(code),base=frozen.generate(['O02','w2',d.baseCode,d.layout,d.person,d.seed].join('~')),canonical=encode(archived.select({...d,baseCode:base.baseCode})),{baseCode,...selection}=d;
 const world=bindWorld(base.world,base.source,selection),plan={...base.plan,code:canonical,knowledge:base.plan.knowledge.map(k=>({...k,code:canonical}))},render=renderAuthored(base.source,world,base.render,selection);
 return {...base,version,code:canonical,selection,world,plan,render,v20:render.v20,text:exportText(render.v20)};
}
export function select(options={}){return encode(archived.select(options));}
export function reroll(code,axis,value){return encode(archived.reroll(oldCode(code),axis,value));}
export const optimalAuthor=Object.freeze({...archived,version,select,generate,decode,reroll});
export const optimalLiterary=Object.freeze({...optimalAuthor,generate:code=>/^O03~l2b~/i.test(code)?generate(code):legacy.generate(code),decode:code=>/^O03~l2b~/i.test(code)?decode(code):legacy.decode(code),reroll:(code,axis,value)=>/^O03~l2b~/i.test(code)?reroll(code,axis,value):legacy.reroll(code,axis,value)});
