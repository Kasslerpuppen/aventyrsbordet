import {chooseEdition13,edition13Configurations} from './adventure-edition13.js';
import {compileExpedition12,checkExpedition12,expeditionParts12,expeditionFingerprint12,expeditionConsequence12} from './expedition12-engine.js';
import {chooseEdition12,edition12Configurations} from './adventure-edition12.js';
import {chooseEdition11,edition11Configurations} from './adventure-edition11.js';
import {compileExpedition as compileExpedition11,checkExpedition as checkExpedition11,expeditionParts as expeditionParts11,expeditionFingerprint as expeditionFingerprint11,expeditionConsequence as expeditionConsequence11} from './expedition11-engine.js';
import {chooseEdition10,edition10Configurations} from './adventure-edition10.js';
import {compileExpedition,checkExpedition,expeditionParts,expeditionFingerprint,expeditionConsequence} from './expedition-engine.js';
import {chooseEdition9,edition9Configurations} from './adventure-edition9.js';
import {compileReview,checkReview,reviewParts,reviewFingerprint,reviewConsequence} from './review-engine.js';
import {chooseEdition8,edition8Configurations} from './adventure-edition8.js';
import {compileSpread,checkSpread,spreadParts,spreadFingerprint,spreadConsequence} from './spread-engine.js';
import {chooseEdition7,edition7Configurations} from './adventure-edition7.js';
import {rescueFingerprint,rescueParts,compileRescue,checkRescue,rescueConsequence} from './rescue-engine.js';
import {adventureConfigurations,chooseAdventure,compileAdventure,adventureParts,checkAdventure,adventureFingerprint,adventureConsequence} from './adventure-edition6.js';
import {seededRandom} from './random.js';
import * as v1 from './modular-engine-v1.js';
import {compositionConfigurations,chooseComposition,compileComposition,compositionParts,checkComposition,compositionFingerprint,compositionConsequence} from './composition-engine.js';
import {blueprintConfigurations,chooseBlueprint,compileBlueprint,blueprintParts,checkBlueprint,blueprintFingerprint,blueprintConsequence} from './blueprint-engine.js';
import {storyConfigurations,chooseStoryConfiguration,compileStorySituation,storyParts,checkStorySituation,storyFingerprint} from './story-engine.js';
import {patternContext} from './modular-patterns.js';
import {conflictPatterns, playStructures, focusProfiles, modularKeys, modularPools, supportsConfiguration} from './modular-content.js';
export {conflictPatterns, playStructures, focusProfiles, modularKeys, supportsConfiguration};

const terrains = ['Skog', 'Stad', 'Ruin', 'Kust'];
const tones = ['Mysterium', 'Hjältedåd', 'Intrig'];
const strengths = ['Förhandling', 'Smygande', 'Hantverk', 'Kunskap', 'Rörlighet'];
const atmosphere = {
  Skog: 'Fuktig bark doftar längs vägen. Mellan träden hörs yxhugg från ett arbetslag.',
  Stad: 'Vagnar skramlar mellan husen. Från en öppen gård hörs en häftig diskussion.',
  Ruin: 'Nya trästöttor står mot gammal sten. Kalkdamm har fastnat i redskapens skaft.',
  Kust: 'Saltvinden tar tag i lösa presenningar. En förtöjningslina gnisslar mot sitt fäste.'
};
const danger = {
  Låg: 'Visa faran innan den får en följd. Ett bakslag kan kosta tid, tillträde eller material.',
  Medel: 'Visa var skador kan uppstå och hur gruppen kan dra sig undan eller säkra arbetet.',
  Hög: 'Gör livsfaran konkret innan någon tar risken. Visa även skydd och en möjlighet till reträtt.'
};
const tone = {
  Mysterium: 'Låt underlag från olika platser klargöra hur planen fungerar. Grundinformationen kräver inget lyckat slag.',
  Hjältedåd: 'Visa vilka en konkret insats hjälper och vad som händer med dem efteråt.',
  Intrig: 'Låt varje part säga vad den faktiskt kan ge, behöver få och tänker göra om den nekas.'
};
const poolIds = key => modularPools[key].map(item => item.id);
export const modularFingerprint = config => config.contentVersion===12&&config.family==='expedition'?expeditionFingerprint12(config):config.contentVersion===12?reviewFingerprint(config):config.contentVersion===11?expeditionFingerprint11(config):config.contentVersion===10?expeditionFingerprint(config):config.contentVersion===9?reviewFingerprint(config):config.contentVersion===8?spreadFingerprint(config):config.contentVersion===7?rescueFingerprint(config):config.contentVersion===6?adventureFingerprint(config):config.contentVersion===5?blueprintFingerprint(config):config.contentVersion===4?compositionFingerprint(config):config.contentVersion===3?storyFingerprint(config):config.contentVersion===1?v1.modularFingerprint(config):['v3.2', ...modularKeys.map(key => config[key])].join('|');

export function modularConfigurations(options = {}) {
  if(options.contentVersion===13)return edition13Configurations(options);
  if(options.contentVersion===12)return edition12Configurations(options);
  if(options.contentVersion===11)return edition11Configurations(options);
  if(options.contentVersion===10)return edition10Configurations(options);
  if(options.contentVersion===9)return edition9Configurations(options);
  if(options.contentVersion===8)return edition8Configurations(options);
  if(options.contentVersion===7)return edition7Configurations(options);
  if(options.contentVersion===6)return adventureConfigurations(options);
  if(options.contentVersion===5)return blueprintConfigurations(options);
  if(options.contentVersion===4)return compositionConfigurations(options);
  if(options.contentVersion===3)return storyConfigurations(options);
  if(options.contentVersion===1)return v1.modularConfigurations(options);
  return modularKeys.reduce((rows, key) => rows.flatMap(row => {
    const choices = !options[key] || options[key] === 'Slumpa' ? poolIds(key) : [options[key]];
    if (choices.some(id => !poolIds(key).includes(id))) throw Error('Okänt val för ' + key + '.');
    return choices.map(id => ({...row, [key]: id}));
  }), [{}]).filter(supportsConfiguration);
}

export function chooseModularConfiguration(options = {}, history = []) {
  if(options.contentVersion===13)return chooseEdition13(options,history);
  if(options.contentVersion===12)return chooseEdition12(options,history);
  if(options.contentVersion===11)return chooseEdition11(options,history);
  if(options.contentVersion===10)return chooseEdition10(options,history);
  if(options.contentVersion===9)return chooseEdition9(options,history);
  if(options.contentVersion===8)return chooseEdition8(options,history);
  if(options.contentVersion===7)return chooseEdition7(options,history);
  if(options.contentVersion===6)return chooseAdventure(options,history);
  if(options.contentVersion===5)return chooseBlueprint(options,history);
  if(options.contentVersion===4)return chooseComposition(options,history);
  if(options.contentVersion===3)return chooseStoryConfiguration(options,history);
  if(options.contentVersion===1)return {...v1.chooseModularConfiguration(options,history),contentVersion:1};
  const seed = String(options.seed ?? crypto.randomUUID()).trim();
  if (!seed || seed.length > 120) throw Error('Slumptalsfröet behöver 1–120 tecken.');
  const rng = seededRandom(seed), pick = items => items[Math.floor(rng() * items.length)];
  const candidates = modularConfigurations(options);
  if(!candidates.length)throw Error('Konflikt, upplägg och fokus saknar en fungerande kombination. Välj Slumpa eller byt en del.');
  let chosen;
  if (options.seed) chosen = pick(candidates);
  else {
    const recent = history.slice(-30).map(item => typeof item === 'string' ? item : item.fingerprint);
    const score = row => recent.reduce((total, old, index) => {
      const parts = old.split('|');
      return total + (old === modularFingerprint(row) ? 100000 : parts[0] === 'v3.2' ?
        (parts[1] === row.pattern ? 12 : 0) + (parts[2] === row.structure ? 8 : 0) + (parts[3] === row.focus ? 4 : 0) : 0) * (index + 1);
    }, 0);
    const best = Math.min(...candidates.map(score));
    chosen = pick(candidates.filter(row => score(row) === best));
  }
  const terrain = !options.terrain || options.terrain === 'Slumpa' ? pick(terrains) : options.terrain;
  const theme = !options.theme || options.theme === 'Slumpa' ? pick(tones) : options.theme;
  const length = options.length ?? 'Kort äventyr', selectedDanger = options.danger ?? 'Medel';
  const selectedStrengths = options.strengths ?? [];
  if (!terrains.includes(terrain) || !tones.includes(theme) || !Object.hasOwn(danger, selectedDanger) ||
      !['Kort äventyr', 'Längre äventyr'].includes(length) || !Array.isArray(selectedStrengths) ||
      selectedStrengths.some(item => !strengths.includes(item))) throw Error('Välj giltiga ramar för situationen.');
  return {...chosen, engine: 3, contentVersion:2, seed, terrain, theme, length, danger: selectedDanger,
    strengths: [...new Set(selectedStrengths)], type: playStructures.find(item => item.id === chosen.structure).label};
}

const plan = (id, label, sceneKey, action, success, cost, setback, effects, extra = {}) =>
  ({id, label, sceneKey, action, success, cost, setback, effects, ...extra});

function buildModularSituation(config) {
  const base=conflictPatterns.find(item=>item.id===config.pattern),focus=focusProfiles.find(item=>item.id===config.focus),structure=playStructures.find(item=>item.id===config.structure);
  if(!base||!focus||!structure||!supportsConfiguration(config))throw Error('Kombinationen saknar stöd i de valda byggdelarna.');
  const ctx=patternContext(base,focus),pattern=ctx.pattern;
  const race=structure.id==='race',missing=pattern.id==='missing',investigation=structure.id==='investigation',defense=structure.id==='defense',split=structure.id==='split',longer=config.length==='Längre äventyr';
  const autonomous=focus.capabilities.includes('autonomous'),person=focus.kind==='person',targetKey=missing?'refuge':'source';
  const targetText=value=>missing?value.replaceAll('[site.source]','[site.refuge]'):value;
  const whyNow=pattern.whyNow;
  const agency=autonomous?' '+focus.agencyCondition:'';
  const actors=[
    {key:'guide',label:focus.guideLabel,goal:focus.function+'.',resources:focus.guideResources,
      knowledge:'de berörda kan nås vid [site.entry]. '+(missing?'Det sista säkra spåret finns vid [site.source].':'Insatsens huvudplats är [site.source].'),
      limit:focus.guideLimit,next:'samlar de berörda och räknar vilka resurser som faktiskt kan avvaras.'},
    {key:'witness',label:focus.helperLabel,goal:focus.helperGoal+'.',resources:focus.helperResources,knowledge:focus.helperKnowledge+'.',
      limit:focus.helperLimit,next:focus.helperNext??(person?'försöker få besked om familjens säkerhet innan något åtagande görs.':'förbereder underlag och utrustning vid [site.witness].')},
    {key:'opponent',label:pattern.opponent,goal:ctx.opponentPlan+'.',resources:pattern.resource,knowledge:ctx.leverage,
      limit:ctx.controlLimit,next:ctx.preparation}
  ];
  const agencyEffects=effects=>{const result={...effects};if(missing&&effects.peopleExposed===false)result.controlHeld=false;if(pattern.id==='dependency')delete result.controlHeld;return result;};
  const focusPlan=raw=>{
    const item={...structuredClone(raw),action:targetText(raw.action),sceneKey:targetKey,siteKeys:[targetKey,'witness'],requiresCapabilities:[raw.capability],effects:agencyEffects(raw.effects)};
    delete item.capability;
    if(missing||pattern.id==='dependency'){
      item.success=(missing?'Målet är återfunnet. ':'')+'Insatsen för att '+focus.function+' är genomförd.'+
        (raw.id==='teach'?' En frivillig ersättare har övat och kan sköta uppgiften; [witness] och familjen har nått säkerhet.':raw.id==='copy'?' Kontrollerade kopior finns på oberoende håll även om originalet senare förloras.':
         raw.id==='divide'?' Varje mottagare har lämnat en leveransbekräftelse.':'')+
        (pattern.id==='dependency'?' Den andra partens behov och kvarvarande åtaganden behöver fortfarande bedömas.':' Den organiserade efterspaningen kan få ett kontrollerbart besked.');
      if(missing&&person&&raw.id==='consent')item.action='Återfinn [witness] vid [site.refuge] och ordna familjens säkra färd. Be om frivillig medverkan, följ med tillbaka till [site.source] och genomför passagen genom slussen.';
      if(missing&&person&&raw.id==='teach')item.action='Återfinn [witness] vid [site.refuge] och ordna familjens säkerhet. Be om frivillig utbildning av en ersättare. Följ med tillbaka till [site.source], låt ersättaren öva vid den riktiga slussen och genomför passagen innan personen och familjen får en säker avfärd.';
    }
    return item;
  };
  const approaches=[
    plan('agreement',pattern.id==='dependency'?'Bryt väntan med ett kontrollerat utbyte':pattern.id==='accusation'?'Pröva anklagelsen och häv sanktionen':missing?'Ordna en gemensam återfinnandeinsats':'Ändra motpartens plan',
      'control',ctx.agreementAction+agency,ctx.agreementSuccess,
      'Gruppen behöver avsätta verkliga resurser. Ange vilket arbete eller vilken mottagare som får vänta.',
      'Det avgörande villkoret är inte uppfyllt. Behåll det underlag som redan finns och sök en mindre insats eller en oberoende väg.',
      {pressureActive:false,controlHeld:false,peopleExposed:false},{siteKeys:['control','entry'],requiresCapabilities:[]}),
    plan('interrupt',pattern.id==='dependency'?'Ordna en reserv för det första steget':missing?'Ge sökandet verkligt uppskov':'Ta bort en förutsättning för ingreppet',
      'control',ctx.interruptAction,ctx.interruptSuccess,
      'Reserver, tid eller arbetskraft binds. Ange vem som kan få dem tillbaka och när.',
      'Förutsättningen har inte ändrats. Gruppen kan byta metod utan att förlora de redan belagda uppgifterna.',
      {pressureActive:false},{siteKeys:['control','witness'],requiresCapabilities:[]}),
    focusPlan(focus.direct)
  ];
  if(focus.teaching&&focus.capabilities.includes('canTeach')){
    const item=focusPlan(focus.teaching);item.requiresCapabilities=['canTeach','autonomous'];item.effects.needSecured=true;approaches.push(item);
  }
  if(focus.splitMethod&&focus.capabilities.includes('canSplit'))approaches.push(focusPlan(focus.splitMethod));
  if(focus.capabilities.includes('divisible'))approaches.push(plan('ration','Ordna en begränsad utdelning',targetKey,
    targetText('Använd innehållsförteckningen vid [site.witness]. Ordna ett uttag ur kistan som räcker till dagens behandling av alla sjuka och genomför utdelningen.'),
    'Alla sjuka i lägret har fått dagens behandling. Fortsatt behandling och andra mottagare kan fortfarande påverkas.',
    'Det återstående förrådet räcker kortare tid. Bestäm hur en ny leverans ska ordnas.',
    'Uttaget räcker inte eller kan inte genomföras. Behåll de doser som säkrats och sök tillgång till mer eller ordna transport till annan vård.',
    agencyEffects({peopleExposed:false}),{siteKeys:[targetKey,'control'],requiresCapabilities:['divisible']}));
  if(focus.capabilities.includes('verifiable'))approaches.push(plan('verify','Kontrollera och sprid en oberoende informationsreserv','witness',
    targetText('Framställ två fullständiga kopior från [site.source], jämför skala och riktning med fasta landmärken och oberoende lodningar och låt skilda besättningar förvara exemplaren. Hjälpen åt de väntande båtarna återstår.'),
    'Användbara och kontrollerade uppgifter finns på oberoende håll. Båtarna har ännu inte automatiskt fått hjälp eller passerat.',
    'Kontrollen binder lodningsbåten och två arbetslag innan själva passagen kan genomföras.',
    'En kopia avviker. Rätta den eller loda om den osäkra sträckan; de säkra uppgifterna finns kvar.',
    {needSecured:true,...(missing?{controlHeld:false}:{})},{siteKeys:['witness',targetKey],requiresCapabilities:['verifiable','copyable']}));
  if(missing)approaches.push(plan('locate','Återfinn målet utan att bestämma lösningen','refuge',
    'Följ ett av de oberoende spåren till [site.refuge]. Kontrollera identiteten och läget. '+focus.missing.request+'.',
    'Målet är återfunnet och dess verkliga läge är känt. Hjälpen åt de berörda behöver fortfarande genomföras.'+agency,
    'Kontakten och vägen behöver hållas säkra medan nästa insats förbereds.',
    'Spåret kan inte bekräftas här. Följ ett annat belägg från [site.entry], [site.witness] eller [site.source].',
    {controlHeld:false},{siteKeys:['refuge'],requiresCapabilities:[]}));
  if(pattern.id==='accusation')approaches.push(plan('prove','Vederlägg huvuduppgiften med oberoende belägg','witness',
    'Jämför minst två oberoende källor om följande påstående: '+focus.accusation.claim+'. Pröva underlaget på plats och visa det för dem som ska verkställa sanktionen.',
    'Det avgörande påståendet har vederlagts och den aktuella sanktionen har avbrutits. Hjälpbehovet och det riktiga felet behöver fortfarande hanteras.',
    'Underlaget behöver visas öppet. Namnge vilka källor som blir kända för andra.',
    'Underlaget räcker ännu inte. En annan källa och det konkreta felet på plats kan fortfarande undersökas.',
    {pressureActive:false},{siteKeys:['witness','control','source'],requiresCapabilities:[]}));
  if(race)approaches.push(plan('intercept',missing?'Möt sökpatrullen längs dess sista runda':'Hejda genomförandet på vägen','intercept',
    missing?'Möt sökpatrullen vid [site.intercept], visa ett kontrollerbart spår och få patrullen att hålla nästa sökområde öppet. Målet behöver fortfarande återfinnas.':
      'Nå [site.intercept] före det arbetslag eller uppbåd som ska ingripa. Förhindra att de nödvändiga resurserna når huvudplatsen eller få deltagarna att avstå från det aktuella ingreppet.',
    'Den aktuella utvecklingen är stoppad längs vägen. Hjälpen vid målet återstår.',
    'Folk vid passagen kan inte samtidigt arbeta vid huvudplatsen. Bestäm vilken annan uppgift som får mindre stöd.',
    'Arbetslaget kommer vidare. Gruppen kan fortfarande gå direkt till huvudplatsen eller följa ett annat angreppssätt.',
    {pressureActive:false},{siteKeys:['intercept'],requiresCapabilities:[]}));
  if(defense)approaches.push(plan('protect','Håll skyddspunkterna och bryt det aktuella försöket','flank',
    'Bemanna huvudplatsen och sidovägen. Använd hjälpen från [site.witness] för att hejda det aktuella uppbådet. Försvarets hållpunkt är att '+focus.holdUntil+'.'+agency,
    'Det aktuella försöket att tränga fram har avbrutits. Registrera separat vilken konkret hjälp som faktiskt har genomförts.',
    'Gruppen måste fördela begränsat folk mellan huvudplats och flank. Ange vilken position som får minst stöd och vilken reträttväg som finns.',
    'En skyddspunkt måste överges. För undan utsatta och välj en ny position; redan genomförd hjälp finns kvar.',
    {pressureActive:false},{siteKeys:['source','flank'],requiresCapabilities:[]}));
  if(split)approaches.push(plan('coordinate','Samordna båda delarna av insatsen','secondary',
    'Fördela två skilda arbetslag eller ordna en verklig avlösningsreserv. Vid [site.secondary]: '+focus.secondTask+'. Vid huvudplatsen: '+approaches.find(item=>item.id===focus.direct.id).action+agency+' Bestäm en signal och kontrollera att båda delarna har genomförts.',
    'Båda delinsatserna har genomförts och de berörda har fått den avgränsade hjälpen. Motpartens återstående avsikter behöver bedömas separat.',
    'Resurser som används på den ena platsen räknas inte samtidigt på den andra. Ett uppskov kan krävas om gruppen avstår från att dela upp sig.',
    'En delinsats är inte klar. Behåll den fungerande förberedelsen, samordna ett nytt försök eller välj en annan lösning.',
    agencyEffects({peopleExposed:false}),{siteKeys:['secondary',targetKey],requiresCapabilities:[]}));

  if(investigation)approaches.push(plan('testTrail',missing?'Pröva spåret och kontrollera fyndet':'Pröva den avgörande motsägelsen','trail',
    missing?'Jämför de oberoende spåren: '+focus.missing.trace+' Följ ett belagt spår till [site.refuge] och kontrollera målets identitet och verkliga läge.':
      'Pröva anklagelsens påstående mot '+focus.accusation.proof+'. Visa den belagda motsägelsen för dem som ska verkställa sanktionen.',
    missing?'Spåret har prövats och målet har återfunnits. Hjälpbehovet och ett eventuellt samtycke behöver fortfarande hanteras.':'Det avgörande påståendet har prövats mot oberoende underlag och sanktionen har avbrutits. Hjälpen åt de berörda återstår.',
    'Underlaget och en kontroll på plats binder tid. Ange vilka källor gruppen visar öppet.',
    'Den valda uppgiften kunde inte bekräftas. De andra spåren, personerna och källorna finns kvar.',
    missing?{controlHeld:false}:{pressureActive:false},{siteKeys:missing?['trail','refuge']:['trail','control'],requiresCapabilities:[]}));

  const conditions={controlHeld:pattern.reachActive,pressureActive:pattern.planActive,
    peopleExposed:'De berörda saknar fortfarande den hjälp eller passage som situationen gäller',
    needSecured:person?'En frivillig utbildad ersättare kan sköta uppgiften':'En kontrollerad oberoende ersättning kan tillgodose behovet även om originalet förloras'};
  const effects={controlHeld:missing?'Målet har återfunnits och dess verkliga läge är känt.':pattern.id==='dependency'?'Den gemensamma insatsen har kunnat starta.':'Motparten kan inte längre genomföra sitt ursprungliga ingrepp här.',
    pressureActive:missing?'Efterspaningens resursgräns har skjutits undan.':pattern.id==='dependency'?'Parternas oförenliga startvillkor har brutits.':'Den ursprungliga planen eller sanktionen är avbruten.',
    peopleExposed:'De berörda har fått den hjälp eller passage som behövdes.',
    needSecured:person?'En frivillig utbildad ersättare kan sköta uppgiften.':'En kontrollerad oberoende ersättning finns även om originalet förloras.'};
  const siteData={
    entry:{function:'De berörda och gruppens resurser',see:focus.opening,do:'Tala med [guide], bedöm hjälpbehovet och fördela '+focus.guideResources+'.',resistance:focus.guideLimit,gain:focus.guideResources+'.',change:'En konkret hjälpinsats kan börja här. Att samla resurser räknas inte automatiskt som genomförd hjälp.'},
    witness:{function:'Kunskap och praktiska förberedelser',see:focus.supportSee,do:focus.supportDo+(autonomous?' Kontakt med [witness] kan förberedas här.':' [witness] kan hjälpa till att bedöma underlaget.'),resistance:focus.helperLimit,gain:focus.helperResources+'.',change:'Underlag och utrustning kan öppna en annan insats utan att gruppen först måste få tillstånd från motparten.'},
    control:{function:pattern.id==='dependency'?'Den andra partens åtagande':'Beslut, underlag och resurser',see:pattern.controlSign,do:'Tala med [opponent], jämför underlaget och pröva det villkor som håller läget låst.',resistance:ctx.controlLimit,gain:ctx.leverage,change:ctx.interruptSuccess},
    source:{function:missing?'Det sista säkra spåret':person?'Personens vilja och insats':focus.kind==='group'?'Laget och dess frivilliga åtaganden':'Fokusets funktion och den direkta insatsen',see:ctx.sourceSee,do:ctx.sourceDo,resistance:ctx.sourceResistance,gain:missing?focus.missing.trace:focus.properties,change:missing?'Spåren kan jämföras med andra källor och leda till en frivillig kontakt eller ett verkligt fynd.':approaches.find(item=>item.id===focus.direct.id).success},
    intercept:{function:'En möjlighet att hinna före',see:'En smal passage gör att arbetslaget måste stanna och samla sin utrustning.',do:approaches.find(x=>x.id==='intercept')?.action??'Förbered ett ingripande längs vägen.',resistance:'Folk som används här kan inte samtidigt hjälpa vid huvudplatsen.',gain:'Tillfälle att hejda den aktuella utvecklingen innan den sista följden.',change:'Det aktuella genomförandet kan stoppas här utan att hjälpen vid målet automatiskt är genomförd.'},
    trail:{function:'Oberoende kontroll av underlaget',see:investigation?(missing?'Ett bevarat arbetsblad kan jämföras med spåren. '+focus.missing.trace:'Här kan originaluppgifter jämföras med '+focus.accusation.proof+'.'):'Arbetsunderlag ligger framme.',do:approaches.find(item=>item.id==='testTrail')?.action??'Jämför oberoende underlag.',resistance:'En upprepad uppgift är inte en ny källa. Ange vad som beläggs av en person, ett dokument respektive själva platsen.',gain:ctx.extraFact?.text??ctx.origin,change:'Gruppen kan ändra sin bedömning och gå direkt till den insats som underlaget stöder.'},
    flank:{function:'Försvarets andra skyddspunkt',see:'En sidoväg leder förbi huvudplatsens skydd. Där syns färska spår efter uppbådets spanare.',do:'Spärra sidovägen, håll uppsikt eller förbered en reträtt som inte leder genom uppbådet.',resistance:'Samma arbetslag kan inte bemanna båda skyddspunkterna. '+focus.guideLimit,gain:'En andra skyddspunkt och en kontrollerad reträttväg.',change:'Gruppen kan tvinga uppbådet att stanna, byta väg eller ge upp det aktuella försöket.'},
    secondary:{function:'En samtidig delinsats',see:'Ett arbetslag väntar med utrustning men saknar besked om när den andra delen är redo.',do:focus.secondTask+'. Bestäm hur beredskap och bakslag signaleras.',resistance:'De resurser som används här får inte räknas en gång till vid huvudplatsen.',gain:'En genomförd andra förberedelse och en konkret signal för samordning.',change:'Förberedelsen kan behållas och kombineras med en ny insats på den andra platsen.'},
    refuge:missing?{function:'Det återfunna målets verkliga läge',see:focus.missing.see,do:focus.missing.do+agency,resistance:focus.missing.risk,gain:focus.properties,change:approaches.find(item=>item.id===focus.direct.id).success}:null,
    reserve:{function:'En reserv som kräver resurser',see:'Ett äldre skjul kan göras om till mottagning men står ännu tomt.',do:'Förbered mottagning eller en reservväg. '+focus.alternative,resistance:'Arbetet binder resurser som annars kan användas vid huvudplatsen.',gain:'En genomförbar begränsad reservlösning.',change:'De berörda kan få hjälp även om gruppen inte bevarar den ursprungliga lösningen.'}
  };
  const siteKeys=['entry','witness','control','source',...(race?['intercept']:[]),...(investigation?['trail']:[]),...(defense?['flank']:[]),...(split?['secondary']:[]),...(missing?['refuge']:[]),...(longer?['reserve']:[])];
  const controlName=missing?'Efterspaningens samlingsplats':pattern.id==='accusation'?'Utredningens samlingsplats':pattern.id==='dependency'?'Den andra partens arbetsplats':focus.sites.control;
  const names={...focus.sites,control:controlName,trail:focus.inquiryName,flank:'Den obevakade sidovägen',secondary:focus.secondaryName,refuge:focus.missing?.refuge};
  const locations=siteKeys.map(key=>({key,name:names[key],...siteData[key]}));
  const rawEdges=[...structure.edges,...(missing?[['source','refuge'],['witness','refuge'],['control','refuge']]:[]),...(longer?[['entry','reserve'],['reserve',targetKey],['reserve','witness']]:[])];
  const edges=rawEdges.map(([from,to],index)=>({id:'route-'+index,from,to,bidirectional:true,requiresFacts:from==='refuge'||to==='refuge'?['where']:[],requiresItems:[],
    action:'Ta er mellan [site.'+from+'] och [site.'+to+'].',gain:siteData[to].gain,
    risk:[from,to].includes('control')?'Ett öppet besök kan göra gruppens plan känd för [opponent].':[from,to].some(key=>['intercept','secondary','flank'].includes(key))?'Resurser som används här kan inte samtidigt användas vid huvudplatsen.':focus.sourceRisk}));
  const facts=[{id:'plan',text:ctx.origin,essential:true},{id:'leverage',text:ctx.leverage+' '+pattern.weakness,essential:true},
    {id:'function',text:focus.properties+' '+focus.helperKnowledge[0].toLocaleUpperCase('sv-SE')+focus.helperKnowledge.slice(1)+'.',essential:true},
    ...(ctx.extraFact?[{id:ctx.extraFact.id,text:ctx.extraFact.text,essential:true}]:[])];
  const evidence={
    plan:[['entry','vittne','[guide] redogör för vad som har hänt och vad som behövs. '+ctx.origin],['control','arbetsunderlag','Det dokumenterade beslutet eller arbetsvillkoret kan granskas här. '+ctx.opponentPlan+'.'],['source','iakttagelse',ctx.planEvidence]],
    leverage:[['entry','vittne','[guide] visar de resurser och uppgifter som faktiskt finns. '+ctx.leverage],['witness','arbetsunderlag','Arbetsunderlaget kan jämföras med det som går att göra på plats. '+ctx.leverage],['control','resurslista','Resurslistan visar vad den andra parten kan genomföra. '+pattern.weakness]],
    function:[['entry','iakttagelse','De berörda visar vad som behöver fungera. '+focus.properties],['witness','arbetsjournal',focus.supportSee+' '+focus.helperKnowledge+'.'],[targetKey,autonomous?'samtal':'undersökning',autonomous?'[witness] förklarar sitt faktiska villkor. '+focus.helperLimit:focus.sourceSee+' '+focus.properties]]
  };
  if(ctx.extraFact)evidence[ctx.extraFact.id]=ctx.extraFact.clues;
  const clues=facts.flatMap(fact=>evidence[fact.id].map(([locationKey,channel,text],index)=>({id:fact.id+'-'+index,factId:fact.id,locationKey,channel,text,requiresFacts:[],requiresItems:[],
    acquire:'Grundinformationen blir tillgänglig när gruppen undersöker källan. Ett lyckat slag krävs inte för att få den.',setback:'Ett bakslag kan kosta tid eller tillträde. De andra källorna finns kvar.'})));
  const threat={label:ctx.progressLabel,steps:[
    {id:'threat-0',trigger:'plan',triggerText:pattern.id==='dependency'?'En arbetsperiod går utan en första insats':missing?'Sökpatrullen inleder sin sista genomgång':'Deltagarna påbörjar sina förberedelser',consequence:ctx.firstStep},
    {id:'threat-1',trigger:'plan',triggerText:race?'Arbetslaget når passagen längs vägen':'Den sista förberedelsen eller resursförbrukningen sker',consequence:(race?'Arbetslaget passerar [site.intercept]. ':'')+ctx.preparation},
    {id:'threat-2',trigger:'plan',triggerText:pattern.id==='dependency'?'Resurserna avdelas till andra uppgifter':missing?'Efterspaningens sista resurser dras tillbaka':'Det förberedda ingreppet kan genomföras',consequence:ctx.final,consequenceAfterHelp:ctx.afterHelp}
  ].map((step,index)=>({...step,actorKey:pattern.id==='dependency'&&index===0?'guide':'opponent',requires:['pressureActive','controlHeld'],sign:step.consequence})),
    exposure:{requires:['peopleExposed'],consequence:'Utan genomförd hjälp blir '+focus.affected+' kvar i utsatt läge. '+focus.alternative}};
  const endings=[
    {id:'secured',label:'Behovet är säkrat',all:{peopleExposed:false},any:[{pressureActive:false},{controlHeld:false},{needSecured:true}],text:'De berörda har fått hjälp och den ursprungliga utvecklingen kan inte hindra den. Ett kontrollerat alternativ räknas även om originalet fortfarande hotas.'},
    {id:'partial',label:'Hjälpen är genomförd, konflikten kvarstår',all:{peopleExposed:false,pressureActive:true,controlHeld:true,needSecured:false},text:'Hjälpen för det aktuella behovet är genomförd. Andra berörda, framtida behov eller själva originalet kan fortfarande påverkas.'},
    {id:'lost',label:'Den förberedda följden har inträffat',all:{peopleExposed:true},finalStepHappened:true,text:ctx.final+' '+focus.alternative}
  ];
  const structureDetails=[['Så är läget spelbart',structure.description],['Val med olika följder',structure.choice],
    ...(race?[['Genomförandets väg','[site.control] → [site.intercept] → [site.source]. Registrera ett steg först när dess förutsättningar faktiskt finns.']]:[]),
    ...(investigation?[['Det som ska beläggas',ctx.extraFact?.text??ctx.origin]]:[]),
    ...(defense?[['Hållpunkt','Skydda huvudplats och flank tills '+focus.holdUntil+'.'+agency]]:[]),
    ...(split?[['Den andra delinsatsen',focus.secondTask[0].toLocaleUpperCase('sv-SE')+focus.secondTask.slice(1)+'. Samma resurs kan inte räknas på två platser.']]:[]),
    ['En begränsad reservlösning',focus.alternative]];
  const coordination=split?[{siteKey:targetKey,label:'Huvudinsatsen',action:approaches.find(item=>item.id===focus.direct.id).action},{siteKey:'secondary',label:'Den samtidiga förberedelsen',action:focus.secondTask[0].toLocaleUpperCase('sv-SE')+focus.secondTask.slice(1)+'.'}]:[];
  const goal='Ordna hjälp för att '+focus.function+'. '+(missing?'Återfinn målet och avgör hur kontakten eller fyndet ska användas.':pattern.id==='accusation'?'Avgör också vilket påstående sanktionen faktiskt kan bygga på.':'Avgör vilka behov som kan tillgodoses och vad som fortfarande kräver en lösning.');
  const s={version:3,contentVersion:2,revision:1,config:structuredClone(config),locks:[],generation:{mode:'seed',recent:[],freeKeys:[]},fingerprint:modularFingerprint(config),
    pattern:{id:pattern.id,label:pattern.label,premise:pattern.premise},focus:{id:focus.id,kind:focus.kind,label:focus.label,subject:focus.subject,function:focus.function,properties:focus.properties,capabilities:[...focus.capabilities],actorKey:autonomous?'witness':null},
    cause:{id:pattern.id,label:pattern.short,conflict:pattern.premise,origin:ctx.origin,whyNow,visible:missing?focus.missing.sign:focus.visible,stakes:ctx.final,relief:focus.function,alternative:focus.alternative,rescueRisk:focus.sourceRisk},
    relation:{id:pattern.id,label:pattern.short,text:ctx.relationText,offer:pattern.offer,connections:[
      {from:'guide',to:'opponent',label:pattern.id==='dependency'?'Ömsesidiga resurser':missing?'Behov och sökresurser':pattern.id==='accusation'?'Behov och en sanktion':'Behov och ett konkret motstånd'},
      {from:'guide',to:'witness',label:autonomous?'Hjälp och frivilliga åtaganden':'Kunskap och praktisk hjälp'},
      {from:'witness',to:'opponent',label:pattern.id==='dependency'?'En genomförbar första insats':missing?'Kontrollerbara spår':'Prövbart underlag och begränsningar'}]},
    goal,actors,locations,facts,clues,edges,approaches,entryKey:'entry',focusKey:targetKey,
    structure:{id:structure.id,label:structure.label,details:structureDetails,rivalRoute:race?['control','intercept','source']:[],coordination,...(investigation?{hypothesis:{claim:missing?'Målet har förts bort eller förstörts':focus.accusation.claim,testSite:'trail',finding:ctx.extraFact.text}}:{}),
      ...(defense?{holdUntil:focus.holdUntil,priorities:[{siteKey:'source',label:'Huvudplatsen',effect:focus.sourceRisk},{siteKey:'flank',label:'Sidovägen',effect:'Hindra uppbådet från att gå runt huvudskyddet.'},{siteKey:'witness',label:'Praktisk hjälp',effect:focus.helperResources}]}:{})},
    initialConditions:{controlHeld:true,pressureActive:true,peopleExposed:true,needSecured:false},conditionLabels:conditions,effectDescriptions:effects,threat,endings,creatures:[]};
  const scenes=locations.map(site=>({key:site.key,kind:site.key==='entry'?'entry':site.key===targetKey?'focus':'site',title:'[site.'+site.key+']',read:site.see+' '+atmosphere[config.terrain],
    text:site.do+' '+site.resistance,clue:clues.filter(clue=>clue.locationKey===site.key).map(clue=>clue.text).join(' ')||site.gain,challenge:danger[config.danger]+' '+tone[config.theme],
    npcSlots:site.key==='entry'||site.key==='reserve'?['guide']:site.key==='control'||site.key==='intercept'?['opponent']:
      autonomous?(site.key===targetKey?['witness']:[]):site.key==='witness'?['witness']:[],done:false,sessionNotes:''}));
  return {title:focus.title+' · '+pattern.short.toLocaleLowerCase('sv-SE'),type:config.type,terrain:config.terrain,theme:config.theme,
    hook:ctx.origin+' '+whyNow,secret:ctx.relationText,stakes:ctx.final,reward:'De hjälptas stöd och en konkret tjänst från [guide]. Bestäm ersättningen efter de resurser som faktiskt finns kvar.',situation:s,scenes};
}

export function compileModularSituation(config) {
  if(config.contentVersion===12&&config.family==='expedition')return compileExpedition12(config);
  if(config.contentVersion===11)return compileExpedition11(config);
  if(config.contentVersion===10)return compileExpedition(config);
  if(config.contentVersion===9)return compileReview(config);
  if(config.contentVersion===8)return compileSpread(config);
  if(config.contentVersion===7)return compileRescue(config);
  if(config.contentVersion===6)return compileAdventure(config);
  if(config.contentVersion===5)return compileBlueprint(config);
  if(config.contentVersion===4)return compileComposition(config);
  if(config.contentVersion===3)return compileStorySituation(config);
  if(config.contentVersion===1)return v1.compileModularSituation(config);
  const data = buildModularSituation(config), report = checkModularSituation(data);
  if (!report.passed) throw Error('Situationen höll inte kontrollen: ' + report.checks.filter(check => !check.ok).map(check => check.label).join(', '));
  return data;
}

export function modularParts(adventure) {
  if(adventure.situation?.contentVersion===12&&adventure.situation.config.family==='expedition')return expeditionParts12(adventure);
  if(adventure.situation?.contentVersion===11)return expeditionParts11(adventure);
  if(adventure.situation?.contentVersion===10)return expeditionParts(adventure);
  if(adventure.situation?.contentVersion===9)return reviewParts(adventure);
  if(adventure.situation?.contentVersion===8)return spreadParts(adventure);
  if(adventure.situation?.contentVersion===7)return rescueParts(adventure);
  if(adventure.situation?.contentVersion===6)return adventureParts(adventure);
  if(adventure.situation?.contentVersion===5)return blueprintParts(adventure);
  if(adventure.situation?.contentVersion===4)return compositionParts(adventure);
  if(adventure.situation?.contentVersion===3)return storyParts(adventure);
  if(adventure.situation?.contentVersion===1)return v1.modularParts(adventure);
  const s = adventure.situation, labels = {pattern: 'Konflikt', structure: 'Upplägg', focus: 'Fokus'};
  return modularKeys.map(key => ({key, label: labels[key], value: s.config[key], locked: s.locks.includes(key),
    options: modularPools[key].map(item => ({id: item.id, label: item.label, compatible: supportsConfiguration({...s.config,[key]:item.id})}))}));
}

function reachable(s, removed = null) {
  const result=new Set([s.entryKey]),facts=new Set();
  let changed=true;
  while(changed){
    changed=false;
    for(const clue of s.clues)if(clue.locationKey!==removed&&result.has(clue.locationKey)&&clue.requiresFacts.every(key=>facts.has(key))&&!clue.requiresItems.length&&!facts.has(clue.factId)){facts.add(clue.factId);changed=true;}
    for(const edge of s.edges){
      if([edge.from,edge.to].includes(removed)||!edge.requiresFacts.every(key=>facts.has(key))||edge.requiresItems.length)continue;
      for(const [from,to]of [[edge.from,edge.to],...(edge.bidirectional?[[edge.to,edge.from]]:[])])if(result.has(from)&&!result.has(to)){result.add(to);changed=true;}
    }
  }
  return result;
}

export function checkModularSituation(adventure) {
  if(adventure.situation?.contentVersion===12&&adventure.situation.config.family==='expedition')return checkExpedition12(adventure);
  if(adventure.situation?.contentVersion===11)return checkExpedition11(adventure);
  if(adventure.situation?.contentVersion===10)return checkExpedition(adventure);
  if(adventure.situation?.contentVersion===9)return checkReview(adventure);
  if(adventure.situation?.contentVersion===8)return checkSpread(adventure);
  if(adventure.situation?.contentVersion===7)return checkRescue(adventure);
  if(adventure.situation?.contentVersion===6)return checkAdventure(adventure);
  if(adventure.situation?.contentVersion===5)return checkBlueprint(adventure);
  if(adventure.situation?.contentVersion===4)return checkComposition(adventure);
  if(adventure.situation?.contentVersion===3)return checkStorySituation(adventure);
  const invalid = () => ({passed: false, checks: [{label: 'Giltig sammansatt situation', ok: false, detail: 'Situationsdata eller kopplingar är felaktiga.'}]});
  try {
    const s = adventure.situation;
    if(s?.contentVersion===1)return v1.checkModularSituation(adventure);
    if (s?.version !== 3 || s.contentVersion !== 2 || !s.config) return invalid();
    const config = chooseModularConfiguration(s.config), expected = buildModularSituation(config).situation;
    const same = key => JSON.stringify(s[key]) === JSON.stringify(expected[key]);
    const conditionKeys = Object.keys(expected.initialConditions), locs = new Set(s.locations.map(site => site.key));
    const unique = values => new Set(values).size === values.length;
    const configOK = ['engine', 'contentVersion', 'seed', 'pattern', 'focus', 'structure', 'terrain', 'theme', 'length', 'danger', 'type']
      .every(key => s.config[key] === config[key]) && JSON.stringify(s.config.strengths) === JSON.stringify(config.strengths);
    const shape = configOK && Number.isInteger(s.revision) && s.revision > 0 && Array.isArray(s.locks) &&
      unique(s.locks) && s.locks.every(key => modularKeys.includes(key)) && s.fingerprint === modularFingerprint(config) &&
      ['seed', 'history'].includes(s.generation.mode) && Array.isArray(s.generation.recent) && s.generation.recent.length <= 30 &&
      s.generation.recent.every(item => typeof item === 'string' && item.length <= 300) &&
      Array.isArray(s.generation.freeKeys) && unique(s.generation.freeKeys) && s.generation.freeKeys.every(key => modularKeys.includes(key)) &&
      adventure.type === config.type && adventure.terrain === config.terrain && adventure.theme === config.theme;
    const refs = ['entryKey', 'focusKey', 'locations', 'edges', 'actors', 'relation'].every(same) &&
      locs.size === s.locations.length && Array.isArray(adventure.scenes) && adventure.scenes.length === locs.size &&
      unique(adventure.scenes.map(scene => scene.key)) && adventure.scenes.every(scene => locs.has(scene.key) &&
        scene.kind === (scene.key === s.entryKey ? 'entry' : scene.key === s.focusKey ? 'focus' : 'site') &&
        ['title', 'read', 'text', 'clue', 'challenge'].every(key => typeof scene[key] === 'string' && scene[key].trim()) &&
        Array.isArray(scene.npcSlots) && scene.npcSlots.every(key => s.actors.some(actor => actor.key === key)));
    const reached = reachable(s);
    const robust = [...locs].filter(key => key !== s.entryKey && key !== s.focusKey)
      .every(key => reachable(s, key).has(s.focusKey));
    const independent = same('facts') && same('clues') && s.facts.every(fact => {
      const clues = s.clues.filter(clue => clue.factId === fact.id && reached.has(clue.locationKey));
      return new Set(clues.map(clue => clue.locationKey)).size >= 3 && new Set(clues.map(clue => clue.channel)).size >= 2;
    });
    const distinct = same('approaches') && s.approaches.every(item => item.requiresCapabilities.every(capability => s.focus.capabilities.includes(capability)) &&
      locs.has(item.sceneKey) && item.siteKeys.every(key => locs.has(key)) &&
      Object.entries(item.effects).every(([key, value]) => conditionKeys.includes(key) && typeof value === 'boolean')) &&
      new Set(s.approaches.map(item => JSON.stringify(item.effects))).size >= 3;
    const race = config.structure === 'race';
    const structureOK = same('structure') && locs.size === expected.locations.length &&
      (!race || s.structure.rivalRoute.every((key, index, route) => !index || s.edges.some(edge =>
        edge.from === route[index - 1] && edge.to === key || edge.bidirectional && edge.to === route[index - 1] && edge.from === key)));
    const exhausted = s.generation.mode === 'history' && modularConfigurations(Object.fromEntries(modularKeys.map(key =>
      [key, s.generation.freeKeys.includes(key) ? 'Slumpa' : config[key]]))).every(row => s.generation.recent.includes(modularFingerprint(row)));
    const checks = [
      {label: 'Konflikt och fokus behåller sina egenskaper', ok: shape && ['pattern', 'focus', 'cause', 'goal'].every(same),
        detail: 'Fokusets funktion, rörlighet och eventuella samtycke styr vilka ingrepp som är möjliga.'},
      {label: 'Personer, platser och vägar hör ihop', ok: refs, detail: locs.size + ' platser har giltiga roll- och vägkopplingar.'},
      {label: 'Oberoende information och öppna vägar', ok: independent && robust && reached.size === locs.size,
        detail: 'Tre oberoende källor per grundfakta. Målet kan nås även om en mellanplats faller bort.'},
      {label: 'Olika insatser förändrar olika villkor', ok: distinct,
        detail: 'Att stoppa planen, genomföra hjälpen och säkra tillgången har skilda följder.'},
      {label: 'Upplägget ändrar spelmöjligheterna', ok: structureOK,
        detail: expected.structure.details[1][1]},
      {label: 'Påverkbara hot och flera slutvillkor', ok: ['initialConditions', 'conditionLabels', 'effectDescriptions', 'threat', 'endings', 'creatures'].every(same),
        detail: 'Faktiska förändringar kan stoppa ingreppet. Hjälpta människor räknas separat från en löst konflikt.'},
      {label: 'Variation inom valda ramar', ok: s.generation.mode === 'seed' || !s.generation.recent.includes(s.fingerprint) || exhausted,
        detail: exhausted ? 'Alla kombinationer inom de valda ramarna har använts nyligen. En kombination återanvänds.' :
          'Konflikt, upplägg och fokus jämförs som byggdelar. Namn och miljö räknas inte som nya spelstrukturer.'}
    ];
    return {passed: checks.every(check => check.ok), checks};
  } catch { return invalid(); }
}

export function modularResolution(adventure, world) {
  const s = adventure.situation;
  if(s?.contentVersion===1)return v1.modularResolution(adventure,world);
  if (s?.version !== 3 || !world) return null;
  const matches = values => Object.entries(values).every(([key, value]) => world.conditions[key] === value);
  return s.endings.find(ending => matches(ending.all) && (!ending.any || ending.any.some(matches)) &&
    (!ending.finalStepHappened || world.steps[s.threat.steps.at(-1).id] === 'happened')) ?? null;
}

// Played consequences are snapshots. Later condition changes must not rewrite them.
export function threatConsequence(adventure, step, world) {
  if(adventure.situation.contentVersion===12&&adventure.situation.config.family==='expedition')return expeditionConsequence12(adventure,step,world);
  if(adventure.situation.contentVersion===11)return expeditionConsequence11(adventure,step,world);
  if(adventure.situation.contentVersion===10)return expeditionConsequence(adventure,step,world);
  if(adventure.situation.contentVersion===9)return reviewConsequence(adventure,step,world);
  if(adventure.situation.contentVersion===8)return spreadConsequence(adventure,step,world);
  if(adventure.situation.contentVersion===7)return rescueConsequence(adventure,step,world);
  if(adventure.situation.contentVersion===6)return adventureConsequence(adventure,step,world);
  if(adventure.situation.contentVersion===5)return blueprintConsequence(adventure,step,world);
  if(adventure.situation.contentVersion===4)return compositionConsequence(adventure,step,world);
  const recorded = world?.steps[step.id] === 'happened' ?
    world.events?.findLast(event => event.stepId === step.id && event.kind === 'happened') : null;
  if (recorded?.consequence) return recorded.consequence;
  return adventure.situation.version === 3 && world?.conditions.peopleExposed === false && step.consequenceAfterHelp ?
    step.consequenceAfterHelp : step.consequence;
}
