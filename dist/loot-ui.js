import {dialog,escapeHTML as esc,sheetField,sheetPair} from './character-ui.js';
import {generateLoot,generateQuest,quests,difficulty,levels} from './loot-generator.js';
import {gift,parseGift,currencies,coinsOf} from './loot-transfer.js';
import {emptyDesk,debit,receive,sentCard} from './loot-model.js';
import {weapons} from './weapon-catalog.js';
import {ITEM_EFFECT_TYPES} from './character-items.js';

function lootDialog(title,body){const value=dialog(title,body);value.el.classList.add('loot-dialog');return value;}
const labels=['Koppar','Silver','Elektrum','Guld','Platina'];
const warning='Ingen serversynk. Alla som har länken kan lösa in den på sin enhet. Radering återkallar inte länken och ger inget tillbaka.';
const number=(label,key,n,min=0,max=999999999)=>sheetField(label,key,n,'type="number" min="'+min+'" max="'+max+'" required');
const coinFields=(coins={},balance)=>'<div class="loot-coins">'+currencies.map((k,i)=>number(labels[i]+(balance?' ('+balance[k]+' kvar)':''),k,coins[k]||0,0,balance?.[k]??999999999)).join('')+'</div>';
const readCoins=el=>coinsOf(Object.fromEntries(currencies.map(k=>[k,el.querySelector('[name="'+k+'"]').valueAsNumber])));
const description=({item,coins})=>item?[item.quantity+' × '+item.name,item.weaponMagic?'Magiskt':'',item.weaponModifier?(item.weaponModifier>0?'+':'')+item.weaponModifier:''].filter(Boolean).join(' · '):
 currencies.map((k,i)=>coins[k]?coins[k]+' '+labels[i].toLowerCase():'').filter(Boolean).join(' · ');
function details(value){
 const i=value.item;
 return '<h3>'+esc(description(value))+'</h3>'+(i?'<p>'+esc([i.category,i.weight+' lb',i.notes,i.requiresAttunement?'Kräver attunering':'',...i.effects.map(e=>[ITEM_EFFECT_TYPES.find(t=>t[0]===e.type)?.[1],e.ability,e.value,e.damageType].join(' '))].filter(Boolean).join(' · '))+'</p>':'');
}
function action(d,label,fn,style='primary'){
 const b=document.createElement('button');b.type='button';b.className=style;b.textContent=label;
 b.onclick=async()=>{b.disabled=true;try{await fn();}catch(e){d.error(e.message);}finally{b.disabled=false;}};
 d.el.querySelector('.character-dialog-body').append(b);
 return b;
}
function openOneTimeGift(value,returnToCrate){
 const giftValue=gift(value),card=sentCard(giftValue,location),d=lootDialog('Delningslänk',details(giftValue)+'<p>Ingen kista sparas på skrivbordet. Länken kan lösas in en gång lokalt.</p>');
 const label=document.createElement('label'),area=document.createElement('textarea');label.textContent='Delningslänk';area.readOnly=true;area.value=card.link;label.append(area);d.el.querySelector('[data-error]').before(label);
 action(d,'Kopiera länk',async()=>{area.select();try{await navigator.clipboard.writeText(card.link);d.error('Länken kopierades.');}catch{d.error('Kopiera den markerade länken manuellt.');}});
 if(returnToCrate)action(d,'Tillbaka till kistan',()=>{d.close();returnToCrate();},'secondary');
}
function openOneTimeCrate(entries){
 const d=lootDialog('Lootkista öppnad','<p>Korten är tillfälliga. Välj ett kort om du vill skapa en delningslänk.</p>'),list=document.createElement('section');list.className='loot-crate-panel';
 for(const card of entries){const row=document.createElement('div'),summary=document.createElement('span'),share=button('Skapa delningslänk',()=>{d.close();openOneTimeGift(card.value,()=>openOneTimeCrate(entries))},'secondary');summary.textContent=description(card.value);row.append(summary,share);list.append(row);}
 d.el.querySelector('[data-error]').before(list);
}
function chest(scope,options={},existingCrateId=null,io){
 const d=lootDialog('Lootkista','<label>Belöning<select name="reward"><option value="">Stridsbyte</option><optgroup label="Avslutat uppdrag">'+quests.map((q,i)=>'<option value="'+i+'">'+q.name+'</option>').join('')+'</optgroup></select></label><div data-battle>'+sheetPair('<label>CR per motståndare<select name="cr">'+[0,.125,.25,.5,...Array.from({length:30},(_,i)=>i+1)].map(n=>'<option value="'+n+'" '+(n===(options.cr??1)?'selected':'')+'>'+(n&&n<1?'1/'+1/n:n)+'</option>').join('')+'</select></label>',number('Antal motståndare','count',options.count||2,1,999))+
 '</div><label>Arketyp<select name="profile"></select></label><div data-content></div>');
 const find=s=>d.el.querySelector(s),profile=find('[name=profile]'),content=find('[data-content]');
 d.el.classList.add('loot-chest');
 const reward=find('[name=reward]');
 const cr=()=>+find('[name=cr]').value,count=()=>find('[name=count]').valueAsNumber;
 const rows=new Map();
 function add(item){
  const row=document.createElement('div');
  row.innerHTML=sheetPair(sheetField('Föremål','name',item.name,'maxlength="200"'),number('Antal','quantity',item.quantity,1,999999))+
   (item.weaponId?sheetPair(number('Modifierare','modifier',item.weaponModifier,-3,3),'<label class="check-row"><input type="checkbox" '+(item.weaponMagic?'checked':'')+'> Magiskt</label>'):'')+
   '<button type="button" class="secondary">Ta bort</button>';
  row.querySelector('button').onclick=()=>{rows.delete(row);row.remove();};
  rows.set(row,item);find('[data-items]').append(row);
 }
 function roll(reset){
  content.replaceChildren();rows.clear();d.error('');
  const quest=quests[reward.value];
  find('[data-battle]').hidden=!!quest;
  const level=quest??levels[difficulty(cr(),count())];
  if(reset)profile.innerHTML='<option value="">Slumpa · '+level.name+'</option>'+level.profiles.map((entry,i)=>'<option value="'+i+'">'+esc(entry.name)+'</option>').join('');
  const result=quest?generateQuest(+reward.value,profile.value||null):generateLoot(cr(),count(),profile.value||null);
  content.innerHTML='<h3>'+level.name+' · '+result.name+'</h3><div data-items></div><label>Lägg till<select data-add><option value="">Välj föremål…</option><option value="custom">Eget föremål</option>'+weapons.map(w=>'<option value="'+w.id+'">'+esc(w.name)+'</option>').join('')+'</select></label><h3>Pengakort</h3>'+coinFields(result.coins);
  result.items.forEach(add);
  find('[data-add]').onchange=e=>{
   const w=weapons.find(w=>w.id===e.target.value);
   if(e.target.value)add({name:w?.name||'',quantity:1,weaponId:w?.id,weaponModifier:0,weight:parseInt(w?.weight)||0,notes:w?w.damage+' · '+w.damageType:''});
   e.target.value='';
  };
 }
 for(const input of d.el.querySelectorAll('select,input'))input.onchange=()=>{try{roll(input!==profile);}catch(e){d.error(e.message);}};
 roll(true);
 content.before(action(d,'Slumpa om',()=>roll(false),'secondary'));
 const makeEntries=()=>{
  if(!reward.value)difficulty(cr(),count());
  const values=Array.from(rows,([row,item])=>{
   const field=k=>row.querySelector('[name='+k+']');
   const modifier=field('modifier')?.valueAsNumber??0;
   if(!Number.isInteger(modifier)||Math.abs(modifier)>3)throw Error('Välj modifierare −3 till +3.');
   return gift({item:{...item,name:field('name').value,quantity:field('quantity').valueAsNumber,weaponModifier:modifier,weaponMagic:!!row.querySelector('[type=checkbox]')?.checked}});
  });
  const coins=readCoins(d.el);if(Object.keys(coins).length)values.push(gift({coins}));
  if(!values.length)throw Error('Lägg till föremål eller mynt.');
  return values.map(value=>({id:'loot-'+crypto.randomUUID(),value}));
 };
 action(d,'Spara på skrivbordet',()=>{
  const entries=makeEntries();
  if(scope){
   const desk=io.load(),crates=[...(desk.crates??[])];
   if(existingCrateId){const crate=crates.find(x=>x.id===existingCrateId);if(!crate)throw Error('Lootkistan finns inte längre.');crate.cards.push(...entries);io.write({...desk,crates});}
   else{const crate={id:'crate-'+crypto.randomUUID(),name:'Lootkista',sourceCombatId:options.combatId??null,cards:entries};io.write({...desk,crates:[...crates,crate]});}
  }else io.write({...io.load(),cards:[...io.load().cards,...entries]});
  d.close();
 });
 action(d,'Öppna kista',()=>{openOneTimeCrate(makeEntries());d.close();},'secondary');
}

export function lootUI({store,current,save,otherKey,refresh}){
 const gmKey=scope=>'avbord-loot-v1-'+scope;
 const load=scope=>scope?JSON.parse(localStorage.getItem(gmKey(scope))||'null')??emptyDesk():store.loot;
 function write(scope,desk){
  if(scope)localStorage.setItem(gmKey(scope),JSON.stringify(desk));
  else store.commit(store.records,current().id,desk);
  refresh();
 }
 function place(scope,cards){
  const desk=load(scope);
  write(scope,{...desk,cards:[...desk.cards,...cards]});
 }
 function remove(scope,card,containerId=null){
  const desk=load(scope);
  if(containerId){
   const crates=[...(desk.crates??[])],crate=crates.find(x=>x.id===containerId);
   if(!crate)throw Error('Lootkistan finns inte längre.');
   crate.cards=crate.cards.filter(c=>c.id!==card.id);write(scope,{...desk,crates});
  }else write(scope,{...desk,cards:desk.cards.filter(c=>c.id!==card.id)});
 }
 function send(request,card){
  const source=current(),{character,value}=debit(source,request);
  const d=lootDialog('Bekräfta överföring',details(value)+'<p>Dras från '+esc(source.name)+' när du skapar länken.</p><p>'+warning+'</p>');
  action(d,'Skicka och dra av',async()=>{
   if(source!==current())throw Error('Rollpersonen har ändrats. Granska igen.');
   const desk=store.loot,sent={...sentCard(value,location,card?.id),owner:source.id};
   const cards=card?desk.cards.map(c=>c.id===card.id?sent:c):[...desk.cards,sent];
   if(!cards.includes(sent))throw Error('Lägg fram föremålet igen.');
   await save(character,{...desk,cards});d.close();open(null,sent,value);
  });
 }
 function choose(){
  const c=current(),items=c.equipmentEntries.filter(i=>i.quantity>0);
  const d=lootDialog('Lägg fram föremål',items.length?'<label>Ur inventariet<select>'+items.map((i,n)=>'<option value="'+n+'">'+esc(description({item:i}))+'</option>').join('')+'</select></label><p>Antalet följer inventariet. Välj hur många du vill skicka på kortet.</p>':'<p>Inventariet är tomt.</p>');
  if(items.length)action(d,'Lägg fram',()=>{
   const itemId=items[d.el.querySelector('select').value].id;
   if(store.loot.cards.some(i=>i.owner===c.id&&i.itemId===itemId))throw Error('Kortet ligger redan framme.');
   place(null,[{id:'loot-'+crypto.randomUUID(),owner:c.id,itemId}]);d.close();
  });
 }
 function money(){
  const d=lootDialog('Skicka pengar',coinFields({},current()));
  action(d,'Granska',()=>{send({coins:readCoins(d.el)});d.close();});
 }
 function review(text){
  const value=parseGift(text),c=current();
  const used=()=>store.loot.received.includes(value.id)||JSON.parse(localStorage.getItem(otherKey)||'null')?.loot?.received?.includes(value.id);
  const d=lootDialog('Granska överföring',details(value)+'<p>Ingen serversynk. Länken kan lösas in en gång i den här webbläsaren. Ta bara emot från någon du litar på.</p>');
  if(!c){
   const area=document.createElement('textarea');area.value=text;area.readOnly=true;
   d.el.querySelector('[data-error]').before(area);
   d.error('Kopiera länken här. Öppna en rollperson och klistra in den under Ta emot.');return;
  }
  if(used()){d.error('Länken har redan lösts in här.');return;}
  const accept=async()=>{
   if(c!==current()||used())throw Error('Granska länken igen.');
   const {character,desk}=receive(c,store.loot,value);
   await save(character,desk);d.close();
  };
  action(d,'Ta emot till '+c.name,()=>navigator.locks?navigator.locks.request('gift-'+value.id,accept):accept());
 }
 function paste(){
  const d=lootDialog('Ta emot','<label>Klistra in delningslänken<textarea></textarea></label>');
  action(d,'Granska',()=>{review(d.el.querySelector('textarea').value);d.close();});
 }
 function open(scope,card,value,containerId=null){
  const d=dialog(card.link?'Skickat':value.item?'Föremål':'Pengakort',details(value));
  if(card.link){
   const label=document.createElement('label'),area=document.createElement('textarea');
   label.textContent='Delningslänk';area.readOnly=true;area.value=card.link;label.append(area);
   d.el.querySelector('[data-error]').before(label);
   label.insertAdjacentHTML('afterend','<p>'+warning+(location.protocol==='file:'?' I HTML-filen klistrar mottagaren in länken under Ta emot.':'')+'</p>');
   action(d,'Kopiera länk',async()=>{area.select();try{await navigator.clipboard.writeText(card.link);d.error('Länken kopierades.');}catch{d.error('Kopiera den markerade länken manuellt.');}});
   if(containerId)action(d,'Tillbaka till kistan',()=>{d.close();window.abShowLootCrate?.(scope,containerId,true);},'secondary');
  }else if(scope){
   d.el.querySelector('[data-error]').insertAdjacentHTML('beforebegin','<p>'+warning+'</p>');
   action(d,'Bekräfta och skapa länk',()=>{
    const sent=sentCard(value,location,card.id);
    const desk=load(scope);
    if(containerId){
     const crates=[...(desk.crates??[])],crate=crates.find(x=>x.id===containerId),index=crate?.cards.findIndex(c=>c.id===card.id)??-1;
     if(index<0||crate.cards[index].link)throw Error('Kortet finns inte längre i lootkistan.');
     crate.cards[index]=sent;write(scope,{...desk,crates});
    }else{
     const index=desk.cards.findIndex(c=>c.id===card.id);
     if(index<0||desk.cards[index].link)throw Error('Kortet är inte längre tillgängligt.');
     const cards=[...desk.cards];cards[index]=sent;write(scope,{...desk,cards});
    }
    d.close();if(containerId)window.abShowLootCrate?.(scope,containerId,true);open(scope,sent,value,containerId);
   });
  }else{
   d.el.querySelector('[data-error]').insertAdjacentHTML('beforebegin',number('Antal att skicka','amount',1,1,value.item.quantity));
   action(d,'Granska överföring',()=>{send({itemId:card.itemId,quantity:d.el.querySelector('input').valueAsNumber},card);d.close();});
  }
  action(d,card.itemId?'Ta bort från bordet':'Radera kort',()=>{remove(scope,card,containerId);d.close();if(containerId)window.abShowLootCrate?.(scope,containerId,true);},'secondary');
 }
 function cards(scope){
  const desk=load(scope),crates=scope?(desk.crates??[]).map(crate=>({id:crate.id,type:'Lootkista',lootCrate:true,name:crate.name||'Lootkista',summary:crate.cards.length+' föremåls- och pengakort'+(crate.sourceCombatId?' · från avslutad strid':''),view:()=>window.abShowLootCrate?.(scope,crate.id)})):[];
  return [...crates,...desk.cards.flatMap(card=>{
   if(!scope&&card.owner!==current()?.id)return [];
   const item=card.itemId&&current().equipmentEntries.find(i=>i.id===card.itemId);
   if(card.itemId&&!item?.quantity)return [];
   const value=card.value??{item};
   return [{id:card.id,loot:true,type:card.link?'Skickat':value.item?'Föremål':'Pengakort',name:description(value),
    summary:card.link?'Delningslänk · ingen serversynk':value.item?.notes||'',attack:value.item,
    view:()=>open(scope,card,value)}];
  })];
 }
 function deleteCrate(scope,id){const desk=load(scope),crates=(desk.crates??[]).filter(crate=>crate.id!==id);write(scope,{...desk,crates});}
 function renderCrate(scope,id,host){
  const crate=(load(scope).crates??[]).find(x=>x.id===id);if(!crate)return;
  const section=document.createElement('section');section.className='loot-crate-panel';
  const heading=document.createElement('h3');heading.textContent='Innehåll';section.append(heading);
  for(const card of crate.cards){const row=document.createElement('div'),summary=document.createElement('span'),openCard=button(card.link?'Visa länk':card.value.item?'Föremål':'Pengakort',()=>open(scope,card,card.value,id),'secondary');summary.textContent=description(card.value);row.append(summary,openCard);section.append(row);}
  if(!crate.cards.length){const empty=document.createElement('p');empty.textContent='Kistan är tom.';section.append(empty);}
  const io={load:()=>load(scope),write:desk=>write(scope,desk)};
  host.append(section,button('＋ Lägg till fler kort',()=>chest(scope,{},id,io),'primary'),button('Radera lootkista',()=>{deleteCrate(scope,id);host.closest('.desk-detail')?.classList.remove('open');refresh();},'danger'));
 }
 return {cards,choose,money,paste,chest:(scope,options={})=>chest(scope,options,null,{load:()=>load(scope),write:desk=>write(scope,desk)}),review,renderCrate,deleteCrate};
}
