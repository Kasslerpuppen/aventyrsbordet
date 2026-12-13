import {weapons} from './weapon-catalog.js';

export const LOOT_VERSION='aventyrsbordet.loot.v1';
const goods={
 food:['Ranson','Torkad frukt','Ostbit','Brödlimpa','Saltat kött','Torkade bönor','Havrekaka','Vattenflaska'],
 field:['Rep (10 m)','Fackla','Oljeflaska','Krita','Vaxljus','Flinta och stål','Filt','Liten säck','Tennkopp','Tom glasflaska','Träsked','Läderrem'],
 tools:['Bryne','Hammare','Spikpåse','Fiskekrok','Träkil','Tändstål','Synål och tråd','Liten spegel','Snöre','Kam','Lappat tyg','Träpipa','Kortlek','Tvål','Liten träskål'],
 medicine:['Förband','Läkedryck','Motgift','Läkande salva','Örtpaket','Lugnande te'],
 valuables:['Ädelsten','Brosch','Silverring','Sigillring','Bägare','Handelsvikt'],
 curios:['Brev med sigill','Benbricka','Graverad knapp','Slät sten','Spelkort','Liten figur','Färgat glas','Trasig medaljong']
};
const profile=(name,kind,extras=[])=>({name,kind,extras});
export const levels=[
 {name:'Enkel',profiles:[profile('Vägkost','food'),profile('Lägerfynd','field'),profile('Trasig packning','tools'),profile('Fältapotek','medicine'),profile('Kopparskrin','coins'),profile('Säck med småfynd','curios')]},
 {name:'Krävande',profiles:[profile('Vaktpost','field',['food']),profile('Kurirväska','tools',['curios']),profile('Jaktlag','food',['field']),profile('Fältapotek','medicine',['food']),profile('Kvarlämnat läger','tools',['medicine']),profile('Köpmannapung','coins',['valuables'])]},
 {name:'Svår',profiles:[profile('Kaptenens byte','weapons',['valuables']),profile('Vapenförråd','weapons',['tools']),profile('Relikgömma','valuables',['medicine']),profile('Stridskista','weapons',['field']),profile('Resenärens packning','medicine',['tools']),profile('Låst kassaskrin','coins',['valuables'])]},
 {name:'Farlig',profiles:[profile('Livgardets utrustning','weapons',['medicine','valuables']),profile('Runvalv','magic',['valuables']),profile('Krigsbyte','weapons',['coins']),profile('Fältsjukhus','medicine',['valuables']),profile('Skattkammare','valuables',['coins']),profile('Övergiven vapenvagn','weapons',['tools'])]}
];
export const quests=[
 {name:'Mindre uppdrag',gold:5,profiles:[profile('Byrådets tack','food',['curios']),profile('Köpmannens arvode','coins',['field']),profile('Apotekarens gåva','medicine',['tools']),profile('Jägarens byte','weapons',['food']),profile('Skrivarens tack','curios',['coins']),profile('Reseersättning','coins',['food'])]},
 {name:'Medelstort uppdrag',gold:25,profiles:[profile('Skråets premie','tools',['valuables']),profile('Vaktens belöning','weapons',['medicine']),profile('Kurirens lön','coins',['field']),profile('Läkarens tack','medicine',['valuables']),profile('Följeslagarens andel','weapons',['coins']),profile('Handlarens gåva','valuables',['tools'])]},
 {name:'Större uppdrag',gold:100,profiles:[profile('Hovets ynnest','magic',['valuables']),profile('Gilleskassan','coins',['valuables']),profile('Riddarordens tack','weapons',['medicine']),profile('Äventyrarens andel','weapons',['coins']),profile('Tempelskatt','valuables',['medicine']),profile('Furstens belöning','magic',['coins'])]}
];
export function difficulty(cr,count){
 if(!Number.isFinite(cr)||cr<0||cr>30||!Number.isInteger(count)||count<1||count>999)throw Error('Ange CR 0–30 och 1–999 motståndare.');
 const score=(cr+0.25)*count;
 return score<2?0:score<6?1:score<15?2:3;
}
export function generateLoot(cr,count,profileIndex=null,random=Math.random){
 const tier=difficulty(cr,count),roll=n=>Math.floor(random()*n);
 const coinFactor=Math.max(1,count),coins={cp:coinFactor+roll(20),sp:tier?roll(5+tier*8):0,ep:tier>=2&&roll(4)===0?1+roll(4):0,gp:tier>=2?roll(2+tier*4):0,pp:tier===3&&roll(5)===0?1:0};
 return build(levels[tier],tier,profileIndex,coins,Math.floor(Math.sqrt(count-1)),roll);
}
export function generateQuest(index,profileIndex=null,random=Math.random){
 const quest=quests[index],roll=n=>Math.floor(random()*n);
 if(!quest)throw Error('Välj uppdragets storlek.');
 const factor=index+1,coins={cp:roll(20),sp:factor*2+roll(10),gp:quest.gold+roll(quest.gold+1),ep:index===2&&roll(3)===0?1:0,pp:index===2&&roll(4)===0?1:0};
 return build(quest,index+1,profileIndex,coins,index,roll);
}
function fromPool(kind,roll,tier){
 if(kind==='coins')return null;
 if(kind==='weapons'||kind==='magic'){
  const weapon=weapons[roll(weapons.length)],magic=kind==='magic'||tier>=2&&roll(tier===2?7:4)===0;
  return {name:weapon.name,category:'Utrustning',quantity:1,weaponId:weapon.id,weight:parseInt(weapon.weight)||0,notes:weapon.damage+' · '+weapon.damageType,weaponMagic:magic,weaponModifier:magic?1+roll(Math.max(1,tier-1)):0};
 }
 const category={food:'Mat',field:'Utrustning',tools:'Verktyg',medicine:'Drycker',valuables:'Övrigt',curios:'Övrigt'}[kind],pool=goods[kind];
 return {name:pool[roll(pool.length)],category,quantity:kind==='valuables'||kind==='curios'?1:1+roll(tier<2?3:2)};
}
function build(level,tier,profileIndex,coins,bonus,roll){
 const recipe=level.profiles[profileIndex??roll(level.profiles.length)];if(!recipe)throw Error('Välj en lootarketyp.');
 const kinds=[recipe.kind,...recipe.extras],items=[];
 for(const kind of kinds){
  const entry=fromPool(kind,roll,tier);if(entry)items.push(entry);
 }
 const extraChance=[25,40,58,72][tier];
 if(roll(100)<extraChance){
  const pool=tier===0?['food','field','tools','medicine','curios']:tier===1?['food','field','tools','medicine','weapons','curios']:['weapons','medicine','valuables','tools','magic'];
  const entry=fromPool(pool[roll(pool.length)],roll,tier);if(entry)items.push(entry);
 }
 if(!items.length&&Object.values(coins).every(n=>!n))coins.cp=1+roll(12);
 return {version:LOOT_VERSION,tier,level:level.name,name:recipe.name,items:items.map(item=>({...item,quantity:item.quantity+(item.category==='Mat'?bonus:0)})),coins:Object.fromEntries(Object.entries(coins).filter(([,n])=>n>0))};
}
