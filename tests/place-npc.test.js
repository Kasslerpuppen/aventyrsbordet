import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {generateNPC,generateRoleNPC,professionNames} from '../dist/npc-generator.js';
import * as legacy from './legacy-npc.fixture.js';
import {PlaceEngine as E} from '../dist/place-engine.js';
import {generatePlaceStaff,staffCatalog,localAncestryMix} from '../dist/place-staff.js';
import {seededRandom} from '../dist/random.js';
const pick=seed=>{const r=seededRandom(seed);return xs=>xs[Math.floor(r()*xs.length)];};
const withoutId=({id,...npc})=>npc;
const withoutPlaceIds=items=>items.map(({id,...item})=>item);
const json=JSON.stringify;
function loadHTML(file){const source=readFileSync(new URL(file,import.meta.url),'utf8').match(/<script id="engine">([\s\S]*?)<\/script>/)[1];const mod={exports:{}};runInNewContext(source,{module:mod});return mod.exports;}
const old=loadHTML('./fixtures/place-0.2.html');
const bundled=loadHTML('../dist/platsgenerator.html');
const types=['village','city',...Object.keys(staffCatalog)],sizes=[1,2,3],settings=['farm','trade','coast','mine'];
test('original NPC and adventure-role output preserved for seeded choices',()=>{
  assert.deepEqual(professionNames,legacy.professionNames);let calls=0;
  for(let i=0;i<50;i++){
    for(const profession of [undefined,'unknown',...professionNames]){
      const opts={profession,excludeNames:['Ala','Belo Askmark']};
      assert.deepEqual(withoutId(generateNPC({...opts,pick:pick('npc-'+i)})),withoutId(legacy.generateNPC({...opts,pick:pick('npc-'+i)})));calls++;
    }
    for(const tags of [['transport'],['kunskap'],['nonexistent']])for(const actor of [undefined,{functional:true,form:'person'},{label:'Företrädare',goal:'hjälpa grannen.',knowledge:'vägen är öppen.',limit:'Ont om tid'}]){
      const opts={actor};const slot={tags};
      assert.deepEqual(withoutId(generateRoleNPC(slot,[],{...opts,pick:pick('role-'+i)})),withoutId(legacy.generateRoleNPC(slot,[],{...opts,pick:pick('role-'+i)})));calls++;
    }
  }
  console.log('legacy comparison calls:',calls);
});
test('explicit occupation is strict and original catalog remains default',()=>{
  assert.throws(()=>generateNPC({profession:'smed',strictProfession:true}),/Yrket finns inte/);
  assert.throws(()=>generateNPC({catalog:[]}),/Yrkeslistan är tom/);
  assert.ok(professionNames.includes(generateNPC({profession:'smed',pick:pick('fallback')}).profession));
  const a=generateNPC({catalog:[{name:'skräddare',tags:['hantverk'],goal:'sy kläder'}],profession:'skräddare',strictProfession:true,id:'stable',pick:pick('custom')});
  assert.equal(a.id,'stable');assert.equal(a.profession,'skräddare');
  assert.throws(()=>generatePlaceStaff({role:'Kock',id:'x',seed:'x',place:{type:'smith'}}),/Ingen personalkatalog/);
});
test('standalone workplace duties, identities and complete fields',()=>{
  let count=0;
  for(const type of Object.keys(staffCatalog))for(const size of sizes)for(const setting of settings)for(let i=0;i<20;i++){
    const opts={type,size,setting};const e=E.create('direct-'+i,opts),f=E.create('direct-'+i,opts);const staff=e.staff(e.root);
    assert.deepEqual(staff,f.staff(f.root));
    const g=E.create('other-'+i,opts);assert.notEqual(staff[0].id,g.staff(g.root)[0].id);
    assert.equal(new Set(staff.map(p=>p.id)).size,staff.length);
    assert.equal(new Set(staff.map(p=>p.name.toLocaleLowerCase('sv-SE'))).size,staff.length);
    for(const p of staff){const profile=staffCatalog[type][p.roleLabel];assert.ok(profile);assert.equal(p.profession,profile.name);assert.equal(p.placeId,e.root.id);assert.equal(p.workplace,e.root.name);assert.equal(p.setting,setting);assert.equal(p.workplaceSize,size);assert.ok(profile.duties.every(x=>p.duties.includes(x)));for(const k of ['name','ancestry','appearance','voice','manner','goal','pressure','line','secret'])assert.ok(typeof p[k]==='string'&&p[k].length>0);}
    if(type==='inn'){const duties=staff.flatMap(p=>p.duties);assert.ok(duties.includes('Laga mat'));assert.ok(duties.includes('Servera mat och dryck'));assert.equal(staff.length,[1,2,4][size-1]);}
    count++;
  }
  console.log('standalone combinations:',count);
});
test('hierarchy and staff remain compatible with 0.2; city districts do not generate farms',()=>{
  let worlds=0,people=0,places=0,travelInns=0,farmInns=0;
  for(let i=0;i<20;i++)for(const type of ['village','city'])for(const size of sizes)for(const setting of settings){
    const seed='test-'+i,opts={type,size,setting},e=E.create(seed,opts),f=old.create(seed,opts),g=E.create(seed,opts);const all=[];
    const traverse=n=>{all.push(n);for(const x of e.children(n))traverse(x);};traverse(e.root);
    const ids=new Set(all.map(x=>x.id));assert.equal(ids.size,all.length);const npcIds=new Set();
    for(const n of [...all].reverse()){
      const currentChildren=e.children(n),legacyChildren=f.children(n);
      if(type==='city'&&n.type==='district'){assert.equal(json(currentChildren.map(x=>x.type)),json(legacyChildren.filter(x=>x.type!=='farm').map(x=>x.type)));assert.ok(currentChildren.every(x=>x.size<=n.size));assert.equal(currentChildren.filter(x=>x.type==='farm').length,0);}
      else if(n.type==='village'){
        assert.equal(currentChildren[0]?.type,'well');
        assert.ok(currentChildren.slice(1).every(x=>staffCatalog[x.type]));
      }else assert.equal(json(currentChildren),json(legacyChildren));
      const currentEconomy=e.economy(n),legacyEconomy=f.economy(n);
      if(type==='city'&&(n.type==='city'||n.type==='district')){assert.equal(currentEconomy.travel,legacyEconomy.travel);assert.ok(currentEconomy.workers<=legacyEconomy.workers);}
      else if(n.type==='village')assert.ok(currentEconomy.workers<=Math.floor(n.population*.45));
      else assert.equal(json(currentEconomy),json(legacyEconomy));
      assert.equal(json(e.links(n).map(x=>x.good)),json(e.operations(n)?.resources.needs||[]));assert.equal(json(e.staff(n)),json(g.staff(n)));
      if(n.type==='city')assert.equal(e.children(n).reduce((a,x)=>a+x.population,0),n.population);
      if(n.type==='district'||n.type==='village')assert.ok(e.economy(n).workers<=Math.floor(n.population*.45));
      for(const l of e.links(n)){if(l.supplierId){assert.ok(ids.has(l.supplierId));assert.notEqual(l.supplierId,n.id);const supplier=all.find(x=>x.id===l.supplierId);assert.equal(l.supplier,supplier.name);}else assert.equal(l.supplier,'Omgivande bygd eller extern handel');assert.ok(!l.supplier.includes('root/'));}
      const staff=e.staff(n);assert.equal(staff.length,f.staff(n).length);assert.equal(new Set(staff.map(x=>x.name.toLocaleLowerCase('sv-SE'))).size,staff.length);
      for(const p of staff){assert.equal(p.profession,staffCatalog[n.type][p.roleLabel].name);assert.equal(p.placeId,n.id);assert.ok(!npcIds.has(p.id));npcIds.add(p.id);people++;}
    }
    if(type==='village'&&size===1){const inns=all.filter(x=>x.type==='inn').length;if(setting==='trade')travelInns+=inns;if(setting==='farm')farmInns+=inns;}
    places+=all.length;worlds++;
  }
  assert.ok(travelInns>farmInns);console.log(json({worlds,places,people,travelInns,farmInns}));
});
test('city districts source farm goods from the surrounding region, not internal farms',()=>{
  for(let i=0;i<10;i++)for(const size of sizes)for(const setting of settings){
    const e=E.create('city-supply-'+i,{type:'city',size,setting}),nodes=[];
    const walk=n=>{nodes.push(n);for(const child of e.children(n))walk(child);};walk(e.root);
    assert.equal(nodes.filter(n=>n.type==='farm').length,0);
    for(const n of nodes)for(const link of e.links(n))if(link.supplierId)assert.notEqual(nodes.find(x=>x.id===link.supplierId)?.type,'farm');
  }
});
test('workplace offers, needs and capacities cover every business and setting',()=>{
  for(const type of Object.keys(staffCatalog)){
    const capacityBySize=[];
    for(const size of sizes){
      const descriptions=[];
      for(const setting of settings){
        const opts={type,size,setting},e=E.create('operations',opts),f=E.create('operations',opts),ops=e.operations(e.root);
        assert.deepEqual(ops,f.operations(f.root));
        assert.ok(ops.services.length>0&&ops.services.every(x=>typeof x==='string'&&x.length>0));
        assert.ok(ops.resources.provides.length>0&&ops.resources.needs.length>0);
        assert.ok(ops.resources.provides.every(x=>typeof x==='string'&&x.length>0));
        assert.ok(ops.resources.needs.every(x=>typeof x==='string'&&x.length>0));
        assert.deepEqual(e.links(e.root).map(x=>x.good),ops.resources.needs,'each operational need should have exactly one supplier entry');
        assert.equal(ops.capacity.staff,e.staff(e.root).length);
        assert.ok(ops.capacity.description.length>0&&ops.localContext.length>0);
        descriptions.push(ops.capacity.description);
      }
      assert.equal(new Set(descriptions).size,1,'capacity should depend on size, not setting');
      capacityBySize.push(descriptions[0]);
    }
    assert.equal(new Set(capacityBySize).size,3,`${type} should describe three capacity scales`);
  }
  for(const type of ['village','city'])assert.equal(E.create('operations',{type,size:2,setting:'farm'}).operations(E.create('operations',{type,size:2,setting:'farm'}).root),null);
});
test('offline HTML bundle produces same data as ESM source',()=>{
  for(const type of types)for(const size of sizes){const opts={type,size,setting:'trade'};const a=E.create('bundle',opts),b=bundled.create('bundle',opts);const walk=n=>{assert.equal(json(a.children(n)),json(b.children(n)));assert.equal(json(a.staff(n)),json(b.staff(n)));assert.equal(json(a.links(n)),json(b.links(n)));assert.equal(json(a.operations(n)),json(b.operations(n)));for(const k of a.children(n))walk(k);};walk(a.root);}
});
test('village population varies within the selected size band without crossing staffing tiers',()=>{
  const bands=[[45,80],[120,350],[400,700]];
  const minimumUnique=[30,100,120];
  for(let size=1;size<=3;size++){
    const values=[];
    for(let i=0;i<200;i++){
      const seed=`population-band-${size}-${i}`,opts={type:'village',size,setting:'farm'};
      const a=E.create(seed,opts),b=E.create(seed,opts),[min,max]=bands[size-1];
      assert.equal(a.root.population,b.root.population);
      assert.ok(a.root.population>=min&&a.root.population<=max,`${a.root.population} outside ${min}-${max}`);
      for(const business of a.children(a.root))assert.ok(business.size<=size);
      values.push(a.root.population);
    }
    assert.ok(new Set(values).size>=minimumUnique[size-1],`only ${new Set(values).size} distinct values for size ${size}`);
  }
});
test('local ancestry mixes are seed-stable, human-majority and never restrict a profession',()=>{
  for(const [setting,mix] of Object.entries(localAncestryMix)){
    assert.equal(Object.values(mix).reduce((a,b)=>a+b,0),100);
    const counts={};
    for(let i=0;i<200;i++){
      const seed=`ancestry-mix-${setting}-${i}`,place={id:'root/farm-0',type:'farm',size:1,setting,name:'Gård'};
      const a=generatePlaceStaff({role:'Jordbrukare',id:'npc-'+i,seed,place});
      const b=generatePlaceStaff({role:'Jordbrukare',id:'npc-'+i,seed,place});
      assert.equal(a.ancestry,b.ancestry);assert.equal(a.profession,'jordbrukare');
      counts[a.ancestry]=(counts[a.ancestry]||0)+1;
    }
    assert.ok(counts.Människa>70,`${setting} generated only ${counts.Människa||0} human farmers`);
  }
});
test('displayed village population does not change generated functions or travel',()=>{
  const bands=[[45,80],[120,350],[400,700]];
  for(let size=1;size<=3;size++){
    const e=E.create(`cosmetic-population-${size}`,{type:'village',size,setting:'farm'});
    const low={...e.root,population:bands[size-1][0]},high={...e.root,population:bands[size-1][1]};
    assert.equal(json(e.children(low)),json(e.children(high)));
    assert.equal(json(e.economy(low)),json(e.economy(high)));
  }
});
