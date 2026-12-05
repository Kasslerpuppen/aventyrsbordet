import test from 'node:test';
import assert from 'node:assert/strict';
import {createInitialState,generateSituationAdventure,validateState} from '../dist/model.js';

test('the generator ignores legacy drafts and only creates scenarios without touching Äventyrsbordet',async()=>{
  const initial=createInitialState();
  initial.draft=generateSituationAdventure({engine:3,contentVersion:2,pattern:'missing',structure:'investigation',focus:'lockkeeper',terrain:'Kust',theme:'Mysterium',length:'Kort äventyr',danger:'Medel',seed:'old-draft'});
  const sentinel='Unrelated Äventyrsbordet data must stay byte-for-byte intact';
  const storage=new Map([['aventyrsbordet-v1',sentinel],['aventyrsklubben-v1',JSON.stringify(initial)]]),listeners=new Map(),elements=new Map();
  const element=id=>({id,innerHTML:'',textContent:'',dataset:{},open:false,value:'',addEventListener(){},setAttribute(){},showModal(){this.open=true;},close(){this.open=false;},focus(){},scrollIntoView(){},querySelector(){return {value:'',textContent:''};},querySelectorAll(){return [];}});
  const document={body:{classList:{remove(){}}},getElementById(id){if(!elements.has(id))elements.set(id,element(id));return elements.get(id);},querySelectorAll(){return [];},addEventListener(type,listener){listeners.set(type,listener);}};
  const replacements={document,window:{addEventListener(){},scrollTo(){}},localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,value)},setTimeout:()=>1,clearTimeout(){},FormData:class{constructor(form){this.values=form.values;}[Symbol.iterator](){return Object.entries(this.values)[Symbol.iterator]();}getAll(){return [];}}};
  const descriptors=new Map(Object.keys(replacements).map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
  try{
    for(const [key,value]of Object.entries(replacements))Object.defineProperty(globalThis,key,{configurable:true,writable:true,value});
    await import('../dist/app.js?scenario-only-club');
    const html=()=>document.getElementById('main').innerHTML;
    assert.match(html(),/Grundhistoria i formatet/);
    assert.doesNotMatch(html(),/Ett startläge\. Ett mål|Slumpa grundhistoria|name="first"|name="second"/);
    listeners.get('submit')({preventDefault(){},target:{id:'adventure-generator',values:{family:'scenario',format:'epic',story:'flood',realm:'human',scenarioLength:'long',seed:'scenario-only'},querySelector(){return {textContent:''};}}});
    const result=JSON.parse(storage.get('aventyrsklubben-v1'));
    assert.equal(result.draft.adventure.scenario.format,'epic');
    assert.equal(result.draft.adventure.scenario.seed,'scenario-only');
    assert.equal(result.draft.targetCampaignId,result.activeCampaignId);
    assert.doesNotThrow(()=>validateState(result));
    assert.equal(storage.get('aventyrsbordet-v1'),sentinel);
  }finally{for(const [key,descriptor]of descriptors)if(descriptor)Object.defineProperty(globalThis,key,descriptor);else delete globalThis[key];}
});
