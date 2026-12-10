import {PortalStore,PORTAL_KEY} from './portal-store.js';
import {characterDefaults,characterFormMarkup,parseCharacter,bindCharacterSheet} from './character-sheet.js';
import {finishRest} from './character-rest.js';
import {backgroundForId} from './character-rules.js';
import {makeTransfer} from './character-transfer.js';
import {downloadCharacter,showCharacterImport,showCharacterShare,showImportReview,sheetField,sheetArea,sheetPair,escapeHTML} from './character-ui.js';

export const CHARACTER_DESK_KEY='aventyrsbordet-character-desk-v8';
export const CHARACTER_DESK_VERSION='character-desk-v8';
const root=document.querySelector('#characters-app');
const playerMode=new URLSearchParams(location.search).get('view')==='player';
const store=new PortalStore(localStorage,playerMode?PORTAL_KEY:CHARACTER_DESK_KEY);
const esc=escapeHTML;
let active=null,draft=null,view='player',dirty=false,busy=false,errorMessage='';
const getCharacter=()=>draft?.character??active?.character??null;
const recordFor=id=>store.get(id);
const options={getCurrent:id=>recordFor(id)?.character,onApply:async request=>{
  if(dirty)throw Error('Spara eller exportera ändringarna innan import.');
  await store.import(request);active=store.get(request.copy?store.activeId:request.incoming.character.id);draft=null;render();status('Karaktären importerades på den här enheten.');
}};
function status(message){const el=document.querySelector('#character-status');if(el)el.textContent=message;}
function publishedCharacter(){window.abCharacterDeskCharacter=playerMode?null:(active?.character??null);window.dispatchEvent(new CustomEvent('ab:character-change'));}
function topActions(){
  return `<div class="character-toolbar"><div class="character-view-tabs" role="group" aria-label="Rollpersonens vy"><button type="button" data-character-view="player" aria-pressed="${view==='player'}" class="${view==='player'?'active':''}">Skrivbord</button><button type="button" data-character-view="sl" aria-pressed="${view==='sl'}" class="${view==='sl'?'active':''}">SL-kort</button><button type="button" data-character-view="edit" aria-pressed="${view==='edit'}" class="${view==='edit'?'active':''}">Redigera</button></div><div class="character-toolbar-actions">${!playerMode?'<button type="button" class="secondary" data-character-action="new">＋ Ny rollperson</button>':''}<button type="button" class="secondary" data-character-action="import">Importera</button>${getCharacter()&&!draft?'<button type="button" class="primary" data-character-action="share">Dela</button>':''}</div></div>`;
}
function resourceCards(character){
  const resources=character.resources??[];
  return resources.length?resources.map(resource=>`<div class="tracked-resource"><div><strong>${esc(resource.name)}</strong><small>${resource.current}/${resource.maximum} · ${esc(resource.recovery==='short'?'kort vila':resource.recovery==='long'?'lång vila':'manuell')}</small></div><button type="button" data-use-resource="${esc(resource.id)}" ${resource.current<=0?'disabled':''} aria-label="Använd ${esc(resource.name)}">−1</button></div>`).join(''):'<p class="field-help">Lägg till förmågor och andra resurser under Redigera för att spåra användningar.</p>';
}
function featureSummary(character){
  return [character.backgroundFeat&&`Bakgrundsfeat: ${character.backgroundFeat}`,character.speciesTraits&&`Artens egenskaper: ${character.speciesTraits}`,character.features].filter(Boolean).join('\n\n');
}
function attackCards(character){
  const entries=character.attackEntries??[];
  if(!entries.length)return '<p class="field-help">Inga vapen valda ännu. Lägg till vapen under Redigera.</p>';
  return entries.map(attack=>{
    const ability=Math.floor((Number(character[attack.ability]??10)-10)/2),bonus=ability+(attack.proficient?Number(character.proficiency??0):0)+Number(attack.attackAdjustment??0),damageBonus=(attack.addAbilityDamage?ability:0)+Number(attack.damageAdjustment??0),damage=(attack.twoHanded&&attack.versatileDamage?attack.versatileDamage:attack.damageDice)+(damageBonus?(damageBonus>0?'+':'')+damageBonus:'');
    return `<article class="character-attack"><div><strong>${esc(attack.name)}</strong><small>${esc(attack.damageType||'')} · ${attack.normalRange?`${attack.normalRange}/${attack.longRange} fot`:attack.reach?`${attack.reach} fot räckvidd`:''}</small></div><div class="attack-roll-buttons"><button type="button" class="dice-link" data-roll="1d20${bonus>=0?'+':''}${bonus}" data-roll-label="${esc(attack.name)} · träff">Träff ${bonus>=0?'+':''}${bonus}</button><button type="button" class="dice-link" data-roll="${esc(damage)}" data-roll-label="${esc(attack.name)} · skada">Skada ${esc(damage)}</button></div></article>`;
  }).join('');
}
function playerDesk(character){
  const stats=[['STR',character.strength],['DEX',character.dexterity],['CON',character.constitution],['INT',character.intelligence],['WIS',character.wisdom],['CHA',character.charisma]];
  const traits=featureSummary(character);
  return `<div class="character-board">
    <article class="character-portrait-card"><div class="character-art" role="img" aria-label="Porträttyta för ${esc(character.name)}"><span>Rollperson · nivå ${character.level}</span></div><div class="character-caption"><div class="eyebrow">${esc(character.ancestry||'Art ej angiven')} · ${esc(character.className||'Klass ej angiven')}</div><h2>${esc(character.name)}</h2><p>${esc((character.backgroundId==='custom'&&character.backgroundName)||backgroundForId(character.backgroundId)?.label||character.background||'En rollperson i Skymningslanden.')}</p><div class="tags"><span class="tag green">${esc(character.subclass||'Underklass ej vald')}</span><span class="tag">${character.hp}/${character.maxHp} HP</span></div></div></article>
    <div class="character-note-stack"><details class="character-note character-friends" open><summary><span><small>ANTECKNING</small><strong>Mina anteckningar</strong></span><b aria-hidden="true">▾</b></summary><div class="note-copy">${character.notes?esc(character.notes).replace(/\n/g,'<br>'):'Samla namn, löften och sådant du vill komma ihåg.'}</div></details><details class="character-note character-clues" open><summary><span><small>UNDER SPEL</small><strong>Förmågor och regler</strong></span><b aria-hidden="true">▾</b></summary><div class="note-copy">${traits?esc(traits).replace(/\n/g,'<br>'):'Klassförmågor, bakgrundsfeat och artens egenskaper visas här.'}</div></details>
      <div class="character-stat-grid">${stats.map(([label,value])=>`<div><small>${label}</small><strong>${Number(value)||10}</strong></div>`).join('')}</div>
      <section class="character-color-card character-resources-card"><h3>Förmågor & resurser</h3>${resourceCards(character)}</section>
      <section class="character-color-card character-attacks-card"><details open><summary>Vapen</summary>${attackCards(character)}</details></section>
      <div class="character-bottom-grid"><section class="character-color-card"><details><summary>Besvärjelser</summary><p>${character.spells?esc(character.spells).replace(/\n/g,'<br>'):'Lägg till besvärjelser i redigeringsvyn.'}</p><p class="field-help">Spell attack ${character.spellAttack>=0?'+':''}${character.spellAttack} · Save DC ${character.spellSaveDc||'—'}</p></details></section><section class="character-color-card"><details><summary>Inventory</summary><p>${character.inventory?esc(character.inventory).replace(/\n/g,'<br>'):'Din utrustning och dina ägodelar visas här.'}</p></details></section></div>
    </div>
    <footer class="character-rest-bar"><div><small>VILA</small><strong>Återställ det som din rollperson behöver.</strong></div><label>Hit Dice att använda vid kort vila<input type="number" min="0" max="${character.hitDiceRemaining}" value="0" data-rest-dice></label><button type="button" class="secondary" data-rest="short">Avsluta kort vila</button><button type="button" class="primary" data-rest="long">Avsluta lång vila</button></footer>
  </div>`;
}
function compactCard(character){
  const traits=featureSummary(character)||((character.backgroundId==='custom'&&character.backgroundName)||backgroundForId(character.backgroundId)?.label||character.background||'Rollpersonens förmågor och bakgrund.');
  return `<div class="compact-character-layout"><article class="compact-character-card"><div class="compact-character-art"><span>${esc(character.ancestry||'Rollperson')}</span></div><div class="compact-character-body"><div class="eyebrow">SPELARE · ${esc(character.player||'Ej angiven')}</div><h2>${esc(character.name)}</h2><p>${esc(character.ancestry||'Art ej angiven')} · ${esc(character.className||'Klass ej angiven')} · nivå ${character.level}</p><div class="compact-combat-stats"><span><small>AC</small><strong>${character.ac}</strong></span><span><small>HP</small><strong>${character.hp}/${character.maxHp}</strong></span><span><small>INIT</small><strong>${character.initiative>=0?'+':''}${character.initiative}</strong></span><span><small>HAST</small><strong>${character.speed} ft</strong></span></div><div class="compact-character-tags"><span class="tag green">${esc(character.subclass||'Underklass ej vald')}</span><span class="tag">${(character.resources??[]).filter(item=>item.current>0).length} aktiva resurser</span></div><p>${esc(traits)}</p></div></article><aside class="compact-character-help"><div class="eyebrow">KANVASSKRIVBORDET</div><h3>Personkort för spelledaren</h3><p>Kortet visar rollpersonens identitet, värden och valda förmågor. Öppna det för hela rollpersonens skrivbord och klicka på ett tärningsslag för att använda samma tärningsbricka som resten av GUI:t.</p><button type="button" class="primary" data-character-view="player">Öppna spelarens skrivbord</button></aside></div>`;
}
function editor(character){
  return `<form class="character-editor panel" id="character-edit-form" novalidate><div class="character-editor-head"><div class="eyebrow">${draft?'NY ROLLPERSON':'REDIGERA ROLLPERSON'}</div><h2>${esc(character.name||'Namnlös rollperson · utkast')}</h2><p>D&amp;D 5e (2024) · SRD 5.2.1. Tomma rubrikfält sparas inte; klass, XP och valda egenskaper räknar om värden automatiskt.</p></div><div class="fields">${characterFormMarkup(character,{field:sheetField,area:sheetArea,pair:sheetPair})}</div><p class="error" role="alert" id="character-editor-error">${esc(errorMessage)}</p><footer class="character-editor-footer"><span id="character-save-state" role="status">${dirty?'Osparade ändringar':draft?'Inte sparad ännu':'Sparad lokalt'}</span><div><button type="button" class="secondary" data-character-action="cancel">Avbryt</button><button type="submit" class="primary">Spara rollperson</button></div></footer></form>`;
}
function noCharacter(){
  return `<div class="character-welcome panel"><div class="eyebrow">${playerMode?'DIN PLATS VID BORDET':'SPELARGRUPPEN'}</div><h2>${playerMode?'Ta fram din rollperson.':'Lägg en rollperson på skrivbordet.'}</h2><p>${playerMode?'Importera länken från spelledaren eller skapa ditt blad. Du ser bara din egen karaktär i det här läget.':'Skapa en rollperson eller importera en sparad karaktär. Den visas sedan som ett kort på kanvasskrivbordet.'}</p><div class="actions"><button type="button" class="primary" data-character-action="new">Skapa rollperson</button><button type="button" class="secondary" data-character-action="import">Importera karaktär</button></div></div>`;
}
function render(){
  if(!root)return;
  publishedCharacter();
  const character=getCharacter();
  const list=playerMode?'':`<aside class="character-library"><div class="eyebrow">LOKALA ROLLPERSONER</div>${store.records.map(item=>`<button type="button" class="character-list-item ${item.character.id===active?.character.id?'active':''}" data-select-character="${esc(item.character.id)}"><strong>${esc(item.character.name)}</strong><small>${esc(item.character.className||'Klass ej angiven')} · nivå ${item.character.level}</small></button>`).join('')||'<p class="field-help">Inga sparade rollpersoner ännu.</p>'}</aside>`;
  const body=!character?noCharacter():view==='edit'?editor(character):view==='sl'?compactCard(character):playerDesk(character);
  root.innerHTML=`<header class="character-page-header"><div><div class="eyebrow">${playerMode?'SPELARSKRIVBORD':'ROLLPERSONER · SKYMNINGSLANDEN'}</div><h1>${esc(character?.name||'Rollpersonens skrivbord')}</h1><p>${playerMode?'Din karaktär, samlad för spel.':'Samma rollperson som personkort, spelarskrivbord och redigerbart blad.'}</p></div>${character?topActions():''}</header><div class="character-page-layout">${list}<div class="character-page-content">${body}<p class="character-status" id="character-status" role="status">${esc(errorMessage|| (playerMode?'Sparas som en lokal kopia på den här enheten.':'Sparas lokalt i spelledarens bibliotek.'))}</p></div></div>`;
  if(view==='edit'&&character){const form=root.querySelector('#character-edit-form');bindCharacterSheet(form,character,()=>{dirty=true;const state=root.querySelector('#character-save-state');if(state)state.textContent='Osparade ändringar';});}
  if(playerMode){document.body.classList.add('player-mode');const user=document.querySelector('.user');if(user){user.textContent='SP';user.title='Spelare';}document.querySelector('[data-page-nav="players"]')?.classList.add('active');}
  else{document.body.classList.remove('player-mode');const user=document.querySelector('.user');if(user){user.textContent='SL';user.title='Spelledare';}}
}
async function saveCharacter(values){
  if(busy)return;busy=true;
  try{
    const original=getCharacter()??{};
    const character=parseCharacter(Object.fromEntries(values),original);
    const expected=active?.revision??null,base=active?.baseRevision??null;
    await store.save(character,expected,base);active=store.get(character.id);draft=null;dirty=false;errorMessage='';view='player';render();status('Rollpersonen sparades på den här enheten.');
  }catch(error){errorMessage=error.message;const target=root.querySelector('#character-editor-error');if(target)target.textContent=error.message;const state=root.querySelector('#character-save-state');if(state)state.textContent='Inte sparad';const statusText=root.querySelector('#character-status');if(statusText)statusText.textContent='Inte sparad: '+error.message;if(error.message.includes('namn'))root.querySelector('[name="name"]')?.focus();}
  finally{busy=false;}
}
async function persistUpdated(character,message){
  if(!active)throw Error('Spara rollpersonen innan du ändrar dess värden.');
  await store.save(character,active.revision,active.baseRevision);active=store.get(character.id);dirty=false;render();status(message);
}
function openNew(){active=null;draft={character:characterDefaults({id:crypto.randomUUID()}),revision:null,baseRevision:null};view='edit';errorMessage='';render();root.querySelector('[name="name"]')?.focus();}
async function act(action,element){
  if(action==='new'){openNew();return;}
  if(action==='cancel'){if(draft){draft=null;view='player';}else view='player';dirty=false;errorMessage='';render();return;}
  if(action==='import'){if(dirty)throw Error('Spara eller exportera ändringarna innan import.');showCharacterImport(options);return;}
  if(action==='share'){
    if(!active||dirty)throw Error('Spara rollpersonen innan du delar den.');
    await showCharacterShare(active.character,{baseRevision:active.baseRevision,returning:playerMode});return;
  }
  if(action==='export'){
    const character=getCharacter();if(!character)throw Error('Det finns ingen rollperson att exportera.');
    downloadCharacter(await makeTransfer(character,active?.baseRevision));return;
  }
  if(action==='use-resource'){
    const c=structuredClone(active.character),resource=c.resources.find(item=>item.id===element.dataset.useResource);
    if(!resource||resource.current<1)return;resource.current--;await persistUpdated(c,`${resource.name} användes.`);return;
  }
  if(action==='rest'){
    const c=active?.character;if(!c)throw Error('Spara rollpersonen innan du avslutar en vila.');
    const count=action==='rest'&&element.dataset.rest==='short'?Number(root.querySelector('[data-rest-dice]')?.value??0):0;
    const result=finishRest(c,element.dataset.rest,{hitDiceToSpend:count});await persistUpdated(result.character,result.summary);return;
  }
}
root?.addEventListener('click',event=>{
  const viewButton=event.target.closest('[data-character-view]');if(viewButton){view=viewButton.dataset.characterView;errorMessage='';render();return;}
  const selected=event.target.closest('[data-select-character]');if(selected){if(dirty){status('Spara ändringarna innan du byter rollperson.');return;}active=store.get(selected.dataset.selectCharacter);draft=null;view='player';render();return;}
  const resource=event.target.closest('[data-use-resource]');if(resource){act('use-resource',resource).catch(error=>status(error.message));return;}
  const rest=event.target.closest('[data-rest]');if(rest){act('rest',rest).catch(error=>status(error.message));return;}
  const action=event.target.closest('[data-character-action]');if(action){act(action.dataset.characterAction,action).catch(error=>status(error.message));}
});
root?.addEventListener('input',event=>{
  if(event.target.closest('#character-edit-form')){
    dirty=true;const saveState=root.querySelector('#character-save-state');if(saveState)saveState.textContent='Osparade ändringar';
    if(event.target.name==='className'){
      const klass=event.target.value.split(' (')[0].toLowerCase(),die={barbarian:12,fighter:10,paladin:10,ranger:10,bard:8,cleric:8,druid:8,monk:8,rogue:8,warlock:8,sorcerer:6,wizard:6}[klass];
      if(die){const hitDie=root.querySelector('[name="hitDieSize"]');if(hitDie)hitDie.value=die;}
    }
  }
});
root?.addEventListener('submit',event=>{
  if(event.target.id==='character-edit-form'){event.preventDefault();saveCharacter(new FormData(event.target));}
});
window.abOpenCharacter=viewName=>{view=viewName==='sl'?'sl':'player';document.querySelector('[data-page-nav="players"]')?.click();render();};
window.addEventListener('beforeunload',event=>{if(dirty){event.preventDefault();event.returnValue='';}});
window.addEventListener('storage',event=>{if(event.key===store.key||event.key===null)status('En annan flik har ändrat karaktärerna. Ladda om sidan innan du sparar.');});

try{await store.load();active=store.get(store.activeId)??store.records[0]??null;}catch(error){errorMessage=error.message;}
if(playerMode)document.querySelector('[data-page-nav="players"]')?.click();
if(location.hash){
  const match=location.hash.match(/^#character=([A-Za-z0-9_-]+)$/);history.replaceState(history.state,'',location.pathname+location.search);
  if(match){try{const {decodeTransfer}=await import('./character-transfer.js');await showImportReview(await decodeTransfer(match[1]),options);}catch(error){errorMessage=error.message;}}
}
render();
