import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {generateWildLab, wildText} from '../dist/wild-lab-engine.js';
import {seededRandom} from '../dist/random.js';

test('a random adventure can be recreated from its seed and story after changing the form', async t => {
  const elements = new Map();
  const html = readFileSync(new URL('../dist/wild-lab.html', import.meta.url), 'utf8');
  for (const [, tag, id] of html.matchAll(/<([a-z0-9]+)\b[^>]*\bid="([^"]+)"/g)) {
    let markup = '';
    elements.set(id, {
      id, value: '', hidden: false, disabled: false, textContent: '',
      get innerHTML() { return markup; },
      set innerHTML(value) {
        markup = value;
        if (tag === 'select') this.value = [...value.matchAll(/<option value="([^"]+)"([^>]*)>/g)]
          .find(([, , attributes]) => !attributes.includes('disabled'))?.[1] ?? '';
      },
      addEventListener(type, handler) { this[type] = handler; }
    });
  }
  const get = id => elements.get(id);
  assert.match(html,/value="investigation"/);
  assert.doesNotMatch(html,/value="dependency"/);
  get('skeleton').value = 'missing_person';
  get('seed').value = 'skugga-1';
  t.mock.method(globalThis.crypto, 'getRandomValues', array => array.fill(12));
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {getElementById: get, querySelectorAll: () => [], addEventListener() {}}
  });
  t.after(() => { delete globalThis.document; });

  await import('../dist/wild-lab-app.js');
  const changeStory = value => {
    get('skeleton').value = value;
    get('wild-controls').change({target: get('skeleton')});
  };
  const rendered = () => get('result').innerHTML;
  get('randomize').click();
  const seed = get('seed').value;
  const story = seededRandom(seed + '-grundhistoria')() < .5 ? 'missing_person' : 'investigation';
  assert.equal(get('skeleton').value, story);
  const original = rendered();
  get('seed').value = 'ett-annat-frö';
  changeStory(story === 'investigation' ? 'missing_person' : 'investigation');
  changeStory(story);
  assert.notEqual(rendered(), original);

  get('seed').value = seed;
  assert.ok(get('recreate'), 'The form must expose seed-only regeneration for the chosen story');
  get('recreate').click();
  assert.equal(rendered(), original);

  for (const skeleton of ['missing_person', 'investigation']) {
    changeStory(skeleton);
    get('seed').value = ' återskapa-42 ';
    const expected = generateWildLab({seed: 'återskapa-42', skeleton});
    get('comparison').innerHTML = 'stale comparison';
    get('recreate').click();
    assert.equal(get('seed').value, expected.seed);
    assert.equal(get('environment').value, expected.environment.id);
    assert.equal(get('resistance').value, expected.resistance.id);
    if (expected.cause) {
      for (const id of ['cause', 'identifier', 'object', 'trail']) {
        assert.equal(get(id).value, expected[id].id);
      }
    }
    assert.ok(rendered().includes(wildText(expected, expected.adventure.situation.goal)));
    assert.equal(get('comparison').innerHTML, '');
    assert.equal(get('form-error').hidden, true);

    const previous = rendered();
    get('seed').value = ' ';
    get('recreate').click();
    assert.equal(get('form-error').hidden, false);
    assert.match(get('form-error').textContent, /1–100 tecken/);
    assert.equal(rendered(), previous);
  }
});
