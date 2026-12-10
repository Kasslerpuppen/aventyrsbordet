import {normalizeResources,REST_LABELS} from './character-rules.js';

const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const id=()=>crypto.randomUUID?.()??'resource-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
export function characterResourcesMarkup(resources=[]){
  const rows=normalizeResources(resources);
  const markup=rows.length?rows.map((resource,index)=>`<article class="resource-row" data-resource-row="${index}"><label>Resursnamn<input data-resource-key="name" maxlength="120" value="${esc(resource.name)}"></label><label>Kvar<input type="number" data-resource-key="current" min="0" max="999" value="${resource.current}"></label><label>Max<input type="number" data-resource-key="maximum" min="0" max="999" value="${resource.maximum}"></label><label>Återställs vid<select data-resource-key="recovery">${Object.entries(REST_LABELS).map(([key,label])=>`<option value="${key}"${key===resource.recovery?' selected':''}>${label}</option>`).join('')}</select></label><button type="button" class="btn ghost small" data-remove-resource="${index}" aria-label="Ta bort ${esc(resource.name)}">Ta bort</button></article>`).join(''):'<p class="empty-resources">Inga spårade resurser ännu. Lägg till en klassförmåga, besvärjelseplats eller annan användning.</p>';
  return `<div class="resource-tracker" data-character-resources><input type="hidden" name="resources" value="${esc(JSON.stringify(rows))}"><div class="resource-list">${markup}</div><button type="button" class="btn ghost" data-add-resource>Lägg till resurs</button><p class="field-help">Resurserna kan återställas automatiskt vid kort eller lång vila. Markera annat för sådant du återställer själv.</p></div>`;
}
export function bindCharacterResources(form,character,onDirty=()=>{}){
  const tracker=form?.querySelector('[data-character-resources]');if(!tracker)return;
  let resources=normalizeResources(character.resources??[]);
  const sync=()=>{character.resources=resources;tracker.querySelector('[name="resources"]').value=JSON.stringify(resources);onDirty();};
  const render=()=>{const replacement=characterResourcesMarkup(resources),holder=document.createElement('div');holder.innerHTML=replacement;tracker.replaceWith(holder.firstElementChild);bindCharacterResources(form,character,onDirty);};
  tracker.addEventListener('input',event=>{
    const target=event.target;if(!target.matches('[data-resource-key]'))return;
    const row=resources[Number(target.closest('[data-resource-row]').dataset.resourceRow)];if(!row)return;
    const key=target.dataset.resourceKey;row[key]=key==='name'?target.value:Number(target.value);
    if(key==='maximum')row.current=Math.min(row.current,row.maximum);
    if(key==='current')row.current=Math.min(row.maximum,Math.max(0,row.current));
    sync();
  });
  tracker.addEventListener('change',event=>{
    const target=event.target;if(!target.matches('[data-resource-key="recovery"]'))return;
    const row=resources[Number(target.closest('[data-resource-row]').dataset.resourceRow)];if(row){row.recovery=target.value;sync();}
  });
  tracker.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.hasAttribute('data-add-resource')){resources.push({id:id(),name:'Ny resurs',current:0,maximum:1,recovery:'long'});character.resources=resources;render();onDirty();}
    if(button.hasAttribute('data-remove-resource')){resources.splice(Number(button.dataset.removeResource),1);character.resources=resources;render();onDirty();}
  });
}
