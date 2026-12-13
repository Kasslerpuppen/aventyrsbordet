// Original Äventyrsbordet profiles for illustrated weapons outside SRD 5.2.1.
// This catalog stays separate from the licensed standard weapon rules.
export const HOMEBREW_WEAPON_CATALOG_VERSION='aventyrsbordet-original-weapons-v1';
const weapon=(id,name,type,damage,damageType,properties=[],options={})=>({id,name,category:'Eget',type,damage,damageType,properties,mastery:'',weight:'',cost:'',ammunition:'',reach:type==='melee'?5:null,normalRange:null,longRange:null,versatileDamage:null,source:'Äventyrsbordet',sourceVersion:HOMEBREW_WEAPON_CATALOG_VERSION,...options});
export const homebrewWeapons=[
 weapon('bastard-sword','Bastardsvärd','melee','1d10','slashing',['Versatile'],{versatileDamage:'1d12'}),
 weapon('composite-bow','Kompositbåge','ranged','1d8','piercing',['Ammunition','Heavy','Two-Handed'],{reach:null,normalRange:120,longRange:480,ammunition:'Arrow'}),
 weapon('composite-longbow','Kompositlångbåge','ranged','1d8','piercing',['Ammunition','Heavy','Two-Handed'],{reach:null,normalRange:150,longRange:600,ammunition:'Arrow'}),
 weapon('dire-flail','Dubbelstridsslaga','melee','1d8','bludgeoning',['Heavy','Two-Handed']),
 weapon('dwarven-waraxe','Dvärgisk stridsyxa','melee','1d10','slashing',['Versatile'],{versatileDamage:'1d12'}),
 weapon('falchion','Falchion','melee','2d4','slashing',['Heavy','Two-Handed']),
 weapon('gnome-hooked-hammer','Gnomisk hakhammare','melee','1d6','bludgeoning',['Versatile'],{versatileDamage:'1d8'}),
 weapon('heavy-mace','Tung stridsklubba','melee','1d8','bludgeoning',[]),
 weapon('heavy-pick','Tung hacka','melee','1d8','piercing',['Two-Handed']),
 weapon('sap','Slagga (knölpåk)','melee','1d4','bludgeoning',['Light']),
 weapon('heavy-lance','Tung lans','melee','1d12','piercing',['Heavy','Reach','Two-Handed'],{reach:10}),
 weapon('kukri','Kukri','melee','1d4','slashing',['Finesse','Light']),
 weapon('light-flail','Lätt stridsslaga','melee','1d6','bludgeoning',['Light']),
 weapon('light-pick','Lätt hacka','melee','1d6','piercing',['Light']),
 weapon('kama','Kama','melee','1d6','slashing',['Finesse','Light']),
 weapon('katar','Katar','melee','1d4','piercing',['Finesse','Light']),
 weapon('nunchaku','Nunchaku','melee','1d6','bludgeoning',['Finesse','Light']),
 weapon('repeating-crossbow','Repeterarmborst','ranged','1d8','piercing',['Ammunition','Loading'],{reach:null,normalRange:80,longRange:320,ammunition:'Bolt'}),
 weapon('ranseur','Ransér','melee','1d10','piercing',['Reach','Two-Handed'],{reach:10}),
 weapon('spiked-chain','Spikekedja','melee','1d8','slashing',['Finesse','Reach'],{reach:10}),
 weapon('throwing-axe','Kastyxa','melee','1d6','slashing',['Thrown'],{normalRange:20,longRange:60}),
 weapon('two-bladed-sword','Dubbelklinga','melee','2d4','slashing',['Finesse','Two-Handed']),
 weapon('longspear','Långspjut','melee','1d8','piercing',['Reach','Two-Handed'],{reach:10})
];
export const homebrewWeaponById=id=>homebrewWeapons.find(item=>item.id===id)??null;
