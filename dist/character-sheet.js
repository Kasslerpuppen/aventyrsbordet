import {normalizeAttacks,attackEditorMarkup,bindCharacterAttacks} from './character-attacks.js';
import {SRD_ARMOR,SRD_SPECIES,PHB_2024_SPECIES,SRD_CLASSES,SRD_SUBCLASSES,SRD_SKILLS,PHB_2024_BACKGROUNDS,backgroundForId,classForName,classSkillRule,normalizeResources,speciesTraitsForName} from './character-rules.js';
import {characterResourcesMarkup,bindCharacterResources} from './character-resources.js';
import {ABILITIES,abilityModifier,deriveCharacter,levelForExperience,progressionSummary,savingThrowValues,skillValues,signed} from './character-progression.js';
import {advancementOpportunities,asiLevelsForClass,expertiseSlotsForClass,normalizeAdvancementChoices,normalizeExpertiseChoices,subclassLevelForClass} from './character-advancement.js';
import {normalizeBackgroundAbilityChoice,ORIGIN_ABILITIES} from './character-origin.js';

// Manual and structured sheet for D&D 5e (2024), SRD 5.2.1.
export const srdSpecies=SRD_SPECIES.map(item=>item.label);
export const playableSpecies=PHB_2024_SPECIES.map(item=>item.label);
export const srdClasses=SRD_CLASSES.map(item=>item.label.split(' (')[0]);
export const characterLabels={name:'Namn',player:'Spelare',ancestry:'Art / folkslag',lineage:'Härkomst / variant',size:'Storlek',className:'Klass',subclass:'Underklass',level:'Nivå',experiencePoints:'XP',background:'Bakgrund',backgroundId:'Bakgrund',backgroundName:'Egen bakgrundstitel',backgroundFeat:'Bakgrundens feat',speciesTraits:'Artens egenskaper',skills:'Färdigheter',skillProficiencies:'Tränade färdigheter',skillExpertise:'Färdighetsexpertis',features:'Förmågor och feats',languages:'Språk',defenses:'Försvar',attacks:'Äldre attackanteckningar',attackEntries:'Vapen och attacker',spells:'Besvärjelser',spellSlots:'Spell slots',resources:'Spårade resurser',equipment:'Utrustning',inventory:'Inventory',notes:'Anteckningar',hitDice:'Hit Dice',hitDiceTotal:'Hit Dice totalt',hitDiceRemaining:'Hit Dice kvar',hitDieSize:'Hit Die',deathSaves:'Death Saves',exhaustion:'Utmattning',spellcastingAbility:'Spellcasting ability',spellAttack:'Spell attack bonus',spellSaveDc:'Spell save DC',ac:'AC',armorId:'Rustning',shieldEquipped:'Sköld',initiative:'Initiativ',hp:'HP',maxHp:'Max HP',tempHp:'Tillfälliga HP',speed:'Hastighet',proficiency:'Träningsbonus',strength:'Styrka',dexterity:'Smidighet',constitution:'Fysik',intelligence:'Intelligens',wisdom:'Visdom',charisma:'Karisma',cp:'CP',sp:'SP',ep:'EP',gp:'GP',pp:'PP'};
export const numericFields={level:[1,20,1],experiencePoints:[0,999999999,0],ac:[0,99,10],initiative:[-30,30,0],hp:[0,9999,10],maxHp:[1,9999,10],tempHp:[0,9999,0],speed:[0,999,30],proficiency:[0,20,2],hitDiceTotal:[0,20,1],hitDiceRemaining:[0,20,1],hitDieSize:[4,12,8],exhaustion:[0,6,0],spellAttack:[-20,50,0],spellSaveDc:[0,99,0],strength:[1,30,10],dexterity:[1,30,10],constitution:[1,30,10],intelligence:[1,30,10],wisdom:[1,30,10],charisma:[1,30,10],cp:[0,999999999,0],sp:[0,999999999,0],ep:[0,999999999,0],gp:[0,999999999,0],pp:[0,999999999,0]};
export const textFields=['name','player','ancestry','lineage','size','className','subclass','spellcastingAbility','armorId','backgroundId','backgroundName','backgroundFeat','speciesTraits','background','skills','features','languages','defenses','attacks','spells','spellSlots','equipment','inventory','notes','hitDice','deathSaves'];
export function characterDefaults(character={}){
  const result={...Object.fromEntries(textFields.map(key=>[key,''])),...Object.fromEntries(Object.entries(numericFields).map(([key,[,,value]])=>[key,value])),attackEntries:[],resources:[],skillProficiencies:[],skillExpertise:[],classSkillProficiencies:[],backgroundSkillProficiencies:[],backgroundAbilityChoice:{mode:'three-one',abilities:['strength','dexterity','constitution']},expertiseChoices:[],advancementChoices:[],shieldEquipped:false,armorId:'unarmored',...character};
  if(!Object.hasOwn(character,'hitDieSize'))result.hitDieSize=classForName(result.className)?.hitDie??8;
  if(!Object.hasOwn(character,'hitDiceTotal'))result.hitDiceTotal=result.level;
  if(!Object.hasOwn(character,'hitDiceRemaining'))result.hitDiceRemaining=result.hitDiceTotal;
  result.attackEntries=normalizeAttacks(character.attackEntries);result.resources=normalizeResources(character.resources);
  result.backgroundAbilityChoice=normalizeBackgroundAbilityChoice(result.backgroundAbilityChoice,result.backgroundId);
  result.classSkillProficiencies=normalizeSkillIds(result.classSkillProficiencies);result.backgroundSkillProficiencies=backgroundForId(result.backgroundId)?.skillProficiencies??normalizeSkillIds(result.backgroundSkillProficiencies);
  validateSkillSources(result.classSkillProficiencies,result.backgroundSkillProficiencies,result.className,result.backgroundId);
  result.skillProficiencies=[...new Set([...result.classSkillProficiencies,...result.backgroundSkillProficiencies])];
  result.expertiseChoices=normalizeExpertiseChoices(result.expertiseChoices,result.className,result.skillProficiencies);
  result.skillExpertise=[...new Set(result.expertiseChoices.filter(item=>item.level<=result.level).flatMap(item=>item.skills))];
  return deriveCharacter(result);
}
function normalizeSkillIds(value){if(!Array.isArray(value)||value.length>SRD_SKILLS.length||value.some(id=>!SRD_SKILLS.some(skill=>skill.id===id))||new Set(value).size!==value.length)throw Error('Färdighetsvalen är ogiltiga.');return [...value];}
function validateSkillSources(classSkills,backgroundSkills,className,backgroundId=''){
  const rule=classSkillRule(className),all=new Set(classSkills);
  if(classSkills.length>rule.count||classSkills.some(id=>!rule.options.includes(id)))throw Error('Välj färdigheter som finns på klassens lista och håll dig till antalet val.');
  if(backgroundSkills.length>2)throw Error('En bakgrund ger högst två färdighetsträningar.');
  if(backgroundId&&!backgroundForId(backgroundId)&&backgroundId!=='custom')throw Error('Välj en bakgrund från listan eller Anpassad.');
  if(!backgroundId&&backgroundSkills.length)throw Error('Välj en bakgrund innan bakgrundens färdigheter anges.');
  if(backgroundSkills.some(id=>all.has(id)))throw Error('Välj varje tränad färdighet endast en gång.');
}
export function parseCharacter(values,original={}){
  const result=characterDefaults(original);
  for(const key of textFields)if(Object.hasOwn(values,key)){
    if(typeof values[key]!=='string'||values[key].length>12000)throw Error('Ogiltig text i '+key+'.');
    result[key]=values[key];
  }
  if(Object.hasOwn(values,'backgroundAbilityChoice')){
    let choice=values.backgroundAbilityChoice;try{if(typeof choice==='string')choice=JSON.parse(choice);}catch{throw Error('Bakgrundens egenskapshöjningar kunde inte läsas.');}
    result.backgroundAbilityChoice=normalizeBackgroundAbilityChoice(choice,result.backgroundId);
  }else result.backgroundAbilityChoice=normalizeBackgroundAbilityChoice(result.backgroundAbilityChoice,result.backgroundId);
  for(const [key,[min,max]] of Object.entries(numericFields))if(Object.hasOwn(values,key)){
    const value=(typeof values[key]!=='number'&&typeof values[key]!=='string')||values[key]===''?NaN:Number(values[key]);
    if(!Number.isInteger(value)||value<min||value>max)throw Error('Ogiltigt värde i '+key+'.');
    result[key]=value;
  }
  if(Object.hasOwn(values,'advancementChoices')){
    let choices=values.advancementChoices;try{if(typeof choices==='string')choices=JSON.parse(choices);}catch{throw Error('Nivåvalen kunde inte läsas.');}
    result.advancementChoices=normalizeAdvancementChoices(choices,result.className);
  }
  result.baseAbilityScores={...(result.baseAbilityScores??{})};
  for(const ability of ABILITIES)if(Object.hasOwn(values,ability))result.baseAbilityScores[ability]=result[ability];
  for(const key of ['classSkillProficiencies','backgroundSkillProficiencies','expertiseChoices'])if(Object.hasOwn(values,key)){
    let list=values[key];try{if(typeof list==='string')list=JSON.parse(list);}catch{throw Error('Färdighetsvalen kunde inte läsas.');}
    result[key]=list;
  }
  result.classSkillProficiencies=normalizeSkillIds(result.classSkillProficiencies);result.backgroundSkillProficiencies=backgroundForId(result.backgroundId)?.skillProficiencies??normalizeSkillIds(result.backgroundSkillProficiencies);
  validateSkillSources(result.classSkillProficiencies,result.backgroundSkillProficiencies,result.className,result.backgroundId);
  result.skillProficiencies=[...new Set([...result.classSkillProficiencies,...result.backgroundSkillProficiencies])];
  result.expertiseChoices=normalizeExpertiseChoices(result.expertiseChoices,result.className,result.skillProficiencies);
  result.skillExpertise=[...new Set(result.expertiseChoices.filter(item=>item.level<=levelForExperience(Number(result.experiencePoints)||0)).flatMap(item=>item.skills))];
  if(Object.hasOwn(values,'shieldEquipped'))result.shieldEquipped=values.shieldEquipped===true||values.shieldEquipped==='true'||values.shieldEquipped==='on';
  if(result.hitDiceRemaining>result.hitDiceTotal)throw Error('Återstående Hit Dice kan inte överstiga totalen.');
  if(![4,6,8,10,12].includes(result.hitDieSize))throw Error('Välj en giltig Hit Die: d4, d6, d8, d10 eller d12.');
  if(!SRD_ARMOR.some(armor=>armor.id===result.armorId))throw Error('Välj en rustning från listan.');
  if(Object.hasOwn(values,'resources')){
    let resources=values.resources;try{if(typeof resources==='string')resources=JSON.parse(resources);}catch{throw Error('Resurserna kunde inte läsas.');}
    result.resources=normalizeResources(resources);
  }else result.resources=normalizeResources(result.resources);
  if(Object.hasOwn(values,'attackEntries'))result.attackEntries=normalizeAttacks(values.attackEntries);
  if(!result.name.trim())throw Error('Ange rollpersonens namn.');
  if(result.skillExpertise.some(id=>!result.skillProficiencies.includes(id)))throw Error('Expertis kräver träning i samma färdighet.');
  const derived=deriveCharacter(result,{previous:characterDefaults(original),preserveCurrentHp:true});
  if(derived.subclass&&derived.level<subclassLevelForClass(derived.className)&&derived.subclass!==characterDefaults(original).subclass)throw Error('Underklass väljs först på nivå 3.');
  const classSkills=classSkillRule(derived.className);
  if(classSkills.count&&derived.classSkillProficiencies.length!==classSkills.count)throw Error(`Välj ${classSkills.count} färdigheter från klassens lista.`);
  if(derived.backgroundId==='custom'&&derived.backgroundSkillProficiencies.length!==2)throw Error('Välj två färdigheter från bakgrunden.');
  for(const slot of expertiseSlotsForClass(derived.className,derived.level))if((derived.expertiseChoices.find(item=>item.level===slot.level)?.skills.length??0)!==slot.count)throw Error(`Välj ${slot.count} expertisval på klassnivå ${slot.level}.`);
  const earnedChoices=advancementOpportunities(derived.className,derived.level);
  if(earnedChoices.some(slot=>!derived.advancementChoices.some(item=>item.level===slot.level)))throw Error('Gör alla nivåval som din nuvarande nivå har låst upp.');
  if(derived.hp>derived.maxHp)throw Error('Nuvarande HP kan inte vara högre än max HP.');
  return derived;
}
export function bindCharacterSheet(form,character,onDirty=()=>{}){
  if(!form)return;bindCharacterAttacks(form,character,onDirty);bindCharacterResources(form,character,onDirty);
  const calculatedKeys=new Set(['className','ancestry','experiencePoints',...ABILITIES,'armorId','shieldEquipped','spellcastingAbility']);
  const speciesTraitsField=form.querySelector('[name="speciesTraits"]');
  if(speciesTraitsField&&!speciesTraitsField.value.trim())speciesTraitsField.value=speciesTraitsForName(character.ancestry);
  if(speciesTraitsField)character.speciesTraits=speciesTraitsField.value;
  let previousCalculated=structuredClone(character),lastClassName=character.className,lastBackgroundId=character.backgroundId,lastSpeciesName=character.ancestry;
  const updateCalculated=(refreshChoices=false)=>{
    const formData=new FormData(form);
    for(const key of textFields)if(formData.has(key))character[key]=formData.get(key);
    const speciesPicker=form.querySelector('[data-species-picker]'),customSpecies=form.querySelector('[data-custom-ancestry]'),customSpeciesWrap=form.querySelector('[data-custom-species]'),previousSpeciesName=lastSpeciesName;
    if(speciesPicker){const custom=speciesPicker.value==='__custom';if(customSpeciesWrap)customSpeciesWrap.hidden=!custom;character.ancestry=custom?(customSpecies?.value??''):speciesPicker.value;const ancestryValue=form.querySelector('[name="ancestry"]');if(ancestryValue)ancestryValue.value=character.ancestry;}
    if(String(character.ancestry??'')!==String(previousSpeciesName??'')){
      const traitsField=form.querySelector('[name="speciesTraits"]'),currentTraits=traitsField?.value??'',oldTemplate=speciesTraitsForName(previousSpeciesName),newTemplate=speciesTraitsForName(character.ancestry);
      if(traitsField){
        let nextTraits=currentTraits;
        if(oldTemplate&&currentTraits.startsWith(oldTemplate))nextTraits=[newTemplate,currentTraits.slice(oldTemplate.length).trim()].filter(Boolean).join('\n\n');
        else if(!currentTraits.trim()||!oldTemplate)nextTraits=[newTemplate,currentTraits.trim()].filter(Boolean).join('\n\n');
        traitsField.value=nextTraits;character.speciesTraits=nextTraits;
      }
      lastSpeciesName=character.ancestry;
    }
    for(const key of Object.keys(numericFields))if(formData.has(key)&&formData.get(key)!=='')character[key]=Number(formData.get(key));
    if(character.backgroundId!==lastBackgroundId){
      const fixedSkills=new Set(backgroundForId(character.backgroundId)?.skillProficiencies??[]);
      form.querySelectorAll('[data-class-skill-slot]').forEach(input=>{if(fixedSkills.has(input.value))input.value='';});
      lastBackgroundId=character.backgroundId;
    }
    character.backgroundAbilityChoice=readOriginChoice(form,character.backgroundAbilityChoice,character.backgroundId);
    character.baseAbilityScores={...(character.baseAbilityScores??{})};
    for(const ability of ABILITIES){const input=form.querySelector(`[name="${ability}"]`);if(input)character.baseAbilityScores[ability]=Number(input.value)||10;}
    character.shieldEquipped=form.querySelector('input[type="checkbox"][name="shieldEquipped"]')?.checked??false;
    const skillChoices=readSkillInputs(form,character.expertiseChoices,character.className,character.backgroundId);
    character.classSkillProficiencies=skillChoices.classSkills;character.backgroundSkillProficiencies=skillChoices.backgroundSkills;
    validateSkillSources(character.classSkillProficiencies,character.backgroundSkillProficiencies,character.className,character.backgroundId);
    character.skillProficiencies=[...new Set([...character.classSkillProficiencies,...character.backgroundSkillProficiencies])];
    character.expertiseChoices=skillChoices.expertiseChoices;
    const choices=readAdvancementInputs(form,character.advancementChoices,character.className);
    character.advancementChoices=choices.complete;
    const updated=deriveCharacter(character,{previous:previousCalculated,preserveCurrentHp:true});
    Object.assign(character,updated);previousCalculated=structuredClone(updated);
    for(const key of ['level','proficiency','initiative','maxHp','ac','speed','hitDiceTotal','hitDiceRemaining','hitDieSize','spellAttack','spellSaveDc']){
      const input=form.querySelector(`[name="${key}"]`);if(input){input.value=character[key];input.readOnly=isCalculatedField(key,character);}
    }
    const hp=form.querySelector('[name="hp"]');if(hp)hp.value=character.hp;
    form.querySelectorAll('[data-ability-total]').forEach(node=>{node.textContent=character[node.dataset.abilityTotal];});
    const spellAbility=form.querySelector('[name="spellcastingAbility"]');if(spellAbility){spellAbility.value=character.spellcastingAbility;spellAbility.readOnly=!!classForName(character.className)?.spellAbility;}
    const subclass=form.querySelector('[name="subclass"]');if(subclass){subclass.disabled=character.level<subclassLevelForClass(character.className);subclass.placeholder=subclass.disabled?'Tillgänglig från nivå 3':'Välj underklass';}
    const acSummary=form.querySelector('[data-combat-ac]');if(acSummary)acSummary.textContent=character.ac;
    form.querySelectorAll('[data-ability-modifier]').forEach(node=>{node.textContent=signed(abilityModifier(character[node.dataset.abilityModifier]));});
    form.querySelectorAll('[data-save-value]').forEach(node=>{const value=savingThrowValues(character).find(item=>item.ability===node.dataset.saveValue);node.textContent=signed(value?.bonus??0);});
    const skills=skillValues(character);form.querySelectorAll('[data-skill-value]').forEach(node=>{const value=skills.find(item=>item.id===node.dataset.skillValue);node.textContent=signed(value?.bonus??0);});
    const summary=form.querySelector('[data-progression-summary]');if(summary)summary.innerHTML=progressionMarkup(character);
    const hiddenAdvancement=form.querySelector('[name="advancementChoices"]');if(hiddenAdvancement)hiddenAdvancement.value=JSON.stringify(choices.serialized);
    form.querySelectorAll('[data-advancement-level]').forEach(row=>{
      const kind=row.querySelector('[data-advancement-kind]')?.value??'';
      row.querySelectorAll('[data-advancement-group]').forEach(group=>{group.hidden=group.dataset.advancementGroup!==kind;});
    });
    if(refreshChoices){const panel=form.querySelector('[data-advancement-panel]');if(panel)panel.innerHTML=advancementMarkup(character);const skillPanel=form.querySelector('[data-skill-options]');if(skillPanel)skillPanel.innerHTML=skillOptionsMarkup(character);}
    const originPanel=form.querySelector('[data-background-origin]');if(originPanel)originPanel.innerHTML=backgroundOriginMarkup(character);
    const featInput=form.querySelector('[name="backgroundFeat"]');if(featInput){featInput.value=character.backgroundFeat;featInput.readOnly=!!backgroundForId(character.backgroundId);}
    const originChoice=form.querySelector('[name="backgroundAbilityChoice"]');if(originChoice)originChoice.value=JSON.stringify(character.backgroundAbilityChoice);
  };
  updateCalculated();
  form.addEventListener('input',event=>{
    const key=event.target.name;
    if(event.target.matches('[data-skill-trained]')&&!event.target.checked){const expertise=form.querySelector(`[data-skill-expertise="${event.target.dataset.skillTrained}"]`);if(expertise)expertise.checked=false;}
    if(key==='className'&&event.target.value!==lastClassName){
      character.subclass='';
      character.classSkillProficiencies=[];character.expertiseChoices=[];
      const subclass=form.querySelector('[name="subclass"]');if(subclass)subclass.value='';
      form.querySelectorAll('[data-class-skill-slot],[data-expertise-slot-level]').forEach(input=>{input.value='';});
      lastClassName=event.target.value;
    }
    const choiceInput=event.target.matches('[data-advancement-kind],[data-advancement-score],[data-advancement-feat]'),skillInput=event.target.matches('[data-class-skill-slot],[data-background-skill-slot],[data-expertise-slot-level]'),originInput=event.target.matches('[data-origin-mode],[data-origin-plus2],[data-origin-plus1],[data-origin-ability]'),speciesInput=event.target.matches('[data-species-picker],[data-custom-ancestry]');
    if(calculatedKeys.has(key)||key==='backgroundId'||choiceInput||skillInput||originInput||speciesInput)updateCalculated(key==='className'||key==='experiencePoints'||key==='backgroundId'||skillInput||originInput);
    else if(key==='proficiency')character[key]=Number(event.target.value)||0;
    const hidden=form.querySelector('[name="attackEntries"]');if(!hidden)return;
    let attacks;try{attacks=normalizeAttacks(hidden.value);}catch{return;}
    form.querySelectorAll('.attack-card').forEach((card,index)=>{
      const attack=attacks[index];if(!attack)return;
      const abilityModifier=Math.floor((Number(character[attack.ability]??10)-10)/2),attackBonus=abilityModifier+(attack.proficient?Number(character.proficiency??0):0)+attack.attackAdjustment;
      const damageBonus=(attack.addAbilityDamage?abilityModifier:0)+attack.damageAdjustment,dice=attack.twoHanded&&attack.versatileDamage?attack.versatileDamage:attack.damageDice;
      const damage=dice+(damageBonus?(damageBonus>0?'+':'')+damageBonus:'');
      const range=attack.normalRange?`${attack.normalRange}/${attack.longRange} fot`:attack.reach?`${attack.reach} fot räckvidd`:'—';
      const summary=card.querySelector('.attack-summary small');if(summary)summary.textContent=`${attackBonus>=0?'+':''}${attackBonus} träff · ${damage} · ${range}`;
    });onDirty();
  });
}

const abilityNames={strength:'Styrka',dexterity:'Smidighet',constitution:'Fysik',intelligence:'Intelligens',wisdom:'Visdom',charisma:'Karisma'};
function progressionMarkup(character){
  const summary=progressionSummary(character),levelText=summary.next?`${character.experiencePoints} / ${summary.next} XP · ${summary.remaining} XP till nivå ${summary.level+1}`:`${character.experiencePoints} XP · högsta nivån`;
  return `<div class="progression-line"><strong>Nivå ${summary.level}</strong><span>${levelText}</span></div><div class="progression-track"><i style="width:${summary.progress}%"></i></div>`;
}
function skillOptionsMarkup(character){
  const rule=classSkillRule(character.className),classChoices=character.classSkillProficiencies??[],backgroundChoices=character.backgroundSkillProficiencies??[],background=backgroundForId(character.backgroundId),available=[...new Set([...classChoices,...backgroundChoices])],expertise=new Map((character.expertiseChoices??[]).map(item=>[item.level,item.skills])),options=(ids,selected)=>'<option value="">Välj färdighet</option>'+ids.map(id=>{const skill=SRD_SKILLS.find(item=>item.id===id);return `<option value="${id}" ${selected===id?'selected':''}>${skill.label}</option>`;}).join('');
  const classRows=Array.from({length:rule.count},(_,index)=>`<label>${index+1}. klassfärdighet<select data-class-skill-slot="${index}">${options(rule.options.filter(id=>!backgroundChoices.includes(id)),classChoices[index]??'')}</select></label>`).join('');
  const backgroundRows=background?`<p class="background-skill-list">${background.skillProficiencies.map(id=>SRD_SKILLS.find(item=>item.id===id)?.label).join(' · ')}</p>`:character.backgroundId==='custom'?Array.from({length:2},(_,index)=>`<label>${index+1}. bakgrundsfärdighet<select data-background-skill-slot="${index}">${options(SRD_SKILLS.map(item=>item.id).filter(id=>!classChoices.includes(id)),backgroundChoices[index]??'')}</select></label>`).join(''):'<p>Välj en bakgrund för att lägga till dess färdigheter.</p>';
  const expertiseRows=expertiseSlotsForClass(character.className,character.level).map(slot=>Array.from({length:slot.count},(_,index)=>`<label>Nivå ${slot.level} · expertis ${index+1}<select data-expertise-slot-level="${slot.level}" data-expertise-slot-index="${index}">${options(available,expertise.get(slot.level)?.[index]??'')}</select></label>`).join('')).join('');
  const skills=skillValues(character),classHelp=rule.count?`Välj ${rule.count} från klassens lista. Bakgrundsfärdigheter kan inte väljas igen.`:'Klassen har inga registrerade klassval.';
  return '<div class="skill-source-choices"><div><h5>Klassens färdigheter</h5><p>'+classHelp+'</p>'+classRows+'</div><div><h5>Bakgrundens färdigheter</h5><p>'+(character.backgroundId==='custom'?'Välj två från valfri bakgrund.':background?'Ges automatiskt av '+background.label+'.':'Välj bakgrund eller Anpassad.')+'</p>'+backgroundRows+'</div><div><h5>Expertis</h5><p>Val visas när klassen låser upp dem och kräver en redan tränad färdighet.</p>'+expertiseRows+'</div></div><div class="derived-grid skill-grid">'+skills.map(skill=>`<div class="derived-row"><span>${skill.label}${skill.proficient?' · träning':''}${skill.expertise?' · expertis':''}</span><strong data-skill-value="${skill.id}">${signed(skill.bonus)}</strong></div>`).join('')+'</div>';
}
function readSkillInputs(form,previousChoices,className,backgroundId){
  const distinct=(values,blocked=new Set())=>{const used=new Set(blocked);return values.map(input=>{const value=input.value;if(!value||used.has(value)){if(value)input.value='';return '';}used.add(value);return value;}).filter(Boolean);};
  const classSkills=distinct([...form.querySelectorAll('[data-class-skill-slot]')]);
  const backgroundSkills=backgroundForId(backgroundId)?.skillProficiencies??(backgroundId==='custom'?distinct([...form.querySelectorAll('[data-background-skill-slot]')],new Set(classSkills)):[]);
  const trained=new Set([...classSkills,...backgroundSkills]),choices=new Map((previousChoices??[]).map(item=>[item.level,item])),expertiseUsed=new Set();
  for(const levelText of new Set([...form.querySelectorAll('[data-expertise-slot-level]')].map(input=>input.dataset.expertiseSlotLevel))){
    const level=Number(levelText),ids=distinct([...form.querySelectorAll(`[data-expertise-slot-level="${levelText}"]`)],expertiseUsed).filter(id=>trained.has(id));
    for(const id of ids)expertiseUsed.add(id);
    if(ids.length)choices.set(level,{level,skills:ids});else choices.delete(level);
  }
  const taken=new Set(),cleaned=[...choices.values()].sort((a,b)=>a.level-b.level).map(item=>({level:item.level,skills:item.skills.filter(id=>trained.has(id)&&!taken.has(id)).filter(id=>(taken.add(id),true))})).filter(item=>item.skills.length);
  const expertiseChoices=normalizeExpertiseChoices(cleaned,className,[...trained]);
  return {classSkills,backgroundSkills,expertiseChoices};
}
function saveOptionsMarkup(character){
  return '<div class="derived-grid save-grid">'+savingThrowValues(character).map(save=>`<div class="derived-row"><span>${abilityNames[save.ability]}${save.proficient?' · träning':''}</span><strong data-save-value="${save.ability}">${signed(save.bonus)}</strong></div>`).join('')+'</div>';
}
function backgroundPickerMarkup(character){
  return `<label>Bakgrund<select name="backgroundId"><option value="" ${character.backgroundId===''?'selected':''}>Välj bakgrund</option>${PHB_2024_BACKGROUNDS.map(item=>`<option value="${item.id}" ${character.backgroundId===item.id?'selected':''}>${item.label}</option>`).join('')}<option value="custom" ${character.backgroundId==='custom'?'selected':''}>Annan / anpassad</option></select></label>`;
}
function speciesPickerMarkup(character){
  const normalize=value=>String(value??'').toLowerCase().split(' (')[0].trim(),selected=PHB_2024_SPECIES.find(item=>item.id===normalize(character.ancestry)||normalize(item.label)===normalize(character.ancestry)),custom=!selected&&Boolean(String(character.ancestry??'').trim());
  const options=PHB_2024_SPECIES.map(item=>`<option value="${escapeHtml(item.label)}" ${selected?.id===item.id?'selected':''}>${escapeHtml(item.label)}</option>`).join('');
  return `<label>Art / folkslag<select aria-label="Art / folkslag" data-species-picker><option value="" ${!selected&&!custom?'selected':''}>Välj art</option>${options}<option value="__custom" ${custom?'selected':''}>Annan / anpassad art</option></select></label><input type="hidden" name="ancestry" value="${escapeHtml(selected?.label??character.ancestry??'')}"><label data-custom-species ${custom?'':'hidden'}>Egen art<input aria-label="Egen art" data-custom-ancestry maxlength="140" value="${escapeHtml(custom?character.ancestry:'')}" placeholder="Skriv artens namn"></label>`;
}
function backgroundOriginMarkup(character){
  const choice=normalizeBackgroundAbilityChoice(character.backgroundAbilityChoice,character.backgroundId),standard=backgroundForId(character.backgroundId),options=ORIGIN_ABILITIES.map(id=>`<option value="${id}">${abilityNames[id]}</option>`).join('');
  const customScores=character.backgroundId==='custom'?`<div class="origin-custom-scores">${[0,1,2].map(index=>`<label>Egenskap ${index+1}<select data-origin-ability="${index}">${options.replace(`value="${choice.abilities[index]}"`,`value="${choice.abilities[index]}" selected`)}</select></label>`).join('')}</div>`:'';
  const available=standard?.abilityScores??choice.abilities,scoreOptions=available.map(id=>`<option value="${id}" ${choice.plus2===id?'selected':''}>${abilityNames[id]}</option>`).join('');
  const scoreOptionsPlus1=available.map(id=>`<option value="${id}" ${choice.plus1===id?'selected':''}>${abilityNames[id]}</option>`).join('');
  const adjustment=character.backgroundId?`<label>Bakgrundens egenskapshöjning<select data-origin-mode><option value="three-one" ${choice.mode==='three-one'?'selected':''}>+1 till alla tre (${available.map(id=>abilityNames[id]).join(', ')})</option><option value="two-one" ${choice.mode==='two-one'?'selected':''}>+2 till en och +1 till en annan</option></select></label>${customScores}${choice.mode==='two-one'?`<div class="origin-custom-scores"><label>+2 till<select data-origin-plus2>${scoreOptions}</select></label><label>+1 till<select data-origin-plus1>${scoreOptionsPlus1}</select></label></div>`:'<p class="field-help">Bakgrundens tre poäng läggs till dina grundvärden och räknas in i alla bonusar.</p>'}`:'<p class="field-help">Välj bakgrund för att lägga till dess egenskapshöjningar och ursprungsfeat.</p>';
  return `<div class="background-origin-choices"><input type="hidden" name="backgroundAbilityChoice" value='${escapeHtml(JSON.stringify(choice))}'><h4>Bakgrundens regler</h4>${adjustment}<label>Bakgrundens feat<input type="text" name="backgroundFeat" maxlength="120" value="${escapeHtml(standard?.originFeat??character.backgroundFeat??'')}" ${standard?'readonly aria-readonly="true"':''} placeholder="Välj eller skriv feat"></label>${standard?'<p class="field-help">Featen följer vald bakgrund. Alert och Tough påverkar även initiativ respektive max HP automatiskt.</p>':'<p class="field-help">Anpassad bakgrund: ange eventuell feat själv. Artens övriga egenskaper antecknas separat.</p>'}</div>`;
}
function readOriginChoice(form,previous,backgroundId){
  const saved=normalizeBackgroundAbilityChoice(previous,backgroundId),mode=form.querySelector('[data-origin-mode]')?.value??saved.mode;
  const abilities=backgroundId==='custom'?[...form.querySelectorAll('[data-origin-ability]')].map(input=>input.value):saved.abilities;
  return normalizeBackgroundAbilityChoice({mode,abilities,plus2:form.querySelector('[data-origin-plus2]')?.value??saved.plus2,plus1:form.querySelector('[data-origin-plus1]')?.value??saved.plus1},backgroundId);
}
function escapeHtml(value){return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function scoreOption(value='',amounts=[1,2]){
  return '<option value="">Välj egenskap</option>'+ABILITIES.flatMap(ability=>amounts.map(amount=>`<option value="${ability}:${amount}" ${value===`${ability}:${amount}`?'selected':''}>${abilityNames[ability]} +${amount}</option>`)).join('');
}
function advancementMarkup(character){
  const choices=new Map((character.advancementChoices??[]).map(item=>[item.level,item]));
  const rows=advancementOpportunities(character.className,character.level).map(slot=>{
    const saved=choices.get(slot.level),epic=slot.type==='epic-boon',choice=saved?.choice??'';
    const scores=saved?.scores??{},scoreEntries=Object.entries(scores),one=scoreEntries[0]??[],two=scoreEntries[1]??[];
    return `<article class="advancement-choice" data-advancement-level="${slot.level}"><strong>Nivå ${slot.level} · ${epic?'Epic Boon / feat':'nivåval'}</strong>${epic?'<input type="hidden" data-advancement-kind value="feat">':'<label>Välj <select data-advancement-kind><option value="">Inte valt</option><option value="asi" '+(choice==='asi'?'selected':'')+'>Egenskapshöjning</option><option value="feat" '+(choice==='feat'?'selected':'')+'>Feat</option></select></label>'}<div data-advancement-group="asi" ${choice==='asi'?'':'hidden'}><label>Första höjningen <select data-advancement-score="one">${scoreOption(one.length?`${one[0]}:${one[1]}`:'',[1,2])}</select></label><label>Andra höjningen <select data-advancement-score="two">${scoreOption(two.length?`${two[0]}:${two[1]}`:'',[1])}</select></label><small>Välj +2 till en egenskap eller +1 till två olika. Maxvärde 20.</small></div><div data-advancement-group="feat" ${choice==='feat'?'':'hidden'}><label>${epic?'Epic Boon eller annan feat':'Feat'} <input type="text" data-advancement-feat maxlength="120" value="${escapeHtml(saved?.featName??'')}" placeholder="Skriv featens namn"></label></div></article>`;
  });
  const future=[...asiLevelsForClass(character.className).filter(level=>level>character.level),...(character.level<19?[19]:[])].sort((a,b)=>a-b)[0];
  const help=rows.length?'':'<p class="field-help">Nästa klassval kommer på nivå '+(future??'20')+'; underklass väljs på nivå 3.</p>';
  return '<input type="hidden" name="advancementChoices" value="'+escapeHtml(JSON.stringify(character.advancementChoices??[]))+'"><div class="advancement-choices">'+rows.join('')+'</div>'+help;
}
function readAdvancementInputs(form,previousChoices,className){
  const choices=new Map((previousChoices??[]).map(item=>[item.level,item]));
  for(const row of form.querySelectorAll('[data-advancement-level]')){
    const level=Number(row.dataset.advancementLevel),kind=row.querySelector('[data-advancement-kind]')?.value??'';
    if(!kind){choices.delete(level);continue;}
    if(kind==='feat'){
      choices.set(level,{level,choice:'feat',featName:row.querySelector('[data-advancement-feat]')?.value.trim()??''});continue;
    }
    const selected=[...row.querySelectorAll('[data-advancement-score]')].map(input=>input.value).filter(Boolean).map(value=>value.split(':'));
    choices.set(level,{level,choice:'asi',scores:Object.fromEntries(selected.map(([ability,amount])=>[ability,Number(amount)]))});
  }
  const serialized=[...choices.values()].sort((a,b)=>a.level-b.level),complete=serialized.filter(item=>{
    try{normalizeAdvancementChoices([item],className);return true;}catch{return false;}
  });
  return {serialized,complete};
}
function isKnownSpecies(value){const text=String(value??'').toLowerCase();return PHB_2024_SPECIES.some(item=>item.id===text||item.label.split(' (')[0].toLowerCase()===text.split(' (')[0]);}
function isCalculatedField(key,character){
  const klass=classForName(character.className),spellAbility=String(character.spellcastingAbility??'').toLowerCase();
  if(['level','proficiency','initiative','ac','hitDiceTotal'].includes(key))return true;
  if(['maxHp','hitDieSize'].includes(key))return Boolean(klass);
  if(key==='speed')return isKnownSpecies(character.ancestry);
  if(['spellAttack','spellSaveDc'].includes(key))return Boolean(klass?.spellAbility)||Boolean(!klass&&ABILITIES.includes(spellAbility));
  return false;
}

export function characterFormMarkup(character,{field,area,pair}){
  const p=characterDefaults(character);
  const number=(label,key)=>{const [min,max]=numericFields[key];const readonly=isCalculatedField(key,p)?' readonly aria-readonly="true"':'';const value=ABILITIES.includes(key)?p.baseAbilityScores[key]:p[key];const html=field(ABILITIES.includes(key)?`${label} · grundvärde`:label,key,value,`type="number" min="${min}" max="${max}"${readonly}`);return ABILITIES.includes(key)?html+`<small class="ability-modifier">Nuvarande värde <b data-ability-total="${key}">${p[key]}</b> · bonus <b data-ability-modifier="${key}">${signed(abilityModifier(p[key]))}</b></small>`:html;};
  const heading=(id,label,help='')=>`<section class="sheet-section" id="sheet-${id}"><div class="sheet-section-head"><h3>${label}</h3>${help?`<p>${help}</p>`:''}</div>`;
  const end='</section>';
  const nav='<nav class="sheet-nav" aria-label="Rollpersonens blad"><a href="#sheet-identity">Identitet</a><a href="#sheet-abilities">Värden</a><a href="#sheet-combat">Strid</a><a href="#sheet-features">Förmågor</a><a href="#sheet-magic">Magi</a><a href="#sheet-gear">Utrustning</a></nav>';
  const oldAttacks=p.attacks?`<details class="legacy-attack-notes"><summary>Äldre fritextanteckningar om attacker</summary>${area('Sparade anteckningar · de raderas inte','attacks',p.attacks)}<p class="field-help">Lägg till motsvarande poster ovan när du vill använda tärningsslag och tydliga vapenegenskaper.</p></details>`:'';
  return '<p class="field-help sheet-baseline">D&amp;D 5e (2024) · SRD 5.2.1 med bakgrunder från Player’s Handbook. Fyll i det som är relevant; attacker och vanliga värden hjälper bladet direkt under spel.</p>'+nav+
    heading('identity','Identitet och ursprung','Rollpersonens namn och grundläggande sammanhang.')+
    field('Rollpersonens namn','name',p.name,'maxlength="140" placeholder="Skriv rollpersonens namn"')+pair(field('Spelare','player',p.player,'placeholder="Spelarens namn"'),speciesPickerMarkup(p))+'<p class="field-help">Välj bland alla tio spelbara arter i 2024 års Player’s Handbook. Anpassad art kan anges i fritext; artens egenskaper antecknas längre ner.</p><datalist id="srd-classes">'+srdClasses.map(name=>'<option value="'+name+'"></option>').join('')+'</datalist><datalist id="srd-subclasses">'+SRD_SUBCLASSES.map(item=>'<option value="'+item.label+'"></option>').join('')+'</datalist>'+pair(field('Härkomst / variant','lineage',p.lineage,'placeholder="Exempelvis skogsalv"'),field('Storlek','size',p.size,'placeholder="Liten eller medelstor"'))+pair(field('Klass','className',p.className,'list="srd-classes" placeholder="Välj klass"'),number('Nivå','level'))+field('Erfarenhetspoäng · XP','experiencePoints',p.experiencePoints,'type="number" min="0" max="999999999" step="1"')+'<div data-progression-summary>'+progressionMarkup(p)+'</div><div class="level-up-guide"><h4>Nivåval</h4><p>Här visas val som låses upp av klassnivån. Egenskapshöjningar räknas in i bonusar, AC, färdigheter och besvärjelser. Färdighetsval ges av särskilda klassförmågor.</p><div data-advancement-panel>'+advancementMarkup(p)+'</div></div>'+pair(field('Underklass','subclass',p.subclass,'list="srd-subclasses" placeholder="'+(p.level<3?'Tillgänglig från nivå 3':'Välj underklass')+'"'+(p.level<3?' disabled':'')),backgroundPickerMarkup(p))+pair(field('Egen bakgrundstitel','backgroundName',p.backgroundName,'placeholder="Används för Anpassad"'),area('Bakgrundsanteckningar','background',p.background))+'<div data-background-origin>'+backgroundOriginMarkup(p)+'</div>'+end+
    heading('abilities','Grundegenskaper','Bonusar beräknas automatiskt från värdena.')+
    pair(number('Styrka','strength'),number('Smidighet','dexterity'))+pair(number('Fysik','constitution'),number('Intelligens','intelligence'))+pair(number('Visdom','wisdom'),number('Karisma','charisma'))+number('Träningsbonus','proficiency')+end+
    heading('combat','Strid och försvar','Snabböversikt, attacker och resurser som ofta behövs under spel.')+
    `<div class="sheet-combat-summary"><span><small>HP</small><strong>${p.hp} / ${p.maxHp}</strong><em>+${p.tempHp} tillfälliga</em></span><span><small>AC</small><strong data-combat-ac>${p.ac}</strong></span><span><small>Initiativ</small><strong>${p.initiative>=0?'+':''}${p.initiative}</strong></span><span><small>Hastighet</small><strong>${p.speed} fot</strong></span></div>`+
    pair(number('AC','ac'),number('Initiativbonus','initiative'))+'<label class="armor-picker">Rustning<select name="armorId">'+SRD_ARMOR.map(armor=>`<option value="${armor.id}" ${p.armorId===armor.id?'selected':''}>${armor.label}</option>`).join('')+'</select></label><label class="check-row"><input type="hidden" name="shieldEquipped" value="false"><input type="checkbox" name="shieldEquipped" value="true" '+(p.shieldEquipped?'checked':'')+'> Sköld (+2 AC)</label>'+pair(number('Nuvarande HP','hp'),number('Max HP','maxHp'))+pair(number('Tillfälliga HP','tempHp'),number('Hastighet (fot)','speed'))+pair(number('Hit Dice totalt','hitDiceTotal'),number('Hit Dice kvar','hitDiceRemaining'))+pair(field('Hit Die · d4, d6, d8, d10 eller d12','hitDieSize',p.hitDieSize,'type="number" min="4" max="12" step="2" readonly aria-readonly="true"'),number('Utmattning','exhaustion'))+field('Death Saves · framgångar och misslyckanden','deathSaves',p.deathSaves)+'<h4 class="derived-heading">Räddningsslag · klassens träning inräknad</h4>'+saveOptionsMarkup(p)+
    '<div class="attack-section"><div class="sheet-subhead"><h4>Vapen och attacker</h4><p>Välj ett SRD-vapen för att fylla i skada och räckvidd. Träff- och skadetärning kan slås direkt.</p></div>'+attackEditorMarkup(p.attackEntries,p)+'</div>'+oldAttacks+
    area('Räddningsslag, resistenser, immuniteter och tillstånd','defenses',p.defenses)+end+
    heading('features','Färdigheter, förmågor och resurser','Skriv klassförmågor och feats; spåra användningar och återställning separat.')+
    area('Färdighetsanteckningar','skills',p.skills)+'<h4 class="derived-heading">Färdigheter · välj träning och expertis</h4><div data-skill-options>'+skillOptionsMarkup(p)+'</div>'+area('Artens egenskaper · exempelvis mörkerseende, motstånd och medfödda förmågor','speciesTraits',p.speciesTraits)+'<p class="field-help">Artens egenskaper sparas som fritext och visas på rollpersonens skrivbord. Feat från bakgrunden visas separat; Alert och Tough påverkar beräknade värden.</p>'+area('Anteckningar om klassförmågor och övriga feats','features',p.features)+'<p class="field-help">Anteckningarna beskriver effekter; nivåvalen ovan styr de beräknade egenskaperna. Antalet ASI/feat-val begränsas av klassnivån.</p>'+area('Språk','languages',p.languages)+'<div class="resource-section"><div class="sheet-subhead"><h4>Förmågor och resurser</h4><p>Spåra klassförmågor, besvärjelseplatser och andra användningar. Välj kort vila, lång vila eller manuell återställning.</p></div>'+characterResourcesMarkup(p.resources)+'</div>'+end+
    heading('magic','Magi','Besvärjelser och resurser är samlade för snabb åtkomst.')+
    pair(field('Spellcasting ability','spellcastingAbility',p.spellcastingAbility,'list="srd-abilities"'+(classForName(p.className)?.spellAbility?' readonly aria-readonly="true"':'')),number('Spell attack bonus','spellAttack'))+number('Spell save DC','spellSaveDc')+'<datalist id="srd-abilities"><option value="Strength"><option value="Dexterity"><option value="Constitution"><option value="Intelligence"><option value="Wisdom"><option value="Charisma"></datalist>'+area('Besvärjelser · nivå, förberedda och källa','spells',p.spells)+area('Spell slots · äldre anteckningar','spellSlots',p.spellSlots)+'<p class="field-help">Attackbonus och räddnings-SV beräknas för klasser med spellcasting ability. Välj spell slots och förberedda besvärjelser enligt klassens nivå.</p>'+end+
    heading('gear','Utrustning och anteckningar')+
    area('Buren och använd utrustning','equipment',p.equipment)+area('Inventory · antal, vikt, behållare och förbrukning','inventory',p.inventory)+
    pair(number('Koppar (CP)','cp'),number('Silver (SP)','sp'))+pair(number('Elektrum (EP)','ep'),number('Guld (GP)','gp'))+number('Platina (PP)','pp')+area('Spelarens anteckningar','notes',p.notes)+end;
}
