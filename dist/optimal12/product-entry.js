import {generateNPC, professionNames, placeProfessions} from '../npc-generator/index.js';
import {realmSettings, scenarioRealms} from '../adventure-realms.js';
import {contract, generator, validScenario} from '../scenario-contract.js';
import {invariant, picker} from '../optimal02/world.js';
import {composeOpening} from './opening-beats.js';
import {fillScene} from './scene-fields.js';
import heirsV2 from './content/de-sista-arvtagarna-v2.js';
import fredensFange from './content/fredens-fange-v1.js';
import fredensFangeCulture from './content/fredens-fange-kultur-v1.js';
import debtStory from './content/1000-ar-av-skuld-v1.js';
import horizonStory from './content/bortom-sista-horisonten-v1.js';
import {compileFunctionStory} from './function-story.js';
import {activeOptimal12Ids} from '../optimal-catalog.js';

const library = Object.freeze({[heirsV2.id]: heirsV2,[fredensFange.id]:fredensFange,[fredensFangeCulture.id]:fredensFangeCulture,[debtStory.id]:debtStory,[horizonStory.id]:horizonStory});
const prefix = 'optimal-';
const slug = /^[a-z0-9-]+$/;
const encodedSeed = /^[a-z0-9_-]+$/i;
export const optimal12Edition = '1.2.1';
export const archivedOptimal12Stories = [heirsV2,fredensFange,fredensFangeCulture,debtStory,horizonStory].map(story => ({
  id: prefix + story.id, key: story.id, title: story.title, format: 'optimal',
  realms: Object.keys(story.riken), edition: optimal12Edition,
  causes: Object.entries(story.paket).map(([id,pack])=>[id.toLowerCase(),pack.funktioner ? id+' · '+pack.titel : id]),
}));
export const optimal12Stories = Object.freeze(archivedOptimal12Stories.filter(story=>activeOptimal12Ids.includes(story.id)));
export const optimal12Axes = {cause: 'Orsak', realm: 'Rike'};

const specified = x => x != null && x !== '' && x !== 'Slumpa';
const stableSeed = raw => encodedSeed.test(raw) && raw.length <= 60 ? raw :
  Array.from(raw).reduce((h, c) => Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0, 2166136261).toString(36);
const functionsFor = (data,cause) => {
  const all=Object.keys(data?.functionValues ?? {});
  const scoped=data?.functionAxesByCause?.[cause];
  return Array.isArray(scoped) ? scoped.filter(key=>all.includes(key)) : all;
};
const encode = selection => {
  const {story,revision,seed,cause,realm}=selection;
  return ['O12',story,revision,seed,cause,realm,...functionsFor(library[story],cause).map(key=>selection[key])].join('~');
};
const axesFor = (data,cause) => [...Object.keys(optimal12Axes),...functionsFor(data,cause)];
const revisionOf = s => s.reproducerbarhet.innehallsversion;

function decode(code) {
  const [tag, story, revision, seed, cause, realm, ...functions] = code.split('~');
  const data = Object.hasOwn(library, story) ? library[story] : null;
  invariant(tag?.toUpperCase() === 'O12' && data && revision === revisionOf(data)
    && typeof seed === 'string' && encodedSeed.test(seed) && seed.length <= 60 && Object.hasOwn(data.paket, cause) && Object.hasOwn(data.riken, realm),
  'Ogiltig eller inkompatibel Optimal 1.2-kod.');
  const axes = functionsFor(data,cause);
  invariant(functions.length===axes.length && axes.every((key,index)=>
    Object.hasOwn(data.functionValues[key],functions[index])), 'Ogiltiga funktionsvärden i Optimal-koden.');
  return {story, revision, seed, cause, realm,
    ...Object.fromEntries(functions.map((value,index)=>[axes[index],value]))};
}

function select(data, options) {
  const seed = stableSeed(String(options.seed || globalThis.crypto.randomUUID()).trim());
  const cause = specified(options.cause) ? String(options.cause).toUpperCase() : picker(seed + '|cause')(Object.keys(data.paket));
  const realm = specified(options.realm) ? options.realm : picker(seed + '|realm')(Object.keys(data.riken));
  const functions = Object.fromEntries(functionsFor(data,cause).map(key=>[key,
    specified(options[key]) ? options[key] : picker(seed + '|' + key)(Object.keys(data.functionValues[key]))]));
  return decode(encode({story:data.id, revision:revisionOf(data), seed, cause, realm,...functions}));
}

export function rerollOptimal12(code, axis, requested) {
  const original = decode(code);
  const data = library[original.story];
  invariant(axesFor(data,original.cause).includes(axis), 'Okänd omvalsaxel för Optimal 1.2.');
  const values = Object.keys(axis === 'cause' ? data.paket : axis === 'realm' ? data.riken : data.functionValues[axis]);
  const value = requested ?? values[(values.indexOf(original[axis]) + 1) % values.length];
  if(axis==='cause' && data.functionAxesByCause){
    const cause=String(value).toUpperCase();
    const retained=functionsFor(data,original.cause).filter(key=>functionsFor(data,cause).includes(key));
    return encode(select(data,{seed:original.seed,realm:original.realm,cause,
      ...Object.fromEntries(retained.map(key=>[key,original[key]]))}));
  }
  return encode(decode(encode({...original, [axis]:axis === 'cause' ? String(value).toUpperCase() : value})));
}

export function rerollOptimal12WithLocks(code, seed, locked = []) {
  const original = decode(code);
  const data=library[original.story];
  invariant(Array.isArray(locked) && locked.every(axis => axesFor(data,original.cause).includes(axis)), 'Okänt lås för Optimal 1.2.');
  const stable=stableSeed(String(seed).trim());
  const cause=locked.includes('cause')?original.cause:picker(stable+'|cause')(Object.keys(data.paket));
  const active=new Set(functionsFor(data,cause));
  const preserved=locked.filter(axis=>active.has(axis));
  return encode(select(data, {seed, cause,
    ...Object.fromEntries(locked.filter(axis=>axis==='realm').map(axis=>[axis,original[axis]])),
    ...Object.fromEntries(preserved.map(axis=>[axis,original[axis]]))}));
}

function realizeFunctionValues(data, selection) {
  if(data.threadLabels){
    const {functionValues,paket,opening,threadLabels:allThreadLabels,threadLabelsByCause,functionAxesByCause,cellVariants,closing,...story}=data;
    const fixed=paket[selection.cause];
    const activeAxes=functionsFor(data,selection.cause);
    const activeLabels=Object.fromEntries(activeAxes.map(key=>[key,threadLabelsByCause?.[selection.cause]?.[key]??allThreadLabels[key]]));
    let cell=cellVariants?.[selection.cause];
    for (const axis of activeAxes) cell=cell?.[selection[axis]];
    invariant(!cellVariants || cell, 'Saknar innehållscell för vald orsak och axelkombination.');
    const funktioner=structuredClone(cell?.functions ?? Object.fromEntries(activeAxes.map(key=>[key,functionValues[key][selection[key]]])));
    const selectedOpening=structuredClone(cell?.opening ?? opening);
    const outcomes={};
    const seedPlot=cell?.seedPlots?.length ? picker(selection.seed+'|plot|'+data.id+'|'+selection.cause+'|'+selection.variant)(cell.seedPlots) : null;
    if(data.id===fredensFangeCulture.id) invariant(seedPlot?.openingRead&&seedPlot.openingChoice&&seedPlot.openingGoal&&seedPlot.backgroundGoal&&seedPlot.backgroundParts?.length===3, 'Kulturrikescellen saknar fullständig seedrealisation.');
    if(seedPlot){
      selectedOpening.read=seedPlot.openingRead;
      selectedOpening.choice=seedPlot.openingChoice;
      selectedOpening.goal=seedPlot.openingGoal;
      const firstAction=selectedOpening.actions?.[0];
      invariant(firstAction, 'Kulturrikescellen saknar första öppningshandling.');
      Object.assign(firstAction,seedPlot.openingAction);
    }
    for (const field of Object.values(funktioner)) {
      for (const [key,value] of Object.entries(field.utfall ?? {})) {
        invariant(['hot','utanIngripande','avgorande','efterspel'].includes(key), 'Ogiltig utfallsbindning: ' + key);
        outcomes[key]=outcomes[key] ? outcomes[key]+'\n\n'+value : value;
      }
    }
    return compileFunctionStory({...story,opening:selectedOpening,threadLabels:activeLabels,situations:{
      [selection.cause]:{...closing,...fixed,...cell?.package,...(seedPlot?{backgroundParts:seedPlot.backgroundParts,mal:seedPlot.backgroundGoal,openingRead:seedPlot.openingRead,openingChoice:seedPlot.openingChoice}:{}),...outcomes,funktioner},
    }});
  }
  const {functionValues,realizeEvidence,paket,avgorande,efterspel,...story} = data;
  const fixed = paket[selection.cause];
  const vantan = functionValues.vantan[selection.vantan];
  const insikt = realizeEvidence(functionValues.insikt[selection.insikt],fixed);
  return compileFunctionStory({...story,situations:{
    [selection.cause]:{titel:fixed.titel,orsak:fixed.orsak,hot:vantan.hot,avgorande,efterspel, funktioner:{vantan,insikt}},
  }});
}

function bindContent(data, profile) {
  return value => {
    if (value == null) return '';
    if (typeof value !== 'string') {
      invariant(value?.ref && Object.hasOwn(data.falt, value.ref), 'Okänt innehållsfält.');
      value = data.falt[value.ref];
    }
    const text = value.replace(/\[\[([\p{L}]+)\]\]/gu, (_, key) => {
      invariant(typeof profile[key] === 'string', 'Okänt rikesfält: ' + key);
      return profile[key];
    });
    invariant(!text.includes('[['), 'Obundet innehållsfält.');
    return text;
  };
}

function bindNestedMetadata(value, bind) {
  if (typeof value === 'string') return bind(value);
  if (Array.isArray(value)) return value.map(item=>bindNestedMetadata(item,bind));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,bindNestedMetadata(item,bind)]));
  return value;
}

function makeCast(data, selection, makeId) {
  const profile = realmSettings[selection.realm];
  const excluded = [];
  const usesProjectProfessions = data.id === debtStory.id;
  const projectRoles = new Map([
    ['syndikatets förhandlare', {profession:'handelsombud'}],
    ['syndikatets räknare', {profession:'handelsombud'}],
    ['hamnlagets företrädare', {professionId:'lastare'}],
    ['småhandelns ombud', {professionId:'handlare'}],
    ['kunglig kassör', {profession:'arkivarie'}],
    ['kronans kassör', {profession:'arkivarie'}],
    ['kunglig bokförare', {profession:'arkivarie'}],
    ['kunglig räkenskapsförare', {profession:'arkivarie'}],
    ['kunglig tullbokförare', {profession:'arkivarie'}],
    ['kunglig hamnmästare', {professionId:'smed'}],
    ['beslagsofficer', {professionId:'magasinsvakt'}],
    ['kunglig beslagsofficer', {professionId:'magasinsvakt'}],
  ]);
  return Object.entries(data.personer).map(([slot, person]) => {
    invariant(slug.test(slot) && person.kind === 'person', 'Ogiltig personslot.');
    const mapped=usesProjectProfessions ? projectRoles.get(person.roll.toLocaleLowerCase('sv-SE')) : null;
    invariant(!usesProjectProfessions || mapped, 'Saknar yrkesprofil för berättelserollen: ' + person.roll);
    const placeProfile=mapped?.professionId && placeProfessions.find(item=>item.id===mapped.professionId);
    invariant(!usesProjectProfessions || (mapped.professionId ? placeProfile : professionNames.includes(mapped.profession)), 'Saknar projektprofil för berättelserollen: ' + person.roll);
    const catalog=placeProfile ? placeProfessions : undefined;
    const npc = generateNPC({
      id: makeId(), seed: selection.seed + '|' + selection.realm + '|' + slot,
      nameStyle: profile.nameStyle, ancestry: profile.ancestry, excludeNames: excluded,
      ...(usesProjectProfessions ? (catalog ? {catalog} : {}) : {
        catalog: [{id: slot, name: person.roll, goal: person.mal ?? 'hjälpa sällskapet genom kvällen', tags: ['commoner'], secrets: [person.krav]}],
        professionId: slot,
      }), ...(mapped ?? {}), line: person.krav,
    });
    excluded.push(npc.name);
    return {slot, ...npc, generatedRole: person.roll, notes: person.krav};
  });
}

function compileScenes(data, pack, selection, bind, places, makeId) {
  const {scen:openingId,ordning,readAloud,...openingFields} = pack.oppning;
  const rest = (pack.scener ?? Object.keys(data.scener)).filter(id => id !== openingId);
  const labels = {'gm-situation':'Spelledarstöd', clues:'Ledtrådar', quest:'Uppdrag', stakes:'Insats'};
  return [openingId, ...rest].map(id => {
    const node = data.scener[id], isOpening = id === openingId;
    const personIds = pack.scenpersoner?.[id] ?? node?.personer;
    invariant(node && places[node.plats] && personIds.every(key => Object.hasOwn(data.personer,key)), 'Bruten scenreferens.');
    const kind = isOpening ? 'opening' : (node.kind ?? 'scene');
    const pieces = isOpening ? Object.fromEntries(Object.entries(openingFields)
      .map(([key,value])=>[key,[{text: bind(value)}]])) : null;
    const prose = isOpening ? (readAloud ? bind(readAloud) : ordning ? ordning.map(key=>bind(openingFields[key])).filter(Boolean).join(' ') :
      composeOpening(selection.seed,{id},pieces).read) :
      (node.readRef ? bind({ref:node.readRef}) :
        fillScene(selection.seed,{id,fields:{plats:bind({ref:node.faltRef}),läge:bind(pack.platslage[id])}}).read);
    const situation = bind(pack.spelstod[id] ?? "");
    const actions = pack.scenhandlingar[id].map(key => {
      const a = data.handlingar[key];
      invariant(a, 'Okänt handlingskort: ' + key);
      return {id:key,label:bind(a.label),conditionText:bind(a.villkor),
        routes:Array.isArray(a.routes) && a.routes.length
          ? a.routes.map((route,index)=>({id:key+'-vag-'+index,approach:bind(route.approach),description:bind(route.description)}))
          : [{id:key+'-vag',approach:bind(a.via),description:bind(a.stöd)}],
        success:bind(a.framgång),failure:bind(a.bakslag)};
    });
    const clues = node.cluesRef ? bind({ref:node.cluesRef}) : '';
    const support = {'gm-situation':situation, clues, ...(isOpening ? {quest:bind(pack.mal),stakes:bind(pack.utanIngripande)} : {})};
    const fields = Object.entries(support).filter(([,text])=>text).map(([key,text])=>({id:key,label:labels[key],text}));
    const afterplays = node.afterplays ? pack.efterspel.map(({villkor,fojld},i)=>({
      id:'efterspel-'+i, title:bind(villkor), conditionText:bind(villkor), guidanceText:bind(pack.avgorande), consequencesText:bind(fojld),
    })) : [];
    return {id:makeId(),key:id,role:kind,kind,title:places[node.plats].name,plats:places[node.plats],
      personIds,'läs högt':prose,situation,fields,actions,afterplays,
      handling:actions.map(a=>a.label).join('\n'),framgang:actions.map(a=>a.success).join('\n'),
      misslyckande:actions.map(a=>a.failure).join('\n')};
  });
}

export function generateOptimal12(options = {}, {makeId = () => globalThis.crypto.randomUUID(), now = () => new Date().toISOString(), makePlace} = {}) {
  const raw = String(options.seed ?? '').trim();
  const requested = String(options.story ?? heirsV2.id).replace(/^optimal-/, '');
  const selection = /^O12~/i.test(raw) ? decode(raw) : select(library[requested] ?? heirsV2, options);
  invariant(!specified(options.story) || requested === selection.story, 'Koden tillhör en annan grundhistoria.');
  invariant(!specified(options.realm) || options.realm === selection.realm, 'Koden tillhör ett annat rike.');
  invariant(!specified(options.cause) || String(options.cause).toUpperCase() === selection.cause, 'Koden tillhör en annan orsak.');
  const registered = library[selection.story];
  const data = registered.functionValues ? realizeFunctionValues(registered,selection) : registered;
  const realmSource = data.riken[selection.realm], pack = data.paket[selection.cause], code = encode(selection), storyTitle=pack.titel??data.title;
  const realmName = data.randomNames ? makePlace?.({profile:{nameKind:'Ort',description:'Rikets namngivna område',setting:realmSettings[selection.realm].setting},nameStyle:realmSettings[selection.realm].nameStyle,seed:selection.seed+'|'+selection.realm+'|realm-name'}).name : null;
  const realm = {...realmSource,...(realmName?{namn:realmName}:{})};
  const bind = bindContent(data,realm);
  const scope = pack.funktioner ? pack.scener.map(key=>data.scener[key]) : null;
  const placeSlots = scope && new Set(scope.map(scene=>scene.plats));
  const personSlots = scope && new Set(scope.flatMap(scene=>scene.personer));
  const placesByKey = Object.fromEntries(Object.entries(data.platser).filter(([key])=>!placeSlots || placeSlots.has(key)).map(([key, p]) => {
    const requirementText=bind(p.krav);
    const description=data.id===debtStory.id ? bind(p.description ?? '') : bind(p.description ?? requirementText);
    const use=bind(p.use ?? p.placeOrder?.storyUse ?? description);
    const placeOrder=p.placeOrder?{...p.placeOrder,slot:p.placeOrder.slot??key,description,use,requirements:p.placeOrder.requirements??(requirementText?[requirementText]:[])}:undefined;
    const generated=data.randomNames ? makePlace?.({slot:key,profile:{nameKind:'Ort',description,use,setting:realmSettings[selection.realm].setting,placeOrder},nameStyle:realmSettings[selection.realm].nameStyle,seed:selection.seed+'|'+selection.realm+'|place|'+key}) : null;
    invariant(!data.randomNames || makePlace, 'Innehållsmodulen kräver produktens platsgenerator.');
    return [key,{id:makeId(),slot:key,name:generated?.name??bind(p.namn ?? realmSource[p.namnfalt]),type:generated?.type??p.type??'site',description:generated?.description??description,use:generated?.use??use,locationDescription:generated?.locationDescription??'',exteriorDescription:generated?.exteriorDescription??'',interiorDescription:generated?.interiorDescription??'',descriptionDimensions:generated?.descriptionDimensions??[],kind:'Äventyrsplats',rikeId:selection.realm,setting:realmSettings[selection.realm].setting,size:1,generator:data.randomNames?'Optimal 1.2 + platsgenerator':'Optimal 1.2',placeContext:generated?.placeContext??{type:'site',setting:realmSettings[selection.realm].setting},...(generated?.subplaces?.length?{subplaces:generated.subplaces}:{}),...(generated?.businesses?.length?{businesses:generated.businesses}:{}),...(generated?.staff?.length?{staff:generated.staff}:{})}];
  }));
  const peopleRaw = personSlots ? Object.fromEntries(Object.entries(data.personer).filter(([key])=>personSlots.has(key))) : data.personer;
  const people = Object.fromEntries(Object.entries(peopleRaw).map(([key,value])=>[key,bindNestedMetadata(value,bind)]));
  const places = Object.values(placesByKey), npcs = makeCast({...data,personer:people},selection,makeId);
  const expert = npcs.find(n=>n.slot==='expert') ?? npcs[0];
  const scener = compileScenes(data,pack,selection,bind,placesByKey,makeId), opening = scener[0];
  const [hot,mal,orsak,belagg,avgorande,utanIngripande] =
    ['hot','mal','orsak','belagg','avgorande','utanIngripande'].map(key=>bind(pack[key]));
  const threadBackground = Object.values(pack.funktioner ?? {}).map(value =>
    [value.funktion, value.värde, value.signal ? bind(value.signal) : ''].filter(Boolean).join(': '));
  const background = Array.isArray(pack.backgroundParts) && pack.backgroundParts.length
    ? pack.backgroundParts.map(bind)
    : threadBackground.length ? [bind({ref:'historia'}), ...threadBackground, mal] : [bind({ref:'historia'}), hot, mal];
  const names = Object.fromEntries(npcs.map(n=>[n.slot,n.name]));
  const items = data.bindningar.filter(entry=>entry.typ==='item').map(item=>({
    id:makeId(),slot:item.id,name:bind(item.name),kind:'story',
    appearance:bind(item.appearance),limits:bind(item.krav),owner:item.owner,
  }));
  const cast = npcs.map(n=>({key:n.slot,label:n.generatedRole,npcId:n.id,need:n.goal,tags:n.tags}));
  const scenario = {
    schema:{...contract}, generator:{...generator,format:'optimal',dependencies:{...generator.dependencies,text:'Optimal '+optimal12Edition,placeOrder:'place-order/1.2.0'}},
    grundhistoria:{id:prefix+data.id,namn:storyTitle},rike:{id:selection.realm,namn:scenarioRealms[selection.realm].label},
    bakgrund:{titel:storyTitle,delar:background.map((text,i)=>({id:'part-'+i,text})),fakta:{
      person:{id:expert.slot,generatorId:expert.id,namn:expert.name,roll:expert.generatedRole},
      kris:hot,orsak,bevis:belagg,utvag:avgorande}},
    öppning:{plats:opening.plats,'läs högt':opening['läs högt'],uppdrag:mal},
    misslyckande:utanIngripande,scener,spelstod:[belagg,...data.tidsforlopp.map(s=>bind(s.villkor))].join('\n\n'),
    slutmal:{mal,beloning:'',fortsattning:bind(pack.efterspel[0]?.fojld ?? '')},
  };
  const bindings = {...Object.fromEntries(npcs.map(n=>[n.slot,n.id])),
    ...Object.fromEntries(Object.entries(placesByKey).map(([key,p])=>[key,p.id])),...Object.fromEntries(items.map(item=>[item.slot,item.id]))};
  const meta = {schema:'aventyrsbordet.optimal.meta/1.2.1',code,story:data.id,selection,variant:pack.titel,edition:{version:optimal12Edition},
    bindings,names,...(registered.functionValues?{functionAxes:functionsFor(registered,selection.cause),functionLabels:Object.fromEntries(functionsFor(registered,selection.cause).map(key=>[key,registered.threadLabels[key]]))}:{}),world:{items},literary:{scenes:scener.map(s=>({sceneId:s.id,slot:s.role,refs:data.scener[s.key].itemRefs??[]}))},
    source:{schema:data.schema,revision:selection.revision,fields:realm,vagar:data.vagar,
      ...(pack.funktioner?{funktioner:Object.fromEntries(Object.entries(pack.funktioner).map(([id,value])=>[id,
        Object.fromEntries(Object.entries(value).map(([key,text])=>[key,bindNestedMetadata(text,bind)]))]))}:{})}};
  const adventure = {
    id:makeId(),title:data.title,theme:'optimal',terrain:scenario.rike.namn,hook:bind(pack.hook ?? opening['läs högt']),
    secret:orsak,stakes:utanIngripande,createdAt:now(),cast,
    scenes:scener.map(s=>({id:s.id,key:s.key,kind:s.kind,title:s.title,read:s['läs högt'],text:s.handling,
      placeId:s.plats.id,npcSlots:s.personIds,clue:s.fields.find(f=>f.id==='clues')?.text??'',challenge:s.situation})),
    scenario,generatedScenario:{engine:generator.id,version:20,contract:contract.version,format:'optimal',story:scenario.grundhistoria.id,
      realm:selection.realm,seed:code,seedExplicit:!!raw,optimal:meta},
  };
  invariant(validScenario(adventure,new Set(places.map(p=>p.id))), 'Produktformatet avvisade Optimal 1.2.');
  return {adventure,npcs,places,items};
}
