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
  commoner: {
    label: 'Civilperson',
    armorClass: 10,
    hitPoints: 4,
    speedFeet: 30,
    abilities: {str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10},
    actions: [
      {name: 'Improviserat redskap', type: 'melee', toHit: 2, reachFeet: 5, damage: '1d4', damageType: 'bludgeoning'},
    ],
    tactics: 'Undviker strid och söker skydd eller hjälp så fort det går.',
  },
  archer: {
    label: 'Bågskytt',
    armorClass: 13,
    hitPoints: 16,
    speedFeet: 30,
    abilities: {str: 10, dex: 16, con: 12, int: 10, wis: 13, cha: 10},
    actions: [
      {name: 'Kortbåge', type: 'ranged', toHit: 5, rangeFeet: [80, 320], damage: '1d6+3', damageType: 'piercing'},
      {name: 'Dolk', type: 'melee', toHit: 5, reachFeet: 5, damage: '1d4+3', damageType: 'piercing'},
    ],
    tactics: 'Håller avstånd, söker skydd och byter plats om någon kommer nära.',
  },
  brawler: {
    label: 'Kämpe',
    armorClass: 12,
    hitPoints: 22,
    speedFeet: 30,
    abilities: {str: 16, dex: 12, con: 14, int: 9, wis: 10, cha: 10},
    actions: [
      {name: 'Knytnäve', type: 'melee', toHit: 5, reachFeet: 5, damage: '1d6+3', damageType: 'bludgeoning'},
      {name: 'Tungt redskap', type: 'melee', toHit: 5, reachFeet: 5, damage: '1d8+3', damageType: 'bludgeoning'},
    ],
    tactics: 'Går nära och försöker pressa undan en motståndare i taget.',
  },
  veteran: {
    label: 'Veteran',
    armorClass: 16,
    hitPoints: 38,
    speedFeet: 30,
    abilities: {str: 16, dex: 12, con: 15, int: 10, wis: 12, cha: 11},
    actions: [
      {name: 'Långsvärd', type: 'melee', toHit: 5, reachFeet: 5, damage: '1d8+3', damageType: 'slashing'},
      {name: 'Armborst', type: 'ranged', toHit: 3, rangeFeet: [100, 400], damage: '1d8+1', damageType: 'piercing'},
    ],
    tactics: 'Håller formation, skyddar en svagare allierad och retirerar först när läget är ohållbart.',
  },
  leader: {
    label: 'Ledare',
    armorClass: 14,
    hitPoints: 22,
    speedFeet: 30,
    abilities: {str: 11, dex: 14, con: 12, int: 13, wis: 12, cha: 16},
    actions: [
      {name: 'Värja', type: 'melee', toHit: 4, reachFeet: 5, damage: '1d8+2', damageType: 'piercing'},
    ],
    tactics: 'Håller sig nära sina allierade, ger tydliga order och försöker få motståndaren att ge upp.',
  },
  scholar: {
    label: 'Lärd',
    armorClass: 11,
    hitPoints: 7,
    speedFeet: 30,
    abilities: {str: 8, dex: 12, con: 10, int: 16, wis: 14, cha: 12},
    actions: [
      {name: 'Dolk', type: 'melee', toHit: 3, reachFeet: 5, damage: '1d4+1', damageType: 'piercing'},
    ],
    tactics: 'Undviker närstrid och använder kunskap eller förhandling för att avsluta konflikten.',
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

function profilePoolFor(npc){
  const tags=new Set((npc.tags??[]).map(tag=>String(tag).toLocaleLowerCase('sv-SE')));
  const role=String(npc.profession??npc.roleLabel??'').toLocaleLowerCase('sv-SE');
  if(/vakt|väkt|bevak|soldat/.test(role)||['skydd','bevakning','strid'].some(tag=>tags.has(tag)))return ['guard','veteran','duelist','brawler'];
  if(['natur','vägvisare','transport','djurhållning'].some(tag=>tags.has(tag)))return ['scout','archer'];
  if(['förhandling','handel','inflytande','kontakter'].some(tag=>tags.has(tag)))return ['leader','duelist','commoner'];
  if(['kunskap','historia','hemligheter','läkekonst'].some(tag=>tags.has(tag)))return ['scholar','commoner'];
  if(['hantverk','metallarbete','logistik','matlagning','odling'].some(tag=>tags.has(tag)))return ['commoner','brawler'];
  return dnd5eProfileIds;
}

export function withDnd5eProfile(npc, profileId = 'auto', seed = npc.id) {
  if (profileId === 'auto') {
    const random = seededRandom('dnd5e:2024:' + seed);
    const candidates=profilePoolFor(npc);
    profileId = candidates[Math.floor(random() * candidates.length)];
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
