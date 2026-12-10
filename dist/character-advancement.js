// D&D 5e (2024), SRD 5.2.1 class-level choices. Keep progression rules out of the form.
import {classForName,SRD_SKILLS} from './character-rules.js';
const ABILITIES=['strength','dexterity','constitution','intelligence','wisdom','charisma'];

export const CHARACTER_ADVANCEMENT_VERSION='srd-5.2.1-class-advancement-v2';
const STANDARD_ASI_LEVELS=[4,8,12,16];
const ASI_LEVELS={fighter:[4,6,8,12,14,16],rogue:[4,8,10,12,16]};

export function asiLevelsForClass(className){
  const id=classForName(className)?.id;
  return [...(ASI_LEVELS[id]??STANDARD_ASI_LEVELS)];
}
export function subclassLevelForClass(){return 3;}
export function advancementOpportunities(className,level=20){
  const current=Math.max(1,Math.min(20,Math.trunc(Number(level)||1)));
  return [...asiLevelsForClass(className).filter(value=>value<=current).map(value=>({level:value,type:'asi'})),...(current>=19?[{level:19,type:'epic-boon'}]:[])].sort((a,b)=>a.level-b.level);
}

export function normalizeAdvancementChoices(value,className=''){
  if(value===undefined||value===null)return [];
  if(!Array.isArray(value)||value.length>8)throw Error('Nivåvalen är ogiltiga.');
  const seen=new Set();
  return value.map(item=>{
    if(!item||typeof item!=='object'||Array.isArray(item))throw Error('Ett nivåval är ogiltigt.');
    const level=Number(item.level),choice=item.choice;
    if(!Number.isInteger(level)||level<1||level>20||seen.has(level))throw Error('Nivåval måste ha unika nivåer mellan 1 och 20.');seen.add(level);
    const allowed=level===19||asiLevelsForClass(className).includes(level);
    if(!allowed)throw Error(`Klassen får inget nivåval på nivå ${level}.`);
    if(!['asi','feat'].includes(choice))throw Error('Välj egenskapshöjning eller feat för varje nivåval.');
    if(choice==='feat'){
      const featName=typeof item.featName==='string'?item.featName.trim():'';
      if(!featName||featName.length>120)throw Error('Ange namnet på din feat.');
      return {level,choice,featName};
    }
    if(level===19)throw Error('På nivå 19 väljer du en Epic Boon eller annan tillgänglig feat.');
    const scores=item.scores;
    if(!scores||typeof scores!=='object'||Array.isArray(scores))throw Error('Välj hur egenskapshöjningen ska fördelas.');
    const entries=Object.entries(scores).filter(([,amount])=>Number(amount)!==0);
    if(entries.some(([ability,amount])=>!ABILITIES.includes(ability)||![1,2].includes(Number(amount)))||entries.reduce((sum,[,amount])=>sum+Number(amount),0)!==2||entries.length>2||entries.length===2&&entries.some(([,amount])=>Number(amount)!==1))throw Error('Fördela egenskapshöjningen som +2 till en egenskap eller +1 till två olika.');
    return {level,choice,scores:Object.fromEntries(entries.map(([ability,amount])=>[ability,Number(amount)]))};
  }).sort((a,b)=>a.level-b.level);
}

export function advancementAbilityBonuses(choices,level=20){
  const bonuses=Object.fromEntries(ABILITIES.map(ability=>[ability,0]));
  for(const item of choices??[])if(item.choice==='asi'&&item.level<=level)for(const [ability,amount]of Object.entries(item.scores??{}))bonuses[ability]+=Number(amount)||0;
  return bonuses;
}

const expertiseGains={bard:[[2,2],[9,2]],ranger:[[2,1],[9,2]],rogue:[[1,2],[6,2]],wizard:[[2,1]]};
export function expertiseSlotsForClass(className,level=20){
  const id=classForName(className)?.id,current=Math.max(1,Math.min(20,Math.trunc(Number(level)||1)));
  return (expertiseGains[id]??[]).filter(([at])=>at<=current).map(([at,count])=>({level:at,count}));
}
export function normalizeExpertiseChoices(value,className,proficiencies=[]){
  if(value===undefined||value===null)return [];
  if(!Array.isArray(value)||value.length>5)throw Error('Expertisvalen är ogiltiga.');
  const eligible=new Map(expertiseSlotsForClass(className,20).map(item=>[item.level,item.count])),seenLevels=new Set(),seenSkills=new Set(),knownSkills=new Set(SRD_SKILLS.map(item=>item.id)),trained=new Set(proficiencies);
  return value.map(item=>{
    if(!item||typeof item!=='object'||Array.isArray(item))throw Error('Ett expertisval är ogiltigt.');
    const level=Number(item.level),skills=item.skills;
    if(!Number.isInteger(level)||!eligible.has(level)||seenLevels.has(level)||!Array.isArray(skills)||skills.length>eligible.get(level))throw Error('Expertis kan bara väljas vid klassens nivåbundna expertisval.');
    seenLevels.add(level);
    if(skills.some(id=>!knownSkills.has(id)||!trained.has(id)||seenSkills.has(id)))throw Error('Expertis kräver en tränad färdighet som inte redan har expertis.');
    for(const id of skills)seenSkills.add(id);
    return {level,skills:[...skills]};
  }).sort((a,b)=>a.level-b.level);
}
export function expertiseSkillsAtLevel(choices,level=20){
  return [...new Set((choices??[]).filter(item=>item.level<=level).flatMap(item=>item.skills??[]))];
}
