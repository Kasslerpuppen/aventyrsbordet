// Canonical 5e names and unscaled SRD 5.2.1 statistics. Scenario hooks and
// suggested approaches are authored separately; they never replace these rules.
export const monsterSource='https://www.dndbeyond.com/sources/dnd/br-2024/creature-stat-blocks';
export const srdSource='https://www.dndbeyond.com/srd';
export const srdLicense='https://creativecommons.org/licenses/by/4.0/legalcode';
export const srdAttribution='This work includes material from the System Reference Document 5.2.1 (“SRD 5.2.1”) by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.';
export const monsters=[
  {id:'bandit',name:'Bandit',cr:'1/8',xp:25,ac:12,hp:11,initiative:1,bonus:3,damage:'1d6+1',attack:'Scimitar',attacks:1,terrains:['Skog','Stad','Kust'],rulesNote:'Har även Light Crossbow. Utrustning och alla anfall finns i statblocket.'},
  {id:'guard',name:'Guard',cr:'1/8',xp:25,ac:16,hp:11,initiative:1,bonus:3,damage:'1d6+1',attack:'Spear',attacks:1,terrains:['Skog','Stad','Ruin','Kust'],rulesNote:'Spear kan användas på nära håll och som kastvapen; följ statblockets räckvidd.'},
  {id:'giant-crab',name:'Giant Crab',cr:'1/8',xp:25,ac:15,hp:13,initiative:1,bonus:3,damage:'1d6+1',attack:'Claw',attacks:1,terrains:['Kust'],rulesNote:'Claw kan gripa en träffad varelse. Amphibious ger andning i luft och vatten.'},
  {id:'goblin-warrior',name:'Goblin Warrior',cr:'1/4',xp:50,ac:15,hp:10,initiative:2,bonus:4,damage:'1d6+2',attack:'Scimitar',attacks:1,terrains:['Skog','Stad','Ruin'],rulesNote:'Extra skada vid Fördel och Nimble Escape ingår i statblocket. Har även Shortbow.'},
  {id:'skeleton',name:'Skeleton',cr:'1/4',xp:50,ac:14,hp:13,initiative:3,bonus:5,damage:'1d6+3',attack:'Shortsword',attacks:1,terrains:['Ruin','Kust'],rulesNote:'Sårbart för krosskada och immunt mot gift. Har även Shortbow.'},
  {id:'wolf',name:'Wolf',cr:'1/4',xp:50,ac:12,hp:11,initiative:2,bonus:4,damage:'1d6+2',attack:'Bite',attacks:1,terrains:['Skog'],rulesNote:'Pack Tactics och bettets omkullkastning ska tas med; se statblocket.'},
  {id:'swarm-of-rats',name:'Swarm of Rats',cr:'1/4',xp:50,ac:10,hp:14,initiative:0,bonus:2,damage:'2d4',attack:'Bites',attacks:1,terrains:['Stad','Ruin','Kust'],rulesNote:'Svärmen har särskilda resistenser. Bites ger 1d4 när svärmen är Bloodied.'},
  {id:'rust-monster',name:'Rust Monster',cr:'1/2',xp:100,ac:14,hp:33,initiative:1,bonus:3,damage:'1d8+1',attack:'Bite',attacks:1,terrains:['Skog','Ruin'],rulesNote:'En runda omfattar också Antennae två gånger. Iron Scent, Destroy Metal och reaktionen är centrala; se statblocket.'},
  {id:'animated-armor',name:'Animated Armor',cr:'1',xp:200,ac:18,hp:33,initiative:2,bonus:4,damage:'1d6+2',attack:'Slam',attacks:2,terrains:['Stad','Ruin'],rulesNote:'Multiattack ger två Slam. Immuniteter och Blindsight finns i statblocket.'},
  {id:'doppelganger',name:'Doppelganger',cr:'3',xp:700,ac:14,hp:52,initiative:4,bonus:6,damage:'2d6+4',attack:'Slam',attacks:2,terrains:['Stad','Kust'],rulesNote:'Har Shape-Shift, Read Thoughts och Unsettling Visage. Dess utrustning byter inte form.'},
  {id:'owlbear',name:'Owlbear',cr:'3',xp:700,ac:13,hp:59,initiative:1,bonus:7,damage:'2d8+5',attack:'Rend',attacks:2,terrains:['Skog','Ruin'],rulesNote:'Multiattack ger två Rend. Varelsen har klättringshastighet och inget talat språk.'},
  {id:'ghost',name:'Ghost',cr:'4',xp:1100,ac:11,hp:45,initiative:1,bonus:5,damage:'3d10+3',attack:'Withering Touch',attacks:2,terrains:['Ruin','Kust'],rulesNote:'Etherealness, rörelse genom materia, resistenser och Possession är viktiga. Vanliga väggar stänger inte inne en Ghost.'},
  {id:'troll',name:'Troll',cr:'5',xp:1800,ac:15,hp:94,initiative:1,bonus:7,damage:'2d6+4',attack:'Rend',attacks:3,terrains:['Skog','Ruin','Kust'],rulesNote:'Regeneration påverkas av syra och eld. Loathsome Limbs och Charge finns i statblocket.'},
  {id:'shield-guardian',name:'Shield Guardian',cr:'7',xp:2900,ac:17,hp:142,initiative:-1,bonus:7,damage:'2d6+4 + 2d6',attack:'Fist',attacks:2,terrains:['Stad','Ruin'],rulesNote:'Fist ger både kross- och kraftskada. Bound, Regeneration, Spell Storing och Protection hör till den ordinarie profilen.'}
].map(monster=>({...monster,source:monsterSource,edition:'SRD 5.2.1 · 5e (2024)'}));

// Saving throw bonuses copied from the full SRD 5.2.1 stat blocks. The compact
// encounter records above intentionally keep their existing presentation data.
const monsterSavingThrows={
  bandit:{strength:0,dexterity:1,constitution:1,intelligence:0,wisdom:0,charisma:0},
  guard:{strength:1,dexterity:1,constitution:1,intelligence:0,wisdom:0,charisma:0},
  'giant-crab':{strength:1,dexterity:1,constitution:0,intelligence:-5,wisdom:-1,charisma:-4},
  'goblin-warrior':{strength:-1,dexterity:2,constitution:0,intelligence:0,wisdom:-1,charisma:-1},
  skeleton:{strength:0,dexterity:3,constitution:2,intelligence:-2,wisdom:-1,charisma:-3},
  wolf:{strength:2,dexterity:2,constitution:1,intelligence:-4,wisdom:1,charisma:-2},
  'swarm-of-rats':{strength:-1,dexterity:2,constitution:-1,intelligence:-4,wisdom:0,charisma:-4},
  'rust-monster':{strength:1,dexterity:1,constitution:1,intelligence:-4,wisdom:1,charisma:-2},
  'animated-armor':{strength:2,dexterity:0,constitution:1,intelligence:-5,wisdom:-4,charisma:-5},
  doppelganger:{strength:0,dexterity:4,constitution:2,intelligence:0,wisdom:1,charisma:2},
  owlbear:{strength:5,dexterity:1,constitution:3,intelligence:-4,wisdom:1,charisma:-2},
  ghost:{strength:-2,dexterity:1,constitution:0,intelligence:0,wisdom:1,charisma:3},
  troll:{strength:4,dexterity:1,constitution:5,intelligence:-2,wisdom:-1,charisma:-2},
  'shield-guardian':{strength:4,dexterity:-1,constitution:4,intelligence:-2,wisdom:0,charisma:-4}
};
for(const monster of monsters){monster.savingThrows=Object.freeze({...monsterSavingThrows[monster.id]});Object.freeze(monster);}
export const monsterById=id=>monsters.find(monster=>monster.id===id);
export function creatureReferences(adventure){return adventure.situation?.creatures??[];}
export function validCreatureReferences(references,locations){
  return Array.isArray(references)&&references.length<=12&&references.every(ref=>ref&&monsterById(ref.monsterId)&&locations.some(site=>site.key===ref.siteKey)&&Number.isInteger(ref.count)&&ref.count>=1&&ref.count<=12&&['role','signs','approach'].every(key=>typeof ref[key]==='string'&&ref[key].trim()));
}
