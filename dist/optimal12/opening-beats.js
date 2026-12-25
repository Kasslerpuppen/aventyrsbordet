import {fillScene} from './scene-fields.js';

export const openingBeats = {
  hot: 'Vad spelarna får veta om hotet',
  källa: 'Hur spelarna får veta det',
  oförrätt: 'Vad som antyder den äldre oförrätten',
  tidsläge: 'Vad som kan förändras snart',
  handlingsutrymme: 'Vad spelarna kan göra direkt',
};

export function composeOpening(seed, card, beats) {
  const opening = fillScene(seed, {
    ...card,
    fields: Object.fromEntries(
      ['källa', 'hot', 'tidsläge', 'oförrätt', 'handlingsutrymme'].map(id =>
        [id, beats[id].map(part => part.text).join(' ')]),
    ),
  });
  return {...opening, beats};
}


export function meetingOnTheWay(place, person) {
  return `Ni står ${place}. ${person} möter er på vägen.`;
}

export function visibleWay(way) {
  return `Ni kan gå ner längs ${way}.`;
}
