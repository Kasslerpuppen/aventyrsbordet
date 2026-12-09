// Versioned structured character entries: equipment, features, and spells.
export const CHARACTER_RECORDS_VERSION='character-records-v1';
const shapes={
  features:{label:'förmåga',fields:[['name','Namn','text'],['detail','Effekt / villkor','text'],['uses','Kvar','number'],['maximum','Max','number'],['recovery','Återställning','select']]},
  equipment:{label:'utrustning',fields:[['name','Föremål','text'],['quantity','Antal','number'],['weight','Vikt (lb)','number'],['notes','Egenskaper / anteckning','text']]},
  spells:{label:'besvärjelse',fields:[['name','Namn','text'],['level','Nivå','number'],['prepared','Förberedd','checkbox'],['range','Räckvidd','text'],['notes','Komponenter / anteckning','text']]}
};
const fieldNames={features:'featureEntries',equipment:'equipmentEntries',spells:'spellEntries'};
const id=()=>globalThis.crypto?.randomUUID?.()??'entry-'+Math.random().toString(36).slice(2);
export function normalizeRecords(kind,input){
  const shape=shapes[kind];if(!shape)throw Error('Okänd posttyp.');
  if(input==null||input==='')return [];
  let value=input;if(typeof value==='string'){try{value=JSON.parse(value)}catch{throw Error('Posterna kunde inte läsas.')}}
  if(!Array.isArray(value)||value.length>250)throw Error('Högst 250 poster av samma typ kan sparas.');
  const ids=new Set();return value.map((raw,index)=>{
    if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('En post är ogiltig.');
    const record={id:typeof raw.id==='string'&&raw.id?raw.id:id()};
    if(ids.has(record.id))throw Error('Posterna måste ha unika identiteter.');ids.add(record.id);
    for(const [key] of shape.fields){
      if(key==='prepared'){record[key]=raw[key]===true;continue}
      if(['uses','maximum','quantity','weight','level'].includes(key)){
        const fallback=key==='quantity'?1:0,n=raw[key]===undefined?fallback:Number(raw[key]);
        if(!Number.isInteger(n)||n<0||n>(key==='level'?9:999999))throw Error('Ett antal, en vikt eller en nivå är ogiltig.');record[key]=n;continue;
      }
      const limit=key==='detail'||key==='notes'?4000:200;record[key]=String(raw[key]??'').trim().slice(0,limit);
    }
    if(!record.name)throw Error('Varje post behöver ett namn.');
    if(kind==='features'&&!['short','long','manual'].includes(record.recovery))throw Error('Välj kort vila, lång vila eller manuell återställning för förmågan.');
    if(kind==='features'&&record.uses>record.maximum)throw Error('Kvarvarande användningar kan inte överstiga maxvärdet.');
    return record;
  });
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function recordEditorMarkup(kind,records=[]){
 const shape=shapes[kind],source=Array.isArray(records)?records:normalizeRecords(kind,records),rows=source.map((record,index)=>`<fieldset class="record-row" data-record-row="${kind}" data-index="${index}"><legend>${shape.label} ${index+1}</legend>${shape.fields.map(([key,label,type])=>{
   if(type==='checkbox')return `<label class="record-check"><input type="checkbox" data-record-key="${key}"${record[key]?' checked':''}>${label}</label>`;
   if(key==='recovery')return `<label>${label}<select data-record-key="${key}"><option value="manual"${record[key]==='manual'?' selected':''}>Manuell</option><option value="short"${record[key]==='short'?' selected':''}>Kort vila</option><option value="long"${record[key]==='long'?' selected':''}>Lång vila</option></select></label>`;
   return `<label>${label}<input type="${type}" data-record-key="${key}" value="${esc(record[key]??(key==='quantity'?1:''))}"${type==='number'?' min="0"':''} maxlength="4000"></label>`;
  }).join('')}<button type="button" class="secondary" data-record-remove="${kind}">Ta bort</button></fieldset>`).join('');
 return `<div class="record-editor" data-record-editor="${kind}"><input type="hidden" name="${fieldNames[kind]}" value="${esc(JSON.stringify(source))}"><div class="record-list">${rows||`<p class="field-help">Inga ${shape.label}er tillagda.</p>`}</div><button type="button" class="secondary" data-record-add="${kind}">＋ Lägg till ${shape.label}</button></div>`;
}
export function bindRecordEditors(root,onDirty=()=>{}){
 root?.addEventListener('click',event=>{
  const editor=event.target.closest('[data-record-editor]');if(!editor)return;const kind=editor.dataset.recordEditor;
  if(event.target.matches('[data-record-add]')){const input=editor.querySelector('input[type=hidden]'),list=JSON.parse(input.value);const seed=kind==='equipment'?{name:'',quantity:1,weight:0}:kind==='features'?{name:'',detail:'',uses:0,maximum:0,recovery:'manual'}:{name:'',level:0,prepared:false,range:'',notes:''};list.push({id:id(),...seed});input.value=JSON.stringify(list);editor.outerHTML=recordEditorMarkup(kind,list);onDirty();}
  if(event.target.matches('[data-record-remove]')){const input=editor.querySelector('input[type=hidden]'),list=JSON.parse(input.value);list.splice(Number(event.target.closest('[data-record-row]').dataset.index),1);input.value=JSON.stringify(list);editor.outerHTML=recordEditorMarkup(kind,list);onDirty();}
 });
 root?.addEventListener('input',event=>{const row=event.target.closest('[data-record-row]');if(!row)return;const editor=row.closest('[data-record-editor]'),list=JSON.parse(editor.querySelector('input[type=hidden]').value),key=event.target.dataset.recordKey;if(!key)return;list[Number(row.dataset.index)][key]=event.target.type==='checkbox'?event.target.checked:event.target.type==='number'?Number(event.target.value):event.target.value;editor.querySelector('input[type=hidden]').value=JSON.stringify(list);onDirty();});
}
