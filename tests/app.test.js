import test from 'node:test';
import assert from 'node:assert/strict';
import {createInitialState,resolveText,validateState} from '../dist/model.js';
import {situationApproaches} from '../dist/situation.js';

// Exercise the real event handlers and rendered HTML with a small document adapter.
// This is an integration check; it does not claim layout or real-browser coverage.
test('the app connects preview, actual play, outcomes, NPC memory, undo and conclusion',async()=>{
  const initial=createInitialState(),a=initial.adventures[0],focus=a.scenes.at(-1),storage=new Map([['aventyrsklubben-v1',JSON.stringify(initial)]]),listeners=new Map(),elements=new Map();
  const fields=new Map();
  const makeElement=id=>({id,innerHTML:'',textContent:'',dataset:{},open:false,isConnected:true,addEventListener(){},setAttribute(){},showModal(){this.open=true;},close(){this.open=false;},focus(){},querySelector(selector){if(!fields.has(selector))fields.set(selector,{value:'',textContent:''});return fields.get(selector);},querySelectorAll(){return [];}});
  const document={activeElement:null,body:{classList:{remove(){},toggle(){}}},getElementById(id){if(!elements.has(id))elements.set(id,makeElement(id));return elements.get(id);},querySelectorAll(){return [];},addEventListener(type,listener){listeners.set(type,listener);}};
  const replacements={document,window:{addEventListener(){},scrollTo(){}},localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,value)},setTimeout:()=>1,clearTimeout:()=>{},FormData:class{constructor(form){this.values=form.values;}[Symbol.iterator](){return Object.entries(this.values)[Symbol.iterator]();}getAll(key){return [this.values[key]].flat().filter(Boolean);}}};
  const descriptors=new Map(Object.keys(replacements).map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
  const click=async(action,p={})=>{listeners.get('click')({target:{closest:()=>({disabled:false,dataset:{action,p:JSON.stringify(p)}})}});await Promise.resolve();assert.notEqual(elements.get('toast')?.textContent?.startsWith('Starta scenen när'),true);};
  const submit=values=>listeners.get('submit')({preventDefault(){},target:{id:'modal-form',values,querySelector:selector=>document.getElementById('modal').querySelector(selector)}});
  const current=()=>JSON.parse(storage.get('aventyrsklubben-v1'));
  const html=()=>document.getElementById('main').innerHTML;
  const dialog=()=>document.getElementById('modal').innerHTML;
  const decode=value=>value.replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
  try{
    for(const [key,value]of Object.entries(replacements))Object.defineProperty(globalThis,key,{configurable:true,writable:true,value});
    await import('../dist/app.js?outcome-integration');
    await click('open-adventure',{id:a.id});assert.match(html(),/Överblick för DM/);assert.match(html(),/En situation att påverka/);assert.match(html(),/href="#scene-/);assert.doesNotMatch(html(),/undefined|\[ctx\.|\[fl\./);
    await click('play-adventure',{id:a.id});await click('preview-scene',{id:focus.id});assert.match(html(),/Förhandsvisning/);assert.doesNotMatch(html(),/data-action="scene-outcome"/);assert.equal(current().npcs.flatMap(n=>n.memories).length,0);
    await click('start-scene',{adventureId:a.id,sceneId:focus.id});assert.match(html(),/Notera egen lösning/);assert.match(html(),/data-action="scene-outcome"/);
    const plan=situationApproaches(a)[0];await click('scene-outcome',{adventureId:a.id,sceneId:focus.id,approachId:plan.id});assert.match(dialog(),/Notera spelat utfall/);assert.doesNotMatch(dialog(),/\[ctx\.|\[fl\./);
    const suggestions=JSON.parse(decode(dialog().match(/data-suggestions="([^"]+)"/)[1]));listeners.get('change')({target:{id:'outcome-kind',dataset:{suggestions:JSON.stringify(suggestions)},value:'cost'}});
    assert.equal(fields.get('[name="consequence"]').value,suggestions.cost);
    submit({action:resolveText(plan.action,a,initial),kind:'cost',consequence:suggestions.cost});assert.equal(document.getElementById('modal').open,false);assert.match(html(),/Spelade utfall/);
    const after=current(),record=after.campaigns[0].session.records[0],outcome=record.outcomes[0],npcId=record.npcIds[0];assert.equal(record.sceneId,focus.id);assert.ok(after.npcs.find(n=>n.id===npcId).memories[0].outcomes.some(o=>o.id===outcome.id));assert.equal(record.notes,'');
    await click('npc-profile',{id:npcId});assert.ok(dialog().includes(escForTest(outcome.consequence)));await click('close');
    await click('retract-outcome',{adventureId:a.id,sceneId:focus.id,outcomeId:outcome.id});assert.equal(current().campaigns[0].session.records[0].outcomes[0].retracted,true);assert.match(html(),/Återtagen notering/);
    await click('scene-outcome',{adventureId:a.id,sceneId:focus.id,conclude:true});assert.match(dialog(),/Spara utfall och avsluta/);submit({action:'Gruppen sluter ett nytt avtal.',kind:'custom',consequence:'Lyra ska bära bud om uppgörelsen.'});
    const ended=current();assert.equal(ended.adventures[0].status,'Avslutat');assert.ok(ended.adventures[0].scenes.some(s=>!s.done));assert.ok(ended.campaigns[0].session.endedAt);assert.match(html(),/Tidigare spel av scenen/);assert.match(html(),/Lyra ska bära bud/);assert.doesNotMatch(html(),/data-action="scene-outcome"/);assert.doesNotThrow(()=>validateState(ended));
    await click('start-scene',{adventureId:a.id,sceneId:focus.id});const replay=current();assert.equal(replay.campaigns[0].session.records[0].outcomes,undefined);assert.equal(replay.campaigns[0].sessions[0].records[0].outcomes.length,2);assert.match(html(),/Tidigare spel av scenen/);
  }finally{for(const [key,descriptor]of descriptors)if(descriptor)Object.defineProperty(globalThis,key,descriptor);else delete globalThis[key];}
});
function escForTest(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
