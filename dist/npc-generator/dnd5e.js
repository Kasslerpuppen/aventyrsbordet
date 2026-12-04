import {seededRandom} from './random.js';

const profiles = {
  guard: {
    label: 'Vakt',
    armorClass: 15,
    hitPoints: 13,
    speedFeet: 30,
    abilities: {str: 14, dex: 12, con: 12, int: 10, wis: 12, cha: 10},
    actions: [
      {name: 'Spjut', type: 'melee', toHit: 4, reachFeet: 5, damage: '1d6+2', damageType: 'piercing'},
    ],
    tactics: 'Håller en passage och ropar på hjälp om någon tar sig förbi.',
  },
  scout: {
    label: 'Spejare',
    armorClass: 14,
    hitPoints: 18,
    speedFeet: 30,
    abilities: {str: 10, dex: 16, con: 12, int: 11, wis: 14, cha: 10},
    actions: [
      {name: 'Kortbåge', type: 'ranged', toHit: 5, rangeFeet: [80, 320], damage: '1d6+3', damageType: 'piercing'},
      {name: 'Dolk', type: 'melee', toHit: 5, reachFeet: 5, damage: '1d4+3', damageType: 'piercing'},
    ],
    tactics: 'Byter position för att behålla sikt och lämnar striden om reträttvägen hotas.',
  },
  duelist: {
    label: 'Duellant',
    armorClass: 15,
    hitPoints: 27,
    speedFeet: 30,
    abilities: {str: 12, dex: 16, con: 14, int: 12, wis: 10, cha: 14},
    actions: [
      {name: 'Värja', type: 'melee', toHit: 5, reachFeet: 5, damage: '1d8+3', damageType: 'piercing'},
    ],
    tactics: 'Utmanar en motståndare i taget och erbjuder vapenvila om det egna målet går att uppnå ändå.',
  },
};

const presenceCues = [
  'Lägger fram sitt förslag lugnt och får de andra att stanna upp och lyssna.',
  'När samtalet spårar ur hittar personen en formulering som får alla att lyssna igen.',
  'Håller kvar uppmärksamheten även när rösten sänks.',
  'Svarar utan att tveka och lämnar plats för den andre att invända.',
  'När flera pratar samtidigt väntar personen en halv sekund och får sedan ordet.',
  'Möter blicken stadigt när något viktigt ska sägas.',
];

export const dnd5eProfileIds = Object.freeze(Object.keys(profiles));

export function withDnd5eProfile(npc, profileId = 'auto', seed = npc.id) {
  if (profileId === 'auto') {
    const random = seededRandom('dnd5e:2024:' + seed);
    profileId = dnd5eProfileIds[Math.floor(random() * dnd5eProfileIds.length)];
  }
  if (!Object.hasOwn(profiles, profileId)) {
    throw new RangeError('Okänd 5e-profil: ' + profileId);
  }
  const statBlock = structuredClone(profiles[profileId]);
  statBlock.initiativeModifier = Math.floor((statBlock.abilities.dex - 10) / 2);
  const rules = {system: 'dnd5e', edition: '2024', profileId, statBlock};
  if (statBlock.abilities.cha >= 14) {
    const random = seededRandom('dnd5e:2024:presence:' + seed);
    rules.presence = presenceCues[Math.floor(random() * presenceCues.length)];
  }
  return {...npc, rules};
}
