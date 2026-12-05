import test from 'node:test';
import assert from 'node:assert/strict';
import {createInitialState, validateState} from '../dist/model.js';

test('scenario controls generate both formats and save a chosen route outcome in the real app handlers',async()=>{
  const initial=createInitialState(), key='aventyrsklubben-v1';
  const storage=new Map([[key,JSON.stringify(initial)]]), listeners=new Map(), elements=new Map(), fields=new Map();
  const element=id=>{
    if(!elements.has(id))elements.set(id,{
      id,innerHTML:'',value:'',dataset:{},open:false,addEventListener(){},setAttribute(){},
      showModal(){this.open=true;},close(){this.open=false;},focus(){this.focused=true;},scrollIntoView(){this.scrolled=true;},querySelectorAll(){return [];},
      querySelector(selector){
        if(!fields.has(selector))fields.set(selector,{value:'',textContent:''});
        return fields.get(selector);
      }
    });
    return elements.get(id);
  };
  element('save-campaign').value=initial.activeCampaignId;
  const document={body:{classList:{remove(){}}},getElementById:element,querySelectorAll(){return [];},
    addEventListener(type,handler){listeners.set(type,handler);}};
  const replacements={document,window:{addEventListener(){},scrollTo(){}},
    localStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)},setTimeout:()=>1,clearTimeout(){},
    FormData:class{constructor(form){this.values=form.values;}[Symbol.iterator](){return Object.entries(this.values)[Symbol.iterator]();}getAll(){return [];}}};
  const globals=Object.keys(replacements).map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]);
  const click=async(action,p={})=>{
    listeners.get('click')({target:{closest:()=>({dataset:{action,p:JSON.stringify(p)}})}});
    await Promise.resolve();
  };
  const submit=(id,values)=>listeners.get('submit')({preventDefault(){},target:{id,values,querySelector:selector=>element('modal').querySelector(selector)}});
  const generate=values=>submit('adventure-generator',{family:'scenario',scenarioLength:'long',seed:'scenario-ui',...values});
  const current=()=>JSON.parse(storage.get(key));
  const html=()=>element('main').innerHTML;
  try{
    for(const [key,value] of Object.entries(replacements))Object.defineProperty(globalThis,key,{configurable:true,writable:true,value});
    await import('../dist/app.js?scenario-integration');
    assert.match(html(),/ÄVENTYRSGENERATOR/);
    assert.match(html(),/Grundhistoria i formatet/);
    assert.match(html(),/aria-label="Rike" name="realm"/);
    assert.match(html(),/name="family" value="scenario"/);
    assert.doesNotMatch(html(),/Ett startläge\. Ett mål|Slumpa grundhistoria|name="first"|name="second"|name="reserve"/);
    assert.match(html(),/<button type="button"[^>]+data-action="generate-scenario"/);
    element('adventure-generator').values={family:'scenario',format:'epic',story:'mountain',scenarioLength:'long'};
    await click('generate-scenario');
    assert.equal(element('scenario-result').focused,true);
    assert.equal(element('scenario-result').scrolled,true);
    assert.match(html(),/Berättelseöverblick för DM[\s\S]*<h3>Spelarversion<\/h3>[\s\S]*Läs upp vid start/);
    assert.match(html(),/Öppna hästleden/);
    assert.match(html(),/Fira över spannmålet/);
    const firstSeed=current().draft.adventure.scenario.seed;
    await import('../dist/app.js?scenario-reload-unseeded');
    assert.match(html(),/name="seed" value=""/);
    await click('generate-scenario');
    assert.notEqual(current().draft.adventure.scenario.seed,firstSeed);
    assert.match(html(),/data-action="scenario-brief-part"/);
    const original=current().draft;
    await click('scenario-brief-part',{key:'crisis'});
    const swapped=current().draft;
    assert.notEqual(swapped.adventure.hook,original.adventure.hook);
    assert.deepEqual(swapped.npcs,original.npcs);
    assert.deepEqual(swapped.places,original.places);
    await click('scenario-brief-part',{key:'cause'});
    assert.notEqual(current().draft.adventure.secret,swapped.adventure.secret);
    const old=current().draft;
    await click('scenario-brief-part',{key:'method'});
    assert.notEqual(current().draft.adventure.scenario.epicBrief.heading,old.adventure.scenario.epicBrief.heading);
    assert.deepEqual(current().draft.adventure.scenes,old.adventure.scenes);
    const before=current().draft;
    await click('scenario-archetypes');
    assert.notDeepEqual(current().draft.adventure.scenario.paragraphs,before.adventure.scenario.paragraphs);
    assert.deepEqual(current().draft.npcs,before.npcs);
    await click('save-adventure');
    const saved=current().adventures.at(-1), scene=saved.scenes.find(s=>s.key==='alternate');
    assert.equal(current().draft,null);
    assert.match(html(),/Ett sparat äventyr/);
    await click('play-adventure',{id:saved.id});
    await click('preview-scene',{id:scene.id});
    assert.match(html(),/class="scenario-desk-layout"/);
    assert.match(html(),/class="[^"]*desk-inspector/);
    assert.match(html(),/Vad händer när scenen börjar\?/);
    assert.match(html(),/data-desk-kind="scene"[\s\S]*Vad händer när scenen börjar\?/);
    assert.match(html(),/data-desk-kind="person"/);
    assert.match(html(),/data-desk-kind="place"/);
    assert.match(html(),/Kan rekryteras|Vet något/);
    assert.match(html(),/Ledtråd & sanning/);
    assert.doesNotMatch(html(),/data-action="scene-outcome"/);
    await click('start-scene',{adventureId:saved.id,sceneId:scene.id});
    const route=saved.scenario.routes.findIndex(route=>route.label==='Öppna hästleden');
    await click('scene-outcome',{adventureId:saved.id,sceneId:scene.id,scenarioRoute:route});
    assert.match(element('modal').innerHTML,/Spannmålet kommer fram medan broarna förblir stängda/);
    submit('modal-form',{action:'Öppnade hästleden',kind:'success',consequence:saved.scenario.routes[route].success});
    assert.match(html(),/Spelade utfall/);
    assert.doesNotThrow(()=>validateState(current()));
    await click('nav',{view:'generator'});
    generate({format:'investigation',story:'ledger'});
    assert.match(html(),/Lasterna som försvinner ur boken/);
    assert.equal(current().draft.adventure.scenario.paragraphs.length,3);
    generate({format:'epic',story:'hearth'});
    assert.match(html(),/De sju härdorterna/);
    assert.match(html(),/De vita hundarna/);
    assert.match(html(),/Blivande regent/);
    assert.doesNotMatch(html(),/Rollbyten gäller det här äventyret/);
    generate({format:'epic',story:'hearth',realm:'dwarf'});
    assert.match(html(),/Stenfacklan och nästa eld/);
    assert.ok(current().draft.npcs.every(npc=>npc.ancestry==='Dvärg'));
    await import('../dist/app.js?scenario-reload-explicit-seed');
    assert.match(html(),/name="seed" value="scenario-ui"/);
    generate({format:'epic',story:'flood',seed:'spel-0'});
    const beforeCause=current().draft;
    const causeIdentity=beforeCause.npcs.map(({id,name,profession,ancestry,appearance,personality})=>({id,name,profession,ancestry,appearance,personality}));
    const causeDetails=beforeCause.npcs.map(({goal,secret,pressure})=>({goal,secret,pressure}));
    await click('scenario-brief-part',{key:'cause'});
    const afterCause=current().draft;
    assert.equal(afterCause.adventure.scenario.epicBrief.causeLabel,'Löftet om en hamn');
    assert.notDeepEqual(afterCause.npcs.map(({goal,secret,pressure})=>({goal,secret,pressure})),causeDetails);
    assert.deepEqual(afterCause.npcs.map(({id,name,profession,ancestry,appearance,personality})=>({id,name,profession,ancestry,appearance,personality})),causeIdentity);
    assert.doesNotMatch(afterCause.adventure.scenes.find(scene=>scene.key==='refuge').clue,/två hjärtslag|kedja|ebben|reservnyckel/);
    const focus=afterCause.adventure.scenes.find(scene=>scene.key==='focus');
    const focusPlace=afterCause.places.find(place=>place.id===focus.placeId);
    assert.equal(focusPlace.name,'Stengården');
    assert.match(focusPlace.use,/Den övergivna hamnen har förlorat sina ringar/);
    assert.doesNotMatch(focusPlace.use,/Den låga luckan tömmer låskammaren/);
  }finally{
    for(const [key,descriptor] of globals)if(descriptor)Object.defineProperty(globalThis,key,descriptor);else delete globalThis[key];
  }
});
