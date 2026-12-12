export const DESK_CARD_NAME_VERSION='1.0.0';
export function normalizedCardName(value,fallback){return String(value??'').replace(/\s+/g,' ').trim().slice(0,160)||fallback;}
export function editableCardName(entry,{fallback,onChange}){
 const title=document.createElement('h3');title.className='desk-note-title desk-card-name';title.contentEditable='true';title.setAttribute('role','textbox');title.setAttribute('aria-label','Stridens namn');title.setAttribute('aria-multiline','false');title.dataset.placeholder='Stridens namn';title.textContent=entry.name;let initial=entry.name;
 title.onfocus=()=>initial=entry.name;
 title.oninput=()=>{entry.name=normalizedCardName(title.innerText,fallback);onChange();};
 title.onblur=()=>title.textContent=entry.name;
 title.onkeydown=event=>{if(event.isComposing)return;if(event.key==='Enter'){event.preventDefault();title.blur();}else if(event.key==='Escape'){event.preventDefault();entry.name=initial;title.textContent=initial;onChange();title.blur();}};
 title.onpaste=event=>{event.preventDefault();document.execCommand('insertText',false,event.clipboardData.getData('text/plain').replace(/\s+/g,' '));};return title;
}
