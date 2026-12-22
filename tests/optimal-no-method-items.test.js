import test from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../dist/optimal04/content/index.js';
import {createCatalog} from '../dist/optimal04/catalog.js';
import {optimal04} from '../dist/optimal04/api.js';
import {projectProduct} from '../dist/optimal02/projection.js';

const story='nar-huvudstaden-fick-hjul';
const selection={story,seed:'no-method-items',layout:'court',person:'keeper',entrance:'event',middle:'incident',finale:'threshold',tone:'human',length:'long',item:'first',portrait:'first',motif:'care'};

function assertNoBrokenRefs(projected){
 const meta=projected.adventure.generatedScenario.optimal,slots=new Set([
  ...meta.world.places.map(x=>x.slot),...meta.world.people.map(x=>x.slot),...meta.world.items.map(x=>x.slot)
 ]);
 for(const scene of meta.literary.scenes)for(const ref of scene.refs)assert.ok(slots.has(ref),`bruten scenreferens: ${ref}`);
 for(const action of [...meta.plan.actions,...meta.plan.strategies])for(const requirement of action.requirements??[])if(requirement.kind==='item')assert.ok(meta.world.items.some(item=>item.slot===requirement.slot),`saknat föremål för krav ${requirement.slot}`);
}

test('föremålsfritt O04-paket behåller kunskapsstöd och platsens spelbara struktur genom spara/öppna',()=>{
 const code=optimal04.select(selection,catalog),base=catalog[story];
 const noItemsPack={...base,id:'test-huvudstad-utan-redskap',stock:null,implements:[],knowledge:{...base.knowledge,materials:false}};
 delete noItemsPack.itemReveals;
 const registered=createCatalog([...Object.values(catalog),noItemsPack]);
 assert.ok(registered[noItemsPack.id],'föremålsfritt paket registreras via den vanliga katalogvalideringen');
 assert.throws(()=>createCatalog([...Object.values(catalog),{...noItemsPack,id:'test-huvudstad-ett-redskap',implements:[base.implements[0]]}]),/antingen inga redskap eller två/,'ett ensamt redskap får inte registreras');
 const noItemsCatalog={...registered,[story]:registered[noItemsPack.id]};
 const result=optimal04.generate(code,noItemsCatalog),projected=projectProduct(result,{makeId:(()=>{let id=0;return ()=>`saved-${++id}`})(),timestamp:()=> '2026-01-01T00:00:00.000Z'});
 const {world,plan,render}=result;
 assert.deepEqual(world.items,[]);
 assert.equal(world.places.find(x=>x.slot==='middle').geography.edges.length>0,true);
 assert.equal(plan.graph.nodes.resource.type,'place');
 assert.equal(plan.actions.filter(x=>x.slot==='middle').length,base.scenes[1].actions.length);
 assert.deepEqual(plan.actions.filter(x=>x.slot==='middle').map(x=>x.operation),base.scenes[1].actions.map(x=>x.operation));
 assert.deepEqual(plan.actions.filter(x=>x.slot==='middle').map(x=>x.requirements[0]),base.scenes[1].actions.map(x=>x.check));
 assert.ok(plan.knowledge.length>0);
 assert.ok(plan.knowledge[0].access.every(access=>!('material' in access)));
 assert.ok(world.people.find(x=>x.slot==='expert').story.knowledge.some(k=>k.references.includes('middle.evidence')));
 assert.ok(render.scenes[1]['gm-support'].clues.includes(base.knowledge.support));
 assert.ok(render.scenes[1]['gm-support'].clues.includes(base.knowledge.against));
 assert.ok(!JSON.stringify(render).match(/\{\{[a-z]+\}\}/i),'ouppfylld platshållare läckte in i visningen');
 const knowledge=plan.knowledge[0],access=knowledge.access[0],observed=optimal04.observe(result,optimal04.state(result),'local-fact',{code:knowledge.code,story:knowledge.story,method:knowledge.method,fact:knowledge.factId,criterion:knowledge.criteria[0],result:'support',caseId:'place-case',verified:true},access.id,Object.fromEntries(access.checks.map(check=>[check,true])));
 assert.equal(observed.resolution.criteria[knowledge.criteria[0]],'support','kunskapsstöd kunde inte prövas utan föremålskort');
 assert.ok(!JSON.stringify(render.literary).match(/"refs":\[[^\]]*"(?:implement|record|reserve)"/));
 assertNoBrokenRefs(projected);

 const saved=JSON.parse(JSON.stringify(projected));
 assert.deepEqual(saved.items,[]);
 assert.deepEqual(saved.adventure.scenario.scener.map(s=>s.actions),projected.adventure.scenario.scener.map(s=>s.actions));
 assert.ok(saved.adventure.scenario.scener.every(scene=>scene.fields.some(field=>field.id==='clues')));
 assert.ok(saved.adventure.scenario.scener[1].handling.length>0,'platsens lokala vägar/handlingar försvann vid visning');
 const reopened=optimal04.generate(saved.adventure.generatedScenario.optimal.code,noItemsCatalog);
 assert.deepEqual(reopened.world.items,[]);
 assert.equal(reopened.plan.strategies.length,plan.strategies.length);
 assert.equal(reopened.render.scenes[1]['gm-support'].clues,render.scenes[1]['gm-support'].clues);
 assertNoBrokenRefs(saved);
});

test('äldre O04-kod behåller tvåredskaps- och kunskapskort vid generering och spara/öppna',()=>{
 const code=optimal04.select(selection,catalog),result=optimal04.generate(code,catalog),projected=projectProduct(result,{makeId:(()=>{let id=0;return ()=>`legacy-${++id}`})(),timestamp:()=> '2026-01-01T00:00:00.000Z'});
 assert.equal(result.world.items.filter(x=>x.slot==='implement').length,1);
 assert.deepEqual(result.world.items.map(x=>x.slot),['implement','record','reserve']);
 assert.ok(result.plan.strategies.some(x=>x.slot==='middle'&&x.requirements.some(r=>r.kind==='item'&&r.slot==='implement')));
 assert.ok(result.render.scenes[1]['gm-support'].clues.includes(result.world.items.find(x=>x.slot==='record').name));
 assert.ok(result.render.literary.scenes[1].refs.includes('implement'));
 assert.ok(result.render.literary.scenes[1].refs.includes('record'));
 assert.ok(result.render.literary.scenes[2].refs.includes('reserve'));
 assertNoBrokenRefs(projected);
 const saved=JSON.parse(JSON.stringify(projected)),reopened=optimal04.generate(saved.adventure.generatedScenario.optimal.code,catalog);
 assert.deepEqual(reopened.world.items.map(x=>x.slot),['implement','record','reserve']);
 assert.equal(reopened.plan.signature.length,result.plan.signature.length);
 assertNoBrokenRefs(saved);
 const secondCode=optimal04.select({...selection,seed:'legacy-second',item:'second'},catalog),second=optimal04.generate(secondCode,catalog);
 assert.equal(second.world.items.filter(x=>x.slot==='implement').length,1);
 assert.notEqual(second.world.items.find(x=>x.slot==='implement').name,result.world.items.find(x=>x.slot==='implement').name);
 assert.ok(second.plan.strategies.some(x=>x.slot==='middle'&&x.requirements.some(r=>r.kind==='item'&&r.slot==='implement')));
});
