import {characterLabels} from './character-sheet.js';
import {MAX_TRANSFER_BYTES,makeTransfer,transferLink,decodeTransfer,parseTransferJSON,importStatus,characterRevision,characterDifferences} from './character-transfer.js';

export const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const sheetField=(label,name,value='',attrs='')=>'<label>'+escapeHTML(label)+'<input aria-label="'+escapeHTML(label)+'" name="'+name+'" value="'+escapeHTML(value)+'" '+(attrs.includes('maxlength=')?'':'maxlength="12000" ')+attrs+'></label>';
export const sheetArea=(label,name,value='')=>'<label>'+escapeHTML(label)+'<textarea aria-label="'+escapeHTML(label)+'" name="'+name+'" maxlength="12000">'+escapeHTML(value)+'</textarea></label>';
export const sheetPair=(a,b)=>'<div class="pair">'+a+b+'</div>';
export function downloadCharacter(transfer){
  const url=URL.createObjectURL(new Blob([JSON.stringify(transfer)],{type:'application/json'}));
  const anchor=document.createElement('a');anchor.href=url;anchor.download='karaktar-'+transfer.character.id+'.json';anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export function dialog(title,body){
  const previous=document.activeElement,el=document.createElement('dialog'),titleId='character-dialog-'+crypto.randomUUID();el.className='character-dialog';
  el.innerHTML='<div class="modal-head"><h2 id="'+titleId+'">'+escapeHTML(title)+'</h2><button type="button" class="icon-btn" data-close aria-label="Stäng">×</button></div><div class="character-dialog-body">'+body+'<p class="error" role="alert" data-error></p></div>';
  el.setAttribute('aria-labelledby',titleId);
  const close=()=>el.close();el.querySelector('[data-close]').onclick=close;
  el.addEventListener('close',()=>{el.remove();if(previous?.isConnected)previous.focus();},{once:true});
  document.body.append(el);el.showModal();return {el,close,error:message=>el.querySelector('[data-error]').textContent=message};
}
const button=(text,action,style='ghost')=>'<button type="button" class="btn '+style+'" data-tool="'+action+'">'+text+'</button>';
const diffValue=(key,value)=>{
  if(key==='portrait')return value?'Porträtt finns':'Inget porträtt';
  if(key==='attackEntries'&&Array.isArray(value))return value.map(item=>`${item.name||'Egen attack'} · ${item.damageDice||''} ${item.damageType||''} · ${item.normalRange?item.normalRange+'/'+item.longRange+' fot':item.reach?item.reach+' fot':''}`).join('\n')||'Inga attacker';
  return Array.isArray(value)?value.join(', '):String(value??'');
};
export async function showCharacterShare(character,{baseRevision,returning=false}={}){
  const transfer=await makeTransfer(character,baseRevision);
  const portalURL=new URL('index.html',window.location.href);portalURL.hash='';portalURL.search='';portalURL.searchParams.set('view','player');
  let result,reason='';try{result=await transferLink(transfer,portalURL.href);}catch(error){reason=error.message;}
  const usable=result&&!result.tooLong;
  const {el,error}=dialog(returning?'Skicka tillbaka karaktären':'Dela med spelaren',
    '<p>'+escapeHTML(character.name)+' · '+(returning?'Skicka länken eller JSON-filen till spelledaren. Spelledaren väljer Importera karaktär och granskar ändringarna.':'Skicka länken till spelaren, exempelvis via SMS. Den öppnar karaktären i spelarportalen på spelarens enhet.')+'</p>'+
    '<div class="local-copy-notice">En lokal kopia delas. Ändringar skickas inte automatiskt. Alla med länken eller filen kan läsa karaktären och dess spelaranteckningar.</div>'+
    (usable?'<label>Portal-länk<textarea data-link readonly rows="4">'+escapeHTML(result.link)+'</textarea></label><div class="actions">'+button('Kopiera länk','copy','primary')+'</div>':'<p class="field-help">'+escapeHTML(reason||'Länken blir för lång för säker delning. Skicka JSON-filen i stället.')+'</p>')+
    '<div class="actions rule-line">'+button('Hämta JSON-fil','download','primary')+'</div><p class="field-help">Med JSON: öppna <a href="'+escapeHTML(portalURL.href)+'">spelarportalen</a> och välj Importera karaktär. Spelledaren kan importera samma fil i spelarbiblioteket.</p><p role="status" data-status></p>');
  el.querySelector('[data-tool="download"]').onclick=()=>downloadCharacter(transfer);
  if(usable)el.querySelector('[data-tool="copy"]').onclick=async()=>{
    const field=el.querySelector('[data-link]');field.focus();field.select();
    try{await navigator.clipboard.writeText(result.link);el.querySelector('[data-status]').textContent='Länken kopierades.';}
    catch{error('Kopiering kunde inte starta. Länken är markerad; välj Kopiera i webbläsaren.');}
  };
}
export async function transferFromInput(input){
  const text=input.trim();if(text.startsWith('{'))return parseTransferJSON(text);
  let url;try{url=new URL(text);}catch{throw Error('Klistra in en fullständig portal-länk eller karaktärs-JSON.');}
  if(!['https:','http:'].includes(url.protocol))throw Error('Ogiltig portal-länk.');
  const match=url.hash.match(/^#character=([A-Za-z0-9_-]+)$/);if(!match)throw Error('Länken innehåller inga läsbara karaktärsdata.');
  return decodeTransfer(match[1]);
}
export function showCharacterImport(options){
  const {el,close,error}=dialog('Importera karaktär','<p>Välj karaktärens JSON-fil eller klistra in en portal-länk. Ändringarna visas innan de sparas.</p><form data-import><label>Karaktärsfil (JSON)<input type="file" accept="application/json,.json" data-file></label><label>Portal-länk eller JSON<textarea name="source" rows="4" maxlength="600000"></textarea></label><button class="btn primary" type="submit">Granska import</button></form>');
  let busy=false;
  const review=async(input)=>{if(busy)return;busy=true;try{const incoming=await transferFromInput(input);await showImportReview(incoming,options);close();}catch(e){error(e.message);}finally{busy=false;}};
  el.querySelector('[data-import]').onsubmit=event=>{event.preventDefault();review(el.querySelector('[name="source"]').value);};
  el.querySelector('[data-file]').onchange=async event=>{const file=event.target.files[0];event.target.value='';if(!file)return;try{if(file.size>MAX_TRANSFER_BYTES)throw Error('Karaktärsfilen är för stor (max 1,5 MB).');await review(await file.text());}catch(e){error(e.message);}};
}
export async function showImportReview(incoming,{getCurrent,getRecord,onApply}){
  const found=getCurrent(incoming.character.id),current=found?structuredClone(found):null;
  const savedRecord=getRecord?.(incoming.character.id),savedAt=Date.parse(savedRecord?.exportedAt??''),incomingAt=Date.parse(incoming.exportedAt);
  const expectedRevision=current?await characterRevision(current):null;
  const status=await importStatus(incoming,current);
  const older=status==='conflict'&&Number.isFinite(savedAt)&&Number.isFinite(incomingAt)&&incomingAt<savedAt;
  const descriptions={new:'En ny karaktär läggs till som lokal kopia.',same:'Den här versionen finns redan. Inget behöver ersättas.',update:'Kopian bygger på din nuvarande version. Granska ändringarna innan du importerar.',conflict:'Versionskonflikt: kopiorna har olika ursprung eller båda har ändrats. Importen kan vara äldre. Din karaktär ersätts bara om du uttryckligen väljer det.'};
  if(older)descriptions.conflict='Rollpersonen du vill importera är äldre än den befintliga versionen. Vill du fortsätta och ersätta den?';
  const changes=characterDifferences(incoming.character,current);
  const {el,close,error}=dialog('Granska · '+incoming.character.name,
    '<div class="local-copy-notice '+(status==='conflict'?'is-conflict':'')+'" role="status">'+descriptions[status]+'</div><p class="field-help">Exporterad '+escapeHTML(new Date(incoming.exportedAt).toLocaleString('sv-SE'))+' · SRD 5.2.1. Exportdatum avgör inte vilken kopia som är nyast.</p>'+
    (changes.length?'<div class="character-diff"><table><thead><tr><th>Fält</th><th>Din kopia</th><th>Import</th></tr></thead><tbody>'+changes.map(({key,before,after})=>'<tr><th scope="row">'+escapeHTML(characterLabels[key]??key)+'</th><td>'+escapeHTML(diffValue(key,before))+'</td><td>'+escapeHTML(diffValue(key,after))+'</td></tr>').join('')+'</tbody></table></div>':'<p>Inga ändrade karaktärsfält.</p>')+
    (status==='conflict'?'<label class="check-row"><input type="checkbox" data-confirm> '+(older?'Ja, fortsätt och ersätt den befintliga versionen.':'Jag vill ersätta min lokala version med den importerade kopian.')+'</label>':'')+
    '<div class="actions rule-line">'+button('Avbryt','cancel')+button(status==='new'?'Lägg till karaktär':status==='conflict'?'Ersätt trots versionskonflikt':status==='same'?'Använd denna kopia':'Importera ändringarna','apply','primary')+(status==='conflict'?button('Spara som separat karaktär','copy'):'')+'</div>');
  el.querySelector('[data-tool="cancel"]').onclick=close;
  let busy=false;
  const apply=async copy=>{if(busy)return;if(!copy&&status==='conflict'&&!el.querySelector('[data-confirm]').checked){error('Bekräfta först att din lokala version ska ersättas, eller spara en separat karaktär.');return;}busy=true;try{await onApply({incoming,expectedRevision,copy});close();}catch(e){error(e.message);}finally{busy=false;}};
  el.querySelector('[data-tool="apply"]')?.addEventListener('click',()=>apply(false));
  el.querySelector('[data-tool="copy"]')?.addEventListener('click',()=>apply(true));
}
