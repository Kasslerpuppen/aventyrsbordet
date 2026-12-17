// A content pack carries only authored values. It cannot grant permissions,
// modify actions, select outcomes, or execute arbitrary code.
import keld from './content/keld.js';
import salo from './content/salo.js';
import vindex from './content/vindex.js';
import rorkrona from './content/rorkrona.js';
import asktronen from './content/asktronen.js';
import lyrhamn from './content/lyrhamn.js';
import mahr from './content/mahr.js';
import guides from './content/guides.js';
import {hash} from '../../../optimal02/world.js';
const families=['departure','protector','transmission'];
const motifIds=['care','duty','inheritance'];
const fail=m=>{throw Error('Litterärt innehåll: '+m);};
const array=(a,n,label)=>{if(!Array.isArray(a)||a.length!==n)fail(label+' kräver '+n+' poster');return a;};
const scalar=(v,label)=>{if(typeof v==='string'&&v.trim())return; if(v&&typeof v==='object'&&Object.keys(v).length===1&&Array.isArray(v.variants)&&v.variants.length&&v.variants.every(x=>typeof x==='string'&&x.trim()))return;fail(label+' saknar författad text');};
const map=(v,label)=>{if(!v||typeof v!=='object'||Array.isArray(v)||!Object.keys(v).length)fail(label+' saknar poster');return v;};
const checkRows=(v,n,label)=>Object.entries(map(v,label)).forEach(([k,row])=>array(row,n,label+'.'+k).forEach((x,i)=>scalar(x,label+'.'+k+'.'+i)));
const tokens=new Set(['authority.name','method.name','claim','proposal','road','direct','object','motif','minimum','maximum','protected','reserve']);
function validateData(v,path){if(typeof v==='string'){if(v.includes('{{')||v.includes('}}')){let remainder=v.replace(/\{\{([a-z.]+)\}\}/g,(_,k)=>{if(!tokens.has(k))fail(path+' okänd bindning '+k);if(['minimum','maximum','protected','reserve'].includes(k)?!/^reserve(?:\.|$)/.test(path):!path.startsWith('finale.'))fail(path+' bindning på fel plats');return '';});if(/[{}]/.test(remainder))fail(path+' felaktig bindning');}return;}if(v===null||typeof v==='boolean'||typeof v==='number')return;if(!v||typeof v!=='object')fail(path+' är inte data');if(!Array.isArray(v)&&Object.getPrototypeOf(v)!==Object.prototype)fail(path+' är inte ett vanligt dataobjekt');if(Object.hasOwn(v,'variants')){scalar(v,path);return v.variants.forEach((s,i)=>validateData(s,path+'.variants.'+i));}for(const [k,x] of Object.entries(v)){if(['__proto__','constructor','prototype'].includes(k))fail(path+' reserverad nyckel');validateData(x,path?path+'.'+k:k);}}
export function validatePack(p){
 validateData(p,'');if(p.schema!=='optimal.literary-pack/1'||!(/^[a-z][a-z0-9-]*$/.test(p.id??''))||!families.includes(p.family))fail('ogiltigt paket-ID eller familj');
 const {opening:o,middle:m,finale:f}=p;map(o,'opening');map(m,'middle');map(f,'finale');
 for(const k of motifIds){array(p.motifs[k],3,'motif.'+k).forEach((v,i)=>scalar(v,'motif.'+k+'.'+i));scalar(f.motifs[k],'finale.motif.'+k);}
 checkRows(f.frames,3,'finale.frames');const requiredSlots={departure:['claim','road','proposal'],protector:['direct','object','proposal','motif'],transmission:['object','proposal','motif']}[p.family];for(const row of Object.values(f.frames))for(const item of row)for(const text of typeof item==='string'?[item]:item.variants)for(const k of requiredSlots)if(text.split('{{'+k+'}}').length!==2)fail('slutram kräver exakt en bindning '+k);checkRows(f.proposals,3,'finale.proposals');for(const k of Object.keys(f.frames))if(!f.proposals[k])fail('slutram utan förslag '+k);
 for(const [axis,variants] of Object.entries(m))for(const [cause,b] of Object.entries(map(variants,'middle.'+axis))){const label='middle.'+axis+'.'+cause;array(b.frames,3,label).forEach((row,i)=>array(row,3,label+'.'+i).forEach((x,j)=>scalar(x,label+'.'+i+'.'+j)));array(b.asks,3,label+'.asks').forEach(x=>scalar(x,label));for(const key of ['touch','record'])array(b[key],2,label+'.'+key).forEach(x=>scalar(x,label));}
 if(p.family!=='transmission'){scalar(p.reserve,'reserve');for(const text of typeof p.reserve==='string'?[p.reserve]:p.reserve.variants)if(!text.includes('{{maximum}}')||(!text.includes('{{minimum}}')&&!text.includes('{{protected}}')))fail('lånebelopp måste bindas från lagret');}
 if(p.family==='departure'){map(o.frames,'opening.frames');map(o.claims,'opening.claims');checkRows(o.replies,3,'opening.replies');checkRows(f.claims,3,'finale.claims');map(f.roads,'finale.roads');}
 else {checkRows(o.requests,3,'opening.requests');checkRows(f.objects,2,'finale.objects');checkRows(p.method,2,'method');if(p.family==='protector'){checkRows(f.direct,3,'finale.direct');map(f.bridge,'finale.bridge');}else {checkRows(o.tasks,3,'opening.tasks');scalar(o.observation,'opening.observation');}}
 return p;
}
const deepFreeze=o=>{if(o&&typeof o==='object'&&!Object.isFrozen(o)){Object.freeze(o);for(const v of Object.values(o))deepFreeze(v);}return o;};
export function createCatalog(packs,guideLines=guides){const out=Object.create(null);for(const p of packs){validatePack(p);if(out[p.id])fail('dubbelt ID '+p.id);out[p.id]=deepFreeze(structuredClone(p));}validateData(guideLines,'guides');checkRows(guideLines,3,'guides');return Object.freeze({packs:Object.freeze(out),guides:deepFreeze(structuredClone(guideLines))});}
export const catalog=createCatalog([keld,salo,vindex,rorkrona,asktronen,lyrhamn,mahr]);
// Optional authored alternatives are stable per block path; changing a local
// scene axis cannot perturb the choice in another scene. Published packs are
// immutable: adding alternatives to a published pack requires a revision.
function resolve(v,seed,path,trace){if(v&&typeof v==='object'){if(Object.hasOwn(v,'variants')){const index=(hash(seed+'|'+path)>>>0)%v.variants.length;trace[path]=index;return v.variants[index];}if(Array.isArray(v))return v.map((x,i)=>resolve(x,seed,path+'.'+i,trace));return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,resolve(x,seed,path+'.'+k,trace)]));}return v;}
export function contentFor(catalog,source,seed){const entry=catalog.packs[source.story];if(!entry||entry.family!==source.format)fail('saknar kompatibelt paket för '+source.story);const variants={};return {pack:resolve(entry,String(seed)+'|'+entry.id,entry.id,variants),guides:resolve(catalog.guides,seed,'guides',variants),variants};}
