export const COMBAT_RULES_VERSION = 'srd-5.2.1-combat-1';
const DAMAGE_TYPES=['acid','bludgeoning','cold','fire','force','lightning','necrotic','piercing','poison','psychic','radiant','slashing','thunder'];
const PHYSICAL_DAMAGE_TYPES=['bludgeoning','piercing','slashing'];

export const combatTurnSteps = Object.freeze([
  {id:'movement',title:'Rörelse',short:'Flytta upp till din hastighet. Rörelsen kan delas upp före och efter andra delar av turen.',done:'Rörelsen är avklarad.'},
  {id:'action',title:'Handling',short:'Välj en handling eller en förmåga från rollpersonens eller varelsens regler.',done:'Handling markerad som använd.'},
  {id:'bonus',title:'Bonushandling',short:'Du har bara en bonushandling om en förmåga, besvärjelse eller annan regel ger dig en.',done:'Bonushandlingen är använd.'},
  {id:'interaction',title:'Föremål',short:'En enkel föremålsinteraktion kan göras under rörelse eller handling. Ytterligare interaktion kan kräva handlingen Använda.',done:'Föremålsinteraktionen är avklarad.'}
]);

export const combatActions = Object.freeze([
  ['attack','Attack','Gör ett vapen- eller obeväpnat anfall mot ett mål.'],
  ['dash','Rusa','Få extra rörelse den här turen.'],
  ['disengage','Dra sig undan','Din rörelse orsakar inte tillfällesattacker den här turen.'],
  ['dodge','Undvika','Fokusera på att undvika attacker tills nästa tur börjar.'],
  ['help','Hjälpa','Ge en varelse hjälp med en förmågekontroll eller ett anfall.'],
  ['hide','Gömma sig','Försök gömma dig enligt reglerna för situationen.'],
  ['influence','Påverka','Försök påverka en varelse genom ord eller handling.'],
  ['magic','Magi','Använd en besvärjelse, magisk förmåga eller ett magiskt föremål.'],
  ['ready','Förbereda','Välj en handling och ett tydligt villkor som utlöser den.'],
  ['search','Leta','Sök efter något dolt eller svårt att upptäcka.'],
  ['study','Studera','Granska information eller dra slutsatser med en förmågekontroll.'],
  ['utilize','Använda','Använd ett föremål eller gör en särskild föremålsinteraktion.']
].map(([id,title,help])=>Object.freeze({id,title,help})));

export const combatConditions = Object.freeze([
  'Bländad','Charmad','Döv','Förgiftad','Grapplad','Förskräckt','Inkapaciterad','Osynlig','Förlamad','Förstenad','Utmattad','Fasthållen','Hänförd','Omedveten','Utslagen'
]);

export const combatPhaseHelp = Object.freeze({
  setup:'Lägg till rollpersoner och motståndare. Slå initiativ när alla är med.',
  active:'Följ turordningen och markera vad som händer. HP och tillstånd går att ändra direkt i deltagarlistan.',
  ended:'Striden är avslutad. Du kan granska utfallet eller starta om samma deltagarlista.'
});

export const initiativeHelp = 'Varje deltagare slår ett Smidighetsinitiativ. Identiska monster delar ett slag. Dra sedan grepphandtagen för att ändra ordningen utan att ändra slagresultaten.';
export const reactionHelp = 'Exempel: en tillfällesattack kan utlösas när en synlig fiende lämnar din räckvidd. Reaktionen sker precis innan fienden lämnar räckvidden. Efter användning får du inte en ny reaktion förrän din nästa tur börjar.';

export function classifyAttackRoll({natural,total,targetAC}){
  if(natural===20)return {hit:true,critical:true,fumble:false};
  if(natural===1)return {hit:false,critical:false,fumble:true};
  return {hit:Number.isInteger(total)&&Number.isInteger(targetAC)&&total>=targetAC,critical:false,fumble:false};
}

export function criticalDamageFormula(formula){
  const match=String(formula??'').trim().match(/^(\d{1,2})d(\d{1,3})([+-]\d{1,3})?$/i);
  if(!match)return String(formula??'');
  return `${Number(match[1])*2}d${match[2]}${match[3]??''}`;
}

function matchingDamageTypes(entries){
 const text=(Array.isArray(entries)?entries:[entries]).filter(Boolean).join(' ').toLocaleLowerCase('en-US');
 return DAMAGE_TYPES.filter(type=>new RegExp(`\\b${type}\\b`,'i').test(text));
}

export function resolveDamage(amount,damageType,target,{magical=false,silvered=false}={}){
 if(!Number.isInteger(amount)||amount<0)throw Error('Skadan måste vara ett positivt heltal.');
 const types=matchingDamageTypes(damageType);
 if(types.length!==1)return {amount,applied:amount,damageType:types,reason:types.length?'blandad skada':''};
 const type=types[0],defenses=key=>[...(Array.isArray(target?.[key])?target[key]:[]),...(Array.isArray(target?.profile?.[key])?target.profile[key]:[])];
 const applies=entries=>{
  const text=entries.filter(Boolean).join(', ').toLocaleLowerCase('en-US');
  if(!matchingDamageTypes(text).includes(type))return false;
  if(magical&&PHYSICAL_DAMAGE_TYPES.includes(type)&&/non.?magical|non.?silver|not made with silvered|not made with adamantine/i.test(text))return false;
  if(silvered&&/not made with silvered|non.?silver/i.test(text))return false;
  return true;
 };
 if(applies(defenses('immunities')))return {amount,applied:0,damageType:types,reason:'immunitet'};
 const resistant=applies(defenses('resistances')),vulnerable=applies(defenses('vulnerabilities'));
 if(resistant&&vulnerable)return {amount,applied:amount,damageType:types,reason:'resistens och sårbarhet tar ut varandra'};
 if(resistant)return {amount,applied:Math.floor(amount/2),damageType:types,reason:'resistens'};
 if(vulnerable)return {amount,applied:amount*2,damageType:types,reason:'sårbarhet'};
 return {amount,applied:amount,damageType:types,reason:''};
}
