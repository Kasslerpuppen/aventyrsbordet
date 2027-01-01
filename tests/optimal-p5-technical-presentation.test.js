import test from 'node:test';
import assert from 'node:assert/strict';
import {generateAdventure} from './fixtures/archived-optimal-product.js';
import {afterplayCardsFor} from '../dist/optimal04/realize.js';
import {scenarioAfterplayCardsMarkup,scenarioFieldsMarkup} from '../dist/scenario-view.js';
import {sceneOverviewBody,sceneOverviewFor} from '../dist/scene-overview.js';

const stories=[
 ['optimal-ryttare-i-natten','Ryttare i natten'],
 ['optimal-nar-huvudstaden-fick-hjul','När huvudstaden fick hjul']
];
const escapeRegExp=value=>String(value).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const internalReference=/\b(?:opening|middle|finale)\.[a-zåäö0-9-]+\b/iu;

test('P5 döljer interna villkor och kategorier i alla orsaksvarianter',()=>{
 for(const [story,label] of stories)for(const cause of ['a','b','c']){
  const out=generateAdventure({format:'optimal',story,seed:`p5-presentation-${story}-${cause}`,cause,length:'long'});
  assert.deepEqual(out.adventure.scenario.afterplays,[],`${label} har efterspel som inte deklarerats av manusunderlaget`);
  for(const scene of out.adventure.scenario.scener){
   const html=scenarioFieldsMarkup(scene,String);
   assert.ok(scene.actions.length>0,`${label} ${cause} saknar handlingar`);
   assert.equal((html.match(/optimal-action-card/g)??[]).length,scene.actions.length,`${label} ${cause} tappar handlingar i presentationen`);
   assert.match(html,/Framgång/);
   assert.match(html,/Misslyckande/);
   assert.ok(html.includes(scene.plats.name),`${label} ${cause} visar inte det genererade platsnamnet`);
   assert.doesNotMatch(html,internalReference,`${label} ${cause} visar en intern platsreferens`);
   assert.doesNotMatch(html,/\b(?:entré-fri|lastgang-fri|mark-bar|hjulspor-bar|lokal-vag-funnen|signal)\b/iu,`${label} ${cause} visar en teknisk kontrollnyckel`);
   for(const action of scene.actions){
    assert.doesNotMatch(html,new RegExp(`<small>[^<]*\\b${escapeRegExp(action.function)}\\b[^<]*</small>`,'iu'),`${label} ${cause} visar handlingskategorin ${action.function}`);
    const summary=new RegExp(`<summary><span>${escapeRegExp(action.label)}</span></summary>`,'g');
    assert.equal((html.match(summary)??[]).length,1,`${label} ${cause} upprepar handlingens rubrik`);
   }
  }
 }
});

test('P5 presenterar tekniska fallback-data utan råa kontrollnycklar',()=>{
 const html=scenarioFieldsMarkup({
  fields:[],
  actions:[{
   label:'Sök tillträde',function:'signal',operation:'signal',
   requirements:[{kind:'path',from:'opening.arrival',to:'opening.focus'}],
   checks:['mark-bar'],
   routes:[{label:'Sök tillträde',description:'Sök tillträde',checks:['mark-bar']}],
   success:'Tillträdet öppnas.',failure:'Vägen stängs.'
  }]
 },String);
 assert.doesNotMatch(html,/>signal</iu);
 assert.doesNotMatch(html,/mark-bar/iu);
 assert.doesNotMatch(html,/opening\.arrival|opening\.focus/iu);
 assert.match(html,/Tillträdet öppnas/);
 assert.match(html,/Vägen stängs/);
});

test('P5 efterspel och sparade scenöversikter behåller mänsklig presentation',()=>{
 const plan={strategies:[{actionId:'opening-1',label:'Ordna avlösning'}]};
 const cards=afterplayCardsFor({afterplays:[{
  id:'after-one',title:'Första vägen',condition:{actionId:'opening-1',outcome:'success'},
  guidance:'{{contact}} kallar samman de berörda.',consequences:{next:'Följ upp löftet.'}
 }]},text=>text.replaceAll('{{contact}}','Jois'),plan);
 assert.deepEqual(cards[0].condition,{actionId:'opening-1',outcome:'success'});
 assert.match(cards[0].conditionText,/Ordna avlösning/);
 assert.doesNotMatch(cards[0].conditionText,/opening-1|success/iu);
 const afterplayHtml=scenarioAfterplayCardsMarkup(cards,String);
 assert.doesNotMatch(afterplayHtml,/actionId|opening-1|success/iu);
 assert.match(afterplayHtml,/Utfallet avgörs i spel/);

 const out=generateAdventure({format:'optimal',story:'optimal-nar-huvudstaden-fick-hjul',seed:'p5-overview'});
 const entry={id:'scene-1',type:'Scen',name:out.adventure.scenes[0].title,scene:out.adventure.scenes[0]};
 const overview=sceneOverviewFor(entry);
 assert.ok(overview.actions.every(action=>action.conditionText));
 const makeNode=()=>({children:[],className:'',_text:'',set textContent(value){this._text=String(value??'');},get textContent(){return this._text;},append(...nodes){this.children.push(...nodes);}});
 const previousDocument=globalThis.document;
 globalThis.document={createElement:makeNode};
 try{
  const body=sceneOverviewBody(overview);
  const collect=node=>[node.textContent,...node.children.flatMap(collect)].join(' ');
  const text=collect(body);
  assert.doesNotMatch(text,/opening\.arrival|opening\.focus|\b(?:carry|signal)\b/iu);
  assert.doesNotMatch(text,/Villkor: entré-fri/iu);
  assert.match(text,/Framgång:/);
  assert.match(text,/Misslyckande:/);
 }finally{
  if(previousDocument===undefined)delete globalThis.document;
  else globalThis.document=previousDocument;
 }
});
