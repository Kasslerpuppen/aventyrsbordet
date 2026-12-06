// Manual sheet for the confirmed 2024 / SRD 5.2.1 baseline; no rule automation.
// Source: SRD 5.2.1, Character Origins pp. 83–87 (CC BY 4.0).
export const srdSpecies=['Drakfödd (Dragonborn)','Dvärg (Dwarf)','Alv (Elf)','Gnom (Gnome)','Goliat (Goliath)','Halvling (Halfling)','Människa (Human)','Orch (Orc)','Tiefling'];
export const characterLabels={name:'Namn',player:'Spelare',ancestry:'Art / folkslag',lineage:'Härkomst / variant',size:'Storlek',className:'Klass',level:'Nivå',background:'Bakgrund',skills:'Färdigheter',features:'Förmågor',languages:'Språk',defenses:'Försvar',attacks:'Attacker',spells:'Besvärjelser',spellSlots:'Spell slots',equipment:'Utrustning',inventory:'Inventory',notes:'Anteckningar',hitDice:'Hit Dice',deathSaves:'Death Saves',ac:'AC',initiative:'Initiativ',hp:'HP',maxHp:'Max HP',tempHp:'Tillfälliga HP',speed:'Hastighet',proficiency:'Träningsbonus',strength:'Styrka',dexterity:'Smidighet',constitution:'Fysik',intelligence:'Intelligens',wisdom:'Visdom',charisma:'Karisma',cp:'CP',sp:'SP',ep:'EP',gp:'GP',pp:'PP'};
export const numericFields={level:[1,20,1],ac:[0,99,10],initiative:[-30,30,0],hp:[0,9999,10],maxHp:[1,9999,10],tempHp:[0,9999,0],speed:[0,999,30],proficiency:[0,20,2],strength:[1,30,10],dexterity:[1,30,10],constitution:[1,30,10],intelligence:[1,30,10],wisdom:[1,30,10],charisma:[1,30,10],cp:[0,999999999,0],sp:[0,999999999,0],ep:[0,999999999,0],gp:[0,999999999,0],pp:[0,999999999,0]};
export const textFields=['name','player','ancestry','lineage','size','className','background','skills','features','languages','defenses','attacks','spells','spellSlots','equipment','inventory','notes','hitDice','deathSaves'];
export function characterDefaults(character={}){return {...Object.fromEntries(textFields.map(key=>[key,''])),...Object.fromEntries(Object.entries(numericFields).map(([key,[,,value]])=>[key,value])),...character};}
export function parseCharacter(values,original={}){
  const result=characterDefaults(original);
  for(const key of textFields)if(Object.hasOwn(values,key)){
    if(typeof values[key]!=='string'||values[key].length>12000)throw Error('Ogiltig text i '+key+'.');
    result[key]=values[key];
  }
  for(const [key,[min,max]] of Object.entries(numericFields))if(Object.hasOwn(values,key)){
    const value=(typeof values[key]!=='number'&&typeof values[key]!=='string')||values[key]===''?NaN:Number(values[key]);
    if(!Number.isInteger(value)||value<min||value>max)throw Error('Ogiltigt värde i '+key+'.');
    result[key]=value;
  }
  if(!result.name.trim())throw Error('Ange rollpersonens namn.');
  if(result.hp>result.maxHp)throw Error('Nuvarande HP kan inte vara högre än max HP.');
  return result;
}
export function characterFormMarkup(character,{field,area,pair}){
  const p=characterDefaults(character);
  const number=(label,key)=>{const [min,max]=numericFields[key];return field(label,key,p[key],`required type="number" min="${min}" max="${max}"`);};
  const heading=label=>'<h3 class="sheet-heading">'+label+'</h3>';
  return '<p class="field-help">D&amp;D 5e (2024) · SRD 5.2.1. Manuellt karaktärsblad: ange spelvärden och förmågor från reglerna. Artval räknar inte om värden. Slumpning ingår inte.</p>'+heading('Identitet')+
    field('Rollpersonens namn','name',p.name,'required maxlength="140"')+pair(field('Spelare','player',p.player),field('Art / folkslag','ancestry',p.ancestry,'list="srd-species"'))+
    '<datalist id="srd-species">'+srdSpecies.map(name=>'<option value="'+name+'"></option>').join('')+'</datalist><p class="field-help">Alla 9 SRD-arter finns som förslag. Egen text och äldre artnamn kan behållas. Härkomst, storlek och artegenskaper fylls i manuellt.</p>'+pair(field('Härkomst / variant','lineage',p.lineage),field('Storlek','size',p.size))+pair(field('Klass','className',p.className),number('Nivå','level'))+area('Bakgrund','background',p.background)+heading('Grundegenskaper')+
    pair(number('Styrka','strength'),number('Smidighet','dexterity'))+pair(number('Fysik','constitution'),number('Intelligens','intelligence'))+pair(number('Visdom','wisdom'),number('Karisma','charisma'))+
    number('Träningsbonus','proficiency')+area('Färdigheter · träning, expertis och bonusar','skills',p.skills)+area('Förmågor och feats · användningar och återhämtning','features',p.features)+area('Språk','languages',p.languages)+heading('Strid och försvar')+
    pair(number('AC','ac'),number('Initiativbonus','initiative'))+number('Hastighet (fot)','speed')+pair(number('Nuvarande HP','hp'),number('Max HP','maxHp'))+number('Tillfälliga HP','tempHp')+
    pair(field('Hit Dice · totala och kvarvarande','hitDice',p.hitDice),field('Death Saves · framgångar och misslyckanden','deathSaves',p.deathSaves))+
    area('Räddningsslag, resistenser, immuniteter och tillstånd','defenses',p.defenses)+area('Attacker · träffbonus, skada, räckvidd och egenskaper','attacks',p.attacks)+heading('Magi')+
    area('Besvärjelser · nivå, förberedda, attackbonus och DC','spells',p.spells)+area('Spell slots · totala och kvarvarande per nivå','spellSlots',p.spellSlots)+heading('Utrustning och pengar')+
    area('Buren och använd utrustning','equipment',p.equipment)+area('Inventory · antal, vikt, behållare och förbrukning','inventory',p.inventory)+
    pair(number('Koppar (CP)','cp'),number('Silver (SP)','sp'))+pair(number('Elektrum (EP)','ep'),number('Guld (GP)','gp'))+number('Platina (PP)','pp')+area('Spelarens anteckningar','notes',p.notes);
}
