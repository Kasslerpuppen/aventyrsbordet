import {playerCharacter,characterRevision,makeTransfer} from './character-transfer.js';
import {showCharacterShare,showCharacterImport,downloadCharacter,sheetField as characterField,sheetArea as characterArea} from './character-ui.js';
import {characterFormMarkup,parseCharacter} from './character-sheet.js';
import {scenarioFormats,scenarioRealms,scenarioStories,scenarioStoryLabel,scenarioLengths,setScenarioArchetypes,epicBriefParts,advanceEpicBriefPart} from './scenario-generator.js';
import {scenarioBriefMarkup,scenarioOverviewMarkup,scenarioSceneMarkup} from './scenario-view.js';
import {profileFits} from './blueprint-world.js';
import {monsterById,srdAttribution,srdSource,srdLicense} from './bestiary.js';
import {nameBatch,nameForms,npcAncestries,generateName,styleForAncestry} from './names.js';
import {namesMarkup,itemsMarkup} from './toolbox-view.js';
import {recentNamesFor,rememberNames,saveItem} from './model.js';
import {generateMagicItem} from './items.js';
import {causalStoryMarkup,causalActorMarkup,causalSceneSupport,threatsMarkup,locationNetwork} from './causal-view.js';
import {strengths,situationParts,triggerLabels,isSituation} from './causal-engine.js';
import {effectText,readingMarkup} from './modular-view.js';
import {narrativeEditor} from './narrative-editor.js';
import {sceneKindLabels,situationApproaches} from './situation.js';
import {situationOverviewMarkup,sceneOptionsMarkup,outcomesMarkup} from './situation-view.js';
import {uid,now,roll,clone,sceneRoleKeys,generateScenarioAdventure,rerollSituationAdventure,toggleSituationLock,setWorldCondition,advanceSituationThreat,generateNPC,generateRoleNPC,editScene,sceneHistory,generatePlace,placeTypes,professionNames,terrains,themes,adventureTypes,themeGuidance,campaignParty,adventureParty,syncAdventureParty,refreshPartyData,parsePartyLevels,latestReaction,recordNPCReaction,undoNPCReaction,rerollAdventureParts,adventureFlavour,adventureHasPlayed,toggleFlavourLock,personFor,resolveText,suggestions,adventurePlaceIds,saveDraft,makeCampaign,beginScene,updateSceneNotes,completeScene,recordSceneOutcome,retractSceneOutcome,replaceNPC,generateEncounter,rollDice,createInitialState,validateState} from './model.js';

const KEY='aventyrsklubben-v1';
let storageError='',initialError='',recoveryData=null;
function freshWorkspace(){
  const workspace=createInitialState({engine:3,contentVersion:13});
  const draft=generateScenarioAdventure({format:'epic',story:'Slumpa',realm:'human',length:'long'});
  draft.targetCampaignId=workspace.activeCampaignId;
  workspace.draft=draft;
  return workspace;
}
function load(){
  let raw;
  try{raw=localStorage.getItem(KEY);recoveryData=localStorage.getItem(KEY+'-recovery');}
  catch{storageError='Sparandet på den här enheten är inte tillgängligt. Exportera för att behålla innehållet.';return freshWorkspace();}
  if(!raw){const initial=freshWorkspace();try{localStorage.setItem(KEY,JSON.stringify(initial));}catch{storageError='Kunde inte spara på enheten. Exportera en säkerhetskopia.';}return initial;}
  try{return validateState(JSON.parse(raw));}
  catch{recoveryData=raw;try{localStorage.setItem(KEY+'-recovery',raw);}catch{}initialError='Det sparade innehållet kunde inte läsas. En ny arbetsyta visas; originalet kan hämtas under Säkerhetskopia.';return freshWorkspace();}
}
let state=load();
let characterWorkspaceSnapshot;try{characterWorkspaceSnapshot=localStorage.getItem(KEY);}catch{}
function commitCharacterChange(change,message){
  if(localStorage.getItem(KEY)!==characterWorkspaceSnapshot)throw Error('Arbetsytan har ändrats i en annan flik. Exportera dina ändringar och ladda om sidan innan du fortsätter.');
  const next=clone(state);change(next);refreshPartyData(next);
  const serialized=JSON.stringify(next);
  try{localStorage.setItem(KEY,serialized);}catch{throw Error('Kunde inte spara på enheten. Hämta en JSON-kopia innan du stänger sidan.');}
  state=next;characterWorkspaceSnapshot=serialized;storageError='';render();notify(message);
}
function characterImportOptions(){return {
  getCurrent:id=>state.players.find(p=>p.id===id),
  onApply:async({incoming,expectedRevision,copy})=>{
    const current=state.players.find(p=>p.id===incoming.character.id),reviewSnapshot=current?JSON.stringify(playerCharacter(current)):null;
    if(!copy&&(current?await characterRevision(current):null)!==expectedRevision)throw Error('Karaktären har ändrats sedan granskningen öppnades. Stäng och granska importen igen.');
    const latest=state.players.find(p=>p.id===incoming.character.id);
    if(!copy&&(latest?JSON.stringify(playerCharacter(latest)):null)!==reviewSnapshot)throw Error('Karaktären ändrades under importen. Granska den igen.');
    const replacement=playerCharacter(incoming.character);if(copy)replacement.id=uid();
    commitCharacterChange(next=>{
      const existing=next.players.find(p=>p.id===replacement.id);
      if(existing)Object.assign(existing,replacement);
      else{
        if([...next.npcs,...next.places,...next.campaigns,...next.adventures].some(item=>item.id===replacement.id))replacement.id=uid();
        next.players.push(replacement);next.campaigns.find(c=>c.id===next.activeCampaignId).playerIds.push(replacement.id);
      }
    },'Karaktären importerades.');
  }
};}
const ui={view:'generator',adventureId:null,search:'',npcFilter:'all',generator:{family:'scenario',format:'epic',story:'Slumpa',realm:'human',scenarioLength:'long',seed:''},causalSelections:{},causalExpanded:{},partSelections:{},variantChoices:{},lastAdventureChange:null,npcDraft:null,placeKind:'Slumpa',placeGeneratorKind:'Värdshus',placeArchived:false,encounter:{terrain:'Skog',kind:'Blandat',difficulty:'Medel'},desk:{adventureId:null,selection:null,positions:{},collapsed:{},traits:{},zoom:1},toastTimer:null};
if(state.draft?.adventure.scenario)ui.generator={family:'scenario',...scenarioSelections(state.draft.adventure)};
const main=document.getElementById('main'),modal=document.getElementById('modal');
let onSubmit=null,modalReturn=null,saveTimer;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
  compass:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4 6-3 5-5 3 3-5 5-3ZM12 2v3m0 14v3M2 12h3m14 0h3',
  dice:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 12 9-12M3 17l9-12 9 12M12 2v3m0 14v3',
  home:'M3 4h7v7H3Zm11 0h7v7h-7ZM3 15h7v6H3Zm11 0h7v6h-7Z',
  book:'M4 20V5a2 2 0 0 1 2-2h14v19H6a2 2 0 0 1 0-4h14M8 7h8m-8 4h5',
  people:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.9M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3-4a4 4 0 0 1 0 8',
  person:'M20 21v-2a7 7 0 0 0-14 0v2M17 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  swords:'M3 3l5 1 11 12-3 3L4 8Zm11 18 7-7m-3 4 3 3M14 7l6-4 1 1-4 6m-7 4-6 7-1-1 5-6',
  spark:'m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5ZM20 2v4m-2-2h4',
  plus:'M12 5v14M5 12h14',close:'m6 6 12 12M18 6 6 18',chevron:'m9 6 6 6-6 6',
  play:'M8 4v16l13-8Z',edit:'m4 16-1 5 5-1L21 7l-4-4Zm10-10 4 4',
  check:'m5 12 4 4L19 6',memory:'M3 10a9 9 0 1 1 2 8M3 4v6h6m3-3v6l4 2',
  lock:'M6 10h12v11H6Zm3 0V6a3 3 0 0 1 6 0v4',unlock:'M6 10h12v11H6Zm3 0V6a3 3 0 0 1 6 0',
  like:'M7 10v12H3V10Zm0 0 5-8c2 0 3 2 2 5l-1 3h6c2 0 3 1 2 4l-2 6c0 1-1 2-3 2H7',
  dislike:'M7 14V2H3v12Zm0 0 5 8c2 0 3-2 2-5l-1-3h6c2 0 3-1 2-4l-2-6c0-1-1-2-3-2H7',
  shuffle:'M3 5h3l12 14h3M3 19h3L18 5h3m-4-4 4 4-4 4m0 6 4 4-4 4',
  search:'m16 16 5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  settings:'M4 7h16M4 17h16M8 4v6m8 4v6',download:'M12 3v12m-4-4 4 4 4-4M4 17v4h16v-4',upload:'M12 16V4m-4 4 4-4 4 4M4 17v4h16v-4',
  map:'m9 3-7 4v14l7-4 6 4 7-4V3l-7 4Zm0 0v14m6-10v14',leaf:'M21 3C8 1 1 8 5 16s18 3 16-13ZM4 21l12-12',anchor:'M12 8v14M4 12H1c0 6 5 10 11 10s11-4 11-10h-3M16 5a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  flag:'M4 22V3c6-4 10 4 16 0v11c-6 4-10-4-16 0',menu:'M3 6h18M3 12h18M3 18h18',archive:'M3 3h18v5H3Zm2 5v13h14V8m-10 5h6',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 3',shield:'m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6Z',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7'
};
const icon=(name,cls='')=>'<svg class="'+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+(paths[name]??paths.dice)+'"/></svg>';
const btn=(label,action,p={},cls='',glyph='',attrs='')=>'<button type="button" class="btn '+cls+'" '+attrs+' data-action="'+action+'" data-p="'+esc(JSON.stringify(p))+'">'+(glyph?icon(glyph):'')+esc(label)+'</button>';
const ib=(label,action,p={},glyph='edit')=>'<button type="button" class="icon-btn small" title="'+esc(label)+'" aria-label="'+esc(label)+'" data-action="'+action+'" data-p="'+esc(JSON.stringify(p))+'">'+icon(glyph)+'</button>';
const link=(label,action,p={})=>'<button type="button" class="text-link" data-action="'+action+'" data-p="'+esc(JSON.stringify(p))+'">'+esc(label)+'</button>';
const badge=(text,cls='')=>'<span class="badge '+cls+'">'+esc(text)+'</span>';
const initial=(name,tone=0)=>'<span class="initials tone-'+tone+'">'+esc(name.split(' ').map(n=>n[0]).slice(0,2).join(''))+'</span>';
const field=(label,name,value='',attrs='')=>'<label>'+esc(label)+'<input name="'+name+'" value="'+esc(value)+'" '+attrs+'></label>';
const area=(label,name,value='',attrs='',limit=12000)=>'<label>'+esc(label)+'<textarea name="'+name+'" maxlength="'+limit+'" '+attrs+'>'+esc(value)+'</textarea></label>';
const select=(label,name,choices,value,attrs='')=>'<label>'+esc(label)+'<select aria-label="'+esc(label)+'" name="'+name+'" '+attrs+'>'+choices.map(v=>{const [val,text,disabled]=Array.isArray(v)?v:[v,v,false];return '<option value="'+esc(val)+'"'+(val===value?' selected':'')+(disabled?' disabled':'')+'>'+esc(text)+'</option>';}).join('')+'</select></label>';
const pair=(a,b)=>'<div class="pair">'+a+b+'</div>';
const empty=(title,body='',actions='')=>'<div class="empty large-empty">'+icon('compass')+'<h2>'+esc(title)+'</h2>'+(body?'<p>'+esc(body)+'</p>':'')+actions+'</div>';
const head=(title,description,actions='',eyebrow='DIN ARBETSYTA')=>'<div class="page-head"><div><div class="eyebrow">'+eyebrow+'</div><h1>'+esc(title)+'</h1><p>'+esc(description)+'</p></div><div class="actions">'+actions+'</div></div>';
const panelHead=(title,actions='')=>'<div class="panel-head"><h2>'+esc(title)+'</h2><div class="actions">'+actions+'</div></div>';
const activeCampaign=()=>state.campaigns.find(c=>c.id===state.activeCampaignId);
const campaignAdventures=c=>state.adventures.filter(a=>a.campaignId===c.id);
const groupPlayers=c=>state.players.filter(p=>c.playerIds.includes(p.id));
const displayDate=value=>new Intl.DateTimeFormat('sv-SE',{day:'numeric',month:'short',year:'numeric',timeZone:'Europe/Stockholm'}).format(new Date(value));
const text=(value,a,draft=null)=>esc(resolveText(value,a,state,draft));
const currentAdventure=()=>state.adventures.find(a=>a.id===ui.adventureId)??campaignAdventures(activeCampaign()).find(a=>a.status==='Pågår')??campaignAdventures(activeCampaign())[0];
function notify(message){const toast=document.getElementById('toast');toast.textContent=message;clearTimeout(ui.toastTimer);ui.toastTimer=setTimeout(()=>toast.textContent='',4000);}
function persist(message='',redraw=true){clearTimeout(saveTimer);refreshPartyData(state);try{localStorage.setItem(KEY,JSON.stringify(state));characterWorkspaceSnapshot=localStorage.getItem(KEY);storageError='';}catch{storageError='Kunde inte spara på enheten. Exportera en säkerhetskopia innan du stänger sidan.';}if(message)notify(storageError||message);if(redraw)render();else document.querySelectorAll('[data-save-indicator]').forEach(el=>el.textContent=storageError?'Kunde inte spara':'Sparat på den här enheten');}
function queueSave(){clearTimeout(saveTimer);saveTimer=setTimeout(()=>persist('',false),250);}
window.addEventListener('beforeunload',()=>{if(saveTimer)persist('',false);});
function go(view,p={}){if(saveTimer)persist('',false);ui.view=view;ui.search='';Object.assign(ui,p);document.body.classList.remove('menu-open');render();main.focus({preventScroll:true});window.scrollTo(0,0);}
const navItems=[['overview','Översikt','home'],['campaigns','Kampanjer','book'],['play','Spelledarläge','play'],['generator','Äventyrsgenerator','spark'],['places','Platsbibliotek','map'],['npcs','NPC-bibliotek','person'],['names','Namngenerator','edit'],['items','Magiska föremål','spark'],['players','Spelarbibliotek','people'],['encounters','Slumpmöten','swords'],['dice','Tärningar','dice']];
function render(){
  const previousPanel=main.querySelector("[data-causal-panel]");if(previousPanel&&typeof previousPanel.open==='boolean')ui.causalExpanded[previousPanel.dataset.causalPanel]=previousPanel.open;
  const c=activeCampaign(),selected=ui.view==='adventure'?'campaigns':ui.view;
  document.getElementById('sidebar').innerHTML='<div class="brand"><span class="brand-mark">'+icon('dice')+'</span><div><strong>Äventyrsklubben</strong><small>FÖR DIG BAKOM SKÄRMEN</small></div></div>'+
    '<div><p class="nav-label">Vid spelbordet</p><nav class="nav" aria-label="Kampanj">'+navItems.slice(0,3).map(navButton).join('')+'</nav></div>'+
    '<div><p class="nav-label">Förbered & skapa</p><nav class="nav" aria-label="Verktyg">'+navItems.slice(3).map(navButton).join('')+'</nav></div>'+
    '<div class="side-footer"><span class="side-badge">Situationer & spel</span><nav class="nav">'+navButton(['settings','Säkerhetskopia','download'])+'</nav><p data-save-indicator>'+(storageError?'Sparandet behöver din hjälp':'Sparas på den här enheten')+'</p></div>';
  function navButton([view,label,glyph]){return '<button type="button" data-action="nav" data-p="'+esc(JSON.stringify({view}))+'"'+(selected===view?' aria-current="page"':'')+'>'+icon(glyph)+label+'</button>';}
  document.getElementById('topbar').innerHTML='<div class="crumb">'+btn('','menu',{},'ghost mobile-toggle','menu')+'<span>Aktiv kampanj</span>'+icon('chevron')+'<label><span class="sr-only">Välj aktiv kampanj</span><select id="active-campaign">'+state.campaigns.map(item=>'<option value="'+esc(item.id)+'"'+(item.id===c.id?' selected':'')+'>'+esc(item.name)+'</option>').join('')+'</select></label></div>'+
    '<div class="top-actions">'+btn('Tärningar','dice-modal',{},'ghost','dice')+btn('Spela','nav',{view:'play'},'primary','play')+'<span class="avatar" title="Dungeon Master">DM</span></div>';
  const views={overview:overviewView,campaigns:campaignsView,generator:scenarioGeneratorView,adventure:savedAdventureView,npcs:npcsView,names:()=>head('Namn som hör hemma.','Personer och platser med egna ljud och igenkännbara namnformer.','','NAMNGENERATOR')+namesMarkup(ui.nameOptions,state.nameDraft),items:()=>head('Fynd värda en historia.','Magiska vapen och föremål med etablerade 5e-regler och plats för egna kopplingar.','','MAGISKA FÖREMÅL')+itemsMarkup(ui.itemOptions,state),places:placesView,players:playersView,encounters:encountersView,dice:diceView,play:playView,settings:settingsView};
  main.innerHTML=(storageError||initialError?'<div class="save-failure" role="alert">'+esc(storageError||initialError)+'</div>':'')+(views[ui.view]??overviewView)(c)+'<div class="split-footer"><span>Äventyrsklubben · Situationer & spel</span><span data-save-indicator>Sparat innehåll stannar på den här enheten · Export finns under Säkerhetskopia</span></div>';
  if(typeof requestAnimationFrame==='function')requestAnimationFrame(updateDeskLinks);
}
function adventureCard(a){return '<article class="adventure-card"><div class="sigil">'+icon(a.terrain==='Skog'?'leaf':a.terrain==='Kust'?'anchor':'map')+'</div><div class="card-body"><div class="actions">'+badge(a.status,a.status==='Pågår'?'gold':'dim')+'<span class="meta">'+'Miljö: '+esc(a.terrain)+' · Spelton: '+esc({Mysterium:'Undersökande',Hjältedåd:'Heroisk',Intrig:'Intrigfylld'}[a.theme]??a.theme)+'</span></div><h3>'+esc(a.title)+'</h3><div class="meta"><span>'+esc(partyLevelText(adventureParty(state,a)))+'</span><span>'+a.scenes.length+' scener</span><span>'+a.scenes.filter(s=>s.done).length+' spelade</span></div><p>'+text(a.hook,a)+'</p><div class="actions">'+btn('Öppna äventyret','open-adventure',{id:a.id},'small ghost','book')+btn(a.status==='Pågår'?'Fortsätt spela':'Spela äventyret','play-adventure',{id:a.id},'small','play')+'</div></div></article>';}
function overviewView(c){
  const adventures=campaignAdventures(c),players=groupPlayers(c),hasScenarioDraft=!!state.draft?.adventure?.scenario,npcIds=new Set(adventures.flatMap(a=>a.cast.map(s=>s.npcId))),memories=state.npcs.flatMap(n=>n.memories.filter(m=>m.campaignId===c.id).map(m=>({npc:n,memory:m}))).sort((a,b)=>b.memory.updatedAt.localeCompare(a.memory.updatedAt));
  return head('Ditt nästa kapitel.','Allt du behöver för att förbereda, improvisera och spela.',btn(hasScenarioDraft?'Fortsätt med utkastet':'Skapa äventyr','quick-adventure',{},'primary','spark'),'VÄLKOMMEN TILL SPELBORDET')+
    '<div class="welcome"><div><div class="eyebrow">AKTIV KAMPANJ</div><h2>'+esc(c.name)+'</h2><p>'+esc(c.description||'Din värld, dina spelare och berättelsen ni skapar tillsammans.')+'</p><div class="actions">'+btn('Öppna spelledarläget','nav',{view:'play'},'primary','play')+btn('Kampanjanteckningar','campaign-notes',{},'ghost','edit')+'</div></div>'+icon('compass','compass')+'</div>'+
    '<div class="stats">'+[[icon('book'),adventures.length,'Äventyr i kampanjen'],[icon('people'),players.length,'Rollpersoner'],[icon('person'),npcIds.size,'Återkommande NPC:er']].map(([glyph,count,label])=>'<div class="stat">'+glyph+'<div><strong>'+count+'</strong><small>'+label+'</small></div></div>').join('')+'</div>'+
    '<div class="grid"><div class="stack"><section class="panel">'+panelHead('Kampanjens äventyr',btn(hasScenarioDraft?'Utkast':'Nytt','nav',{view:'generator'},'small ghost','plus'))+(adventures.length?adventures.map(adventureCard).join(''):empty('Ett oskrivet kapitel','Skapa ett äventyr och spara det här.',btn('Generera äventyr','quick-adventure',{},'primary','spark')))+'</section><div class="quick-grid">'+[['Ett nytt ansikte','NPC:er med röst och drivkraft','npcs','person'],['Ett oväntat möte','När vägen tar en annan vändning','encounters','swords'],['Låt tärningarna tala','Snabba slag, fördel och nackdel','dice','dice']].map(([label,desc,view,glyph])=>'<button class="quick-card" data-action="nav" data-p="'+esc(JSON.stringify({view}))+'">'+icon(glyph)+'<strong>'+label+'</strong><p>'+desc+'</p></button>').join('')+'</div></div>'+
    '<div class="stack"><section class="panel">'+panelHead('Runt bordet',ib('Hantera spelare','party',{},'plus'))+(players.length?players.map((p,i)=>'<div class="person-row">'+initial(p.name,i%4)+'<div class="card-body"><strong>'+esc(p.name)+'</strong><small>'+esc(p.className)+' · Nivå '+p.level+' · '+esc(p.player)+'</small></div>'+badge(p.hp+'/'+p.maxHp+' HP','dim')+'</div>').join(''):'<p class="muted">Koppla rollpersoner från spelarbiblioteket.</p>')+'</section><section class="panel">'+panelHead('De minns er',icon('memory'))+'<p class="library-hint">Mötesminnen skapas automatiskt när scener spelas.</p>'+(memories.length?memories.slice(0,2).map(({npc,memory})=>'<div class="memory-note">'+link(npc.name,'npc-profile',{id:npc.id})+'<p>'+esc(memory.notes||'Deltog i '+memory.sceneTitle+'.')+'</p><small>'+esc(displayDate(memory.startedAt))+' · '+(memory.completed?'Scenen spelad':'Möte pågår')+'</small></div>').join(''):'<div class="memory-note"><small>Första mötet börjar i spelledarläget</small><p>NPC-kortet sparar scen, deltagare och dina händelsenoteringar. Nästa gång finns historiken kvar.</p></div>')+'</section></div></div>';
}
function campaignsView(){return head('Dina kampanjer','Varje kampanj samlar sina äventyr, spelare, möten och anteckningar.',btn('Ny kampanj','campaign-form',{},'primary','plus'),'VÄRLDAR ATT ÅTERVÄNDA TILL')+'<div class="cards">'+state.campaigns.map((c,i)=>'<article class="panel campaign-card"><div class="actions">'+icon('map')+'<span class="push">'+(c.id===state.activeCampaignId?badge('Aktiv kampanj','gold'):'')+'</span></div><h3>'+esc(c.name)+'</h3><p>'+esc(c.description||'Ett nytt äventyr väntar på sin början.')+'</p><div class="meta"><span>'+campaignAdventures(c).length+' äventyr</span><span>'+c.playerIds.length+' spelare</span></div><div class="actions rule-line">'+btn('Öppna kampanj','select-campaign',{id:c.id},'primary small','book')+btn('Redigera','campaign-form',{id:c.id},'ghost small','edit')+'</div></article>').join('')+'</div>';}
function roleBrief(a,slot){if(isSituation(a))return a.situation.actors.find(actor=>actor.key===slot.key)?.goal??slot.need;return a.storyKey?({guide:'Vill [ctx.goal].',witness:'[witness] [fl.method.knowledge].',opponent:'[opponent] [fl.motive.action].'}[slot.key]):slot.need;}
function castMarkup(a,draft=null,editable=true){if(a.scenario)editable=false;return '<section class="panel">'+panelHead('Äventyrets NPC:er',badge('Delade kort','dim'))+'<p class="library-hint">Samma person behåller sitt mötesminne.'+(editable?' Rollbyten gäller det här äventyret.':'')+'</p>'+a.cast.map(slot=>{
  const npc=personFor(state,a,slot.key,draft);if(!npc)return '';
  const options=editable?suggestions(state,slot,a.campaignId||draft?.targetCampaignId||state.activeCampaignId,a.cast.map(s=>s.npcId)):[];
  return '<div class="cast-row" id="actor-'+esc(npc.id)+'"><div class="eyebrow">'+esc(slot.label)+'</div><div class="person-row">'+initial(npc.name)+'<div class="card-body"><strong>'+link(npc.name,'npc-profile',{id:npc.id,draft:!!draft})+'</strong><small>'+esc(npc.ancestry)+' · '+esc(npc.profession)+'</small></div>'+badge(npcMemoryCount(npc)+' minnen','dim')+'</div><p class="library-hint">'+text(roleBrief(a,slot),a,draft)+'</p>'+(isSituation(a)?causalActorMarkup(a.situation.actors.find(actor=>actor.key===slot.key),situationViewOptions(a,draft)):'<p class="field-help">Eget mål: '+esc(npc.goal)+'</p>')+(editable?'<div class="actions" style="margin-top:12px">'+btn('Byt NPC','swap-npc',{adventureId:a.id,slot:slot.key,draft:!!draft},'ghost small','shuffle') +'</div>':'')+(options[0]?'<div class="suggestion"><div><strong>'+icon('spark')+' '+esc(options[0].npc.name)+' kan passa</strong><p>'+esc(options[0].reasons.join(' · '))+'</p></div>'+btn('Välj','choose-npc',{adventureId:a.id,slot:slot.key,npcId:options[0].npc.id,draft:!!draft},'small ghost')+'</div>':'')+'</div>';
}).join('')+'</section>';}
function situationViewOptions(a,draft=null,extra={}){return {esc,btn,text:(value,plain=false)=>plain?resolveText(value,a,state,draft):text(value,a,draft),placeLink:id=>{const place=findPlace(id);return place?link(place.name,'place-profile',{id}):'';},...extra};}
function playedOutcomes(items,context=null){return outcomesMarkup(items,{esc,btn,displayDate,context});}
function storyMarkup(a,draft=null){if(a.scenario)return scenarioStoryMarkup(a,draft);if(isSituation(a))return causalStory(a,draft);const party=adventureParty(state,a,draft?.targetCampaignId??a.campaignId??state.activeCampaignId);return '<section class="panel story"><div class="story-title"><div class="actions">'+badge(draft?'Nytt äventyrsfrö':a.status,draft?'gold':'dim')+'<span class="meta">'+'Miljö: '+esc(a.terrain)+' · Spelton: '+esc({Mysterium:'Undersökande',Hjältedåd:'Heroisk',Intrig:'Intrigfylld'}[a.theme]??a.theme)+' · '+esc(a.type||'Äventyr')+'</span></div><h2>'+esc(a.title)+'</h2><p class="eyebrow story-overview-label">Överblick för DM</p><p>'+text(a.hook,a,draft)+'</p></div>'+flavourPanel(a,draft)+'<div class="story-facts">'+[['Bakom kulisserna',a.secret],['Vad står på spel?',a.stakes],['Belöning & fortsättning',a.reward],['Spelton',themeGuidance[a.theme]||'Låt gruppens val styra vad som händer.']].map(([label,value])=>'<div class="fact"><div class="eyebrow">'+label+'</div><p>'+text(value,a,draft)+'</p></div>').join('')+'</div>'+situationOverviewMarkup(a,situationViewOptions(a,draft))+'<div><div class="panel-head"><h3>Scener att spela</h3><span class="meta">'+esc(partySummary(party))+'</span></div><div class="scene-list">'+a.scenes.map((s,i)=>'<article class="scene-card" id="scene-'+s.id+'"><div class="panel-head"><h3><span class="scene-number">'+(s.done?icon('check'):i+1)+'</span>'+text(s.title,a,draft)+'</h3>'+ib('Redigera scen','edit-scene',{adventureId:a.id,sceneId:s.id,draft:!!draft})+'</div><p>'+text(s.text,a,draft)+'</p>'+(findPlace(s.placeId)?'<p class="field-help">Platskort: '+link(findPlace(s.placeId).name,'place-profile',{id:s.placeId})+'</p>':'')+sceneOptionsMarkup(a,s,situationViewOptions(a,draft))+'</article>').join('')+'</div></div>'+(draft?'<div class="story-actions">'+btn('Miljö & upplägg','reroll-parts',{id:a.id,draft:true},'ghost','shuffle')+select('Spara i kampanj','save-campaign',state.campaigns.map(c=>[c.id,c.name]),draft.targetCampaignId??state.activeCampaignId,'id="save-campaign"')+btn('Spara i kampanj','save-adventure',{},'primary','book')+'</div>':'<div class="story-actions">'+btn('Miljö & upplägg','reroll-parts',{id:a.id},'ghost','shuffle')+btn('Redigera överblick','edit-adventure',{id:a.id},'ghost','edit')+btn('Flytta till kampanj','move-adventure',{id:a.id},'ghost','book')+'</div>')+'</section>';}
function scenarioSelections(a){
  const {format,story,length,seed,seedExplicit,realmChoice='human'}=a.scenario;
  return {format,story,realm:realmChoice,scenarioLength:length,seed:seedExplicit?seed:''};
}
function scenarioGeneratorView(){
  const {format='epic',story='Slumpa',realm='human',scenarioLength='long',seed=''}=ui.generator;
  const a=state.draft?.adventure?.scenario?state.draft.adventure:null,stories=scenarioStories.filter(item=>item.format===format);
  return head('Generera ett scenario','Välj ett format och den situation gruppen ska möta.','','ÄVENTYRSGENERATOR')+
    '<div class="generator-layout"><section class="panel generator-controls"><h2>Upplägg</h2><form id="adventure-generator" class="fields">'+
    '<input type="hidden" name="family" value="scenario">'+select('Format','format',Object.entries(scenarioFormats).map(([id,item])=>[id,item.label]),format)+
    select('Rike','realm',[['Slumpa','Slumpa rike'],...Object.entries(scenarioRealms).map(([id,item])=>[id,item.label])],realm)+
    select('Grundhistoria i formatet','story',[['Slumpa','Slumpa'],...stories.map(item=>[item.id,scenarioStoryLabel(item,realm)])],story)+
    select('Textlängd för överblicken','scenarioLength',scenarioLengths,scenarioLength)+
    field('Slumptalsfrö · lämna tomt för nytt','seed',seed,'maxlength="120" autocomplete="off"')+
    btn('Skapa scenariot','generate-scenario',{},'primary','spark')+'<p class="error" role="alert"></p></form></section>'+
    '<div class="stack" id="scenario-result" tabindex="-1" aria-label="Scenariots förhandsvisning">'+
    (a?storyMarkup(a,state.draft)+castMarkup(a,state.draft):'<section class="panel"><h2>Spelarstart och stöd för DM</h2><p>Scenariot ger dig uppläsningstext, ledtrådar på spelplatserna och följder av olika handlingsvägar.</p></section>')+'</div></div>';
}
function scenarioStoryMarkup(a,draft){
  const options=situationViewOptions(a,draft);
  const {entry}=Object.fromEntries(a.scenes.map(s=>[s.key,s]));
  const shuffle=draft?btn('Slumpa textarketyper','scenario-archetypes',{},'small ghost','shuffle'):'';
  const briefControls=draft&&a.scenario.epicBrief
    ? '<div class="actions" aria-label="Byt delar av scenariot">'+epicBriefParts
      .filter(([key])=>({crisis:a.scenario.epicBrief.playableCrises,cause:a.scenario.epicBrief.playableCauses,
        refuge:a.scenario.epicBrief.playableRefuges})[key]??['method','expert'].includes(key))
      .map(([key,label])=>btn(label,'scenario-brief-part',{key},'small ghost')).join('')+'</div>' : '';
  const actions=draft
    ? select('Spara i kampanj','save-campaign',state.campaigns.map(c=>[c.id,c.name]),draft.targetCampaignId??state.activeCampaignId,'id="save-campaign"')+
      btn('Spara i kampanj','save-adventure',{},'primary','book')
    : btn('Redigera överblick','edit-adventure',{id:a.id},'ghost','edit')+btn('Flytta till kampanj','move-adventure',{id:a.id},'ghost','book');
  return '<section class="panel story">'+panelHead(a.title,shuffle)+
    (a.scenario.realm?'<p class="meta">'+esc(scenarioRealms[a.scenario.realm].label)+'</p>':'')+
    scenarioBriefMarkup(a,options,briefControls)+
    '<div><h3>Spelarversion</h3><div class="read-aloud"><p class="eyebrow">Läs upp vid start</p><p>'+text(entry.read,a,draft)+'</p>'+
    (a.scenario.version===1?'<p>'+text(a.scenario.fields.assignment,a,draft)+'</p>':'')+'</div></div>'+
    '<div><h3>Utgångsläge</h3><p>'+text(a.hook,a,draft)+'</p></div>'+
    '<div><h3>Vad DM vet</h3><p>'+text(a.secret,a,draft)+'</p><p>'+text(a.stakes,a,draft)+'</p></div>'+
    scenarioOverviewMarkup(a,options)+
    '<div><h3>Spelplatser och ledtrådar</h3><div class="scene-list">'+a.scenes.map(scene=>{
      const card=findPlace(scene.placeId);
      return '<article class="scene-card" id="scene-'+esc(scene.id)+'"><div class="panel-head"><h4>'+text(scene.title,a,draft)+'</h4>'+
        ib('Redigera scen','edit-scene',{adventureId:a.id,sceneId:scene.id,draft:!!draft})+'</div><p>'+text(scene.text,a,draft)+'</p>'+
        '<p><strong>Ledtråd</strong> '+text(scene.clue,a,draft)+'</p><p><strong>Att spela på</strong> '+text(scene.challenge,a,draft)+'</p>'+
        (card?link('Öppna platskort','place-profile',{id:card.id}):'')+
        scenarioSceneMarkup(a,scene,options)+'</article>';
    }).join('')+'</div></div><div class="story-actions">'+actions+'</div></section>';
}
function savedAdventureView(){const a=currentAdventure();if(!a)return empty('Inget äventyr ännu','Skapa ett äventyr att lägga i kampanjen.',btn('Generera äventyr','quick-adventure',{},'primary','spark'));return head(a.title,'Ett sparat äventyr i '+state.campaigns.find(c=>c.id===a.campaignId).name+'.',btn('Spela äventyret','play-adventure',{id:a.id},'primary','play'),'KAMPANJENS ÄVENTYR')+'<div class="grid"><div class="stack">'+storyMarkup(a)+placeCardsMarkup(a)+'<section class="panel">'+panelHead('Förberedelser & egna anteckningar')+'<textarea class="campaign-notes" data-note="adventure" data-id="'+a.id+'" aria-label="Äventyrsanteckningar" maxlength="12000" placeholder="Egna kopplingar, föremål, lösa trådar…">'+esc(a.notes)+'</textarea><span class="autosave-label">'+icon('check')+' Sparas automatiskt</span></section></div>'+castMarkup(a)+'</div>';}
function npcsView(c){const adventures=campaignAdventures(c),inCampaign=new Set(adventures.flatMap(a=>a.cast.map(s=>s.npcId))),query=ui.search.toLocaleLowerCase('sv-SE');const npcs=state.npcs.filter(n=>(ui.npcFilter==='archived'?n.archived:!n.archived)&&(ui.npcFilter!=='campaign'||inCampaign.has(n.id))&&[n.name,n.profession,n.ancestry,n.tags.join(' ')].join(' ').toLocaleLowerCase('sv-SE').includes(query));return head('Ansikten med en historia.','NPC-kort med utseende, spelstöd och ett automatiskt minne av möten.',btn('Generera NPC','npc-generator',{},'primary','spark')+btn('Skapa själv','npc-form',{},'ghost','plus'),'NPC-BIBLIOTEK')+'<div class="filters"><div class="tabs">'+[['all','Alla'],['campaign','I kampanjen'],['archived','Arkiv']].map(([tab,label])=>btn(label,'npc-filter',{tab},'small '+(ui.npcFilter===tab?'active':''))).join('')+'</div><label class="search-wrap">'+icon('search')+'<span class="sr-only">Sök NPC</span><input id="library-search" value="'+esc(ui.search)+'" placeholder="Sök namn, yrke eller egenskap…" autocomplete="off"></label></div><div id="library-results">'+(npcs.length?'<div class="cards">'+npcs.map((n,i)=>'<article class="panel character-card"><div class="person-row">'+initial(n.name,i%4)+'<div><h3>'+esc(n.name)+'</h3><small>'+esc(n.ancestry)+' · '+esc(n.profession)+'</small></div></div><p>'+esc(n.appearance)+'</p>'+compactRelations(n)+'<div class="meta"><span>'+npcMemoryCount(n)+' mötesminnen</span><span>'+n.tags.slice(0,2).map(esc).join(' · ')+'</span></div><div class="actions">'+btn('Öppna kort','npc-profile',{id:n.id},'primary small','book')+btn('Redigera','npc-form',{id:n.id},'ghost small','edit')+'</div></article>').join('')+'</div>':empty('Inga NPC:er här ännu.','Generera någon ny eller ändra din sökning.'))+'</div>';}
function playersView(c){const query=ui.search.toLocaleLowerCase('sv-SE'),players=state.players.filter(p=>[p.name,p.player,p.className].join(' ').toLocaleLowerCase('sv-SE').includes(query));return head('Hjältarna runt bordet.','Samla rollpersoner och koppla dem till en eller flera kampanjer.',btn('Ny rollperson','player-form',{},'primary','plus')+btn('Importera karaktär','character-import',{},'ghost','upload')+'<a class="btn ghost" href="portal.html">Spelarportal</a>'+btn('Välj kampanjgrupp','party',{},'ghost','people'),'SPELARBIBLIOTEK')+'<div class="filters"><label class="search-wrap">'+icon('search')+'<span class="sr-only">Sök rollperson</span><input id="library-search" value="'+esc(ui.search)+'" placeholder="Sök rollperson eller spelare…" autocomplete="off"></label></div><div id="library-results">'+(players.length?'<div class="cards">'+players.map((p,i)=>'<article class="panel character-card"><div class="person-row">'+initial(p.name,i%4)+'<div><h3>'+esc(p.name)+'</h3><small>'+esc(p.player||'Spelare ej angiven')+'</small></div></div><div class="actions">'+badge('Nivå '+p.level)+badge(p.className,'dim')+(c.playerIds.includes(p.id)?badge('I kampanjen','gold'):'')+'</div><p>'+esc(p.ancestry)+'<br>'+esc(p.notes)+'</p><div class="meta"><span>'+p.hp+'/'+p.maxHp+' HP</span><span>AC '+p.ac+'</span><span>Initiativ '+(p.initiative>=0?'+':'')+p.initiative+'</span></div><div class="actions">'+btn('Öppna / redigera','player-form',{id:p.id},'ghost small','edit')+btn('Dela karaktär','character-share',{id:p.id},'ghost small','upload')+btn(c.playerIds.includes(p.id)?'Ta ur gruppen':'Lägg i gruppen','toggle-player',{id:p.id},'small',c.playerIds.includes(p.id)?'check':'plus')+'</div></article>').join('')+'</div>':empty('Gruppen väntar.','Lägg till din första rollperson.'))+'</div>';}
function encounterResult(result,saved=false){return '<div class="actions">'+badge(result.kind,'gold')+badge(result.terrain,'dim')+'</div><h2 class="result-title">'+esc(result.title)+'</h2><p class="pre">'+esc(result.opening)+'</p>'+(result.kind==='Strid'?'<div class="budget"><strong>'+result.xp.toLocaleString('sv-SE')+' av '+result.budget.toLocaleString('sv-SE')+' XP</strong>Budgettak för '+esc(result.difficulty.toLocaleLowerCase('sv-SE'))+' svårighetsgrad · 5e (2024).</div><div class="encounter-groups">'+result.groups.map(g=>'<div class="enemy"><strong>'+g.count+' × '+esc(g.name)+'</strong><div class="meta" style="margin-top:8px"><span>'+g.hp+' HP</span><span>AC '+g.ac+'</span><span>'+esc(g.attack??'Anfall')+' +'+g.bonus+'</span><span>'+esc(g.damage)+' per träff</span></div><p>'+esc(g.tactics)+'</p>'+(g.monsterId&&monsterById(g.monsterId)?'<p class="field-help">'+esc(g.edition)+' · '+g.attacks+' grundanfall per Multiattack/runda. Särskilda förmågor följer källan.</p><a href="'+esc(monsterById(g.monsterId).source)+'" target="_blank" rel="noopener">5e-statblock · '+esc(g.name)+'</a>':'<p class="field-help">Äldre sparat motstånd. Ingen verifierad 5e-källkoppling finns för den här profilen.</p>')+'</div>').join('')+'</div>':'')+'<div class="actions rule-line">'+(result.kind==='Strid'?btn('Lägg i initiativet','encounter-combat',{id:result.id,saved},'primary','swords'):'')+(!saved?btn('Spara i kampanjen','save-encounter',{},'ghost','book'):badge('Sparat i kampanjen','dim'))+'</div>';}
function encountersView(c){
  const party=campaignParty(state,c.id),mode=ui.encounter.partyMode??'campaign',levels=ui.encounter.partyLevels??party.levels.join(', ');
  return head('När vägen tar en vändning.','Strid, sociala möten och upptäckter som går att spara och använda i kampanjen.','','SLUMPMÖTEN')+
    '<div class="generator-layout"><section class="panel generator-controls"><h2>På vägen</h2><p class="field-help">Varje rollpersons aktuella nivå räknas separat. Gruppsammansättningen hämtas från kampanjen.</p><form id="encounter-generator" class="fields">'+
    select('Miljö','terrain',terrains,ui.encounter.terrain)+select('Mötestyp','kind',['Blandat','Strid','Socialt','Upptäckt'],ui.encounter.kind)+select('Stridens svårighetsgrad','difficulty',['Låg','Medel','Hög'],ui.encounter.difficulty)+partyControls(party,mode,levels)+
    '<button type="submit" class="btn primary">'+icon('shuffle')+'Generera möte</button><p id="encounter-error" class="error" role="alert"></p><p class="field-help">Budgeten följer <a href="https://www.dndbeyond.com/sources/dnd/br-2024/dms-toolbox#XPBudgetperCharacter" target="_blank" rel="noopener">5e:s regler från 2024</a>. Nya stridsmöten använder etablerade 5e-varelser med spelvärden och källhänvisningar från SRD 5.2.1.</p></form></section><div class="stack"><section class="panel">'+
    (state.encounterDraft?encounterResult(state.encounterDraft):empty('Vad väntar runt hörnet?','Ett möte kan bli ett hinder, en allierad eller början på en helt annan historia.'))+'</section>'+
    (c.encounters.length?'<section class="panel">'+panelHead('Sparade möten')+c.encounters.map(e=>'<div class="person-row"><div class="card-body"><strong>'+esc(e.title)+'</strong><small>'+esc(e.kind)+' · '+esc(e.terrain)+'</small></div>'+btn('Öppna','open-encounter',{id:e.id},'small ghost','book')+'</div>').join('')+'</section>':'')+'</div></div>';
}
function diceResult(last){return last?'<div class="dice-result" role="status" aria-live="polite"><strong class="dice-total">'+last.total+'</strong><div><p class="muted">'+esc(last.expression)+'</p>'+last.groups.map(g=>'<div>'+g.faces.map(f=>'<span class="dice-face'+(f.kept?'':' dropped')+'" title="'+(f.kept?'Räknas':'Bortvalt')+'">'+f.value+'</span>').join('')+'</div>').join('')+(last.modifier?'<small class="muted">Modifikator '+(last.modifier>0?'+':'')+last.modifier+'</small>':'')+'</div></div>':'';}
function diceContent(){const last=state.diceHistory[0];return '<div class="dice-quick">'+[4,6,8,10,12,20,100].map(n=>btn('d'+n,'roll-dice',{expression:'1d'+n},'ghost')).join('')+'</div><div class="actions">'+btn('Fördel · 2d20','roll-dice',{expression:'2d20kh1'},'ghost','plus')+btn('Nackdel · 2d20','roll-dice',{expression:'2d20kl1'},'ghost')+'</div>'+diceResult(last)+'<form id="dice-form" class="fields" style="margin-top:20px">'+field('Tärningsuttryck','expression',last?.expression||'1d20','required maxlength="100" placeholder="2d6+3" autocomplete="off" spellcheck="false"')+'<p class="field-help">Exempel: 2d6+3, 1d20+5, 2d20kh1 (fördel) eller 2d20kl1 (nackdel).</p><button class="btn primary" type="submit">'+icon('dice')+'Slå tärningarna</button><p class="error" id="dice-error" role="alert"></p></form>'+(state.diceHistory.length>1?'<div class="rule-line"><p class="eyebrow" style="margin-bottom:12px">SENASTE SLAGEN</p><ul class="dice-history">'+state.diceHistory.slice(1,13).map(r=>'<li><span>'+esc(r.expression)+'</span><strong>'+r.total+'</strong>'+btn('Slå igen','roll-dice',{expression:r.expression},'small ghost','dice')+'</li>').join('')+'</ul></div>':'');}
function diceView(){return head('Ett slag kan ändra allt.','Snabba tärningsslag med resultat, enskilda tärningar och historik.','','TÄRNINGAR')+'<section class="panel" style="max-width:800px">'+diceContent()+'</section>';}
function diceModal(){showModal('Tärningar',diceContent(),null);modal.dataset.mode='dice';}
function playView(c){
  const all=campaignAdventures(c),a=all.find(a=>a.id===ui.adventureId)??all.find(a=>a.id===c.session?.adventureId&&!c.session.endedAt)??all[0];
  if(!a)return head('Dags att samlas.','Här möts äventyr, NPC:er och gruppens val.','','SPELLEDARLÄGE')+empty('Kampanjen behöver ett äventyr.','Generera ett frö och spara det i kampanjen för att börja spela.',btn('Generera äventyr','quick-adventure',{},'primary','spark'));
  if(a.campaignId!==c.id){ui.adventureId=null;return playView(c);}
  const session=c.session?.adventureId===a.id&&!c.session.endedAt?c.session:null;
  const sceneId=ui.previewSceneId&&a.scenes.some(s=>s.id===ui.previewSceneId)?ui.previewSceneId:session?.sceneId;
  const s=a.scenes.find(s=>s.id===sceneId)??a.scenes.find(s=>!s.done)??a.scenes[0],record=session?.records.find(r=>r.sceneId===s.id),playing=record&&session.sceneId===s.id;
  const previous=sceneHistory(state,a.id,s.id).filter(r=>r.sessionId!==session?.id);
  const previousNotes=previous.length?'<details class="scene-history"><summary>Tidigare spel av scenen · '+previous.length+'</summary>'+previous.map(r=>'<article class="memory-item"><strong>'+esc(displayDate(r.startedAt))+'</strong><p class="pre">'+esc(r.notes||'Inga händelsenoteringar sparades.')+'</p>'+playedOutcomes(r.outcomes)+'</article>').join('')+'</details>':'';
  const sceneNotes=s.notesSessionId&&s.notesSessionId!==session?.id?'':s.sessionNotes;
  const npcs=[...sceneRoleKeys(a,s,session?.world).map(key=>personFor(state,a,key)),...(s.extraNpcIds??[]).map(id=>findNPC(id))].filter(Boolean);
  if(a.scenario)return scenarioDeskView(c,a,session,s,{record,playing,previousNotes,sceneNotes,npcs});
  return head('Bakom skärmen.','Följ gruppens val. Anteckningar och mötesminnen sparas automatiskt.',btn('Initiativ','combat',{},'ghost','swords')+btn('Välj äventyr','choose-play-adventure',{},'ghost','book'),'SPELLEDARLÄGE')+'<div class="actions" style="margin-bottom:22px">'+badge(a.title,'gold')+badge(record?(playing?'Scenen spelas':'Tidigare spelad scen'):'Förhandsvisning','dim')+'<span class="meta">'+(session?'Spelmöte '+displayDate(session.startedAt):'Starta en scen för att börja spelmötet')+'</span></div><div class="play-shell"><nav class="panel play-scenes" aria-label="Äventyrets scener"><p class="eyebrow">'+(isSituation(a)?'PLATSER ATT SPELA':'ÄVENTYRETS SCENER')+'</p>'+a.scenes.map((item,i)=>'<button class="scene-nav '+(s.id===item.id?'active':'')+'" data-action="preview-scene" data-p="'+esc(JSON.stringify({id:item.id}))+'"'+(s.id===item.id?' aria-current="'+(a.situation?'location':'step')+'"':'')+'><span class="n">'+(item.done?'✓':isSituation(a)?icon('map'):String(i+1).padStart(2,'0'))+'</span><span>'+text(item.title,a)+'</span></button>').join('')+'<div class="rule-line">'+btn('Redigera äventyr','open-adventure',{id:a.id},'ghost small','edit')+'</div></nav><section class="panel play-content">'+(isSituation(a)?locationNetwork(a,{...situationViewOptions(a),play:true,currentKey:s.key}):'')+'<div class="eyebrow">'+(a.situation?esc(sceneKindLabels[s.kind]):'SCEN '+(a.scenes.indexOf(s)+1)+' AV '+a.scenes.length)+'</div><h2>'+text(s.title,a)+'</h2>'+readingMarkup(a,s,c.session?.adventureId===a.id?c.session.world:null,situationViewOptions(a))+'<div class="play-body">'+(findPlace(s.placeId)?'<div class="profile-block"><div class="eyebrow">PLATSKORT</div><h3 style="margin-top:9px">'+link(findPlace(s.placeId).name,'place-profile',{id:s.placeId})+'</h3><p>'+esc(findPlace(s.placeId).description)+'</p></div>':'')+'<div><h3>Utgångsläge</h3><p>'+text(s.text,a)+'</p></div><div><h3>Ledtråd & sanning</h3><p>'+text(s.clue,a)+'</p></div><div><h3>Att spela på</h3><p>'+text(s.challenge,a)+'</p></div>'+sceneOptionsMarkup(a,s,situationViewOptions(a,null,{play:true,active:!!playing,world:c.session?.adventureId===a.id?c.session.world:null}))+(isSituation(a)?causalSceneSupport(a,s,situationViewOptions(a)):'' )+(a.scenario?scenarioSceneMarkup(a,s,situationViewOptions(a,null,{play:true,active:!!playing}))+scenarioOverviewMarkup(a,situationViewOptions(a,null,{play:true})):'')+'<div><h3>Spelade utfall</h3>'+playedOutcomes(record?.outcomes,playing?{adventureId:a.id,sceneId:s.id}:null)+(playing?btn('Notera egen lösning eller följd','scene-outcome',{adventureId:a.id,sceneId:s.id},'ghost small','edit'):'<p class="field-help">Starta eller fortsätt scenen för att notera vad som faktiskt händer.</p>')+'</div>'+(!record?'<div class="memory-note"><p>Starta scenen när den faktiskt spelas. Då skapas mötesminnen för scenens NPC:er och kampanjens aktuella rollpersoner.</p></div>':'')+'<div class="actions">'+(!playing?btn(record?'Fortsätt spela scenen':'Börja spela scenen','start-scene',{adventureId:a.id,sceneId:s.id},'primary','play'):badge('Mötesminne aktivt','gold'))+(record?btn(s.done?'Scenen är klar':'Markera scen klar','complete-scene',{adventureId:a.id,sceneId:s.id},s.done?'ghost':'primary','check'):'')+'</div>'+(playing?'<div class="actions">'+btn('Avsluta äventyret med ett utfall','scene-outcome',{adventureId:a.id,sceneId:s.id,conclude:true},'ghost small','check')+'</div>':'')+previousNotes+'<label>'+(record?'Händelser under spel':'Anteckningar inför scenen')+'<textarea class="session-note" data-note="scene" data-adventure="'+a.id+'" data-id="'+s.id+'" maxlength="12000" placeholder="Vad gjorde gruppen? Vad lovades? Hur förändrades relationerna?">'+esc(sceneNotes)+'</textarea></label><span class="autosave-label">'+icon('memory')+(record?' Sparas automatiskt på berörda NPC-kort.':' Sparas som scenanteckning. Kopplas till minnet när scenen startas.')+'</span></div></section><aside class="stack cast-mini">'+(isSituation(a)?'<section class="panel">'+threatsMarkup(a,{...situationViewOptions(a),play:true,active:!!session,world:c.session?.adventureId===a.id?c.session.world:null,displayDate})+'</section>':'')+'<section class="panel"><p class="eyebrow">I SCENEN</p>'+npcs.map((n,i)=>'<div class="person-row">'+initial(n.name,i%4)+'<div>'+link(n.name,'npc-profile',{id:n.id})+'<small>'+esc(n.profession)+' · '+npcMemoryCount(n)+' minnen</small></div><p>'+esc(n.voice)+' '+esc(n.manner)+'</p>'+(isSituation(a)&&a.cast.some(slot=>slot.npcId===n.id)?causalActorMarkup(a.situation.actors.find(actor=>actor.key===a.cast.find(slot=>slot.npcId===n.id).key),situationViewOptions(a)):'')+relationSummary(n)+btn('Spelstöd & minne','npc-profile',{id:n.id},'small ghost','memory')+'</div>').join('')+'<p class="field-help rule-line">Behöver någon ansluta? '+link('Ta in NPC','scene-npc',{adventureId:a.id,sceneId:s.id})+'</p></section><section class="panel"><p class="eyebrow">GRUPPEN</p>'+groupPlayers(c).map((p,i)=>'<div class="person-row">'+initial(p.name,i%4)+'<div class="card-body"><strong>'+esc(p.name)+'</strong><small>'+esc(p.className)+' · AC '+p.ac+'</small></div>'+badge(p.hp+'/'+p.maxHp,'dim')+'</div>').join('')+'<div class="actions rule-line">'+btn('Hantera grupp','party',{},'ghost small','people')+btn('Slumpmöte','nav',{view:'encounters'},'ghost small','shuffle')+'</div>'+'<div class="rule-line"><p class="eyebrow" style="margin-bottom:10px">KAMPANJENS PLATSER</p>'+state.places.filter(p=>p.campaignIds.includes(c.id)&&!p.archived).map(p=>'<div class="person-row"><div>'+link(p.name,'place-profile',{id:p.id})+'<small>'+esc(p.kind)+'</small></div></div>').join('')+btn('Platsbibliotek','nav',{view:'places'},'small ghost','map')+'</div>'+(session?'<div class="rule-line">'+btn('Avsluta spelmötet','end-session',{},'ghost small','check')+'</div>':'')+'</section></aside></div>';
}
function deskPreferences(a){
  if(ui.desk.adventureId===a.id)return ui.desk;
  let saved={};try{saved=JSON.parse(localStorage.getItem('aventyrsklubben-desk-v1:'+a.id)||'{}');}catch{}
  ui.desk={adventureId:a.id,selection:saved.selection??null,positions:saved.positions??{},collapsed:saved.collapsed??{},traits:saved.traits??{},zoom:saved.zoom??1};
  return ui.desk;
}
function saveDeskPreferences(){
  try{localStorage.setItem('aventyrsklubben-desk-v1:'+ui.desk.adventureId,JSON.stringify({selection:ui.desk.selection,positions:ui.desk.positions,collapsed:ui.desk.collapsed,traits:ui.desk.traits,zoom:ui.desk.zoom}));}catch{}
}
function deskTag(label,kind=''){return '<span class="desk-tag '+kind+'">'+esc(label)+'</span>';}
function scenarioDeskCards(c,a,activeScene,session){
  const places=[...new Set(a.scenes.map(scene=>scene.placeId).filter(Boolean))].map(findPlace).filter(Boolean);
  const npcs=[...new Map(a.cast.map(slot=>[slot.npcId,personFor(state,a,slot.key)]).filter(([,npc])=>npc).concat((activeScene?.extraNpcIds??[]).map(id=>[id,findNPC(id)]).filter(([,npc])=>npc))).values()];
  const items=[{kind:'map',id:a.id,label:'Karta · '+a.title,default:{x:425,y:24}},
    ...a.scenes.map((scene,index)=>({kind:'scene',id:scene.id,scene,label:resolveText(scene.title,a,state),default:{x:35,y:230+index*225}})),
    ...npcs.map((npc,index)=>({kind:'person',id:npc.id,npc,label:npc.name,role:a.cast.find(slot=>slot.npcId===npc.id)?.label??npc.profession,default:{x:420,y:240+index*220}})),
    ...places.map((place,index)=>({kind:'place',id:place.id,place,label:place.name,default:{x:790,y:235+index*235}}))];
  return {places,npcs,items,markup:items.map(item=>{
    const key=item.kind+':'+item.id,position=ui.desk.positions[key]??item.default,collapsed=ui.desk.collapsed[key]??item.kind==='scene',selected=ui.desk.selection===key;
    const content=item.kind==='scene'?(()=>{
      const location=findPlace(item.scene.placeId),isActive=session?.sceneId===item.id&&!session.endedAt;
      return '<div class="desk-card scene-card-surface '+(isActive?'is-active':'')+'"><div class="desk-card-top"><span>'+badge(isActive?'Aktiv scen':'Scen','dim')+'</span><span class="meta">'+(location?esc(location.name):'Ingen plats')+'</span></div><h3>'+esc(item.label)+'</h3><div class="desk-prompt-label">Vad händer när scenen börjar?</div><div class="desk-prompt">'+text(item.scene.text,a)+'</div><blockquote class="desk-quote">'+text(item.scene.read,a)+'</blockquote><div class="desk-card-foot">'+badge(a.scenario.routes.filter(route=>route.sites.includes(item.scene.key)).length+' möjliga vägar','gold')+(item.scene.done?badge('Spelad','dim'):'')+'</div></div>';
    })():item.kind==='person'?(()=>{
      const hasKnowledge=!!(item.npc.secret||item.npc.knowledge),recruit=!!ui.desk.traits[item.id]?.recruit;
      return '<div class="desk-card person-card-surface"><div class="desk-portrait" role="img" aria-label="Porträttyta · '+esc(item.npc.name)+'"><span>PORTRÄTTYTA</span><strong>'+esc(item.npc.name.split(' ').map(part=>part[0]).slice(0,2).join(''))+'</strong></div><div class="desk-card-copy"><div class="eyebrow">'+esc(item.role)+'</div><h3>'+esc(item.npc.name)+'</h3><p>'+esc(item.npc.appearance||item.npc.profession)+'</p><div class="desk-tags">'+(hasKnowledge?deskTag('Vet något','is-green'):'')+(recruit?deskTag('Kan rekryteras','is-gold'):'')+'</div></div></div>';
    })():item.kind==='place'?'<div class="desk-card place-card-surface"><div class="desk-landscape" role="img" aria-label="Stämningsbild · '+esc(item.place.name)+'"><span>'+esc(item.place.kind)+' · STÄMNING</span></div><div class="desk-card-copy"><div class="eyebrow">Platskort</div><h3>'+esc(item.place.name)+'</h3><p>'+esc(item.place.description)+'</p><div class="desk-tags">'+deskTag(item.place.placeContext?.setting?({farm:'Jordbruksbygd',trade:'Handelsväg',coast:'Kust',mine:'Gruvbygd'}[item.place.placeContext.setting]??item.place.placeContext.setting):item.place.kind,'is-green')+deskTag('Öppna platskort','')+'</div></div></div>':(()=>{
      const labels=places.slice(0,4).map(place=>'<span>'+esc(place.name)+'</span>').join('');
      return '<div class="desk-card map-card-surface"><div class="desk-map-title"><span class="eyebrow">KAMPANJKARTA</span><strong>'+esc(a.title)+'</strong></div><div class="desk-mini-map"><svg viewBox="0 0 360 150" aria-hidden="true"><path d="M-10 115 C52 12 86 143 149 73 S245 24 370 55"/><path class="path" d="M22 30 C83 48 101 100 166 82 S246 45 329 116"/></svg>'+places.slice(0,4).map((place,index)=>'<span class="desk-map-point point-'+(index+1)+'" title="'+esc(place.name)+'"></span>').join('')+'</div><div class="desk-map-labels">'+labels+'</div></div>';
    })();
    return '<article id="desk-pin-'+esc(item.kind)+'-'+esc(item.id)+'" class="desk-pin '+(collapsed?'is-collapsed ':'')+(selected?'is-selected':'')+'" data-desk-kind="'+item.kind+'" data-desk-id="'+esc(item.id)+'" style="left:'+Number(position.x)+'px;top:'+Number(position.y)+'px"><button type="button" class="desk-pin-select" data-action="desk-card" data-p="'+esc(JSON.stringify({kind:item.kind,id:item.id}))+'" aria-pressed="'+selected+'">'+content+'</button><button type="button" class="desk-collapse" aria-label="'+(collapsed?'Fäll ut':'Fäll ihop')+' '+esc(item.label)+'" aria-expanded="'+!collapsed+'" data-action="desk-collapse" data-p="'+esc(JSON.stringify({kind:item.kind,id:item.id}))+'">'+(collapsed?'▾':'▴')+'</button></article>';
  }).join('')};
}
function scenarioDeskInspector(c,a,session,s,selection,{record,playing,previousNotes,sceneNotes,npcs}){
  const [kind,id]=String(selection??'').split(':'),options=situationViewOptions(a,null,{play:true,active:!!playing,world:session?.world});
  if(kind==='person'){
    const npc=npcs.find(person=>person.id===id)??findNPC(id);if(!npc)return '<section class="panel desk-inspector-empty"><h2>Välj ett personkort</h2><p>Personens fullständiga kort visas här.</p></section>';
    const slot=a.cast.find(item=>item.npcId===npc.id),recruit=!!ui.desk.traits[npc.id]?.recruit,hasKnowledge=!!(npc.secret||npc.knowledge);
    return '<section class="panel desk-inspector"><div class="desk-inspector-head"><div><div class="eyebrow">PERSON · '+esc(slot?.label??npc.profession)+'</div><h2>'+esc(npc.name)+'</h2><p>'+esc(npc.ancestry)+' · '+esc(npc.profession)+'</p></div>'+btn('Kortprofil','npc-profile',{id:npc.id},'ghost small','person')+'</div><div class="desk-portrait desk-portrait-large" role="img" aria-label="Porträttyta · '+esc(npc.name)+'"><span>PORTRÄTTYTA</span><strong>'+esc(npc.name.split(' ').map(part=>part[0]).slice(0,2).join(''))+'</strong></div><div class="desk-tags">'+(hasKnowledge?deskTag('Vet något','is-green'):'')+(recruit?deskTag('Kan rekryteras','is-gold'):'')+'</div><div class="desk-trait-tools"><span class="field-help">Spelbordets markörer</span>'+btn(recruit?'Ta bort rekryterbar':'Markera kan rekryteras','desk-trait',{npcId:npc.id,key:'recruit'},'small '+(recruit?'gold':'ghost'),recruit?'check':'plus')+'</div><div class="desk-info-list">'+[['Utseende',npc.appearance],['Röst',npc.voice],['Manér',npc.manner],['Vill just nu',npc.goal],['Reaktion under press',npc.pressure],['Öppningsreplik',npc.line],['Hemlighet · bara DM',npc.secret],['Egna anteckningar',npc.notes]].filter(([,value])=>value).map(([label,value])=>'<section><p class="eyebrow">'+label+'</p><p>'+esc(value)+'</p></section>').join('')+'</div><p class="field-help">'+npcMemoryCount(npc)+' mötesminnen · personkortets innehåll kommer från äventyret och tidigare spel.</p></section>';
  }
  if(kind==='place'){
    const place=findPlace(id);if(!place)return '<section class="panel desk-inspector-empty"><h2>Välj ett platskort</h2></section>';
    const scenes=a.scenes.filter(scene=>scene.placeId===place.id);
    return '<section class="panel desk-inspector"><div class="desk-inspector-head"><div><div class="eyebrow">PLATSKORT · '+esc(place.kind)+'</div><h2>'+esc(place.name)+'</h2></div>'+btn('Öppna platskort','place-profile',{id:place.id},'ghost small','map')+'</div><div class="desk-landscape desk-landscape-large" role="img" aria-label="Stämningsbild · '+esc(place.name)+'"><span>'+esc(place.kind)+' · STÄMNING</span></div><section class="desk-info-section"><h3>En snabb bild</h3><p>'+esc(place.description)+'</p></section><section class="desk-info-section"><h3>Vid spelbordet</h3><p>'+esc(place.use)+'</p></section>'+placeContextMarkup(place.placeContext)+'<section class="desk-info-section"><h3>Kopplade scener</h3>'+scenes.map(scene=>btn(resolveText(scene.title,a,state),'desk-card',{kind:'scene',id:scene.id},'small ghost','map')).join('')+'</section></section>';
  }
  if(kind==='map')return '<section class="panel desk-inspector"><div class="eyebrow">KAMPANJKARTA</div><h2>'+esc(a.title)+'</h2><div class="desk-map-legend">'+a.scenes.map(scene=>'<div class="desk-map-row">'+badge(scene.key==='entry'?'Start':scene.key==='focus'?'Mål':'Spår','dim')+'<strong>'+text(scene.title,a)+'</strong><span>'+esc(findPlace(scene.placeId)?.name??'Ingen plats')+'</span></div>').join('')+'</div><p class="field-help">Kartan sammanfattar äventyrets kopplade platser. Välj en scen eller plats för att se hela kortet.</p></section>';
  const scene=a.scenes.find(item=>item.id===id)??s,place=findPlace(scene.placeId),sceneRecord=session?.records.find(item=>item.sceneId===scene.id),scenePlaying=!!sceneRecord&&session?.sceneId===scene.id;
  const sceneOptions=situationViewOptions(a,null,{play:true,active:scenePlaying,world:session?.world});
  return '<section class="panel desk-inspector"><div class="desk-inspector-head"><div><div class="eyebrow">SCEN · '+esc(place?.name??scene.kind)+' · '+(scenePlaying?'AKTIV':'FÖRBEREDELSE')+'</div><h2>'+text(scene.title,a)+'</h2></div>'+badge(scenePlaying?'Pågår':scene.done?'Spelad':'Förhandsvisning',scenePlaying?'gold':'dim')+'</div><section class="desk-info-section desk-start"><h3>Vad händer när scenen börjar?</h3><p>'+text(scene.text,a)+'</p></section><details class="desk-read-details"><summary>Läs upp vid start</summary><blockquote class="desk-quote desk-quote-large">'+text(scene.read,a)+'</blockquote></details>'+(place?'<section class="desk-place-inline"><div class="eyebrow">PLATSKORT</div><h3>'+link(place.name,'desk-card',{kind:'place',id:place.id})+'</h3><p>'+esc(place.description)+'</p><p class="field-help">Vid spelbordet: '+esc(place.use)+'</p></section>':'')+'<section class="desk-info-section"><h3>Ledtråd & sanning</h3><p>'+text(scene.clue,a)+'</p></section><section class="desk-info-section"><h3>Att spela på</h3><p>'+text(scene.challenge,a)+'</p>'+sceneOptionsMarkup(a,scene,sceneOptions)+'</section>'+scenarioSceneMarkup(a,scene,sceneOptions)+scenarioOverviewMarkup(a,options)+sceneCastMiniMarkup(a,scene)+'<section class="desk-info-section"><h3>Spelade utfall</h3>'+playedOutcomes(sceneRecord?.outcomes,scenePlaying?{adventureId:a.id,sceneId:scene.id}:null)+'</section><label class="desk-note-label">'+(sceneRecord?'Händelser under spel':'Anteckningar inför scenen')+'<textarea class="session-note" data-note="scene" data-adventure="'+a.id+'" data-id="'+scene.id+'" maxlength="12000" placeholder="Vad gjorde gruppen? Vad lovades? Hur förändrades relationerna?">'+esc(scene.id===s.id?sceneNotes:scene.sessionNotes||'')+'</textarea></label><span class="autosave-label">'+icon('memory')+(sceneRecord?' Sparas automatiskt på berörda NPC-kort.':' Sparas som scenanteckning.')+'</span><div class="desk-scene-actions">'+(!scenePlaying?btn(sceneRecord?'Fortsätt spela scenen':'Börja scen','start-scene',{adventureId:a.id,sceneId:scene.id},'primary','play'):'')+(sceneRecord?btn(scene.done?'Scenen är klar':'Markera scen klar','complete-scene',{adventureId:a.id,sceneId:scene.id},scene.done?'ghost':'primary','check'):'')+(scenePlaying?btn('Avsluta äventyret','scene-outcome',{adventureId:a.id,sceneId:scene.id,conclude:true},'ghost small','check'):'')+'</div>'+previousNotes+'</section>';
}
function sceneCastMiniMarkup(a,scene){
  const present=scene.npcSlots.map(key=>personFor(state,a,key)).filter(Boolean);if(!present.length)return '';
  return '<section class="desk-info-section"><h3>I scenen</h3><div class="desk-present-npcs">'+present.map(npc=>'<button class="desk-present-npc" data-action="desk-card" data-p="'+esc(JSON.stringify({kind:'person',id:npc.id}))+'">'+initial(npc.name)+'<span><strong>'+esc(npc.name)+'</strong><small>'+esc(npc.profession)+'</small></span></button>').join('')+'</div></section>';
}
function scenarioDeskView(c,a,session,s,context){
  deskPreferences(a);
  if(!ui.desk.selection||!['scene','person','place','map'].some(kind=>ui.desk.selection.startsWith(kind+':')))ui.desk.selection='scene:'+s.id;
  const currentSelection=ui.desk.selection;
  const {items,markup}=scenarioDeskCards(c,a,s,session);context.npcs=[...new Map([...context.npcs,...items.filter(item=>item.kind==='person').map(item=>item.npc)].map(npc=>[npc.id,npc])).values()];
  const width=1240,height=Math.max(850,240+a.scenes.length*225,a.cast.length*230,a.scenes.length*235+270),zoom=Math.min(1.15,Math.max(.7,Number(ui.desk.zoom)||1));
  const links=a.scenes.map(scene=>'<line data-desk-link data-from="desk-pin-scene-'+esc(scene.id)+'" data-to="desk-pin-place-'+esc(scene.placeId)+'"></line>'+scene.npcSlots.map(key=>{const slot=a.cast.find(item=>item.key===key);return slot?'<line data-desk-link data-from="desk-pin-scene-'+esc(scene.id)+'" data-to="desk-pin-person-'+esc(slot.npcId)+'"></line>':'';}).join('')).join('');
  const activePlace=findPlace(s.placeId),actions=btn('Initiativ','combat',{},'ghost','swords')+btn('Välj äventyr','choose-play-adventure',{},'ghost','book');
  return head('Spelbordet','Scener, personer och platser hänger ihop på samma arbetsyta. Välj ett kort för att se hela dess innehåll.',actions,'SPELLEDARLÄGE')+'<div class="desk-toolbar"><div class="actions">'+badge(a.title,'gold')+badge(activePlace?.name??'Platser och scener','dim')+'<span class="meta">'+(session?'Spelmöte '+displayDate(session.startedAt):'Förberedelse · inget ändras förrän scenen startas')+'</span></div><div class="desk-tools"><button type="button" class="icon-btn small" aria-label="Zooma ut" data-action="desk-zoom" data-p="{&quot;step&quot;:-0.1}">−</button><span class="desk-zoom-value">'+Math.round(zoom*100)+'%</span><button type="button" class="icon-btn small" aria-label="Zooma in" data-action="desk-zoom" data-p="{&quot;step&quot;:0.1}">+</button>'+btn('Återställ kort','desk-home',{},'ghost small','map')+'</div></div><div class="scenario-desk-layout"><section class="desk-canvas-panel"><div class="desk-canvas-head"><span>ARBETSYTA · '+esc(c.name)+'</span><span>Flytta kort genom att dra dem · välj ett kort för detaljer</span></div><div class="desk-viewport"><div class="desk-board-holder" style="width:'+Math.round(width*zoom)+'px;height:'+Math.round(height*zoom)+'px"><div class="desk-board" data-desk-board style="width:'+width+'px;height:'+height+'px;transform:scale('+zoom+')"><svg class="desk-links" viewBox="0 0 '+width+' '+height+'" aria-hidden="true">'+links+'</svg>'+markup+'</div></div></div><div class="desk-canvas-footer"><span>'+a.scenes.length+' scener · '+a.cast.length+' personer · '+new Set(a.scenes.map(scene=>scene.placeId)).size+' platser</span>'+btn('Redigera äventyret','open-adventure',{id:a.id},'ghost small','edit')+'</div></section><aside class="desk-inspector-wrap">'+scenarioDeskInspector(c,a,session,s,currentSelection,context)+'</aside></div>';
}
function updateDeskLinks(){
  if(typeof document.querySelector!=='function')return;
  const board=document.querySelector('[data-desk-board]');if(!board)return;
  const svg=board.querySelector('.desk-links');if(!svg)return;
  for(const line of svg.querySelectorAll('[data-desk-link]')){
    const from=document.getElementById(line.dataset.from),to=document.getElementById(line.dataset.to);if(!from||!to)continue;
    const ax=from.offsetLeft+from.offsetWidth/2,ay=from.offsetTop+from.offsetHeight/2,bx=to.offsetLeft+to.offsetWidth/2,by=to.offsetTop+to.offsetHeight/2;
    line.setAttribute('x1',ax);line.setAttribute('y1',ay);line.setAttribute('x2',bx);line.setAttribute('y2',by);
  }
}
function srdNote(){return '<details class="rule-line"><summary>Källor och licens för 5e-material</summary><p class="field-help">'+esc(srdAttribution)+'</p><p><a href="'+srdSource+'" target="_blank" rel="noopener">System Reference Document</a> · <a href="'+srdLicense+'" target="_blank" rel="noopener">CC BY 4.0</a></p></details>';}
function settingsView(){return head('Ta hand om din berättelse.','Innehållet sparas i den här webbläsaren. Exportera för att flytta till en annan enhet eller behålla en kopia.','','SÄKERHETSKOPIA')+'<div class="settings-grid"><section class="panel">'+icon('download','big')+'<h2 style="margin-top:16px">Hela spelbordet, i en fil.</h2><p>Kampanjer, äventyr, NPC:er med mötesminnen, platskort, namnförslag, magiska föremål, rollpersoner och pågående spel följer med i en JSON-fil.</p>'+btn('Exportera säkerhetskopia','export',{},'primary','download')+'</section><section class="panel">'+icon('upload','big')+'<h2 style="margin-top:16px">Fortsätt där du slutade.</h2><p>Importera en tidigare export. Du får bekräfta innan det nuvarande innehållet ersätts.</p>'+btn('Välj säkerhetskopia','import',{},'ghost','upload')+'</section></div>'+(recoveryData?'<section class="panel rule-line">'+btn('Hämta oläsbar originaldata','export-recovery',{},'ghost','download')+'</section>':'')+'<section class="panel" style="margin-top:22px"><h2>Om Äventyrsklubben</h2><p class="muted" style="margin-top:12px">Äventyr och NPC:er kombineras från eget skrivet spelmaterial. Mötesminnet bygger på startade scener, registrerade deltagare och händelsenoteringar i spelledarläget. Det spelar inte in samtal vid bordet. Automatisk synk mellan enheter ingår ännu inte.</p><p class="field-help rule-line">XP-budget: <a href="https://www.dndbeyond.com/sources/dnd/br-2024/dms-toolbox#XPBudgetperCharacter" target="_blank" rel="noopener">D&D Free Rules (2024), DM’s Toolbox</a>. Nya motståndare använder etablerade 5e-profiler. Fullständiga statblock är länkade vid respektive varelse. D&D är ett varumärke som tillhör Wizards of the Coast. Äventyrsklubben är ett fristående spelverktyg.</p>'+srdNote()+'</section>';}

function showModal(title,body,save=null,footer='',saveLabel='Spara'){
  modalReturn=document.activeElement;onSubmit=save;delete modal.dataset.mode;
  modal.innerHTML='<div class="modal-head"><h2 id="modal-title">'+esc(title)+'</h2>'+ib('Stäng','close',{},'close')+'</div>'+(save?'<form id="modal-form"><div class="fields">'+body+'</div><p class="error" id="modal-error" role="alert"></p><footer>'+footer+btn('Avbryt','close',{},'ghost')+'<button type="submit" class="btn primary">'+esc(saveLabel)+'</button></footer></form>':body+(footer?'<footer>'+footer+'</footer>':''));
  modal.setAttribute('aria-labelledby','modal-title');if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function closeModal(){modal.close();onSubmit=null;if(modalReturn?.isConnected)modalReturn.focus();}
function confirm(title,body,callback,label='Bekräfta'){showModal(title,'<p class="modal-help">'+esc(body)+'</p>',()=>{callback();},'',label);}
function findNPC(id){return state.npcs.find(n=>n.id===id)??state.draft?.npcs.find(n=>n.id===id)??(ui.npcDraft?.id===id?ui.npcDraft:null);}
function npcProfile(id){
  const n=findNPC(id);if(!n)return;
  const context=ui.view==='generator'?state.draft?.adventure:['play','adventure'].includes(ui.view)?currentAdventure():null;
  const actor=isSituation(context)?context.situation.actors.find(actor=>context.cast.some(slot=>slot.npcId===id&&slot.key===actor.key)):null;
  const shown=actor?{...n,goal:resolveText('Vill '+actor.goal,context,state,state.draft?.adventure.id===context.id?state.draft:null),pressure:actor.limit+'.',secret:'Vet att '+actor.knowledge}:n;
  const saved=state.npcs.some(p=>p.id===id),inDraft=state.draft?.npcs.some(p=>p.id===id),memories=[...n.memories].sort((a,b)=>b.startedAt.localeCompare(a.startedAt));
  const roles=[...state.adventures.filter(a=>a.campaignId===state.activeCampaignId),...(state.draft?[state.draft.adventure]:[])].flatMap(a=>a.cast.filter(slot=>slot.npcId===id).map(slot=>({a,slot})));
  const roleMarkup=roles.length?'<section class="profile-block"><h3>Roll i äventyret</h3>'+roles.map(({a,slot})=>'<p><strong>'+esc(a.title)+' · '+esc(slot.label)+'</strong></p><p>'+text(roleBrief(a,slot),a,state.draft?.adventure.id===a.id?state.draft:null)+'</p>').join('')+'</section>':'';
  const body='<div class="actions" style="margin-bottom:20px">'+badge(n.ancestry,'dim')+badge(n.profession)+(n.archived?badge('Arkiverad','dim'):'')+'</div><div class="profile">'+
    '<section class="profile-block"><h3>Det spelarna ser</h3><p class="pre">'+esc(n.appearance)+'</p></section><section class="profile-block"><h3>Spela direkt</h3><dl class="portrayal-list">'+
    [['Röst',n.voice],['Manér',n.manner],['Vill just nu',shown.goal],['Under press',shown.pressure],['Hemlighet · bara DM',shown.secret]].map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl><blockquote>”'+esc(n.line)+'”</blockquote></section>'+
    roleMarkup+
    '<section class="profile-block"><h3>Inställning till rollpersoner</h3><p class="field-help" style="margin-bottom:14px">Snabba mötesnoteringar. Ett klick sparar person, datum och tillgängligt scensammanhang.</p>'+relationsMarkup(n)+'</section>'+
    '<section class="profile-block"><h3>Snabba mötesnoteringar</h3>'+reactionHistory(n)+'</section>'+
    '<section class="profile-block"><div class="panel-head"><h3>Automatiskt mötesminne</h3>'+badge(memories.length+' spelade scener','dim')+'</div>'+
    (memories.length?memories.map(m=>{
      const c=state.campaigns.find(c=>c.id===m.campaignId),a=state.adventures.find(a=>a.id===m.adventureId);
      return '<article class="memory-item"><div class="actions">'+badge(m.completed?'Scenen spelad':'Möte påbörjat',m.completed?'dim':'gold')+'<small class="muted">'+esc(displayDate(m.startedAt))+'</small></div><p><strong>'+esc(m.sceneTitle)+'</strong></p><p>'+esc(c?.name||'Tidigare kampanj')+' · '+esc(a?.title||'Tidigare äventyr')+'</p><p>Träffade: '+esc(m.playerIds.map(id=>state.players.find(p=>p.id===id)?.name||'Tidigare rollperson').join(', ')||'Inga rollpersoner kopplade vid scenstart.')+'</p>'+(m.notes?'<p class="pre">'+esc(m.notes)+'</p>':'<p>Scenen har registrerats. Inga händelsenoteringar ännu.</p>')+playedOutcomes(m.outcomes)+'<details><summary>Scenens sammanhang vid mötet</summary><p>'+esc(m.context||'')+'</p></details></article>';
    }).join(''):'<p>Mötesminnet skapas när den här NPC:n är med i en scen som startas i spelledarläget. Snabba relationsnoteringar kan sparas direkt utan en startad scen.</p>')+'</section>'+
    (n.notes?'<section class="profile-block"><h3>Egna anteckningar</h3><p class="pre">'+esc(n.notes)+'</p></section>':'')+'</div>';
  showModal(n.name,body,null,btn('Redigera kort','npc-form',{id},'ghost','edit')+btn('Nytt namn','npc-new-name',{id},'ghost','shuffle')+(saved?btn(n.archived?'Återställ NPC':'Arkivera NPC','archive-npc',{id},'ghost','archive'):inDraft?badge('Sparas när äventyret läggs i kampanj','dim'):btn('Slumpa en annan','generate-npc',{},'ghost','shuffle')+btn('Spara i biblioteket','save-npc',{id},'primary','book')));
  modal.dataset.mode='npc';modal.dataset.npcId=id;
}
function npcForm(id){const n=id?findNPC(id):{...generateNPC(),name:'',appearance:'',voice:'',manner:'',goal:'',pressure:'',line:'',secret:'',notes:''};if(!n)return;const saved=state.npcs.some(p=>p.id===n.id),inDraft=state.draft?.npcs.some(p=>p.id===n.id);showModal(saved?'Redigera '+n.name:'NPC-kort',field('Namn','name',n.name,'required maxlength="140"')+pair(field('Art / folkslag','ancestry',n.ancestry,'maxlength="80"'),field('Yrke eller funktion','profession',n.profession,'maxlength="120"'))+field('Egenskaper för rollförslag · kommaseparerade','tags',n.tags.join(', '),'maxlength="300" placeholder="lokalkännedom, kunskap, kontakter"')+area('Utseende · att läsa upp','appearance',n.appearance)+pair(area('Röst','voice',n.voice),area('Manér','manner',n.manner))+area('Vill just nu','goal',n.goal)+area('Reaktion under press','pressure',n.pressure)+area('Öppningsreplik','line',n.line)+area('Hemlighet · bara DM','secret',n.secret)+area('Egna anteckningar','notes',n.notes)+'<p class="field-help">Ett delat kort uppdateras överallt där samma NPC används. Tidigare mötesminnen bevaras.</p>',values=>{const tags=values.tags.split(',').map(t=>t.trim().toLocaleLowerCase('sv-SE')).filter(Boolean);delete values.tags;Object.assign(n,values,{tags});if(!saved&&!inDraft){state.npcs.push(n);ui.npcDraft=null;}persist('NPC-kortet sparades.');closeModal();npcProfile(n.id);return false;});}
function campaignForm(id){const c=id?state.campaigns.find(c=>c.id===id):makeCampaign('');showModal(id?'Redigera kampanj':'En ny kampanj',field('Kampanjens namn','name',c.name,'required maxlength="140"')+area('Premiss och beskrivning','description',c.description),values=>{Object.assign(c,values);if(!id){state.campaigns.push(c);state.activeCampaignId=c.id;}closeModal();persist('Kampanjen sparades.');});}
function playerForm(id){
  const p=id?state.players.find(p=>p.id===id):{id:uid()};if(!p)return;
  const expected=id?JSON.stringify(playerCharacter(p)):null;
  showModal(id?'Redigera rollperson':'Ny rollperson',characterFormMarkup(p,{field:characterField,area:characterArea,pair}),values=>{
    const updated=parseCharacter(values,p);
    const current=state.players.find(item=>item.id===p.id);
    if(id&&(!current||JSON.stringify(playerCharacter(current))!==expected))throw Error('Karaktären har ändrats. Stäng formuläret och öppna det igen.');
    commitCharacterChange(next=>{
      if(id)Object.assign(next.players.find(item=>item.id===id),updated);
      else{next.players.push(updated);next.campaigns.find(c=>c.id===next.activeCampaignId).playerIds.push(updated.id);}
    },'Rollpersonen sparades.');closeModal();
  },btn('Hämta JSON-kopia','character-export-form',{id:p.id},'ghost','download'));
}
function partyForm(campaignId=state.activeCampaignId){const c=state.campaigns.find(c=>c.id===campaignId);if(!c)return;showModal('Rollpersoner i '+c.name,'<p class="field-help">Gruppen kopplas automatiskt till nya mötesminnen när en scen startas.</p><div class="check-list">'+state.players.map(p=>'<label class="check-row"><input type="checkbox" name="players" value="'+p.id+'"'+(c.playerIds.includes(p.id)?' checked':'')+'><span>'+esc(p.name)+' <small class="muted">· '+esc(p.player)+' · Nivå '+p.level+'</small></span></label>').join('')+'</div>',(values,form)=>{c.playerIds=new FormData(form).getAll('players');closeModal();persist('Kampanjgruppen uppdaterades.');},btn('Ny rollperson','player-form',{},'ghost','plus'));}
function adventureForm(id){
  const a=state.adventures.find(a=>a.id===id);if(!a)return;
  const editor=narrativeEditor(a,['title','hook','secret','stakes','reward'],value=>resolveText(value,a,state)),v=editor.values;
  showModal('Redigera äventyret',field('Titel','title',v.title,'required maxlength="160"')+area('Äventyrskrok','hook',v.hook)+area('Bakom kulisserna','secret',v.secret)+area('Vad står på spel?','stakes',v.stakes)+area('Belöning & fortsättning','reward',v.reward)+partyControls(adventureParty(state,a),a.partyMode??'campaign',a.partyLevels?.join(', ')||'')+'<p class="field-help">Oredigerade fält fortsätter följa äventyrets delar och NPC:er. Det du skriver själv sparas som din egen text.</p>',values=>{
    const partyLevels=values.partyMode==='custom'?parsePartyLevels(values.partyLevels):[];
    const merged=editor.merge(values);if(isSituation(a))a.authoredOverview=[...new Set([...(a.authoredOverview??[]),...Object.keys(merged).filter(key=>merged[key]!==a[key])])];
    Object.assign(a,merged,{partyMode:values.partyMode,partyLevels});syncAdventureParty(state,a,a.campaignId);closeModal();persist('Äventyret uppdaterades.');
  });
}

function sceneForm(p){
  const draft=p.draft?state.draft:null,a=draft?.adventure??state.adventures.find(a=>a.id===p.adventureId),scene=a?.scenes.find(s=>s.id===p.sceneId);if(!scene)return;
  const editor=narrativeEditor(scene,['title','read','text','clue','challenge'],value=>resolveText(value,a,state,draft)),v=editor.values;
  const places=[...state.places,...(draft?.places??[]).filter(p=>!state.places.some(saved=>saved.id===p.id))].filter(p=>!p.archived||p.id===scene.placeId).filter(p=>![5,6,7,8,9,10,11,12].includes(a.situation?.contentVersion)||p.id===scene.placeId||profileFits({...p.blueprintProfile,kind:'place'},a.situation.requirements.places[scene.key]));
  const placeRequired=a.scenario||[5,6,7,8,9,10,11,12].includes(a.situation?.contentVersion);
  const scenePlaces=a.scenario?places.filter(place=>place.id===scene.placeId):places;
  showModal('Redigera scen',field('Scenens titel','title',v.title,'required maxlength="180"')+area('Läs upp','read',v.read)+area('Vad händer här?','text',v.text)+area('Ledtråd & sanning','clue',v.clue)+area('Att spela på','challenge',v.challenge)+select(placeRequired?'Platskort':'Platskort · valfritt','placeId',[...(placeRequired?[]:[['','Ingen kopplad plats']]),...scenePlaces.map(p=>[p.id,p.name+' · '+p.kind])],scene.placeId||'')+'<div class="check-list">'+a.cast.map(slot=>'<label class="check-row"><input type="checkbox" name="npcSlots" value="'+slot.key+'"'+(scene.npcSlots.includes(slot.key)?' checked':'')+'>'+esc(slot.label)+' · '+esc(personFor(state,a,slot.key,draft)?.name)+'</label>').join('')+'</div><p class="field-help">Oredigerade fält följer äventyrets delar och platskort. Markerade NPC:er får mötesminnen när scenen spelas.</p>',(values,form)=>{
    editScene(state,a,scene.id,{...editor.merge(values),placeId:values.placeId,npcSlots:new FormData(form).getAll('npcSlots')},draft);closeModal();persist('Scenen uppdaterades.');
  });
}

function swapForm(p){const a=p.draft?state.draft?.adventure:state.adventures.find(a=>a.id===p.adventureId),slot=a?.cast.find(s=>s.key===p.slot);if(!slot)return;const excluded=a.cast.map(s=>s.npcId),matches=suggestions(state,slot,a.campaignId||state.draft?.targetCampaignId||state.activeCampaignId,excluded),candidates=state.npcs.filter(n=>!n.archived&&!excluded.includes(n.id)&&(!slot.manifestation||(n.manifestation??'living')===slot.manifestation));showModal('Vem passar som '+slot.label.toLocaleLowerCase('sv-SE')+'?','<p class="modal-help">'+esc(slot.need)+' Välj ett befintligt kort med bevarat minne, eller skapa en ny NPC.</p>'+(matches.length?'<p class="eyebrow" style="margin-bottom:12px">FÖRSLAG FRÅN DITT BIBLIOTEK</p>':'')+'<div class="choice-list">'+[...matches.map(m=>m.npc),...candidates.filter(n=>!matches.some(m=>m.npc.id===n.id))].map(n=>{const match=matches.find(m=>m.npc.id===n.id);return '<div class="npc-choice">'+initial(n.name)+'<div><strong>'+esc(n.name)+'</strong><p>'+esc(n.profession)+' · '+npcMemoryCount(n)+' minnen</p>'+(match?'<p style="color:var(--green)">'+esc(match.reasons.join(' · '))+'</p>':'')+'</div>'+btn('Använd NPC','choose-npc',{...p,npcId:n.id},'small '+(match?'primary':'ghost'))+'</div>';}).join('')+(candidates.length?'':'<p class="muted">Inga andra aktiva NPC:er finns i biblioteket ännu.</p>')+'</div>',null,btn('Generera ny för rollen','new-role-npc',p,'primary','spark'));}
function combatModal(){
  const c=activeCampaign(),combat=c.combat,entries=[...combat.entries].sort((a,b)=>b.initiative-a.initiative),current=entries.find(e=>e.id===combat.activeId);
  const body='<div class="actions" style="margin-bottom:18px">'+badge('Runda '+combat.round,'gold')+(current?badge('Nu: '+current.name):'')+'</div><div class="actions">'+btn('Lägg till gruppen','combat-party',{},'ghost small','people')+btn('Lägg till deltagare','combat-add',{},'ghost small','plus')+btn('Slå initiativ','combat-roll',{},'ghost small','dice')+(entries.length?btn('Nästa tur','combat-next',{},'primary small','play'):'')+'</div>'+(entries.length?entries.map(e=>'<article class="combat-entry '+(e.id===combat.activeId?'active':'')+'"><div class="name-row"><strong>'+esc(e.name)+'</strong>'+badge(e.type==='player'?'Rollperson':'Motståndare','dim')+'<span class="push">'+ib('Ta bort '+e.name,'combat-remove',{id:e.id},'close')+'</span></div><div class="actions">'+[['Initiativ','initiative',-99,99],['HP','hp',0,e.maxHp],['Max HP','maxHp',1,9999],['AC','ac',0,99]].map(([label,key,min,max])=>'<label class="compact-field">'+label+'<input aria-label="'+label+' för '+esc(e.name)+'" type="number" min="'+min+'" max="'+max+'" data-combat="'+key+'" data-id="'+e.id+'" value="'+e[key]+'"></label>').join('')+'</div><label class="compact-field" style="margin-top:9px">Tillstånd & taktik<input style="flex:1;width:100%" aria-label="Tillstånd för '+esc(e.name)+'" maxlength="300" data-combat="notes" data-id="'+e.id+'" value="'+esc(e.notes||'')+'" placeholder="T.ex. poisoned, håller bron…"></label></article>').join(''):empty('Initiativet är tomt.','Lägg till gruppen, ett slumpmöte eller egna deltagare.'));
  showModal('Initiativ & strid',body,null,entries.length?btn('Avsluta striden','combat-clear',{},'ghost danger','check'):'');modal.dataset.mode='combat';
}
function addCombatant(){showModal('Ny deltagare i striden',field('Namn','name','','required maxlength="140"')+pair(field('HP','maxHp',10,'required type="number" min="1" max="9999"'),field('AC','ac',12,'required type="number" min="0" max="99"'))+field('Initiativ','initiative',10,'required type="number" min="-99" max="99"')+field('Tillstånd & taktik','notes','','maxlength="300"'),values=>{activeCampaign().combat.entries.push({id:uid(),name:values.name,maxHp:Number(values.maxHp),hp:Number(values.maxHp),ac:Number(values.ac),initiative:Number(values.initiative),bonus:0,notes:values.notes,type:'enemy'});persist('Deltagaren lades till.');combatModal();return false;});}
function chooseAdventureForPlay(){const all=campaignAdventures(activeCampaign());showModal('Vilket äventyr spelar ni?','<div class="choice-list">'+all.map(a=>'<div class="npc-choice"><div class="card-body"><h3>'+esc(a.title)+'</h3><p>'+esc(a.status)+' · '+a.scenes.length+' scener</p></div>'+btn('Öppna','play-adventure',{id:a.id},'primary small','play')+'</div>').join('')+'</div>');}
function sceneOutcomeForm(p){
  const a=state.adventures.find(a=>a.id===p.adventureId),s=a?.scenes.find(s=>s.id===p.sceneId);if(!s)return;
  const route=Number.isInteger(p.scenarioRoute)?a.scenario?.routes[p.scenarioRoute]:null;
  const plan=situationApproaches(a).find(item=>item.id===p.approachId)??(route?.sites.includes(s.key)?route:null),render=value=>resolveText(value,a,state);
  const suggestions=plan?Object.fromEntries(['success','cost','setback'].map(key=>[key,render(plan[key])])):{};
  const kindChoices=[['custom','Egen beskrivning'],...(plan?[['success','Planen gick igenom'],['cost','En lösning med ett pris'],['setback','Ett bakslag']]:[])];
  const changes=plan?.effects?'<div class="outcome-world-changes"><label class="check-row"><input type="checkbox" name="applyChanges" data-outcome-changes disabled><span>Registrera även dessa genomförda förändringar</span></label><ul>'+Object.keys(plan.effects).map(key=>'<li>'+esc(effectText(a,plan,key))+'</li>').join('')+'</ul>'+((plan.conditionalEffects??[]).length?'<p class="field-help">'+text(plan.success,a)+'</p>':'')+'<p class="field-help">Välj ett genomfört utfall ovan och markera rutan när förändringarna faktiskt gäller.</p></div>':'';
  const body='<p class="modal-help">'+(p.conclude?'Beskriv hur situationen slutade. Äventyret och det aktuella spelmötet avslutas; scener som inte behövdes kan lämnas ospelade.':'Notera det gruppen faktiskt gjorde. Anteckningen sparas på scenens mötespost och hos de NPC:er som deltagit.')+'</p>'+area('Vad gjorde gruppen?','action',plan?render(plan.action):'','required',3000)+select('Utfall · förslagen kan redigeras','kind',kindChoices,'custom','id="outcome-kind" data-suggestions="'+esc(JSON.stringify(suggestions))+'"')+area('Vilken följd fick det?','consequence','','required placeholder="Vem fick hjälp? Vad kostade det? Vilka löften eller frågor finns kvar?"',6000)+'<p class="field-help">NPC:ers inställning ändras med deras snabba mötesnoteringar när du vill registrera en sådan reaktion.</p>';
  showModal(p.conclude?'Avsluta äventyret':'Notera spelat utfall',body+changes,values=>{recordSceneOutcome(state,a.campaignId,a.id,s.id,{...values,conclude:!!p.conclude,approachId:plan?.id,applyChanges:values.applyChanges==='on'});closeModal();persist(p.conclude?'Äventyret avslutades. Utfall och mötesminnen är sparade.':'Utfallet sparades i mötesminnet.');},'',p.conclude?'Spara utfall och avsluta':'Spara spelat utfall');
}
function sceneNPCForm(p){const a=state.adventures.find(a=>a.id===p.adventureId),s=a?.scenes.find(s=>s.id===p.sceneId);if(!s)return;const ids=[...sceneRoleKeys(a,s,state.campaigns.find(c=>c.id===a.campaignId)?.session?.world).map(key=>a.cast.find(slot=>slot.key===key)?.npcId),...(s.extraNpcIds??[])];const npcs=state.npcs.filter(n=>!n.archived&&!ids.includes(n.id));showModal('Ta in en NPC i scenen','<p class="modal-help">Den här personen läggs till i scenen. Om scenen spelas får NPC:n ett automatiskt mötesminne direkt.</p><div class="choice-list">'+npcs.map(n=>'<div class="npc-choice">'+initial(n.name)+'<div class="card-body"><strong>'+esc(n.name)+'</strong><p>'+esc(n.profession)+' · '+npcMemoryCount(n)+' minnen</p></div>'+btn('Ta in i scenen','add-scene-npc',{...p,npcId:n.id},'primary small','plus')+'</div>').join('')+(npcs.length?'':'<p class="muted">Alla aktiva NPC:er i biblioteket finns redan i scenen. Skapa fler i NPC-biblioteket.</p>')+'</div>');}
function makeScenarioDraft(values){
  const seeded=Boolean(values.seed?.trim());
  const draft=generateScenarioAdventure({format:values.format,story:values.story,realm:values.realm,seed:values.seed,length:values.scenarioLength,
    recentNames:seeded?[]:recentNamesFor(state),recentPlaces:seeded?[]:state.placeHistory});
  draft.targetCampaignId=state.draft?.adventure?.scenario?state.draft.targetCampaignId:state.activeCampaignId;
  ui.generator=values;
  state.draft=draft;
  rememberNames(state,draft.npcs.map(npc=>npc.name));
  state.placeHistory=[...state.placeHistory,...draft.places].slice(-30);
  persist('Scenariot är klart.');
  const result=document.getElementById('scenario-result');
  result?.focus();
  result?.scrollIntoView?.({block:'start'});
}
function selectNPC(p){const a=p.draft?state.draft?.adventure:state.adventures.find(a=>a.id===p.adventureId);if(!a)return;replaceNPC(state,a,p.slot,p.npcId,p.draft?state.draft:null);closeModal();persist('NPC:n byttes. Kortets mötesminne följer med.');}
function doRoll(expression){try{const result=rollDice(expression);state.diceHistory.unshift(result);state.diceHistory=state.diceHistory.slice(0,30);const inModal=modal.open&&modal.dataset.mode==='dice';persist();if(inModal)diceModal();else if(ui.view!=='dice')go('dice');}catch(error){const target=(modal.open?modal:main).querySelector('#dice-error');if(target)target.textContent=error.message;else notify(error.message);}}
function addEncounterCombat(result){const c=activeCampaign();for(const g of result.groups){const initiative=roll(20)+(g.initiative??0);for(let i=0;i<g.count;i++)c.combat.entries.push({id:uid(),name:g.name+(g.count>1?' '+(i+1):''),hp:g.hp,maxHp:g.hp,ac:g.ac,initiative,bonus:0,type:'enemy',notes:(g.attack?g.attacks+' × '+g.attack+' · ':'')+'Träff +'+g.bonus+' · '+g.damage+' skada. '+g.tactics});}persist('Mötet lades till i initiativet.');combatModal();}
function download(name,content){const blob=new Blob([content],{type:'application/json'}),url=URL.createObjectURL(blob),anchor=document.createElement('a');anchor.href=url;anchor.download=name;anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
async function handle(action,p={}){
  const c=activeCampaign();
  switch(action){
    case 'nav':closeModal();ui.previewSceneId=null;go(p.view);break;
    case 'menu':document.body.classList.toggle('menu-open');break;
    case 'close':closeModal();break;
    case 'campaign-form':campaignForm(p.id);break;
    case 'select-campaign':state.activeCampaignId=p.id;ui.adventureId=null;ui.previewSceneId=null;persist();go('overview');break;
    case 'campaign-notes':showModal('Anteckningar · '+c.name,area('Kampanjanteckningar','notes',c.notes),values=>{c.notes=values.notes;closeModal();persist('Kampanjanteckningarna sparades.');});break;
    case 'quick-adventure':go('generator');break;
    case 'generate-scenario':{
      const form=document.getElementById('adventure-generator');
      if(!form||ui.generator.family!=='scenario')break;
      try{makeScenarioDraft(Object.fromEntries(new FormData(form)));}
      catch(error){form.querySelector('.error').textContent=error.message;}
      break;
    }
    case 'scenario-brief-part':{
      const a=state.draft?.adventure;if(!a?.scenario?.epicBrief)break;
      advanceEpicBriefPart(a,p.key,state.draft.npcs,state.draft.places);
      if(['cause','refuge'].includes(p.key))for(const key of p.key==='cause'?['alternate','focus','refuge']:['refuge']){
        const scene=a.scenes.find(item=>item.key===key);
        const place=state.draft.places.find(item=>item.id===scene?.placeId);
        if(place&&scene)place.use=resolveText(scene.challenge,a,state,state.draft);
      }
      const change=p.key==='crisis'?'Ny kris · '+a.scenario.epicBrief.crisisLabel:
        p.key==='cause'?'Ny orsak · '+a.scenario.epicBrief.causeLabel:'Överblicken uppdaterades.';
      persist(change);
      const control=[...main.querySelectorAll('[data-action="scenario-brief-part"]')]
        .find(button=>JSON.parse(button.dataset.p).key===p.key);
      control?.focus();
      break;
    }
    case 'scenario-archetypes':{
      const a=state.draft?.adventure;if(!a?.scenario)break;
      const length=ui.generator.scenarioLength??a.scenario.length;
      setScenarioArchetypes(a,length,a.scenario.revision+1);
      persist('Överblickens formuleringar har slumpats om.');break;
    }
    case 'save-adventure':{const id=document.getElementById('save-campaign').value,a=saveDraft(state,id);persist();go('adventure',{adventureId:a.id});notify('Äventyret, NPC:erna och platskorten sparades i kampanjen.');break;}
    case 'open-adventure':{const a=state.adventures.find(a=>a.id===p.id);if(!a)return;state.activeCampaignId=a.campaignId;ui.previewSceneId=null;closeModal();go('adventure',{adventureId:a.id});persist('',false);break;}
    case 'play-adventure':{const a=state.adventures.find(a=>a.id===p.id);if(!a)return;state.activeCampaignId=a.campaignId;ui.previewSceneId=null;closeModal();go('play',{adventureId:a.id});persist('',false);break;}
    case 'choose-play-adventure':chooseAdventureForPlay();break;
    case 'edit-adventure':adventureForm(p.id);break;
    case 'edit-scene':sceneForm(p);break;
    case 'move-adventure':{const a=state.adventures.find(a=>a.id===p.id);showModal('Flytta äventyret',select('Kampanj','campaignId',state.campaigns.map(c=>[c.id,c.name]),a.campaignId)+'<p class="field-help">NPC-korten och tidigare mötesminnen behålls. En pågående scen avslutas innan flytten.</p>',values=>{const origin=state.campaigns.find(c=>c.id===a.campaignId);if(origin.session?.adventureId===a.id&&!origin.session.endedAt)origin.session.endedAt=now();a.campaignId=values.campaignId;state.activeCampaignId=values.campaignId;for(const id of adventurePlaceIds(a)){const place=findPlace(id);if(place&&!place.campaignIds.includes(a.campaignId))place.campaignIds.push(a.campaignId);}closeModal();persist('Äventyret flyttades.');});break;}
    case 'npc-profile':npcProfile(p.id);break;
    case 'npc-reaction':saveReaction(p);break;
    case 'reaction-note':reactionNoteForm(p);break;
    case 'undo-reaction':undoNPCReaction(state,p.npcId,p.reactionId);persist('Den snabba noteringen ångrades.');npcProfile(p.npcId);break;
    case 'causal-lock':{const a=flavourTarget(p);if(a){toggleSituationLock(a,p.key);persist('Låset uppdaterades.');}break;}
    case 'causal-all':{const a=flavourTarget(p);if(a){ui.causalSelections[a.id]=situationParts(a).filter(p=>!p.locked).map(p=>p.key);render();}break;}
    case 'causal-reroll':changeSituation(p);break;
    case 'causal-choice':situationChoiceForm(p);break;
    case 'advance-threat':advanceSituationThreat(state,state.activeCampaignId,p.adventureId,p.trigger);persist('Hotsteget registrerades.');break;
    case 'reroll-parts':rerollPartsForm(p);break;
    case 'flavour-reroll':rerollFlavour(p);break;
    case 'parts-select-all':{const a=flavourTarget(p);if(a){ui.partSelections[a.id]=adventureFlavour(a).filter(part=>!part.locked).map(part=>part.key);render();}break;}
    case 'parts-clear':{ui.partSelections[p.id]=[];render();break;}
    case 'undo-adventure-change':undoAdventureChange(p);break;
    case 'flavour-lock':{const a=p.draft?state.draft?.adventure:state.adventures.find(a=>a.id===p.id);if(a){const locked=toggleFlavourLock(a,p.key);persist(locked?'Detaljen låstes mot slumpning.':'Detaljen kan slumpas igen.');}break;}
    case 'flavour-choice':flavourChoiceForm(p);break;
    case 'flavour-custom':flavourCustomForm(p);break;
    case 'npc-form':npcForm(p.id);break;
    case 'npc-generator':showModal('Generera NPC',select('Folkslag','ancestry',['Slumpa',...npcAncestries],ui.npcOptions?.ancestry??'Slumpa')+select('Namnform','nameForm',nameForms,ui.npcOptions?.nameForm??'Blandat')+select('Yrke','profession',['Slumpa',...professionNames],ui.npcOptions?.profession??'Slumpa'),values=>{ui.npcOptions=values;closeModal();handle('generate-npc');},'','Generera NPC');break;
    case 'generate-npc':{const opts=ui.npcOptions??{};ui.npcDraft=generateNPC({...opts,ancestry:opts.ancestry==='Slumpa'?undefined:opts.ancestry,excludeNames:recentNamesFor(state)});rememberNames(state,[ui.npcDraft.name]);persist('',false);npcProfile(ui.npcDraft.id);break;}
    case 'copy-name':{const value=state.nameDraft?.[p.index]?.name;if(value){try{await navigator.clipboard.writeText(value);notify('Namnet kopierades.');}catch{notify('Markera namnet och kopiera det med tangentbordet.');}}break;}
    case 'save-item':saveItem(state);persist('Föremålet sparades i kampanjen.');break;
    case 'npc-new-name':{const n=findNPC(p.id);if(n){n.name=generateName({style:styleForAncestry(n.ancestry),exclude:recentNamesFor(state)}).name;rememberNames(state,[n.name]);persist('Ett nytt namn är klart.');npcProfile(n.id);}break;}
    case 'save-npc':{const n=findNPC(p.id);if(n&&!state.npcs.some(item=>item.id===n.id))state.npcs.push(clone(n));persist('NPC:n sparades i biblioteket.');npcProfile(p.id);break;}
    case 'npc-filter':ui.npcFilter=p.tab;render();break;
    case 'generate-place':makePlace(p.kind??ui.placeGeneratorKind);break;
    case 'place-profile':placeProfile(p.id);break;
    case 'place-filter':ui.placeArchived=p.archived;render();break;
    case 'place-form':placeForm(p.id);break;
    case 'save-place':{let place=state.places.find(item=>item.id===p.id);if(!place&&findPlace(p.id)){place=clone(findPlace(p.id));state.places.push(place);}if(place&&p.campaign&&!place.campaignIds.includes(c.id))place.campaignIds.push(c.id);persist(p.campaign?'Platskortet kopplades till kampanjen.':'Platskortet sparades i biblioteket.');placeProfile(p.id);break;}
    case 'archive-place':{const place=state.places.find(item=>item.id===p.id);if(place)place.archived=!place.archived;persist('Platskortet uppdaterades.');placeProfile(p.id);break;}
    case 'archive-npc':{const n=findNPC(p.id);n.archived=!n.archived;persist(n.archived?'NPC:n arkiverades. Mötesminnet finns kvar.':'NPC:n återställdes.');npcProfile(p.id);break;}
    case 'swap-npc':swapForm(p);break;
    case 'choose-npc':selectNPC(p);break;
    case 'new-role-npc':{const a=p.draft?state.draft.adventure:state.adventures.find(a=>a.id===p.adventureId),slot=a.cast.find(slot=>slot.key===p.slot),actor=a.situation?.actors?.find(x=>x.key===p.slot),n=generateRoleNPC(slot,recentNamesFor(state),{actor,...(actor?.ancestry?{ancestry:actor.ancestry}:{})});rememberNames(state,[n.name]);if(p.draft)state.draft.npcs.push(n);else state.npcs.push(n);replaceNPC(state,a,p.slot,n.id,p.draft?state.draft:null);closeModal();persist('En ny NPC tog rollen.');break;}
    case 'player-form':playerForm(p.id);break;
    case 'character-share':{const character=state.players.find(item=>item.id===p.id);if(character)await showCharacterShare(character);break;}
    case 'character-import':showCharacterImport(characterImportOptions());break;
    case 'character-export-form':{
      const form=document.getElementById('modal-form');if(!form)break;
      const character=parseCharacter(Object.fromEntries(new FormData(form)),state.players.find(item=>item.id===p.id)??{id:p.id});
      downloadCharacter(await makeTransfer(character));notify('JSON-kopian hämtas.');break;
    }
    case 'party':partyForm(p.id);break;
    case 'toggle-player':c.playerIds=c.playerIds.includes(p.id)?c.playerIds.filter(id=>id!==p.id):[...c.playerIds,p.id];persist('Kampanjgruppen uppdaterades.');break;
    case 'dice-modal':diceModal();break;
    case 'roll-dice':doRoll(p.expression);break;
    case 'save-encounter':{const encounter=state.encounterDraft;if(encounter&&!c.encounters.some(e=>e.id===encounter.id))c.encounters.unshift(clone(encounter));persist('Mötet sparades i kampanjen.');break;}
    case 'open-encounter':{const e=c.encounters.find(e=>e.id===p.id);if(e)showModal(e.title,encounterResult(e,true));break;}
    case 'encounter-combat':{const e=p.saved?c.encounters.find(e=>e.id===p.id):state.encounterDraft;if(e?.groups.length)addEncounterCombat(e);break;}
    case 'preview-scene':ui.previewSceneId=p.id;if(ui.desk?.adventureId===ui.adventureId)ui.desk.selection='scene:'+p.id;render();break;
    case 'desk-card':ui.desk.selection=p.kind+':'+p.id;if(p.kind==='scene')ui.previewSceneId=p.id;render();break;
    case 'desk-collapse':{const key=p.kind+':'+p.id;ui.desk.collapsed[key]=!ui.desk.collapsed[key];saveDeskPreferences();render();break;}
    case 'desk-trait':{const traits=ui.desk.traits[p.npcId]??{};traits[p.key]=!traits[p.key];ui.desk.traits[p.npcId]=traits;saveDeskPreferences();render();break;}
    case 'desk-zoom':ui.desk.zoom=Math.min(1.15,Math.max(.7,(Number(ui.desk.zoom)||1)+Number(p.step||0)));saveDeskPreferences();render();break;
    case 'desk-home':ui.desk.positions={};ui.desk.zoom=1;saveDeskPreferences();render();break;
    case 'scene-outcome':sceneOutcomeForm(p);break;
    case 'retract-outcome':retractSceneOutcome(state,c.id,p.adventureId,p.sceneId,p.outcomeId);persist('Utfallsnoteringen återtogs.');break;
    case 'start-scene':beginScene(state,c.id,p.adventureId,p.sceneId);ui.previewSceneId=p.sceneId;ui.adventureId=p.adventureId;persist('Scenen startades. Mötesminnet skapades automatiskt.');break;
    case 'complete-scene':{completeScene(state,c.id,p.adventureId,p.sceneId);persist('Scenen markerades klar. Mötesminnet uppdaterades.');break;}
    case 'scene-npc':sceneNPCForm(p);break;
    case 'add-scene-npc':{const a=state.adventures.find(a=>a.id===p.adventureId),s=a.scenes.find(s=>s.id===p.sceneId);if(!findNPC(p.npcId))return;(s.extraNpcIds??=[]);if(!s.extraNpcIds.includes(p.npcId))s.extraNpcIds.push(p.npcId);const record=c.session?.adventureId===a.id&&!c.session.endedAt&&c.session.sceneId===s.id&&c.session.records.find(r=>r.sceneId===s.id);if(record&&!record.npcIds.includes(p.npcId)){record.npcIds.push(p.npcId);updateSceneNotes(state,c.id,a.id,s.id,s.sessionNotes);}closeModal();persist('NPC:n lades till i scenen.');break;}
    case 'end-session':confirm('Avsluta spelmötet?','Spelanteckningar och automatiska mötesminnen är sparade. Nästa scenstart börjar ett nytt spelmöte.',()=>{c.session.endedAt=now();closeModal();persist('Spelmötet avslutades.');},'Avsluta spelmötet');break;
    case 'combat':combatModal();break;
    case 'combat-party':for(const player of groupPlayers(c))if(!c.combat.entries.some(e=>e.playerId===player.id))c.combat.entries.push({id:uid(),playerId:player.id,name:player.name,hp:player.hp,maxHp:player.maxHp,ac:player.ac,initiative:10+player.initiative,bonus:player.initiative,type:'player',notes:''});persist();combatModal();break;
    case 'combat-add':addCombatant();break;
    case 'combat-roll':for(const e of c.combat.entries)e.initiative=roll(20)+(e.bonus||0);c.combat.activeId=[...c.combat.entries].sort((a,b)=>b.initiative-a.initiative)[0]?.id??null;c.combat.round=1;persist();combatModal();break;
    case 'combat-next':{const order=[...c.combat.entries].sort((a,b)=>b.initiative-a.initiative),index=order.findIndex(e=>e.id===c.combat.activeId),next=(index+1)%order.length;if(index===order.length-1)c.combat.round++;c.combat.activeId=order[next]?.id??null;persist();combatModal();break;}
    case 'combat-remove':c.combat.entries=c.combat.entries.filter(e=>e.id!==p.id);if(c.combat.activeId===p.id)c.combat.activeId=null;persist();combatModal();break;
    case 'combat-clear':confirm('Avsluta striden?','Initiativlistan töms. Rollpersonernas nuvarande HP sparas i spelarbiblioteket.',()=>{c.combat={entries:[],activeId:null,round:1};persist();combatModal();},'Avsluta striden');break;
    case 'export':download('aventyrsklubben-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify(state,null,2));notify('Säkerhetskopian hämtas.');break;
    case 'export-recovery':download('aventyrsklubben-aterstallning.json',recoveryData||'{}');break;
    case 'import':document.getElementById('import-file').click();break;
  }
}

document.addEventListener('click',event=>{const button=event.target.closest('[data-action]');if(!button||button.disabled)return;try{handle(button.dataset.action,JSON.parse(button.dataset.p||'{}')).catch(e=>notify(e.message));}catch(e){notify(e.message);}});
let deskDragState=null;
document.addEventListener('pointerdown',event=>{
  const pin=event.target.closest?.('.desk-pin');if(!pin||event.button!==0||event.target.closest?.('.desk-collapse'))return;
  deskDragState={pin,kind:pin.dataset.deskKind,id:pin.dataset.deskId,startX:event.clientX,startY:event.clientY,left:pin.offsetLeft,top:pin.offsetTop,moved:false};
});
document.addEventListener('pointermove',event=>{
  if(!deskDragState)return;
  const scale=Math.max(.7,Number(ui.desk.zoom)||1),dx=(event.clientX-deskDragState.startX)/scale,dy=(event.clientY-deskDragState.startY)/scale;
  if(!deskDragState.moved&&Math.hypot(dx,dy)<4)return;
  deskDragState.moved=true;deskDragState.pin.classList.add('is-moving');
  deskDragState.pin.style.left=Math.max(0,deskDragState.left+dx)+'px';deskDragState.pin.style.top=Math.max(0,deskDragState.top+dy)+'px';updateDeskLinks();
});
function finishDeskDrag(){
  if(!deskDragState)return;
  if(deskDragState.moved){ui.desk.positions[deskDragState.kind+':'+deskDragState.id]={x:Math.max(0,Math.round(parseFloat(deskDragState.pin.style.left)||0)),y:Math.max(0,Math.round(parseFloat(deskDragState.pin.style.top)||0))};deskDragState.pin.classList.remove('is-moving');saveDeskPreferences();}
  deskDragState=null;
}
document.addEventListener('pointerup',finishDeskDrag);
document.addEventListener('pointercancel',finishDeskDrag);
modal.addEventListener('cancel',()=>{onSubmit=null;});
document.addEventListener('submit',event=>{
  const form=event.target;if(!['adventure-generator','place-generator','encounter-generator','dice-form','modal-form','name-generator','item-generator'].includes(form.id))return;event.preventDefault();const values=Object.fromEntries(new FormData(form));
  try{
    if(form.id==='modal-form'){onSubmit?.(values,form);return;}
    if(form.id==='name-generator'){const names=nameBatch({...values,exclude:recentNamesFor(state)},Number(values.count));ui.nameOptions=values;state.nameDraft=names;rememberNames(state,names.map(n=>n.name));persist('Nya namn är klara.');return;}
    if(form.id==='item-generator'){const item=generateMagicItem(values,state.itemHistory??[]);ui.itemOptions=values;state.itemDraft=item;state.itemHistory=[...(state.itemHistory??[]),item.profileId].slice(-30);persist('Ett nytt magiskt föremål är klart.');return;}
    if(form.id==='adventure-generator'){makeScenarioDraft(values);return;}
    if(form.id==='place-generator'){ui.placeGeneratorKind=values.kind;makePlace(values.kind);return;}
    if(form.id==='dice-form'){doRoll(values.expression);return;}
    if(form.id==='encounter-generator'){
      const levels=values.partyMode==='custom'?parsePartyLevels(values.partyLevels):campaignParty(state,state.activeCampaignId).levels;
      ui.encounter=values;state.encounterDraft=generateEncounter({...values,levels});persist('Ett nytt möte är klart.');return;
    }
  }catch(error){const target=form.querySelector('.error');if(target)target.textContent=error.message;else notify(error.message);}
});
document.addEventListener('input',event=>{
  const el=event.target;
  if(el.id==='library-search'){
    const start=el.selectionStart;ui.search=el.value;const html=ui.view==='npcs'?npcsView(activeCampaign()):ui.view==='places'?placesView(activeCampaign()):playersView(activeCampaign()),temp=document.createElement('div');temp.innerHTML=html;document.getElementById('library-results').innerHTML=temp.querySelector('#library-results').innerHTML;el.setSelectionRange(start,start);return;
  }
  if(el.dataset.note==='adventure'){const a=state.adventures.find(a=>a.id===el.dataset.id);if(a)a.notes=el.value;queueSave();}
  if(el.dataset.note==='item'){const item=state.items?.find(i=>i.id===el.dataset.id);if(item)item.notes=el.value;queueSave();}
  if(el.dataset.note==='scene'){updateSceneNotes(state,activeCampaign().id,el.dataset.adventure,el.dataset.id,el.value);queueSave();}
});
document.addEventListener('change',async event=>{
  const el=event.target;
  if(el.closest?.('#adventure-generator')&&ui.generator.family==='scenario'&&['format','realm','scenarioLength'].includes(el.name)){
    ui.generator={...Object.fromEntries(new FormData(el.closest('form'))),[el.name]:el.value};
    if(el.name==='format'){ui.generator.story='Slumpa';render();return;}
    if(el.name==='realm'){render();return;}
    const a=state.draft?.adventure;
    if(a?.scenario?.format===ui.generator.format&&(ui.generator.story==='Slumpa'||a.scenario.story===ui.generator.story)){
      setScenarioArchetypes(a,el.value,a.scenario.revision+1);persist();
    }
    return;
  }
  if(el.closest?.('#name-generator')&&el.name==='kind'){const form=el.closest('form');form.querySelector('[data-person-names]').hidden=el.value==='place';form.querySelector('[data-place-names]').hidden=el.value!=='place';return;}
  if(el.closest?.('#item-generator')&&['kind','weaponId'].includes(el.name)){ui.itemOptions={...Object.fromEntries(new FormData(el.closest('form'))),[el.name]:el.value};if(el.name==='kind')ui.itemOptions.rarity='Slumpa';render();return;}
  if(el.id==='outcome-kind'){const suggestions=JSON.parse(el.dataset.suggestions||'{}');modal.querySelector('[name="consequence"]').value=suggestions[el.value]??'';const changes=modal.querySelector('[data-outcome-changes]');if(changes){changes.disabled=!['success','cost'].includes(el.value);if(changes.disabled)changes.checked=false;}return;}
  if(el.dataset.causalSelect){const a=flavourTarget({id:el.dataset.adventure,draft:el.dataset.draft==='true'});if(a){const keys=new Set(causalSelection(a));if(el.checked)keys.add(el.dataset.causalSelect);else keys.delete(el.dataset.causalSelect);ui.causalSelections[a.id]=[...keys];render();}return;}
  if(el.dataset.worldCondition){setWorldCondition(state,state.activeCampaignId,el.dataset.adventure,el.dataset.worldCondition,el.checked);persist('Världsläget uppdaterades.');return;}
  if(el.dataset.partSelect){const a=flavourTarget({id:el.dataset.adventure,draft:el.dataset.draft==='true'});if(a){const keys=new Set(selectedParts(a));if(el.checked)keys.add(el.dataset.partSelect);else keys.delete(el.dataset.partSelect);ui.partSelections[a.id]=[...keys];render();}return;}
  if(el.dataset.variantChoice){ui.variantChoices[el.dataset.variantChoice]=el.checked;return;}
  if(el.closest('#place-generator')&&el.name==='kind'){ui.placeGeneratorKind=el.value;return;}
  if(el.id==='active-campaign'){state.activeCampaignId=el.value;ui.adventureId=null;ui.previewSceneId=null;ui.encounter.partyMode='campaign';ui.encounter.partyLevels=null;persist();if(ui.view==='adventure')go('overview');return;}
  if(el.id==='place-kind'){ui.placeKind=el.value;render();return;}
  if(el.name==='partyMode'){const form=el.closest('form'),custom=el.value==='custom';form.querySelector('[data-custom-party]').hidden=!custom;form.querySelector('[name="partyLevels"]').disabled=!custom;return;}
  if(el.id==='save-campaign'&&state.draft){state.draft.targetCampaignId=el.value;persist();return;}
  if(el.dataset.combat){const c=activeCampaign(),entry=c.combat.entries.find(e=>e.id===el.dataset.id),key=el.dataset.combat;if(!entry)return;if(key==='notes')entry.notes=el.value;else{const n=Number(el.value);if(el.value===''||!Number.isInteger(n)||!el.checkValidity()){el.value=entry[key];notify('Ange ett giltigt heltal inom fältets gränser.');return;}entry[key]=n;if(key==='maxHp')entry.hp=Math.min(entry.hp,n);}
    if(entry.playerId){const p=state.players.find(p=>p.id===entry.playerId);if(p){p.hp=entry.hp;p.maxHp=entry.maxHp;p.ac=entry.ac;}}
    persist();combatModal();return;
  }
  if(el.id==='import-file'&&el.files[0]){
    const file=el.files[0];el.value='';try{if(file.size>8_000_000)throw Error('Säkerhetskopian är för stor (max 8 MB).');const imported=validateState(JSON.parse(await file.text()));confirm('Importera säkerhetskopian?',imported.campaigns.length+' kampanjer och '+imported.npcs.length+' NPC:er kommer att ersätta det nuvarande innehållet. Exportera först om du vill behålla båda.',()=>{state=imported;initialError='';ui.adventureId=null;ui.previewSceneId=null;closeModal();persist('Säkerhetskopian importerades.');go('overview');},'Ersätt och importera');}catch(error){notify(error.message);}
  }
});
function allPlaceCards(){return [...state.places,...(state.draft?.places??[]).filter(p=>!state.places.some(saved=>saved.id===p.id))];}
function findPlace(id){return allPlaceCards().find(p=>p.id===id)??(state.placeDraft?.id===id?state.placeDraft:null);}
function makePlace(kind){state.placeDraft=generatePlace({kind},[...allPlaceCards(),...state.placeHistory]);state.placeHistory=[...state.placeHistory,state.placeDraft].slice(-30);persist();placeProfile(state.placeDraft.id);}
function placeCardsMarkup(a){
  const cards=[...new Set(a.scenes.map(scene=>scene.placeId).filter(Boolean))].map(findPlace).filter(Boolean);
  return cards.length?'<section class="panel">'+panelHead('Äventyrets platser',badge('Delade kort','dim'))+'<p class="library-hint">Platskorten används i scenerna och följer med när äventyret sparas. Byt platskort under Redigera scen.</p>'+cards.map(p=>'<div class="cast-row"><div class="actions">'+badge(p.kind,'dim')+'</div><h3>'+link(p.name,'place-profile',{id:p.id})+'</h3><p>'+esc(p.description)+'</p><p class="field-help">'+esc(p.use)+'</p>'+btn('Öppna platskort','place-profile',{id:p.id},'small ghost','map')+'</div>').join('')+'</section>':'';
}
function placeContextMarkup(context){
  if(!context)return '';
  const environments={farm:'Jordbruksbygd',trade:'Handelsväg',coast:'Kust',mine:'Gruvbygd'};
  const setting=environments[context.setting]??context.setting;
  const businesses=(context.businesses??[]).map(business=>{
    const staff=(business.staff??[]).map(person=>esc(person.name)+' · '+esc(person.profession)).join(', ');
    const services=(business.operations?.services??[]).slice(0,2).map(esc).join(' · ');
    return '<li><strong>'+esc(business.label??business.name)+'</strong>'+(business.label&&business.name!==business.label?' · '+esc(business.name):'')+(services?' · '+services:'')+(staff?'<br><span class="field-help">'+staff+'</span>':'')+'</li>';
  }).join('');
  const population=Number.isInteger(context.population)?' · '+context.population+' invånare':'';
  return '<section class="profile-block"><h3>Platsen omkring</h3><p>'+esc(setting)+population+'</p>'+(businesses?'<ul>'+businesses+'</ul>':'')+'</section>';
}
function placesView(c){const query=ui.search.toLocaleLowerCase('sv-SE'),places=state.places.filter(p=>Boolean(p.archived)===ui.placeArchived&&(ui.placeKind==='Slumpa'||p.kind===ui.placeKind)&&[p.name,p.kind,p.description].join(' ').toLocaleLowerCase('sv-SE').includes(query));return head('Platser att minnas.','Skapa en plats direkt, eller hitta ett kort att återvända till.','','PLATSGENERATOR & BIBLIOTEK')+'<section class="panel place-generator"><h2>Skapa en plats</h2><form id="place-generator" class="fields">'+select('Typ av plats','kind',[...placeTypes,'Slumpa'],ui.placeGeneratorKind)+'<button type="submit" class="btn primary">'+icon('spark')+'Generera plats</button></form><p class="field-help">Platsen skapas som ett eget kort. Välj själv om den ska sparas i biblioteket eller i en kampanj.</p></section><div class="filters"><div class="tabs">'+btn('Aktiva','place-filter',{archived:false},'small '+(!ui.placeArchived?'active':''))+btn('Arkiv','place-filter',{archived:true},'small '+(ui.placeArchived?'active':''))+'</div>'+select('Visa sparade platser','kind',[['Slumpa','Alla typer'],...placeTypes,'Äventyrsplats'],ui.placeKind,'id="place-kind"')+'<label class="search-wrap">'+icon('search')+'<span class="sr-only">Sök platskort</span><input id="library-search" value="'+esc(ui.search)+'" placeholder="Sök plats eller beskrivning…" autocomplete="off"></label></div><p class="library-hint" style="margin-bottom:20px">Byggnad, vardagsliv och sinnesintryck varieras var för sig. De senaste platsernas namn och byggnader undviks.</p><div id="library-results">'+(places.length?'<div class="cards">'+places.map(p=>'<article class="panel character-card"><div class="actions">'+icon(p.kind==='Värdshus'?'book':p.kind==='By'?'home':'map')+badge(p.kind,'dim')+(p.campaignIds.includes(c.id)?badge('I kampanjen','gold'):'')+'</div><h3>'+esc(p.name)+'</h3><p>'+esc(p.description)+'</p><div class="actions">'+btn('Öppna kort','place-profile',{id:p.id},'primary small','map')+btn('Redigera','place-form',{id:p.id},'ghost small','edit')+'</div></article>').join('')+'</div>':empty('Ge världen ett nytt hörn.','Generera ett kort för ett värdshus, en affär eller en by. Sparade platser kan användas i flera kampanjer.',btn('Generera plats','generate-place',{},'primary','spark')))+'</div>';}
function placeProfile(id){const p=findPlace(id);if(!p)return;const saved=state.places.some(item=>item.id===id),inAdventure=state.draft?.places?.some(item=>item.id===id),c=activeCampaign();showModal(p.name,'<div class="actions" style="margin-bottom:20px">'+badge(p.kind)+(p.archived?badge('Arkiverad','dim'):'')+'</div><div class="profile"><section class="profile-block"><h3>En snabb bild</h3><p class="pre">'+esc(p.description)+'</p></section><section class="profile-block"><h3>Vid spelbordet</h3><p>'+esc(p.use)+'</p></section>'+placeContextMarkup(p.placeContext)+(p.notes?'<section class="profile-block"><h3>Egna anteckningar</h3><p class="pre">'+esc(p.notes)+'</p></section>':'')+(p.campaignIds.length?'<section class="profile-block"><h3>Används i</h3><p>'+esc(p.campaignIds.map(id=>state.campaigns.find(c=>c.id===id)?.name).filter(Boolean).join(' · '))+'</p></section>':'')+'</div>',null,btn('Redigera','place-form',{id},'ghost','edit')+(saved?btn(p.archived?'Återställ':'Arkivera','archive-place',{id},'ghost','archive'):(inAdventure?'':btn('Generera en annan','generate-place',{kind:p.kind},'ghost','shuffle'))+btn('Spara i biblioteket','save-place',{id},'ghost','book'))+(p.campaignIds.includes(c.id)?badge('Sparad i kampanjen','gold'):btn('Spara i kampanj','save-place',{id,campaign:true},'primary','plus')));}
function placeForm(id){const p=findPlace(id);if(!p)return;showModal('Redigera platskort',field('Namn','name',p.name,'required maxlength="160"')+select('Typ','kind',[...new Set([...placeTypes,p.kind])],p.kind)+area('Kort beskrivning','description',p.description)+area('Vid spelbordet','use',p.use)+area('Egna anteckningar','notes',p.notes)+'<p class="field-help">Samma platskort uppdateras i alla kampanjer där det används.</p>',values=>{Object.assign(p,values);persist('Platskortet uppdaterades.');placeProfile(id);return false;});}

function partyLevelText(party){
  if(!party.levels.length)return 'Grupp ej kopplad';
  const min=Math.min(...party.levels),max=Math.max(...party.levels);
  return min===max?'Nivå '+min:'Nivå '+min+'–'+max+' · blandad grupp';
}
function partySummary(party){return party.levels.length?party.levels.length+' rollpersoner · '+partyLevelText(party)+(party.mode==='custom'?' · planeringsgrupp':''): 'Koppla rollpersoner när du vill använda en grupp';}
function partyControls(party,mode='campaign',levels=''){
  return '<div class="party-card"><div class="eyebrow">'+(party.mode==='custom'?'GRUPP INFÖR PLANERING':'KAMPANJENS ROLLPERSONER')+'</div><p>'+esc(partySummary(party))+'</p>'+
    (party.players.length?'<ul class="party-members">'+party.players.map(p=>'<li><span>'+esc(p.name)+'</span><strong>Nivå '+p.level+'</strong></li>').join('')+'</ul>':'')+
    btn('Välj rollpersoner','party',{id:party.campaignId??state.activeCampaignId},'small ghost','people')+'</div>'+
    select('Underlag för gruppen','partyMode',[['campaign','Hämta från kampanjens rollpersoner'],['custom','Förbered för en annan grupp']],mode)+
    '<div data-custom-party'+(mode==='custom'?'':' hidden')+'>'+field('Planeringsgruppens nivåer','partyLevels',levels,'required maxlength="70" placeholder="T.ex. 3, 3, 4, 5"'+(mode==='custom'?'':' disabled'))+'<p class="field-help">Ett valfritt undantag för planering. Det ändrar inte rollpersonerna.</p></div>';
}
const reactionWords={like:'Gillar',dislike:'Ogillar',neutral:'Neutral'};
function npcMemoryCount(npc){return npc.memories.length+(npc.reactions??[]).filter(r=>!r.retracted).length;}
function knownPlayers(npc){
  const ids=[...new Set([...activeCampaign().playerIds,...(npc.reactions??[]).filter(r=>!r.retracted).map(r=>r.playerId)])];
  return ids.map(id=>state.players.find(p=>p.id===id)).filter(Boolean);
}
function relationsMarkup(npc){
  const players=knownPlayers(npc);
  if(!players.length)return '<p class="field-help">Koppla rollpersoner till kampanjen för att spara NPC:ns inställning till var och en.</p>'+btn('Välj rollpersoner','party',{},'small ghost','people');
  return '<div class="relations-list">'+players.map(player=>{
    const current=latestReaction(npc,player.id);
    return '<div class="relation-person"><div class="card-feedback" role="group" aria-label="'+esc(npc.name)+'s inställning till '+esc(player.name)+'">'+
      ['like','dislike','neutral'].map(value=>'<button type="button" class="feedback-btn" aria-label="'+esc(reactionWords[value]+' '+player.name)+'" aria-pressed="'+(current?.attitude===value)+'" data-value="'+value+'" data-rel-player="'+player.id+'" data-action="npc-reaction" data-p="'+esc(JSON.stringify({npcId:npc.id,playerId:player.id,attitude:value}))+'">'+(value==='neutral'?'':icon(value))+reactionWords[value]+'</button>').join('')+
      '</div><strong>'+esc(player.name)+'</strong><small>'+esc(current?reactionWords[current.attitude]+' · '+displayDate(current.at):'Ingen noterad inställning')+'</small>'+
      (current?'<p class="relation-reason">'+esc(current.note||'Snabb notering sparad.')+'</p><div class="actions">'+link(current.note?'Redigera orsak':'Lägg till orsak','reaction-note',{npcId:npc.id,reactionId:current.id})+link('Ångra senaste','undo-reaction',{npcId:npc.id,reactionId:current.id})+'</div>':'')+'</div>';
  }).join('')+'</div>';
}
function relationSummary(npc){
  const entries=knownPlayers(npc).map(p=>({player:p,reaction:latestReaction(npc,p.id)})).filter(item=>item.reaction);
  return entries.length?'<div class="relation-summary">'+entries.map(({player,reaction})=>'<span class="relation-state '+reaction.attitude+'">'+(reaction.attitude==='neutral'?'':icon(reaction.attitude))+'<strong>'+esc(reactionWords[reaction.attitude])+'</strong> '+esc(player.name)+'</span>').join('')+'</div>':'';
}
function compactRelations(npc){return relationSummary(npc)+'<details class="card-relations" data-rel-npc="'+npc.id+'"><summary>Snabbnotering per rollperson</summary>'+relationsMarkup(npc)+'</details>';}
function reactionHistory(npc){
  const reactions=[...(npc.reactions??[])].filter(r=>!r.retracted).reverse();
  if(!reactions.length)return '<p class="field-help">Gillar, ogillar och neutral sparas med datum. Lägg till en orsak när du vill.</p>';
  const row=r=>{
    const player=state.players.find(p=>p.id===r.playerId),c=state.campaigns.find(c=>c.id===r.campaignId),a=state.adventures.find(a=>a.id===r.adventureId),scene=a?.scenes.find(s=>s.id===r.sceneId);
    return '<article class="memory-item"><div class="actions">'+badge(reactionWords[r.attitude],r.attitude==='dislike'?'red':r.attitude==='like'?'gold':'dim')+'<strong>'+esc(player?.name||'Tidigare rollperson')+'</strong><small class="muted">'+esc(displayDate(r.at))+'</small></div>'+
      (r.note?'<p class="pre">'+esc(r.note)+'</p>':'')+'<p class="field-help">'+esc(r.campaignName||c?.name||'Tidigare kampanj')+(r.sceneTitle?' · '+esc(r.sceneTitle):' · Fristående notering')+'</p>'+link(r.note?'Redigera orsak':'Lägg till orsak','reaction-note',{npcId:npc.id,reactionId:r.id})+'</article>';
  };
  return reactions.slice(0,6).map(row).join('')+(reactions.length>6?'<details><summary>Visa '+(reactions.length-6)+' äldre noteringar</summary>'+reactions.slice(6).map(row).join('')+'</details>':'');
}
function saveReaction(p){
  let npc=state.npcs.find(n=>n.id===p.npcId);
  if(!npc){const generated=findNPC(p.npcId);if(!generated)throw Error('NPC-kortet saknas.');npc=clone(generated);state.npcs.push(npc);}
  const profileOpen=modal.open&&modal.dataset.mode==='npc'&&modal.dataset.npcId===p.npcId,scroll=modal.scrollTop;
  const openIds=[...document.querySelectorAll('details[data-rel-npc][open]')].map(el=>el.dataset.relNpc);
  recordNPCReaction(state,p);persist('NPC:ns inställning till rollpersonen sparades.');
  for(const id of openIds)document.querySelector('details[data-rel-npc="'+CSS.escape(id)+'"]')?.setAttribute('open','');
  if(profileOpen){npcProfile(p.npcId);modal.scrollTop=scroll;modal.querySelector('[data-rel-player="'+CSS.escape(p.playerId)+'"][data-value="'+p.attitude+'"]')?.focus({preventScroll:true});}
}
function reactionNoteForm(p){
  const npc=state.npcs.find(n=>n.id===p.npcId),reaction=npc?.reactions?.find(r=>r.id===p.reactionId),player=state.players.find(p=>p.id===reaction?.playerId);if(!reaction)return;
  showModal(reactionWords[reaction.attitude]+' '+(player?.name||'rollpersonen'),area('Vad vill NPC:n minnas?','note',reaction.note,'placeholder="T.ex. Lyra hotade att stänga färjan. Kräver en ursäkt innan de får hjälp igen."')+'<p class="field-help">En kort orsak räcker. Den följer samma NPC och rollperson till framtida möten.</p>',values=>{reaction.note=values.note;persist('Orsaken sparades.');npcProfile(p.npcId);return false;});
}
function causalSelection(a){
  const allowed=situationParts(a).filter(part=>!part.locked).map(part=>part.key);
  return (ui.causalSelections[a.id]??[]).filter(key=>allowed.includes(key));
}
function causalParts(a,draft){
  const p={id:a.id,draft:!!draft},parts=situationParts(a),selected=causalSelection(a),played=adventureHasPlayed(state,a);
  return '<details data-causal-panel="'+esc(a.id)+'" class="flavour-panel causal-parts"'+(ui.causalExpanded[a.id]?' open':'')+'><summary>Äventyrets delar <span class="meta">Välj, lås och slumpa om</span></summary><p class="field-help">Lås de val du vill behålla. När en del ändras byggs dess följder om: platsernas funktion, information, resurser och hot följer den nya kombinationen.</p><div class="flavour-parts">'+parts.map(part=>'<div class="flavour-part"><label class="part-select"><input type="checkbox" aria-label="Välj '+esc(part.label.toLocaleLowerCase('sv-SE'))+'" data-causal-select="'+part.key+'" data-adventure="'+a.id+'" data-draft="'+!!draft+'"'+(selected.includes(part.key)?' checked':'')+(part.locked?' disabled':'')+'></label><div class="part-copy"><span class="eyebrow">'+esc(part.label)+'</span>'+btn(part.options.find(o=>o.id===part.value).label,'causal-choice',{...p,key:part.key},'text-link','',''+(part.locked?'disabled':''))+'</div><button type="button" class="icon-btn small '+(part.locked?'locked':'')+'" aria-label="'+esc((part.locked?'Lås upp ':'Lås ')+part.label.toLocaleLowerCase('sv-SE'))+'" aria-pressed="'+part.locked+'" data-action="causal-lock" data-p="'+esc(JSON.stringify({...p,key:part.key}))+'">'+icon(part.locked?'lock':'unlock')+'</button></div>').join('')+'</div><div class="actions part-selection-tools">'+link('Markera alla olåsta','causal-all',p)+'<small class="muted">'+selected.length+' valda</small></div>'+(!draft?'<label class="check-row variant-choice"><input type="checkbox" data-variant-choice="'+a.id+'"'+(played||ui.variantChoices[a.id]?' checked':'')+(played?' disabled':'')+'><span>Spara som en ny variant'+(played?'<small class="field-help">Tidigare spelmöten och världslägen finns kvar i originalet.</small>':'')+'</span></label>':'')+'<div class="actions rule-line">'+btn('Slumpa valda delar','causal-reroll',p,'primary small','shuffle',selected.length?'':'disabled')+(canUndoAdventure(a,p)?btn('Ångra senaste ändringen','undo-adventure-change',p,'ghost small'):'')+'</div><p class="field-help">Personernas identiteter och egna anteckningar behålls. Nya platskort skapas när ändringen kräver det. Egna formuleringar behålls och behöver granskas efter ändringen.</p></details>';
}
function causalStory(a,draft){
  const footer=draft?'<div class="story-actions">'+select('Spara i kampanj','save-campaign',state.campaigns.map(c=>[c.id,c.name]),draft.targetCampaignId??state.activeCampaignId,'id="save-campaign"')+btn('Spara i kampanj','save-adventure',{},'primary','book')+'</div>':'<div class="story-actions">'+btn('Redigera överblick','edit-adventure',{id:a.id},'ghost','edit')+btn('Flytta till kampanj','move-adventure',{id:a.id},'ghost','book')+'</div>';
  return causalStoryMarkup(a,{...situationViewOptions(a,draft),draft,parts:causalParts(a,draft),footer,party:partySummary(adventureParty(state,a,draft?.targetCampaignId??a.campaignId??state.activeCampaignId)),displayDate,sceneOptions:scene=>sceneOptionsMarkup(a,scene,situationViewOptions(a,draft))});
}
function changeSituation(p,values={}){
  const a=flavourTarget(p);if(!a)return;
  const before=clone(a),copy=!p.draft&&(adventureHasPlayed(state,a)||!!ui.variantChoices[a.id]);
  const result=rerollSituationAdventure(state,a,{keys:Object.keys(values).length?[]:causalSelection(a),values,copy},p.draft?state.draft:null);
  ui.lastAdventureChange=copy?null:{id:result.id,draft:!!p.draft,before,after:clone(result)};
  ui.adventureId=result.id;closeModal();persist(copy?'En ny variant skapades.':'Situationen och dess följder byggdes om.');return result;
}
function situationChoiceForm(p){
  const a=flavourTarget(p),part=a&&situationParts(a).find(part=>part.key===p.key);if(!part||part.locked)return;
  showModal(part.label,select('Välj '+part.label.toLocaleLowerCase('sv-SE'),'choice',part.options.map(o=>[o.id,o.label+(o.compatible?'':' · saknar stöd med nuvarande val'),!o.compatible]),part.value)+'<p class="field-help">Fakta och spelstöd som beror på valet uppdateras tillsammans. Grå val saknar stöd med de andra valen. Andra låsta val behålls.</p>',values=>{if(values.choice===part.value){closeModal();return false;}changeSituation(p,{[p.key]:values.choice});return false;});
}
function flavourTarget(p){return p.draft?state.draft?.adventure:state.adventures.find(a=>a.id===p.id);}
function selectedParts(a){
  const allowed=adventureFlavour(a).filter(part=>!part.locked).map(part=>part.key);
  return (ui.partSelections[a.id]??[]).filter(key=>allowed.includes(key));
}
function savesVariant(a,p,options={}){return !p.draft&&(adventureHasPlayed(state,a)||!!ui.variantChoices[a.id]||!!options.type);}
function canUndoAdventure(a,p){
  const undo=ui.lastAdventureChange;
  return undo&&undo.id===a.id&&undo.draft===!!p.draft&&!adventureHasPlayed(state,a)&&JSON.stringify(a)===JSON.stringify(undo.after);
}
function applyAdventureChange(p,options){
  const a=flavourTarget(p);if(!a)return;
  const before=clone(a),copy=savesVariant(a,p,options);
  const result=rerollAdventureParts(state,a,{...options,copy},p.draft?state.draft:null);
  ui.lastAdventureChange=copy?null:{id:result.id,draft:!!p.draft,before,after:clone(result)};
  ui.adventureId=result.id;closeModal();
  persist(copy?'En ny variant sparades. Originalet och tidigare spelhändelser finns kvar.':'Valda delar ändrades. Du kan ångra den senaste ändringen.');
  return result;
}
function undoAdventureChange(p){
  const a=flavourTarget(p);if(!a||!canUndoAdventure(a,p))throw Error('Äventyret har ändrats sedan dess. Den tidigare ändringen kan inte längre ångras separat.');
  const previous=clone(ui.lastAdventureChange.before);for(const key of Object.keys(a))delete a[key];Object.assign(a,previous);ui.lastAdventureChange=null;persist('Den senaste ändringen ångrades.');
}
function rerollPartsForm(p){
  const a=flavourTarget(p);if(!a)return;if(isSituation(a)){notify('Använd Äventyrets delar för att ändra situationen.');return;}
  const choices=[['terrain','Miljö','Byter omgivning och miljöbeskrivning. Platskorten behåller sin identitet.'],['theme','Spelton','Byter ton och DM-stöd för uppdraget.'],['type','Nytt uppdrag','Skapar en annan grundsituation och nya scener. Sparade äventyr får en ny variant.']];
  const rows=choices.map(([value,label,description])=>'<label class="check-row"><input type="checkbox" name="parts" value="'+value+'"><span><strong>'+label+'</strong><small class="field-help" style="display:block">'+description+'</small></span></label>').join('');
  showModal('Miljö & upplägg','<p class="modal-help">Välj vad du vill slå om.</p><div class="check-list">'+rows+'</div><p class="field-help">NPC:er byts på sina kort. Ett nytt uppdrag ersätter scenerna; originalet sparas när äventyret redan ligger i en kampanj.</p>'+(!p.draft?'<p class="field-help">'+(savesVariant(a,p)?'Ändringen sparas som en ny variant.':'Miljö och spelton ändrar originalet. Under Äventyrets delar kan du välja att spara som variant.')+'</p>':''),(values,form)=>{
    const selected=new FormData(form).getAll('parts');
    applyAdventureChange(p,{terrain:selected.includes('terrain'),theme:selected.includes('theme'),type:selected.includes('type')});
  },'','Slumpa valda inställningar');
}
function flavourPanel(a,draft){
  const parts=adventureFlavour(a);if(!parts.length)return '';
  const p={id:a.id,draft:!!draft},selected=selectedParts(a),unlocked=parts.filter(part=>!part.locked),played=adventureHasPlayed(state,a);
  const rows=parts.map(part=>'<div class="flavour-part"><label class="part-select"><input type="checkbox" aria-label="Välj '+esc(part.label.toLocaleLowerCase('sv-SE'))+'" data-part-select="'+part.key+'" data-adventure="'+a.id+'" data-draft="'+!!draft+'"'+(selected.includes(part.key)?' checked':'')+(part.locked?' disabled':'')+'></label><div class="part-copy"><span class="eyebrow">'+esc(part.label)+'</span>'+link(part.value,'flavour-choice',{...p,key:part.key})+'</div><button type="button" class="icon-btn small '+(part.locked?'locked':'')+'" aria-label="'+esc((part.locked?'Lås upp ':'Lås ')+part.label.toLocaleLowerCase('sv-SE'))+'" aria-pressed="'+part.locked+'" data-action="flavour-lock" data-p="'+esc(JSON.stringify({...p,key:part.key}))+'">'+icon(part.locked?'lock':'unlock')+'</button></div>').join('');
  const mode=!draft?'<label class="check-row variant-choice"><input type="checkbox" data-variant-choice="'+a.id+'"'+(played||ui.variantChoices[a.id]?' checked':'')+(played?' disabled':'')+'><span>Spara ändringar som en ny variant'+(played?'<small class="field-help">Äventyret har spelats. Tidigare spelhändelser stannar i originalet.</small>':'')+'</span></label>':'';
  return '<section class="flavour-panel"><div class="panel-head"><div><h3>Äventyrets delar</h3><p class="field-help">Markera delarna du vill slå om. Klicka på en detalj för att välja eller skriva själv. Lås skyddar mot slumpning.</p></div></div><div class="flavour-parts">'+rows+'</div><div class="actions part-selection-tools">'+(unlocked.length?link('Markera alla olåsta','parts-select-all',p):badge('Alla delar är låsta','gold'))+(selected.length?link('Rensa val','parts-clear',p):'')+'<small class="muted">'+selected.length+' valda</small></div>'+mode+'<div class="actions rule-line">'+btn('Slumpa valda delar','flavour-reroll',p,'primary small','shuffle',selected.length?'':'disabled')+(canUndoAdventure(a,p)?btn('Ångra senaste ändringen','undo-adventure-change',p,'ghost small'):'')+'</div></section>';
}
function rerollFlavour(p,values={},custom={}){
  const a=flavourTarget(p);if(!a)return;
  const explicit=Object.keys(values).length||Object.keys(custom).length;
  return applyAdventureChange(p,{flavourKeys:explicit?[]:selectedParts(a),flavourValues:values,flavourCustomValues:custom});
}
function flavourChoiceForm(p){
  const a=flavourTarget(p),part=a&&adventureFlavour(a).find(item=>item.key===p.key);if(!part)return;
  showModal(part.label,select('Välj detalj','choice',part.options.map(option=>[option.id,option.label+(option.compatible?'':' · passar inte med övriga val'),!option.compatible]),part.id)+'<p class="field-help">Valet kombineras med resten av äventyret. Du kan också skriva en egen del.</p>',values=>{if(values.choice===part.id){closeModal();return false;}rerollFlavour(p,{[p.key]:values.choice});return false;},btn('Skriv en egen del','flavour-custom',p,'ghost','edit'));
}
function flavourCustomForm(p){
  const a=flavourTarget(p),part=a&&adventureFlavour(a).find(item=>item.key===p.key);if(!part)return;
  const profile=part.options.find(option=>option.id===part.id),labels={object:'Så nämns det i en mening',subject:'Kortform med bestämd form',need:'Särskilt behov eller villkor',reward:'En möjlig följd',event:'Händelsen / tidsgränsen',stakes:'Vad händer om tiden går?',signs:'Synliga varningstecken',knowledge:'Vad vägvisaren vet · efter namnet',trial:'Vad gruppen möter',clue:'Ledtråd eller lösningsmöjlighet',final:'Vad som behöver göras i avgörandet',place:'Platsens kortnamn',action:'Motpartens drivkraft · efter namnet',detail:'En utmärkande detalj',effect:'Vad föremålet gör vid skyddsplatsen',pattern:'Vad tecknet gör',risk:'Vilken fara tecknet medför',hook:'Hur delen påverkar kroken',setup:'Det konkreta motståndet',solution:'Möjliga sätt att lösa motståndet',reveal:'Vad som visar sig',choice:'Valet som gruppen ställs inför',text:'Belöning / fortsättning'};
  const fields=Object.keys(profile).filter(key=>!['id','label'].includes(key)&&typeof profile[key]==='string'),editor=narrativeEditor(profile,fields,value=>resolveText(value,a,state,p.draft?state.draft:null));
  showModal('Egen del · '+part.label,field('Namn på delen','label',profile.label,'required maxlength="180"')+fields.map(key=>area(labels[key]??key,'value_'+key,editor.values[key])).join('')+'<p class="field-help">Oredigerade fält fortsätter följa äventyrets val. Det du skriver själv sparas som din egen text.</p>',values=>{const input=Object.fromEntries(fields.map(key=>[key,values['value_'+key]])),custom={label:values.label,...editor.merge(input)};if(custom.label===profile.label&&fields.every(key=>custom[key]===profile[key])){closeModal();return false;}rerollFlavour(p,{}, {[p.key]:custom});return false;});
}


render();
