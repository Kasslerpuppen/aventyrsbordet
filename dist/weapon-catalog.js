// Weapon profiles for D&D 5e (2024), SRD 5.2.1.
// Keep this catalog versioned and separate from character presentation.
export const WEAPON_CATALOG_VERSION='srd-5.2.1-weapons-v1';
const weapon=(id,name,category,type,damage,damageType,properties=[],mastery='',weight='',cost='',options={})=>({id,name,category,type,damage,damageType,properties,mastery,weight,cost,ammunition:'',reach:type==='melee'?5:null,normalRange:null,longRange:null,versatileDamage:null,...options});

export const weapons=[
  weapon('club','Klubba (Club)','Enkelt','melee','1d4','bludgeoning',['Light'],'Slow','2 lb.','1 SP'),
  weapon('dagger','Dolk (Dagger)','Enkelt','melee','1d4','piercing',['Finesse','Light','Thrown'],'Nick','1 lb.','2 GP',{normalRange:20,longRange:60}),
  weapon('greatclub','Stor klubba (Greatclub)','Enkelt','melee','1d8','bludgeoning',['Two-Handed'],'Push','10 lb.','2 SP'),
  weapon('handaxe','Handyxa (Handaxe)','Enkelt','melee','1d6','slashing',['Light','Thrown'],'Vex','2 lb.','5 GP',{normalRange:20,longRange:60}),
  weapon('javelin','Kastspjut (Javelin)','Enkelt','melee','1d6','piercing',['Thrown'],'Slow','2 lb.','5 SP',{normalRange:30,longRange:120}),
  weapon('light-hammer','Lätt hammare (Light Hammer)','Enkelt','melee','1d4','bludgeoning',['Light','Thrown'],'Nick','2 lb.','2 GP',{normalRange:20,longRange:60}),
  weapon('mace','Stridsklubba (Mace)','Enkelt','melee','1d6','bludgeoning',[],'Sap','4 lb.','5 GP'),
  weapon('quarterstaff','Käpp (Quarterstaff)','Enkelt','melee','1d6','bludgeoning',['Versatile'],'Topple','4 lb.','2 SP',{versatileDamage:'1d8'}),
  weapon('sickle','Skära (Sickle)','Enkelt','melee','1d4','slashing',['Light'],'Nick','2 lb.','1 GP'),
  weapon('spear','Spjut (Spear)','Enkelt','melee','1d6','piercing',['Thrown','Versatile'],'Sap','3 lb.','1 GP',{normalRange:20,longRange:60,versatileDamage:'1d8'}),
  weapon('dart','Pil (Dart)','Enkelt','ranged','1d4','piercing',['Finesse','Thrown'],'Vex','1/4 lb.','5 CP',{reach:null,normalRange:20,longRange:60}),
  weapon('light-crossbow','Lätt armborst (Light Crossbow)','Enkelt','ranged','1d8','piercing',['Ammunition','Loading','Two-Handed'],'Slow','5 lb.','25 GP',{reach:null,normalRange:80,longRange:320,ammunition:'Bolt'}),
  weapon('shortbow','Kortbåge (Shortbow)','Enkelt','ranged','1d6','piercing',['Ammunition','Two-Handed'],'Vex','2 lb.','25 GP',{reach:null,normalRange:80,longRange:320,ammunition:'Arrow'}),
  weapon('sling','Slunga (Sling)','Enkelt','ranged','1d4','bludgeoning',['Ammunition'],'Slow','—','1 SP',{reach:null,normalRange:30,longRange:120,ammunition:'Bullet'}),
  weapon('battleaxe','Stridsyxa (Battleaxe)','Krigs','melee','1d8','slashing',['Versatile'],'Topple','4 lb.','10 GP',{versatileDamage:'1d10'}),
  weapon('flail','Slaga (Flail)','Krigs','melee','1d8','bludgeoning',[],'Sap','2 lb.','10 GP'),
  weapon('glaive','Glaive','Krigs','melee','1d10','slashing',['Heavy','Reach','Two-Handed'],'Graze','6 lb.','20 GP',{reach:10}),
  weapon('greataxe','Stridsyxa, tvåhandad (Greataxe)','Krigs','melee','1d12','slashing',['Heavy','Two-Handed'],'Cleave','7 lb.','30 GP'),
  weapon('greatsword','Tvåhandssvärd (Greatsword)','Krigs','melee','2d6','slashing',['Heavy','Two-Handed'],'Graze','6 lb.','50 GP'),
  weapon('halberd','Hillebard (Halberd)','Krigs','melee','1d10','slashing',['Heavy','Reach','Two-Handed'],'Cleave','6 lb.','20 GP',{reach:10}),
  weapon('lance','Lans (Lance)','Krigs','melee','1d10','piercing',['Heavy','Reach','Two-Handed'],'Topple','6 lb.','10 GP',{reach:10}),
  weapon('longsword','Långsvärd (Longsword)','Krigs','melee','1d8','slashing',['Versatile'],'Sap','3 lb.','15 GP',{versatileDamage:'1d10'}),
  weapon('maul','Slägga (Maul)','Krigs','melee','2d6','bludgeoning',['Heavy','Two-Handed'],'Topple','10 lb.','10 GP'),
  weapon('morningstar','Morgonstjärna (Morningstar)','Krigs','melee','1d8','piercing',[],'Sap','4 lb.','15 GP'),
  weapon('pike','Pik (Pike)','Krigs','melee','1d10','piercing',['Heavy','Reach','Two-Handed'],'Push','18 lb.','5 GP',{reach:10}),
  weapon('rapier','Rappir (Rapier)','Krigs','melee','1d8','piercing',['Finesse'],'Vex','2 lb.','25 GP'),
  weapon('scimitar','Krumsvärd (Scimitar)','Krigs','melee','1d6','slashing',['Finesse','Light'],'Nick','3 lb.','25 GP'),
  weapon('shortsword','Kortsvärd (Shortsword)','Krigs','melee','1d6','piercing',['Finesse','Light'],'Vex','2 lb.','10 GP'),
  weapon('trident','Treudd (Trident)','Krigs','melee','1d8','piercing',['Thrown','Versatile'],'Topple','4 lb.','5 GP',{normalRange:20,longRange:60,versatileDamage:'1d10'}),
  weapon('warhammer','Stridshammare (Warhammer)','Krigs','melee','1d8','bludgeoning',['Versatile'],'Push','5 lb.','15 GP',{versatileDamage:'1d10'}),
  weapon('war-pick','Stridshacka (War Pick)','Krigs','melee','1d8','piercing',['Versatile'],'Sap','2 lb.','5 GP',{versatileDamage:'1d10'}),
  weapon('whip','Pisksnärt (Whip)','Krigs','melee','1d4','slashing',['Finesse','Reach'],'Slow','3 lb.','2 GP',{reach:10}),
  weapon('blowgun','Blåsrör (Blowgun)','Krigs','ranged','1','piercing',['Ammunition','Loading'],'Vex','1 lb.','10 GP',{reach:null,normalRange:25,longRange:100,ammunition:'Needle'}),
  weapon('hand-crossbow','Handarmborst (Hand Crossbow)','Krigs','ranged','1d6','piercing',['Ammunition','Light','Loading'],'Vex','3 lb.','75 GP',{reach:null,normalRange:30,longRange:120,ammunition:'Bolt'}),
  weapon('heavy-crossbow','Tungt armborst (Heavy Crossbow)','Krigs','ranged','1d10','piercing',['Ammunition','Heavy','Loading','Two-Handed'],'Push','18 lb.','50 GP',{reach:null,normalRange:100,longRange:400,ammunition:'Bolt'}),
  weapon('longbow','Långbåge (Longbow)','Krigs','ranged','1d8','piercing',['Ammunition','Heavy','Two-Handed'],'Slow','2 lb.','50 GP',{reach:null,normalRange:150,longRange:600,ammunition:'Arrow'}),
  weapon('musket','Musköt (Musket)','Krigs','ranged','1d12','piercing',['Ammunition','Loading','Two-Handed'],'Slow','10 lb.','500 GP',{reach:null,normalRange:40,longRange:120,ammunition:'Bullet'}),
  weapon('pistol','Pistol','Krigs','ranged','1d10','piercing',['Ammunition','Loading'],'Vex','3 lb.','250 GP',{reach:null,normalRange:30,longRange:90,ammunition:'Bullet'})
];

export const weaponById=id=>weapons.find(item=>item.id===id)??null;
export const damageTypeLabel=type=>({bludgeoning:'krossande',piercing:'genomträngande',slashing:'huggande',fire:'eld',cold:'kyla',lightning:'blixt',thunder:'åska',acid:'syra',poison:'gift',psychic:'psykisk',necrotic:'nekrotisk',radiant:'strålande',force:'kraft'}[type]??type);
