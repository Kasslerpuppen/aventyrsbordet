import {lootUI} from './loot-ui.js';
import {PortalStore,PORTAL_KEY} from './portal-store.js';
import {characterDefaults,characterFormMarkup,parseCharacter,bindCharacterSheet} from './character-sheet.js';
import {defaultResourceName} from './resource-names.js';
import {finishRest} from './character-rest.js';
import {makeTransfer} from './character-transfer.js';
import {downloadCharacter,showCharacterImport,showCharacterShare,showImportReview,sheetField,sheetArea,sheetPair,escapeHTML} from './character-ui.js';
import {characterDeskCards} from './character-desk-model.js';
import {attackValues} from './character-attacks.js';
import * as purseUI from './purse-card-ui.js';
import * as deskNotes from './desk-notes.js';
import * as deskCardViews from './desk-card-views.js';
import {speciesEffectsFor} from './character-species.js';
import {WEAPON_ARTWORKS} from './weapon-artwork.js';
import {validDeskImage} from './desk-image.js';

export const CHARACTER_DESK_KEY='aventyrsbordet-character-desk-v3';
export const CHARACTER_DESK_VERSION='character-desk-v3';
window.abDeskCardViews=deskCardViews;
window.abDeskNotes=deskNotes;
window.abPurseUI=purseUI;purseUI.bindPurseDismissal(document);
const root=document.querySelector('#characters-app');
const saveAbilityNames={strength:'Styrka (STR)',dexterity:'Smidighet (DEX)',constitution:'Fysik (CON)',intelligence:'Intelligens (INT)',wisdom:'Visdom (WIS)',charisma:'Karisma (CHA)'};
const playerMode=new URLSearchParams(location.search).get('view')==='player';
const store=new PortalStore(localStorage,playerMode?PORTAL_KEY:CHARACTER_DESK_KEY);
const esc=escapeHTML;
let active=null,draft=null,view=playerMode?'player':'list',dirty=false,busy=false,errorMessage='',saveTimer=null,saveQueue=Promise.resolve(),editRevision=0;
const getCharacter=()=>draft?.character??active?.character??null;
const recordFor=id=>store.get(id);
const options={getCurrent:id=>recordFor(id)?.character,getRecord:id=>recordFor(id),onApply:async request=>{
  if(dirty)throw Error('Spara eller exportera ändringarna innan import.');
  await store.import(request);active=store.get(request.copy?store.activeId:request.incoming.character.id);draft=null;if(playerMode)view='player';publishedCharacter();render();status('Karaktären importerades på den här enheten.');
}};
function status(message){const el=document.querySelector('#character-status');if(el)el.textContent=message;}
function publishedCharacter(){window.abCharacterDeskCharacter=active?.character??null;window.abPlayerDeskCards=()=>characterDeskCards(window.abCharacterDeskCharacter);window.dispatchEvent(new CustomEvent('ab:character-change'));}
window.abCombatCharacters=()=>playerMode?[]:store.records.map(record=>record.character);
function topActions(){
  const canOpenPlayerDesk=!!active||!!draft;
  return `<div class="character-toolbar"><div class="character-view-tabs" role="group" aria-label="Rollpersonens vy">${!playerMode?`<button type="button" data-character-view="list" aria-pressed="${view==='list'}" class="${view==='list'?'active':''}">Rollpersoner</button>`:''}<button type="button" data-character-view="player" aria-pressed="${view==='player'}" class="${view==='player'?'active':''}" ${canOpenPlayerDesk?'':'disabled title="Spara rollpersonen innan spelarvyn öppnas"'}>Spelarens skrivbord</button><button type="button" data-character-view="edit" aria-pressed="${view==='edit'}" class="${view==='edit'?'active':''}">Redigera</button></div><div class="character-toolbar-actions">${!playerMode?'<button type="button" class="secondary" data-character-action="new">＋ Ny rollperson</button>':''}<button type="button" class="secondary" data-character-action="import">Importera</button>${getCharacter()?'<button type="button" class="secondary" data-character-action="export">Exportera JSON</button>':''}${getCharacter()&&!draft?'<button type="button" class="primary" data-character-action="share">Dela</button>':''}</div></div>`;
}
function entryLines(entries,format){return entries.map(format).map(esc).join('<br>')||'Inga poster ännu.';}
function featureText(character){return entryLines(character.featureEntries??[],item=>[item.name,item.detail,item.uses?`${item.uses}/${item.maximum} användningar`:'' ].filter(Boolean).join(' · '));}
function featureCards(character){
 const entries=character.featureEntries??[];if(!entries.length)return '<p class="field-help">Lägg till förmågor under Redigera.</p>';
 return entries.map(item=>`<div class="tracked-resource"><div><strong>${esc(item.name)}</strong><small>${esc(item.detail||'')}${item.maximum?` · ${item.uses}/${item.maximum} · ${esc(item.recovery==='short'?'kort vila':item.recovery==='long'?'lång vila':'manuell')}`:''}</small></div>${item.maximum?`<button type="button" data-use-feature="${esc(item.id)}" ${item.uses<=0?'disabled':''} aria-label="Använd ${esc(item.name)}">Använd</button>`:''}</div>`).join('');
}
function resourceCards(character){
  const resources=character.resources??[];
  return resources.length?resources.map(resource=>`<div class="tracked-resource"><div><strong>${esc(resource.name)}</strong><small>${resource.current}/${resource.maximum} · ${esc(resource.recovery==='short'?'kort vila':resource.recovery==='long'?'lång vila':'manuell')}</small></div><button type="button" data-use-resource="${esc(resource.id)}" ${resource.current<=0?'disabled':''} aria-label="Använd ${esc(resource.name)}">Använd</button></div>`).join(''):'<p class="field-help">Lägg till förmågor och andra resurser under Redigera för att spåra användningar.</p>';
}
function inventoryGroups(entries){
 const groups=new Map();for(const item of entries??[]){const category=item.category||'Utrustning';if(!groups.has(category))groups.set(category,[]);groups.get(category).push(item)}
 return [...groups].map(([category,items])=>`<section class="inventory-group"><h4>${esc(category)}</h4>${items.map(item=>`<div class="tracked-resource inventory-resource"><div><strong>${esc(item.name)}</strong><small>${item.weight?`${item.weight} lb`:''}${item.notes?`${item.weight?' · ':''}${esc(item.notes)}`:''}</small></div><div class="inventory-item-actions"><div class="inventory-stepper" role="group" aria-label="Antal ${esc(item.name)}"><button type="button" data-inventory-dec="${esc(item.id)}" ${item.quantity<=0?'disabled':''} aria-label="Minska ${esc(item.name)} med en">−</button><output aria-label="Antal">${item.quantity}</output><button type="button" data-inventory-inc="${esc(item.id)}" aria-label="Lägg till en ${esc(item.name)}">+</button></div><button type="button" class="inventory-delete" data-inventory-remove="${esc(item.id)}" aria-label="Ta bort ${esc(item.name)}">Ta bort</button></div></div>`).join('')}</section>`).join('');
}
function equipmentCards(character){
 const entries=character.equipmentEntries??[];return entries.length?inventoryGroups(entries):'<p class="field-help">Inga föremål ännu. Lägg till något här eller under Redigera.</p>';
}
function spellButton(character,item){
 const resource=(character.resources??[]).find(entry=>entry.id===item.resourceId),free=Number(item.level)===0,pointCost=Math.max(0,Number(item.spellPointCost??1));
 const points=item.resourceId==='spell-points',usable=free||points?free||Number(character.spellPointsCurrent??0)>=pointCost:!!resource&&resource.current>0;
 const cost=free?'Cantrip · kostar inget':points?`Spell points · ${character.spellPointsCurrent}/${character.spellPointsMax} kvar · kostar ${pointCost}`:resource?`${resource.name} · ${resource.current}/${resource.maximum} kvar`:'Ingen resurs vald';
 const effect=item.attackType==='attack'?'Träff mot AC':item.attackType==='save'?`Räddningsslag ${saveAbilityNames[item.saveAbility]??'egenskap saknas'} · SV ${character.spellSaveDc||'—'}`:'';
 const damage=item.damage?`<button type="button" class="dice-link" data-roll="${esc(item.damage)}" data-roll-label="${esc(item.name)} · skada">Slå skada ${esc(item.damage)}</button>`:'';
 return `<div class="tracked-resource spell-row"><div><strong>${esc(item.name)}</strong><small>Nivå ${item.level}${item.prepared?' · förberedd':''}${effect?` · ${esc(effect)}`:''}${item.range?` · ${esc(item.range)}`:''} · ${esc(cost)}${item.damage?` · Skada ${esc(item.damage)}`:''}${item.notes?` · ${esc(item.notes)}`:''}</small></div><div class="spell-actions">${damage}<button type="button" data-use-spell="${esc(item.id)}" ${usable?'':'disabled'} aria-label="Använd ${esc(item.name)}">Använd</button></div></div>`;
}
function spellCards(character){const entries=character.spellEntries??[],species=speciesEffectsFor(character),speciesCards=species.spells.length?`<h4>Artens besvärjelser</h4>${species.spells.map(item=>`<div class="tracked-resource spell-row"><div><strong>${esc(item.name)}</strong><small>Nivå ${item.level} · ${esc(item.detail)}${species.spellAbility?` · Spellcasting ability: ${esc(species.spellAbility)} · attack ${species.spellAttack>=0?'+':''}${species.spellAttack} · Save DC ${species.spellSaveDc}`:''}</small></div></div>`).join('')}`:'';return `${speciesCards}${entries.length?entries.map(item=>spellButton(character,item)).join(''):!speciesCards?'<p class="field-help">Lägg till besvärjelser under Redigera.</p>':''}`;}
const coinTypes=[['cp','Koppar'],['sp','Silver'],['ep','Elektrum'],['gp','Guld'],['pp','Platina']];
function purseRows(ownerId,coins){
 let selected='gp',selectionKey=`avbord-purse-currency-v1-${ownerId}`;try{selected=localStorage.getItem(selectionKey)||selected}catch{}
 if(!coinTypes.some(([key])=>key===selected))selected='gp';
 return `<div class="purse-list" data-purse-list data-purse-owner="${esc(ownerId)}">${coinTypes.map(([key,label])=>`<div class="purse-resource"><button type="button" class="purse-denomination" data-purse-select="${key}" aria-pressed="${key===selected}" aria-label="Välj ${label}"><strong>${label}</strong><span>${coins[key]} st</span></button><div class="purse-adjuster"${key===selected?'':' hidden'}><div class="inventory-stepper" role="group" aria-label="Ändra ${label}"><input type="number" min="1" max="999999999" step="1" value="1" data-coin-step aria-label="Belopp att ändra för ${label}" title="Belopp per klick"><button type="button" data-coin="${key}" data-coin-delta="1" aria-label="Öka ${label} med valt belopp">+</button><button type="button" data-coin="${key}" data-coin-delta="-1" ${coins[key]<=0?'disabled':''} aria-label="Minska ${label} med valt belopp">−</button></div></div></div>`).join('')}</div>`;
}
function purseCards(character){return purseRows(character.id,character);}
function attackCards(character){
  const entries=character.attackEntries??[];
  if(!entries.length)return '<p class="field-help">Inga vapen valda ännu. Lägg till vapen under Redigera.</p>';
  return entries.map(attack=>{
    const values=attackValues(attack,character),bonus=values.attackBonus,damage=values.damageExpression;
    return `<article class="character-attack"><div><strong>${esc(attack.name)}</strong><small>${esc(attack.damageType||'')} · ${attack.normalRange?`${attack.normalRange}/${attack.longRange} fot`:attack.reach?`${attack.reach} fot räckvidd`:''}</small></div><div class="attack-roll-buttons"><button type="button" class="dice-link" data-roll="1d20${bonus>=0?'+':''}${bonus}" data-roll-label="${esc(attack.name)} · träff">Träff ${bonus>=0?'+':''}${bonus}</button><button type="button" class="dice-link" data-roll="${esc(damage)}" data-roll-label="${esc(attack.name)} · skada">Skada ${esc(damage)}</button></div></article>`;
  }).join('');
}
function deskDetails(character){
  const species=speciesEffectsFor(character);
  return `<div class="character-desk-detail"><section><h3>Ursprung</h3><p>${esc(character.backgroundName||character.backgroundId||'Ingen bakgrund vald')} · ${esc(character.backgroundFeat||'Ingen ursprungsfeat vald')}</p>${species.traits.length?`<p><strong>${esc(character.ancestry||'Art')} · valda egenskaper</strong><br>${species.traits.map(esc).join('<br>')}</p>`:''}${character.speciesTraits?`<p><strong>Egna artanteckningar</strong><br>${esc(character.speciesTraits).replace(/\n/g,'<br>')}</p>`:''}</section><section><h3>Attacker</h3>${attackCards(character)}</section><section><h3>Förmågor</h3>${featureCards(character)}</section><section><h3>Resurser</h3>${resourceCards(character)}</section><section><h3>Inventarie</h3>${equipmentCards(character)}<form class="inventory-add" data-add-equipment><label>Nytt föremål<input name="equipment-name" maxlength="200" placeholder="Nytt föremål"></label><label>Grupp<select name="equipment-category">${['Utrustning','Mat','Kläder','Koger','Drycker','Verktyg','Magi','Övrigt'].map(value=>`<option>${value}</option>`).join('')}</select></label><label>Antal<input name="equipment-quantity" type="number" min="1" max="999999" value="1" required></label><button type="submit" class="secondary">＋ Lägg till föremål</button></form></section><section><h3>Börs</h3>${purseCards(character)}</section><section><h3>Besvärjelser</h3>${spellCards(character)}<p>Spell attack ${character.spellAttack>=0?'+':''}${character.spellAttack} · Save DC ${character.spellSaveDc||'—'}</p></section></div>`;
}
window.abCharacterDeskDetails=deskDetails;
window.abCharacterDeskCardActions=entry=>{
 const item=entry.record??{};
 if(entry.type==='Inventory')return `<div class="inventory-card-groups">${inventoryGroups(entry.entries)}</div>`;
  if(entry.type==='Spell'&&item.speciesSpell)return `<div class="tracked-resource spell-row"><div><strong>${esc(item.name)}</strong><small>Artens besvärjelse · nivå ${Number(item.level)||0}${item.notes?` · ${esc(item.notes)}`:''}${item.spellAbility?` · ${esc(item.spellAbility)} · attack ${item.spellAttack>=0?'+':''}${Number(item.spellAttack)||0} · Save DC ${Number(item.spellSaveDc)||0}`:''}</small></div></div>`;
  if(entry.type==='Spell')return spellButton(window.abCharacterDeskCharacter??{},item);
 if(entry.type==='Feature')return item.maximum?`<div class="tracked-resource"><span>${item.uses}/${item.maximum} användningar</span><button type="button" data-use-feature="${esc(item.id)}" ${item.uses<=0?'disabled':''} aria-label="Använd ${esc(item.name)}">Använd</button></div>`:'';
 if(entry.type==='Resource')return `<div class="tracked-resource"><span>${item.current}/${item.maximum} · ${esc(item.recovery==='short'?'kort vila':item.recovery==='long'?'lång vila':'manuell återställning')}</span><button type="button" data-use-resource="${esc(item.id)}" ${item.current<=0?'disabled':''} aria-label="Använd ${esc(item.name)}">Använd</button></div>`;
 if(entry.type==='Purse')return purseRows(window.abCharacterDeskCharacter?.id??'player',entry.coins);
 return '';
};
function compactCard(character){
  return `<div class="compact-character-layout"><article class="compact-character-card"><div class="compact-character-art${character.portrait?' has-portrait':''}">${character.portrait?`<img src="${esc(character.portrait)}" alt="Porträtt av ${esc(character.name)}">`:''}<span>${esc(character.ancestry||'Rollperson')}</span></div><div class="compact-character-body"><div class="eyebrow">SPELARE · ${esc(character.player||'Ej angiven')}</div><h2>${esc(character.name)}</h2><p>${esc(character.ancestry||'Art ej angiven')} · ${esc(character.className||'Klass ej angiven')} · nivå ${character.level}</p><div class="compact-combat-stats"><span><small>AC</small><strong>${character.ac}</strong></span><span><small>HP</small><strong>${character.hp}/${character.maxHp}</strong></span><span><small>INIT</small><strong>${character.initiative>=0?'+':''}${character.initiative}</strong></span><span><small>HAST</small><strong>${character.speed} ft</strong></span></div><div class="compact-character-tags"><span class="tag green">${esc(character.subclass||'Underklass ej vald')}</span><span class="tag">${(character.resources??[]).filter(item=>item.current>0).length} aktiva resurser</span></div><p>${featureText(character)||esc(character.background||'Rollpersonens förmågor och bakgrund.')}</p></div></article><aside class="compact-character-help"><div class="eyebrow">KANVASSKRIVBORDET</div><h3>Personkort för spelledaren</h3><p>Kortet visar rollpersonens identitet och värden. Öppna spelarens skrivbord för att använda rollpersonens kort, attacker, tärningar och privata anteckningar.</p><button type="button" class="primary" data-character-view="player">Öppna spelarens skrivbord</button></aside></div>`;
}
function characterPortraitField(character){return `<section class="character-portrait-editor"><div class="character-portrait-preview" data-character-portrait-preview>${character.portrait?`<img src="${esc(character.portrait)}" alt="Förhandsvisning av ${esc(character.name||'rollpersonen')}">`:'<span>Inget porträtt</span>'}</div><input type="hidden" name="portrait" value="${esc(character.portrait||'')}"><div class="character-portrait-controls"><label class="secondary">Ladda upp porträtt<input type="file" accept="image/*,.svg" data-character-portrait></label><button type="button" class="secondary" data-character-portrait-clear ${character.portrait?'':'disabled'}>Ta bort bild</button><small data-character-portrait-status>SVG sparas som SVG; andra bilder skalas till högst 600 px och sparas som JPEG.</small></div></section>`;}
function paintCharacterPortrait(form,source,alt='rollpersonen'){
  const preview=form.querySelector('[data-character-portrait-preview]'),clear=form.querySelector('[data-character-portrait-clear]');if(!preview)return;
  if(source){const image=document.createElement('img');image.src=source;image.alt='Förhandsvisning av '+alt;preview.replaceChildren(image);}else{const label=document.createElement('span');label.textContent='Inget porträtt';preview.replaceChildren(label);}
  if(clear)clear.disabled=!source;
}
async function decodePortraitFile(file){
  try{const bitmap=await createImageBitmap(file);return {width:bitmap.width,height:bitmap.height,draw:(context,width,height)=>context.drawImage(bitmap,0,0,width,height),close:()=>bitmap.close?.()};}catch(bitmapError){
    const url=URL.createObjectURL(file),image=new Image();
    try{await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=()=>reject(bitmapError);image.src=url;});if(!image.naturalWidth||!image.naturalHeight)throw bitmapError;return {width:image.naturalWidth,height:image.naturalHeight,draw:(context,width,height)=>context.drawImage(image,0,0,width,height),close:()=>URL.revokeObjectURL(url)};}catch{URL.revokeObjectURL(url);throw Error('Bilden kunde inte läsas. Prova en PNG, JPEG eller SVG som öppnas i Förhandsvisning.');}
  }
}
async function shrinkPortrait(file){
  if(file.type==='image/svg+xml'||/\.svg$/i.test(file.name))return window.abEncodePortraitSvg(file);
  const bitmap=await decodePortraitFile(file);try{
    const scale=Math.min(1,600/Math.max(bitmap.width,bitmap.height)),width=Math.max(1,Math.round(bitmap.width*scale)),height=Math.max(1,Math.round(bitmap.height*scale)),canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    const context=canvas.getContext('2d');context.fillStyle='#fff';context.fillRect(0,0,width,height);bitmap.draw(context,width,height);
    for(const quality of [.82,.76,.7,.64,.58]){const image=canvas.toDataURL('image/jpeg',quality);if(image.length<=150_000)return image;}
    throw Error('Bilden är fortfarande för stor efter komprimering. Prova en mindre bild.');
  }finally{bitmap.close?.();}
}
function editor(character){
  return `<form class="character-editor panel" id="character-edit-form"><div class="character-editor-head"><div class="eyebrow">${draft?'NY ROLLPERSON':'REDIGERA ROLLPERSON'}</div><h2>${esc(character.name||'En ny rollperson')}</h2><p>SRD 5.2.1 / D&amp;D 2024. Välj automatisk beräkning för regelbaserade värden eller manuell för homebrew och helt egna rollpersoner.</p></div><div class="fields"><label class="calculation-mode">Beräkning<select name="calculationMode"><option value="automatic" ${character.calculationMode==='automatic'?'selected':''}>Automatisk</option><option value="manual" ${character.calculationMode==='manual'?'selected':''}>Manuell</option></select><small>${character.calculationMode==='manual'?'Beräknade värden, färdigheter och räddningsslag kan anges fritt.':'Värden följer SRD-reglerna för XP, klass, bakgrund och utrustning.'}</small></label>${characterPortraitField(character)}${characterFormMarkup(character,{field:sheetField,area:sheetArea,pair:sheetPair})}</div><p class="error" role="alert" id="character-editor-error">${esc(errorMessage)}</p><footer class="character-editor-footer"><span id="character-save-state" role="status">${dirty?'Sparar ändringar…':draft?'Sparas när du ändrar ett fält':'Sparad lokalt'}</span><div><button type="button" class="secondary" data-character-action="cancel">Tillbaka</button><button type="button" class="primary" data-character-view="player">Öppna skrivbord</button></div></footer></form>`;
}
function noCharacter(){
  return `<div class="character-welcome panel"><div class="eyebrow">${playerMode?'DIN PLATS VID BORDET':'SPELARGRUPPEN'}</div><h2>${playerMode?'Ta fram din rollperson.':'Lägg en rollperson på skrivbordet.'}</h2><p>${playerMode?'Importera länken från spelledaren eller skapa ditt blad. Du ser bara din egen karaktär i det här läget.':'Skapa en rollperson eller importera en sparad karaktär. Den visas sedan som ett kort på kanvasskrivbordet.'}</p><div class="actions"><button type="button" class="primary" data-character-action="new">Skapa rollperson</button><button type="button" class="secondary" data-character-action="import">Importera karaktär</button></div></div>`;
}
function characterIndex(){
  return `<section class="character-index"><div class="eyebrow">LOKALT SPARADE ROLLPERSONER</div><h2>Välj rollperson</h2><p class="field-help">Öppna ett rollpersonskort eller skapa en ny.</p><div class="character-index-grid">${store.records.map(item=>`<button type="button" class="character-index-card" data-select-character="${esc(item.character.id)}"><strong>${esc(item.character.name)}</strong><span>${esc(item.character.ancestry||'Art ej angiven')} · ${esc(item.character.className||'Klass ej angiven')}</span><small>Nivå ${item.character.level} · ${item.character.hp}/${item.character.maxHp} HP</small></button>`).join('')}<button type="button" class="character-index-card new" data-character-action="new"><strong>＋ Ny rollperson</strong><span>Skapa eller importera ett blad</span></button></div></section>`;
}
function render(){
  if(!root)return;
  publishedCharacter();
  if(view==='player'){root.closest('#characters-page')?.classList.remove('active');window.abShowCharacterDesk?.();return;}
  const character=getCharacter();
  const list=playerMode||view==='list'?'':`<aside class="character-library"><div class="eyebrow">LOKALA ROLLPERSONER</div>${store.records.map(item=>`<button type="button" class="character-list-item ${item.character.id===active?.character.id?'active':''}" data-select-character="${esc(item.character.id)}"><strong>${esc(item.character.name)}</strong><small>${esc(item.character.className||'Klass ej angiven')} · nivå ${item.character.level}</small></button>`).join('')||'<p class="field-help">Inga sparade rollpersoner ännu.</p>'}</aside>`;
  const body=view==='list'?characterIndex():view==='welcome'?noCharacter():!character?noCharacter():view==='edit'||view==='sheet'?editor(character):compactCard(character);
  const heading=view==='list'?'Rollpersoner':character?.name||'Rollpersonens skrivbord',description=view==='list'?'Välj ett sparat blad för att fortsätta.':playerMode?'Din karaktär, samlad för spel.':'Samma rollperson som personkort, spelarskrivbord och redigerbart blad.';
  root.innerHTML=`<header class="character-page-header"><div><div class="eyebrow">${playerMode?'SPELARSKRIVBORD':'ROLLPERSONER'}</div><h1>${esc(heading)}</h1><p>${esc(description)}</p></div>${character?topActions():''}</header><div class="character-page-layout ${view==='list'?'character-index-layout':''}">${list}<div class="character-page-content">${body}<p class="character-status" id="character-status" role="status">${esc(errorMessage|| (playerMode?'Sparas som en lokal kopia på den här enheten.':'Sparas lokalt i spelledarens bibliotek.'))}</p></div></div>`;
  if(view==='edit'&&character){const form=root.querySelector('#character-edit-form');bindCharacterSheet(form,character,markCharacterDirty);const file=form.querySelector('[data-character-portrait]'),portrait=form.querySelector('[name="portrait"]'),portraitStatus=form.querySelector('[data-character-portrait-status]');file.onchange=async()=>{if(!file.files?.[0])return;portraitStatus.textContent='Bearbetar bilden…';try{portrait.value=await shrinkPortrait(file.files[0]);paintCharacterPortrait(form,portrait.value,character.name);portraitStatus.textContent='Bilden är skalad och sparas automatiskt.';markCharacterDirty();}catch(error){portraitStatus.textContent=error.message;}finally{file.value='';}};form.querySelector('[data-character-portrait-clear]').onclick=()=>{portrait.value='';paintCharacterPortrait(form,'');portraitStatus.textContent='Porträttet tas bort när ändringen sparas.';markCharacterDirty();};}
  if(playerMode){document.body.classList.add('player-mode');const user=document.querySelector('.user');if(user){user.textContent='SP';user.title='Spelare';}document.querySelector('[data-page-nav="players"]')?.classList.add('active');}
  else{document.body.classList.remove('player-mode');const user=document.querySelector('.user');if(user){user.textContent='SL';user.title='Spelledare';}}
}
function markCharacterDirty(){
  dirty=true;editRevision++;const state=root.querySelector('#character-save-state');if(state)state.textContent='Sparar ändringar…';
  clearTimeout(saveTimer);const form=root.querySelector('#character-edit-form');if(!form)return;
  const revision=editRevision;saveTimer=setTimeout(()=>{saveTimer=null;saveCharacter(new FormData(form),{automatic:true,revision}).catch(()=>{});},400);
}
async function saveCharacter(values,{automatic=false,navigate=false,revision=editRevision}={}){
  const snapshot=Object.fromEntries(values);
  const operation=saveQueue.then(async()=>{
    busy=true;
    try{
      const original=getCharacter()??{},character=parseCharacter(snapshot,original),expected=active?.revision??null,base=active?.baseRevision??null;
      await store.save(character,expected,base);active=store.get(character.id);draft=null;errorMessage='';if(revision===editRevision)dirty=false;publishedCharacter();
      if(navigate){clearTimeout(saveTimer);view='player';render();status('Ändringarna sparades.');}
      else{const state=root.querySelector('#character-save-state'),playerTab=root.querySelector('[data-character-view="player"]');if(state)state.textContent=dirty?'Sparar senaste ändringen…':'Sparat automatiskt';if(playerTab){playerTab.disabled=false;playerTab.removeAttribute('title');}status('Ändringarna sparas automatiskt.');}
      return true;
    }finally{busy=false;}
  });
  saveQueue=operation.catch(()=>{});
  try{return await operation;}catch(error){errorMessage=error.message;const target=root.querySelector('#character-editor-error');if(target)target.textContent=error.message;status(`Ändringen kunde inte sparas: ${error.message}`);throw error;}
}
async function flushCharacterEdits(){
  clearTimeout(saveTimer);saveTimer=null;
  if(dirty){const form=root.querySelector('#character-edit-form');if(form)await saveCharacter(new FormData(form),{automatic:true,revision:editRevision});}
  else await saveQueue;
  return !dirty;
}
async function persistUpdated(character,message,loot){
  if(!active)throw Error('Spara rollpersonen innan du ändrar dess värden.');
  await store.save(character,active.revision,active.baseRevision,loot);active=store.get(character.id);dirty=false;publishedCharacter();if(view!=='player')render();status(message);
}
window.abUpdateCharacterWeaponArtwork=async(attackId,{weaponArtworkKey='',weaponImage=null}={})=>{
  if(dirty)await flushCharacterEdits();if(!active)throw Error('Spara rollpersonen innan du ändrar vapenbild.');
  if(weaponArtworkKey&&!WEAPON_ARTWORKS.some(item=>item.key===weaponArtworkKey))throw Error('Vapenbilden kunde inte väljas.');
  if(weaponImage&&(!validDeskImage(weaponImage)||weaponImage.dataUrl.length>120000))throw Error('Vapenbilden är ogiltig eller för stor.');
  const character=structuredClone(active.character),attack=character.attackEntries.find(item=>item.id===attackId);if(!attack)throw Error('Attacken finns inte längre.');
  const weapon=character.equipmentEntries.find(item=>item.equipmentSlot==='weapon'&&item.linkedAttackId===attackId&&item.weaponId),target=weapon??attack;
  target.weaponArtworkKey=weaponArtworkKey;target.weaponImage=weaponImage;await persistUpdated(character,'Vapenbilden sparades.');
};
function openNew(){active=null;draft={character:characterDefaults({id:crypto.randomUUID()}),revision:null,baseRevision:null};view='edit';errorMessage='';render();root.querySelector('[name="name"]')?.focus();}
async function act(action,element){
  if(action==='new'){openNew();return;}
  if(action==='cancel'){if(dirty)await flushCharacterEdits();view=active?'player':'list';errorMessage='';render();return;}
  if(action==='import'){if(dirty)await flushCharacterEdits();showCharacterImport(options);return;}
  if(action==='share'){
    if(dirty)await flushCharacterEdits();if(!active)throw Error('Spara rollpersonen innan du delar den.');
    await showCharacterShare(active.character,{baseRevision:active.baseRevision,returning:playerMode});return;
  }
  if(action==='export'){
    if(dirty)await flushCharacterEdits();const character=getCharacter();if(!character)throw Error('Det finns ingen rollperson att exportera.');
    downloadCharacter(await makeTransfer(character,active?.baseRevision));return;
  }
  if(action==='use-feature'){
    const c=structuredClone(active.character),feature=c.featureEntries.find(item=>item.id===element.dataset.useFeature);
    if(!feature||feature.uses<1)return;feature.uses--;await persistUpdated(c,`${feature.name} användes.`);return;
  }
  if(action==='use-resource'){
    const c=structuredClone(active.character),resource=c.resources.find(item=>item.id===element.dataset.useResource);
    if(!resource||resource.current<1)return;resource.current--;await persistUpdated(c,`${resource.name} användes.`);return;
  }
 if(action==='use-spell'){
    const c=structuredClone(active.character),spell=c.spellEntries.find(item=>item.id===element.dataset.useSpell);
    if(!spell)return;
    if(Number(spell.level)===0){status(`${spell.name} användes. Cantrips förbrukar ingen spårad resurs.`);return;}
    if(spell.resourceId==='spell-points'){
      const cost=Math.max(0,Number(spell.spellPointCost??1));if(c.spellPointsCurrent<cost)throw Error(`Inte tillräckligt med Spell points för ${spell.name}.`);
      c.spellPointsCurrent-=cost;await persistUpdated(c,`${spell.name} användes · Spell points −${cost}.`);return;
    }
    const resource=c.resources.find(item=>item.id===spell.resourceId);
    if(!resource)throw Error(`Välj mana eller en besvärjelseplats för ${spell.name} under Redigera.`);
    if(resource.current<1)throw Error(`Ingen ${resource.name} finns kvar.`);
    resource.current--;await persistUpdated(c,`${spell.name} användes · ${resource.name} −1.`);return;
  }
  if(action==='inventory'){
    const c=structuredClone(active.character),item=c.equipmentEntries.find(entry=>entry.id===element.dataset.inventoryId);
    if(!item)return;
    if(element.dataset.inventoryRemove==='true'){c.equipmentEntries=c.equipmentEntries.filter(entry=>entry.id!==item.id);await persistUpdated(c,`${item.name} togs bort.`);return;}
    const delta=Number(element.dataset.inventoryDelta);if(delta<0&&item.quantity<=0)return;
    item.quantity=Math.max(0,item.quantity+delta);await persistUpdated(c,`${item.name}: ${item.quantity} st.`);return;
  }
  if(action==='coin'){
    const c=structuredClone(active.character),key=element.dataset.coin,delta=Number(element.dataset.coinDelta),amount=Number(element.closest('.purse-resource')?.querySelector('[data-coin-step]')?.value??1);
    if(!['cp','sp','ep','gp','pp'].includes(key)||![-1,1].includes(delta))return;
    if(!Number.isSafeInteger(amount)||amount<1)throw Error('Ange ett positivt heltal som ändringsbelopp.');
    if(delta<0&&c[key]<=0)return;c[key]=Math.max(0,Math.min(999999999,c[key]+delta*amount));await persistUpdated(c,`${c[key]} ${key.toUpperCase()}.`);return;
  }
  if(action==='rest'){
    const c=active?.character;if(!c)throw Error('Spara rollpersonen innan du avslutar en vila.');
    const count=element.dataset.rest==='short'?Number(element.closest('.desk-card-actions')?.querySelector('[data-rest-dice]')?.value??0):0;
    const result=finishRest(c,element.dataset.rest,{hitDiceToSpend:count});await persistUpdated(result.character,result.summary);return;
  }
}
root?.addEventListener('click',async event=>{
  const viewButton=event.target.closest('[data-character-view]');if(viewButton){const target=viewButton.dataset.characterView;if(target===view)return;try{if(dirty)await flushCharacterEdits();else await saveQueue;}catch{return;}if(target==='player'&&!active){status('Ändra ett fält så sparas rollpersonen automatiskt innan skrivbordet öppnas.');return;}view=target;errorMessage='';render();return;}
  const selected=event.target.closest('[data-select-character]');if(selected){try{if(dirty)await flushCharacterEdits();else await saveQueue;}catch{return;}active=store.get(selected.dataset.selectCharacter);if(!active)return;draft=null;view='player';render();return;}
  const action=event.target.closest('[data-character-action]');if(action){act(action.dataset.characterAction,action).catch(error=>status(error.message));}
});
document.addEventListener('click',event=>{
  const denomination=event.target.closest('[data-purse-select]');if(denomination){const source=denomination.closest('[data-purse-list]'),owner=source?.dataset.purseOwner||'player',selected=denomination.dataset.purseSelect;purseUI.select(owner,source?.dataset.purseCard??'panel',selected);document.querySelectorAll('[data-purse-list]').forEach(list=>{if(list.dataset.purseOwner!==owner)return;list.querySelectorAll('[data-purse-select]').forEach(button=>{const active=button.dataset.purseSelect===selected;button.setAttribute('aria-pressed',String(active));button.closest('.purse-resource')?.querySelector('.purse-adjuster')?.toggleAttribute('hidden',!active)});});try{localStorage.setItem(`avbord-purse-currency-v1-${owner}`,selected)}catch{}return;}
  const feature=event.target.closest('[data-use-feature]');if(feature){act('use-feature',feature).catch(error=>status(error.message));return;}
  const resource=event.target.closest('[data-use-resource]');if(resource){act('use-resource',resource).catch(error=>status(error.message));return;}
  const spell=event.target.closest('[data-use-spell]');if(spell){act('use-spell',spell).catch(error=>status(error.message));return;}
  const inventory=event.target.closest('[data-inventory-inc],[data-inventory-dec],[data-inventory-remove]');if(inventory){inventory.dataset.inventoryId=inventory.dataset.inventoryInc??inventory.dataset.inventoryDec??inventory.dataset.inventoryRemove;inventory.dataset.inventoryDelta=inventory.hasAttribute('data-inventory-inc')?'1':'-1';inventory.dataset.inventoryRemove=String(inventory.hasAttribute('data-inventory-remove'));act('inventory',inventory).catch(error=>status(error.message));return;}
  const coin=event.target.closest('button[data-coin]');if(coin){act('coin',coin).catch(error=>status(error.message));return;}
  const rest=event.target.closest('[data-rest]');if(rest){act('rest',rest).catch(error=>status(error.message));}
});
document.addEventListener('submit',event=>{
  const form=event.target.closest('[data-add-equipment]');if(!form)return;event.preventDefault();
  const data=new FormData(form),typedName=String(data.get('equipment-name')??'').trim(),quantity=Number(data.get('equipment-quantity')),category=String(data.get('equipment-category')??'Utrustning');
  if(!Number.isInteger(quantity)||quantity<1)return status('Ange ett antal som är minst 1.');
  const c=structuredClone(active.character),name=typedName||defaultResourceName('equipment',c.equipmentEntries);c.equipmentEntries.push({id:crypto.randomUUID(),name,category,quantity,weight:0,notes:''});
  persistUpdated(c,`${name} lades till (${quantity} st).`).catch(error=>status(error.message));
});
document.querySelectorAll('[data-page-nav="players"]').forEach(button=>button.addEventListener('click',()=>{if(playerMode)return;if(dirty)flushCharacterEdits().catch(error=>status(error.message));view='list';errorMessage='';render();}));
root?.addEventListener('input',event=>{
  if(event.target.closest('#character-edit-form')){
    markCharacterDirty();
    if(event.target.name==='className'){
      const klass=event.target.value.split(' (')[0].toLowerCase(),die={barbarian:12,fighter:10,paladin:10,ranger:10,bard:8,cleric:8,druid:8,monk:8,rogue:8,warlock:8,sorcerer:6,wizard:6}[klass];
      if(die){const hitDie=root.querySelector('[name="hitDieSize"]');if(hitDie)hitDie.value=die;}
    }
  }
});
root?.addEventListener('change',event=>{if(event.target.closest('#character-edit-form'))markCharacterDirty();});
root?.addEventListener('submit',event=>{
  if(event.target.id==='character-edit-form'){event.preventDefault();clearTimeout(saveTimer);saveTimer=null;saveCharacter(new FormData(event.target),{automatic:true,revision:editRevision}).catch(()=>{});}
});
window.abOpenCharacter=(_viewName,sectionId)=>{document.querySelector('[data-page-nav="players"]')?.click();view='edit';render();if(sectionId)requestAnimationFrame(()=>root.querySelector('#sheet-'+CSS.escape(sectionId))?.scrollIntoView({block:'start'}));};
window.abShowPlayerWelcome=()=>{view='welcome';render();};
window.addEventListener('beforeunload',event=>{if(dirty){event.preventDefault();event.returnValue='';}});
window.addEventListener('storage',event=>{if(event.key===store.key||event.key===null)status('En annan flik har ändrat karaktärerna. Ladda om sidan innan du sparar.');});

window.abLoot=lootUI({store,current:()=>active?.character,otherKey:playerMode?CHARACTER_DESK_KEY:PORTAL_KEY,
 refresh:()=>window.abRefreshLoot?.(),save:async(character,desk)=>{
  if(dirty||character.id!==active?.character.id)throw Error('Spara rollpersonen och försök igen.');
  await persistUpdated(character,'Överföringen sparades.',desk);
  window.abRefreshLoot?.();
 }});
function reviewGift(){
 const hash=location.hash;
 if(!hash.startsWith('#gift='))return;
 history.replaceState(history.state,'',location.pathname+location.search);
 try{window.abLoot.review(hash);}catch(e){window.alert(e.message);}
}
window.addEventListener('hashchange',reviewGift);
try{await store.load();active=store.get(store.activeId)??store.records[0]??null;}catch(error){errorMessage=error.message;}
publishedCharacter();
if(playerMode){document.body.classList.add('player-mode');window.abShowCharacterDesk?.();}
reviewGift();
if(location.hash){
  const match=location.hash.match(/^#character=([A-Za-z0-9_-]+)$/);history.replaceState(history.state,'',location.pathname+location.search);
  if(match){try{const {decodeTransfer}=await import('./character-transfer.js');await showImportReview(await decodeTransfer(match[1]),options);}catch(error){errorMessage=error.message;}}
}
render();
