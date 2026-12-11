// NPCStatBlockView 1.0.0 — presentation and editing controls for generated NPC rules.
const abilities=[['str','Styrka'],['dex','Smidighet'],['con','Fysik'],['int','Intelligens'],['wis','Visdom'],['cha','Karisma']];
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function npcStatBlockMarkup(rules,{editable=false,open=false}={}){
  const stat=rules?.statBlock;if(!stat)return '';
  const value=(field,label,path,type='text')=>editable
    ?`<label>${label}<input type="${type}" data-npc-stat-path="${path}" value="${esc(field)}"${type==='number'?' step="1"':''}></label>`
    :`<div class="npc-stat-value"><small>${label}</small><strong>${esc(field)}</strong></div>`;
  const abilitiesMarkup=abilities.map(([key,label])=>editable
    ?value(stat.abilities?.[key],label,`statBlock.abilities.${key}`,'number')
    :`<div class="npc-stat-ability"><small>${label}</small><strong>${esc(stat.abilities?.[key])}</strong></div>`).join('');
  const actions=(stat.actions??[]).map((action,index)=>{
    const path=`statBlock.actions.${index}`;
    const actionFields=editable
      ?`${value(action.name,'Attack',`${path}.name`)}${value(action.type,'Typ',`${path}.type`)}${value(action.toHit,'Träffbonus',`${path}.toHit`,'number')}${value(action.damage,'Skada',`${path}.damage`)}${value(action.damageType,'Skadetyp',`${path}.damageType`)}${value(action.reachFeet??'','Räckvidd · fot',`${path}.reachFeet`,'number')}${value((action.rangeFeet??[]).join('/'),'Distans · fot',`${path}.rangeFeet`)}`
      :`<div class="npc-stat-action-line"><strong>${esc(action.name)}</strong><span>${esc(action.type==='ranged'?'Distans':'Närstrid')}</span>${action.toHit!=null?`<span>Träff ${Number(action.toHit)>=0?'+':''}${esc(action.toHit)}</span>`:''}<span>${esc(action.damage)} ${esc(action.damageType)}</span>${action.reachFeet?`<span>Räckvidd ${esc(action.reachFeet)} fot</span>`:''}${action.rangeFeet?.length?`<span>Distans ${esc(action.rangeFeet[0])}/${esc(action.rangeFeet[1])} fot</span>`:''}</div>`;
    return `<article class="npc-stat-action"><h5>${editable?'Attack '+(index+1):esc(action.name)}</h5><div class="npc-stat-action-fields">${actionFields}</div></article>`;
  }).join('');
  const tactics=editable
    ?`<label class="npc-stat-tactics">Taktik<textarea data-npc-stat-path="statBlock.tactics">${esc(stat.tactics)}</textarea></label>`
    :`<p class="npc-stat-tactics"><b>Taktik:</b> ${esc(stat.tactics)}</p>`;
  const presence=rules.presence?`<p class="npc-stat-presence"><b>Social närvaro:</b> ${editable?`<textarea data-npc-stat-path="presence">${esc(rules.presence)}</textarea>`:esc(rules.presence)}</p>`:'';
  return `<details class="npc-stat-block" data-npc-stat-block${open||editable?' open':''}><summary>Statblock · ${esc(stat.label??rules.profileId??'D&D 2024')}</summary><div class="npc-stat-body"><p class="npc-stat-version">${esc(rules.system??'dnd5e')} · ${esc(rules.edition??'2024')} · Profil ${esc(rules.profileId??'auto')}</p><div class="npc-stat-summary">${value(stat.armorClass,'AC','statBlock.armorClass','number')}${value(stat.hitPoints,'HP','statBlock.hitPoints','number')}${value(stat.speedFeet,'Förflyttning · fot','statBlock.speedFeet','number')}${value(stat.initiativeModifier,'Initiativ','statBlock.initiativeModifier','number')}</div><h4>Grundegenskaper</h4><div class="npc-stat-abilities">${abilitiesMarkup}</div><h4>Attacker</h4><div class="npc-stat-actions">${actions}</div>${tactics}${presence}</div></details>`;
}

export {npcStatBlockMarkup};
