import {generateEncounter,encounterMarkup} from './encounter-engine.js';
import {createEncounterSnapshot} from './encounter-model.js';
import {creatures} from './creature-registry.js';
import {encounterCreatureTypes} from './encounter-composition.js';

export const ENCOUNTER_GENERATOR_UI_VERSION='2.0.0';
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const seed=()=>globalThis.crypto?.randomUUID?.()??String(Date.now());

export function mountEncounterGenerator(host,{getParty,getCreatures,onAdd}={}){
 if(!host)return()=>{};
 let generated=null;
 const custom=getCreatures?.()??[],typeOptions=encounterCreatureTypes.map(type=>`<option value="${esc(type.id)}">${esc(type.label)}</option>`).join('');
 host.innerHTML=`<div class="encounter-builder-intro"><div><div class="eyebrow">OVÄNTAT MÖTE · ${ENCOUNTER_GENERATOR_UI_VERSION}</div><h3>Skapa oväntat möte</h3><p>Välj miljö och hot, eller låt generatorn hitta en budgetanpassad motståndargrupp. Mötet får ett mål, en konfliktutlösare, spelplan och möjliga alternativ till strid.</p></div><p class="encounter-party-summary" data-encounter-party-summary></p></div><form class="encounter-form"><label>Scenmiljö<select name="environment"><option>Skog</option><option>Stad</option><option>Ruin</option><option>Kust</option></select></label><label>Motståndartyp<select name="creatureType">${typeOptions}</select></label><label>Motståndare<select name="creatureId"><option value="">Slumpa balanserat</option><optgroup label="SRD 5.2.1">${creatures.map(creature=>`<option value="${esc(creature.id)}">${esc(creature.name)} · CR ${esc(creature.cr??'—')}</option>`).join('')}</optgroup>${custom.length?`<optgroup label="Egna profiler">${custom.map(creature=>`<option value="${esc(creature.id)}">${esc(creature.name)} · egen</option>`).join('')}</optgroup>`:''}</select></label><label>Svårighet<select name="difficulty"><option value="low">Låg</option><option value="moderate" selected>Måttlig</option><option value="high">Hög</option></select></label><button class="primary" type="submit">Skapa möte</button></form><div class="encounter-result-slot" aria-live="polite"></div>`;
 const updateParty=()=>{const party=getParty?.()??null,summary=host.querySelector('[data-encounter-party-summary]'),submit=host.querySelector('form button[type="submit"]');if(summary)summary.textContent=party?`${party.partySize} ${party.partySize===1?'rollperson':'rollpersoner'} · nivå ${party.level}`:'Lägg till minst en rollperson för att beräkna svårighet.';if(submit)submit.disabled=!party;return party};
 const run=()=>{const party=updateParty(),data=new FormData(host.querySelector('form'));if(!party)return;try{generated=generateEncounter({...party,creatureProfiles:getCreatures?.()??[],environment:data.get('environment'),creatureType:data.get('creatureType'),creatureId:data.get('creatureId'),difficulty:data.get('difficulty'),seed:seed()});host.querySelector('.encounter-result-slot').innerHTML=encounterMarkup(generated)}catch(error){host.querySelector('.encounter-result-slot').textContent=error.message}};
 const submit=event=>{event.preventDefault();run()};
 const invoke=()=>{try{onAdd?.(createEncounterSnapshot(generated))}catch(error){window.avbordCombatHost?.toast?.(error.message)}};
 const click=event=>{if(event.target.closest('[data-reroll-encounter]'))run();if(event.target.closest('[data-create-combat-from-encounter]')&&generated)invoke()};
 host.querySelector('form').addEventListener('submit',submit);host.addEventListener('click',click);updateParty();
 return()=>{host.querySelector('form')?.removeEventListener('submit',submit);host.removeEventListener('click',click);host.replaceChildren()};
}
