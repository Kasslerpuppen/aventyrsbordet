import {generateName,styleForAncestry,npcAncestries} from './names.js';
const uid = () => crypto.randomUUID();
function roll(sides) {
  const value = new Uint32Array(1), limit = 2**32 - 2**32 % sides;
  do { crypto.getRandomValues(value); } while (value[0] >= limit);
  return value[0] % sides + 1;
}
const pick = items => items[roll(items.length)-1];
const sentence = text => String(text).replace(/[.!?…]+$/u,'').trimEnd()+'.';

const professions = [
  {name:'färjevakt',tags:['vägvisare','lokalkännedom','transport'],goal:'få hem en lärling som inte kom tillbaka från sitt senaste uppdrag'},
  {name:'örtmästare',tags:['läkekonst','natur','kunskap'],goal:'säkra en sällsynt ört innan den enda växtplatsen förstörs'},
  {name:'arkivarie',tags:['kunskap','historia','hemligheter'],goal:'återfå ett utlånat dokument innan någon upptäcker att det saknas'},
  {name:'värdshusvärd',tags:['lokalkännedom','kontakter','rykten'],goal:'hålla gästerna trygga utan att förlora sitt värdshus'},
  {name:'kurir',tags:['transport','kontakter','hemligheter'],goal:'leverera ett brev till rätt person utan att avslöja avsändaren'},
  {name:'stigfinnare',tags:['vägvisare','natur','lokalkännedom'],goal:'hitta en försvunnen följeslagare innan spåren kallnar'},
  {name:'handelsombud',tags:['förhandling','kontakter','inflytande'],goal:'rädda ett avtal som annars lämnar hela byn utan vinterförråd'},
  {name:'tidigare vakt',tags:['strid','lokalkännedom','skydd'],goal:'skydda ett vittne utan att dra in sin gamla arbetsgivare'},
  {name:'reliksamlare',tags:['historia','hemligheter','inflytande'],goal:'komma över en släktklenod innan en rival säljer den vidare'},
  {name:'tempelvakt',tags:['skydd','historia','kunskap'],goal:'bryta ett gammalt löfte utan att någon annan behöver betala priset'}
];
// Export the original catalog so standalone consumers can extend it by copy
// while the default catalog and its order remain unchanged.
export const professionCatalog = professions;
export const looks = [
  'En senig gestalt i en alldeles för stor oljerock. En grå fläta är sammanbunden med koppartråd och stövlarna bär spår av torkad lera.',
  'En kortväxt person med breda axlar och en omsorgsfullt lagad väst. Tre olika mässingsknappar glänser mot det mörka tyget.',
  'En lång, rakryggad gestalt med rakat huvud och en grön sidensjal. En handskriven lapp sticker upp ur varje ficka.',
  'En väderbiten person med mörka lockar och uppkavlade ärmar. Ett ensamt silverörhänge föreställer en trasig måne.',
  'En äldre gestalt i vinröd mantel med nötta kanter. Fingrarna är bläckfläckiga och en gul tråd sitter runt vänster ringfinger.',
  'En bredaxlad person med fräknigt ansikte och flätat, vitt hår. Ett litet snidat träd hänger vid halsen ovanpå en enkel linneskjorta.',
  'En spenslig gestalt med kortklippt hår och ljusa handskar. En knuten tygpåse dinglar från bältet och doftar starkt av rosmarin.',
  'En kraftig person med rundbågade glasögon och en sliten sammetsrock. Ett lapptäcke av färgglada stygn täcker ena armbågen.'
];
export const portrayals = [
  {voice:'Tala lågt och bestämt. Låt varje svar följas av en kort paus.',manner:'Kontrollera en tänkt knop medan andra pratar.',pressure:'Vid hot söker personen närmaste utgång. Konkret hjälp gör svaren raka och generösa.',line:'Vi kan säkert hjälpa varandra. Men börja med att säga vad ni faktiskt behöver.'},
  {voice:'Tala snabbt och vänligt. Ställ en motfråga innan du svarar.',manner:'Räkna upp detaljer på fingrarna och börja sedan om.',pressure:'Under press rabblas praktiska invändningar. En tydlig arbetsfördelning lugnar personen.',line:'Vänta, vänta. Vem av er bestämmer, och vem av er tänker faktiskt göra jobbet?'},
  {voice:'Använd få ord, med torr humor och jämnt tonfall.',manner:'Vrid på en tänkt ring när samtalet blir personligt.',pressure:'Vid anklagelser blir personen tyst. Respekt för ett löfte får samtalet att öppna sig.',line:'Det finns en kort version och en sann version. Hur mycket tid har ni?'},
  {voice:'Tala varmt, långsamt och med noggrant uttalade namn.',manner:'Skjut fram en tänkt kopp till den som verkar mest orolig.',pressure:'Skydda först den mest utsatta. Erbjuder gruppen trygghet delas även obekväma sanningar.',line:'Sätt er. Ingen fattar kloka beslut stående med kallt vatten i stövlarna.'},
  {voice:'Tala formellt och precist. Rätta dina egna ord mitt i meningen.',manner:'Räta ut ett tänkt papper mot bordskanten.',pressure:'Kräv konkreta bevis vid press. Ett kontrollerbart faktum väger tyngre än smicker.',line:'Jag lovade att lyssna. Övertyga mig nu om att jag ska göra mer än så.'},
  {voice:'Tala mjukt och en aning förtroligt, som om ni redan delar en hemlighet.',manner:'Luta dig fram och kasta en snabb blick över axeln.',pressure:'Försök byta information mot en utväg. Ställ en lojalitetsfråga innan något känsligt avslöjas.',line:'Säg inte mitt namn när ni berättar det här vidare.'}
];

export function generateNPC(options={}) {
  const choose=options.pick??pick;
  const catalog=options.catalog??professions;
  if(!Array.isArray(catalog)||!catalog.length)throw Error('Yrkeslistan är tom.');
  const exact=catalog.find(p=>p.name===options.profession);
  if(options.strictProfession&&!exact)throw Error('Yrket finns inte i vald katalog: '+options.profession);
  const job=exact??choose(catalog);
  const style = choose(portrayals);
  const ancestry=options.ancestry||choose(npcAncestries);
  const name=generateName({style:options.nameStyle??styleForAncestry(ancestry),form:options.nameForm??'Blandat',pick:choose,exclude:options.excludeNames??[]}).name;
  return {id:options.id??uid(),name,ancestry,profession:job.name,tags:[...job.tags],appearance:choose(looks),voice:style.voice,manner:style.manner,goal:sentence('Vill '+job.goal),pressure:style.pressure,line:style.line,secret:choose(options.secrets??['Har lovat någon att tiga och vill hitta ett sätt att hålla löftet utan att ljuga.','Vet vem som kom tillbaka ensam förra natten.','Har en skuld till en person som gruppen ännu inte träffat.','Bär på en halv karta och vet inte vem som har den andra halvan.']),notes:'',memories:[],reactions:[],archived:false,...(options.work?{placeId:options.work.placeId,workplace:options.work.workplace,workplaceType:options.work.workplaceType,workplaceSize:options.work.workplaceSize,setting:options.work.setting,roleLabel:options.work.roleLabel,duties:[...options.work.duties]}:{})};
}
export const professionNames = professions.map(p=>p.name);
export function generateRoleNPC(slot,excludedNames=[],options={}){
  const choose=options.pick??pick;
  const jobs=(options.catalog??professions).filter(job=>job.tags.some(tag=>slot.tags.includes(tag)));
  const npc=generateNPC({...options,excludeNames:excludedNames,...(jobs.length?{profession:choose(jobs).name}:{})});
  const actor=options.actor;
  // A functional assignment is not a profession. Let the NPC generator choose
  // a compatible person; the adventure retains the assignment and its facts.
  if(actor?.form)npc.manifestation=actor.form;
  if(actor?.functional)return npc;
  if(actor)Object.assign(npc,{profession:actor.label.toLocaleLowerCase('sv-SE'),tags:[...slot.tags],goal:'Vill '+actor.goal,secret:'Vet att '+actor.knowledge,pressure:actor.limit+'.'});
  return npc;
}

