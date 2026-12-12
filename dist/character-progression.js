import {SRD_ARMOR,SRD_CLASSES,PHB_2024_SPECIES,SRD_SKILLS,backgroundForId,classForName} from './character-rules.js';
import {advancementAbilityBonuses,expertiseSkillsAtLevel,normalizeAdvancementChoices,normalizeExpertiseChoices} from './character-advancement.js';
import {backgroundAbilityBonuses,normalizeBackgroundAbilityChoice} from './character-origin.js';
import {speciesEffectsFor} from './character-species.js';
import {effectiveCharacter,equipmentSavingBonus,equipmentSkillBonus} from './character-items.js';

export const CHARACTER_PROGRESSION_VERSION='dnd-2024-character-progression-v10';
export const EXPERIENCE_THRESHOLDS=[0,300,900,2700,6500,14000,23000,34000,48000,64000,85000,100000,120000,140000,165000,195000,225000,265000,305000,355000];
export const ABILITIES=['strength','dexterity','constitution','intelligence','wisdom','charisma'];
export const abilityModifier=score=>Math.floor((Number(score??10)-10)/2);
export const levelForExperience=xp=>EXPERIENCE_THRESHOLDS.reduce((level,threshold,index)=>Number(xp)>=threshold?index+1:level,1);
export const experienceForLevel=level=>EXPERIENCE_THRESHOLDS[Math.max(1,Math.min(20,Math.trunc(Number(level)||1)))-1];
export const proficiencyForLevel=level=>2+Math.floor((Math.max(1,Math.min(20,Number(level)||1))-1)/4);
export const signed=value=>`${value>=0?'+':''}${value}`;

const speciesForName=name=>PHB_2024_SPECIES.find(item=>item.id===String(name??'').toLowerCase()||item.label.split(' (')[0].toLowerCase()===String(name??'').split(' (')[0].toLowerCase())??null;
const armorForId=id=>SRD_ARMOR.find(item=>item.id===id)??SRD_ARMOR[0];
const fixedHpPerLevel=hitDie=>Math.floor(hitDie/2)+1;

export function savingThrowValues(character){
  const effective=effectiveCharacter(character);
  if(character.calculationMode==='manual')return ABILITIES.map(ability=>{const equipment=equipmentSavingBonus(character,ability),baseBonus=Number(character.manualSaveBonuses?.[ability])||0;return {ability,baseBonus,equipmentBonus:equipment,bonus:baseBonus+equipment,proficient:false};});
  const klass=classForName(character.className),trained=new Set(klass?.savingThrows??[]),proficiency=proficiencyForLevel(character.level);
  return ABILITIES.map(ability=>{const baseBonus=abilityModifier(effective[ability])+(trained.has(ability)?proficiency:0),equipment=equipmentSavingBonus(character,ability);return {ability,baseBonus,equipmentBonus:equipment,bonus:baseBonus+equipment,proficient:trained.has(ability)}});
}
export function skillValues(character){
  const effective=effectiveCharacter(character),gear=equipmentSkillBonus(character);
  if(character.calculationMode==='manual')return SRD_SKILLS.map(skill=>({id:skill.id,label:skill.label,ability:skill.ability,proficient:false,expertise:false,baseBonus:Number(character.manualSkillBonuses?.[skill.id])||0,equipmentBonus:gear,bonus:(Number(character.manualSkillBonuses?.[skill.id])||0)+gear}));
  const trained=new Set(character.skillProficiencies??[]),expertise=new Set(character.skillExpertise??[]),proficiency=proficiencyForLevel(character.level);
  return SRD_SKILLS.map(skill=>{const baseBonus=abilityModifier(effective[skill.ability])+(trained.has(skill.id)?proficiency:0)+(expertise.has(skill.id)?proficiency:0);return {id:skill.id,label:skill.label,ability:skill.ability,proficient:trained.has(skill.id),expertise:expertise.has(skill.id),baseBonus,equipmentBonus:gear,bonus:baseBonus+gear}});
}
export function deriveCharacter(character,{previous=null,preserveCurrentHp=false}={}){
  const result={...character};
  if(result.calculationMode==='manual')return result;
  const xp=Math.max(0,Math.trunc(Number(result.experiencePoints)||0)),oldLevel=Number(previous?.level)||Number(result.level)||1;
  result.experiencePoints=xp;result.level=levelForExperience(xp);result.proficiency=proficiencyForLevel(result.level);
  result.advancementChoices=normalizeAdvancementChoices(result.advancementChoices,result.className);
  result.backgroundAbilityChoice=normalizeBackgroundAbilityChoice(result.backgroundAbilityChoice,result.backgroundId);
  const originBonuses=backgroundAbilityBonuses(result.backgroundAbilityChoice,result.backgroundId);
  const background=backgroundForId(result.backgroundId);
  result.backgroundFeat=background?.originFeat??String(result.backgroundFeat??'').trim();
  const baseScores={...(result.baseAbilityScores??Object.fromEntries(ABILITIES.map(ability=>[ability,Number(result[ability])||10])))};
  const allBonuses=advancementAbilityBonuses(result.advancementChoices,20);
  for(const ability of ABILITIES){
    baseScores[ability]=Math.max(1,Math.min(30,Math.trunc(Number(baseScores[ability])||10)));
    if(baseScores[ability]+originBonuses[ability]+allBonuses[ability]>20)throw Error('Bakgrundens och nivåvalens egenskapshöjningar kan inte höja ett värde över 20.');
  }
  result.baseAbilityScores=baseScores;
  const activeBonuses=advancementAbilityBonuses(result.advancementChoices,result.level);
  for(const ability of ABILITIES)result[ability]=baseScores[ability]+originBonuses[ability]+activeBonuses[ability];
  result.classSkillProficiencies=[...new Set(result.classSkillProficiencies??[])];
  result.backgroundSkillProficiencies=backgroundForId(result.backgroundId)?.skillProficiencies??[...new Set(result.backgroundSkillProficiencies??[])];
  result.speciesChoices=result.speciesChoices??{};
  const speciesEffects=speciesEffectsFor(result);
  result.speciesSkillProficiencies=speciesEffects.skill?[speciesEffects.skill]:[];
  result.skillProficiencies=[...new Set([...result.classSkillProficiencies,...result.backgroundSkillProficiencies,...result.speciesSkillProficiencies])];
  result.expertiseChoices=normalizeExpertiseChoices(result.expertiseChoices,result.className,result.skillProficiencies);
  result.skillExpertise=expertiseSkillsAtLevel(result.expertiseChoices,result.level);
  const klass=classForName(result.className),hitDie=klass?.hitDie??(Number(result.hitDieSize)||8);
  result.hitDieSize=hitDie;result.hitDiceTotal=result.level;
  const oldRemaining=Number(previous?.hitDiceRemaining??result.hitDiceRemaining??oldLevel);
  const remaining=result.level>oldLevel?oldRemaining+result.level-oldLevel:result.level<oldLevel?Math.min(oldRemaining,result.level):Number(result.hitDiceRemaining??oldRemaining);
  result.hitDiceRemaining=Math.max(0,Math.min(result.level,remaining));
  if(klass)result.spellcastingAbility=klass.spellAbility;
  const spellAbility=String(result.spellcastingAbility??'').toLowerCase();
  const canCast=klass?Boolean(klass.spellAbility):ABILITIES.includes(spellAbility),spellMod=ABILITIES.includes(spellAbility)?abilityModifier(result[spellAbility]):0;
  result.spellAttack=canCast?spellMod+result.proficiency:klass?0:Number(result.spellAttack)||0;
  result.spellSaveDc=canCast?8+spellMod+result.proficiency:klass?0:Number(result.spellSaveDc)||0;
  const species=speciesForName(result.ancestry);
  if(species)result.speed=species.speed;
  if(speciesEffects.speed)result.speed=speciesEffects.speed;
  if(speciesEffects.size)result.size=speciesEffects.size==='small'?'Liten':'Medelstor';
  result.speciesTraitsApplied=speciesEffects.traits;
  result.speciesSpells=speciesEffects.spells;
  const speciesFeat=speciesEffects.species==='human'?speciesEffects.choice.feat:'';
  const hasAlert=result.backgroundFeat==='Alert'||speciesFeat==='Alert',hasTough=result.backgroundFeat==='Tough'||speciesFeat==='Tough';
  const speciesSpellAbility=speciesEffects.spellAbility;
  result.speciesSpellAbility=speciesSpellAbility;
  result.speciesSpellAttack=speciesEffects.spellAttack;
  result.speciesSpellSaveDc=speciesEffects.spellSaveDc;
  const equipped=effectiveCharacter(result);
  result.initiative=abilityModifier(equipped.dexterity)+(hasAlert?result.proficiency:0)+equipmentSkillBonus(result);
  const armor=armorForId(result.armorId),dex=abilityModifier(result.dexterity),shield=result.shieldEquipped?2:0;
  if(armor.id==='unarmored'&&klass?.id==='barbarian')result.ac=10+dex+abilityModifier(result.constitution)+shield;
  else if(armor.id==='unarmored'&&!result.shieldEquipped&&klass?.id==='monk')result.ac=10+dex+abilityModifier(result.wisdom);
  else result.ac=armor.base+(armor.maxDex===0?0:Math.min(dex,armor.maxDex??dex))+shield;
  if(klass){
    const con=abilityModifier(equipped.constitution),base=Math.max(1,hitDie+con),perLevel=Math.max(1,fixedHpPerLevel(hitDie)+con);
    result.maxHp=base+(result.level-1)*perLevel+speciesEffects.hpPerLevel*result.level+(hasTough?2*result.level:0);
    if(previous&&preserveCurrentHp&&Number(result.hp)===Number(previous.hp))result.hp=Math.max(0,Math.min(result.maxHp,Number(result.hp)+result.maxHp-Number(previous.maxHp)));
    else result.hp=Math.max(0,Math.min(result.maxHp,Number(result.hp)||0));
  }
  return result;
}
export function progressionSummary(character){
  if(character.calculationMode==='manual')return {level:Number(character.level)||1,current:Number(character.experiencePoints)||0,next:null,remaining:0,progress:0};
  const level=levelForExperience(character.experiencePoints),current=EXPERIENCE_THRESHOLDS[level-1],next=EXPERIENCE_THRESHOLDS[level];
  if(!next)return {level,current,next:null,remaining:0,progress:100};
  const span=next-current,earned=Math.max(0,Number(character.experiencePoints||0)-current);
  return {level,current,next,remaining:Math.max(0,next-Number(character.experiencePoints||0)),progress:Math.max(0,Math.min(100,earned/span*100))};
}
