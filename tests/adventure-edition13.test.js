import test from 'node:test';
import assert from 'node:assert/strict';
import {chooseEdition13} from '../dist/adventure-edition13.js';
import {generateSituationAdventure,createInitialState} from '../dist/model.js';
import {checkSituation} from '../dist/causal-engine.js';
import {spreadCatalog} from '../dist/spread-content.js';
import {spreadRows} from '../dist/spread-rules.js';

const options={family:'spread',effect:'memory',carrier:'water',network:'chain',discovery:'witness',actor:'unaware',remedy:'spring',pressure:'guard',seed:'spread-edition13-route'};

test('edition 13 gives new spread stories location-specific route evidence and actions',()=>{
 const chosen=chooseEdition13(options);
 assert.equal(chosen.contentVersion,8);
 assert.equal(chosen.catalog.edition,9);
 const draft=generateSituationAdventure({engine:3,contentVersion:13,...options}),a=draft.adventure;
 const east=a.situation.locations.find(site=>site.key==='east'),west=a.situation.locations.find(site=>site.key==='west');
 assert.notEqual(east.see,west.see);
 assert.notEqual(east.do,west.do);
 assert.match(east.do,/\[site\.entry\]/);
 assert.match(east.do,/\[site\.west\]/);
 assert.match(west.do,/\[site\.east\]/);
 assert.match(west.do,/\[site\.source\]/);
 assert.ok(checkSituation(a).passed);
});

test('edition 13 preserves edition 8 snapshots and leaves edition 12 generation unchanged',()=>{
 const old=generateSituationAdventure({engine:3,contentVersion:12,...options}).adventure;
 const next=generateSituationAdventure({engine:3,contentVersion:13,...options}).adventure;
 const oldEast=old.situation.locations.find(site=>site.key==='east'),oldWest=old.situation.locations.find(site=>site.key==='west');
 assert.equal(old.situation.config.catalog.edition,8);
 assert.equal(oldEast.do,oldWest.do);
 assert.equal(next.situation.config.catalog.edition,9);
 assert.equal(old.situation.contentVersion,8);
 assert.equal(next.situation.contentVersion,8);
 assert.ok(checkSituation(old).passed);
 assert.ok(checkSituation(next).passed);
});

test('location-specific evidence stays distinct across supported carrier and network combinations',()=>{
 const carriers=spreadCatalog.axes.find(axis=>axis.key==='carrier').options;
 const networks=spreadCatalog.axes.find(axis=>axis.key==='network').options;
 let checked=0;
 for(const carrier of carriers)for(const network of networks){
  const row=spreadRows({carrier:carrier.id,network:network.id}).next().value;
  if(!row)continue;
  const a=generateSituationAdventure({engine:3,contentVersion:13,...row,seed:`route-${carrier.id}-${network.id}`}).adventure;
  const east=a.situation.locations.find(site=>site.key==='east'),west=a.situation.locations.find(site=>site.key==='west');
  assert.notEqual(east.see,west.see,`${carrier.id}/${network.id} observations`);
  assert.notEqual(east.do,west.do,`${carrier.id}/${network.id} actions`);
  assert.ok(checkSituation(a).passed,`${carrier.id}/${network.id} validation`);
  checked++;
 }
 assert.ok(checked>=10,`covered ${checked} compatible pairs`);
});

test('edition 13 keeps the existing family editions while selecting spread edition 9',()=>{
 for(const family of ['recovery','defense','expedition','rescue']){
  const config=chooseEdition13({family,seed:'router13-'+family});
  assert.notEqual(config.family,'spread');
 }
 const state=createInitialState({engine:3,contentVersion:13});
 assert.ok(checkSituation(state.adventures[0]).passed);
});
