import {invariant,constructWorld,layouts,personProfiles,hash,picker,clone,paths} from './world.js';
import {localFacts} from './content.js';
import {compileStrategies,initialState,evaluateStrategy,applyStrategy,strategySignature} from './actions.js';
import {realize,exportText} from './realize.js';
export const version='0.2.0';
const CODE_VERSION='w2';
const seedId=seed=>/^[a-z0-9_-]{1,60}$/i.test(String(seed))?String(seed):hash(seed).toString(36);
export const families={departure:'Uppbrottet',protector:'Den bundna beskyddaren',transmission:'Stoppa utbredningen'};
const encode=(baseCode,layout,person,seed)=>['O02',CODE_VERSION,baseCode,layout,person,seed].join('~');
function decode(code){const [id,version,baseCode,layout,person,seed,...rest]=String(code).trim().split('~');invariant(id?.toUpperCase()==='O02'&&version===CODE_VERSION&&/^O01\./i.test(baseCode)&&Object.hasOwn(layouts,layout)&&layout!=='single'&&Object.hasOwn(personProfiles,person)&&/^[a-z0-9_-]{1,60}$/i.test(seed)&&!rest.length,'Ogiltig eller inkompatibel O02-kod');return {baseCode,layout,person,seed};}
export function createOptimal02(base){
 function generate(code){const opts=decode(code),source=localFacts(base.compile(opts.baseCode)),canonical=encode(source.code,opts.layout,opts.person,opts.seed);
 const world=constructWorld(source,opts),strategies=compileStrategies(source,world),render=realize(source,world,strategies);
 const plan={schema:'aventyrsbordet.optimal.plan/0.2.0',code:canonical,story:source.story,graph:source.plan.graph,actions:source.plan.actions.map(a=>({id:a.id,fn:a.fn,relation:a.relation,roles:a.roles,requirements:a.requirements,dependsOn:a.dependsOn})),knowledge:source.plan.knowledge.map((k,index)=>({...k,code:canonical,material:index===0?'record':'evidence-'+(index+1),access:knowledgeAccess(world,k)})),strategies,signature:strategySignature(strategies)};
 return {version,code:canonical,baseCode:source.code,format:source.format,story:source.story,profile:source.profile,selection:world.selection,world,plan,v20:render.v20,text:exportText(render.v20),render,source};}
 function select({family=null,story=null,intent={},seed='random',layout,person,baseCode}={}){
 const s=seedId(seed),pick=picker(s+'|intent');let pool=base.api.listIntent(intent).filter(x=>(!family||x.format===family)&&(!story||x.story===story)&&(!baseCode||x.code.toLowerCase()===baseCode.toLowerCase()));
 invariant(pool.length,'Ingen variant uppfyller kraven; välj inte ett annat omfång i tysthet');const best=pool.filter(x=>x.score===pool[0].score),chosen=pick(best);
 // Intent changes actual world needs when no explicit profile is requested: accessibility
 // for rescue, a local guide for exploration/investigation, a mandatary for negotiation.
 const desired=[...(Object.values(intent.require??{}).flat()),...(Object.values(intent.prefer??{}).flat())];
 const l=layout??(desired.includes('rescue')?'service':pick(['court','service'])),p=person??(desired.includes('negotiation')?'keeper':desired.some(x=>['investigation','exploration'].includes(x))?'guide':pick(['keeper','guide']));
 invariant(['court','service'].includes(l)&&Object.hasOwn(personProfiles,p),'Inkompatibla omval');return encode(chosen.code,l,p,s);
 }
 function reroll(code,axis,value){const d=decode(code);invariant(['layout','person'].includes(axis),'Okänd omvalsaxel');const next=value??(axis==='layout'?(d.layout==='court'?'service':'court'):(d.person==='keeper'?'guide':'keeper'));const out=encode(d.baseCode,axis==='layout'?next:d.layout,axis==='person'?next:d.person,d.seed);decode(out);return out;}
 function knowledgeAccess(world,k){const g=world.places.find(p=>p.slot==='middle').geography;return [...g.entrances.map((from,i)=>{const entry=paths(g,from,g.target,{permit:true,known:true})[0],local=paths(g,g.target,'middle.evidence',{permit:true})[0];return {id:i?'local-route':'main',place:'middle',from,to:'middle.evidence',edges:[...entry,...local],checks:[...entry,...local].map(id=>g.edges.find(e=>e.id===id).test),support:'expert'};}),{id:'reserve',place:'finale',edges:[],checks:['reserve-repeated','same-case-verified'],support:'expert',setup:k.reserve}];}
 function observe(result,state,id,observation,access='main',accessChecks={}){const k=result.plan.knowledge.find(q=>q.id===id);invariant(k,'Okänd kunskap');const route=k.access.find(r=>r.id===access);invariant(route,'Okänd fysisk väg till belägg');invariant(Object.keys(accessChecks).every(x=>route.checks.includes(x)&&typeof accessChecks[x]==='boolean'),'Ogiltiga åtkomstobservationer');invariant(worldMaterial(result,k),'Saknar rätt beläggsmaterial');const checked={...observation,verified:observation.verified===true&&route.checks.every(c=>accessChecks[c]===true)};const next=clone(state);const all=[...(next.findings[id]??[]),checked];const resolution=base.resolveKnowledge(k,all);next.findings[id]=all;return {state:next,resolution};}
 function worldMaterial(result,k){return result.world.items.some(i=>i.slot===k.material&&i.effects.some(e=>e.type==='provide-evidence'&&e.fact===k.factId));}
 function knowledge(result,state){return Object.fromEntries(result.plan.knowledge.map(k=>[k.id,base.resolveKnowledge(k,state.findings[k.id]??[])]));}
 function state(result){return initialState(result.world);}
 function evaluate(result,state,id,observations={}){const r=result.plan.strategies.find(x=>x.id===id);invariant(r,'Okänd handlingsväg');return evaluateStrategy(result.world,result.source,state,r,observations);}
 function apply(result,state,id,observations={},attempt=false){const r=result.plan.strategies.find(x=>x.id===id);invariant(r,'Okänd handlingsväg');return applyStrategy(result.world,result.source,state,r,observations,attempt);}
 return {version,generate,select,reroll,state,evaluate,apply,observe,knowledge,listIntent:base.api.listIntent,listFormats:base.api.listFormats,intentDimensions:base.api.intentDimensions,base:base.api};
}
