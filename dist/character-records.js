// Versioned structured character entries: equipment, features, and spells.
import {defaultResourceName,withDefaultResourceName} from './resource-names.js';
export const CHARACTER_RECORDS_VERSION='character-records-v6';
export const INVENTORY_CATEGORIES=['Utrustning','Mat','Kläder','Koger','Drycker','Verktyg','Magi','Övrigt'];
const savingAbilities=[['strength','Styrka (STR)'],['dexterity','Smidighet (DEX)'],['constitution','Fysik (CON)'],['intelligence','Intelligens (INT)'],['wisdom','Visdom (WIS)'],['charisma','Karisma (CHA)']];
const shapes={
  features:{label:'förmåga',fields:[['name','Namn','text'],['detail','Effekt / villkor','text'],['uses','Kvar','number'],['maximum','Max','number'],['recovery','Återställning','select']]},
  equipment:{label:'utrustning',fields:[['name','Föremål','text'],['category','Grupp','select'],['quantity','Antal','number'],['weight','Vikt (lb)','number'],['notes','Egenskaper / anteckning','text']]},
  spells:{label:'besvärjelse',fields:[['name','Namn','text'],['level','Nivå','number'],['prepared','Förberedd','checkbox'],['attackType','Effekt i strid','select'],['saveAbility','Målets räddningsslag','select'],['range','Räckvidd','text'],['damage','Skada','text'],['spellPointCost','Poängkostnad','number'],['notes','Komponenter / anteckning','text'],['resourceId','Förbrukar','select']]}
};
const fieldNames={features:'featureEntries',equipment:'equipmentEntries',spells:'spellEntries'};
const id=()=>globalThis.crypto?.randomUUID?.()??'entry-'+Math.random().toString(36).slice(2);
export function normalizeRecords(kind,input){
  const shape=shapes[kind];if(!shape)throw Error('Okänd posttyp.');
  if(input==null||input==='')return [];
  let value=input;if(typeof value==='string'){try{value=JSON.parse(value)}catch{throw Error('Posterna kunde inte läsas.')}}
  if(!Array.isArray(value)||value.length>250)throw Error('Högst 250 poster av samma typ kan sparas.');
  const ids=new Set(),names=[];return value.map((raw,index)=>{
    if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('En post är ogiltig.');
    const record={id:typeof raw.id==='string'&&raw.id?raw.id:id()};
    if(ids.has(record.id))throw Error('Posterna måste ha unika identiteter.');ids.add(record.id);
    for(const [key] of shape.fields){
      if(key==='prepared'){record[key]=raw[key]===true;continue}
      if(key==='attackType'){record[key]=['attack','save','other'].includes(raw[key])?raw[key]:'other';continue}
      if(key==='saveAbility'){record[key]=savingAbilities.some(([ability])=>ability===raw[key])?raw[key]:'';continue}
      if(key==='resourceId'){record[key]=String(raw[key]??'').slice(0,200);continue}
      if(key==='category'){record[key]=String(raw[key]??'Utrustning').trim().slice(0,100)||'Utrustning';continue}
      if(['uses','maximum','quantity','weight','level','spellPointCost'].includes(key)){
        const fallback=key==='quantity'?1:key==='spellPointCost'&&Number(raw.level)>0?1:0,n=raw[key]===undefined?fallback:Number(raw[key]);
        if(!Number.isInteger(n)||n<0||n>(key==='level'?9:999999))throw Error('Ett antal, en vikt eller en nivå är ogiltig.');record[key]=n;continue;
      }
      const limit=key==='detail'||key==='notes'?4000:200;record[key]=String(raw[key]??'').trim().slice(0,limit);
    }
    record.name=withDefaultResourceName(kind==='features'?'features':kind==='equipment'?'equipment':'spells',record.name,names);names.push(record.name);
    if(kind==='features'&&!['short','long','manual'].includes(record.recovery))throw Error('Välj kort vila, lång vila eller manuell återställning för förmågan.');
    if(kind==='features'&&record.uses>record.maximum)throw Error('Kvarvarande användningar kan inte överstiga maxvärdet.');
    return record;
  });
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function recordEditorMarkup(kind,records=[],{resources=[],spellPoints={current:0,maximum:0}}={}){
 const shape=shapes[kind],source=Array.isArray(records)?records:normalizeRecords(kind,records);
 const equipmentCategories=[...new Set([...INVENTORY_CATEGORIES,...source.map(record=>record.category||'Utrustning')])];
 const rowMarkup=(record,index)=>`<fieldset class="record-row" data-record-row="${kind}" data-index="${index}"><legend>${shape.label} ${index+1}</legend>${shape.fields.filter(([key])=>kind!=='equipment'||key!=='category').map(([key,label,type])=>{
   if(type==='checkbox')return `<label class="record-check"><input type="checkbox" data-record-key="${key}"${record[key]?' checked':''}>${label}</label>`;
   if(key==='recovery')return `<label>${label}<select data-record-key="${key}"><option value="manual"${record[key]==='manual'?' selected':''}>Manuell</option><option value="short"${record[key]==='short'?' selected':''}>Kort vila</option><option value="long"${record[key]==='long'?' selected':''}>Lång vila</option></select></label>`;
   if(key==='attackType')return `<label>${label}<select data-record-key="${key}"><option value="other"${record[key]==='other'?' selected':''}>Annan effekt</option><option value="attack"${record[key]==='attack'?' selected':''}>Besvärjelseattack · träffslag mot AC</option><option value="save"${record[key]==='save'?' selected':''}>Målet gör räddningsslag</option></select></label>`;
   if(key==='saveAbility')return `<label>${label}<select data-record-key="${key}"><option value=""${!record[key]?' selected':''}>Välj egenskap …</option>${savingAbilities.map(([ability,name])=>`<option value="${ability}"${record[key]===ability?' selected':''}>${name}</option>`).join('')}</select><small>Ange vilken egenskap målet slår mot när effekten kräver ett räddningsslag.</small></label>`;
   if(key==='resourceId')return `<label>${label}<select data-record-key="${key}"><option value="spell-points"${record[key]==='spell-points'?' selected':''}>Spell points · ${spellPoints.current}/${spellPoints.maximum}</option><option value=""${!record[key]?' selected':''}>Ingen resurs</option>${resources.map(resource=>`<option value="${esc(resource.id)}"${record[key]===resource.id?' selected':''}>${esc(resource.name)} · ${resource.current}/${resource.maximum}</option>`).join('')}</select><small>Cantrips kostar inget. Övriga besvärjelser drar angiven kostnad.</small></label>`;
   return `<label>${label}<input type="${type}" data-record-key="${key}" value="${esc(record[key]??(key==='quantity'?1:key==='spellPointCost'?1:''))}"${type==='number'?' min="0"':''} maxlength="4000"></label>`;
  }).join('')}${kind==='equipment'?`<details class="record-move-group"><summary>Flytta till grupp</summary><div>${equipmentCategories.filter(category=>category!==(record.category||'Utrustning')).map(category=>`<button type="button" data-record-move-category="${esc(category)}">${esc(category)}</button>`).join('')}</div></details>`:''}<button type="button" class="secondary" data-record-remove="${kind}">Ta bort</button></fieldset>`;
 const hidden=`<input type="hidden" name="${fieldNames[kind]}" value="${esc(JSON.stringify(source))}">`;
 if(kind==='equipment'){
  const groups=equipmentCategories.map(category=>{const rows=source.map((record,index)=>({record,index})).filter(item=>(item.record.category||'Utrustning')===category).map(({record,index})=>rowMarkup(record,index)).join('');return `<section class="inventory-edit-group"><h4>${esc(category)}</h4><div class="record-list">${rows||'<p class="field-help">Inga föremål i gruppen.</p>'}</div><button type="button" class="secondary" data-record-add="equipment" data-category="${esc(category)}">＋ Lägg till i ${esc(category)}</button></section>`}).join('');
  return `<div class="record-editor" data-record-editor="equipment">${hidden}<div class="inventory-edit-groups">${groups}</div></div>`;
 }
 const rows=source.map(rowMarkup).join('');
 return `<div class="record-editor" data-record-editor="${kind}">${hidden}<div class="record-list">${rows||`<p class="field-help">Inga ${shape.label}er tillagda.</p>`}</div><button type="button" class="secondary" data-record-add="${kind}">＋ Lägg till ${shape.label}</button></div>`;
}
export function bindRecordEditors(root,onDirty=()=>{},options={}){
 root?.addEventListener('click',event=>{
  const editor=event.target.closest('[data-record-editor]');if(!editor)return;const kind=editor.dataset.recordEditor;
  const renderOptions={resources:options.getResources?.()??options.resources??[],spellPoints:options.getSpellPoints?.()??options.spellPoints??{current:0,maximum:0}};
  if(event.target.matches('[data-record-move-category]')){const input=editor.querySelector('input[type=hidden]'),list=JSON.parse(input.value),row=event.target.closest('[data-record-row]');list[Number(row.dataset.index)].category=event.target.dataset.recordMoveCategory;input.value=JSON.stringify(list);editor.outerHTML=recordEditorMarkup(kind,list,renderOptions);onDirty();return;}
  if(event.target.matches('[data-record-add]')){const input=editor.querySelector('input[type=hidden]'),list=JSON.parse(input.value),nameKind=kind==='features'?'features':kind==='equipment'?'equipment':'spells';const seed=kind==='equipment'?{name:defaultResourceName(nameKind,list),category:event.target.dataset.category||'Utrustning',quantity:1,weight:0,notes:''}:kind==='features'?{name:defaultResourceName(nameKind,list),detail:'',uses:0,maximum:0,recovery:'manual'}:{name:defaultResourceName(nameKind,list),level:0,prepared:false,attackType:'other',saveAbility:'',range:'',damage:'',spellPointCost:1,notes:'',resourceId:'spell-points'};list.push({id:id(),...seed});input.value=JSON.stringify(list);editor.outerHTML=recordEditorMarkup(kind,list,renderOptions);onDirty();}
  if(event.target.matches('[data-record-remove]')){const input=editor.querySelector('input[type=hidden]'),list=JSON.parse(input.value);list.splice(Number(event.target.closest('[data-record-row]').dataset.index),1);input.value=JSON.stringify(list);editor.outerHTML=recordEditorMarkup(kind,list,renderOptions);onDirty();}
 });
 root?.addEventListener('input',event=>{const row=event.target.closest('[data-record-row]');if(!row)return;const editor=row.closest('[data-record-editor]'),list=JSON.parse(editor.querySelector('input[type=hidden]').value),key=event.target.dataset.recordKey;if(!key)return;list[Number(row.dataset.index)][key]=event.target.type==='checkbox'?event.target.checked:event.target.type==='number'?Number(event.target.value):event.target.value;editor.querySelector('input[type=hidden]').value=JSON.stringify(list);onDirty();});
}
