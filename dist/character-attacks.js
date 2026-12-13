import {weapons,weaponById,WEAPON_CATALOG_VERSION,damageTypeLabel} from './weapon-catalog.js';
import {effectiveCharacter,equipmentAttackBonuses} from './character-items.js';
import {homebrewWeapons,homebrewWeaponById,HOMEBREW_WEAPON_CATALOG_VERSION} from './weapon-homebrew.js';
import {validDeskImage} from './desk-image.js';
import {WEAPON_ARTWORKS} from './weapon-artwork.js';

const abilityNames={strength:'Styrka',dexterity:'Smidighet',constitution:'Fysik',intelligence:'Intelligens',wisdom:'Visdom',charisma:'Karisma'};
const damageTypes=['bludgeoning','piercing','slashing','acid','cold','fire','force','lightning','necrotic','poison','psychic','radiant','thunder'];
const ammunitionNames={Arrow:'pilar',Bolt:'skäktor',Bullet:'kulor',Needle:'nålar'};
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mod=score=>Math.floor((Number(score??10)-10)/2);
const signed=value=>(value>=0?'+':'')+value;
const rollFormulaPattern=/^(\d{1,2}d\d{1,3}|\d{1,3})([+-]\d{1,3})?$/i;

export function normalizeAttack(raw={}){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('En attackpost är ogiltig.');
  const standard=weaponById(raw.weaponId),homebrew=homebrewWeaponById(raw.weaponId),weapon=standard??homebrew,source=standard&&raw.source==='srd'?'srd':homebrew&&raw.source==='homebrew'?'homebrew':'custom';
  const fallback=weapon??{};
  for(const key of ['manualAttackBonus','manualDamageBonus'])if(raw[key]!=null&&(!Number.isInteger(Number(raw[key]))||Number(raw[key])<-999||Number(raw[key])>999))throw Error('En manuell attackbonus måste vara ett heltal mellan −999 och 999.');
  const result={
    id:typeof raw.id==='string'&&raw.id?raw.id:crypto.randomUUID(),source,weaponId:source==='srd'||source==='homebrew'?fallback.id:'',
    catalogVersion:source==='srd'?WEAPON_CATALOG_VERSION:source==='homebrew'?HOMEBREW_WEAPON_CATALOG_VERSION:'',name:String(raw.name??fallback.name??'Egen attack').slice(0,140),
    manualAttackBonus:Number.isInteger(Number(raw.manualAttackBonus))&&raw.manualAttackBonus!==null?Number(raw.manualAttackBonus):null,
    manualDamageBonus:Number.isInteger(Number(raw.manualDamageBonus))&&raw.manualDamageBonus!==null?Number(raw.manualDamageBonus):null,
    ability:abilityNames[raw.ability]?raw.ability:'strength',proficient:raw.proficient===true,
    attackAdjustment:Number.isInteger(Number(raw.attackAdjustment))?Number(raw.attackAdjustment):0,
    damageDice:String(raw.damageDice??fallback.damage??'1d4'),damageType:damageTypes.includes(raw.damageType)?raw.damageType:(fallback.damageType??'bludgeoning'),
    addAbilityDamage:raw.addAbilityDamage!==false,damageAdjustment:Number.isInteger(Number(raw.damageAdjustment))?Number(raw.damageAdjustment):0,
    reach:Number.isInteger(Number(raw.reach))?Number(raw.reach):(fallback.reach??5),normalRange:Number.isInteger(Number(raw.normalRange))?Number(raw.normalRange):(fallback.normalRange??0),longRange:Number.isInteger(Number(raw.longRange))?Number(raw.longRange):(fallback.longRange??0),
    properties:Array.isArray(raw.properties)?raw.properties.filter(value=>typeof value==='string').slice(0,12):[...(fallback.properties??[])],mastery:String(raw.mastery??fallback.mastery??'').slice(0,40),ammunition:String(raw.ammunition??fallback.ammunition??'').slice(0,40),
    versatileDamage:String(raw.versatileDamage??fallback.versatileDamage??''),twoHanded:raw.twoHanded===true,weaponArtworkKey:WEAPON_ARTWORKS.some(item=>item.key===raw.weaponArtworkKey)?raw.weaponArtworkKey:'',weaponImage:validDeskImage(raw.weaponImage)&&raw.weaponImage.dataUrl.length<=120000?raw.weaponImage:null,notes:String(raw.notes??'').slice(0,2000)
  };
  if(!/^(\d{1,2}d\d{1,3}|\d{1,3})$/i.test(result.damageDice)||Number(result.damageDice.match(/d(\d+)/i)?.[1]??100)<2)throw Error('Ange vapenskada som t.ex. 1d8 eller 2d6.');
  if(result.versatileDamage&&!/^\d{1,2}d\d{1,3}$/i.test(result.versatileDamage))throw Error('Ange mångsidig skada som t.ex. 1d10.');
  if(result.reach<0||result.reach>999||result.normalRange<0||result.normalRange>99999||result.longRange<0||result.longRange>99999)throw Error('Attackens räckvidd är ogiltig.');
  if(result.attackAdjustment<-99||result.attackAdjustment>99||result.damageAdjustment<-999||result.damageAdjustment>999)throw Error('Attackens bonus är ogiltig.');
  return result;
}
export function normalizeAttacks(raw){
  if(raw==null||raw==='')return [];
  let list=raw;if(typeof raw==='string'){try{list=JSON.parse(raw);}catch{throw Error('Attacklistan kunde inte läsas.');}}
  if(!Array.isArray(list)||list.length>100)throw Error('Attacklistan måste innehålla högst 100 poster.');
  return list.map(normalizeAttack);
}
export function createWeaponAttack(weaponId,character={}){
  const standard=weaponById(weaponId),weapon=standard??homebrewWeaponById(weaponId);if(!weapon)throw Error('Välj ett vapen ur listan.');
  const ability=weapon.properties.includes('Finesse')&&Number(character.dexterity??10)>Number(character.strength??10)?'dexterity':weapon.type==='ranged'?'dexterity':'strength';
  return normalizeAttack({id:crypto.randomUUID(),source:standard?'srd':'homebrew',weaponId,name:weapon.name,ability,damageDice:weapon.damage,damageType:weapon.damageType,reach:weapon.reach??0,normalRange:weapon.normalRange??0,longRange:weapon.longRange??0,properties:weapon.properties,mastery:weapon.mastery,ammunition:weapon.ammunition,versatileDamage:weapon.versatileDamage??''});
}
export function createCustomAttack(){return normalizeAttack({id:crypto.randomUUID(),source:'custom',name:'',damageDice:'1d4',damageType:'bludgeoning',reach:5,addAbilityDamage:true});}
export function attackValues(attack,character={}){
  const effective=effectiveCharacter(character),abilityMod=mod(effective[attack.ability]),proficiency=attack.proficient?Number(character.proficiency??0):0,gear=equipmentAttackBonuses(character,attack.id);
  const baseAttackBonus=character.calculationMode==='manual'?(Number.isInteger(attack.manualAttackBonus)?attack.manualAttackBonus:0):abilityMod+proficiency+attack.attackAdjustment;
  const attackBonus=baseAttackBonus+gear.attack;
  const dice=attack.twoHanded&&attack.versatileDamage?attack.versatileDamage:attack.damageDice;
  const baseDamageBonus=character.calculationMode==='manual'?(Number.isInteger(attack.manualDamageBonus)?attack.manualDamageBonus:0):(attack.addAbilityDamage?abilityMod:0)+attack.damageAdjustment,damageBonus=baseDamageBonus+gear.damage;
  const damageExpression=dice+(damageBonus? signed(damageBonus):'');
  const range=attack.normalRange?(attack.reach&&attack.properties.includes('Thrown')?`${attack.reach} fot · kast ${attack.normalRange}/${attack.longRange} fot`:`${attack.normalRange}/${attack.longRange} fot`):attack.reach?`${attack.reach} fot räckvidd`:'—';
  return {abilityMod,proficiency,baseAttackBonus,equipmentAttackBonus:gear.attack,attackBonus,baseDamageBonus,equipmentDamageBonus:gear.damage,damageBonus,damageExpression,range,equipmentSources:gear.sources};
}
export function combatAttacksForCharacter(character={}){
  const effective=effectiveCharacter(character),attacks=(character.attackEntries??[]).map(attack=>{const values=attackValues(attack,character);return {...attack,...values,hitBonus:values.attackBonus,damage:values.damageExpression,kind:'weapon'}});
  for(const spell of character.spellEntries??[]){
    const attackType=['attack','save','other'].includes(spell.attackType)?spell.attackType:'other',damageExpression=String(spell.damage??'').trim();
    if(attackType==='attack'||attackType==='save'||damageExpression)attacks.push({id:spell.id,name:spell.name,...(attackType==='attack'?{hitBonus:Number(effective.speciesSpellAttack||effective.spellAttack)||0}:{}),damageExpression,damageType:spell.damageType??'',range:spell.range,kind:'spell',attackType,saveAbility:spell.saveAbility??'',saveDc:Number(effective.speciesSpellSaveDc||effective.spellSaveDc)||0});
  }
  return attacks;
}
export function rollAttackDice(expression){
  const match=String(expression).match(rollFormulaPattern);if(!match)throw Error('Tärningsuttrycket kunde inte slås.');
  const formula=match[1],modifier=Number((match[2]??'0').replace(/^\+/,'')||0),diceMatch=formula.match(/^(\d{1,2})d(\d{1,3})$/i);
  if(!diceMatch){const base=Number(formula);if(base>999)throw Error('Tärningsuttrycket ligger utanför tillåtna gränser.');return {dice:[],base,total:base+modifier,modifier};}
  const count=Number(diceMatch[1]),sides=Number(diceMatch[2]);
  if(count<1||count>20||sides<2||sides>100)throw Error('Tärningsuttrycket ligger utanför tillåtna gränser.');
  const dice=Array.from({length:count},()=>Math.floor(Math.random()*sides)+1);
  return {dice,total:dice.reduce((sum,value)=>sum+value,modifier),modifier};
}

const select=(label,index,key,value,options)=>`<label>${label}<select data-attack-index="${index}" data-attack-key="${key}">${options.map(([v,n])=>`<option value="${esc(v)}"${String(v)===String(value)?' selected':''}>${esc(n)}</option>`).join('')}</select></label>`;
const number=(label,index,key,value,min=-999,max=999)=>`<label>${label}<input type="number" data-attack-index="${index}" data-attack-key="${key}" value="${value}" min="${min}" max="${max}"></label>`;
const check=(label,index,key,value)=>`<label class="attack-check"><input type="checkbox" data-attack-index="${index}" data-attack-key="${key}"${value?' checked':''}>${label}</label>`;
const weaponOptions=()=>'<option value="">Välj vapen …</option>'+[['Närstrid · enkla',weapons.filter(w=>w.category==='Enkelt'&&w.type==='melee')],['Närstrid · krigsvapen',weapons.filter(w=>w.category==='Krigs'&&w.type==='melee')],['Distans · enkla',weapons.filter(w=>w.category==='Enkelt'&&w.type==='ranged')],['Distans · krigsvapen',weapons.filter(w=>w.category==='Krigs'&&w.type==='ranged')],['Äventyrsbordet · närstrid',homebrewWeapons.filter(w=>w.type==='melee')],['Äventyrsbordet · distans',homebrewWeapons.filter(w=>w.type==='ranged')]].map(([label,group])=>`<optgroup label="${label}">${group.map(weapon=>`<option value="${weapon.id}">${esc(weapon.name)} · ${weapon.damage}</option>`).join('')}</optgroup>`).join('');

export function attackEditorMarkup(attacks,character){
  const rows=attacks.map((attack,index)=>{
    const values=attackValues(attack,character),props=[...(attack.properties??[]),...(attack.ammunition?['Ammunition · '+(ammunitionNames[attack.ammunition]??attack.ammunition)]:[]),...(attack.mastery?[attack.mastery+' · mastery']:[])];
    const damage=values.damageExpression+' '+damageTypeLabel(attack.damageType);
    const summary=`<div class="attack-summary"><div><strong>${esc(attack.name||'Egen attack')}</strong><small>${signed(values.attackBonus)} träff · ${esc(damage)} · ${esc(values.range)}</small></div><div class="attack-rolls"><button type="button" class="btn small ghost" data-roll-kind="hit" data-attack-index="${index}">Slå träff</button><button type="button" class="btn small ghost" data-roll-kind="damage" data-attack-index="${index}">Slå skada</button></div></div>`;
    const source=attack.source==='srd'?'<span class="badge dim">SRD 5.2.1</span>':attack.source==='homebrew'?'<span class="badge gold">Äventyrsbordet · egen data</span>':'<span class="badge gold">Egen attack</span>';
    const details=`<details class="attack-details"><summary>Detaljer ${props.length?'<span>'+esc(props.join(' · '))+'</span>':''}</summary><div class="attack-fields">`+
      (attack.source==='srd'||attack.source==='homebrew'?`<label>Vapen<select data-attack-index="${index}" data-attack-key="weaponId">${weaponOptions().replace(`value="${attack.weaponId}"`,`value="${attack.weaponId}" selected`)}</select></label>`:`<label>Attackens namn<input data-attack-index="${index}" data-attack-key="name" value="${esc(attack.name)}" maxlength="140"></label><label>Skada · tärning eller fast värde<input data-attack-index="${index}" data-attack-key="damageDice" value="${esc(attack.damageDice)}" placeholder="1d8" pattern="([0-9]{1,2}d[0-9]{1,3}|[0-9]{1,3})"></label><label>Skadetyp<select data-attack-index="${index}" data-attack-key="damageType">${damageTypes.map(type=>`<option value="${type}"${type===attack.damageType?' selected':''}>${esc(damageTypeLabel(type))}</option>`).join('')}</select></label>`)+
      (character.calculationMode==='manual'?number('Manuell träffbonus',index,'manualAttackBonus',attack.manualAttackBonus??0,-999,999)+number('Manuell skadebonus',index,'manualDamageBonus',attack.manualDamageBonus??0,-999,999):select('Förmåga',index,'ability',attack.ability,Object.entries(abilityNames))+check('Lägg till träningsbonus',index,'proficient',attack.proficient)+number('Övrig träffbonus',index,'attackAdjustment',attack.attackAdjustment,-99,99)+check('Lägg till egenskapsbonus på skada',index,'addAbilityDamage',attack.addAbilityDamage)+number('Övrig skadebonus',index,'damageAdjustment',attack.damageAdjustment,-999,999))+
      (attack.versatileDamage?check('Använd med två händer · '+attack.versatileDamage,index,'twoHanded',attack.twoHanded):'')+
      (attack.source==='custom'?number('Räckvidd i fot',index,'reach',attack.reach,0,999)+number('Normal räckvidd i fot',index,'normalRange',attack.normalRange,0,99999)+number('Lång räckvidd i fot',index,'longRange',attack.longRange,0,99999):'')+
      `<label class="attack-notes">Egna egenskaper eller anteckningar<textarea data-attack-index="${index}" data-attack-key="notes" maxlength="2000">${esc(attack.notes)}</textarea></label><button type="button" class="btn small danger" data-remove-attack="${index}">Ta bort attack</button></div></details>`;
    return `<article class="attack-card" data-attack-card="${index}">${summary}<div class="attack-meta">${source}${props.map(prop=>`<span class="badge dim">${esc(prop)}</span>`).join('')}</div>${details}<p class="attack-result" data-attack-result="${index}" role="status" aria-live="polite"></p></article>`;
  }).join('');
  return `<div class="attack-editor" data-character-attacks><input type="hidden" name="attackEntries" value="${esc(JSON.stringify(attacks))}"><div class="attack-list">${rows||'<p class="empty-attacks">Inga attacker ännu. Välj ett vapen eller lägg till en egen attack.</p>'}</div><div class="attack-add"><label class="sr-only" for="weapon-choice">Välj vapen ur SRD 5.2.1</label><select id="weapon-choice" data-new-weapon>${weaponOptions()}</select><button type="button" class="btn primary" data-add-weapon>Lägg till vapen</button><button type="button" class="btn ghost" data-add-custom>Egen attack</button></div><p class="field-help">Vapnen fyller i skada, skadetyp, räckvidd och egenskaper. Träffbonus och skada räknas från rollpersonens värden och dina val. Kontrollera träning och tillfälliga bonusar.</p></div>`;
}

export function bindCharacterAttacks(root,character,onDirty=()=>{}){
  const editor=root.querySelector('[data-character-attacks]');if(!editor)return;
  const hidden=editor.querySelector('[name="attackEntries"]');let attacks=normalizeAttacks(hidden.value);
  const render=()=>{const replacement=attackEditorMarkup(attacks,character);const temp=document.createElement('div');temp.innerHTML=replacement;editor.replaceWith(temp.firstElementChild);bindCharacterAttacks(root,character,onDirty);};
  editor.addEventListener('change',event=>{
    const target=event.target;
    if(target.matches('[data-attack-index][data-attack-key]')){
      const index=Number(target.dataset.attackIndex),key=target.dataset.attackKey,previous=attacks[index];if(!previous)return;
      if(key==='weaponId'){const next=createWeaponAttack(target.value,character);next.id=previous.id;attacks[index]=next;}
      else {let value=target.type==='checkbox'?target.checked:target.value;if(target.type==='number')value=Number(value);attacks[index]={...previous,[key]:value};hidden.value=JSON.stringify(attacks);}
      onDirty();render();return;
    }
  });
  editor.addEventListener('input',event=>{
    const target=event.target;if(!target.matches('[data-attack-index][data-attack-key]')||target.tagName==='SELECT'||target.type==='checkbox')return;
    const index=Number(target.dataset.attackIndex),key=target.dataset.attackKey,previous=attacks[index];if(!previous)return;
    const value=target.type==='number'?(target.value===''?0:Number(target.value)):target.value;
    attacks[index]={...previous,[key]:value};hidden.value=JSON.stringify(attacks);onDirty();
    const card=target.closest('.attack-card'),values=attackValues(attacks[index],character),summary=card?.querySelector('.attack-summary small');if(summary)summary.textContent=`${signed(values.attackBonus)} träff · ${values.damageExpression} ${damageTypeLabel(attacks[index].damageType)} · ${values.range}`;
    const name=card?.querySelector('.attack-summary strong');if(name&&key==='name')name.textContent=value||'Egen attack';
  });
  editor.addEventListener('click',event=>{
      const button=event.target.closest('button');if(!button)return;
    if(button.hasAttribute('data-add-weapon')){const select=editor.querySelector('[data-new-weapon]');if(!select.value)return;attacks.push(createWeaponAttack(select.value,character));onDirty();render();editor.querySelector('[data-new-weapon]').focus();}
    if(button.hasAttribute('data-add-custom')){attacks.push(createCustomAttack());onDirty();render();editor.querySelector('.attack-card:last-child [data-attack-key="name"]')?.focus();}
    if(button.hasAttribute('data-remove-attack')){attacks.splice(Number(button.dataset.removeAttack),1);onDirty();render();}
    if(button.dataset.rollKind){const attack=attacks[Number(button.dataset.attackIndex)],values=attackValues(attack,character),expression=button.dataset.rollKind==='hit'?`1d20${values.attackBonus?signed(values.attackBonus):''}`:values.damageExpression;try{const result=rollAttackDice(expression);const label=button.dataset.rollKind==='hit'?'Träffslag':'Skada',parts=[...result.dice];if(result.base!==undefined)parts.push(String(result.base));if(result.modifier)parts.push(signed(result.modifier));editor.querySelector(`[data-attack-result="${button.dataset.attackIndex}"]`).textContent=`${label}: ${parts.join(' + ').replace('+ -','− ')} = ${result.total}`;}catch(error){editor.querySelector(`[data-attack-result="${button.dataset.attackIndex}"]`).textContent=error.message;}}
  });
}
