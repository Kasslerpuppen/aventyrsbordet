import test from 'node:test';
import assert from 'node:assert/strict';
import {normalize,observe,cases,families} from '../scripts/engine-adapter.mjs';
test('adapter ignores volatile UUIDs and timestamps while retaining facts and reference integrity',()=>{
 const a='11111111-1111-4111-8111-111111111111',b='22222222-2222-4222-8222-222222222222';
 assert.deepEqual(normalize({id:a,ref:a,name:'Ada',createdAt:'2026-01-01T00:00:00Z'}),normalize({id:b,ref:b,name:'Ada',createdAt:'2026-02-01T00:00:00Z'}));
 assert.notDeepEqual(normalize({id:a,ref:a}),normalize({id:a,ref:b}));assert.notDeepEqual(normalize({name:'Ada'}),normalize({name:'Bea'}));assert.equal(normalize({at:'i salen'}).at,'i salen');
});
test('adapter uses real generation and checks rendered prose and backup contracts for every current family',()=>{
 assert.equal(families.length,9);for(const config of cases(1)){const a=observe(config),b=observe(config);assert.deepEqual(a.errors,[],config.family);assert.deepEqual(a.output,b.output,config.family);assert.ok(a.start);assert.ok(a.structure);}
});
test('invalid real configurations remain visible as errors rather than successful observations',()=>{
 const r=observe({engine:3,contentVersion:11,family:'expedition',law:'does-not-exist',seed:'negative-control'});assert.deepEqual(r.errors,['RUNTIME_EXCEPTION']);assert.equal(r.output,undefined);
});
