import {generateEncounter,encounterMarkup} from './encounter-engine.js';
import {createEncounterSnapshot} from './encounter-model.js';

export const ENCOUNTER_GENERATOR_UI_VERSION='1.2.0';
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const seed=()=>globalThis.crypto?.randomUUID?.()??String(Date.now());

export function mountEncounterGenerator(host,{getParty,getCreatures,onAdd}={}){
 if(!host)return()=>{};
 let generated=null;
 host.innerHTML=`<div class="encounter-builder-intro"><div><div class="eyebrow">MÖTESGENERATOR · ${ENCOUNTER_GENERATOR_UI_VERSION}</div><h3>Skapa stridssituation</h3><p>Välj gruppens rollpersoner och personer från scenen ovan först. Här skapas motståndare och situation utifrån gruppens faktiska storlek och nivå.</p></div><p class="encounter-party-summary" data-encounter-party-summary></p></div><form class="encounter-form"><label>Miljö<select name="environment"><option>Skog</option><option>Stad</option><option>Ruin</option><option>Kust</option></select></label><label>Önskad svårighet<select name="difficulty"><option value="low">Låg</option><option value="moderate" selected>Måttlig</option><option value="high">Hög</option></select></label><button class="primary" type="submit">Skapa situation</button></form><div class="encounter-result-slot" aria-live="polite"></div>`;
 const updateParty=()=>{const party=getParty?.()??null,summary=host.querySelector('[data-encounter-party-summary]'),submit=host.querySelector('form button[type="submit"]');if(summary)summary.textContent=party?`${party.partySize} ${party.partySize===1?'rollperson':'rollpersoner'} · nivå ${party.level}`:'Lägg till minst en rollperson för att beräkna svårighet.';if(submit)submit.disabled=!party;return party};
 const run=()=>{const party=updateParty(),data=new FormData(host.querySelector('form'));if(!party)return;try{generated=generateEncounter({...party,creatureProfiles:getCreatures?.()??[],environment:data.get('environment'),difficulty:data.get('difficulty'),seed:seed()});host.querySelector('.encounter-result-slot').innerHTML=encounterMarkup(generated)}catch(error){host.querySelector('.encounter-result-slot').textContent=error.message}};
 const submit=event=>{event.preventDefault();run()};
 const invoke=()=>{try{onAdd?.(createEncounterSnapshot(generated))}catch(error){window.avbordCombatHost?.toast?.(error.message)}};
 const click=event=>{if(event.target.closest('[data-reroll-encounter]'))run();if(event.target.closest('[data-add-encounter-to-setup]')&&generated)invoke()};
 host.querySelector('form').addEventListener('submit',submit);host.addEventListener('click',click);updateParty();
 return()=>{host.querySelector('form')?.removeEventListener('submit',submit);host.removeEventListener('click',click);host.replaceChildren()};
}
