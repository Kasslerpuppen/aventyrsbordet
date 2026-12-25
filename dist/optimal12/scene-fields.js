import {picker} from '../optimal02/world.js';

export function fillScene(seed, scene) {
  const fields = Object.fromEntries(Object.entries(scene.fields).map(([id, value]) => [
    id, Array.isArray(value) ? picker(seed + '|' + scene.id + '|' + id)(value) : value,
  ]));
  const read = Object.values(fields).filter(Boolean).join(' ');
  return {...scene, fields, read};
}

export const route = (kontakt, stöd) => ({kontakt, stöd});
export const action = (avsikt, tillvägagångssätt, vidFramgång, vidMotgång) => ({
  avsikt, tillvägagångssätt, vidFramgång, vidMotgång,
});

export function fillActions(actions) {
  return actions.map(fields => ({
    fields,
    label: fields.avsikt,
    routes: fields.tillvägagångssätt.map(({kontakt, stöd}) => ({approach: kontakt, description: stöd})),
    success: fields.vidFramgång,
    failure: fields.vidMotgång,
  }));
}

// One account serves any scene in which the characters can question the brother.
export function brotherTestimony(father) {
  return `”Jag såg ${father} rida före oss. Han lovade att komma tillbaka med hjälp. När vi drog oss undan stod fienden redan i leden. Jag hörde aldrig vad de hade lovat honom.”`;
}

export function fathersConfession() {
  return '”De hade min dotter. Jag gav dem reträttleden för att få henne tillbaka.”';
}

export const missedWarning = 'De gårdar budet inte når kan fortfarande varnas på plats.';
