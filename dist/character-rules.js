// D&D 2024 character options from System Reference Document 5.2.1.
// Wizards of the Coast LLC; SRD 5.2.1 is offered under CC BY 4.0. Keep rule data separate from UI.
export const CHARACTER_RULES_VERSION='srd-5.2.1-character-rules-v2';
export function proficiencyBonusForLevel(level){
  const value=Number(level);
  if(!Number.isInteger(value)||value<1||value>20)throw Error('Nivån måste vara ett heltal mellan 1 och 20.');
  return 2+Math.floor((value-1)/4);
}
export const SRD_SPECIES=[
  {id:'dragonborn',label:'Drakfödd (Dragonborn)'},{id:'dwarf',label:'Dvärg (Dwarf)'},
  {id:'elf',label:'Alv (Elf)'},{id:'gnome',label:'Gnom (Gnome)'},
  {id:'goliath',label:'Goliat (Goliath)'},{id:'halfling',label:'Halvling (Halfling)'},
  {id:'human',label:'Människa (Human)'},{id:'orc',label:'Orch (Orc)'},
  {id:'tiefling',label:'Tiefling'}
];
export const SRD_CLASSES=[
  {id:'barbarian',label:'Barbarian (barbar)',hitDie:12,spellAbility:'',subclass:'Path of the Berserker'},
  {id:'bard',label:'Bard (bard)',hitDie:8,spellAbility:'Charisma',subclass:'College of Dance'},
  {id:'cleric',label:'Cleric (präst)',hitDie:8,spellAbility:'Wisdom',subclass:'Life Domain'},
  {id:'druid',label:'Druid (druid)',hitDie:8,spellAbility:'Wisdom',subclass:'Circle of the Land'},
  {id:'fighter',label:'Fighter (krigare)',hitDie:10,spellAbility:'',subclass:'Battle Master'},
  {id:'monk',label:'Monk (munk)',hitDie:8,spellAbility:'',subclass:'Warrior of the Elements'},
  {id:'paladin',label:'Paladin (paladin)',hitDie:10,spellAbility:'Charisma',subclass:'Oath of Devotion'},
  {id:'ranger',label:'Ranger (jägare)',hitDie:10,spellAbility:'Wisdom',subclass:'Beast Master'},
  {id:'rogue',label:'Rogue (skurk)',hitDie:8,spellAbility:'',subclass:'Thief'},
  {id:'sorcerer',label:'Sorcerer (trollkarl)',hitDie:6,spellAbility:'Charisma',subclass:'Draconic Sorcery'},
  {id:'warlock',label:'Warlock (häxmästare)',hitDie:8,spellAbility:'Charisma',subclass:'Fiend Patron'},
  {id:'wizard',label:'Wizard (magiker)',hitDie:6,spellAbility:'Intelligence',subclass:'Evoker'}
];
export const SRD_SUBCLASSES=SRD_CLASSES.filter(item=>item.subclass).map(item=>({classId:item.id,label:item.subclass}));
export const REST_TYPES=['short','long','manual'];
export const REST_LABELS={short:'Kort vila',long:'Lång vila',manual:'Manuell'};
export const classForName=name=>SRD_CLASSES.find(item=>item.id===String(name??'').toLowerCase()||item.label.split(' (')[0].toLowerCase()===String(name??'').toLowerCase())??null;
export function normalizeResources(value){
  if(value===undefined||value===null)return [];
  if(!Array.isArray(value)||value.length>80)throw Error('Ogiltiga resurser eller för många resursrader.');
  const ids=new Set();
  return value.map((item,index)=>{
    if(!item||typeof item!=='object'||Array.isArray(item))throw Error('En resursrad är ogiltig.');
    const id=typeof item.id==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(item.id)?item.id:'resource-'+index;
    if(ids.has(id))throw Error('Resurserna måste ha unika identiteter.');ids.add(id);
    const name=typeof item.name==='string'?item.name.trim():'';
    const maximum=Number(item.maximum),current=Number(item.current),recovery=item.recovery;
    if(!name||name.length>120)throw Error('Ge varje resurs ett namn på högst 120 tecken.');
    if(!Number.isInteger(maximum)||maximum<0||maximum>999||!Number.isInteger(current)||current<0||current>maximum)throw Error('Resursens antal måste ligga mellan 0 och maxvärdet.');
    if(!REST_TYPES.includes(recovery))throw Error('Välj kort vila, lång vila eller manuell återställning för resursen.');
    return {id,name,current,maximum,recovery};
  });
}
