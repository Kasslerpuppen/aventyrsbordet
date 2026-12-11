// D&D 2024 species choices and their derived effects. Kept apart from form and storage.
import {PHB_2024_SPECIES,SRD_SKILLS} from './character-rules.js';

export const CHARACTER_SPECIES_VERSION='dnd-2024-character-species-v1';
const abilityChoices=[['intelligence','Intelligence'],['wisdom','Wisdom'],['charisma','Charisma']];
const skillChoices=['insight','perception','survival'];
const originFeats=['Alert','Crafter','Healer','Lucky','Magic Initiate (Cleric)','Magic Initiate (Druid)','Magic Initiate (Wizard)','Musician','Savage Attacker','Skilled','Tavern Brawler','Tough'];
const wizardCantrips=['Acid Splash','Chill Touch','Dancing Lights','Fire Bolt','Light','Mage Hand','Mending','Message','Minor Illusion','Poison Spray','Prestidigitation','Ray of Frost','Shocking Grasp','Thunderclap','True Strike'].map(value=>[value.toLowerCase().replaceAll(' ','-'),value]);
const dragons=[['black','Black','Acid'],['blue','Blue','Lightning'],['brass','Brass','Fire'],['bronze','Bronze','Lightning'],['copper','Copper','Acid'],['gold','Gold','Fire'],['green','Green','Poison'],['red','Red','Fire'],['silver','Silver','Cold'],['white','White','Cold']];
const options={
 elf:{lineage:[['drow','Drow'],['high-elf','High Elf'],['wood-elf','Wood Elf']],spellAbility:abilityChoices,skill:skillChoices.map(id=>[id,SRD_SKILLS.find(item=>item.id===id).label]),cantrip:wizardCantrips},
 gnome:{lineage:[['forest-gnome','Forest Gnome'],['rock-gnome','Rock Gnome']],spellAbility:abilityChoices},
 tiefling:{lineage:[['abyssal','Abyssal'],['chthonic','Chthonic'],['infernal','Infernal']],spellAbility:abilityChoices,size:[['small','Liten'],['medium','Medelstor']]},
 dragonborn:{dragon:dragons.map(([id,label])=>[id,`${label} · ${dragons.find(item=>item[0]===id)[2]}`]),breathShape:[['cone','Kon · 4,5 m'],['line','Linje · 9 m']]},
 goliath:{giant:[['cloud','Cloud Giant'],['fire','Fire Giant'],['frost','Frost Giant'],['hill','Hill Giant'],['stone','Stone Giant'],['storm','Storm Giant']]},
 human:{skill:SRD_SKILLS.map(item=>[item.id,item.label]),feat:originFeats.map(value=>[value,value])},
 aasimar:{revelation:[['radiant-soul','Radiant Soul'],['inner-radiance','Inner Radiance'],['necrotic-shroud','Necrotic Shroud']]}
};
const speciesId=name=>PHB_2024_SPECIES.find(item=>item.id===String(name??'').toLowerCase()||item.label.split(' (')[0].toLowerCase()===String(name??'').split(' (')[0].toLowerCase())?.id??'';
export function speciesChoiceOptions(ancestry,choices={},level=1){
 const species=speciesId(ancestry),available={...(options[species]??{})};
 if(species==='elf'){if(!choices.lineage){delete available.spellAbility;delete available.cantrip;}else if(choices.lineage!=='high-elf')delete available.cantrip;}
 if(species==='gnome'&&!choices.lineage)delete available.spellAbility;
 if(species==='tiefling'&&!choices.lineage)delete available.spellAbility;
 if(species==='aasimar'&&Number(level)<3)delete available.revelation;
 return available;
}
export function normalizeSpeciesChoices(value,ancestry){
 const allowed=options[speciesId(ancestry)]??{},source=value&&typeof value==='object'&&!Array.isArray(value)?value:{};
 const legacy=String(source.lineage??'').trim().toLowerCase().replaceAll(' ','-');
 const lineageAliases={'high-elf':'high-elf','high-elf-lineage':'high-elf','hög-alv':'high-elf','drow':'drow','mörkeralv':'drow','wood-elf':'wood-elf','wood-elf-lineage':'wood-elf','skogsalv':'wood-elf','skogsälv':'wood-elf','forest-gnome':'forest-gnome','skogsgnom':'forest-gnome','rock-gnome':'rock-gnome','klippgnom':'rock-gnome','abyssal':'abyssal','chthonic':'chthonic','infernal':'infernal'};
 const result=Object.fromEntries(Object.keys(allowed).map(key=>[key,allowed[key].some(([id])=>id===String(source[key]??''))?String(source[key]):'']));
 if(!result.lineage&&lineageAliases[legacy]&&allowed.lineage?.some(([id])=>id===lineageAliases[legacy]))result.lineage=lineageAliases[legacy];
 if(!result.lineage&&['elf','gnome','tiefling'].includes(speciesId(ancestry)))result.spellAbility='';
 if(result.lineage!=='high-elf')result.cantrip='';
 return result;
}
export function speciesEffectsFor(character){
 const species=speciesId(character?.ancestry),choice=normalizeSpeciesChoices(character?.speciesChoices,character?.ancestry),level=Math.max(1,Number(character?.level)||1),pb=2+Math.floor((Math.min(20,level)-1)/4),spells=[],traits=[];
 const add=(name,spellLevel,detail)=>spells.push({name,level:spellLevel,detail});
 if(species==='elf'){
  traits.push('Darkvision 18 m','Fey Ancestry: fördel mot Charmed','Trance');
  if(choice.skill)traits.push(`Keen Senses: träning i ${SRD_SKILLS.find(item=>item.id===choice.skill)?.label??choice.skill}`);
  const lineage=choice.lineage;
  if(lineage==='drow'){traits.push('Darkvision 36 m');add('Dancing Lights',0,'alltid känd');if(level>=3)add('Faerie Fire',1,'alltid förberedd · 1 gratis kast per lång vila');if(level>=5)add('Darkness',2,'alltid förberedd · 1 gratis kast per lång vila');}
  if(lineage==='high-elf'){const cantrip=wizardCantrips.find(([id])=>id===choice.cantrip)?.[1];if(cantrip)add(cantrip,0,'alltid känd; kan bytas till en Wizard-cantrip efter lång vila');if(level>=3)add('Detect Magic',1,'alltid förberedd · 1 gratis kast per lång vila');if(level>=5)add('Misty Step',2,'alltid förberedd · 1 gratis kast per lång vila');}
  if(lineage==='wood-elf'){traits.push('Hastighet 35 ft');add('Druidcraft',0,'alltid känd');if(level>=3)add('Longstrider',1,'alltid förberedd · 1 gratis kast per lång vila');if(level>=5)add('Pass without Trace',2,'alltid förberedd · 1 gratis kast per lång vila');}
 }
 if(species==='gnome'){
  traits.push('Darkvision 18 m','Gnomish Cunning: fördel på Int-, Wis- och Cha-räddningsslag mot magi');
  if(choice.lineage==='forest-gnome'){add('Minor Illusion',0,'alltid känd');add('Speak with Animals',1,`alltid förberedd · ${pb} gratis kast per lång vila`);}
  if(choice.lineage==='rock-gnome'){add('Mending',0,'alltid känd');add('Prestidigitation',0,'alltid känd');traits.push('Tinker: skapa upp till tre Tiny clockwork devices med Prestidigitation');}
 }
 if(species==='dwarf')traits.push('Darkvision 36 m','Dwarven Resilience: resistens mot gift och fördel på räddningsslag mot Poisoned','Dwarven Toughness: +1 max HP per nivå','Stonecunning: tremorsense 18 m i 10 minuter på sten, PB användningar per lång vila');
 if(species==='halfling')traits.push('Brave: fördel för att undvika eller avsluta Frightened','Halfling Nimbleness: rör dig genom större varelsers utrymme','Luck: slå om naturlig 1:a på d20-test','Naturally Stealthy: göm dig bakom större varelser');
 if(species==='orc')traits.push('Adrenaline Rush: Dash som bonusaktion och tillfälliga HP, PB användningar per kort eller lång vila','Darkvision 36 m','Relentless Endurance: stanna på 1 HP i stället för att nå 0, en gång per lång vila');
 if(species==='tiefling'){
  traits.push('Darkvision 18 m');if(choice.size)traits.push(`Storlek: ${choice.size==='small'?'Liten':'Medelstor'}`);
  if(choice.lineage==='abyssal'){traits.push('Resistens mot giftskada');add('Poison Spray',0,'alltid känd');if(level>=3)add('Ray of Sickness',1,'alltid förberedd · 1 gratis kast per lång vila');if(level>=5)add('Hold Person',2,'alltid förberedd · 1 gratis kast per lång vila');}
  if(choice.lineage==='chthonic'){traits.push('Resistens mot nekrotisk skada');add('Chill Touch',0,'alltid känd');if(level>=3)add('False Life',1,'alltid förberedd · 1 gratis kast per lång vila');if(level>=5)add('Ray of Enfeeblement',2,'alltid förberedd · 1 gratis kast per lång vila');}
  if(choice.lineage==='infernal'){traits.push('Resistens mot eldskada');add('Fire Bolt',0,'alltid känd');if(level>=3)add('Hellish Rebuke',1,'alltid förberedd · 1 gratis kast per lång vila');if(level>=5)add('Darkness',2,'alltid förberedd · 1 gratis kast per lång vila');}
  if(choice.lineage)add('Thaumaturgy',0,'Otherworldly Presence · använder samma förmåga som arvet');
 }
 if(species==='dragonborn'){
  traits.push('Darkvision 18 m','Draconic Flight från nivå 5: flyghastighet lika med hastigheten i 10 minuter, en gång per lång vila');
  if(choice.dragon){const dragon=dragons.find(item=>item[0]===choice.dragon);traits.push(`Draconic Ancestry: ${dragon[1]} · resistens mot ${dragon[2].toLowerCase()}skada`,`Breath Weapon: ${choice.breathShape==='line'?'linje 9 m':'kon 4,5 m'} · ${pb} användningar per lång vila · ${level>=17?4:level>=11?3:level>=5?2:1}d10 ${dragon[2].toLowerCase()}skada`);}
 }
 if(species==='goliath'){
  traits.push('Large Form från nivå 5: bli Large i 10 minuter, +10 ft hastighet och fördel på Strength checks','Powerful Build: fördel på checks för att avsluta Grappled; bärkapacitet som en storlekskategori större');
  if(choice.giant){const effect={cloud:'Cloud’s Jaunt: teleportera 9 m som bonusaktion',fire:'Fire’s Burn: +1d10 eldskada vid träff',frost:'Frost’s Chill: +1d6 köldskada och −10 ft hastighet vid träff',hill:'Hill’s Tumble: slå omkull Large eller mindre vid träff',stone:'Stone’s Endurance: reaktion, minska skada med 1d12 + fysikmodifierare',storm:'Storm’s Thunder: reaktion, ge 1d8 åskskada till angripare inom 60 ft'}[choice.giant];traits.push(`Giant Ancestry · ${effect} · ${pb} användningar per lång vila`);}
 }
 if(species==='human'){
  traits.push('Resourceful: Heroic Inspiration efter lång vila');
  if(choice.skill)traits.push(`Skillful: träning i ${SRD_SKILLS.find(item=>item.id===choice.skill)?.label??choice.skill}`);
  if(choice.feat)traits.push(`Versatile · extra Origin feat: ${choice.feat}`);
 }
 if(species==='dragonborn'&&!choice.dragon)traits.push('Draconic Ancestry: välj draktyp för skadetyp, andningsvapen och resistens');
 if(species==='aasimar'){traits.push('Darkvision 18 m','Celestial Resistance: resistens mot nekrotisk och radiant skada',`Healing Hands: återställ ${pb}d4 HP vid beröring, en gång per lång vila`,'Light Bearer: Light cantrip',level>=3?(choice.revelation?`Celestial Revelation, nästa aktivering: ${choice.revelation}`:'Celestial Revelation: välj Radiant Soul, Inner Radiance eller Necrotic Shroud vid aktivering'):'Celestial Revelation låses upp på nivå 3');add('Light',0,'alltid känd · använder Charisma');}
 const spellAbility=species==='aasimar'?'charisma':choice.spellAbility||'',spellMod=spellAbility?Math.floor(((Number(character?.[spellAbility])||10)-10)/2):0;
 return {species,choice,traits,spells,spellAbility,size:species==='tiefling'?choice.size:'',speed:species==='elf'&&choice.lineage==='wood-elf'?35:species==='dragonborn'?30:species==='goliath'?35:undefined,skill:species==='elf'||species==='human'?choice.skill:'',hpPerLevel:species==='dwarf'?1:0,spellAttack:spellAbility?spellMod+pb:0,spellSaveDc:spellAbility?8+spellMod+pb:0};
}
