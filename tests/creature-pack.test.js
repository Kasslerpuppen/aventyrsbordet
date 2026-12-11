import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeCreaturePack,parseCreaturePack,CREATURE_PACK_CONTRACT,CREATURE_PACK_VERSION} from '../dist/creature-pack.js';
import {generateEncounter} from '../dist/encounter-engine.js';

const profile={id:'volo-test-ogre',name:'Ogre',kind:'monster',ruleset:'5e 2014 · egen licensierad källa',challengeRating:'2',xp:450,ac:11,hp:59,speed:{walk:40},abilities:{strength:19,dexterity:8,constitution:16,intelligence:5,wisdom:7,charisma:7},savingThrows:{strength:4,dexterity:-1,constitution:3,intelligence:-3,wisdom:-2,charisma:-2},skills:{},resistances:[],immunities:[],vulnerabilities:[],attacks:[{name:'Greatclub',kind:'melee',hitBonus:6,damageExpression:'2d8+4',damageType:'bludgeoning'}],features:[{name:'Aggressive',detail:'Moves toward a hostile creature.'}],spells:[],tactics:'Bullies the weakest target.',source:'User provided'};

test('creature packs preserve a complete statblock and provenance',()=>{
 const pack=normalizeCreaturePack({contract:CREATURE_PACK_CONTRACT,version:CREATURE_PACK_VERSION,name:'Volo import',source:'User licensed source',creatures:[profile]});
 assert.equal(pack.creatures[0].id,'volo-test-ogre');assert.equal(pack.creatures[0].savingThrows.strength,4);assert.equal(pack.creatures[0].attacks[0].damageExpression,'2d8+4');assert.equal(pack.creatures[0].source,'User provided');assert.equal(pack.creatures[0].dataCoverage,'full');
 assert.deepEqual(parseCreaturePack(JSON.stringify(pack)),pack);
 const generated=generateEncounter({environment:'Skog',partySize:4,level:5,difficulty:'moderate',seed:'custom-profile',creatureProfiles:pack.creatures,creatureId:'volo-test-ogre'});
 assert.ok(generated.participants.length>0&&generated.participants.every(person=>person.profile.id==='volo-test-ogre'),'imported full profiles can be chosen directly in the encounter selection pool');
});

test('creature packs reject unsupported versions, duplicate IDs and incomplete statblocks',()=>{
 assert.throws(()=>normalizeCreaturePack({contract:CREATURE_PACK_CONTRACT,version:'99',creatures:[profile]}),/format/);
 assert.throws(()=>normalizeCreaturePack({contract:CREATURE_PACK_CONTRACT,version:CREATURE_PACK_VERSION,creatures:[profile,profile]}),/dubbla/);
 const incomplete={...profile};delete incomplete.savingThrows;
 assert.throws(()=>normalizeCreaturePack({contract:CREATURE_PACK_CONTRACT,version:CREATURE_PACK_VERSION,creatures:[incomplete]}),/saknar/);
});
