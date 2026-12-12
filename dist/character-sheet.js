import {normalizeAttacks,attackValues,attackEditorMarkup,bindCharacterAttacks} from './character-attacks.js';
import {SRD_ARMOR,SRD_SPECIES,PHB_2024_SPECIES,SRD_CLASSES,SRD_SUBCLASSES,SRD_SKILLS,PHB_2024_BACKGROUNDS,backgroundForId,classForName,classSkillRule,normalizeResources} from './character-rules.js';
import {characterResourcesMarkup,bindCharacterResources} from './character-resources.js';
import {recordEditorMarkup,bindRecordEditors} from './character-records.js';
import {ABILITIES,abilityModifier,deriveCharacter,levelForExperience,progressionSummary,savingThrowValues,skillValues,signed} from './character-progression.js';
import {advancementOpportunities,asiLevelsForClass,expertiseSlotsForClass,normalizeAdvancementChoices,normalizeExpertiseChoices,subclassLevelForClass} from './character-advancement.js';
import {normalizeBackgroundAbilityChoice,ORIGIN_ABILITIES} from './character-origin.js';
import {speciesChoiceOptions,normalizeSpeciesChoices,speciesEffectsFor} from './character-species.js';
import {effectiveCharacter,equipmentState} from './character-items.js';

// Manual and structured sheet for D&D 5e (2024), SRD 5.2.1.
export const srdSpecies=SRD_SPECIES.map(item=>item.label);
export const playableSpecies=PHB_2024_SPECIES.map(item=>item.label);
export const srdClasses=SRD_CLASSES.map(item=>item.label.split(' (')[0]);
export const characterLabels={name:'Namn',player:'Spelare',ancestry:'Art / folkslag',lineage:'Härkomst / variant',size:'Storlek',className:'Klass',subclass:'Underklass',level:'Nivå',experiencePoints:'XP',background:'Bakgrund',backgroundId:'Bakgrund',backgroundName:'Egen bakgrundstitel',backgroundFeat:'Bakgrundens feat',speciesTraits:'Artens egenskaper',skills:'Färdigheter',skillProficiencies:'Tränade färdigheter',skillExpertise:'Färdighetsexpertis',features:'Förmågor och feats',languages:'Språk',defenses:'Försvar',attacks:'Äldre attackanteckningar',attackEntries:'Vapen och attacker',spells:'Besvärjelser',spellSlots:'Spell slots',resources:'Spårade resurser',equipment:'Utrustning',inventory:'Inventory',notes:'Anteckningar',hitDice:'Hit Dice',hitDiceTotal:'Hit Dice totalt',hitDiceRemaining:'Hit Dice kvar',hitDieSize:'Hit Die',deathSaves:'Death Saves',exhaustion:'Utmattning',spellcastingAbility:'Spellcasting ability',spellAttack:'Spell attack bonus',spellSaveDc:'Spell save DC',ac:'AC',armorId:'Rustning',shieldEquipped:'Sköld',initiative:'Initiativ',hp:'HP',maxHp:'Max HP',tempHp:'Tillfälliga HP',speed:'Hastighet',proficiency:'Träningsbonus',strength:'Styrka',dexterity:'Smidighet',constitution:'Fysik',intelligence:'Intelligens',wisdom:'Visdom',charisma:'Karisma',cp:'CP',sp:'SP',ep:'EP',gp:'GP',pp:'PP'};
export {characterDefaults,parseCharacter,numericFields,textFields} from './character-model.js';
import {characterDefaults,parseCharacter,numericFields,textFields,validateSkillSources} from './character-model.js';

export function bindCharacterSheet(form,character,onDirty=()=>{}){
  if(!form)return;bindCharacterAttacks(form,character,onDirty);bindCharacterResources(form,character,onDirty);bindRecordEditors(form,onDirty,{getResources:()=>character.resources??[],getAttacks:()=>character.attackEntries??[],getSpellPoints:()=>({current:Number(form.querySelector('[name="spellPointsCurrent"]')?.value??character.spellPointsCurrent),maximum:Number(form.querySelector('[name="spellPointsMax"]')?.value??character.spellPointsMax)})});
  const calculatedKeys=new Set(['calculationMode','className','ancestry','experiencePoints',...ABILITIES,'armorId','shieldEquipped','spellcastingAbility']);
  const speciesTraitsField=form.querySelector('[name="speciesTraits"]');
  if(speciesTraitsField)character.speciesTraits=speciesTraitsField.value;
  let previousCalculated=structuredClone(character),lastClassName=character.className,lastBackgroundId=character.backgroundId,lastSpeciesName=character.ancestry;
  const updateCalculated=(refreshChoices=false)=>{
    const formData=new FormData(form);
    const previousMode=character.calculationMode;
    if(formData.has('calculationMode'))character.calculationMode=formData.get('calculationMode');
    const modeChanged=previousMode!==character.calculationMode;
    const restoringAutomaticScores=modeChanged&&character.calculationMode==='automatic'&&Boolean(character.automaticBaseAbilityScores);
    if(modeChanged){
      if(character.calculationMode==='manual'){
        character.automaticBaseAbilityScores={...(character.baseAbilityScores??{})};
        character.baseAbilityScores=Object.fromEntries(ABILITIES.map(ability=>[ability,Number(character[ability])||10]));
        character.manualSkillBonuses=Object.fromEntries(skillValues(previousCalculated).map(item=>[item.id,item.bonus]));
        character.manualSaveBonuses=Object.fromEntries(savingThrowValues(previousCalculated).map(item=>[item.ability,item.baseBonus]));
        character.attackEntries=(character.attackEntries??[]).map(attack=>({...attack,manualAttackBonus:attackValues(attack,previousCalculated).baseAttackBonus,manualDamageBonus:attackValues(attack,previousCalculated).baseDamageBonus}));
      }else if(character.automaticBaseAbilityScores){
        character.baseAbilityScores={...character.automaticBaseAbilityScores};character.automaticBaseAbilityScores=null;
      }
    }
    for(const key of textFields)if(formData.has(key))character[key]=formData.get(key);
    if(formData.has('equipmentEntries')){try{character.equipmentEntries=JSON.parse(formData.get('equipmentEntries'));}catch{character.equipmentEntries=[];}}
    if(formData.has('attackEntries')){try{character.attackEntries=normalizeAttacks(formData.get('attackEntries'));}catch{}}
    const speciesPicker=form.querySelector('[data-species-picker]'),customSpecies=form.querySelector('[data-custom-ancestry]'),customSpeciesWrap=form.querySelector('[data-custom-species]'),previousSpeciesName=lastSpeciesName;
    if(speciesPicker){const custom=speciesPicker.value==='__custom';if(customSpeciesWrap)customSpeciesWrap.hidden=!custom;character.ancestry=custom?(customSpecies?.value??''):speciesPicker.value;const ancestryValue=form.querySelector('[name="ancestry"]');if(ancestryValue)ancestryValue.value=character.ancestry;}
    if(String(character.ancestry??'')!==String(previousSpeciesName??'')){
      lastSpeciesName=character.ancestry;
    }
    character.speciesChoices=normalizeSpeciesChoices(Object.fromEntries([...form.querySelectorAll('[data-species-choice]')].map(input=>[input.dataset.speciesChoice,input.value])),character.ancestry);
    const speciesChoicesInput=form.querySelector('[name="speciesChoices"]');if(speciesChoicesInput)speciesChoicesInput.value=JSON.stringify(character.speciesChoices);
    for(const key of Object.keys(numericFields))if(formData.has(key)&&formData.get(key)!==''){if(!(modeChanged&&character.calculationMode==='manual'&&ABILITIES.includes(key)))character[key]=Number(formData.get(key));}
    if(character.calculationMode==='manual'){
      character.manualSkillBonuses=Object.fromEntries([...form.querySelectorAll('[data-manual-skill]')].map(input=>[input.dataset.manualSkill,Number(input.value)||0]));
      character.manualSaveBonuses=Object.fromEntries([...form.querySelectorAll('[data-manual-save]')].map(input=>[input.dataset.manualSave,Number(input.value)||0]));
    }
    const manualSkills=form.querySelector('[name="manualSkillBonuses"]'),manualSaves=form.querySelector('[name="manualSaveBonuses"]'),automaticScores=form.querySelector('[name="automaticBaseAbilityScores"]');
    if(manualSkills)manualSkills.value=JSON.stringify(character.manualSkillBonuses??{});if(manualSaves)manualSaves.value=JSON.stringify(character.manualSaveBonuses??{});if(automaticScores)automaticScores.value=JSON.stringify(character.automaticBaseAbilityScores);
    if(character.backgroundId!==lastBackgroundId){
      const fixedSkills=new Set(backgroundForId(character.backgroundId)?.skillProficiencies??[]);
      form.querySelectorAll('[data-class-skill-slot]').forEach(input=>{if(fixedSkills.has(input.value))input.value='';});
      lastBackgroundId=character.backgroundId;
    }
    character.backgroundAbilityChoice=readOriginChoice(form,character.backgroundAbilityChoice,character.backgroundId);
    character.baseAbilityScores={...(character.baseAbilityScores??{})};
    for(const ability of ABILITIES){const input=form.querySelector(`[name="${ability}"]`);if(input&&!restoringAutomaticScores)character.baseAbilityScores[ability]=modeChanged&&character.calculationMode==='manual'?(Number(character[ability])||10):(Number(input.value)||10);}
    character.shieldEquipped=form.querySelector('input[type="checkbox"][name="shieldEquipped"]')?.checked??false;
    const skillChoices=readSkillInputs(form,character.expertiseChoices,character.className,character.backgroundId);
    character.classSkillProficiencies=skillChoices.classSkills;character.backgroundSkillProficiencies=skillChoices.backgroundSkills;
    if(character.calculationMode==='automatic')validateSkillSources(character.classSkillProficiencies,character.backgroundSkillProficiencies,character.className,character.backgroundId);
    character.skillProficiencies=[...new Set([...character.classSkillProficiencies,...character.backgroundSkillProficiencies])];
    character.expertiseChoices=skillChoices.expertiseChoices;
    const choices=character.calculationMode==='automatic'?readAdvancementInputs(form,character.advancementChoices,character.className):{serialized:character.advancementChoices??[],complete:character.advancementChoices??[]};
    character.advancementChoices=choices.complete;
    for(const [name,value] of [['classSkillProficiencies',character.classSkillProficiencies],['backgroundSkillProficiencies',character.backgroundSkillProficiencies],['expertiseChoices',character.expertiseChoices],['advancementChoices',choices.serialized]]){const hidden=form.querySelector(`[name="${name}"]`);if(hidden)hidden.value=JSON.stringify(value);}
    const updated=character.calculationMode==='automatic'?deriveCharacter(character,{previous:previousCalculated,preserveCurrentHp:true}):{...character};
    Object.assign(character,updated);if(character.calculationMode==='automatic')previousCalculated=structuredClone(updated);
    if(modeChanged){const attackEditor=form.querySelector('[data-character-attacks]');if(attackEditor){const holder=document.createElement('div');holder.innerHTML=attackEditorMarkup(character.attackEntries,character);attackEditor.replaceWith(holder.firstElementChild);bindCharacterAttacks(form,character,onDirty);}}
    for(const key of ['level','proficiency','initiative','maxHp','ac','speed','hitDiceTotal','hitDiceRemaining','hitDieSize','spellAttack','spellSaveDc',...ABILITIES]){
      const input=form.querySelector(`[name="${key}"]`);if(input){input.value=ABILITIES.includes(key)&&character.calculationMode==='automatic'?character.baseAbilityScores[key]:character[key];input.readOnly=isCalculatedField(key,character);}
    }
    const hp=form.querySelector('[name="hp"]');if(hp)hp.value=character.hp;
    form.querySelectorAll('.ability-modifier').forEach(node=>{node.hidden=character.calculationMode==='manual';});
    const calculationHelp=form.querySelector('.calculation-mode small');if(calculationHelp)calculationHelp.textContent=character.calculationMode==='manual'?'Alla beräknade värden anges direkt, även attackbonusar, färdigheter och räddningsslag.':'Värden följer SRD-reglerna för XP, klass, bakgrund och utrustning.';
    const effective=effectiveCharacter(character);
    form.querySelectorAll('[data-ability-total]').forEach(node=>{node.textContent=effective[node.dataset.abilityTotal];});
    const spellAbility=form.querySelector('[name="spellcastingAbility"]');if(spellAbility){spellAbility.value=character.spellcastingAbility;spellAbility.readOnly=character.calculationMode==='automatic'&&!!classForName(character.className)?.spellAbility;}
    const subclass=form.querySelector('[name="subclass"]');if(subclass){subclass.disabled=character.calculationMode==='automatic'&&character.level<subclassLevelForClass(character.className);subclass.placeholder=subclass.disabled?'Tillgänglig från nivå 3':'Välj underklass';}
    const hpSummary=form.querySelector('[data-combat-hp]');if(hpSummary)hpSummary.textContent=`${character.hp} / ${character.maxHp}`;
    const initiativeSummary=form.querySelector('[data-combat-initiative]');if(initiativeSummary)initiativeSummary.textContent=signed(character.initiative);
    const acSummary=form.querySelector('[data-combat-ac]');if(acSummary)acSummary.textContent=effective.ac;
    const effectiveSpeed=form.querySelector('[data-effective-speed]');if(effectiveSpeed)effectiveSpeed.textContent=`${effective.effective.speed} fot${effective.effective.speed!==character.speed?` · grund ${character.speed} fot`:''}`;
    const effectSummary=form.querySelector('[data-equipment-effect-summary]');if(effectSummary){const sources=effective.effective.sources,errors=effective.effective.validationErrors;if(errors.length)effectSummary.textContent=`Utrustningen kan inte sparas: ${errors.join(' ')}`;else if(!sources.length)effectSummary.textContent='Inga aktiva utrustningseffekter.';else effectSummary.textContent=sources.map(source=>`${source.itemName}: ${source.type==='acBonus'?`AC ${source.value>=0?'+':''}${source.value}`:source.type==='savingThrowBonus'?`räddningsslag ${source.value>=0?'+':''}${source.value}`:source.type==='weaponAttackBonus'?`träff ${source.value>=0?'+':''}${source.value}`:source.type==='weaponDamageBonus'?`skada ${source.value>=0?'+':''}${source.value}`:source.type==='resistance'?`${source.damageType}-resistens`:source.type==='abilitySet'?`${source.ability} ${source.value}`:source.type==='abilityBonus'?`${source.ability} ${source.value>=0?'+':''}${source.value}`:source.type==='speedBonus'?`hastighet ${source.value>=0?'+':''}${source.value} fot`:`hastighet minst ${source.value} fot`}`).join(' · ');}
    form.querySelectorAll('[data-ability-modifier]').forEach(node=>{node.textContent=signed(abilityModifier(effective[node.dataset.abilityModifier]));});
    form.querySelectorAll('[data-save-value]').forEach(node=>{const value=savingThrowValues(character).find(item=>item.ability===node.dataset.saveValue);node.textContent=signed(value?.bonus??0);});
    const skills=skillValues(character);form.querySelectorAll('[data-skill-value]').forEach(node=>{const value=skills.find(item=>item.id===node.dataset.skillValue);node.textContent=signed(value?.bonus??0);});
    const summary=form.querySelector('[data-progression-summary]');if(summary)summary.innerHTML=progressionMarkup(character);
    const hiddenAdvancement=form.querySelector('[name="advancementChoices"]');if(hiddenAdvancement)hiddenAdvancement.value=JSON.stringify(choices.serialized);
    form.querySelectorAll('[data-advancement-level]').forEach(row=>{
      const kind=row.querySelector('[data-advancement-kind]')?.value??'';
      row.querySelectorAll('[data-advancement-group]').forEach(group=>{group.hidden=group.dataset.advancementGroup!==kind;});
    });
    if(refreshChoices||previousMode!==character.calculationMode){const panel=form.querySelector('[data-advancement-panel]');if(panel)panel.innerHTML=advancementMarkup(character);const skillPanel=form.querySelector('[data-skill-options]');if(skillPanel)skillPanel.innerHTML=skillOptionsMarkup(character);const savePanel=form.querySelector('[data-save-options]');if(savePanel)savePanel.innerHTML=saveOptionsMarkup(character);}
    const originPanel=form.querySelector('[data-background-origin]');if(originPanel)originPanel.innerHTML=backgroundOriginMarkup(character);
    const featInput=form.querySelector('[name="backgroundFeat"]');if(featInput){featInput.value=character.backgroundFeat;featInput.readOnly=character.calculationMode==='automatic'&&!!backgroundForId(character.backgroundId);}
    const originChoice=form.querySelector('[name="backgroundAbilityChoice"]');if(originChoice)originChoice.value=JSON.stringify(character.backgroundAbilityChoice);
    const speciesPanel=form.querySelector('[data-species-choice-panel]'),focusedSpeciesChoice=form.ownerDocument.activeElement?.dataset?.speciesChoice;if(speciesPanel&&(refreshChoices||previousMode!==character.calculationMode)){speciesPanel.innerHTML=speciesChoiceMarkup(character);if(focusedSpeciesChoice){const replacement=speciesPanel.querySelector(`[data-species-choice="${focusedSpeciesChoice}"]`);replacement?.focus();}}
  };
  updateCalculated();
  form.addEventListener('click',event=>{if(event.target.closest('[data-record-editor="equipment"]')&&event.target.matches('[data-add-catalog-item],[data-add-custom-item],[data-record-add],[data-record-remove],[data-record-move-category],[data-add-effect],[data-remove-effect]'))queueMicrotask(()=>updateCalculated());});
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
    const choiceInput=event.target.matches('[data-advancement-kind],[data-advancement-score],[data-advancement-feat]'),skillInput=event.target.matches('[data-class-skill-slot],[data-background-skill-slot],[data-expertise-slot-level]'),originInput=event.target.matches('[data-origin-mode],[data-origin-plus2],[data-origin-plus1],[data-origin-ability]'),speciesInput=event.target.matches('[data-species-picker],[data-custom-ancestry]'),speciesChoiceInput=event.target.matches('[data-species-choice]'),equipmentInput=!!event.target.closest('[data-record-editor="equipment"]');
    if(calculatedKeys.has(key)||key==='backgroundId'||choiceInput||skillInput||originInput||speciesInput||speciesChoiceInput||equipmentInput||event.target.matches('[data-manual-skill],[data-manual-save]')||character.calculationMode==='manual'&&Object.hasOwn(numericFields,key))updateCalculated(key==='className'||key==='experiencePoints'||key==='backgroundId'||skillInput||originInput||speciesInput||speciesChoiceInput||equipmentInput||key==='calculationMode'||key==='level'||ABILITIES.includes(key));
    else if(key==='proficiency')character[key]=Number(event.target.value)||0;
    const hidden=form.querySelector('[name="attackEntries"]');if(!hidden)return;
    let attacks;try{attacks=normalizeAttacks(hidden.value);}catch{return;}
    form.querySelectorAll('.attack-card').forEach((card,index)=>{
      const attack=attacks[index];if(!attack)return;const values=attackValues(attack,character);
      const summary=card.querySelector('.attack-summary small');if(summary)summary.textContent=`${values.attackBonus>=0?'+':''}${values.attackBonus} träff · ${values.damageExpression} · ${values.range}`;
    });onDirty();
  });
}

const abilityNames={strength:'Styrka',dexterity:'Smidighet',constitution:'Fysik',intelligence:'Intelligens',wisdom:'Visdom',charisma:'Karisma'};
function progressionMarkup(character){
  const summary=progressionSummary(character),levelText=summary.next?`${character.experiencePoints} / ${summary.next} XP · ${summary.remaining} XP till nivå ${summary.level+1}`:`${character.experiencePoints} XP · högsta nivån`;
  if(character.calculationMode==='manual')return `<div class="progression-line"><strong>Manuell nivå ${character.level}</strong><span>${character.experiencePoints} XP · ändras inte automatiskt</span></div>`;
  return `<div class="progression-line"><strong>Nivå ${summary.level}</strong><span>${levelText}</span></div><div class="progression-track"><i style="width:${summary.progress}%"></i></div>`;
}
function skillOptionsMarkup(character){
  const rule=classSkillRule(character.className),classChoices=character.classSkillProficiencies??[],backgroundChoices=character.backgroundSkillProficiencies??[],background=backgroundForId(character.backgroundId),speciesSkill=speciesEffectsFor(character).skill,available=[...new Set([...classChoices,...backgroundChoices,...(speciesSkill?[speciesSkill]:[])])],expertise=new Map((character.expertiseChoices??[]).map(item=>[item.level,item.skills])),options=(ids,selected)=>'<option value="">Välj färdighet</option>'+ids.map(id=>{const skill=SRD_SKILLS.find(item=>item.id===id);return `<option value="${id}" ${selected===id?'selected':''}>${skill.label}</option>`;}).join('');
  const classRows=Array.from({length:rule.count},(_,index)=>`<label>${index+1}. klassfärdighet<select data-class-skill-slot="${index}">${options(rule.options.filter(id=>!backgroundChoices.includes(id)&&id!==speciesSkill),classChoices[index]??'')}</select></label>`).join('');
  const backgroundRows=background?`<p class="background-skill-list">${background.skillProficiencies.map(id=>SRD_SKILLS.find(item=>item.id===id)?.label).join(' · ')}</p>`:character.backgroundId==='custom'?Array.from({length:2},(_,index)=>`<label>${index+1}. bakgrundsfärdighet<select data-background-skill-slot="${index}">${options(SRD_SKILLS.map(item=>item.id).filter(id=>!classChoices.includes(id)&&id!==speciesSkill),backgroundChoices[index]??'')}</select></label>`).join(''):'<p>Välj en bakgrund för att lägga till dess färdigheter.</p>';
  const expertiseRows=expertiseSlotsForClass(character.className,character.level).map(slot=>Array.from({length:slot.count},(_,index)=>`<label>Nivå ${slot.level} · expertis ${index+1}<select data-expertise-slot-level="${slot.level}" data-expertise-slot-index="${index}">${options(available,expertise.get(slot.level)?.[index]??'')}</select></label>`).join('')).join('');
  const skills=skillValues(character),classHelp=rule.count?`Välj ${rule.count} från klassens lista. Bakgrundsfärdigheter kan inte väljas igen.`:'Klassen har inga registrerade klassval.';
  return '<div class="skill-source-choices"><div><h5>Klassens färdigheter</h5><p>'+classHelp+'</p>'+classRows+'</div><div><h5>Bakgrundens färdigheter</h5><p>'+(character.backgroundId==='custom'?'Välj två från valfri bakgrund.':background?'Ges automatiskt av '+background.label+'.':'Välj bakgrund eller Anpassad.')+'</p>'+backgroundRows+'</div><div><h5>Expertis</h5><p>Val visas när klassen låser upp dem och kräver en redan tränad färdighet.</p>'+expertiseRows+'</div></div><div class="derived-grid skill-grid">'+skills.map(skill=>`<div class="derived-row"><span>${skill.label}${skill.proficient?' · träning':''}${skill.expertise?' · expertis':''}</span>${character.calculationMode==='manual'?`<div><input type="number" data-manual-skill="${skill.id}" aria-label="${skill.label} grundbonus" value="${Number(character.manualSkillBonuses?.[skill.id]??skill.baseBonus)}">${skill.equipmentBonus?`<small>Utrustning ${signed(skill.equipmentBonus)} · totalt ${signed(skill.bonus)}</small>`:''}</div>`:`<strong data-skill-value="${skill.id}">${signed(skill.bonus)}</strong>`}</div>`).join('')+'</div>';
}
function readSkillInputs(form,previousChoices,className,backgroundId){
  const distinct=(values,blocked=new Set())=>{const used=new Set(blocked);return values.map(input=>{const value=input.value;if(!value||used.has(value)){if(value)input.value='';return '';}used.add(value);return value;}).filter(Boolean);};
  const classSkills=distinct([...form.querySelectorAll('[data-class-skill-slot]')]);
  const backgroundSkills=backgroundForId(backgroundId)?.skillProficiencies??(backgroundId==='custom'?distinct([...form.querySelectorAll('[data-background-skill-slot]')],new Set(classSkills)):[]);
  const speciesChoices=JSON.parse(form.querySelector('[name="speciesChoices"]')?.value??'{}'),speciesSkill=speciesEffectsFor({ancestry:form.querySelector('[name="ancestry"]')?.value,speciesChoices}).skill;
  const trained=new Set([...classSkills,...backgroundSkills,...(speciesSkill?[speciesSkill]:[])]),choices=new Map((previousChoices??[]).map(item=>[item.level,item])),expertiseUsed=new Set();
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
  return '<div class="derived-grid save-grid">'+savingThrowValues(character).map(save=>`<div class="derived-row"><span>${abilityNames[save.ability]}${save.proficient?' · träning':''}</span>${character.calculationMode==='manual'?`<div><input type="number" data-manual-save="${save.ability}" aria-label="${abilityNames[save.ability]} grundbonus" value="${Number(character.manualSaveBonuses?.[save.ability]??save.baseBonus)}">${save.equipmentBonus?`<small>Utrustning ${signed(save.equipmentBonus)} · totalt ${signed(save.bonus)}</small>`:''}</div>`:`<strong data-save-value="${save.ability}">${signed(save.bonus)}</strong>`}</div>`).join('')+'</div>';
}
function backgroundPickerMarkup(character){
  return `<label>Bakgrund<select name="backgroundId"><option value="" ${character.backgroundId===''?'selected':''}>Välj bakgrund</option>${PHB_2024_BACKGROUNDS.map(item=>`<option value="${item.id}" ${character.backgroundId===item.id?'selected':''}>${item.label}</option>`).join('')}<option value="custom" ${character.backgroundId==='custom'?'selected':''}>Annan / anpassad</option></select></label>`;
}
function speciesPickerMarkup(character){
  const normalize=value=>String(value??'').toLowerCase().split(' (')[0].trim(),selected=PHB_2024_SPECIES.find(item=>item.id===normalize(character.ancestry)||normalize(item.label)===normalize(character.ancestry)),custom=!selected&&Boolean(String(character.ancestry??'').trim());
  const options=PHB_2024_SPECIES.map(item=>`<option value="${escapeHtml(item.label)}" ${selected?.id===item.id?'selected':''}>${escapeHtml(item.label)}</option>`).join('');
  return `<label>Art / folkslag<select aria-label="Art / folkslag" data-species-picker><option value="" ${!selected&&!custom?'selected':''}>Välj art</option>${options}<option value="__custom" ${custom?'selected':''}>Annan / anpassad art</option></select></label><input type="hidden" name="ancestry" value="${escapeHtml(selected?.label??character.ancestry??'')}"><label data-custom-species ${custom?'':'hidden'}>Egen art<input aria-label="Egen art" data-custom-ancestry maxlength="140" value="${escapeHtml(custom?character.ancestry:'')}" placeholder="Skriv artens namn"></label>`;
}
function speciesChoiceMarkup(character){
  const choices=normalizeSpeciesChoices(character.speciesChoices,character.ancestry),rules=speciesChoiceOptions(character.ancestry,choices,character.level),labels={lineage:'Härkomst',spellAbility:'Egenskap för artens besvärjelser',skill:'Artens färdighetsval',dragon:'Draktyp',breathShape:'Andningsvapen · form vid användning',giant:'Jätteförfader',feat:'Versatile · extra Origin feat',size:'Storlek',cantrip:'High Elf · Wizard-cantrip',revelation:'Celestial Revelation · form vid nästa aktivering'};
  const selects=Object.entries(rules).map(([key,options])=>`<label>${labels[key]??key}<select data-species-choice="${key}"><option value="">Välj</option>${options.map(([id,label])=>`<option value="${escapeHtml(id)}" ${choices[key]===id?'selected':''}>${escapeHtml(label)}</option>`).join('')}</select></label>`).join('');
  const effects=speciesEffectsFor({...character,speciesChoices:choices}),traitText=effects.traits.map(item=>`<li>${escapeHtml(item)}</li>`).join(''),spellText=effects.spells.map(item=>`<li><strong>${escapeHtml(item.name)}</strong> · nivå ${item.level} · ${escapeHtml(item.detail)}</li>`).join('');
  const guidance=Object.keys(rules).length?'Valen sparas på rollpersonen. Besvärjelser och nivåkrav uppdateras med vald XP-nivå. Val som görs vid varje användning är markerade så i listan.':'Artens fasta egenskaper visas här. Homebrew-val kan antecknas separat.';
  return `<div class="species-choice-box"><div class="fields">${selects}</div><div class="species-effects-preview"><strong>Följder av valen</strong>${traitText?`<ul>${traitText}</ul>`:''}${spellText?`<strong>Artens besvärjelser vid nivå ${character.level}</strong><ul>${spellText}</ul>`:''}${effects.spellAbility?`<p>Spellcasting ability: ${escapeHtml(abilityNames[effects.spellAbility]??effects.spellAbility)} · Spell attack ${effects.spellAttack>=0?'+':''}${effects.spellAttack} · Save DC ${effects.spellSaveDc}</p>`:''}</div><p class="field-help">${guidance}</p></div>`;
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
  if(character.calculationMode==='manual')return false;
  const klass=classForName(character.className),spellAbility=String(character.spellcastingAbility??'').toLowerCase();
  if(['level','proficiency','initiative','ac','hitDiceTotal'].includes(key))return true;
  if(['maxHp','hitDieSize'].includes(key))return Boolean(klass);
  if(key==='speed')return isKnownSpecies(character.ancestry);
  if(['spellAttack','spellSaveDc'].includes(key))return Boolean(klass?.spellAbility)||Boolean(!klass&&ABILITIES.includes(spellAbility));
  return false;
}

export function characterFormMarkup(character,{field,area,pair}){
  const p=characterDefaults(character),effective=effectiveCharacter(p);
  const number=(label,key)=>{const [min,max]=numericFields[key];const readonly=isCalculatedField(key,p)?' readonly aria-readonly="true"':'';const ability=ABILITIES.includes(key),value=ability?(p.calculationMode==='manual'?p[key]:p.baseAbilityScores[key]):p[key];const html=field(ability&&p.calculationMode==='automatic'?`${label} · grundvärde`:label,key,value,`type="number" min="${min}" max="${max}"${readonly}`);return ability?html+`<small class="ability-modifier">${p.calculationMode==='automatic'?'Nuvarande värde':'Egenskapsbonus'} <b data-ability-total="${key}">${effective[key]}</b> · bonus <b data-ability-modifier="${key}">${signed(abilityModifier(effective[key]))}</b></small>`:html;};
  const acControl=number('Grund-AC före utrustning','ac')+`<small class="field-help">Aktiv utrustning läggs till när den effektiva AC:n visas ovan. I automatiskt läge är grundvärdet regelstyrt.</small>`;
  const heading=(id,label,help='')=>`<section class="sheet-section" id="sheet-${id}"><div class="sheet-section-head"><h3>${label}</h3>${help?`<p>${help}</p>`:''}</div>`;
  const end='</section>';
  const nav='<nav class="sheet-nav" aria-label="Rollpersonens blad"><a href="#sheet-identity">Identitet</a><a href="#sheet-abilities">Värden</a><a href="#sheet-combat">Strid</a><a href="#sheet-features">Förmågor</a><a href="#sheet-magic">Magi</a><a href="#sheet-gear">Utrustning</a></nav>';
  const oldAttacks=p.attacks?`<details class="legacy-attack-notes"><summary>Äldre fritextanteckningar om attacker</summary>${area('Sparade anteckningar · de raderas inte','attacks',p.attacks)}<p class="field-help">Lägg till motsvarande poster ovan när du vill använda tärningsslag och tydliga vapenegenskaper.</p></details>`:'';
  return '<p class="field-help sheet-baseline">D&amp;D 5e (2024) med valfri automatisk SRD-beräkning. Fyll i det som är relevant; attacker och vanliga värden hjälper bladet direkt under spel.</p>'+nav+`<input type="hidden" name="classSkillProficiencies" value="${escapeHtml(JSON.stringify(p.classSkillProficiencies??[]))}"><input type="hidden" name="backgroundSkillProficiencies" value="${escapeHtml(JSON.stringify(p.backgroundSkillProficiencies??[]))}"><input type="hidden" name="expertiseChoices" value="${escapeHtml(JSON.stringify(p.expertiseChoices??[]))}"><input type="hidden" name="speciesChoices" value="${escapeHtml(JSON.stringify(p.speciesChoices??{}))}"><input type="hidden" name="manualSkillBonuses" value="${escapeHtml(JSON.stringify(p.manualSkillBonuses??{}))}"><input type="hidden" name="manualSaveBonuses" value="${escapeHtml(JSON.stringify(p.manualSaveBonuses??{}))}"><input type="hidden" name="automaticBaseAbilityScores" value="${escapeHtml(JSON.stringify(p.automaticBaseAbilityScores))}">`+
    heading('identity','Identitet och ursprung','Rollpersonens namn och grundläggande sammanhang.')+
    field('Rollpersonens namn','name',p.name,'maxlength="140" placeholder="Skriv rollpersonens namn"')+pair(field('Spelare','player',p.player,'placeholder="Spelarens namn"'),speciesPickerMarkup(p))+'<p class="field-help">Välj bland alla tio spelbara arter i 2024 års Player’s Handbook. Artval med regelval visar rätt lista här under. Anpassad art kan anges i fritext.</p><div data-species-choice-panel>'+speciesChoiceMarkup(p)+'</div><datalist id="srd-classes">'+srdClasses.map(name=>'<option value="'+name+'"></option>').join('')+'</datalist><datalist id="srd-subclasses">'+SRD_SUBCLASSES.map(item=>'<option value="'+item.label+'"></option>').join('')+'</datalist>'+(!PHB_2024_SPECIES.some(item=>item.id===String(p.ancestry??'').toLowerCase()||item.label.split(' (')[0].toLowerCase()===String(p.ancestry??'').split(' (')[0].toLowerCase())?field('Storlek / anteckning','size',p.size,'placeholder="Används för anpassad art"'):'')+pair(field('Klass','className',p.className,'list="srd-classes" placeholder="Välj klass"'),number('Nivå','level'))+field('Erfarenhetspoäng · XP','experiencePoints',p.experiencePoints,'type="number" min="0" max="999999999" step="1"')+'<div data-progression-summary>'+progressionMarkup(p)+'</div><div class="level-up-guide"><h4>Nivåval</h4><p>Här visas val som låses upp av klassnivån. Egenskapshöjningar räknas in i bonusar, AC, färdigheter och besvärjelser. Färdighetsval ges av särskilda klassförmågor.</p><div data-advancement-panel>'+advancementMarkup(p)+'</div></div>'+pair(field('Underklass','subclass',p.subclass,'list="srd-subclasses" placeholder="'+(p.level<3?'Tillgänglig från nivå 3':'Välj underklass')+'"'+(p.level<3?' disabled':'')),backgroundPickerMarkup(p))+pair(field('Egen bakgrundstitel','backgroundName',p.backgroundName,'placeholder="Används för Anpassad"'),area('Bakgrundsanteckningar','background',p.background))+'<div data-background-origin>'+backgroundOriginMarkup(p)+'</div>'+end+
    heading('abilities','Grundegenskaper','Bonusar beräknas automatiskt från värdena.')+
    pair(number('Styrka','strength'),number('Smidighet','dexterity'))+pair(number('Fysik','constitution'),number('Intelligens','intelligence'))+pair(number('Visdom','wisdom'),number('Karisma','charisma'))+number('Träningsbonus','proficiency')+end+
    heading('combat','Strid och försvar','Snabböversikt, attacker och resurser som ofta behövs under spel.')+
    `<div class="sheet-combat-summary"><span><small>HP</small><strong data-combat-hp>${p.hp} / ${p.maxHp}</strong><em>+${p.tempHp} tillfälliga</em></span><span><small>Effektiv AC</small><strong data-combat-ac data-effective-ac>${effective.ac}</strong><em>inklusive rustning och aktiva effekter</em></span><span><small>Initiativ</small><strong data-combat-initiative>${p.initiative>=0?'+':''}${p.initiative}</strong></span><span><small>Hastighet</small><strong data-effective-speed>${effective.effective.speed} fot</strong></span></div><p class="field-help equipment-effect-summary" data-equipment-effect-summary>${effective.effective.sources.length?effective.effective.sources.map(source=>`${source.itemName}: ${source.type}`).join(' · '):'Inga aktiva utrustningseffekter.'}</p>`+
    pair(acControl,number('Initiativbonus','initiative'))+'<label class="armor-picker">Grundrustning för AC<select name="armorId">'+SRD_ARMOR.map(armor=>`<option value="${armor.id}" ${p.armorId===armor.id?'selected':''}>${armor.label}</option>`).join('')+'</select><small>Används när ingen rustningspost i inventory är markerad som Bärs. En aktiv rustningspost kan använda det här valet eller sin egen rustningstyp.</small></label><label class="check-row"><input type="hidden" name="shieldEquipped" value="false"><input type="checkbox" name="shieldEquipped" value="true" '+(p.shieldEquipped?'checked':'')+'> Sköld (+2 AC)<small>Om skölden finns i inventory styrs den i stället med Bärs / används.</small></label>'+pair(number('Nuvarande HP','hp'),number('Max HP','maxHp'))+pair(number('Tillfälliga HP','tempHp'),number('Hastighet (fot)','speed'))+pair(number('Hit Dice totalt','hitDiceTotal'),number('Hit Dice kvar','hitDiceRemaining'))+pair(field('Hit Die','hitDieSize',p.hitDieSize,`type="number" min="${numericFields.hitDieSize[0]}" max="${numericFields.hitDieSize[1]}" step="1"${p.calculationMode==='automatic'?' readonly aria-readonly="true"':''}`),number('Utmattning','exhaustion'))+field('Death Saves · framgångar och misslyckanden','deathSaves',p.deathSaves)+'<h4 class="derived-heading">Räddningsslag · '+(p.calculationMode==='automatic'?'klassens träning inräknad':'manuella värden')+'</h4>'+`<div data-save-options>${saveOptionsMarkup(p)}</div>`+
    '<div class="attack-section"><div class="sheet-subhead"><h4>Vapen och attacker</h4><p>Välj ett SRD-vapen för att fylla i skada och räckvidd. Träff- och skadetärning kan slås direkt.</p></div>'+attackEditorMarkup(p.attackEntries,p)+'</div>'+oldAttacks+
    area('Räddningsslag, resistenser, immuniteter och tillstånd','defenses',p.defenses)+end+
    heading('features','Färdigheter, förmågor och resurser','Skriv klassförmågor och feats; spåra användningar och återställning separat.')+
    area('Färdighetsanteckningar','skills',p.skills)+'<h4 class="derived-heading">Färdigheter · välj träning och expertis</h4><div data-skill-options>'+skillOptionsMarkup(p)+'</div>'+area('Egna artanteckningar · homebrew och tillägg','speciesTraits',p.speciesTraits)+'<p class="field-help">Regelvalda artförmågor och besvärjelser visas automatiskt. Detta fält är endast extra anteckningar; äldre anteckningar bevaras.</p>'+area('Anteckningar om klassförmågor och övriga feats','features',p.features)+'<p class="field-help">Anteckningarna beskriver effekter; nivåvalen ovan styr de beräknade egenskaperna. Antalet ASI/feat-val begränsas av klassnivån.</p>'+recordEditorMarkup('features',p.featureEntries)+'<div class="resource-section"><div class="sheet-subhead"><h4>Förmågor och resurser</h4><p>Spåra klassförmågor, besvärjelseplatser och andra användningar. Välj kort vila, lång vila eller manuell återställning.</p></div>'+characterResourcesMarkup(p.resources)+'</div>'+area('Språk','languages',p.languages)+end+
    heading('magic','Magi','Besvärjelser och resurser är samlade för snabb åtkomst.')+
    pair(field('Spellcasting ability','spellcastingAbility',p.spellcastingAbility,'list="srd-abilities"'+(classForName(p.className)?.spellAbility?' readonly aria-readonly="true"':'')),number('Spell attack bonus','spellAttack'))+pair(number('Spell save DC','spellSaveDc'),number('Spell points kvar','spellPointsCurrent'))+number('Spell points max','spellPointsMax')+'<datalist id="srd-abilities"><option value="Strength"><option value="Dexterity"><option value="Constitution"><option value="Intelligence"><option value="Wisdom"><option value="Charisma"></datalist>'+area('Besvärjelser · äldre anteckningar','spells',p.spells)+recordEditorMarkup('spells',p.spellEntries,{resources:p.resources,spellPoints:{current:p.spellPointsCurrent,maximum:p.spellPointsMax}})+area('Spell slots · äldre anteckningar','spellSlots',p.spellSlots)+'<p class="field-help">Välj Effekt i strid för varje besvärjelse. Träffslag jämför din Spell attack bonus med målets AC. Vid räddningsslag väljer du målets egenskap; striden visar den tillsammans med din Spell save DC. Följ besvärjelsens text för utfallet och eventuell halverad skada.</p>'+end+
    heading('gear','Utrustning och anteckningar')+
    recordEditorMarkup('equipment',p.equipmentEntries,{attacks:p.attackEntries})+
    pair(number('Koppar (CP)','cp'),number('Silver (SP)','sp'))+pair(number('Elektrum (EP)','ep'),number('Guld (GP)','gp'))+number('Platina (PP)','pp')+area('Spelarens anteckningar','notes',p.notes)+end;
}
