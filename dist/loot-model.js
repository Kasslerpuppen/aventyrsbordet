import {gift,linkFor} from './loot-transfer.js';
export const LOOT_DESK_VERSION='loot-desk-v1';
export const emptyDesk=()=>({version:LOOT_DESK_VERSION,cards:[],crates:[],received:[]});
export function debit(character,request){
 const c=structuredClone(character);
 let value;
 if(request.itemId){
  const item=c.equipmentEntries.find(i=>i.id===request.itemId);
  if(!item||request.quantity>item.quantity)throw Error('Det finns inte så många kvar.');
  value=gift({item:{...item,quantity:request.quantity}});
  item.quantity-=request.quantity;
  if(!item.quantity)c.equipmentEntries=c.equipmentEntries.filter(i=>i!==item);
 }else{
  value=gift({coins:request.coins});
  for(const [key,n] of Object.entries(value.coins)){
   if(!(c[key]>=n))throw Error('Det finns inte tillräckligt i börsen.');
   c[key]-=n;
  }
 }
 return {character:c,value};
}
export function receive(character,desk,value){
 if(desk.received.includes(value.id))throw Error('Länken har redan lösts in här.');
 const c=structuredClone(character),{item,coins}=gift(value,value.id);
 if(item){
  if(c.equipmentEntries.length>=250)throw Error('Inventariet är fullt.');
  c.equipmentEntries.push({...item,id:crypto.randomUUID()});
 }else for(const [key,n] of Object.entries(coins)){
  c[key]+=n;
  if(!Number.isSafeInteger(c[key])||c[key]>999999999)throw Error('Beloppet ryms inte i börsen.');
 }
 return {character:c,desk:{...desk,received:[...desk.received,value.id]}};
}
export function sentCard(value,location,id='loot-'+crypto.randomUUID()){
 return {id,value,link:linkFor(value,location)};
}
