import {causeFamilyId} from './causes.js';
// Editorial contracts: an available graph alone does not make a type playable.
// Defense requires an advancing threat to a position, route or protected group.
// Travel needs an actual terrain/facility survey, rather than a walk to a meeting.
const supported={
  water:['Mysterium','Kupp','Räddning','Expedition','Förhandling'],
  bell:['Mysterium','Kupp','Räddning','Expedition','Försvar','Förhandling'],
  bridge:['Mysterium','Kupp','Räddning','Expedition','Förhandling'],
  grain:['Mysterium','Kupp','Räddning','Förhandling'],
  waymarks:['Mysterium','Kupp','Räddning','Expedition','Förhandling'],
  guardian:['Mysterium','Kupp','Räddning','Expedition','Förhandling'],
  owlbear:['Mysterium','Kupp','Räddning','Expedition','Försvar','Förhandling'],
  records:['Mysterium','Kupp','Räddning','Förhandling'],
  rust:['Mysterium','Kupp','Räddning','Expedition','Försvar','Förhandling'],
  impostor:['Mysterium','Kupp','Räddning','Förhandling'],
  fire:['Räddning','Försvar'],
  treaty:['Mysterium','Kupp','Räddning','Förhandling'],
  'border-alarm':['Mysterium','Kupp','Räddning','Förhandling'],
  'missing-witness':['Mysterium','Kupp','Räddning','Förhandling'],
  'unstable-excavation':['Mysterium','Kupp','Räddning','Expedition','Förhandling'],
  'stranded-convoy':['Mysterium','Kupp','Räddning','Expedition','Förhandling']
};
export const supportedTypes=causeId=>supported[causeFamilyId(causeId)]??[];
export const supportsType=(causeId,type)=>supportedTypes(causeId).includes(type);
export function typeSupportHint(causeId){return 'Den här grundsituationen kan spelas som '+supportedTypes(causeId).join(', ')+'.';}
