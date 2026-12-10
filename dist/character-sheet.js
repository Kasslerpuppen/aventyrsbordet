import {normalizeAttacks,attackEditorMarkup,bindCharacterAttacks} from './character-attacks.js';
import {SRD_SPECIES,SRD_CLASSES,SRD_SUBCLASSES,classForName,normalizeResources,proficiencyBonusForLevel} from './character-rules.js';
import {characterResourcesMarkup,bindCharacterResources} from './character-resources.js';
import {normalizeRecords,recordEditorMarkup,bindRecordEditors} from './character-records.js';

// Manual and structured sheet for D&D 5e (2024), SRD 5.2.1.
export const srdSpecies=SRD_SPECIES.map(item=>item.label);
export const srdClasses=SRD_CLASSES.map(item=>item.label.split(' (')[0]);
export const characterLabels={name:'Namn',player:'Spelare',portrait:'Porträtt',ancestry:'Art / folkslag',lineage:'Härkomst / variant',size:'Storlek',className:'Klass',subclass:'Underklass',level:'Nivå',background:'Bakgrund',skills:'Färdigheter',features:'Förmågor och feats',languages:'Språk',defenses:'Försvar',attacks:'Äldre attackanteckningar',attackEntries:'Vapen och attacker',featureEntries:'Förmågor',equipmentEntries:'Utrustning',spellEntries:'Besvärjelser',spells:'Besvärjelser',spellSlots:'Spell slots',resources:'Spårade resurser',equipment:'Utrustning',inventory:'Inventory',notes:'Anteckningar',hitDice:'Hit Dice',hitDiceTotal:'Hit Dice totalt',hitDiceRemaining:'Hit Dice kvar',hitDieSize:'Hit Die',deathSaves:'Death Saves',exhaustion:'Utmattning',spellcastingAbility:'Spellcasting ability',spellAttack:'Spell attack bonus',spellSaveDc:'Spell save DC',spellPointsCurrent:'Spell points kvar',spellPointsMax:'Spell points max',ac:'AC',initiative:'Initiativ',hp:'HP',maxHp:'Max HP',tempHp:'Tillfälliga HP',speed:'Hastighet',proficiency:'Träningsbonus',strength:'Styrka',dexterity:'Smidighet',constitution:'Fysik',intelligence:'Intelligens',wisdom:'Visdom',charisma:'Karisma',cp:'CP',sp:'SP',ep:'EP',gp:'GP',pp:'PP'};
export {characterDefaults,parseCharacter,numericFields,textFields} from './character-model.js';
import {characterDefaults,parseCharacter,numericFields,textFields} from './character-model.js';

export function bindCharacterSheet(form,character,onDirty=()=>{}){
  if(!form)return;bindCharacterAttacks(form,character,onDirty);bindCharacterResources(form,character,onDirty);bindRecordEditors(form,onDirty,{getResources:()=>character.resources??[],getSpellPoints:()=>({current:Number(form.querySelector('[name="spellPointsCurrent"]')?.value??character.spellPointsCurrent),maximum:Number(form.querySelector('[name="spellPointsMax"]')?.value??character.spellPointsMax)})});
  form.addEventListener('input',event=>{
    const key=event.target.name;
    if(key==='className'){
      const klass=classForName(event.target.value);if(klass){character.hitDieSize=klass.hitDie;const die=form.querySelector('[name="hitDieSize"]');if(die)die.value=klass.hitDie;onDirty();}return;
    }
    if(key==='level'){
      const previous=Number(character.level)||1,value=Number(event.target.value);
      if(!Number.isInteger(value)||value<1||value>20)return;
      if(character.hitDiceTotal===previous){character.hitDiceTotal=value;character.hitDiceRemaining=Math.min(value,character.hitDiceRemaining+Math.max(0,value-previous));const total=form.querySelector('[name="hitDiceTotal"]'),remaining=form.querySelector('[name="hitDiceRemaining"]');if(total)total.value=value;if(remaining)remaining.value=character.hitDiceRemaining;}
      character.level=value;character.proficiency=proficiencyBonusForLevel(value);const bonus=form.querySelector('[name="proficiency"]');if(bonus)bonus.value=character.proficiency;refreshAttackSummaries(form,character);onDirty();return;
    }
    if(!['strength','dexterity','constitution','intelligence','wisdom','charisma'].includes(key))return;
    character[key]=Number(event.target.value)||0;
    refreshAttackSummaries(form,character);
  });
}

function refreshAttackSummaries(form,character){
  const hidden=form.querySelector('[name="attackEntries"]');if(!hidden)return;
  let attacks;try{attacks=normalizeAttacks(hidden.value);}catch{return;}
  form.querySelectorAll('.attack-card').forEach((card,index)=>{
    const attack=attacks[index];if(!attack)return;
    const abilityModifier=Math.floor((Number(character[attack.ability]??10)-10)/2),attackBonus=abilityModifier+(attack.proficient?Number(character.proficiency??0):0)+attack.attackAdjustment;
    const damageBonus=(attack.addAbilityDamage?abilityModifier:0)+attack.damageAdjustment,dice=attack.twoHanded&&attack.versatileDamage?attack.versatileDamage:attack.damageDice;
    const damage=dice+(damageBonus?(damageBonus>0?'+':'')+damageBonus:'');
    const range=attack.normalRange?`${attack.normalRange}/${attack.longRange} fot`:attack.reach?`${attack.reach} fot räckvidd`:'—';
    const summary=card.querySelector('.attack-summary small');if(summary)summary.textContent=`${attackBonus>=0?'+':''}${attackBonus} träff · ${damage} · ${range}`;
  });
}

export function characterFormMarkup(character,{field,area,pair}){
  const p=characterDefaults(character);
  const number=(label,key)=>{const [min,max]=numericFields[key];return field(label,key,p[key],`required type="number" min="${min}" max="${max}"`);};
  const heading=(id,label,help='')=>`<section class="sheet-section" id="sheet-${id}"><div class="sheet-section-head"><h3>${label}</h3>${help?`<p>${help}</p>`:''}</div>`;
  const end='</section>';
  const nav='<nav class="sheet-nav" aria-label="Rollpersonens blad"><a href="#sheet-identity">Identitet</a><a href="#sheet-abilities">Värden</a><a href="#sheet-combat">Strid</a><a href="#sheet-features">Förmågor</a><a href="#sheet-magic">Magi</a><a href="#sheet-gear">Utrustning</a></nav>';
  const oldAttacks=p.attacks?`<details class="legacy-attack-notes"><summary>Äldre fritextanteckningar om attacker</summary>${area('Sparade anteckningar · de raderas inte','attacks',p.attacks)}<p class="field-help">Lägg till motsvarande poster ovan när du vill använda tärningsslag och tydliga vapenegenskaper.</p></details>`:'';
  return '<p class="field-help sheet-baseline">D&amp;D 2024 · SRD 5.2.1 / CC BY 4.0. <a href="https://www.dndbeyond.com/srd" target="_blank" rel="noopener">Regelkällan</a>. Fyll i det som är relevant; attacker och vanliga värden hjälper bladet direkt under spel.</p>'+nav+
    heading('identity','Identitet och ursprung','Rollpersonens namn och grundläggande sammanhang.')+
    field('Rollpersonens namn','name',p.name,'required maxlength="140"')+pair(field('Spelare','player',p.player),field('Art / folkslag','ancestry',p.ancestry,'list="srd-species"'))+
    '<datalist id="srd-species">'+srdSpecies.map(name=>'<option value="'+name+'"></option>').join('')+'</datalist><datalist id="srd-classes">'+srdClasses.map(name=>'<option value="'+name+'"></option>').join('')+'</datalist><datalist id="srd-subclasses">'+SRD_SUBCLASSES.map(item=>'<option value="'+item.label+'"></option>').join('')+'</datalist><p class="field-help">Alla nio arter och tolv klasser i SRD 5.2.1 finns som förslag. Egna arter, klasser och underklasser kan också anges.</p>'+pair(field('Härkomst / variant','lineage',p.lineage),field('Storlek','size',p.size))+pair(field('Klass','className',p.className,'list="srd-classes"'),number('Nivå','level'))+pair(field('Underklass','subclass',p.subclass,'list="srd-subclasses"'),area('Bakgrund','background',p.background))+end+
    heading('abilities','Grundegenskaper','Bonusar för attacker hämtas från valda värden.')+
    pair(number('Styrka','strength'),number('Smidighet','dexterity'))+pair(number('Fysik','constitution'),number('Intelligens','intelligence'))+pair(number('Visdom','wisdom'),number('Karisma','charisma'))+field('Träningsbonus · beräknas från nivå','proficiency',p.proficiency,'type="number" readonly aria-readonly="true" title="Räknas automatiskt från rollpersonens nivå"')+'<p class="field-help">Träningsbonusen följer rollpersonens totala nivå enligt SRD 5.2.1.</p>'+end+
    heading('combat','Strid och försvar','Snabböversikt, attacker och resurser som ofta behövs under spel.')+
    `<div class="sheet-combat-summary"><span><small>HP</small><strong>${p.hp} / ${p.maxHp}</strong><em>+${p.tempHp} tillfälliga</em></span><span><small>AC</small><strong>${p.ac}</strong></span><span><small>Initiativ</small><strong>${p.initiative>=0?'+':''}${p.initiative}</strong></span><span><small>Hastighet</small><strong>${p.speed} fot</strong></span></div>`+
    pair(number('AC','ac'),number('Initiativbonus','initiative'))+pair(number('Nuvarande HP','hp'),number('Max HP','maxHp'))+pair(number('Tillfälliga HP','tempHp'),number('Hastighet (fot)','speed'))+pair(number('Hit Dice totalt','hitDiceTotal'),number('Hit Dice kvar','hitDiceRemaining'))+pair(field('Hit Die · d4, d6, d8, d10 eller d12','hitDieSize',p.hitDieSize,'required type="number" min="4" max="12" step="2"'),number('Utmattning','exhaustion'))+field('Death Saves · framgångar och misslyckanden','deathSaves',p.deathSaves)+
    '<div class="attack-section"><div class="sheet-subhead"><h4>Vapen och attacker</h4><p>Välj ett SRD-vapen för att fylla i skada och räckvidd. Träff- och skadetärning kan slås direkt.</p></div>'+attackEditorMarkup(p.attackEntries,p)+'</div>'+oldAttacks+
    area('Räddningsslag, resistenser, immuniteter och tillstånd','defenses',p.defenses)+end+
    heading('features','Färdigheter, förmågor och resurser','Skriv klassförmågor och feats; spåra användningar och återställning separat.')+
    area('Färdigheter · träning, expertis och bonusar','skills',p.skills)+area('Språk','languages',p.languages)+'<div class="sheet-subhead"><h4>Förmågor och feats</h4><p>Poster med detaljer och användningar.</p></div>'+recordEditorMarkup('features',p.featureEntries)+'<div class="resource-section"><div class="sheet-subhead"><h4>Spårade resurser</h4><p>Välj kort vila, lång vila eller manuell återställning.</p></div>'+characterResourcesMarkup(p.resources)+'</div>'+end+
    heading('magic','Magi','Besvärjelser och resurser är samlade för snabb åtkomst.')+
    pair(field('Spellcasting ability','spellcastingAbility',p.spellcastingAbility,'list="srd-abilities"'),number('Spell attack bonus','spellAttack'))+pair(number('Spell save DC','spellSaveDc'),number('Spell points kvar','spellPointsCurrent'))+number('Spell points max','spellPointsMax')+'<datalist id="srd-abilities"><option value="Strength"><option value="Dexterity"><option value="Constitution"><option value="Intelligence"><option value="Wisdom"><option value="Charisma"></datalist>'+recordEditorMarkup('spells',p.spellEntries,{resources:p.resources,spellPoints:{current:p.spellPointsCurrent,maximum:p.spellPointsMax}})+'<p class="field-help">Besvärjelser kan förbruka Spell points direkt från fälten ovan eller en annan spårad resurs. Cantrips kostar inget. Skada är valfri och kan slås från kortet.</p>'+end+
    heading('gear','Utrustning och anteckningar')+
    recordEditorMarkup('equipment',p.equipmentEntries)+
    pair(number('Koppar (CP)','cp'),number('Silver (SP)','sp'))+pair(number('Elektrum (EP)','ep'),number('Guld (GP)','gp'))+number('Platina (PP)','pp')+area('Spelarens anteckningar','notes',p.notes)+end;
}
