import {withDefaultResourceName} from './resource-names.js';
// D&D 5e (2024), SRD 5.2.1 character options. Keep rules data separate from UI.
export const CHARACTER_RULES_VERSION='dnd-2024-character-rules-v9';
export const proficiencyBonusForLevel=level=>{const value=Number(level);if(!Number.isInteger(value)||value<1||value>20)throw Error('Nivån måste vara ett heltal mellan 1 och 20.');return 2+Math.floor((value-1)/4);};
export const SRD_SPECIES=[
  {id:'dragonborn',label:'Drakfödd (Dragonborn)',speed:30},{id:'dwarf',label:'Dvärg (Dwarf)',speed:30},
  {id:'elf',label:'Alv (Elf)',speed:30},{id:'gnome',label:'Gnom (Gnome)',speed:30},
  {id:'goliath',label:'Goliat (Goliath)',speed:35},{id:'halfling',label:'Halvling (Halfling)',speed:30},
  {id:'human',label:'Människa (Human)',speed:30},{id:'orc',label:'Orch (Orc)',speed:30},
  {id:'tiefling',label:'Tiefling',speed:30}
];
// Legacy PHB 2024 summaries remain available for saved-note migration. New
// characters use the structured species-choice module instead.
const speciesTraitNotes={
  aasimar:'Mörkerseende 18 m. Celestial Resistance: resistens mot nekrotisk och radiant skada. Healing Hands. Light Bearer: kantrippen Light. Celestial Revelation från nivå 3; välj form när den aktiveras.',
  dragonborn:'Draconic Ancestry: välj draktyp och skadetyp. Breath Weapon: kon 4,5 m eller linje 9 m; antal användningar lika med träningsbonusen, skada 1d10 (ökar på nivå 5, 11 och 17). Damage Resistance mot din draktyp. Mörkerseende 18 m. Draconic Flight från nivå 5, en gång per lång vila.',
  dwarf:'Mörkerseende 36 m. Dwarven Resilience: fördel på räddningsslag mot tillståndet Poisoned och resistens mot giftskada. Dwarven Toughness: +1 max-HP per nivå. Stonecunning: tremorsense 18 m när du står på sten, i 10 minuter; användningar lika med träningsbonusen per lång vila.',
  elf:'Mörkerseende 18 m. Fey Ancestry: fördel på räddningsslag för att undvika eller avsluta Charmed. Keen Senses: välj träning i Insight, Perception eller Survival. Trance. Elven Lineage (Drow, High Elf eller Wood Elf) ger ytterligare egenskaper och besvärjelser.',
  gnome:'Mörkerseende 18 m. Gnomish Cunning: fördel på Int-, Wis- och Cha-räddningsslag mot magi. Gnomish Lineage: välj Forest Gnome eller Rock Gnome för ytterligare egenskaper och magi.',
  goliath:'Giant Ancestry: välj Cloud, Fire, Frost, Hill, Stone eller Storm Giant; egenskapen har användningar lika med träningsbonusen per lång vila. Large Form från nivå 5. Powerful Build: ökad bärkapacitet och fördel på räddningsslag för att avsluta Grappled.',
  halfling:'Brave: fördel på räddningsslag för att undvika eller avsluta Frightened. Halfling Nimbleness: ta dig genom utrymmen hos större varelser. Luck: slå om en naturlig 1:a på ett d20-test. Naturally Stealthy: göm dig bakom en varelse som är minst en storlekskategori större.',
  human:'Resourceful: få Heroic Inspiration efter lång vila. Skillful: välj träning i en färdighet. Versatile: välj en extra Origin feat utöver bakgrundens feat.',
  orc:'Adrenaline Rush: Dash som bonusaktion och få tillfälliga HP; användningar lika med träningsbonusen per kort eller lång vila. Mörkerseende 36 m. Relentless Endurance: när du annars skulle nå 0 HP men inte dö, stanna på 1 HP; en gång per lång vila.',
  tiefling:'Mörkerseende 18 m. Fiendish Legacy: välj Abyssal, Chthonic eller Infernal; arvet ger en skaderesistens, Thaumaturgy och besvärjelser vid nivå 3 och 5.'
};
export const PHB_2024_SPECIES=[{id:'aasimar',label:'Aasimar',speed:30},...SRD_SPECIES].map(item=>({...item,traitsText:speciesTraitNotes[item.id]}));
export function speciesTraitsForName(name){
  const value=String(name??'').trim().toLowerCase();
  const species=PHB_2024_SPECIES.find(item=>item.id===value||item.label.toLowerCase()===value||item.label.split(' (')[0].toLowerCase()===value||item.label.match(/\(([^)]+)\)/)?.[1]?.toLowerCase()===value);
  return species?.traitsText??'';
}
export const SRD_CLASSES=[
  {id:'barbarian',label:'Barbarian (barbar)',hitDie:12,spellAbility:'',subclass:'Path of the Berserker',savingThrows:['strength','constitution']},
  {id:'bard',label:'Bard (bard)',hitDie:8,spellAbility:'charisma',subclass:'College of Dance',savingThrows:['dexterity','charisma']},
  {id:'cleric',label:'Cleric (präst)',hitDie:8,spellAbility:'wisdom',subclass:'Life Domain',savingThrows:['wisdom','charisma']},
  {id:'druid',label:'Druid (druid)',hitDie:8,spellAbility:'wisdom',subclass:'Circle of the Land',savingThrows:['intelligence','wisdom']},
  {id:'fighter',label:'Fighter (krigare)',hitDie:10,spellAbility:'',subclass:'Battle Master',savingThrows:['strength','constitution']},
  {id:'monk',label:'Monk (munk)',hitDie:8,spellAbility:'',subclass:'Warrior of the Elements',savingThrows:['strength','dexterity']},
  {id:'paladin',label:'Paladin (paladin)',hitDie:10,spellAbility:'charisma',subclass:'Oath of Devotion',savingThrows:['wisdom','charisma']},
  {id:'ranger',label:'Ranger (jägare)',hitDie:10,spellAbility:'wisdom',subclass:'Beast Master',savingThrows:['strength','dexterity']},
  {id:'rogue',label:'Rogue (skurk)',hitDie:8,spellAbility:'',subclass:'Thief',savingThrows:['dexterity','intelligence']},
  {id:'sorcerer',label:'Sorcerer (trollkarl)',hitDie:6,spellAbility:'charisma',subclass:'Draconic Sorcery',savingThrows:['constitution','charisma']},
  {id:'warlock',label:'Warlock (häxmästare)',hitDie:8,spellAbility:'charisma',subclass:'Fiend Patron',savingThrows:['wisdom','charisma']},
  {id:'wizard',label:'Wizard (magiker)',hitDie:6,spellAbility:'intelligence',subclass:'Evoker',savingThrows:['intelligence','wisdom']}
];
export const SRD_SUBCLASSES=SRD_CLASSES.filter(item=>item.subclass).map(item=>({classId:item.id,label:item.subclass}));
export const SRD_ARMOR=[
  {id:'unarmored',label:'Utan rustning',category:'none',base:10},
  {id:'padded',label:'Vadderad rustning',category:'light',base:11,maxDex:null},
  {id:'leather',label:'Läder',category:'light',base:11,maxDex:null},
  {id:'studded-leather',label:'Nitläder',category:'light',base:12,maxDex:null},
  {id:'hide',label:'Skinn',category:'medium',base:12,maxDex:2},
  {id:'chain-shirt',label:'Ringbrynja',category:'medium',base:13,maxDex:2},
  {id:'scale-mail',label:'Fjällpansar',category:'medium',base:14,maxDex:2},
  {id:'breastplate',label:'Bröstharnesk',category:'medium',base:14,maxDex:2},
  {id:'half-plate',label:'Halvplåt',category:'medium',base:15,maxDex:2},
  {id:'ring-mail',label:'Ringrustning',category:'heavy',base:14,maxDex:0},
  {id:'chain-mail',label:'Ringbrynja (tung)',category:'heavy',base:16,maxDex:0},
  {id:'splint',label:'Harnesk',category:'heavy',base:17,maxDex:0},
  {id:'plate',label:'Helplåt',category:'heavy',base:18,maxDex:0}
];
export const SRD_SKILLS=[
  {id:'acrobatics',label:'Akrobatik',ability:'dexterity'},{id:'animal-handling',label:'Djurhantering',ability:'wisdom'},
  {id:'arcana',label:'Arkana',ability:'intelligence'},{id:'athletics',label:'Atletik',ability:'strength'},
  {id:'deception',label:'Bedrägeri',ability:'charisma'},{id:'history',label:'Historia',ability:'intelligence'},
  {id:'insight',label:'Insikt',ability:'wisdom'},{id:'intimidation',label:'Hot',ability:'charisma'},
  {id:'investigation',label:'Undersökning',ability:'intelligence'},{id:'medicine',label:'Medicin',ability:'wisdom'},
  {id:'nature',label:'Natur',ability:'intelligence'},{id:'perception',label:'Perception',ability:'wisdom'},
  {id:'performance',label:'Uppträdande',ability:'charisma'},{id:'persuasion',label:'Övertalning',ability:'charisma'},
  {id:'religion',label:'Religion',ability:'intelligence'},{id:'sleight-of-hand',label:'Fingerfärdighet',ability:'dexterity'},
  {id:'stealth',label:'Smyga',ability:'dexterity'},{id:'survival',label:'Överlevnad',ability:'wisdom'}
];
export const PHB_2024_BACKGROUNDS=[
  {id:'acolyte',label:'Akolyt (Acolyte)',skillProficiencies:['insight','religion'],abilityScores:['intelligence','wisdom','charisma'],originFeat:'Magic Initiate (Cleric)'},
  {id:'artisan',label:'Hantverkare (Artisan)',skillProficiencies:['investigation','persuasion'],abilityScores:['strength','dexterity','intelligence'],originFeat:'Crafter'},
  {id:'charlatan',label:'Bedragare (Charlatan)',skillProficiencies:['deception','sleight-of-hand'],abilityScores:['dexterity','constitution','charisma'],originFeat:'Skilled'},
  {id:'criminal',label:'Brottsling (Criminal)',skillProficiencies:['sleight-of-hand','stealth'],abilityScores:['dexterity','constitution','intelligence'],originFeat:'Alert'},
  {id:'entertainer',label:'Underhållare (Entertainer)',skillProficiencies:['acrobatics','performance'],abilityScores:['strength','dexterity','charisma'],originFeat:'Musician'},
  {id:'farmer',label:'Bonde (Farmer)',skillProficiencies:['animal-handling','nature'],abilityScores:['strength','constitution','wisdom'],originFeat:'Tough'},
  {id:'guard',label:'Vakt (Guard)',skillProficiencies:['athletics','perception'],abilityScores:['strength','intelligence','wisdom'],originFeat:'Alert'},
  {id:'guide',label:'Vägvisare (Guide)',skillProficiencies:['stealth','survival'],abilityScores:['dexterity','constitution','wisdom'],originFeat:'Magic Initiate (Druid)'},
  {id:'hermit',label:'Eremit (Hermit)',skillProficiencies:['medicine','religion'],abilityScores:['constitution','wisdom','charisma'],originFeat:'Healer'},
  {id:'merchant',label:'Handlare (Merchant)',skillProficiencies:['animal-handling','persuasion'],abilityScores:['constitution','intelligence','charisma'],originFeat:'Lucky'},
  {id:'noble',label:'Adelsperson (Noble)',skillProficiencies:['history','persuasion'],abilityScores:['strength','intelligence','charisma'],originFeat:'Skilled'},
  {id:'sage',label:'Lärd (Sage)',skillProficiencies:['arcana','history'],abilityScores:['constitution','intelligence','wisdom'],originFeat:'Magic Initiate (Wizard)'},
  {id:'sailor',label:'Sjöfarare (Sailor)',skillProficiencies:['acrobatics','perception'],abilityScores:['strength','dexterity','wisdom'],originFeat:'Tavern Brawler'},
  {id:'scribe',label:'Skrivare (Scribe)',skillProficiencies:['investigation','perception'],abilityScores:['dexterity','intelligence','wisdom'],originFeat:'Skilled'},
  {id:'soldier',label:'Soldat (Soldier)',skillProficiencies:['athletics','intimidation'],abilityScores:['strength','dexterity','constitution'],originFeat:'Savage Attacker'},
  {id:'wayfarer',label:'Vandrare (Wayfarer)',skillProficiencies:['insight','stealth'],abilityScores:['dexterity','wisdom','charisma'],originFeat:'Lucky'}
];
export function backgroundForId(id){return PHB_2024_BACKGROUNDS.find(item=>item.id===String(id??''))??null;}
const skillIdsByClass={
  barbarian:['animal-handling','athletics','intimidation','nature','perception','survival'],
  bard:SRD_SKILLS.map(item=>item.id),
  cleric:['history','insight','medicine','persuasion','religion'],
  druid:['animal-handling','arcana','insight','medicine','nature','perception','religion','survival'],
  fighter:['acrobatics','animal-handling','athletics','history','insight','intimidation','persuasion','perception','survival'],
  monk:['acrobatics','athletics','history','insight','religion','stealth'],
  paladin:['athletics','insight','intimidation','medicine','persuasion','religion'],
  ranger:['animal-handling','athletics','insight','investigation','nature','perception','stealth','survival'],
  rogue:['acrobatics','athletics','deception','insight','intimidation','investigation','perception','persuasion','sleight-of-hand','stealth'],
  sorcerer:['arcana','deception','insight','intimidation','persuasion','religion'],
  warlock:['arcana','deception','history','intimidation','investigation','nature','religion'],
  wizard:['arcana','history','insight','investigation','medicine','nature','religion']
};
const skillChoiceCount={barbarian:2,bard:3,cleric:2,druid:2,fighter:2,monk:2,paladin:2,ranger:3,rogue:4,sorcerer:2,warlock:2,wizard:2};
export function classSkillRule(className){
  const klass=classForName(className);if(!klass)return {count:0,options:[]};
  return {count:skillChoiceCount[klass.id],options:[...skillIdsByClass[klass.id]]};
}
export const REST_TYPES=['short','long','manual'];
export const REST_LABELS={short:'Kort vila',long:'Lång vila',manual:'Manuell'};
export const classForName=name=>SRD_CLASSES.find(item=>item.id===String(name??'').toLowerCase()||item.label.split(' (')[0].toLowerCase()===String(name??'').toLowerCase())??null;
export function normalizeResources(value){
  if(value===undefined||value===null)return [];
  if(!Array.isArray(value)||value.length>80)throw Error('Ogiltiga resurser eller för många resursrader.');
  const ids=new Set(),names=[];
  return value.map((item,index)=>{
    if(!item||typeof item!=='object'||Array.isArray(item))throw Error('En resursrad är ogiltig.');
    const id=typeof item.id==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(item.id)?item.id:'resource-'+index;
    if(ids.has(id))throw Error('Resurserna måste ha unika identiteter.');ids.add(id);
    const name=withDefaultResourceName('resource',item.name,names).slice(0,120);names.push(name);
    const maximum=Number(item.maximum),current=Number(item.current),recovery=item.recovery;
    if(!Number.isInteger(maximum)||maximum<0||maximum>999||!Number.isInteger(current)||current<0||current>maximum)throw Error('Resursens antal måste ligga mellan 0 och maxvärdet.');
    if(!REST_TYPES.includes(recovery))throw Error('Välj kort vila, lång vila eller manuell återställning för resursen.');
    return {id,name,current,maximum,recovery};
  });
}
