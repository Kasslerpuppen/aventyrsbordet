import {emptyDesk,LOOT_DESK_VERSION} from './loot-model.js';
import {validateTransfer,makeTransfer} from './character-transfer.js';
import {CHARACTER_SAVE_VERSION} from './character-transfer.js';
export const PORTAL_KEY='aventyrsbordet-player-portal-v3';
export class PortalStore{
  constructor(storage,key=PORTAL_KEY){this.storage=storage;this.key=key;this.loot=emptyDesk();this.snapshot=null;this.records=[];this.activeId=null;}
  async load(){
    const raw=this.storage.getItem(this.key);this.snapshot=raw;
    if(raw===null)return;
    let saved;try{saved=JSON.parse(raw);}catch{throw Error('Sparade karaktärer kunde inte läsas. Originaldata har inte ändrats.');}
    if(![3,4,CHARACTER_SAVE_VERSION].includes(saved?.version)||!Array.isArray(saved.characters)||saved.characters.length>100)throw Error('Det sparade portalformatet stöds inte. Originaldata har inte ändrats.');
    const characters=[];for(const value of saved.characters)characters.push(await validateTransfer(value));
    if(new Set(characters.map(record=>record.character.id)).size!==characters.length)throw Error('Sparade karaktärer har dubbla identiteter. Originaldata har inte ändrats.');
    if(saved.loot){if(saved.loot.version!==LOOT_DESK_VERSION||!Array.isArray(saved.loot.cards)||!Array.isArray(saved.loot.received))throw Error("Okänt kortformat.");this.loot=saved.loot;}
    this.records=characters;this.activeId=characters.some(r=>r.character.id===saved.activeId)?saved.activeId:characters[0]?.character.id??null;
  }
  get(id){return this.records.find(r=>r.character.id===id);}
  commit(records,activeId,loot=this.loot){
    if(this.storage.getItem(this.key)!==this.snapshot)throw Error('En annan flik har ändrat karaktärerna. Hämta en JSON-kopia av formuläret och ladda sedan om sidan.');
    const raw=JSON.stringify({version:CHARACTER_SAVE_VERSION,characters:records,activeId,loot});
    try{this.storage.setItem(this.key,raw);}catch{throw Error('Kunde inte spara i webbläsaren. Dina formulärvärden finns kvar. Hämta en JSON-kopia innan du stänger sidan.');}
    this.loot=loot;this.snapshot=raw;this.records=records;this.activeId=activeId;
  }
  async save(character,expectedRevision,baseRevision,loot){
    if(!this.get(character.id)&&this.records.length>=100)throw Error('Portalen rymmer högst 100 karaktärer.');
    const record=await makeTransfer(character,baseRevision);
    if((this.get(character.id)?.revision??null)!==expectedRevision)throw Error('Karaktären har ändrats. Hämta en JSON-kopia och öppna karaktären igen.');
    this.commit([...this.records.filter(r=>r.character.id!==character.id),record],character.id,loot);
  }
  async import({incoming,expectedRevision,copy}){
    const valid=await validateTransfer(incoming);
    if(!copy&&(this.get(valid.character.id)?.revision??null)!==expectedRevision)throw Error('Karaktären har ändrats sedan granskningen öppnades. Granska importen igen.');
    const record=copy?await makeTransfer({...valid.character,id:crypto.randomUUID()},null):valid;
    if(!this.get(record.character.id)&&this.records.length>=100)throw Error('Portalen rymmer högst 100 karaktärer.');
    this.commit([...this.records.filter(r=>r.character.id!==record.character.id),record],record.character.id);
  }
}
