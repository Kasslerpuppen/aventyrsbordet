import {seededRandom} from './random.js';
import {scenarioFormats, scenarioStories} from './scenario-content.js';

export {scenarioFormats, scenarioStories};
export const scenarioLengths = [['short','Kort'], ['long','Längre'], ['mixed','Blandad']];

export function setScenarioArchetypes(adventure, length, revision) {
  const snapshot = adventure.scenario;
  if (!scenarioLengths.some(([id]) => id === length)) throw Error('Välj en textlängd.');
  const random = seededRandom(JSON.stringify([snapshot.seed, 'text', revision, length]));
  const modes = snapshot.sections.map(() => length === 'mixed' ? (random() < .5 ? 'short' : 'long') : length);
  if(length==='mixed'&&modes.length>1&&modes.every(mode=>mode===modes[0])){
    modes[Math.floor(random()*modes.length)]=modes[0]==='short'?'long':'short';
  }
  const sections = snapshot.sections.map((section,index) => section.patterns[modes[index]]);
  const render = (template, fields) => template.replace(/\{(\w+)\}/g, (_, key) => {
    if (!fields.includes(key) || !Object.hasOwn(snapshot.fields, key)) throw Error('Arketypen saknar textfältet '+key+'.');
    return snapshot.fields[key];
  });
  snapshot.paragraphs = sections.map((patterns, index) => {
    const candidates = patterns.map(pattern => render(pattern, snapshot.sections[index].fields));
    const alternatives = candidates.filter(text => text !== snapshot.paragraphs?.[index]);
    const pool = alternatives.length ? alternatives : candidates;
    return pool[Math.floor(random() * pool.length)];
  });
  snapshot.length = length;
  snapshot.revision = revision;
}

export function buildScenario(options, {makeId, timestamp, makePerson, makePlace, makeName}) {
  const seed = options.seed?.trim() || makeId();
  const format = Object.hasOwn(scenarioFormats, options.format) ? options.format : 'epic';
  const pool = scenarioStories.filter(story => story.format === format);
  const random = seededRandom(JSON.stringify([seed, format]));
  const pick = values => values[Math.floor(random() * values.length)];
  const story = options.story && options.story !== 'Slumpa'
    ? pool.find(item => item.id === options.story) : pick(pool);
  if (!story) throw Error('Välj en grundhistoria som hör till formatet.');
  const proposal = pick(story.proposals);
  const npcNames = [...(options.recentNames ?? [])];
  const npcs = story.people.map(({profession, goal, knowledge, pressure}) => {
    const npc = makePerson({profession, pick, excludeNames: npcNames});
    npcNames.push(npc.name);
    return {...npc, goal, secret: knowledge, pressure};
  });
  const cast = story.people.map(({key, label, tags, need}, index) =>
    ({key, label, tags: [...tags], need, npcId: npcs[index].id}));
  const placeHistory = [...(options.recentPlaces ?? [])];
  const places = story.sites.map(site => {
    const card = makePlace({profile: {
      nameKind: site.nameKind,
      description: site.feature,
      use: site.feature
    }, pick}, placeHistory);
    placeHistory.push(card);
    return card;
  });
  const scenes = story.sites.map((site, index) => ({
    id: makeId(), key: site.key, kind: site.key === 'entry' ? 'entry' : site.key === 'focus' ? 'focus' : 'lead',
    title: '[site.'+site.key+']', read: site.read, text: site.feature, clue: site.clue,
    challenge: site.challenge, npcSlots: [...story.scenePeople[site.key]],
    placeId: places[index].id, done: false, sessionNotes: ''
  }));
  const cause = story.figure
    ? story.cause.replace(story.figure, story.figure+' '+makeName({pick, exclude:npcNames, form:'Bara förnamn'}).name)
    : story.cause;
  const {crisis, sign, stakes, direct, assignment, opposition, refuge} = story;
  const snapshot = {
    version: 1, format, formatLabel: scenarioFormats[format].label, story: story.id, seed,
    sections: structuredClone(scenarioFormats[format].sections),
    fields: {crisis, sign, stakes, cause, direct, assignment, opposition, refuge,
      proposal: proposal[0], limit: proposal[1], expert: story.people.slice(0,2).map(p=>'['+p.key+'] '+p.need[0].toLocaleLowerCase('sv-SE')+p.need.slice(1)).join(' ')},
    routes: structuredClone(story.routes), clock: structuredClone(story.clock)
  };
  const adventure = {
    id: makeId(), title: story.label, campaignId: null, terrain: story.terrain, theme: story.theme,
    type: snapshot.formatLabel, status: 'Planerat', hook: crisis+' '+sign, secret: cause,
    stakes, reward: story.followUp, notes: '', partyMode: 'campaign', partyLevels: [],
    partySize: 0, level: null, createdAt: timestamp(), scenes, cast, scenario: snapshot
  };
  setScenarioArchetypes(adventure, options.length ?? 'long', 0);
  return {adventure, npcs, places};
}

export function validScenario(adventure) {
  const s = adventure.scenario;
  const strings = (object, keys) => object && keys.every(key => typeof object[key] === 'string');
  const sites = new Set(adventure.scenes.map(scene => scene.key));
  return s?.version === 1 && strings(s,['format','formatLabel','story','seed','length'])
    && Number.isSafeInteger(s.revision) && s.revision >= 0
    && scenarioLengths.some(([id]) => id === s.length)
    && sites.has('entry') && sites.size === adventure.scenes.length
    && strings(s.fields,['assignment'])
    && adventure.scenes.every(scene => typeof scene.key === 'string' && scene.placeId)
    && Array.isArray(s.sections) && s.sections.length > 0
    && s.sections.every(section => Array.isArray(section?.fields) && strings(s.fields, section.fields)
      && ['short','long'].every(mode => Array.isArray(section.patterns?.[mode]) && section.patterns[mode].length
        && section.patterns[mode].every(pattern => typeof pattern === 'string'
          && [...pattern.matchAll(/\{(\w+)\}/g)].every(([, key]) => section.fields.includes(key)))))
    && Array.isArray(s.paragraphs) && s.paragraphs.length === s.sections.length
    && s.paragraphs.every(paragraph => typeof paragraph === 'string')
    && Array.isArray(s.routes) && s.routes.length > 1
    && s.routes.every(route => strings(route, ['label','action','success','cost','setback'])
      && Array.isArray(route.sites) && route.sites.length > 0 && route.sites.every(site => sites.has(site)))
    && Array.isArray(s.clock) && s.clock.every(step => strings(step, ['trigger','consequence']));
}
