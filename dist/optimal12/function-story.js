import {invariant} from '../optimal02/world.js';

export const storyFunctions = Object.freeze({
  vantan: 'Väntan ändrar vilka vägar som är öppna',
  insikt: 'Förståelse öppnar en ny handlingsväg',
});

const openingOrder = ['utgångsläge', 'förändring', 'tidsval', 'spår', 'val'];

export function compileFunctionStory({situations, opening, threadLabels, ...story}) {
  const labels = threadLabels ?? storyFunctions;
  const functionIds = Object.keys(labels);
  const scener = {start:opening.scene};
  const platser = {[opening.scene.plats]:opening.place};
  const personer = {...story.personer,...opening.people};
  const handlingar = {};
  const openingActions = opening.actions ?? [{id:opening.actionId,action:opening.action}];
  const openingActionIds = openingActions.map((entry,index) => {
    const id = entry.id ?? `${opening.actionId}-${index}`;
    handlingar[id] = entry.action ?? entry;
    return id;
  });
  const falt = {...story.falt};
  const paket = {};
  for (const [cause, situation] of Object.entries(situations)) {
    const {titel, orsak, hot, avgorande, efterspel, funktioner} = situation;
    const afterplays = Array.isArray(efterspel) ? efterspel : efterspel ? [{villkor:'Om trådens villkor uppfylls',fojld:efterspel}] : [];
    const vantan = funktioner[Object.keys(funktioner)[0]];
    const insikt = funktioner[Object.keys(funktioner)[1]];
    const ids = ['start'];
    const scenhandlingar = {start:openingActionIds};
    const platslage = {};
    const consequence = situation.utanIngripande ?? vantan?.utfall?.utanIngripande;
    const spelstod = {start:situation.openingSupport ?? ''};
    const multiScene = story.schema === 'optimal-12-function-story/4';
    for (const key of functionIds) {
      const field = funktioner[key];
      if (!multiScene) {
        invariant(field?.scen && field.plats && field.person && field.handling, 'Ofullständig realisering: ' + key);
        const id = cause.toLowerCase() + '-' + key;
        ids.push(id);
        falt[id] = field.scen.upplasning;
        platser[id] = field.plats;
        personer[id] = field.person;
        scener[id] = {plats:id,faltRef:id,personer:[id]};
        platslage[id] = '';
        spelstod[id] = field.scen.stod;
        handlingar[id] = field.handling;
        scenhandlingar[id] = [id];
      } else {
        const blocks = field?.scenes;
        invariant(Array.isArray(blocks) && blocks.length >= 2, 'En tråd måste realisera minst två spelplatser: ' + key);
        for (const [index, block] of blocks.entries()) {
          invariant(block?.place && (block.person || (Array.isArray(block.people) && block.people.length)) && block.read && (block.action || (Array.isArray(block.actions) && block.actions.length)), 'Ofullständig spelplats: ' + key);
          const id = cause.toLowerCase() + '-' + key.toLowerCase() + '-' + index;
          const placeId = id + '-place';
          ids.push(id);
          falt[id] = block.read;
          platser[placeId] = typeof block.place === 'string' ? {krav:block.place} : {...block.place};
          const scenePeople = Array.isArray(block.people) ? block.people : [block.person];
          const personIds = scenePeople.map((entry,personIndex) => {
            if (typeof entry === 'string' && Array.isArray(block.people)) {
              invariant(personer[entry], 'Okänd personslot i spelplats: ' + entry);
              return entry;
            }
            const personId = typeof entry === 'object' && entry?.slot ? entry.slot : `${id}-person-${personIndex}`;
            const person = typeof entry === 'string' ? entry : entry.person ?? entry;
            personer[personId] = typeof person === 'string'
              ? {kind:'person',roll:person,krav:block.support ?? ''} : person;
            return personId;
          });
          invariant(personIds.length > 0, 'En spelplats kräver minst en personslot: ' + id);
          scener[id] = {plats:placeId,readRef:id,personer:personIds,
            afterplays:block.ending ?? (index===blocks.length-1),...(block.ending?{kind:'ending'}:{})};
          platslage[id] = '';
          spelstod[id] = block.support ?? '';
          const sceneActions = block.actions ?? [block.action];
          const actionIds = sceneActions.map((action, actionIndex) => {
            const actionId = id + '-action-' + actionIndex;
            handlingar[actionId] = action;
            return actionId;
          });
          scenhandlingar[id] = actionIds;
        }
      }
    }
    const values = threadLabels ? {
      utgångsläge:situation.openingRead ?? opening.read,
      händelse:situation.signal,
      ...Object.fromEntries(functionIds.map(key=>[key,funktioner[key].signal])),
      val:situation.openingChoice ?? opening.choice,
    } : {
      utgångsläge:opening.read,
      förändring:vantan.signal,
      tidsval:vantan.tidsval,
      spår:insikt.signal,
      val:opening.choice,
    };
    paket[cause] = {
      titel,orsak,hot,hook:situation.hook,mal:situation.mal ?? opening.goal,avgorande,efterspel:afterplays,
      ...(Array.isArray(situation.backgroundParts)?{backgroundParts:[...situation.backgroundParts]}:{}),
      scener:ids,platslage,spelstod,scenhandlingar,
      oppning:{scen:'start',ordning:threadLabels ? Object.keys(values) : openingOrder,...values,
        ...(opening.readAloud ? {readAloud:opening.readAloud} : {})},
      belagg:situation.belagg ?? insikt?.belagg,utanIngripande:consequence,
      funktioner:Object.fromEntries(functionIds.map((key,index)=>{
        const field=funktioner[key];
        if (!multiScene) return [key,{funktion:labels[key],...(field.titel?{värde:field.titel}:{}),signal:field.signal,
          villkor:field.handling.villkor,handlingsvag:field.handling.label,scen:ids[index+1]}];
        const preceding=functionIds.slice(0,index).reduce((n,k)=>n+funktioner[k].scenes.length,0);
        const firstAction=field.scenes[0].action ?? field.scenes[0].actions?.[0];
        return [key,{funktion:labels[key],...(field.titel?{värde:field.titel}:{}),signal:field.signal,
          villkor:firstAction?.villkor,handlingsvag:firstAction?.label,
          scener:ids.slice(1+preceding,1+preceding+field.scenes.length)}];
      })),
    };
  }
  return {...story,scener,platser,personer,handlingar,falt,paket};
}
