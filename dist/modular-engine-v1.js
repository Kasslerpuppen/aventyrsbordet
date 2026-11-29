import {seededRandom} from './random.js';
import {conflictPatterns, playStructures, focusProfiles, modularKeys, modularPools} from './modular-content-v1.js';
export {conflictPatterns, playStructures, focusProfiles, modularKeys};

const terrains = ['Skog', 'Stad', 'Ruin', 'Kust'];
const tones = ['Mysterium', 'Hjältedåd', 'Intrig'];
const strengths = ['Förhandling', 'Smygande', 'Hantverk', 'Kunskap', 'Rörlighet'];
const atmosphere = {
  Skog: 'Fuktig bark doftar längs vägen. Mellan träden hörs yxhugg från ett arbetslag.',
  Stad: 'Vagnar skramlar mellan husen. Från en öppen gård hörs en häftig diskussion.',
  Ruin: 'Nya trästöttor står mot gammal sten. Kalkdamm har fastnat i redskapens skaft.',
  Kust: 'Saltvinden tar tag i lösa presenningar. En förtöjningslina gnisslar mot sitt fäste.'
};
const danger = {
  Låg: 'Visa faran innan den får en följd. Ett bakslag kan kosta tid, tillträde eller material.',
  Medel: 'Visa var skador kan uppstå och hur gruppen kan dra sig undan eller säkra arbetet.',
  Hög: 'Gör livsfaran konkret innan någon tar risken. Visa även skydd och en möjlighet till reträtt.'
};
const tone = {
  Mysterium: 'Låt underlag från olika platser klargöra hur planen fungerar. Grundinformationen kräver inget lyckat slag.',
  Hjältedåd: 'Visa vilka en konkret insats hjälper och vad som händer med dem efteråt.',
  Intrig: 'Låt varje part säga vad den faktiskt kan ge, behöver få och tänker göra om den nekas.'
};
const poolIds = key => modularPools[key].map(item => item.id);
export const modularFingerprint = config => ['v3', ...modularKeys.map(key => config[key])].join('|');

export function modularConfigurations(options = {}) {
  return modularKeys.reduce((rows, key) => rows.flatMap(row => {
    const choices = !options[key] || options[key] === 'Slumpa' ? poolIds(key) : [options[key]];
    if (choices.some(id => !poolIds(key).includes(id))) throw Error('Okänt val för ' + key + '.');
    return choices.map(id => ({...row, [key]: id}));
  }), [{}]);
}

export function chooseModularConfiguration(options = {}, history = []) {
  const seed = String(options.seed ?? crypto.randomUUID()).trim();
  if (!seed || seed.length > 120) throw Error('Slumptalsfröet behöver 1–120 tecken.');
  const rng = seededRandom(seed), pick = items => items[Math.floor(rng() * items.length)];
  const candidates = modularConfigurations(options);
  let chosen;
  if (options.seed) chosen = pick(candidates);
  else {
    const recent = history.slice(-30).map(item => typeof item === 'string' ? item : item.fingerprint);
    const score = row => recent.reduce((total, old, index) => {
      const parts = old.split('|');
      return total + (old === modularFingerprint(row) ? 100000 : parts[0] === 'v3' ?
        (parts[1] === row.pattern ? 12 : 0) + (parts[2] === row.structure ? 8 : 0) + (parts[3] === row.focus ? 4 : 0) : 0) * (index + 1);
    }, 0);
    const best = Math.min(...candidates.map(score));
    chosen = pick(candidates.filter(row => score(row) === best));
  }
  const terrain = !options.terrain || options.terrain === 'Slumpa' ? pick(terrains) : options.terrain;
  const theme = !options.theme || options.theme === 'Slumpa' ? pick(tones) : options.theme;
  const length = options.length ?? 'Kort äventyr', selectedDanger = options.danger ?? 'Medel';
  const selectedStrengths = options.strengths ?? [];
  if (!terrains.includes(terrain) || !tones.includes(theme) || !Object.hasOwn(danger, selectedDanger) ||
      !['Kort äventyr', 'Längre äventyr'].includes(length) || !Array.isArray(selectedStrengths) ||
      selectedStrengths.some(item => !strengths.includes(item))) throw Error('Välj giltiga ramar för situationen.');
  return {...chosen, engine: 3, seed, terrain, theme, length, danger: selectedDanger,
    strengths: [...new Set(selectedStrengths)], type: playStructures.find(item => item.id === chosen.structure).label};
}

const plan = (id, label, sceneKey, action, success, cost, setback, effects, extra = {}) =>
  ({id, label, sceneKey, action, success, cost, setback, effects, ...extra});

function buildModularSituation(config) {
  const pattern = conflictPatterns.find(item => item.id === config.pattern);
  const structure = playStructures.find(item => item.id === config.structure);
  const focus = focusProfiles.find(item => item.id === config.focus);
  if (!pattern || !structure || !focus) throw Error('Konflikt, upplägg eller fokus saknas.');
  const race = structure.id === 'race', longer = config.length === 'Längre äventyr';
  const autonomous = focus.capabilities.includes('autonomous');
  const opponentPlan = focus[pattern.id === 'access' ? 'accessPlan' : 'pursuitPlan'];
  const final = focus[pattern.id === 'access' ? 'accessFinal' : 'pursuitFinal'];
  const preparation = focus[pattern.id === 'access' ? 'accessPreparation' : 'pursuitPreparation'];
  const whyNow = pattern.whyNow + (race ? ' Gruppen kan hinna före genom att välja var den ingriper längs genomförandets väg.' : ' Ordern kan påverkas från flera håll innan den verkställs.');
  const origin = '[opponent] tänker ' + opponentPlan + '. [guide] behöver samtidigt hjälp med att ' + focus.function + '.';
  const relationText = autonomous && pattern.id === 'access' ? '[guide] behöver hjälp med passagen. [opponent] har förbjudit [witness] att arbeta åt andra båtlag. [witness] ställer dessutom ett eget villkor: familjen ska först föras till säkerhet.' : pattern.relation;
  const affected = focus.affected;
  const leverage = pattern.id === 'access' ? focus.exchange : pattern.leverage;
  const actors = [
    {key: 'guide', label: focus.guideLabel, goal: focus.function + '.', resources: focus.guideResources,
      knowledge: 'de som behöver hjälp finns vid [site.entry]; tillgången berör [site.source].', limit: focus.guideLimit,
      next: 'samlar de berörda och förbereder den hjälp som ryms inom de egna resurserna.'},
    {key: 'witness', label: focus.helperLabel, goal: focus.helperGoal + '.', resources: focus.helperResources,
      knowledge: focus.helperKnowledge + '.', limit: focus.helperLimit,
      next: autonomous ? 'försöker få besked om familjens säkerhet innan något åtagande görs.' : 'förbereder utrustningen vid [site.witness] och undersöker en begränsad insats.'},
    {key: 'opponent', label: pattern.opponent, goal: opponentPlan + '.', resources: pattern.resource,
      knowledge: leverage, limit: 'Planen behöver manskap, tillträde och en order som fortfarande kan genomföras. ' + pattern.weakness,
      next: preparation}
  ];
  const direct = {...structuredClone(focus.direct), sceneKey: 'source', siteKeys: ['source', 'witness'],
    requiresCapabilities: [focus.direct.capability]};
  delete direct.capability;
  const approaches = [
    plan('agreement', 'Ändra motpartens plan', 'control', pattern.offer + ' ' + leverage +
      ' Be [opponent] återkalla ordern och genomför sedan hjälpen åt de berörda.' +
      (autonomous ? ' Ordna även familjens säkerhet och frivillig medverkan från [witness]; befälet kan inte lova personens samtycke åt gruppen.' : ''),
      'Ordern är återkallad, de berördas behov har tillgodosetts och motparten har fått den ersättande lösning som faktiskt avtalades.',
      'Gruppen behöver avsätta arbete eller transportmedel. Ange vem som får mindre hjälp under tiden.',
      'Villkoren håller inte. Gruppen kan skaffa det som saknas, påverka manskapet eller ingripa direkt vid tillgången.',
      {pressureActive: false, controlHeld: false, peopleExposed: false}, {siteKeys: ['control', 'entry'], requiresCapabilities: []}),
    plan('interrupt', 'Ta bort en förutsättning för ingreppet', 'control', pattern.weakness +
      ' Ordna att manskapet avstår, återkalla ordern eller gör de nödvändiga resurserna otillgängliga.',
      'Det planerade ingreppet kan inte fullföljas. De berörda behöver fortfarande få sin konkreta hjälp.',
      'Gruppens inblandning blir känd. Resurserna kan behöva lämnas tillbaka när en annan lösning finns.',
      'Motparten behåller sin förutsättning och kan fortsätta. Gruppen kan fortfarande skydda de berörda vid [site.source].',
      {pressureActive: false}, {siteKeys: ['control', 'witness'], requiresCapabilities: []}),
    direct
  ];
  if (focus.teaching && focus.capabilities.includes('canTeach')) {
    const teaching = {...structuredClone(focus.teaching), sceneKey: 'source', siteKeys: ['source', 'witness'], requiresCapabilities: ['canTeach', 'autonomous']};
    delete teaching.capability;
    approaches.push(teaching);
  }
  if (focus.capabilities.includes('divisible')) approaches.push(plan('ration', 'Ordna en begränsad utdelning', 'source',
    'Använd innehållsförteckningen från [site.witness] och få ett uttag som räcker till dagens behandling av alla sjuka i lägret godkänt. Fördela doserna.',
    'Alla sjuka i lägret har fått dagens behandling. Resten av kistan ligger kvar under den ursprungliga ordern; fortsatt behandling kräver en ny insats.',
    'Det mindre förrådet räcker kortare tid. Bestäm vilka andra mottagare som får vänta och hur en ny leverans ska ordnas.',
    'Uttaget nekas eller räcker inte. Förbered transport av de mest utsatta eller sök tillgång till hela kistan.',
    {peopleExposed: false}, {siteKeys: ['source', 'control'], requiresCapabilities: ['divisible']}));
  if (race) approaches.push(plan('intercept', 'Hejda genomförandet på vägen', 'intercept',
    pattern.id === 'access' && focus.capabilities.includes('portable') ?
      'Nå [site.intercept] före den tomma lastvagnen och hindra avhämtarna från att nå förrådet. Kistan står kvar vid [site.source]; hjälpen åt de sjuka behöver fortfarande genomföras.' :
      'Nå [site.intercept] före motpartens manskap. Spärra vägen, flytta redskapen eller få manskapet att avstå från ingreppet.',
    'Genomförandet är stoppat på vägen. Situationen vid själva målet och hjälpen åt de berörda behöver fortfarande hanteras.',
    'Folk som används här kan inte samtidigt skydda [site.source]. Ett öppet ingripande avslöjar gruppens plan.',
    'Motparten tar sig förbi. Gruppen kan varna dem vid [site.source] och använda den direkta vägen från [site.entry].',
    {pressureActive: false}, {siteKeys: ['intercept'], requiresCapabilities: []}));

  const conditions = {
    controlHeld: pattern.reachActive,
    pressureActive: pattern.planActive,
    peopleExposed: 'De berörda saknar fortfarande den hjälp eller passage som situationen gäller'
  };
  const siteData = {
    entry: {function: 'De berörda och gruppens resurser', see: focus.opening,
      do: 'Tala med [guide], välj vilka som behöver hjälp först och fördela ' + focus.guideResources + '.',
      resistance: focus.guideLimit, gain: focus.guideResources + '.',
      change: 'Hjälpen kan börja här. Att samla resurser avbryter inte i sig motpartens plan.'},
    witness: {function: autonomous ? 'Kunskap och förberedelser' : 'Praktisk hjälp och oberoende underlag', see: focus.supportSee,
      do: focus.supportDo + (autonomous ? ' [witness] kan nås vid [site.source].' : ' [witness] kan hjälpa gruppen bedöma vad som är möjligt.'),
      resistance: focus.helperLimit, gain: focus.helperResources + '.',
      change: 'Gruppen kan förbereda en egen insats och välja vilka begränsade resurser som ska användas.'},
    control: {function: 'Motpartens beslut och resurser', see: pattern.controlSign,
      do: 'Tala med [opponent], undersök ordern eller påverka manskapet och resurserna som planen kräver.',
      resistance: pattern.resource + '. Befälet kräver att ett ersättande skydd eller en reserv faktiskt fungerar.',
      gain: leverage, change: 'En återkallad order eller borttagen förutsättning kan stoppa ingreppet. Det tillgodoser inte automatiskt de berördas behov.'},
    source: {function: autonomous ? 'Personens val och den hotade funktionen' : 'Tillgången och den direkta insatsen', see: focus.sourceSee,
      do: focus.sourceDo, resistance: pattern.id === 'access' ? 'Vakterna visar ordern om ensamrätt och stoppar obehöriga ingrepp. ' + focus.sourceRisk :
        'Patrullens förberedelser hotar platsen. ' + focus.sourceRisk,
      gain: focus.properties, change: focus.direct.success},
    intercept: {function: 'Ett tillfälle att hinna före',
      see: pattern.id === 'access' && focus.capabilities.includes('portable') ? 'Vagnspår går genom det smala vägskälet. Här måste transporten sakta in.' : 'Vägen smalnar mellan en mur och strandkanten. Ett arbetslag med redskap måste passera här.',
      do: approaches.find(item => item.id === 'intercept')?.action ?? 'Förbered ett ingripande längs vägen.',
      resistance: 'Platsen kan inte bevakas från [site.source]. Hjälp här behöver avsättas från gruppens övriga insatser.',
      gain: 'Ett ingripande före motpartens sista steg och en väg vidare till [site.source].',
      change: 'Motpartens genomförande kan stoppas här. Hjälpen åt de berörda återstår.'},
    reserve: {function: 'En reserv som kostar resurser', see: 'Ett tomt skjul står vid en äldre lastplats. Dörren går att stänga men taket behöver lagas.',
      do: 'Förbered mottagning och en reservväg. ' + focus.alternative,
      resistance: 'Arbetskraft och transportmedel som binds här kan inte samtidigt användas vid den huvudsakliga tillgången.',
      gain: 'En mottagningsplats och möjlighet att genomföra en begränsad räddning.',
      change: 'De prioriterade kan få hjälp även om den ursprungliga tillgången förloras. Ange vilka behov som återstår.'}
  };
  const siteKeys = ['entry', 'witness', 'control', 'source', ...(race ? ['intercept'] : []), ...(longer ? ['reserve'] : [])];
  const locations = siteKeys.map(key => ({key, name: focus.sites[key], ...siteData[key]}));
  const edges = [...structure.edges, ...(longer ? [['entry', 'reserve'], ['reserve', 'source'], ['reserve', 'witness']] : [])]
    .map(([from, to], index) => ({id: 'route-' + index, from, to, bidirectional: true, requiresFacts: [], requiresItems: [],
      action: 'Ta er mellan [site.' + from + '] och [site.' + to + '].', gain: siteData[to].gain,
      risk: to === 'control' || from === 'control' ? 'Ett öppet besök kan avslöja gruppens avsikt för [opponent].' :
        to === 'intercept' || from === 'intercept' ? 'Ett arbetslag som används här kan inte samtidigt hjälpa vid målet.' : focus.sourceRisk}));
  const facts = [
    {id: 'plan', text: origin, essential: true},
    {id: 'leverage', text: leverage + ' ' + pattern.weakness, essential: true},
    {id: 'function', text: focus.properties + ' ' + focus.helperKnowledge[0].toLocaleUpperCase('sv-SE') + focus.helperKnowledge.slice(1) + '.', essential: true}
  ];
  const evidence = {
    plan: [['entry', 'vittne', '[guide] återger den offentliga ordern: ' + opponentPlan + '.'],
      ['control', 'order', 'Den undertecknade ordern anger att motparten ska ' + opponentPlan + '.'],
      ['source', autonomous ? 'samtal' : 'iakttagelse', pattern.id === 'access' ? focus.accessEvidence : focus.pursuitEvidence]],
    leverage: [['entry', 'vittne', '[guide] visar vilka resurser som kan avvaras. ' + leverage],
      ['witness', 'arbetsunderlag', 'Arbetsunderlaget redovisar den alternativa insatsen. ' + leverage],
      ['control', 'orderbilaga', 'Orderbilagan listar resurser och villkor för genomförandet. ' + pattern.weakness]],
    function: [['entry', 'iakttagelse', 'De berörda visar vad som inte fungerar utan hjälp. ' + focus.properties],
      ['witness', 'arbetsjournal', focus.supportSee + ' ' + focus.helperKnowledge + '.'],
      ['source', autonomous ? 'samtal' : 'undersökning', autonomous ? '[witness] förklarar sitt villkor: ' + focus.helperLimit : focus.sourceSee + ' ' + focus.properties]]
  };
  const clues = facts.flatMap(fact => evidence[fact.id].map(([locationKey, channel, text], index) =>
    ({id: fact.id + '-' + index, factId: fact.id, locationKey, channel, text, requiresFacts: [], requiresItems: [],
      acquire: 'Grundinformationen blir tillgänglig när gruppen undersöker källan. Den kräver inget lyckat slag.',
      setback: 'Ett bakslag kan kosta tid eller tillträde. Andra källor finns kvar.'})));
  const threat = {label: 'Motpartens genomförande', steps: [
    {id: 'threat-0', trigger: 'plan', triggerText: 'Manskapet påbörjar förberedelserna', consequence: pattern.firstStep},
    {id: 'threat-1', trigger: 'plan', triggerText: race ? 'Manskapet når passagen längs vägen' : 'Den sista förberedelsen genomförs',
      consequence: (race ? 'Manskapet eller transporten passerar [site.intercept]. ' : '') + preparation},
    {id: 'threat-2', trigger: 'plan', triggerText: 'Motparten kan fullfölja ingreppet vid målet', consequence: final,
      consequenceAfterHelp: focus[pattern.id === 'access' ? 'accessAfterHelp' : 'pursuitAfterHelp']}
  ].map(step => ({...step, actorKey: 'opponent', requires: ['pressureActive', 'controlHeld'], sign: step.consequence})),
  exposure: {requires: ['peopleExposed'], consequence: 'Utan genomförd hjälp blir ' + affected + ' kvar i utsatt läge. ' + focus.alternative}};
  const endings = [
    {id: 'secured', label: 'Behovet är säkrat', all: {peopleExposed: false}, any: [{pressureActive: false}, {controlHeld: false}],
      text: 'De berörda har fått hjälp och den ursprungliga planen kan inte längre hindra den. Ange vad motparten kräver eller gör efteråt.'},
    {id: 'partial', label: 'Hjälpen är genomförd, konflikten kvarstår', all: {peopleExposed: false, pressureActive: true, controlHeld: true},
      text: 'De berörda har fått hjälp nu. Motpartens ursprungliga plan kan fortfarande genomföras. Ange vilka personer eller framtida behov som fortfarande kan påverkas.'},
    {id: 'lost', label: 'Motpartens ingrepp har gått igenom', all: {peopleExposed: true}, finalStepHappened: true,
      text: final + ' ' + focus.alternative}
  ];
  const goal = 'Ordna hjälp för att ' + focus.function + '. Avgör hur hjälpen kan säkras och vilka behov en begränsad lösning tillgodoser.';
  const s = {version: 3, contentVersion: 1, revision: 1, config: structuredClone(config), locks: [],
    generation: {mode: 'seed', recent: [], freeKeys: []}, fingerprint: modularFingerprint(config),
    pattern: {id: pattern.id, label: pattern.label, premise: pattern.premise},
    focus: {id: focus.id, kind: focus.kind, label: focus.label, subject: focus.subject, function: focus.function,
      properties: focus.properties, capabilities: [...focus.capabilities], actorKey: autonomous ? 'witness' : null},
    cause: {id: pattern.id, label: pattern.short, conflict: pattern.premise, origin, whyNow,
      visible: focus.visible,
      stakes: final, relief: focus.function, alternative: focus.alternative, rescueRisk: focus.sourceRisk},
    relation: {id: pattern.id, label: pattern.short, text: relationText, offer: pattern.offer,
      connections: [
        {from: 'guide', to: 'opponent', label: pattern.id === 'access' ? 'Behov och ensamrätt' : 'Behov och ett aktivt hot'},
        {from: 'guide', to: 'witness', label: autonomous ? 'Hjälp och samtycke' : 'Kunskap och praktisk hjälp'},
        {from: 'witness', to: 'opponent', label: autonomous ? 'Egen vilja och motpartens order' : 'En påverkbar förutsättning'}
      ]},
    goal, actors, locations, facts, clues, edges, approaches, entryKey: 'entry', focusKey: 'source',
    structure: {id: structure.id, label: structure.label,
      details: [['Så är läget spelbart', structure.description], ['Val som ändrar förutsättningarna', structure.choice],
        ...(race ? [['Motpartens väg', '[site.control] → [site.intercept] → [site.source]. ' +
          'Ett hotsteg inträffar först när DM registrerar att dess utlösare och förutsättningar faktiskt finns.']] : []),
        ['Ett annat sätt att hjälpa', focus.alternative]],
      rivalRoute: race ? ['control', 'intercept', 'source'] : []},
    initialConditions: {controlHeld: true, pressureActive: true, peopleExposed: true}, conditionLabels: conditions,
    threat, endings, creatures: []};
  const scenes = locations.map(site => ({key: site.key, kind: site.key === 'entry' ? 'entry' : site.key === 'source' ? 'focus' : 'site',
    title: '[site.' + site.key + ']', read: site.see + ' ' + atmosphere[config.terrain],
    text: site.do + ' ' + site.resistance,
    clue: clues.filter(clue => clue.locationKey === site.key).map(clue => clue.text).join(' ') || site.gain,
    challenge: danger[config.danger] + ' ' + tone[config.theme],
    npcSlots: site.key === 'entry' || site.key === 'reserve' ? ['guide'] : site.key === 'control' || site.key === 'intercept' ? ['opponent'] :
      autonomous ? site.key === 'source' ? ['witness'] : [] : ['witness'], done: false, sessionNotes: ''}));
  return {title: focus.title + ' · ' + pattern.short.toLocaleLowerCase('sv-SE'), type: config.type,
    terrain: config.terrain, theme: config.theme, hook: origin + ' ' + whyNow, secret: relationText,
    stakes: final, reward: 'De hjälptas stöd och en konkret tjänst från [guide]. Bestäm ersättningen efter vilka resurser som finns kvar.',
    situation: s, scenes};
}

export function compileModularSituation(config) {
  const data = buildModularSituation(config), report = checkModularSituation(data);
  if (!report.passed) throw Error('Situationen höll inte kontrollen: ' + report.checks.filter(check => !check.ok).map(check => check.label).join(', '));
  return data;
}

export function modularParts(adventure) {
  const s = adventure.situation, labels = {pattern: 'Konflikt', structure: 'Upplägg', focus: 'Fokus'};
  return modularKeys.map(key => ({key, label: labels[key], value: s.config[key], locked: s.locks.includes(key),
    options: modularPools[key].map(item => ({id: item.id, label: item.label, compatible: true}))}));
}

function reachable(s, removed = null) {
  const result = new Set([s.entryKey]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const edge of s.edges) {
      if ([edge.from, edge.to].includes(removed)) continue;
      for (const [from, to] of [[edge.from, edge.to], ...(edge.bidirectional ? [[edge.to, edge.from]] : [])])
        if (result.has(from) && !result.has(to)) { result.add(to); changed = true; }
    }
  }
  return result;
}

export function checkModularSituation(adventure) {
  const invalid = () => ({passed: false, checks: [{label: 'Giltig sammansatt situation', ok: false, detail: 'Situationsdata eller kopplingar är felaktiga.'}]});
  try {
    const s = adventure.situation;
    if (s?.version !== 3 || s.contentVersion !== 1 || !s.config) return invalid();
    const config = chooseModularConfiguration(s.config), expected = buildModularSituation(config).situation;
    const same = key => JSON.stringify(s[key]) === JSON.stringify(expected[key]);
    const conditionKeys = Object.keys(expected.initialConditions), locs = new Set(s.locations.map(site => site.key));
    const unique = values => new Set(values).size === values.length;
    const configOK = ['engine', 'seed', 'pattern', 'focus', 'structure', 'terrain', 'theme', 'length', 'danger', 'type']
      .every(key => s.config[key] === config[key]) && JSON.stringify(s.config.strengths) === JSON.stringify(config.strengths);
    const shape = configOK && Number.isInteger(s.revision) && s.revision > 0 && Array.isArray(s.locks) &&
      unique(s.locks) && s.locks.every(key => modularKeys.includes(key)) && s.fingerprint === modularFingerprint(config) &&
      ['seed', 'history'].includes(s.generation.mode) && Array.isArray(s.generation.recent) && s.generation.recent.length <= 30 &&
      s.generation.recent.every(item => typeof item === 'string' && item.length <= 300) &&
      Array.isArray(s.generation.freeKeys) && unique(s.generation.freeKeys) && s.generation.freeKeys.every(key => modularKeys.includes(key)) &&
      adventure.type === config.type && adventure.terrain === config.terrain && adventure.theme === config.theme;
    const refs = ['entryKey', 'focusKey', 'locations', 'edges', 'actors', 'relation'].every(same) &&
      locs.size === s.locations.length && Array.isArray(adventure.scenes) && adventure.scenes.length === locs.size &&
      unique(adventure.scenes.map(scene => scene.key)) && adventure.scenes.every(scene => locs.has(scene.key) &&
        scene.kind === (scene.key === s.entryKey ? 'entry' : scene.key === s.focusKey ? 'focus' : 'site') &&
        ['title', 'read', 'text', 'clue', 'challenge'].every(key => typeof scene[key] === 'string' && scene[key].trim()) &&
        Array.isArray(scene.npcSlots) && scene.npcSlots.every(key => s.actors.some(actor => actor.key === key)));
    const reached = reachable(s);
    const robust = [...locs].filter(key => key !== s.entryKey && key !== s.focusKey)
      .every(key => reachable(s, key).has(s.focusKey));
    const independent = same('facts') && same('clues') && s.facts.every(fact => {
      const clues = s.clues.filter(clue => clue.factId === fact.id && reached.has(clue.locationKey));
      return new Set(clues.map(clue => clue.locationKey)).size >= 3 && new Set(clues.map(clue => clue.channel)).size >= 2;
    });
    const distinct = same('approaches') && s.approaches.every(item => item.requiresCapabilities.every(capability => s.focus.capabilities.includes(capability)) &&
      locs.has(item.sceneKey) && item.siteKeys.every(key => locs.has(key)) &&
      Object.entries(item.effects).every(([key, value]) => conditionKeys.includes(key) && typeof value === 'boolean')) &&
      new Set(s.approaches.map(item => JSON.stringify(item.effects))).size >= 3;
    const race = config.structure === 'race';
    const structureOK = same('structure') && locs.size === 4 + (race ? 1 : 0) + (config.length === 'Längre äventyr' ? 1 : 0) &&
      (!race || s.structure.rivalRoute.every((key, index, route) => !index || s.edges.some(edge =>
        edge.from === route[index - 1] && edge.to === key || edge.bidirectional && edge.to === route[index - 1] && edge.from === key)));
    const exhausted = s.generation.mode === 'history' && modularConfigurations(Object.fromEntries(modularKeys.map(key =>
      [key, s.generation.freeKeys.includes(key) ? 'Slumpa' : config[key]]))).every(row => s.generation.recent.includes(modularFingerprint(row)));
    const checks = [
      {label: 'Konflikt och fokus behåller sina egenskaper', ok: shape && ['pattern', 'focus', 'cause', 'goal'].every(same),
        detail: 'Fokusets funktion, rörlighet och eventuella samtycke styr vilka ingrepp som är möjliga.'},
      {label: 'Personer, platser och vägar hör ihop', ok: refs, detail: locs.size + ' platser har giltiga roll- och vägkopplingar.'},
      {label: 'Oberoende information och öppna vägar', ok: independent && robust && reached.size === locs.size,
        detail: 'Tre oberoende källor per grundfakta. Målet kan nås även om en mellanplats faller bort.'},
      {label: 'Olika insatser förändrar olika villkor', ok: distinct,
        detail: 'Att stoppa planen, genomföra hjälpen och säkra tillgången har skilda följder.'},
      {label: 'Upplägget ändrar spelmöjligheterna', ok: structureOK,
        detail: race ? 'Kapplöpningen tillför en verklig passage, en motpartsväg och ett eget tillfälle att ingripa.' : 'Flera angreppspunkter kan användas utan en föreskriven scenordning.'},
      {label: 'Påverkbara hot och flera slutvillkor', ok: ['initialConditions', 'conditionLabels', 'threat', 'endings', 'creatures'].every(same),
        detail: 'Faktiska förändringar kan stoppa ingreppet. Hjälpta människor räknas separat från en löst konflikt.'},
      {label: 'Variation inom valda ramar', ok: s.generation.mode === 'seed' || !s.generation.recent.includes(s.fingerprint) || exhausted,
        detail: exhausted ? 'Alla kombinationer inom de valda ramarna har använts nyligen. En kombination återanvänds.' :
          'Konflikt, upplägg och fokus jämförs som byggdelar. Namn och miljö räknas inte som nya spelstrukturer.'}
    ];
    return {passed: checks.every(check => check.ok), checks};
  } catch { return invalid(); }
}

export function modularResolution(adventure, world) {
  const s = adventure.situation;
  if (s?.version !== 3 || !world) return null;
  const matches = values => Object.entries(values).every(([key, value]) => world.conditions[key] === value);
  return s.endings.find(ending => matches(ending.all) && (!ending.any || ending.any.some(matches)) &&
    (!ending.finalStepHappened || world.steps[s.threat.steps.at(-1).id] === 'happened')) ?? null;
}

// Played consequences are snapshots. Later condition changes must not rewrite them.
export function threatConsequence(adventure, step, world) {
  const recorded = world?.steps[step.id] === 'happened' ?
    world.events?.findLast(event => event.stepId === step.id && event.kind === 'happened') : null;
  if (recorded?.consequence) return recorded.consequence;
  return adventure.situation.version === 3 && world?.conditions.peopleExposed === false && step.consequenceAfterHelp ?
    step.consequenceAfterHelp : step.consequence;
}
