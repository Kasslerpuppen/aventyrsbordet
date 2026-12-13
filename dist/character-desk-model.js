// Versioned projection from the character record to player desk cards.
import {speciesEffectsFor} from './character-species.js';
import {effectiveCharacter} from './character-items.js';
import {attackValues} from './character-attacks.js';
export const CHARACTER_DESK_CARDS_VERSION='character-desk-cards-v7';

export function characterDeskCards(character){
  if(!character)return [];
  const effective=effectiveCharacter(character);
  const cards=[{
    id:`character-${character.id}`,type:'Person',character:true,name:character.name,
    ancestry:character.ancestry,profession:character.className,level:character.level,portrait:character.portrait||'',
    appearance:`${character.hp}/${character.maxHp} HP · AC ${effective.ac} · ${effective.effective.speed} fot · initiativ ${character.initiative>=0?'+':''}${character.initiative}${effective.effective.resistances.length?` · resistens: ${effective.effective.resistances.join(', ')}`:''}`,
    tags:['Rollperson']
  }];
  for(const attack of character.attackEntries??[]){const values=attackValues(attack,character),linked=(character.equipmentEntries??[]).filter(item=>item.linkedAttackId===attack.id),weaponItem=linked.find(item=>item.weaponId===attack.weaponId)??linked.find(item=>item.weaponId),modifier=weaponItem?.weaponModifier||values.equipmentAttackBonus||0;cards.push({
    id:`attack-${character.id}-${attack.id}`,type:'Attack',playerCard:true,name:attack.name,
    attack:{...attack,...values,weaponArtworkKey:attack.weaponArtworkKey||weaponItem?.weaponArtworkKey||'',weaponImage:attack.weaponImage??weaponItem?.weaponImage??null,weaponModifier:Math.max(-3,Math.min(3,Number(modifier)||0)),weaponMagic:attack.weaponMagic===true||weaponItem?.weaponMagic===true||Number(modifier)!==0},summary:`${values.attackBonus>=0?'+':''}${values.attackBonus} träff · ${values.damageExpression}${attack.damageType?` ${attack.damageType}`:''} · ${values.range}${values.equipmentSources.length?` · ${values.equipmentSources.map(item=>item.itemName).join(', ')}`:''}`
  });}
  const inventory=character.equipmentEntries??[];
  if(inventory.length)cards.push({
    id:`inventory-${character.id}`,type:'Inventory',playerCard:true,name:'Inventarie',entries:inventory,
    summary:`${inventory.length} poster · ${inventory.reduce((total,item)=>total+item.quantity,0)} föremål`
  });
  const coins={cp:character.cp,sp:character.sp,ep:character.ep,gp:character.gp,pp:character.pp};
  cards.push({id:`purse-${character.id}`,type:'Purse',playerCard:true,name:'Börs',coins,
    summary:`${coins.gp} gp · ${coins.sp} sp · ${coins.cp} cp`});
  for(const [kind,type,entries] of [
    ['spells','Spell',character.spellEntries??[]],
    ['features','Feature',character.featureEntries??[]]
  ])for(const record of entries)cards.push({
    id:`${kind}-${character.id}-${record.id}`,type,playerCard:true,name:record.name,record,
    summary:kind==='equipment'?`${record.quantity} st${record.weight?` · ${record.weight} lb`:''}${record.notes?` · ${record.notes}`:''}`:
      kind==='spells'?`Nivå ${record.level}${record.prepared?' · förberedd':''}${record.range?` · ${record.range}`:''}${record.damage?` · Skada ${record.damage}`:''}${record.notes?` · ${record.notes}`:''}`:
      [record.detail,record.maximum?`${record.uses}/${record.maximum} användningar`:null].filter(Boolean).join(' · ')
  });
  const knownSpellNames=new Set((character.spellEntries??[]).map(item=>String(item.name??'').trim().toLocaleLowerCase()));
  const species=speciesEffectsFor(character);
  for(const spell of species.spells){
    if(knownSpellNames.has(spell.name.toLocaleLowerCase()))continue;
    const id=`species-spell-${character.id}-${spell.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}`;
    const record={id,name:spell.name,level:spell.level,notes:spell.detail,speciesSpell:true,spellAbility:species.spellAbility,spellAttack:species.spellAttack,spellSaveDc:species.spellSaveDc};
    cards.push({id,type:'Spell',playerCard:true,speciesSpell:true,name:spell.name,record,summary:`Artens besvärjelse · nivå ${spell.level} · ${spell.detail}`});
  }
  for(const record of character.resources??[])cards.push({
    id:`resources-${character.id}-${record.id}`,type:'Resource',playerCard:true,name:record.name,record,
    summary:`${record.current}/${record.maximum} · ${record.recovery==='short'?'kort vila':record.recovery==='long'?'lång vila':'manuell återställning'}`
  });
  return cards;
}
