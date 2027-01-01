import test from 'node:test';
import assert from 'node:assert/strict';
import {generateAdventure} from './fixtures/archived-optimal-product.js';
import {afterplayCardsFor} from '../dist/optimal04/realize.js';

test('P4 bevarar ett variabelt antal efterspel som inert spelledarstöd',()=>{
 const pack={afterplays:[
  {id:'after-one',title:'Första vägen',condition:{actionId:'opening-1',outcome:'success'},guidance:'{{contact}} kallar samman de berörda.',consequences:{next:'Följ upp löftet på nästa möte.'},slot:'finale'},
  {id:'after-two',title:'Andra vägen',condition:'Om den lokala överenskommelsen brister.',support:['Fråga vem som väntar.','Kontrollera vad som faktiskt levererades.'],outcomes:[{label:'Bakslag',text:'Låt spelledaren beskriva den nya begäran.'}]}
 ]};
 const cards=afterplayCardsFor(pack,text=>text.replaceAll('{{contact}}','Jois'));
 assert.equal(cards.length,2);
 assert.equal(cards[0].title,'Första vägen');
 assert.deepEqual(cards[0].condition,{actionId:'opening-1',outcome:'success'});
 assert.equal(cards[0].guidance,'Jois kallar samman de berörda.');
 assert.deepEqual(cards[1].consequences,[{label:'Bakslag',text:'Låt spelledaren beskriva den nya begäran.'}]);
 assert.equal(cards[0].automatic,false);
 assert.equal(cards[0].structuredSupport,true);
 assert.equal('occurred' in cards[0],false,'efterspelet får inte markeras som inträffat');
});

test('P4 ändrar inte befintliga manus som saknar deklarerade efterspel',()=>{
 const out=generateAdventure({format:'optimal',story:'optimal-nar-huvudstaden-fick-hjul',seed:'p4-no-afterplays'});
 assert.deepEqual(out.adventure.scenario.afterplays,[]);
 assert.ok(out.adventure.scenario.scener.every(scene=>Array.isArray(scene.afterplays)&&scene.afterplays.length===0));
 assert.ok(out.adventure.scenes.every(scene=>Array.isArray(scene.afterplays)&&scene.afterplays.length===0));
});
