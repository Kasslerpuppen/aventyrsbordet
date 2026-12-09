import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const context={window:{}};
vm.runInNewContext(readFileSync(new URL('../dist/adventure-public-text.js',import.meta.url),'utf8'),context);
const api=context.window.avbordAdventureText;

test('public adventure copy excludes legacy GM-only paragraphs',()=>{
  const text='En synlig inledning.\n\nInsatser: Gruppen måste välja.\n\nSpelledarhemlighet: Porten är levande.';
  assert.equal(api.publicText(text),'En synlig inledning.');
});

test('legacy GM-only paragraphs return to notes without losing existing notes',()=>{
  const adventure={note:'Befintlig anteckning.',background:{text:'Publik text.\n\nInsatser: Gruppen måste välja.\n\nSpelledarhemlighet: Porten är levande.'}};
  assert.equal(api.restorePrivateNotes(adventure),true);
  assert.equal(adventure.background.text,'Publik text.');
  assert.equal(adventure.note,'Befintlig anteckning.\n\nInsatser: Gruppen måste välja.\n\nSpelledarhemlighet: Porten är levande.');
  assert.equal(api.restorePrivateNotes(adventure),false);
});

test('public adventure copy and migration safely handle empty data',()=>{
  assert.equal(api.publicText(''), '');
  assert.equal(api.restorePrivateNotes({background:{text:'Publik text.'}}),false);
});
