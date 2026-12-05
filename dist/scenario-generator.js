import {epicRefuges} from './scenario-refuges-v5.js';
import {epicCauses} from './scenario-causes-v5.js';
import {epicCrises} from './scenario-crises-v5.js';
import {seededRandom} from './random.js';
import {scenarioFormats, scenarioRealms, scenarioStories} from './scenario-content.js';

export {scenarioFormats, scenarioRealms, scenarioStories};
export const scenarioLengths = [['short','Kort'], ['long','Längre'], ['mixed','Blandad']];

export const epicBriefParts = [
  ['crisis','Byt kris'],['cause','Byt orsak'],
  ['method','Lyft fram en annan utväg'],['expert','Byt person för utvägen'],
  ['refuge','Byt motstånd och fristad']
];

function fillParagraph(template, fields) {
  return template.replace(/\{(\w+)\}/g, (_, key) => {
    if (!Object.hasOwn(fields,key)||typeof fields[key]!=='string') throw Error('Arketypen saknar textfältet '+key+'.');
    return fields[key];
  });
}

function createEpicBrief(story, crises, causes, refuges) {
  const {custom,proof}=story.textDetails;
  return {
    version:5, heading:'', playableCrises:true, playableCauses:true, playableRefuges:true,
    origin:{
      routes:story.routes.map(({brief,...route})=>route),
      clock:story.clock,
      scenes:Object.fromEntries(story.sites.map(({key,read,clue,challenge})=>[key,{read,clue,challenge}])),
      people:Object.fromEntries(story.people.map(({key,goal,knowledge,pressure})=>[key,{goal,knowledge,pressure}]))
    },
    cursors:{crisis:0,cause:0,method:0,refuge:0,expert:0},
    pools:{
      crisis:crises.map(profile=>{
        const entry=story.sites.find(site=>site.key==='entry');
        return {opening:story.crisis,custom,sign:story.sign,horizon:story.stakes,
          read:entry.read,lead:story.playerLead,clue:entry.clue,challenge:entry.challenge,assignment:story.assignment,
          wave:'Den första vågen rusar mot sädesmarken.',...profile};
      }),
      cause:causes.map(cause=>({secret:story.cause,proof,direct:story.direct,...cause})),
      method:story.routes.filter(route=>route.brief).map(route=>{
        const [proposal,people]=route.brief;
        const [plan,limit]=story.proposals[proposal];
        const experts=people.map(([key,expertMotif,task])=>{
          const {need}=story.people.find(person=>person.key===key);
          return {expertRole:'['+key+'] '+need.charAt(0).toLocaleLowerCase('sv-SE')+need.slice(1),expertMotif,briefAssignment:'Nästa steg är att '+task};
        });
        return {heading:route.label,plan,limit,experts};
      }),
      refuge:refuges.map(item=>({...item,shelter:'Fristaden finns vid [site.refuge].'}))
    }
  };
}

function rotatedChoice(snapshot, key, options, context='') {
  const random=seededRandom(JSON.stringify([snapshot.seed,'v5',key,context]));
  const order=[...options];
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [order[i],order[j]]=[order[j],order[i]];
  }
  return order[snapshot.epicBrief.cursors[key]%order.length];
}

function syncEpicCrisis(adventure, crisis, cause) {
  const snapshot=adventure.scenario;
  const entry=adventure.scenes.find(scene=>scene.key==='entry');
  entry.read=[crisis.opening,crisis.read,crisis.lead].join(' ');
  entry.clue=crisis.clue;
  entry.challenge=crisis.challenge;
  adventure.hook=crisis.opening+' '+crisis.sign;
  adventure.stakes=crisis.horizon;
  snapshot.fields.assignment=crisis.assignment;
  snapshot.fields.crisisWave=crisis.wave;
  snapshot.clock=structuredClone(cause.clock??snapshot.epicBrief.origin?.clock??snapshot.clock.filter(step=>!step.crisisUrgency));
  if(crisis.urgency)snapshot.clock.unshift({...crisis.urgency,crisisUrgency:true});
}

function syncEpicCause(adventure, cause, npcs=[]) {
  const {origin}=adventure.scenario.epicBrief;
  adventure.secret=cause.secret;
  for(const slot of adventure.cast??[]){
    const npc=npcs.find(person=>person.id===slot.npcId);
    const base=origin.people?.[slot.key];
    if(!npc||!base)continue;
    Object.assign(npc,{goal:base.goal,secret:base.knowledge,pressure:base.pressure});
    const update=cause.people?.[slot.key];
    if(update)Object.assign(npc,{...(update.goal?{goal:update.goal}:{}),...(update.knowledge?{secret:update.knowledge}:{}),...(update.pressure?{pressure:update.pressure}:{})});
  }
  const site=key=>adventure.scenes.find(scene=>scene.key===key);
  Object.assign(site('focus'),cause.focus??origin.scenes.focus);
  for(const key of ['alternate','refuge']){
    const base=origin.scenes[key];
    site(key).read=cause[key]?.read??base.read;
    site(key).clue=(cause[key]?.clue??(key==='alternate'?cause.sideClue:undefined))??base.clue;
    site(key).challenge=cause[key]?.challenge??base.challenge;
  }
}

function syncEpicRefuge(adventure, refuge, cause) {
  const scene=adventure.scenes.find(item=>item.key==='refuge');
  scene.placeId=refuge.placeId;
  scene.read=refuge.read;
  scene.text=refuge.feature;
  scene.challenge=refuge.challenge+(cause.refuge?.challenge?' '+cause.refuge.challenge:'');
}

function updateEpicBrief(adventure, changed, npcs=[], places=[]) {
  const snapshot=adventure.scenario, brief=snapshot.epicBrief;
  const {crisis,cause,method,refuge}=brief.pools;
  const selected=rotatedChoice(snapshot,'crisis',crisis);
  const reason=rotatedChoice(snapshot,'cause',cause);
  const available=reason.solution?[...method.filter(item=>reason.keepMethods.includes(item.heading)),{
    heading:reason.solution.label,plan:reason.solution.action,limit:reason.solution.setback,
    experts:[
      {expertRole:'[guide] kan samla dem som berörs.',expertMotif:'Ett bud kan få fram besked från dem som väntar.',briefAssignment:'Be om hjälp att få rätt personer till platsen.'},
      {expertRole:'[witness] kan hjälpa gruppen kontrollera bevisen.',expertMotif:reason.proof,briefAssignment:'Gå igenom vad ledtråden säger innan gruppen väljer väg.'}
    ]
  }]:method;
  const {heading,plan,limit,experts}=rotatedChoice(snapshot,'method',available,reason.id??'');
  const {opening,custom,horizon,sign=snapshot.fields.sign}=selected;
  const {secret,proof,direct}=reason;
  const shelter=rotatedChoice(snapshot,'refuge',refuge);
  const {faction,cover,danger}=shelter;
  Object.assign(snapshot.fields,{opening,custom,horizon,sign,secret,proof,direct,plan,limit,faction,cover,danger,shelter:shelter.shelter},
    rotatedChoice(snapshot,'expert',experts,heading));
  if(brief.playableCrises)brief.crisisLabel=selected.label;
  if(brief.playableCauses)brief.causeLabel=reason.label;
  if(brief.playableCrises&&['initial','crisis','cause'].includes(changed)){
    syncEpicCrisis(adventure,selected,reason);
    if(reason.entryClue){
      const entry=adventure.scenes.find(scene=>scene.key==='entry');
      entry.clue=(selected.urgency?entry.clue+' ':'')+reason.entryClue;
    }
    const original=brief.origin?.routes??snapshot.routes.filter(route=>!route.crisisResponse);
    const routes=original.filter(route=>!reason.replace?.includes(route.label));
    snapshot.routes=structuredClone([...routes,...(reason.solution?[reason.solution,reason.price]:[]),...(selected.answer?[selected.answer]:[])]);
    adventure.reward=selected.finish+(reason.finish?' '+reason.finish:'');
  }
  if(brief.playableCauses&&['initial','cause'].includes(changed)){
    syncEpicCause(adventure,reason,npcs);
  }
  if(brief.playableRefuges&&['initial','cause','refuge'].includes(changed))syncEpicRefuge(adventure,shelter,reason);
  if(brief.playableCauses&&['cause','refuge'].includes(changed))for(const key of changed==='cause'?['alternate','focus','refuge']:['refuge']){
    const scene=adventure.scenes.find(item=>item.key===key);
    const place=places.find(item=>item.id===scene?.placeId);
    if(place&&scene)place.use=scene.challenge;
  }
  brief.heading=heading;
  if(brief.templates)snapshot.paragraphs=brief.templates.map(template=>fillParagraph(template,snapshot.fields));
}

export function advanceEpicBriefPart(adventure, key, npcs=[], places=[]) {
  const snapshot=adventure.scenario, brief=snapshot.epicBrief;
  if(!brief||!Object.hasOwn(brief.cursors,key))throw Error('Textdelen saknas.');
  brief.cursors[key]++;
  if(key==='method'||key==='cause')brief.cursors.expert=0;
  updateEpicBrief(adventure,key,npcs,places);
}

export function setScenarioArchetypes(adventure, length, revision) {
  const snapshot = adventure.scenario;
  if (!scenarioLengths.some(([id]) => id === length)) throw Error('Välj en textlängd.');
  const random = seededRandom(JSON.stringify([snapshot.seed, 'text', revision, length]));
  const modes = snapshot.sections.map(() => length === 'mixed' ? (random() < .5 ? 'short' : 'long') : length);
  if(length==='mixed'&&modes.length>1&&modes.every(mode=>mode===modes[0])){
    modes[Math.floor(random()*modes.length)]=modes[0]==='short'?'long':'short';
  }
  const sections = snapshot.sections.map((section,index) => section.patterns[modes[index]]);
  const chosen=sections.map((patterns,index)=>{
    const alternatives=patterns.filter(pattern=>fillParagraph(pattern,snapshot.fields)!==snapshot.paragraphs?.[index]);
    const pool=alternatives.length?alternatives:patterns;
    return pool[Math.floor(random()*pool.length)];
  });
  snapshot.paragraphs=chosen.map(template=>fillParagraph(template,snapshot.fields));
  if(snapshot.epicBrief)snapshot.epicBrief.templates=chosen;
  snapshot.length = length;
  snapshot.revision = revision;
}

function bindLore(value, fields) {
  if(typeof value==='string')return value.replace(/\{([a-zA-Z]+)\}/g,(token,key)=>{
    if(!Object.hasOwn(fields,key))throw Error('Riket saknar textfältet '+key+'.');
    return fields[key];
  });
  if(Array.isArray(value))return value.map(item=>bindLore(item,fields));
  if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,bindLore(item,fields)]));
  return value;
}
export function scenarioStoryLabel(story, realm) {
  return bindLore(story.label,Object.hasOwn(scenarioRealms,realm)?scenarioRealms[realm]:scenarioRealms.human);
}
const genitive = name => /[sxz]$/i.test(name) ? name : name+'s';

export function buildScenario(options, {makeId, timestamp, makePerson, makePlace, makeName}) {
  const enteredSeed = options.seed?.trim();
  const seed = enteredSeed || makeId();
  const format = Object.hasOwn(scenarioFormats, options.format) ? options.format : 'epic';
  const pool = scenarioStories.filter(story => story.format === format);
  const random = seededRandom(JSON.stringify([seed, format]));
  const pick = values => values[Math.floor(random() * values.length)];
  const template = options.story && options.story !== 'Slumpa'
    ? pool.find(item => item.id === options.story) : pick(pool);
  if (!template) throw Error('Välj en grundhistoria som hör till formatet.');
  const proposalIndex = Math.floor(random()*template.proposals.length);
  const realmChoice = options.realm || 'human';
  const realms = Object.keys(scenarioRealms);
  const realm = realmChoice==='Slumpa'
    ? realms[Math.floor(seededRandom(JSON.stringify([seed,'realm']))()*realms.length)]
    : realmChoice;
  if(!Object.hasOwn(scenarioRealms,realm))throw Error('Välj ett rike.');
  const profile = scenarioRealms[realm];
  const npcNames = [...(options.recentNames ?? [])];
  const npcs = template.people.map(({key,profession},index) => {
    const npc = makePerson({profession, ancestry: profile.ancestry, nameStyle: realm, pick, excludeNames: npcNames,
      seed:JSON.stringify([seed,'scenario-npc',template.id,key??index]),
      ...(profession==='regent'?{professionProfile:{name:profession,tags:['inflytande','förhandling'],goal:'hålla härdarna vid liv'}}:{})});
    npcNames.push(npc.name);
    return npc;
  });
  const lore = {...profile};
  for(const key of template.figures??[]){
    const name=makeName({style:realm,pick,exclude:npcNames,form:realm==='human'?'Bara förnamn':'Efternamn'}).name;
    npcNames.push(name);
    lore[key]=name;
  }
  if(lore.protector){
    lore.protectorIntro=realm==='human'?profile.floodTitle+' '+lore.protector:lore.protector;
    lore.tideLordGenitive=genitive(lore.tideLord);
  }
  const story = bindLore(template,lore);
  const proposal = story.proposals[proposalIndex];
  story.people.forEach(({goal,knowledge,pressure},index)=>Object.assign(npcs[index],{goal,secret:knowledge,pressure}));
  const cast = story.people.map(({key, label, tags, need}, index) =>
    ({key, label, tags: [...tags], need, npcId: npcs[index].id}));
  const placeHistory = [...(options.recentPlaces ?? [])];
  let placeIndex=0;
  const makeCard = site => {
    const card = makePlace({profile: {
      nameKind: site.nameKind,
      description: site.feature,
      use: site.use??site.challenge??'',
      setting:site.setting,
      ...(site.business?{business:site.business}:{})
    }, nameStyle:realm, excludeNames:npcNames, pick,seed:JSON.stringify([seed,'scenario-place',placeIndex++])}, placeHistory);
    placeHistory.push(card);
    return card;
  };
  const refugeProfiles=format==='epic'?bindLore(epicRefuges[story.id],lore):[];
  const places=story.sites.map(site=>makeCard(site.key==='refuge'&&refugeProfiles.length?refugeProfiles[0]:site));
  const refuges=refugeProfiles.map((profile,index)=>{
    const card=index===0?places[story.sites.findIndex(site=>site.key==='refuge')]:makeCard(profile);
    if(index>0)places.push(card);
    return {...profile,placeId:card.id};
  });
  const hearths = (story.hearthTowns??[]).map(brief=>{
    const card=makeCard({nameKind:'Ort',feature:brief});
    places.push(card);
    return {placeId:card.id,brief};
  });
  const actorNames=Object.fromEntries(story.people.map((person,index)=>[person.key,npcs[index].name]));
  const siteNames=Object.fromEntries(story.sites.map((site,index)=>[site.key,places[index].name]));
  const resolvePlaceText=value=>String(value??'').replace(/\[([^\]]+)\]/g,(token,key)=>
    key.startsWith('site.')?siteNames[key.slice(5)]??token:actorNames[key]??token);
  for(const place of places){
    place.description=resolvePlaceText(place.description);
    place.use=resolvePlaceText(place.use);
  }
  const scenes = story.sites.map((site, index) => ({
    id: makeId(), key: site.key, kind: site.key === 'entry' ? 'entry' : site.key === 'focus' ? 'focus' : 'lead',
    title: '[site.'+site.key+']', read: site.key==='entry'&&story.playerLead ? [story.crisis,site.read,story.playerLead].join(' ') : site.read, text: site.feature, clue: site.clue,
    challenge: site.challenge, npcSlots: [...story.scenePeople[site.key]],
    placeId: places[index].id, done: false, sessionNotes: ''
  }));
  const {crisis, sign, stakes, openingAlt, cause, causeAlt, direct, assignment, opposition, refuge} = story;
  const snapshot = {
    version: 2, realm, realmChoice, format, formatLabel: scenarioFormats[format].label, story: story.id, seed, seedExplicit: Boolean(enteredSeed),
    sections: structuredClone(scenarioFormats[format].sections),
    fields: {crisis, sign, stakes, openingAlt, cause, causeAlt, direct, assignment, opposition, refuge,
      proposal: proposal[0], limit: proposal[1], expert: story.people.slice(0,2).map(p=>'['+p.key+'] '+p.need[0].toLocaleLowerCase('sv-SE')+p.need.slice(1)).join(' ')},
    roles: cast.map(slot=>slot.key), routes: story.routes.map(({brief,...route})=>route), clock: structuredClone(story.clock),
    ...(hearths.length ? {hearths} : {}),
    ...(story.dogs ? {dogs:{...pick(story.dogs),site:'refuge'}} : {})
  };
  const adventure = {
    id: makeId(), title: story.label, campaignId: null, terrain: story.terrain, theme: story.theme,
    type: snapshot.formatLabel, status: 'Planerat', hook: crisis+' '+sign, secret: cause,
    stakes, reward: story.followUp, notes: '', partyMode: 'campaign', partyLevels: [],
    partySize: 0, level: null, createdAt: timestamp(), scenes, cast, scenario: snapshot
  };
  if(format==='epic'){
    snapshot.epicBrief=createEpicBrief(story,bindLore(epicCrises[story.id],lore),bindLore(epicCauses[story.id],lore),refuges);
    updateEpicBrief(adventure,'initial',npcs);
  }
  setScenarioArchetypes(adventure, options.length ?? 'long', 0);
  return {adventure, npcs, places};
}

function validEpicBrief(brief, snapshot) {
  const strings=(value,keys)=>value&&keys.every(key=>typeof value[key]==='string');
  const pool=(key,fields)=>Array.isArray(brief.pools?.[key])&&brief.pools[key].length>=2&&
    brief.pools[key].every(value=>strings(value,fields));
  return snapshot.format==='epic'&&brief?.version===5&&typeof brief.heading==='string'
    && epicBriefParts.every(([key])=>Number.isSafeInteger(brief.cursors?.[key])&&brief.cursors[key]>=0)
    && pool('crisis',['opening','custom','horizon'])&&pool('cause',['secret','proof','direct'])
    && (brief.playableCrises===undefined||brief.playableCrises===true&&typeof brief.crisisLabel==='string'
      && brief.pools.crisis.length===3&&pool('crisis',['id','label','sign','read','lead','clue','challenge','assignment','finish','wave'])
      && new Set(brief.pools.crisis.map(crisis=>crisis.id)).size===3
      && brief.pools.crisis.some(crisis=>crisis.label===brief.crisisLabel)
      && brief.pools.crisis.every(crisis=>(!crisis.answer||strings(crisis.answer,['label','action','success','cost','setback'])
        && Array.isArray(crisis.answer.sites)&&crisis.answer.sites.every(site=>typeof site==='string'))
        && (!crisis.urgency||strings(crisis.urgency,['trigger','consequence']))))
    && pool('refuge',['faction','shelter','danger','cover'])&&pool('method',['heading','plan','limit'])
    && (brief.playableRefuges===undefined||brief.playableRefuges===true&&brief.pools.refuge.length===3
      && pool('refuge',['placeId','read','feature','challenge'])
      && new Set(brief.pools.refuge.map(refuge=>refuge.placeId)).size===3)
    && (brief.playableCauses===undefined||brief.playableCauses===true&&typeof brief.causeLabel==='string'
      && brief.pools.cause.length===3&&pool('cause',['id','label','secret','proof','direct'])
      && new Set(brief.pools.cause.map(cause=>cause.id)).size===3
      && brief.pools.cause.some(cause=>cause.label===brief.causeLabel)
      && Array.isArray(brief.origin?.routes)&&Array.isArray(brief.origin?.clock)&&['focus','alternate','refuge'].every(site=>strings(brief.origin.scenes?.[site],['read','clue','challenge']))
      && brief.pools.cause.every(cause=>!cause.solution||[cause.solution,cause.price].every(route=>
        strings(route,['label','action','success','cost','setback'])&&Array.isArray(route.sites))
        && Array.isArray(cause.keepMethods)&&Array.isArray(cause.replace)
        && cause.keepMethods.every(label=>brief.pools.method.some(method=>method.heading===label))))
    && Array.isArray(snapshot.routes)&&snapshot.routes.some(route=>route?.label===brief.heading)
    && brief.pools.method.every(method=>(brief.origin?.routes??snapshot.routes).some(route=>route?.label===method.heading)
      && Array.isArray(method.experts)&&method.experts.length>=2
      && method.experts.every(expert=>strings(expert,['expertRole','expertMotif','briefAssignment'])))
    && Array.isArray(brief.templates)&&brief.templates.length===snapshot.sections.length
    && brief.templates.every((template,i)=>['short','long'].some(mode=>snapshot.sections[i].patterns[mode].includes(template)));
}

export function validScenario(adventure, allowedPlaces) {
  const s = adventure.scenario;
  const strings = (object, keys) => object && keys.every(key => typeof object[key] === 'string');
  const sites = new Set(adventure.scenes.map(scene => scene.key));
  return [1,2].includes(s?.version)
    && (s.realm===undefined || (Object.hasOwn(scenarioRealms,s.realm) &&
      (s.realmChoice==='Slumpa' || s.realmChoice===s.realm)))
    && (s.version===1 || (Array.isArray(s.roles) && s.roles.length===adventure.cast.length &&
      new Set(s.roles).size===s.roles.length && s.roles.every(key=>typeof key==='string'&&/^[a-z]+$/.test(key))))
    && (s.hearths===undefined || (Array.isArray(s.hearths)&&s.hearths.length===7 &&
      new Set(s.hearths.map(row=>row?.placeId)).size===7 &&
      s.hearths.every(row=>strings(row,['placeId','brief'])&&allowedPlaces.has(row.placeId))))
    && (s.dogs===undefined || (strings(s.dogs,['site','action','avoid'])&&sites.has(s.dogs.site)&&
      Number.isInteger(s.dogs.count)&&s.dogs.count>0))
    && (s.seedExplicit===undefined || typeof s.seedExplicit==='boolean')
    && strings(s,['format','formatLabel','story','seed','length'])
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
    && (s.epicBrief===undefined||validEpicBrief(s.epicBrief,s))
    && Array.isArray(s.paragraphs) && s.paragraphs.length === s.sections.length
    && s.paragraphs.every(paragraph => typeof paragraph === 'string')
    && Array.isArray(s.routes) && s.routes.length > 1
    && s.routes.every(route => strings(route, ['label','action','success','cost','setback'])
      && Array.isArray(route.sites) && route.sites.length > 0 && route.sites.every(site => sites.has(site)))
    && Array.isArray(s.clock) && s.clock.every(step => strings(step, ['trigger','consequence']));
}
