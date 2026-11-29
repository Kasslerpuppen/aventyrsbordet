import {itemRules} from './item-rules.js';
export const itemSource='https://www.dndbeyond.com/sources/dnd/br-2024/magic-items-a-z';
export const equipmentSource='https://www.dndbeyond.com/sources/dnd/br-2024/equipment';
export const itemEdition='D&D 5e · SRD 5.2.1 (2024)';
export const rarities=['Common','Uncommon','Rare','Very Rare','Legendary'];
export const rarityLabels={Common:'Vanlig · Common',Uncommon:'Ovanlig · Uncommon',Rare:'Sällsynt · Rare','Very Rare':'Mycket sällsynt · Very Rare',Legendary:'Legendarisk · Legendary'};
const weapon=(name,damage,melee,simple=false)=>Object.freeze({id:name.toLowerCase().replaceAll(' ','-'),name,damage,melee,simple,source:equipmentSource});
export const weapons=[
  weapon('Club','1d4 Bludgeoning',true,true),weapon('Dagger','1d4 Piercing',true,true),weapon('Greatclub','1d8 Bludgeoning',true,true),weapon('Handaxe','1d6 Slashing',true,true),weapon('Javelin','1d6 Piercing',true,true),weapon('Light Hammer','1d4 Bludgeoning',true,true),weapon('Mace','1d6 Bludgeoning',true,true),weapon('Quarterstaff','1d6 Bludgeoning',true,true),weapon('Sickle','1d4 Slashing',true,true),weapon('Spear','1d6 Piercing',true,true),
  weapon('Dart','1d4 Piercing',false,true),weapon('Light Crossbow','1d8 Piercing',false,true),weapon('Shortbow','1d6 Piercing',false,true),weapon('Sling','1d4 Bludgeoning',false,true),
  weapon('Battleaxe','1d8 Slashing',true),weapon('Flail','1d8 Bludgeoning',true),weapon('Glaive','1d10 Slashing',true),weapon('Greataxe','1d12 Slashing',true),weapon('Greatsword','2d6 Slashing',true),weapon('Halberd','1d10 Slashing',true),weapon('Lance','1d10 Piercing',true),weapon('Longsword','1d8 Slashing',true),weapon('Maul','2d6 Bludgeoning',true),weapon('Morningstar','1d8 Piercing',true),weapon('Pike','1d10 Piercing',true),weapon('Rapier','1d8 Piercing',true),weapon('Scimitar','1d6 Slashing',true),weapon('Shortsword','1d6 Piercing',true),weapon('Trident','1d8 Piercing',true),weapon('Warhammer','1d8 Bludgeoning',true),weapon('War Pick','1d8 Piercing',true),weapon('Whip','1d4 Slashing',true),
  weapon('Blowgun','1 Piercing',false),weapon('Hand Crossbow','1d6 Piercing',false),weapon('Heavy Crossbow','1d10 Piercing',false),weapon('Longbow','1d8 Piercing',false),weapon('Musket','1d12 Piercing',false),weapon('Pistol','1d10 Piercing',false)
];
const summaries={
  'flame-tongue':'Ett kommandord tänder vapnet; lågorna ger extra eldskada.',
  'frost-brand':'Vapnet ger extra köldskada och skydd mot eld.',
  'dancing-sword':'Vapnet kan sväva och angripa på bärarens kommando.',
  'dagger-of-venom':'En magisk dolk med en aktiverbar giftbeläggning.',
  'dragon-slayer':'En magisk vapenprofil med särskild verkan mot drakar.',
  'giant-slayer':'En magisk vapenprofil med särskild verkan mot jättar.',
  'javelin-of-lightning':'Ett kastspjut som kan ge blixtskada och utlösa en blixtlinje.',
  'mace-of-disruption':'En stridsklubba med särskild verkan mot fiender av typen Fiend och Undead.',
  'mace-of-smiting':'En stridsklubba med särskild verkan mot konstruktioner.',
  'sun-blade':'Ett svärdsfäste som kan frambringa en klinga av strålande ljus.',
  'sword-of-life-stealing':'Vapnet kan ge extra nekrotisk skada och tillfälliga träffpoäng.',
  'sword-of-wounding':'Vapnet tillfogar särskilt svårläkta sår enligt sin 5e-profil.',
  'vicious-weapon':'Vapnet ger extra skada av sin vanliga skadetyp.',
  'vorpal-sword':'En legendarisk vapenprofil med särskilda regler för ett naturligt 20.',
  'bag-of-holding':'Förvarar en stor last i ett extradimensionellt utrymme.',
  'boots-of-elvenkind':'Tysta steg och hjälp att röra sig obemärkt.',
  'boots-of-speed':'Kan aktiveras för ökad rörelsehastighet.',
  'cloak-of-elvenkind':'Gör bäraren svårare att upptäcka och bättre på att smyga.',
  'cloak-of-protection':'Ger +1 till AC och räddningsslag.',
  'decanter-of-endless-water':'Frambringar färskt eller salt vatten med olika kommandon.',
  'eversmoking-bottle':'Fyller omgivningen med tät rök när den öppnas.',
  'eyes-of-the-eagle':'Linser som hjälper bäraren att upptäcka detaljer.',
  'gauntlets-of-ogre-power':'Höjer bärarens Strength till 19 om värdet annars är lägre.',
  'goggles-of-night':'Ger eller förbättrar Darkvision.',
  'immovable-rod':'Kan låsas på sin plats i luften tills knappen trycks igen.',
  'lantern-of-revealing':'Ljus som gör osynliga varelser och föremål synliga.',
  'pearl-of-power':'Låter en besvärjare återfå en förbrukad besvärjelseplats.',
  'ring-of-protection':'Ger +1 till AC och räddningsslag.',
  'ring-of-swimming':'Ger Swim Speed 40 feet.',
  'ring-of-water-walking':'Låter bäraren använda Water Walk på sig själv.',
  'rope-of-climbing':'Ett rep som rör och fäster sig på kommando.',
  'sending-stones':'Ett par sammanhörande stenar för meddelanden med Sending.',
  'sentinel-shield':'Ger fördel på initiativ och Wisdom (Perception) medan skölden hålls.',
  'slippers-of-spider-climbing':'Låter bäraren röra sig längs väggar och tak.',
  'wand-of-magic-missiles':'En laddad stav som kastar Magic Missile.',
  'wand-of-secrets':'Hjälper till att finna hemliga dörrar och fällor.',
  'winged-boots':'Ger tillfällig flygförmåga genom laddningar.',
  'potion-of-climbing':'Ger klätterhastighet och fördel på vissa klättringsslag under en timme.',
  'potion-of-flying':'Ger flyghastighet och förmåga att sväva under en timme.',
  'potion-of-invisibility':'Gör den som dricker osynlig tills varaktigheten eller ett avbrottsvillkor nås.',
  'potion-of-water-breathing':'Låter den som dricker andas under vatten under 24 timmar.',
  'bead-of-nourishment':'Ger näring motsvarande en dags ransoner.',
  'cloak-of-invisibility':'Ger osynlighet genom föremålets laddningar.',
  'cape-of-the-mountebank':'Låter bäraren använda Dimension Door.',
  'folding-boat':'En liten låda som kan vecklas ut till en båt.',
  'portable-hole':'En duk som öppnar ett extradimensionellt förvaringsutrymme.',
  'ring-of-invisibility':'Kan ge bäraren osynlighet.',
  'ring-of-feather-falling':'Bromsar fall och skyddar bäraren mot fallskada.'
};
export const magicItems=itemRules.map(p=>Object.freeze({...p,source:itemSource,edition:itemEdition,summary:summaries[p.id]??(p.id.startsWith('weapon-')?'Bonus till träff- och skadeslag enligt profilens styrka.':'Återställer träffpoäng enligt brygdens styrka.')}));
export const itemProfile=id=>magicItems.find(p=>p.id===id);
export function allowedWeapons(profile){
  if(profile?.category!=='Weapon')return [];
  if(profile.weaponSpec==='Any Simple or Martial')return weapons;
  if(profile.weaponSpec==='Any Melee Weapon')return weapons.filter(w=>w.melee);
  const names=profile.weaponSpec.replace(/,? or /g,', ').split(', ');return weapons.filter(w=>names.includes(w.name));
}
export function eligibleItems({kind='all',rarity='Slumpa',weaponId='Slumpa'}={}){
  if(!['all','weapon','item'].includes(kind)||rarity!=='Slumpa'&&!rarities.includes(rarity)||weaponId!=='Slumpa'&&!weapons.some(w=>w.id===weaponId))throw Error('Välj en giltig föremålstyp, sällsynthet och vapentyp.');
  return magicItems.filter(p=>(kind==='all'||(p.category==='Weapon')===(kind==='weapon'))&&(rarity==='Slumpa'||p.rarity===rarity)&&(kind!=='weapon'||weaponId==='Slumpa'||allowedWeapons(p).some(w=>w.id===weaponId)));
}
const appearances=['En liten trana är inristad vid kanten.','Ägarens initialer är bortfilade och en ny märkning har sytts eller ristats intill.','Ett band i mörkblått och silver markerar föremålet.','Ett enkelt vågmönster löper längs ytan.','En åttkantig stämpel visar tillverkarens märke.','Ytan är välskött men bär många små lagningar.','En stiliserad ekgren pryder föremålet.','Föremålet har omsorgsfullt putsats inför en överlämning.'];
const histories=['Föremålet var betalning för en färd som ingen antecknade slutet på.','Ett inventarienummer knyter det till ett övergivet förråd.','En gåvotext nämner två familjer som fortfarande tvistar om äganderätten.','En tidigare bärare lämnade det i pant och hann aldrig lösa ut det.','En hantverkare kan känna igen arbetet och berätta vem som beställde det.','Det har följt en kurirlinje i flera generationer.','En resande bytte bort det mot hjälp till sin följeslagare.','En bevarad följesedel anger en annan mottagare än den som faktiskt fick det.'];
export function generateMagicItem(options={},history=[],pick=items=>items[Math.floor(Math.random()*items.length)]){
  let pool=eligibleItems(options);if(!pool.length)throw Error('Ingen källbelagd profil passar de valda ramarna. Ändra sällsynthet eller vapentyp.');
  const recent=history.slice(-8).map(x=>typeof x==='string'?x:x.profileId),fresh=pool.filter(p=>!recent.includes(p.id));if(fresh.length)pool=fresh;
  if(!options.rarity||options.rarity==='Slumpa'){const weights={Common:5,Uncommon:9,Rare:4,'Very Rare':2,Legendary:1};const rarity=pick(pool.flatMap(p=>Array(weights[p.rarity]).fill(p.rarity)));pool=pool.filter(p=>p.rarity===rarity);}
  const profile=pick(pool),allowed=allowedWeapons(profile),weapon=profile.category==='Weapon'?(options.weaponId&&options.weaponId!=='Slumpa'?allowed.find(w=>w.id===options.weaponId):pick(allowed)):null;
  return {id:crypto.randomUUID(),profileId:profile.id,weaponId:weapon?.id??null,appearance:pick(appearances),history:pick(histories),notes:'',campaignId:null,createdAt:new Date().toISOString()};
}
export function validMagicItem(item,campaignIds=[]){return !!item&&typeof item.id==='string'&&/^[A-Za-z0-9_-]{1,180}$/.test(item.id)&&!!itemProfile(item.profileId)&&(itemProfile(item.profileId).category==='Weapon'?allowedWeapons(itemProfile(item.profileId)).some(w=>w.id===item.weaponId):item.weaponId===null)&&['appearance','history','notes','createdAt'].every(k=>typeof item[k]==='string')&&Number.isFinite(Date.parse(item.createdAt))&&(item.campaignId===null||campaignIds.includes(item.campaignId));}
export function itemDisplayName(item){const p=itemProfile(item.profileId),w=weapons.find(w=>w.id===item.weaponId);return p.name+(w?' · '+w.name:'');}
