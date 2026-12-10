import {normalizeAttacks,attackEditorMarkup,bindCharacterAttacks} from './character-attacks.js';
import {SRD_ARMOR,SRD_SPECIES,SRD_CLASSES,SRD_SUBCLASSES,SRD_SKILLS,classForName,normalizeResources} from './character-rules.js';
import {characterResourcesMarkup,bindCharacterResources} from './character-resources.js';
import {ABILITIES,abilityModifier,deriveCharacter,progressionSummary,savingThrowValues,skillValues,signed} from './character-progression.js';
import {advancementOpportunities,asiLevelsForClass,normalizeAdvancementChoices,subclassLevelForClass} from './character-advancement.js';

// Manual and structured sheet for D&D 5e (2024), SRD 5.2.1.
export const srdSpecies=SRD_SPECIES.map(item=>item.label);
export const srdClasses=SRD_CLASSES.map(item=>item.label.split(' (')[0]);
export const characterLabels={name:'Namn',player:'Spelare',ancestry:'Art / folkslag',lineage:'Härkomst / variant',size:'Storlek',className:'Klass',subclass:'Underklass',level:'Nivå',experiencePoints:'XP',background:'Bakgrund',skills:'Färdigheter',skillProficiencies:'Tränade färdigheter',skillExpertise:'Färdighetsexpertis',features:'Förmågor och feats',languages:'Språk',defenses:'Försvar',attacks:'Äldre attackanteckningar',attackEntries:'Vapen och attacker',spells:'Besvärjelser',spellSlots:'Spell slots',resources:'Spårade resurser',equipment:'Utrustning',inventory:'Inventory',notes:'Anteckningar',hitDice:'Hit Dice',hitDiceTotal:'Hit Dice totalt',hitDiceRemaining:'Hit Dice kvar',hitDieSize:'Hit Die',deathSaves:'Death Saves',exhaustion:'Utmattning',spellcastingAbility:'Spellcasting ability',spellAttack:'Spell attack bonus',spellSaveDc:'Spell save DC',ac:'AC',armorId:'Rustning',shieldEquipped:'Sköld',initiative:'Initiativ',hp:'HP',maxHp:'Max HP',tempHp:'Tillfälliga HP',speed:'Hastighet',proficiency:'Träningsbonus',strength:'Styrka',dexterity:'Smidighet',constitution:'Fysik',intelligence:'Intelligens',wisdom:'Visdom',charisma:'Karisma',cp:'CP',sp:'SP',ep:'EP',gp:'GP',pp:'PP'};
export const numericFields={level:[1,20,1],experiencePoints:[0,999999999,0],ac:[0,99,10],initiative:[-30,30,0],hp:[0,9999,10],maxHp:[1,9999,10],tempHp:[0,9999,0],speed:[0,999,30],proficiency:[0,20,2],hitDiceTotal:[0,20,1],hitDiceRemaining:[0,20,1],hitDieSize:[4,12,8],exhaustion:[0,6,0],spellAttack:[-20,50,0],spellSaveDc:[0,99,0],strength:[1,30,10],dexterity:[1,30,10],constitution:[1,30,10],intelligence:[1,30,10],wisdom:[1,30,10],charisma:[1,30,10],cp:[0,999999999,0],sp:[0,999999999,0],ep:[0,999999999,0],gp:[0,999999999,0],pp:[0,999999999,0]};
export const textFields=['name','player','ancestry','lineage','size','className','subclass','spellcastingAbility','armorId','background','skills','features','languages','defenses','attacks','spells','spellSlots','equipment','inventory','notes','hitDice','deathSaves'];
export function characterDefaults(character={}){
  const result={...Object.fromEntries(textFields.map(key=>[key,''])),...Object.fromEntries(Object.entries(numericFields).map(([key,[,,value]])=>[key,value])),attackEntries:[],resources:[],skillProficiencies:[],skillExpertise:[],advancementChoices:[],shieldEquipped:false,armorId:'unarmored',...character};
  if(!Object.hasOwn(character,'hitDieSize'))result.hitDieSize=classForName(result.className)?.hitDie??8;
  if(!Object.hasOwn(character,'hitDiceTotal'))result.hitDiceTotal=result.level;
  if(!Object.hasOwn(character,'hitDiceRemaining'))result.hitDiceRemaining=result.hitDiceTotal;
  result.attackEntries=normalizeAttacks(character.attackEntries);result.resources=normalizeResources(character.resources);
  result.skillProficiencies=normalizeSkillIds(result.skillProficiencies);result.skillExpertise=normalizeSkillIds(result.skillExpertise);
  if(result.skillExpertise.some(id=>!result.skillProficiencies.includes(id)))throw Error('Expertis kräver träning i samma färdighet.');
  return deriveCharacter(result);
}
function normalizeSkillIds(value){if(!Array.isArray(value)||value.length>SRD_SKILLS.length||value.some(id=>!SRD_SKILLS.some(skill=>skill.id===id))||new Set(value).size!==value.length)throw Error('Färdighetsvalen är ogiltiga.');return [...value];}
export function parseCharacter(values,original={}){
  const result=characterDefaults(original);
  for(const key of textFields)if(Object.hasOwn(values,key)){
    if(typeof values[key]!=='string'||values[key].length>12000)throw Error('Ogiltig text i '+key+'.');
    result[key]=values[key];
  }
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
  for(const key of ['skillProficiencies','skillExpertise'])if(Object.hasOwn(values,key)){
    let list=values[key];try{if(typeof list==='string')list=JSON.parse(list);}catch{throw Error('Färdighetsvalen kunde inte läsas.');}
    result[key]=normalizeSkillIds(list);
  }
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
  if(derived.hp>derived.maxHp)throw Error('Nuvarande HP kan inte vara högre än max HP.');
  return derived;
}
export function bindCharacterSheet(form,character,onDirty=()=>{}){
  if(!form)return;bindCharacterAttacks(form,character,onDirty);bindCharacterResources(form,character,onDirty);
  const calculatedKeys=new Set(['className','ancestry','experiencePoints',...ABILITIES,'armorId','shieldEquipped','spellcastingAbility']);
  let previousCalculated=structuredClone(character),lastClassName=character.className;
  const updateCalculated=(refreshChoices=false)=>{
    const formData=new FormData(form);
    for(const key of textFields)if(formData.has(key))character[key]=formData.get(key);
    for(const key of Object.keys(numericFields))if(formData.has(key)&&formData.get(key)!=='')character[key]=Number(formData.get(key));
    character.baseAbilityScores={...(character.baseAbilityScores??{})};
    for(const ability of ABILITIES){const input=form.querySelector(`[name="${ability}"]`);if(input)character.baseAbilityScores[ability]=Number(input.value)||10;}
    character.shieldEquipped=form.querySelector('input[type="checkbox"][name="shieldEquipped"]')?.checked??false;
    character.skillProficiencies=normalizeSkillIds([...form.querySelectorAll('[data-skill-trained]:checked')].map(input=>input.dataset.skillTrained));
    character.skillExpertise=normalizeSkillIds([...form.querySelectorAll('[data-skill-expertise]:checked')].map(input=>input.dataset.skillExpertise));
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
    form.querySelectorAll('[data-skill-expertise]').forEach(input=>{input.disabled=!form.querySelector(`[data-skill-trained="${input.dataset.skillExpertise}"]`)?.checked;});
    const summary=form.querySelector('[data-progression-summary]');if(summary)summary.innerHTML=progressionMarkup(character);
    const hiddenProf=form.querySelector('[name="skillProficiencies"]'),hiddenExp=form.querySelector('[name="skillExpertise"]');
    if(hiddenProf)hiddenProf.value=JSON.stringify(character.skillProficiencies);if(hiddenExp)hiddenExp.value=JSON.stringify(character.skillExpertise);
    const hiddenAdvancement=form.querySelector('[name="advancementChoices"]');if(hiddenAdvancement)hiddenAdvancement.value=JSON.stringify(choices.serialized);
    form.querySelectorAll('[data-advancement-level]').forEach(row=>{
      const kind=row.querySelector('[data-advancement-kind]')?.value??'';
      row.querySelectorAll('[data-advancement-group]').forEach(group=>{group.hidden=group.dataset.advancementGroup!==kind;});
    });
    if(refreshChoices){const panel=form.querySelector('[data-advancement-panel]');if(panel)panel.innerHTML=advancementMarkup(character);}
  };
  updateCalculated();
  form.addEventListener('input',event=>{
    const key=event.target.name;
    if(event.target.matches('[data-skill-trained]')&&!event.target.checked){const expertise=form.querySelector(`[data-skill-expertise="${event.target.dataset.skillTrained}"]`);if(expertise)expertise.checked=false;}
    if(key==='className'&&event.target.value!==lastClassName){
      character.subclass='';
      const subclass=form.querySelector('[name="subclass"]');if(subclass)subclass.value='';
      lastClassName=event.target.value;
    }
    const choiceInput=event.target.matches('[data-advancement-kind],[data-advancement-score],[data-advancement-feat]');
    if(calculatedKeys.has(key)||event.target.matches('[data-skill-trained],[data-skill-expertise]')||choiceInput)updateCalculated(key==='className'||key==='experiencePoints');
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
  const trained=new Set(character.skillProficiencies),expertise=new Set(character.skillExpertise),skills=skillValues(character);
  return '<input type="hidden" name="skillProficiencies" value="'+JSON.stringify([...trained])+'"><input type="hidden" name="skillExpertise" value="'+JSON.stringify([...expertise])+'"><div class="derived-grid skill-grid">'+skills.map(skill=>`<div class="derived-row"><label><input type="checkbox" data-skill-trained="${skill.id}" ${trained.has(skill.id)?'checked':''}> ${skill.label}</label><label class="expertise-toggle"><input type="checkbox" data-skill-expertise="${skill.id}" ${expertise.has(skill.id)?'checked':''} ${trained.has(skill.id)?'':'disabled'}> Expertis</label><strong data-skill-value="${skill.id}">${signed(skill.bonus)}</strong></div>`).join('')+'</div>';
}
function saveOptionsMarkup(character){
  return '<div class="derived-grid save-grid">'+savingThrowValues(character).map(save=>`<div class="derived-row"><span>${abilityNames[save.ability]}${save.proficient?' · träning':''}</span><strong data-save-value="${save.ability}">${signed(save.bonus)}</strong></div>`).join('')+'</div>';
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
function isKnownSpecies(value){const text=String(value??'').toLowerCase();return SRD_SPECIES.some(item=>item.id===text||item.label.split(' (')[0].toLowerCase()===text.split(' (')[0]);}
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
  return '<p class="field-help sheet-baseline">D&amp;D 5e (2024) · SRD 5.2.1. Fyll i det som är relevant; attacker och vanliga värden hjälper bladet direkt under spel.</p>'+nav+
    heading('identity','Identitet och ursprung','Rollpersonens namn och grundläggande sammanhang.')+
    field('Rollpersonens namn','name',p.name,'maxlength="140" placeholder="Skriv rollpersonens namn"')+pair(field('Spelare','player',p.player,'placeholder="Spelarens namn"'),field('Art / folkslag','ancestry',p.ancestry,'list="srd-species" placeholder="Välj art"'))+
    '<datalist id="srd-species">'+srdSpecies.map(name=>'<option value="'+name+'"></option>').join('')+'</datalist><datalist id="srd-classes">'+srdClasses.map(name=>'<option value="'+name+'"></option>').join('')+'</datalist><datalist id="srd-subclasses">'+SRD_SUBCLASSES.map(item=>'<option value="'+item.label+'"></option>').join('')+'</datalist><p class="field-help">Alla nio arter och tolv klasser i SRD 5.2.1 finns som förslag. Egna arter, klasser och underklasser kan också anges.</p>'+pair(field('Härkomst / variant','lineage',p.lineage,'placeholder="Exempelvis skogsalv"'),field('Storlek','size',p.size,'placeholder="Liten eller medelstor"'))+pair(field('Klass','className',p.className,'list="srd-classes" placeholder="Välj klass"'),number('Nivå','level'))+field('Erfarenhetspoäng · XP','experiencePoints',p.experiencePoints,'type="number" min="0" max="999999999" step="1"')+'<div data-progression-summary>'+progressionMarkup(p)+'</div><div class="level-up-guide"><h4>Nivåval</h4><p>Här visas val som låses upp av klassnivån. Egenskapshöjningar räknas in i bonusar, AC, färdigheter och besvärjelser. Färdighetsval ges av särskilda klassförmågor.</p><div data-advancement-panel>'+advancementMarkup(p)+'</div></div>'+pair(field('Underklass','subclass',p.subclass,'list="srd-subclasses" placeholder="'+(p.level<3?'Tillgänglig från nivå 3':'Välj underklass')+'"'+(p.level<3?' disabled':'')),area('Bakgrund','background',p.background))+end+
    heading('abilities','Grundegenskaper','Bonusar beräknas automatiskt från värdena.')+
    pair(number('Styrka','strength'),number('Smidighet','dexterity'))+pair(number('Fysik','constitution'),number('Intelligens','intelligence'))+pair(number('Visdom','wisdom'),number('Karisma','charisma'))+number('Träningsbonus','proficiency')+end+
    heading('combat','Strid och försvar','Snabböversikt, attacker och resurser som ofta behövs under spel.')+
    `<div class="sheet-combat-summary"><span><small>HP</small><strong>${p.hp} / ${p.maxHp}</strong><em>+${p.tempHp} tillfälliga</em></span><span><small>AC</small><strong data-combat-ac>${p.ac}</strong></span><span><small>Initiativ</small><strong>${p.initiative>=0?'+':''}${p.initiative}</strong></span><span><small>Hastighet</small><strong>${p.speed} fot</strong></span></div>`+
    pair(number('AC','ac'),number('Initiativbonus','initiative'))+'<label class="armor-picker">Rustning<select name="armorId">'+SRD_ARMOR.map(armor=>`<option value="${armor.id}" ${p.armorId===armor.id?'selected':''}>${armor.label}</option>`).join('')+'</select></label><label class="check-row"><input type="hidden" name="shieldEquipped" value="false"><input type="checkbox" name="shieldEquipped" value="true" '+(p.shieldEquipped?'checked':'')+'> Sköld (+2 AC)</label>'+pair(number('Nuvarande HP','hp'),number('Max HP','maxHp'))+pair(number('Tillfälliga HP','tempHp'),number('Hastighet (fot)','speed'))+pair(number('Hit Dice totalt','hitDiceTotal'),number('Hit Dice kvar','hitDiceRemaining'))+pair(field('Hit Die · d4, d6, d8, d10 eller d12','hitDieSize',p.hitDieSize,'type="number" min="4" max="12" step="2" readonly aria-readonly="true"'),number('Utmattning','exhaustion'))+field('Death Saves · framgångar och misslyckanden','deathSaves',p.deathSaves)+'<h4 class="derived-heading">Räddningsslag · klassens träning inräknad</h4>'+saveOptionsMarkup(p)+
    '<div class="attack-section"><div class="sheet-subhead"><h4>Vapen och attacker</h4><p>Välj ett SRD-vapen för att fylla i skada och räckvidd. Träff- och skadetärning kan slås direkt.</p></div>'+attackEditorMarkup(p.attackEntries,p)+'</div>'+oldAttacks+
    area('Räddningsslag, resistenser, immuniteter och tillstånd','defenses',p.defenses)+end+
    heading('features','Färdigheter, förmågor och resurser','Skriv klassförmågor och feats; spåra användningar och återställning separat.')+
    area('Färdighetsanteckningar','skills',p.skills)+'<h4 class="derived-heading">Färdigheter · välj träning och expertis</h4>'+skillOptionsMarkup(p)+area('Anteckningar om klassförmågor, feats och artförmågor','features',p.features)+'<p class="field-help">Anteckningarna beskriver effekter; nivåvalen ovan styr de beräknade egenskaperna. Antalet ASI/feat-val begränsas av klassnivån.</p>'+area('Språk','languages',p.languages)+'<div class="resource-section"><div class="sheet-subhead"><h4>Förmågor och resurser</h4><p>Spåra klassförmågor, besvärjelseplatser och andra användningar. Välj kort vila, lång vila eller manuell återställning.</p></div>'+characterResourcesMarkup(p.resources)+'</div>'+end+
    heading('magic','Magi','Besvärjelser och resurser är samlade för snabb åtkomst.')+
    pair(field('Spellcasting ability','spellcastingAbility',p.spellcastingAbility,'list="srd-abilities"'+(classForName(p.className)?.spellAbility?' readonly aria-readonly="true"':'')),number('Spell attack bonus','spellAttack'))+number('Spell save DC','spellSaveDc')+'<datalist id="srd-abilities"><option value="Strength"><option value="Dexterity"><option value="Constitution"><option value="Intelligence"><option value="Wisdom"><option value="Charisma"></datalist>'+area('Besvärjelser · nivå, förberedda och källa','spells',p.spells)+area('Spell slots · äldre anteckningar','spellSlots',p.spellSlots)+'<p class="field-help">Attackbonus och räddnings-SV beräknas för klasser med spellcasting ability. Välj spell slots och förberedda besvärjelser enligt klassens nivå.</p>'+end+
    heading('gear','Utrustning och anteckningar')+
    area('Buren och använd utrustning','equipment',p.equipment)+area('Inventory · antal, vikt, behållare och förbrukning','inventory',p.inventory)+
    pair(number('Koppar (CP)','cp'),number('Silver (SP)','sp'))+pair(number('Elektrum (EP)','ep'),number('Guld (GP)','gp'))+number('Platina (PP)','pp')+area('Spelarens anteckningar','notes',p.notes)+end;
}
