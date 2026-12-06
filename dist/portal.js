import {characterDefaults,characterFormMarkup,parseCharacter} from './character-sheet.js';
import {makeTransfer,decodeTransfer} from './character-transfer.js';
import {PortalStore,PORTAL_KEY} from './portal-store.js';
import {escapeHTML as esc,sheetField as field,sheetArea as area,sheetPair as pair,showCharacterShare,showCharacterImport,showImportReview,downloadCharacter} from './character-ui.js';

const main=document.getElementById('portal-main'),message=document.getElementById('portal-message');
let store,loadError=false,dirty=false,editing=null,saveBusy=false;
const notice=text=>message.textContent=text;
const status=text=>{document.getElementById('toast').textContent=text;};
try{store=new PortalStore(window.localStorage);await store.load();}
catch(error){loadError=true;notice(error.message||'Sparande i webbläsaren är inte tillgängligt.');}
const options={getCurrent:id=>store.get(id)?.character,onApply:async request=>{
  if(dirty)throw Error('Formuläret har osparade ändringar. Avbryt importen och spara eller exportera formuläret först.');
  await store.import(request);editing=null;render();status('Karaktären importerades på den här enheten.');
}};
function sheetFromForm(){return parseCharacter(Object.fromEntries(new FormData(document.getElementById('portal-sheet'))),editing.character);}
function render(){
  if(loadError){main.innerHTML='<section class="panel portal-empty"><h1>Karaktärerna kunde inte öppnas</h1><p>Inga sparade data har skrivits över. Hämta originaldata och ladda om sidan innan du försöker igen.</p><button class="btn primary" data-portal="recover">Hämta originaldata</button></section>';document.querySelectorAll('header button').forEach(button=>button.disabled=true);return;}
  if(!editing){const active=store.get(store.activeId)??store.records[0];editing=active?structuredClone(active):null;}
  const library='<aside class="panel portal-library"><h2>Dina karaktärer</h2><nav aria-label="Lokala karaktärer">'+store.records.map(r=>'<button class="btn ghost" data-portal="select" data-id="'+esc(r.character.id)+'" aria-current="'+(editing?.character.id===r.character.id)+'">'+esc(r.character.name)+'</button>').join('')+'</nav><p class="portal-local-help">'+store.records.length+' sparade på den här enheten</p></aside>';
  if(!editing){main.innerHTML='<section class="panel portal-empty"><div class="eyebrow">VÄLKOMMEN TILL SPELARPORTALEN</div><h1>Din plats vid bordet.</h1><p>Öppna länken från spelledaren eller importera karaktärens JSON-fil. Du kan också skapa en egen karaktär här.</p><div class="actions"><button class="btn primary" data-portal="import">Importera karaktär</button><button class="btn ghost" data-portal="new">Skapa manuellt</button></div></section>';return;}
  const p=characterDefaults(editing.character);
  main.innerHTML='<div class="portal-layout">'+library+'<section><div class="page-head"><div><div class="eyebrow">DIN LOKALA KARAKTÄR</div><h1>'+esc(p.name||'En ny hjälte')+'</h1><p>'+esc(p.className||'Klass ej angiven')+' · Nivå '+p.level+'</p></div></div><div class="portal-stats"><span>'+p.hp+' / '+p.maxHp+' HP</span><span>'+p.tempHp+' tillfälliga HP</span><span>AC '+p.ac+'</span></div><form id="portal-sheet" class="panel portal-form"><div class="fields">'+characterFormMarkup(p,{field,area,pair})+'</div><p class="error" role="alert" id="portal-error"></p><footer><button class="btn primary" type="submit">Spara på den här enheten</button><span class="portal-save-status" role="status" id="portal-save-status">'+(editing.revision?'Sparad lokal kopia':'Inte sparad ännu')+'</span></footer><div class="portal-actions"><button class="btn ghost" data-portal="share" type="button">Skicka tillbaka till spelledaren</button><button class="btn ghost" data-portal="export-draft" type="button">Hämta JSON-kopia av formuläret</button></div></form></section></div>';
  dirty=false;
}
function requireSaved(){if(dirty||!editing?.revision)throw Error('Spara karaktären först, eller hämta en JSON-kopia av formuläret.');}
async function handle(action,id){
  if(action==='recover'){
    const raw=window.localStorage.getItem(PORTAL_KEY);if(raw===null)throw Error('Ingen originaldata finns att hämta.');
    const url=URL.createObjectURL(new Blob([raw],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='portal-originaldata.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;
  }
  if(loadError||saveBusy)return;
  if(action==='new'||action==='select'){
    if(dirty)throw Error('Du har osparade ändringar. Spara eller hämta en JSON-kopia innan du byter karaktär.');
    if(action==='new')editing={character:characterDefaults({id:crypto.randomUUID()}),revision:null,baseRevision:null};
    else{const record=store.get(id);if(!record)return;editing=structuredClone(record);}
    render();main.focus({preventScroll:true});return;
  }
  if(action==='import'){if(dirty)throw Error('Spara eller exportera formuläret före import.');showCharacterImport(options);return;}
  if(action==='share'){requireSaved();await showCharacterShare(editing.character,{baseRevision:editing.baseRevision,returning:true});return;}
  if(action==='export-draft'){downloadCharacter(await makeTransfer(sheetFromForm(),editing.baseRevision));status('JSON-kopian hämtas.');}
}
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-portal]');if(!button||button.disabled)return;
  handle(button.dataset.portal,button.dataset.id).catch(error=>notice(error.message));
});
document.addEventListener('input',event=>{if(event.target.closest('#portal-sheet')){dirty=true;document.getElementById('portal-save-status').textContent='Osparade ändringar';}});
document.addEventListener('submit',async event=>{
  if(event.target.id!=='portal-sheet')return;event.preventDefault();if(saveBusy)return;saveBusy=true;
  const button=event.target.querySelector('[type="submit"]');button.disabled=true;event.target.inert=true;
  try{
    const character=sheetFromForm();
    await store.save(character,editing.revision,editing.baseRevision);editing=structuredClone(store.get(character.id));dirty=false;notice('');render();status('Karaktären sparades på den här enheten.');
  }catch(error){document.getElementById('portal-error').textContent=error.message;}finally{saveBusy=false;button.disabled=false;event.target.inert=false;}
});
window.addEventListener('beforeunload',event=>{if(dirty){event.preventDefault();event.returnValue='';}});
window.addEventListener('storage',event=>{if(event.key===PORTAL_KEY||event.key===null)notice('Karaktärerna har ändrats i en annan flik. Hämta en JSON-kopia av formuläret och ladda om sidan innan du sparar.');});
render();
async function importFragment(){
  const fragment=window.location.hash;
  if(!fragment)return;
  // Remove character data from the address bar before any external navigation.
  history.replaceState(null,'',window.location.pathname+window.location.search);
  if(loadError)return;
  try{
    if(dirty)throw Error('Spara eller exportera formuläret innan du öppnar en ny karaktärslänk.');
    const match=fragment.match(/^#character=([A-Za-z0-9_-]+)$/);if(!match)throw Error('Karaktärslänken är ogiltig. Be om en ny länk eller JSON-fil.');
    await showImportReview(await decodeTransfer(match[1]),options);
  }catch(error){notice(error.message);}
}
await importFragment();
window.addEventListener('hashchange',()=>{importFragment();});
