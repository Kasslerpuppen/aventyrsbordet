import {normalizeRecords} from './character-records.js';

export const SHARE_VERSION='aventyrsbordet.gift.v1';
export const currencies=['cp','sp','ep','gp','pp'];
const fields=['name','category','quantity','weight','notes','catalogItemId','equipmentSlot','weaponId','weaponModifier','weaponMagic','weaponArtworkKey','weaponImage','requiresAttunement','baseArmorId','choiceDamageType','effects','source','sourceVersion'];
const invalid=()=>{throw Error('Ogiltig överföring eller okänd version.');};
export function coinsOf(input){
 const coins={};
 for(const key of currencies){
  const n=input?.[key]??0;
  if(!Number.isInteger(n)||n<0||n>999999999)throw Error('Ange giltiga heltal i börsen.');
  if(n)coins[key]=n;
 }
 return coins;
}
export function gift(data,id=crypto.randomUUID()){
 if(!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(id)||!!data.item===!!data.coins)invalid();
 const base={version:SHARE_VERSION,id};
 if(data.coins){
  if(Object.keys(data.coins).some(k=>!currencies.includes(k)))invalid();
  const coins=coinsOf(data.coins);
  if(!Object.keys(coins).length)throw Error('Ange minst ett mynt.');
  return {...base,coins};
 }
 const raw=data.item;
 if(['category','notes','weaponId','weaponArtworkKey','equipmentSlot','baseArmorId','choiceDamageType'].some(k=>raw[k]!=null&&typeof raw[k]!=='string'))invalid();
 if(raw.weaponModifier!=null&&(!Number.isInteger(raw.weaponModifier)||Math.abs(raw.weaponModifier)>3))invalid();
 if(!Number.isInteger(raw.quantity)||raw.quantity<1||typeof raw.name!=='string')invalid();
 const selected=Object.fromEntries(fields.filter(k=>Object.hasOwn(raw,k)).map(k=>[k,raw[k]]));
 for(const k of ['catalogItemId','sourceVersion','source'])if(k in selected&&(typeof selected[k]!=='string'||selected[k].length>500))invalid();
 const [item]=normalizeRecords('equipment',[{...selected,id:'gift'}]);
 if(raw.weaponId&&!item.weaponId)invalid();
 if(item.weaponImage){
  const {contract,version,width,height,dataUrl}=item.weaponImage;
  item.weaponImage={contract,version,width,height,dataUrl};
 }
 delete item.id;
 return {...base,item};
}
export function linkFor(value,location){
 const bytes=new TextEncoder().encode(JSON.stringify(value));
 if(bytes.length>200000)throw Error('För stor överföring. Prova en mindre bild.');
 const token=btoa(Array.from(bytes,b=>String.fromCharCode(b)).join('')).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
 const base=location.protocol==='file:'?'':location.origin+location.pathname;
 return base+'?view=player#gift='+token;
}
export function parseGift(text){
 const token=text.trim().match(/#gift=([\w-]{1,270000})$/)?.[1];
 if(!token)invalid();
 let value;
 try{value=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(token.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))));}catch{invalid();}
 if(value?.version!==SHARE_VERSION||typeof value.id!=='string')invalid();
 return gift(value,value.id);
}
