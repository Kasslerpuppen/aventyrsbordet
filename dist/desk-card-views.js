// Desk instances reference character records; they never own inventory or spells.
export const DESK_CARD_VIEWS_VERSION=1;
export function normalizeDeskViews(layout={}){
 const raw=layout.cardViews;
 if(raw!=null&&raw.version!==DESK_CARD_VIEWS_VERSION)throw Error('Kortvyns sparformat stöds inte.');
 return {version:DESK_CARD_VIEWS_VERSION,entries:(raw?.entries??[]).filter(view=>view&&typeof view.id==='string'&&typeof view.characterId==='string'&&['Inventory','Spell'].includes(view.type)).map(view=>({...view,itemIds:Array.isArray(view.itemIds)?[...new Set(view.itemIds.filter(id=>typeof id==='string'))]:null}))};
}
export function createDeskView(characterId,type,id){
 if(!characterId||!['Inventory','Spell'].includes(type))throw Error('Välj rollperson och korttyp.');
 return {id,characterId,type,name:type==='Inventory'?'Inventarie':'Magi',itemIds:null,spellCardId:''};
}
export function projectDeskViews(cards,layout,characterId){
 const inventory=cards.find(card=>card.type==='Inventory'),spells=cards.filter(card=>card.type==='Spell');
 return normalizeDeskViews(layout).entries.filter(view=>view.characterId===characterId).map(view=>{
  if(view.type==='Inventory'){
   const entries=(inventory?.entries??[]).filter(item=>view.itemIds===null||view.itemIds.includes(item.id));
   return {id:view.id,type:view.type,name:view.name||'Inventarie',playerCard:true,deskView:true,entries,summary:`${entries.length} poster`};
  }
  const spell=spells.find(card=>card.id===view.spellCardId);
  return {...spell,id:view.id,type:'Spell',name:spell?.name??view.name??'Magi',playerCard:true,deskView:true,record:spell?.record??{},summary:spell?.summary??'Välj en besvärjelse.'};
 });
}
export function inventoryGroupKey(characterId,cardId){return `avbord-inventory-card-group-v1-${characterId}-${cardId}`;}
