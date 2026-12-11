import test from 'node:test';
import assert from 'node:assert/strict';
import {createCustomCreatureProfile,CUSTOM_CREATURE_VERSION} from '../dist/custom-creature.js';

test('custom creature profiles accept arbitrary source metadata and default unnamed entries',()=>{
 const profile=createCustomCreatureProfile({name:'',source:'Kampanjens egna regler',ruleset:'5e anpassat',ac:'14',hp:'22',strength:'14',dexterity:'12',attackName:'Krok',hitBonus:'4',damageExpression:'1d8+2',damageType:'piercing',features:'Klättrare\nKan klättra på väggar',tactics:'Drar sig tillbaka när sårad.'},'custom-climber');
 assert.equal(profile.name,'Ny varelse');assert.equal(profile.source,'Kampanjens egna regler');assert.equal(profile.ruleset,'5e anpassat');assert.equal(profile.registryVersion,CUSTOM_CREATURE_VERSION);assert.equal(profile.dataCoverage,'full');assert.equal(profile.attacks[0].damageExpression,'1d8+2');assert.equal(profile.features.length,2);
});

test('custom creature profile validates usable combat values',()=>{
 assert.throws(()=>createCustomCreatureProfile({ac:'0',hp:'10'},'invalid'),/Rustningsklass/);
 assert.throws(()=>createCustomCreatureProfile({ac:'12',hp:'0'},'invalid'),/Träffpoäng/);
});
