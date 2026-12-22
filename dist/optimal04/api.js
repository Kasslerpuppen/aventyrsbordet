import {registry as expanded,books} from '../optimal10/shelf.js';
import {catalog} from './content/index.js';
import {revisionCatalog} from './content/revision2/index.js';
import {polishedCatalog} from './content/revision3/index.js';
import {families} from './contracts.js';
import {bindWorld} from './world.js';
import {graphFor,compile} from './compile.js';
import {realize} from './realize.js';
import {hash,picker,invariant,clone,paths} from '../optimal02/world.js';
import {initialState,evaluateStrategy,applyStrategy} from '../optimal02/actions.js';
import {exportText} from '../optimal02/realize.js';
import {baseEngine} from '../optimal02/base-bundle.js';
import {realmSettings} from '../scenario-generator.js';
export const version='0.4.0',axes=Object.freeze({layout:['court','service'],person:['keeper','guide'],entrance:['event','encounter','choice'],middle:['incident','dispute','demonstration'],finale:['threshold','claimant','pledge'],tone:['human','dark','epic'],length:['short','long','mixed'],item:['first','second'],portrait:['first','second'],motif:['care','duty','inheritance']});
const keys=Object.keys(axes),encode=d=>['O04',d.edition??(d.cause?'library2':'library1'),d.story,d.seed,...keys.map(k=>d[k]),...(d.cause?[d.cause]:[])].join('~');
export const activeVersion='0.4.1';
export const activeAxes=Object.freeze({...axes,cause:['a','b','c']});
function applyLocalForms(p,o){
 const selectors={opening:o.entrance,middle:o.middle,finale:o.finale};
 const scenes=p.scenes.map((scene,i)=>{
  const slot=['opening','middle','finale'][i],form=scene.forms?.[selectors[slot]];
  if(!form)return scene;
  const merged={...scene,...form};
  if(Object.hasOwn(form,'reads')&&!Object.hasOwn(form,'readParts'))delete merged.readParts;
  delete merged.forms;
  return merged;
 });
 return {...p,scenes,...(p.presentation?{presentation:{...p.presentation,foreground:scenes.map((s,i)=>s.foreground??p.presentation.foreground[i]),access:scenes.map((s,i)=>s.access??p.presentation.access[i])}}:{})};
}
export function decode(code,registry=expanded){const [id,rev,story,seed,...v]=String(code).trim().split('~');const d={story,seed,...Object.fromEntries(keys.map((k,i)=>[k,v[i]])),...(['library2','library3'].includes(rev)?{cause:v[keys.length]}:{}),...(rev==='library3'?{edition:rev}:{})};invariant(id?.toUpperCase()==='O04'&&['library1','library2','library3'].includes(rev)&&Object.hasOwn(registry,story)&&/^[a-z0-9_-]{1,60}$/i.test(seed)&&v.length===keys.length+(rev==='library1'?0:1)&&keys.every(k=>axes[k].includes(d[k]))&&(rev==='library1'||activeAxes.cause.includes(d.cause)),'Ogiltig eller inkompatibel O04-kod');return d;}
export function select(options={},registry=catalog){const seed=String(options.seed??'random'),s=/^[a-z0-9_-]{1,60}$/i.test(seed)?seed:hash(seed).toString(36),p=options.story?registry[options.story]:picker(s+'|story')(Object.values(registry));invariant(p,'Okänd grundhistoria');const d={story:p.id,seed:s,...Object.fromEntries(keys.map(k=>[k,options[k]||picker(s+'|'+k)(axes[k])]))},code=encode(d);decode(code,registry);return code;}
export function selectActive(options={},registry=catalog,revisions=revisionCatalog){const d=decode(select(options,registry),registry);d.cause=options.cause||picker(d.seed+'|cause')(activeAxes.cause);invariant(revisions[d.story]?.[d.cause],'Okänt orsakspaket');return encode(d);}
export function selectPolished(options={},registry=expanded,revisions=books){const d=decode(selectActive(options,registry,revisions),registry);return encode({...d,edition:'library3'});}
export function reroll(code,axis,value,registry=expanded){const d=decode(code,registry),available=d.cause?activeAxes:axes;invariant(Object.hasOwn(available,axis),'Okänd omvalsaxel');const list=available[axis];d[axis]=value??list[(list.indexOf(d[axis])+1)%list.length];const next=encode(d);decode(next,registry);return next;}
export function generate(code,registry=expanded,revisions=revisionCatalog,polished=books){const d=decode(code,registry),base=d.edition==='library3'?polished[d.story]?.[d.cause]:d.cause?revisions[d.story]?.[d.cause]:registry[d.story];invariant(base,'Saknat versionsbundet orsakspaket');const canonical=encode(d),{story,...o}=d,p=applyLocalForms(base,o),graph=graphFor(p),world=bindWorld(p,o,graph),plan=compile(p,world,o,canonical),render=realize(p,world,plan,o),profile={scope:['one-session'],experience:families[p.family].experience,goal:families[p.family].goal};const source={story:p.id,format:p.family,setting:realmSettings[p.realm]&&{...realmSettings[p.realm],realm:p.realm},crisis:p.premise,hiddenFact:p.secret,finalIssue:p.goal,plan};return {version:d.edition==='library3'?'1.0.0':d.cause?activeVersion:version,story:p.id,format:p.family,profile,code:canonical,baseCode:p.id,selection:o,world,plan,render,source,v20:render.v20,text:exportText(render.v20)};}
const route=(r,id)=>{const a=r.plan.strategies.find(s=>s.id===id);invariant(a,'Okänd handlingsväg');return a;};
const state=r=>initialState(r.world),evaluate=(r,s,id,obs={})=>evaluateStrategy(r.world,r.source,s,route(r,id),obs),apply=(r,s,id,obs={},attempt=false)=>applyStrategy(r.world,r.source,s,route(r,id),obs,attempt);
function observe(r,state,id,observation,access='main',accessChecks={}){const k=r.plan.knowledge.find(q=>q.id===id),a=k?.access.find(q=>q.id===access);invariant(k&&a,'Okänd kunskap eller åtkomst');invariant(Object.keys(accessChecks).every(x=>a.checks.includes(x)&&typeof accessChecks[x]==='boolean'),'Ogiltiga åtkomstobservationer');const material=a.material??k.material;if(material)invariant(r.world.items.some(i=>i.slot===material&&i.owner===a.support&&i.effects.some(e=>e.type==='provide-evidence'&&e.fact===k.factId)),'Saknat beläggsmaterial');const g=r.world.places.find(p=>p.slot===a.place)?.geography;invariant(g&&paths(g,a.from,a.to,{permit:true,known:true}).some(p=>JSON.stringify(p)===JSON.stringify(a.edges)),'Beläggets åtkomstväg saknas');invariant(r.world.people.some(n=>n.slot===a.support&&n.story.station===a.place&&n.story.knowledge.some(q=>q.kind==='evidence'&&q.references.includes(a.place+'.evidence'))),'Saknat lokalt kunskapsmandat');const checked={...observation,verified:observation.verified===true&&a.checks.every(c=>accessChecks[c]===true)},next=clone(state),all=[...(next.findings[id]??[]),checked],resolution=baseEngine.resolveKnowledge(k,all);next.findings[id]=all;return {state:next,resolution};}
const knowledge=(r,s)=>Object.fromEntries(r.plan.knowledge.map(k=>[k.id,baseEngine.resolveKnowledge(k,s.findings[k.id]??[])]));
export const optimal04=Object.freeze({version,activeVersion,axes,activeAxes,select,selectActive,selectPolished,generate,decode,reroll,state,evaluate,apply,observe,knowledge});
