import {normalizeAttacks} from './character-attacks.js';
import {normalizeResources,classForName,SRD_ARMOR,SRD_SKILLS,backgroundForId,classSkillRule} from './character-rules.js';
import {normalizeRecords} from './character-records.js';
import {ABILITIES,deriveCharacter,levelForExperience} from './character-progression.js';
import {advancementOpportunities,normalizeAdvancementChoices,normalizeExpertiseChoices,subclassLevelForClass} from './character-advancement.js';
import {normalizeBackgroundAbilityChoice} from './character-origin.js';
import {withDefaultResourceName} from './resource-names.js';
import {normalizeSpeciesChoices,speciesEffectsFor} from './character-species.js';
import {equipmentState} from './character-items.js';

export const CHARACTER_MODEL_VERSION='character-model-v10';
export const numericFields={level:[1,999,1],experiencePoints:[0,999999999,0],ac:[0,999,10],initiative:[-999,999,0],hp:[0,999999,10],maxHp:[1,999999,10],tempHp:[0,999999,0],speed:[0,9999,30],proficiency:[0,999,2],hitDiceTotal:[0,999,1],hitDiceRemaining:[0,999,1],hitDieSize:[1,100,8],exhaustion:[0,999,0],spellAttack:[-999,999,0],spellSaveDc:[0,999,0],spellPointsCurrent:[0,999999,0],spellPointsMax:[0,999999,0],strength:[1,999,10],dexterity:[1,999,10],constitution:[1,999,10],intelligence:[1,999,10],wisdom:[1,999,10],charisma:[1,999,10],cp:[0,999999999,0],sp:[0,999999999,0],ep:[0,999999999,0],gp:[0,999999999,0],pp:[0,999999999,0]};
export const textFields=['name','player','ancestry','lineage','size','className','subclass','spellcastingAbility','armorId','backgroundId','backgroundName','backgroundFeat','speciesTraits','background','skills','features','languages','defenses','attacks','spells','spellSlots','equipment','inventory','notes','hitDice','deathSaves'];
const choiceFields=['backgroundAbilityChoice','advancementChoices','classSkillProficiencies','backgroundSkillProficiencies','expertiseChoices','speciesChoices'];
export function characterDefaults(character={}){
  const result={...Object.fromEntries(textFields.map(key=>[key,''])),...Object.fromEntries(Object.entries(numericFields).map(([key,[,,value]])=>[key,value])),portrait:'',attackEntries:[],resources:[],featureEntries:[],equipmentEntries:[],spellEntries:[],skillProficiencies:[],skillExpertise:[],classSkillProficiencies:[],backgroundSkillProficiencies:[],backgroundAbilityChoice:{mode:'three-one',abilities:['strength','dexterity','constitution']},speciesChoices:{},expertiseChoices:[],advancementChoices:[],manualSkillBonuses:{},manualSaveBonuses:{},automaticBaseAbilityScores:null,calculationMode:'automatic',shieldEquipped:false,armorId:'unarmored',...character};
  if(!['automatic','manual'].includes(result.calculationMode))result.calculationMode='automatic';
  result.name=withDefaultResourceName('character',result.name);
  result.attackEntries=normalizeAttacks(result.attackEntries);result.resources=normalizeResources(result.resources);
  for(const [kind,key] of [['features','featureEntries'],['equipment','equipmentEntries'],['spells','spellEntries']])result[key]=normalizeRecords(kind,result[key]);
  result.backgroundAbilityChoice=normalizeBackgroundAbilityChoice(result.backgroundAbilityChoice,result.backgroundId);
  result.speciesChoices=normalizeSpeciesChoices({...result.speciesChoices,lineage:result.speciesChoices?.lineage||result.lineage},result.ancestry);
  result.classSkillProficiencies=normalizeSkillIds(result.classSkillProficiencies);result.backgroundSkillProficiencies=backgroundForId(result.backgroundId)?.skillProficiencies??normalizeSkillIds(result.backgroundSkillProficiencies);
  if(result.calculationMode==='automatic')validateSkillSources(result.classSkillProficiencies,result.backgroundSkillProficiencies,result.className,result.backgroundId);
  if(result.calculationMode==='automatic')result.advancementChoices=normalizeAdvancementChoices(result.advancementChoices,result.className);
  const speciesSkill=speciesEffectsFor(result).skill;
  result.skillProficiencies=[...new Set([...result.classSkillProficiencies,...result.backgroundSkillProficiencies,...(speciesSkill?[speciesSkill]:[])])];
  if(result.calculationMode==='automatic')result.expertiseChoices=normalizeExpertiseChoices(result.expertiseChoices,result.className,result.skillProficiencies);
  if(result.calculationMode==='automatic')result.skillExpertise=[...new Set(result.expertiseChoices.filter(item=>item.level<=result.level).flatMap(item=>item.skills))];
  return deriveCharacter(result);
}
function normalizeSkillIds(value){if(!Array.isArray(value)||value.length>SRD_SKILLS.length||value.some(id=>!SRD_SKILLS.some(skill=>skill.id===id))||new Set(value).size!==value.length)throw Error('Färdighetsvalen är ogiltiga.');return [...value];}
export function validateSkillSources(classSkills,backgroundSkills,className,backgroundId=''){
  const rule=classSkillRule(className),all=new Set(classSkills);
  if(classSkills.length>rule.count||classSkills.some(id=>!rule.options.includes(id)))throw Error('Välj färdigheter som finns på klassens lista och håll dig till antalet val.');
  if(backgroundSkills.length>2)throw Error('En bakgrund ger högst två färdighetsträningar.');
  if(backgroundId&&!backgroundForId(backgroundId)&&backgroundId!=='custom')throw Error('Välj en bakgrund från listan eller Anpassad.');
  if(!backgroundId&&backgroundSkills.length)throw Error('Välj en bakgrund innan bakgrundens färdigheter anges.');
  if(backgroundSkills.some(id=>all.has(id)))throw Error('Välj varje tränad färdighet endast en gång.');
}
export function parseCharacter(values,original={}){
  const result=characterDefaults(original);
  for(const key of textFields)if(Object.hasOwn(values,key)){if(typeof values[key]!=='string'||values[key].length>12000)throw Error('Ogiltig text i '+key+'.');result[key]=values[key];}
  if(Object.hasOwn(values,'portrait')){const portrait=values.portrait;if(typeof portrait!=='string'||portrait.length>160_000||portrait!==''&&!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(portrait))throw Error('Porträttet måste vara en JPEG-bild under 120 kB.');result.portrait=portrait;}
  for(const [key,[min,max]] of Object.entries(numericFields))if(Object.hasOwn(values,key)){const value=(typeof values[key]!=='number'&&typeof values[key]!=='string')||values[key]===''?NaN:Number(values[key]);if(!Number.isInteger(value)||value<min||value>max)throw Error('Ogiltigt värde i '+key+'.');result[key]=value;}
  for(const key of choiceFields)if(Object.hasOwn(values,key)){let value=values[key];try{if(typeof value==='string')value=JSON.parse(value);}catch{throw Error('Nivå- eller bakgrundsvalen kunde inte läsas.');}result[key]=value;}
  if(Object.hasOwn(values,'calculationMode'))result.calculationMode=values.calculationMode;
  if(!['automatic','manual'].includes(result.calculationMode))throw Error('Välj automatisk eller manuell beräkning.');
  if(result.calculationMode==='automatic'){
    const limits={level:[1,20],ac:[0,99],initiative:[-30,30],hp:[0,9999],maxHp:[1,9999],tempHp:[0,9999],speed:[0,999],proficiency:[0,20],hitDiceTotal:[0,20],hitDiceRemaining:[0,20],hitDieSize:[4,12],exhaustion:[0,6],spellAttack:[-20,50],spellSaveDc:[0,99],strength:[1,30],dexterity:[1,30],constitution:[1,30],intelligence:[1,30],wisdom:[1,30],charisma:[1,30]};
    for(const [key,[min,max]] of Object.entries(limits))if(result[key]<min||result[key]>max)throw Error('Ogiltigt värde i '+key+'.');
  }
  for(const key of ['manualSkillBonuses','manualSaveBonuses'])if(Object.hasOwn(values,key)){let value=values[key];try{if(typeof value==='string')value=JSON.parse(value);}catch{throw Error('De manuella bonusarna kunde inte läsas.');}if(!value||typeof value!=='object'||Array.isArray(value))throw Error('De manuella bonusarna är ogiltiga.');result[key]=value;}
  for(const key of ['manualSkillBonuses','manualSaveBonuses'])for(const [id,value] of Object.entries(result[key]??{}))if(!/^[a-z-]{1,40}$/.test(id)||!Number.isInteger(Number(value))||Number(value)<-999||Number(value)>999)throw Error('En manuell bonus måste vara ett heltal mellan −999 och 999.');
  if(Object.hasOwn(values,'automaticBaseAbilityScores')){let value=values.automaticBaseAbilityScores;try{if(typeof value==='string')value=JSON.parse(value);}catch{throw Error('Egenskapsvärdena kunde inte läsas.');}result.automaticBaseAbilityScores=value;}
  if(Object.hasOwn(values,'baseAbilityScores')){let scores=values.baseAbilityScores;try{if(typeof scores==='string')scores=JSON.parse(scores);}catch{throw Error('Grundegenskaperna kunde inte läsas.');}if(!scores||typeof scores!=='object'||Array.isArray(scores))throw Error('Grundegenskaperna är ogiltiga.');result.baseAbilityScores=scores;}
  else{result.baseAbilityScores={...(result.baseAbilityScores??{})};for(const ability of ABILITIES)if(Object.hasOwn(values,ability))result.baseAbilityScores[ability]=result[ability];}
  if(result.calculationMode==='automatic')for(const ability of ABILITIES)if(!Number.isInteger(Number(result.baseAbilityScores?.[ability]))||Number(result.baseAbilityScores[ability])<1||Number(result.baseAbilityScores[ability])>30)throw Error('Automatiska grundegenskaper måste vara heltal mellan 1 och 30.');
  if(result.automaticBaseAbilityScores!==null){if(!result.automaticBaseAbilityScores||typeof result.automaticBaseAbilityScores!=='object'||Array.isArray(result.automaticBaseAbilityScores)||ABILITIES.some(ability=>!Number.isInteger(Number(result.automaticBaseAbilityScores[ability]))||Number(result.automaticBaseAbilityScores[ability])<1||Number(result.automaticBaseAbilityScores[ability])>30))throw Error('De sparade automatiska grundegenskaperna är ogiltiga.');}
  if(Object.hasOwn(values,'shieldEquipped'))result.shieldEquipped=values.shieldEquipped===true||values.shieldEquipped==='true'||values.shieldEquipped==='on';
  result.backgroundAbilityChoice=normalizeBackgroundAbilityChoice(result.backgroundAbilityChoice,result.backgroundId);
  result.speciesChoices=normalizeSpeciesChoices({...result.speciesChoices,lineage:result.speciesChoices?.lineage||result.lineage},result.ancestry);
  if(result.calculationMode==='automatic')result.advancementChoices=normalizeAdvancementChoices(result.advancementChoices,result.className);
  result.classSkillProficiencies=normalizeSkillIds(result.classSkillProficiencies);result.backgroundSkillProficiencies=backgroundForId(result.backgroundId)?.skillProficiencies??normalizeSkillIds(result.backgroundSkillProficiencies);
  if(result.calculationMode==='automatic')validateSkillSources(result.classSkillProficiencies,result.backgroundSkillProficiencies,result.className,result.backgroundId);
  const speciesSkill=speciesEffectsFor(result).skill;
  result.skillProficiencies=[...new Set([...result.classSkillProficiencies,...result.backgroundSkillProficiencies,...(speciesSkill?[speciesSkill]:[])])];
  if(result.calculationMode==='automatic')result.expertiseChoices=normalizeExpertiseChoices(result.expertiseChoices,result.className,result.skillProficiencies);
  if(result.calculationMode==='automatic')result.skillExpertise=[...new Set(result.expertiseChoices.filter(item=>item.level<=levelForExperience(Number(result.experiencePoints)||0)).flatMap(item=>item.skills))];
  if(Object.hasOwn(values,'resources')){let resources=values.resources;try{if(typeof resources==='string')resources=JSON.parse(resources);}catch{throw Error('Resurserna kunde inte läsas.');}result.resources=normalizeResources(resources);}
  if(Object.hasOwn(values,'attackEntries')){let attacks=values.attackEntries;try{if(typeof attacks==='string')attacks=JSON.parse(attacks);}catch{throw Error('Attackerna kunde inte läsas.');}result.attackEntries=normalizeAttacks(attacks);}
  for(const [kind,key] of [['features','featureEntries'],['equipment','equipmentEntries'],['spells','spellEntries']])if(Object.hasOwn(values,key)){let entries=values[key];try{if(typeof entries==='string')entries=JSON.parse(entries);}catch{throw Error('Poster i formuläret kunde inte läsas.');}result[key]=normalizeRecords(kind,entries);}
  equipmentState(result,{strict:true});
  result.name=withDefaultResourceName('character',result.name);
  if(result.calculationMode==='automatic'&&result.hitDiceRemaining>result.hitDiceTotal)throw Error('Återstående Hit Dice kan inte överstiga totalen.');
  if(result.calculationMode==='automatic'&&![4,6,8,10,12].includes(result.hitDieSize))throw Error('Välj en giltig Hit Die: d4, d6, d8, d10 eller d12.');
  if(result.calculationMode==='automatic'&&!SRD_ARMOR.some(armor=>armor.id===result.armorId))throw Error('Välj en rustning från listan.');
  if(result.calculationMode==='automatic'&&result.skillExpertise.some(id=>!result.skillProficiencies.includes(id)))throw Error('Expertis kräver träning i samma färdighet.');
  const previous=characterDefaults(original),derived=deriveCharacter(result,{previous,preserveCurrentHp:true});
  if(derived.calculationMode==='automatic'){
    if(derived.subclass&&derived.level<subclassLevelForClass(derived.className)&&derived.subclass!==previous.subclass)throw Error('Underklass väljs först på nivå 3.');
    const classSkills=classSkillRule(derived.className);if(classSkills.count&&derived.classSkillProficiencies.length!==classSkills.count)throw Error(`Välj ${classSkills.count} färdigheter från klassens lista.`);
    if(derived.backgroundId==='custom'&&derived.backgroundSkillProficiencies.length!==2)throw Error('Välj två färdigheter från bakgrunden.');
    if(advancementOpportunities(derived.className,derived.level).some(slot=>!derived.advancementChoices.some(item=>item.level===slot.level)))throw Error('Gör alla nivåval som din nuvarande nivå har låst upp.');
    if(derived.hp>derived.maxHp)throw Error('Nuvarande HP kan inte vara högre än max HP.');
    if(derived.spellPointsCurrent>derived.spellPointsMax)throw Error('Kvarvarande Spell points kan inte överstiga maxvärdet.');
  }
  return derived;
}
