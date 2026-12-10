import {CHARACTER_MODEL_VERSION,characterDefaults,parseCharacter,numericFields,textFields} from './character-model.js';
import {CHARACTER_RECORDS_VERSION} from './character-records.js';

export const TRANSFER_FORMAT='aventyrsbordet-character';
export const RULESET='srd-5.2.1';
export const MAX_TRANSFER_BYTES=300_000;
export const MAX_LINK_LENGTH=6000;
const v1Text=['name','player','ancestry','lineage','size','className','background','skills','features','languages','defenses','attacks','spells','spellSlots','equipment','inventory','notes','hitDice','deathSaves'];
const v1Numbers=['level','ac','initiative','hp','maxHp','tempHp','speed','proficiency','strength','dexterity','constitution','intelligence','wisdom','charisma','cp','sp','ep','gp','pp'];
const legacyKeys=['id',...v1Text,...v1Numbers];
const v2Keys=[...legacyKeys,'attackEntries'];
const v3Keys=['id',...textFields,...Object.keys(numericFields),'attackEntries','resources'];
const v4Keys=[...v3Keys,'featureEntries','equipmentEntries','spellEntries'];
const keys=[...v4Keys,'portrait'];
export const CHARACTER_TRANSFER_VERSION=5;
export const CHARACTER_SAVE_VERSION=2;
export const CHARACTER_SCHEMA_VERSION=CHARACTER_MODEL_VERSION+'+'+CHARACTER_RECORDS_VERSION;
const revisionPattern=/^[a-f0-9]{64}$/;
const fail=message=>{throw Error(message);};

// Explicit projection: no campaign, NPC, encounter, GM notes, or unknown fields.
export function playerCharacter(character){
  const defaults=characterDefaults(character);
  const clean=Object.fromEntries(keys.map(key=>[key,defaults[key]]));
  if(typeof clean.id!=='string'||! /^[a-zA-Z0-9_-]{1,160}$/.test(clean.id))fail('Karaktären saknar giltig identitet.');
  return parseCharacter(clean,{id:clean.id});
}
export async function characterRevision(character){
  const sheet=playerCharacter(character);
  const canonical=JSON.stringify(keys.map(key=>[key,sheet[key]]));
  return digest(canonical);
}
async function legacyRevision(character){
  const sheet=playerCharacter(character);
  return digest(JSON.stringify(legacyKeys.map(key=>[key,sheet[key]])));
}
async function v2Revision(character){
  const sheet=playerCharacter(character);
  return digest(JSON.stringify(v2Keys.map(key=>[key,sheet[key]])));
}
async function v3Revision(character){const sheet=playerCharacter(character);return digest(JSON.stringify(v3Keys.map(key=>[key,sheet[key]])));}
async function v4Revision(character){const sheet=playerCharacter(character);return digest(JSON.stringify(v4Keys.map(key=>[key,sheet[key]])));}
async function digest(canonical){
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(canonical));
  return [...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,'0')).join('');
}
export async function makeTransfer(character,baseRevision){
  const clean=playerCharacter(character),revision=await characterRevision(clean);
  const value={format:TRANSFER_FORMAT,version:CHARACTER_TRANSFER_VERSION,ruleset:RULESET,revision,baseRevision:baseRevision===undefined?revision:baseRevision,exportedAt:new Date().toISOString(),character:clean};
  if(new TextEncoder().encode(JSON.stringify(value)).length>MAX_TRANSFER_BYTES)fail('Karaktärsfilen är för stor (max 300 kB). Korta ner textfälten.');
  return value;
}
export async function validateTransfer(value){
  if(!value||value.format!==TRANSFER_FORMAT)fail('Det här är inte en karaktärsfil från Äventyrsbordet.');
  if(value.version!==1&&value.version!==2&&value.version!==3&&value.version!==4&&value.version!==CHARACTER_TRANSFER_VERSION)fail('Karaktärsfilens formatversion stöds inte. Uppdatera sidan eller be om en ny export.');
  if(value.ruleset!==RULESET)fail('Karaktärens regelbas stöds inte. Den här versionen använder SRD 5.2.1.');
  if(!revisionPattern.test(value.revision)||!(value.baseRevision===null||revisionPattern.test(value.baseRevision)))fail('Versionsuppgifterna är ogiltiga.');
  const input=value.character;
  if(!input||typeof input!=='object'||Array.isArray(input))fail('Karaktärsdata saknas.');
  const incomingKeys=value.version===1?legacyKeys:value.version===2?v2Keys:value.version===3?v3Keys:value.version===4?v4Keys:keys;
  for(const key of incomingKeys)if(!Object.hasOwn(input,key))fail('Karaktärsfilen är ofullständig: '+key+'.');
  const numericKeys=value.version===1?v1Numbers:value.version===2?v1Numbers:Object.keys(numericFields);
  for(const key of numericKeys)if(typeof input[key]!=='number')fail('Karaktärsfilen innehåller ogiltiga tal.');
  const character=playerCharacter(input);
  const expectedRevision=value.version===1?await legacyRevision(character):value.version===2?await v2Revision(character):value.version===3?await v3Revision(character):value.version===4?await v4Revision(character):await characterRevision(character);
  if(expectedRevision!==value.revision)fail('Karaktärsdata stämmer inte med versionen. Be om en ny export.');
  if(typeof value.exportedAt!=='string'||!Number.isFinite(Date.parse(value.exportedAt)))fail('Exportdatumet är ogiltigt.');
  const revision=await characterRevision(character);
  return {format:TRANSFER_FORMAT,version:CHARACTER_TRANSFER_VERSION,ruleset:RULESET,revision,baseRevision:value.baseRevision,exportedAt:value.exportedAt,character};
}
export async function parseTransferJSON(text){
  if(typeof text!=='string'||new TextEncoder().encode(text).length>MAX_TRANSFER_BYTES)fail('Karaktärsfilen är för stor (max 300 kB).');
  let value;try{value=JSON.parse(text);}catch{fail('Karaktärsfilen kunde inte läsas som JSON.');}
  return validateTransfer(value);
}
async function readLimited(stream){
  const reader=stream.getReader(),chunks=[];let size=0;
  try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>MAX_TRANSFER_BYTES){await reader.cancel();fail('Karaktärsdata är för stora (max 300 kB).');}chunks.push(value);}}
  finally{reader.releaseLock();}
  const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}return bytes;
}
export async function encodeTransfer(value){
  const transfer=await validateTransfer(value),json=JSON.stringify(transfer);
  if(new TextEncoder().encode(json).length>MAX_TRANSFER_BYTES)fail('Karaktärsfilen är för stor (max 300 kB).');
  if(typeof CompressionStream==='undefined')fail('Den här webbläsaren kan inte skapa komprimerade länkar. Använd JSON-filen.');
  const compressed=await readLimited(new Blob([json]).stream().pipeThrough(new CompressionStream('gzip')));
  let binary='';for(const byte of compressed)binary+=String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
export async function decodeTransfer(fragment){
  if(typeof fragment!=='string'||fragment.length>MAX_TRANSFER_BYTES*2||! /^[A-Za-z0-9_-]+$/.test(fragment))fail('Karaktärslänken är ogiltig eller för stor. Använd JSON-filen.');
  if(typeof DecompressionStream==='undefined')fail('Den här webbläsaren kan inte läsa komprimerade länkar. Be om JSON-filen.');
  let bytes;try{bytes=Uint8Array.from(atob(fragment.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));}catch{fail('Karaktärslänken är skadad. Be om en ny länk eller JSON-fil.');}
  let decoded;try{decoded=await readLimited(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')));}catch{fail('Karaktärslänken kunde inte packas upp eller är för stor. Använd JSON-filen.');}
  return parseTransferJSON(new TextDecoder('utf-8',{fatal:true}).decode(decoded));
}
export async function transferLink(value,portalURL){
  const url=new URL(portalURL);url.hash='character='+await encodeTransfer(value);
  const link=url.href;return {link,tooLong:link.length>MAX_LINK_LENGTH};
}
export async function importStatus(incoming,current){
  if(!current)return 'new';
  const revision=await characterRevision(current);
  if(incoming.revision===revision)return 'same';
  if(incoming.baseRevision===revision)return 'update';
  if(!current.attackEntries?.length&&incoming.baseRevision===await legacyRevision(current))return 'update';
  if(incoming.baseRevision===await v2Revision(current))return 'update';
  return 'conflict';
}
export function characterDifferences(incoming,current){
  const left=current?playerCharacter(current):null,right=playerCharacter(incoming);
  return keys.filter(key=>key!=='id'&&(!left||JSON.stringify(left[key])!==JSON.stringify(right[key]))).map(key=>({key,before:left?.[key]??'',after:right[key]}));
}
