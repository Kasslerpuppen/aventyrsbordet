// AdventureDeskGUI 1.34.0 — canonical GUI, from working-tree source.

const playerPortalMode=new URLSearchParams(location.search).get('view')==='player';
const inspect=document.querySelector('#inspect'),toast=document.querySelector('#toast');
function showToast(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(window.tt);window.tt=setTimeout(()=>toast.classList.remove('show'),2100)}
function renderFormulaText(el,text){el.replaceChildren();const expr=/\b\d*d\d+(?:\s*[+-]\s*(?:\d*d\d+|\d+))*/gi;let last=0,match;while((match=expr.exec(text))){el.append(document.createTextNode(text.slice(last,match.index)));const formula=match[0].replace(/\s+/g,'');const link=document.createElement('button');link.type='button';link.className='dice-link';link.dataset.roll=formula;link.dataset.rollLabel='Vapenskada';link.textContent=match[0];link.setAttribute('aria-label','Slå '+formula);el.append(link);last=expr.lastIndex}el.append(document.createTextNode(text.slice(last)))}
const diceSides=[4,6,8,10,12,20,100];let diceCounts={},diceModifier=0,diceInstances=[],diceSequence=0,diceDrag=null,skipDieClick=false;
function parseDiceFormula(raw){const expression=raw.replace(/\s+/g,'').toLowerCase();if(!expression||!(/^[+-]?(?:\d*d\d+|\d+)(?:[+-](?:\d*d\d+|\d+))*$/.test(expression)))return null;const terms=expression.match(/[+-]?(?:\d*d\d+|\d+)/g);if(!terms||terms.join('')!==expression)return null;const counts={};let modifier=0;for(const term of terms){const die=term.match(/^([+-]?)(\d*)d(\d+)$/);if(die){if(die[1]==='-')return null;const count=Number(die[2]||1),face=Number(die[3]);if(face<2||face>1000||count>50)return null;counts[face]=(counts[face]||0)+count}else modifier+=Number(term)}return{counts,modifier}}
const tray = document.querySelector('#dice-stage');
const formulaInput = document.querySelector('#dice-formula');
const bonusInput = document.querySelector('#dice-modifier');
const trayStatus = document.querySelector('#dice-status');
const glyphs = {4:[50,80],6:[50,52],8:[48,50],10:[50,45],12:[50,51],20:[50,58],100:[50,51]};
function graphic(face,value,palette=false){
  const key=glyphs[face]?face:100;
  const [x,y]=glyphs[key];
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.dataset.die=key;
  svg.setAttribute('viewBox','0 0 100 100');
  svg.setAttribute('aria-hidden','true');
  svg.innerHTML='<use href="#facets-'+key+'" width="100" height="100"/><text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" fill="var(--die-number)" font-size="'+(String(value).length>2?18:24)+'" font-weight="700">'+Number(value)+'</text>';
  if(palette && glyphs[face]) svg.innerHTML='<use href="#palette-'+face+'" width="100" height="100"/>';
  return svg;
}
function rollDie(die){
  const roll=()=>1+Math.floor(Math.random()*die.sides);
  die.normal=roll(); die.other=roll();
}
function rows(){return Math.max(3,Math.ceil(diceInstances.length/4))}
function updateResults(){
  const target=document.querySelector('#dice-totals');
  if(!diceInstances.length){target.replaceChildren();return}
  const total=key=>diceInstances.reduce((sum,d)=>sum+d[key],diceModifier);
  const a=total('normal'), b=total('other');
  target.innerHTML='<output aria-label="Normalt slag">'+a+'</output><small>Adv: '+Math.max(a,b)+'</small><small>Dis: '+Math.min(a,b)+'</small>';
}
function paintTokens(){
  tray.replaceChildren();
  tray.style.height=Math.max(210,rows()*72)+'px';
  diceInstances.forEach((die,i)=>{
    const token=document.createElement('button');
    token.className='die-token';token.type='button';token.dataset.sides=die.sides;
    token.style.left=(die.x??[22,57,38,77][i%4])+'%';
    token.style.top=(die.y??((Math.floor(i/4)+.55+(i%2)*.24)/rows()*100))+'%';
    token.title='Slå om d'+die.sides;
    function draw(){
      token.replaceChildren(graphic(die.sides,die.normal));
      token.setAttribute('aria-label','Slå om d'+die.sides+', visar '+die.normal);
    }
    draw();
    let drag=null, moved=false;
    token.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      moved=false;drag={x:e.clientX,y:e.clientY,left:token.offsetLeft,top:token.offsetTop};
      token.setPointerCapture(e.pointerId);
    };
    token.onpointermove=e=>{
      if(!drag||!e.isPrimary)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!moved&&Math.hypot(dx,dy)<5)return;
      moved=true;
      const clamp=(n,limit,half)=>100*Math.min(limit-half,Math.max(half,n))/limit;
      die.x=clamp(drag.left+dx,tray.clientWidth,token.offsetWidth/2);
      die.y=clamp(drag.top+dy,tray.clientHeight,token.offsetHeight/2);
      token.style.left=die.x+'%';token.style.top=die.y+'%';
    };
    token.onpointerup=()=>{if(drag && moved) rememberDiceSetup();drag=null};
    token.onpointercancel=()=>{if(drag && moved) rememberDiceSetup();drag=null;moved=true};
    token.onclick=e=>{
      if(moved&&e.detail){moved=false;return}
      rollDie(die);draw();updateResults();trayStatus.textContent='d'+die.sides+' omslagen';
    };
    tray.append(token);
  });
}
function refreshTray(){
  rememberDiceSetup();
  const counts={};
  diceInstances.forEach(d=>counts[d.sides]=(counts[d.sides]||0)+1);
  formulaInput.value=Object.entries(counts).map(([s,n])=>(n===1?'':n)+'d'+s).join('+');
  bonusInput.value=formatBonus(diceModifier);
  const grid=document.querySelector('#dice-grid');grid.replaceChildren();
  for(const face of new Set([...diceSides,...Object.keys(counts).map(Number)])){
    const cell=document.createElement('div');cell.className='die-control';
    const add=document.createElement('button');add.className='die-face';add.setAttribute('aria-label','Lägg till d'+face);
    add.append(graphic(face,face,true));add.onclick=()=>{
      if(diceInstances.length>=50)return;
      const d={sides:face};rollDie(d);diceInstances.push(d);refreshTray();
    };
    const remove=document.createElement('button');remove.className='die-change';remove.textContent='×';remove.disabled=!counts[face];
    remove.setAttribute('aria-label','Ta bort en d'+face);
    remove.onclick=()=>{diceInstances.splice(diceInstances.map(d=>d.sides).lastIndexOf(face),1);refreshTray()};
    cell.append(add,remove);grid.append(cell);
  }
  paintTokens();updateResults();trayStatus.textContent=diceInstances.length?'Tryck för att slå om · dra för att flytta':'Välj en tärning ovan';
}
function replacePool(parsed){
  diceInstances=[];
  for(const [sides,n] of Object.entries(parsed.counts)){
    for(let i=0;i<n;i++){const d={sides:Number(sides)};rollDie(d);diceInstances.push(d)}
  }
  refreshTray();
}
function validPool(parsed){
  const n=parsed&&Object.values(parsed.counts).reduce((a,b)=>a+b,0);
  return n>0&&n<=50&&Number.isSafeInteger(parsed.modifier);
}
function loadDiceFormula(formula){
  const parsed=parseDiceFormula(formula);
  if(!validPool(parsed)){showToast('Ogiltig tärningsformel');return}
  diceModifier=parsed.modifier; replacePool(parsed);showOverlay('dice-view');
}
const diceSetupKey = 'aventyrsbordet.dice-setup.v1';
let sessionDiceSetup;
function rememberDiceSetup(){
  sessionDiceSetup = {
    modifier: diceModifier,
    dice: diceInstances.map(({sides,x,y}) => ({sides,x,y}))
  };
  try { localStorage.setItem(diceSetupKey, JSON.stringify(sessionDiceSetup)) } catch {}
}
function openLastDiceSetup(){
  let setup = sessionDiceSetup;
  if (!setup) {
    try { setup = JSON.parse(localStorage.getItem(diceSetupKey)) } catch {}
  }
  const positionOK = n => n === undefined || (Number.isFinite(n) && n >= 0 && n <= 100);
  if (!setup || !Number.isSafeInteger(setup.modifier) || !Array.isArray(setup.dice)
      || setup.dice.length > 50 || !setup.dice.every(d => d && Number.isInteger(d.sides)
        && d.sides >= 2 && d.sides <= 1000 && positionOK(d.x) && positionOK(d.y))) {
    loadDiceFormula('d20');
    return;
  }
  diceModifier = setup.modifier;
  diceInstances = setup.dice.map(d => ({...d}));
  diceInstances.forEach(rollDie);
  refreshTray();
  showOverlay('dice-view');
}
document.querySelector('#open-dice').onclick = openLastDiceSetup;
document.querySelectorAll('[data-open-dice]').forEach(b => b.onclick = openLastDiceSetup);
document.addEventListener('click',e=>{const link=e.target.closest('.dice-link');if(link)loadDiceFormula(link.dataset.roll)});
formulaInput.onchange=()=>{
  const parsed=parseDiceFormula(formulaInput.value);
  if(!validPool(parsed)){refreshTray();trayStatus.textContent='Ogiltig formel. Det tidigare slaget visas.';return}
  if(/[+-]\d+$/i.test(formulaInput.value.replace(/\s/g,'')))diceModifier=parsed.modifier;
  replacePool(parsed);
};
function formatBonus(value){
  return value > 0 ? '+' + value : String(value).replace('-', '−');
}
function setBonus(value){
  if (!Number.isSafeInteger(value)) return;
  diceModifier = value;
  rememberDiceSetup();
  updateResults();
}
bonusInput.oninput = () => {
  const raw = bonusInput.value.trim().replace('−', '-');
  if (/^[+-]?\d+$/.test(raw)) setBonus(Number(raw));
};
bonusInput.onblur = () => {
  if (!bonusInput.value.trim()) setBonus(0);
  bonusInput.value = formatBonus(diceModifier);
};
for (const [id, delta] of [['mod-minus', -1], ['mod-plus', 1]]) {
  document.getElementById(id).onclick = () => {
    setBonus(diceModifier + delta);
    bonusInput.value = formatBonus(diceModifier);
  };
}
document.querySelector('#roll-dice').onclick=()=>{diceInstances.forEach(rollDie);refreshTray()};
document.querySelector('#clear-dice').onclick=()=>{diceInstances=[];diceModifier=0;refreshTray()};
function showOverlay(id){document.querySelector('#'+id).classList.add('show')}function closeOverlay(id){document.querySelector('#'+id).classList.remove('show')}
function showLightbox(title,meta='Stämningsbild',portrait=false){document.querySelector('#lightbox-art').replaceChildren();document.querySelector('#lightbox-title').textContent=title;document.querySelector('#lightbox-meta').textContent=meta;document.querySelector('#lightbox-art').classList.toggle('portrait-art',portrait);document.querySelector('#lightbox-art').setAttribute('aria-label',meta+' · '+title);document.querySelector('#lightbox-caption').textContent=portrait?'Porträttvisning. Stäng för att återgå till personkortet.':'Större bildvy. Källtext och synlighet finns i bildkortets detaljer.';showOverlay('lightbox')}
const canvas=document.querySelector('#canvas'),board=document.querySelector('#board'),boardScale=document.querySelector('#boardScale');let zoom=1,baseW=0,baseH=0,dragState=null,skipPinClick=false;const touchPoints=new Map();let pinchState=null,panState=null;const boardGutter=1100;
const canvasHint=document.querySelector('.canvas-hint');if(canvasHint)setTimeout(()=>canvasHint.classList.add('is-hidden'),5000);
function boardPadding(){return Math.max(boardGutter*zoom,canvas.clientWidth/2,canvas.clientHeight/2)}
function sizeBoardSurface(preserveView=true){const pad=boardPadding(),oldLeft=parseFloat(boardScale.style.paddingLeft)||0,oldTop=parseFloat(boardScale.style.paddingTop)||0;boardScale.style.boxSizing='content-box';boardScale.style.maxWidth='none';boardScale.style.minWidth='0';boardScale.style.padding=pad+'px';boardScale.style.width=(baseW*zoom)+'px';boardScale.style.height=(baseH*zoom)+'px';if(preserveView){canvas.scrollLeft=Math.max(0,canvas.scrollLeft+pad-oldLeft);canvas.scrollTop=Math.max(0,canvas.scrollTop+pad-oldTop)}}
let lastDesktopZoomAnchor=null;
function applyZoom(next,anchor=null){
  if(!baseW){baseW=Math.max(850,board.clientWidth,canvas.clientWidth/zoom);baseH=Math.max(760,canvas.clientHeight/zoom)}
  const previousZoom=zoom,nextZoom=Math.max(.25,Math.min(1.6,Math.round(next*100)/100));
  if(nextZoom===previousZoom)return;
  const x=Math.max(0,Math.min(canvas.clientWidth,anchor?.x??canvas.clientWidth/2)),y=Math.max(0,Math.min(canvas.clientHeight,anchor?.y??canvas.clientHeight/2)),oldPad=parseFloat(boardScale.style.paddingLeft)||boardGutter*previousZoom;
  const boardX=(canvas.scrollLeft+x-oldPad)/previousZoom,boardY=(canvas.scrollTop+y-oldPad)/previousZoom;
  zoom=nextZoom;board.style.width=baseW+'px';board.style.height=baseH+'px';board.style.minWidth='0';board.style.transformOrigin='top left';board.style.transform=`scale(${zoom})`;sizeBoardSurface(false);
  const newPad=boardPadding();canvas.scrollLeft=newPad+boardX*zoom-x;canvas.scrollTop=newPad+boardY*zoom-y;
  document.querySelector('#zoom-level').textContent=Math.round(zoom*100)+'%';updateConnections();
}
canvas.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=canvas.getBoundingClientRect();lastDesktopZoomAnchor={x:e.clientX-r.left-canvas.clientLeft,y:e.clientY-r.top-canvas.clientTop}});
function focusCards(announce=true,behavior='smooth'){
  const pins=[...board.querySelectorAll('.desk-pin')].filter(pin=>!pin.hidden&&getComputedStyle(pin).display!=='none');
  if(!pins.length){canvas.scrollTo({top:0,left:0,behavior:'smooth'});if(announce)showToast('Inga kort att fokusera på');return}
  const bounds=pins.reduce((box,pin)=>({left:Math.min(box.left,pin.offsetLeft),top:Math.min(box.top,pin.offsetTop),right:Math.max(box.right,pin.offsetLeft+pin.offsetWidth),bottom:Math.max(box.bottom,pin.offsetTop+pin.offsetHeight)}),{left:Infinity,top:Infinity,right:-Infinity,bottom:-Infinity});
  const margin=48,width=Math.max(1,bounds.right-bounds.left),height=Math.max(1,bounds.bottom-bounds.top);
  const fit=Math.min((canvas.clientWidth-margin*2)/width,(canvas.clientHeight-margin*2)/height);
  applyZoom(Math.min(1.6,Math.max(.25,fit)));
  const pad=boardPadding();
  canvas.scrollTo({left:pad+(bounds.left+width/2)*zoom-canvas.clientWidth/2,top:pad+(bounds.top+height/2)*zoom-canvas.clientHeight/2,behavior});
  if(announce)showToast('Alla kort visas');
}
function distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
function updateConnections(){if(!baseW){baseW=Math.max(850,board.clientWidth);baseH=Math.max(760,board.clientHeight,canvas.clientHeight)}const svg=document.querySelector('#connections');svg.setAttribute('viewBox',`0 0 ${board.clientWidth||baseW} ${board.clientHeight||baseH}`);const br=board.getBoundingClientRect();for(const line of svg.querySelectorAll('line')){const from=document.getElementById('desk-entry-'+line.dataset.from),to=document.getElementById('desk-entry-'+line.dataset.to);if(!from||!to)continue;const a=from.getBoundingClientRect(),b=to.getBoundingClientRect();const ax=(a.left+a.width/2-br.left)/zoom,ay=(a.top+a.height/2-br.top)/zoom,bx=(b.left+b.width/2-br.left)/zoom,by=(b.top+b.height/2-br.top)/zoom,dx=bx-ax,dy=by-ay;const edge=(cx,cy,w,h,dx,dy)=>{if(!dx&&!dy)return [cx,cy];const t=1/Math.max(Math.abs(dx)/(w/2||1),Math.abs(dy)/(h/2||1));return [cx+dx*t,cy+dy*t]};const p1=edge(ax,ay,a.width/zoom,a.height/zoom,dx,dy),p2=edge(bx,by,b.width/zoom,b.height/zoom,-dx,-dy);line.setAttribute('x1',p1[0]);line.setAttribute('y1',p1[1]);line.setAttribute('x2',p2[0]);line.setAttribute('y2',p2[1])}}

function resetTouchGesture(){touchPoints.clear();pinchState=null;panState=null}
canvas.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;if(e.isPrimary&&touchPoints.size)resetTouchGesture();touchPoints.set(e.pointerId,{x:e.clientX,y:e.clientY});if(touchPoints.size===2){dragState=null;panState=null;const pts=[...touchPoints.values()];pinchState={distance:distance(pts[0],pts[1]),zoom};e.preventDefault()}else if(touchPoints.size===1&&!e.target.closest('.pin,.desk-pin')){panState={id:e.pointerId,x:e.clientX,y:e.clientY,left:canvas.scrollLeft,top:canvas.scrollTop}}},true);
canvas.addEventListener('pointermove',e=>{if(!touchPoints.has(e.pointerId))return;touchPoints.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pinchState&&touchPoints.size>=2){const pts=[...touchPoints.values()];applyZoom(pinchState.zoom*distance(pts[0],pts[1])/pinchState.distance);e.preventDefault()}else if(panState&&panState.id===e.pointerId){canvas.scrollLeft=panState.left-(e.clientX-panState.x);canvas.scrollTop=panState.top-(e.clientY-panState.y)}},true);
function endTouch(e){touchPoints.delete(e.pointerId);if(touchPoints.size<2)pinchState=null;if(panState&&panState.id===e.pointerId)panState=null}
window.addEventListener('pointerup',endTouch,true);window.addEventListener('pointercancel',endTouch,true);window.addEventListener('lostpointercapture',endTouch,true);window.addEventListener('blur',resetTouchGesture);document.addEventListener('visibilitychange',()=>{if(document.hidden)resetTouchGesture()});
document.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>applyZoom(zoom+(b.dataset.zoom==='in'?.1:-.1),lastDesktopZoomAnchor));canvas.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();const r=canvas.getBoundingClientRect();applyZoom(zoom+(e.deltaY<0?.1:-.1),{x:e.clientX-r.left-canvas.clientLeft,y:e.clientY-r.top-canvas.clientTop})}},{passive:false});document.addEventListener('keydown',e=>{if(e.ctrlKey&&(e.key==='+'||e.key==='=')){e.preventDefault();applyZoom(zoom+.1,lastDesktopZoomAnchor)}else if(e.ctrlKey&&e.key==='-'){e.preventDefault();applyZoom(zoom-.1,lastDesktopZoomAnchor)}});
document.querySelector('#lightbox-info').onclick=()=>closeOverlay('lightbox');
let currentPage = 'desk';
let editorOrigin=null, restoringNav=true;
function syncCampaignContext(){
  const bar=document.querySelector('.context');
  const anchor=bar.querySelector('.context-right');
  bar.querySelectorAll('.crumb,.slash').forEach(node=>node.remove());
  const c=campaignDraft;
  document.querySelector('.campaign strong').textContent=c?.name||'Ingen kampanj vald';
  if(!c)return;
  const path=[{id:'root',name:c.name}];
  if(currentPage==='campaign'||currentPage==='desk'){
    const parts=[];
    for(let i=currentPage==='desk'?deskItem():selected();i;i=c.items.find(parent=>parent.id===i.parent))parts.unshift(i);
    path.push(...parts);
  }
  path.forEach((part,index)=>{
    if(index){const slash=document.createElement('span');slash.className='slash';slash.textContent='/';bar.insertBefore(slash,anchor)}
    const crumb=button(part.name,()=>{
      if(currentPage==='desk')visitDesk(part.id);
      else openCampaign(c.id,part.id==='root'?null:part.id);
    },'crumb'+(index===path.length-1?' current':''));
    if(index===path.length-1)crumb.setAttribute('aria-current','location');
    bar.insertBefore(crumb,anchor);
  });
}
document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const type=b.dataset.add;if(type==='Anteckning')createDeskNote();else openPocket(type)});document.querySelector('#focus').onclick=focusCards;document.querySelector('#share').onclick=()=>showToast('Fler skrivbordsval');
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>closeOverlay(b.dataset.close));document.querySelectorAll('.overlay').forEach(o=>o.addEventListener('click',e=>{if(e.target===o)closeOverlay(o.id)}));document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelectorAll('.overlay.show').forEach(o=>closeOverlay(o.id));inspect.classList.remove('open')}});
new ResizeObserver(()=>{if(zoom===1){baseW=0;baseH=0}updateConnections()}).observe(canvas);requestAnimationFrame(updateConnections);
const pages={desk:document.querySelector('#workspace'),players:document.querySelector('#characters-page'),campaigns:document.querySelector('#campaigns-page'),campaign:document.querySelector('#campaign-detail-page'),create:document.querySelector('#create-page'),library:document.querySelector('#library-page'),battle:document.querySelector('#combat-page')};function showPage(name){const changedPage=currentPage!==name;if(name!=='desk'&&!playerPortalMode&&campaignDraft?.characterOnly){const resume=campaignResume;campaignDraft=campaigns.find(c=>c.id===resume?.id)||campaigns[0]||null;deskId=resume?.desk||campaignDraft?.lastDesk||'root';campaignResume=null;}currentPage=name;if(name==='library')renderLibraryMaterials();syncCampaignContext();Object.entries(pages).forEach(([key,el])=>{if(key==='desk'){el.style.display=name==='desk'?'flex':'none'}else el.classList.toggle('active',key===name)});document.querySelectorAll('[data-page-nav]').forEach(b=>b.classList.toggle('active',b.dataset.pageNav===name||name==='campaign'&&b.dataset.pageNav==='campaigns'));if(name==='desk')requestAnimationFrame(updateConnections);else if(changedPage&&pages[name])pages[name].scrollTop=0;rememberNav();window.dispatchEvent(new CustomEvent('ab:campaign-change'))}
document.querySelectorAll('[data-page-nav]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.pageNav==='battle'){if(playerPortalMode){showToast('Stridsledningen är tillgänglig i spelledarvyn');return}showPage('battle');window.dispatchEvent(new CustomEvent('ab:combat-home'));return}if(b.dataset.pageNav==='desk')deskFromContext();else showPage(b.dataset.pageNav)}));document.querySelectorAll('[data-new-campaign]').forEach(b=>b.onclick=createCampaign);
const el = id => document.getElementById(id);
const newId = () => 'item-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
let campaigns=[];
const storageKey='avbord-ui-campaigns-v2';
try {
  const saved=JSON.parse(localStorage.getItem(storageKey));
  if(Array.isArray(saved)) campaigns=saved;

} catch {}
function formattedBackgroundText(data,format){
  const parts=data?.parts??data?.delar??[];
  const groups=format==='protector'?[[0],[1],[2,3],[4]]:parts.map((_,index)=>[index]);
  return groups.map(group=>group.map(index=>typeof parts[index]==='string'?parts[index]:parts[index]?.text).filter(Boolean).join(' ')).filter(Boolean).join('\n\n');
}
function migrateBackgroundCards(campaign){
  if(!Array.isArray(campaign.items))campaign.items=[];
  const legacy=campaign.items.filter(item=>item.type==='Äventyrsbakgrund');
  for(const card of legacy){
    const adventure=campaign.items.find(item=>item.id===card.adventureId&&item.type==='Äventyr');
    if(!adventure)continue;
    adventure.backgroundCardId??=card.id;
    adventure.openingSceneId??=card.openingSceneId;
    if(!adventure.background&&!adventure.generatedAdventure?.bakgrund)adventure.background=card.background;
    campaign.layouts??={};
    const oldRoot=campaign.layouts.root,target=campaign.layouts[adventure.id]??=( {hidden:[],extra:[],positions:{},folds:{}} );
    if(oldRoot?.positions?.[card.id]&&!target.positions?.[card.id])(target.positions??={})[card.id]=oldRoot.positions[card.id];
    if(oldRoot?.hidden?.includes(card.id)&&!target.hidden?.includes(card.id))(target.hidden??=[]).push(card.id);
    const typed=adventure.generatedAdventure,openingData=typed?.['öppning'],oldOpening=campaign.items.find(item=>item.id===card.openingSceneId&&item.type==='Scen');
    const sourceOpening=campaign.items.find(item=>item.type==='Scen'&&item.parent===adventure.id&&item.id!==card.openingSceneId&&typed?.scener?.some(scene=>scene.title===item.name&&(/^(öppningsscen|opening)\b/i.test(scene.title)||scene.key==='opening')));
    if(oldOpening&&sourceOpening){
      sourceOpening.scene??={opening:sourceOpening.note||'',links:[]};sourceOpening.scene.openingScene=true;
      sourceOpening.scene.alternativeOpening??={read:openingData?.['läs högt']||'',assignment:openingData?.uppdrag||'',placeId:openingData?.plats?.id||''};
      const oldMaterialLinks=(oldOpening.scene?.links||[]).filter(id=>campaign.items.find(item=>item.id===id)?.type!=='Scen');
      sourceOpening.scene.links=[...new Set([...(sourceOpening.scene.links||[]),...oldMaterialLinks])];
      adventure.openingSceneId=sourceOpening.id;
      if(openingData?.['läs högt']&&adventure.note)adventure.note=adventure.note.split('\n\n').filter(part=>part!==openingData['läs högt']).join('\n\n');
      for(const state of Object.values(campaign.layouts||{}))for(const key of ['hidden','extra'])if(Array.isArray(state[key]))state[key]=state[key].filter(id=>id!==oldOpening.id);
      campaign.items=campaign.items.filter(item=>item.id!==oldOpening.id);
    }
  }
  campaign.items=campaign.items.filter(item=>item.type!=='Äventyrsbakgrund');
}
function guiOptimalSceneSource(adventure,item){
 const scenes=adventure?.generatedAdventure?.scener??[],sourceId=item?.scene?.optimalSceneId;
 return scenes.find(source=>sourceId&&source.id===sourceId)||scenes.find(source=>source.title===item?.name);
}
function guiOptimalSituationForDesk(source,campaign){
 const raw=source?.fields?.find(field=>field.id==='gm-situation')?.text??source?.situation??'';
 const names=(source?.personIds??[]).map(id=>campaign.items.find(item=>item.id===id)?.name).filter(Boolean);
 return String(raw).split(/\n\s*\n/).map(block=>block.trim()).filter(block=>block&&!names.some(name=>block.includes(name))).join('\n\n');
}
function repairOptimalGeneratedScenes(campaign){
 let changed=false;
 for(const adventure of campaign.items.filter(item=>item.type==='Äventyr'&&item.generatedScenario?.optimal)){
  const sceneItems=campaign.items.filter(item=>item.type==='Scen'&&item.parent===adventure.id),readings=sceneItems.map(item=>String(item.scene?.opening??'').trim()).filter(Boolean),duplicateReadings=readings.length>1&&new Set(readings).size===1;
  for(const item of sceneItems){
   const scene=item.scene??(item.scene={}),source=guiOptimalSceneSource(adventure,item);if(!source)continue;
   const expected=String(source['läs högt']??source.read??'').trim(),current=String(scene.opening??'').trim(),common=[source.situation,source.fields?.find(field=>field.id==='gm-situation')?.text,source.fields?.find(field=>field.id==='failure-consequences')?.text,source.fields?.find(field=>field.id==='waiting-consequences')?.text,adventure.generatedAdventure?.misslyckande].filter(Boolean).map(String);
   const truncated=Boolean(expected&&current&&expected.startsWith(current)&&current.length<expected.length),commonText=common.some(value=>value===current),repairRead=!current||duplicateReadings||truncated||commonText;
   if(repairRead&&expected&&scene.opening!==expected){scene.opening=expected;changed=true;}
   const note=String(scene.notes??''),generatedNote=/Situation för spelledaren:|Ledtråd:|Möjliga vägar|Följder vid|Uppdrag:|Belöning:|Fortsättning:/.test(note);
   if(generatedNote&&scene.optimalPresentationVersion!==2){const situation=guiOptimalSituationForDesk(source,campaign);if(scene.notes!==situation){scene.notes=situation;changed=true;}}
   const stakes=source.fields?.find(field=>field.id==='stakes')?.text;
   if(stakes&&(!scene.stakes||scene.stakes===adventure.generatedAdventure?.misslyckande)&&scene.stakes!==stakes){scene.stakes=stakes;changed=true;}
   if(scene.optimalSceneId!==source.id){scene.optimalSceneId=source.id;changed=true;}
   if(scene.optimalPresentationVersion!==2){scene.optimalPresentationVersion=2;changed=true;}
  }
 }
 return changed;
}
function migrateGeneratedSceneFields(campaign){
  let changed=false;
  for(const adventure of campaign.items.filter(item=>item.type==='Äventyr')){
    const stored=adventure.background,typedBackground=adventure.generatedAdventure?.bakgrund;
    const hasStoredBackground=Boolean(stored?.text)||Array.isArray(stored?.parts??stored?.delar);
    const source=hasStoredBackground?stored:(typedBackground??stored);
    if(!adventure.background?.text&&Array.isArray(source?.parts??source?.delar)){
      const typed=adventure.generatedAdventure;
      adventure.background={contract:'aventyrsbordet.adventure-background',version:'1.0.0',title:source.title??source.titel??adventure.name,realm:source.realm??typed?.rike?.namn??'',format:source.format??typed?.generator?.format??'custom',text:formattedBackgroundText(source,source.format??typed?.generator?.format)};
      changed=true;
    }
    if(window.avbordAdventureText?.restorePrivateNotes(adventure))changed=true;
  }
  if(repairOptimalGeneratedScenes(campaign))changed=true;
  for(const item of campaign.items.filter(entry=>entry.type==='Scen'&&entry.scene?.generatedSupport)){
    const scene=item.scene,support=scene.generatedSupport,adventure=campaign.items.find(entry=>entry.id===item.parent&&entry.type==='Äventyr');
    const source=adventure?.generatedAdventure?.scener?.find(entry=>entry.title===item.name);
    let notes=String(scene.notes??'');
    if(source&&notes===String(source.situation??''))notes='';
    const add=(label,value)=>{value=String(value??'');if(value&&!notes.includes(value))notes=[notes,label+': '+value].filter(Boolean).join('\n\n')};
    add('Ledtråd',source?.framgang??support.clue);
    add('Att spela på',source?.situation??support.challenge);
    if(source)add('Scenstöd',remainingSceneContext(source.handling,source.situation,source.framgang,source.misslyckande));
    scene.notes=notes;
    if(source){
      const oldPaths=[source.handling,source.framgang,source.situation].filter(Boolean).join('\n');
      if(scene.paths===oldPaths)scene.paths=editableScenePaths(source.handling);
      if(scene.stakes===adventure.generatedAdventure.misslyckande)scene.stakes=source.misslyckande||scene.stakes;
    }
    delete scene.generatedSupport;changed=true;
  }
  for(const item of campaign.items.filter(entry=>entry.type==='Scen'&&entry.scene&&!entry.scene.generatedSupport)){
    const adventure=campaign.items.find(entry=>entry.id===item.parent&&entry.type==='Äventyr');
    const source=adventure?.generatedAdventure?.scener?.find(entry=>entry.title===item.name);
    if(!source||!String(item.scene.notes??'').includes('Scenstöd: Misslyckande:'))continue;
    const context=remainingSceneContext(source.handling,source.situation,source.framgang,source.misslyckande);
    const blocks=String(item.scene.notes).split('\n\n'),index=blocks.findIndex(block=>block.startsWith('Scenstöd: Misslyckande:'));
    if(index<0)continue;
    blocks.splice(index,1,...(context?['Scenstöd: '+context]:[]));item.scene.notes=blocks.join('\n\n');changed=true;
  }
  return changed;
}
function editableScenePaths(handling){
  const text=String(handling??'');
  const choices=text.match(/(?:Rollpersonerna|De) kan\s+([\s\S]*?)(?=\.?\s*(?:Då händer detta:|Om de lyckas:|Framgång:?|Om de misslyckas:|Misslyckande:?|Bakslag:?|$))/i);
  return (choices?.[1]??text).trim().replace(/[.!?…]+$/,'');
}
function remainingSceneContext(handling,situation,success,failure){
  let text=String(handling??'');
  for(const value of [situation,success,failure])if(String(value??'').trim())text=text.split(String(value)).join(' ');
  text=text.replace(/(?:Rollpersonerna|De) kan\s+[\s\S]*?(?=\.?\s*(?:Då händer detta:|Om de lyckas:|Framgång:?|Om de misslyckas:|Misslyckande:?|Bakslag:?|$))/i,' ');
  return text.replace(/(?:Situationen kräver ett val:|Vid .*? möter rollpersonerna följande:)\s*/i,' ')
    .replace(/(?:Då händer detta:|Om de lyckas:|Framgång:?|Om de misslyckas:|Misslyckande:?|Bakslag:?)/gi,' ')
    .replace(/\s*[.!?…]+\s*/g,' ').replace(/\s+/g,' ').trim();
}
const hasLegacyBackgrounds=campaigns.some(campaign=>campaign.items?.some(item=>item.type==='Äventyrsbakgrund'));
campaigns.forEach(migrateBackgroundCards);
const migratedGeneratedFields=campaigns.map(migrateGeneratedSceneFields).some(Boolean);
if(hasLegacyBackgrounds||migratedGeneratedFields)try{localStorage.setItem(storageKey,JSON.stringify(campaigns))}catch{}
let campaignDraft=campaigns[0],campaignResume=null;
const characterOnlyLayoutKey=playerPortalMode?'avbord-player-desk-layout-v1':'avbord-character-desk-layout-v1';
let playerDeskState={version:1,layout:{},notes:[]};
try{if(playerPortalMode){const saved=JSON.parse(localStorage.getItem('avbord-player-desk-v1'));if(saved?.version===1)playerDeskState={...playerDeskState,...saved,layout:saved.layout??{},notes:Array.isArray(saved.notes)?saved.notes:[]};else{playerDeskState.layout=JSON.parse(localStorage.getItem(characterOnlyLayoutKey))?.root??{};}}}catch{}
let characterDeskNotes=[];
try{if(!playerPortalMode){const saved=JSON.parse(localStorage.getItem('avbord-character-desk-notes-v1'));if(Array.isArray(saved))characterDeskNotes=saved;}}catch{}
playerDeskState.layout={hidden:[],extra:[],positions:{},folds:{},...playerDeskState.layout};
function saveCampaign(){try{if(playerPortalMode){localStorage.setItem('avbord-player-desk-v1',JSON.stringify(playerDeskState));return true}if(campaignDraft?.characterOnly){localStorage.setItem(characterOnlyLayoutKey,JSON.stringify(campaignDraft.layouts??{}));localStorage.setItem('avbord-character-desk-notes-v1',JSON.stringify(characterDeskNotes));return true}localStorage.setItem(storageKey,JSON.stringify(campaigns));return true}catch{return false}}
function ensureCharacterOnlyDesk(){
  if((playerPortalMode&&campaignDraft?.id!=='player-portal-workspace')||(!playerPortalMode&&!campaignDraft?.characterOnly)||!campaignDraft){
    if(!playerPortalMode&&!campaignDraft?.characterOnly)campaignResume=campaignDraft?{id:campaignDraft.id,desk:deskId||campaignDraft.lastDesk||'root'}:null;
    const id=playerPortalMode?'player-portal-workspace':'character-only-workspace';let layouts={};
    try{layouts=JSON.parse(localStorage.getItem(playerPortalMode?'avbord-player-desk-layout-v1':'avbord-character-desk-layout-v1'))||{}}catch{}
    campaignDraft={id,name:playerPortalMode?'Spelarens skrivbord':'Rollpersonens skrivbord',description:'',items:[],layouts,lastDesk:'root',characterOnly:true};deskId='root';
  }
  return campaignDraft;
}
function button(label,action,style='secondary'){
  const b=document.createElement('button');b.type='button';b.className=style;b.textContent=label;b.onclick=action;return b;
}
function deleteLibraryMaterial(entry){
 if(!confirm(`Radera ”${entry.name}” från biblioteket och dess skrivbord?`))return;
 const previous=structuredClone(campaignDraft),next=window.abLibraryMaterials.withoutLibraryMaterial(campaignDraft,entry.id);Object.assign(campaignDraft,next);
 if(!saveCampaign()){Object.assign(campaignDraft,previous);showToast('Materialet kunde inte raderas. Försök igen.');return;}
 if(deskPanel.dataset.item===entry.id)deskPanel.classList.remove('open');drawDesk();renderLibraryMaterials();window.dispatchEvent(new CustomEvent('ab:campaign-change'));
}
function renderLibraryMaterials(){
  const grid=document.querySelector('#asset-grid');if(!grid)return;
  grid.querySelectorAll('[data-campaign-material]').forEach(tile=>tile.remove());
  for(const entry of campaignDraft?.items??[]){
    if(!['Bild','Karta'].includes(entry.type))continue;
    const tile=document.createElement('article');tile.className='asset-tile';tile.dataset.campaignMaterial=entry.id;tile.dataset.assetKind=entry.type==='Bild'?'images':'maps';const open=button('',()=>{showPage('desk');place(entry,{autoFrame:true});showDeskDetail(entry)},'asset-open');open.setAttribute('aria-label','Öppna '+entry.type.toLowerCase()+' '+entry.name);
    if(window.abDeskImages?.validDeskImage(entry.image)){const img=document.createElement('img');img.src=entry.image.dataUrl;img.alt=entry.name;open.append(img);}
    const name=document.createElement('strong');name.textContent=entry.name;const type=document.createElement('small');type.textContent=entry.type;open.append(name,type);const remove=button('Radera',()=>deleteLibraryMaterial(entry),'danger library-delete');remove.setAttribute('aria-label','Radera '+entry.name);tile.append(open,remove);grid.append(tile);
  }
}

function campaignTiles(){
  const list=el('campaign-list'),createTile=list.querySelector('.new-campaign-tile');
  list.querySelectorAll('.campaign-tile,.campaign-empty').forEach(tile=>tile.remove());
  if(!campaigns.length){const empty=document.createElement('p');empty.className='campaign-empty';empty.textContent='Inga kampanjer ännu. Skapa en ny för att börja.';list.insertBefore(empty,createTile)}
  for(const c of campaigns){
    const tile=document.createElement('article');tile.className='campaign-tile created-campaign';
    tile.innerHTML='<div class="tile-art river-art"><span></span></div><div class="tile-content"><h2></h2><p></p><div class="tile-footer"></div></div>';
    tile.querySelector('.tile-art span').textContent='EGEN KAMPANJ';
    const title=tile.querySelector('h2');title.textContent=c.name;title.tabIndex=0;title.setAttribute('role','button');title.setAttribute('aria-label','Byt namn på kampanjen '+c.name);title.title='Byt namn';
    const beginRename=()=>{
      const input=document.createElement('input');input.className='campaign-name-edit';input.maxLength=80;input.value=c.name;input.setAttribute('aria-label','Kampanjnamn');title.replaceChildren(input);input.focus();input.select();let finished=false;
      const finish=cancel=>{if(finished)return;finished=true;if(!cancel)c.name=input.value.trim()||resourceName('Kampanj',campaigns.filter(entry=>entry.id!==c.id));saveCampaign();campaignTiles();if(campaignDraft?.id===c.id){syncCampaignContext();el('campaign-heading').textContent=c.name}};
      input.onblur=()=>finish(false);input.onkeydown=event=>{if(event.key==='Enter'||event.key==='Escape'){event.preventDefault();finish(event.key==='Escape')}};
    };
    title.onclick=beginRename;title.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();beginRename()}};
    tile.querySelector('p').textContent=c.description;
    tile.querySelector('.tile-footer').append(button('Öppna',()=>openCampaignDesk(c.id)),button('Redigera',()=>openCampaign(c.id),'secondary'));
    list.insertBefore(tile,createTile);
  }
}
function deleteCampaign(id){
  const campaign=campaigns.find(c=>c.id===id);if(!campaign)return;
  if(!confirm(`Radera kampanjen ”${campaign.name}” och allt innehåll i den? Det går inte att ångra.`))return;
  campaigns=campaigns.filter(c=>c.id!==id);saveCampaign();
  if(campaignDraft?.id===id){campaignDraft=campaigns[0]||null;editorOrigin=null;try{if(localStorage.getItem('avbord-last-desk-campaign')===id)localStorage.removeItem('avbord-last-desk-campaign')}catch{}}
  campaignTiles();showPage('campaigns');
}
function appendCampaignDelete(panel){
  const footer=document.createElement('div');footer.className='campaign-delete';
  footer.append(button('Radera kampanj',()=>deleteCampaign(campaignDraft.id),'danger'));panel.append(footer);
}
function deleteItem(id){
  const item=campaignDraft?.items.find(i=>i.id===id);if(!item||!['Akt','Äventyr','Scen'].includes(item.type))return;
  const removed=new Set([id]);let changed=true;
  while(changed){changed=false;for(const entry of campaignDraft.items){if((entry.parent&&removed.has(entry.parent)||entry.type==='Äventyrsbakgrund'&&(removed.has(entry.adventureId)||removed.has(entry.openingSceneId)))&&!removed.has(entry.id)){removed.add(entry.id);changed=true}}}
  const count=removed.size,description=count>1?` och ${count-1} underliggande ${count===2?'del':'delar'}`:'';
  if(!confirm(`Radera ${item.type.toLowerCase()}en ”${item.name}”${description}? Det går inte att ångra.`))return;
  campaignDraft.items=campaignDraft.items.filter(entry=>!removed.has(entry.id));
  for(const entry of campaignDraft.items){if(entry.scene?.links)entry.scene.links=entry.scene.links.filter(link=>!removed.has(link))}
  for(const state of Object.values(campaignDraft.layouts||{}))for(const key of ['hidden','extra'])if(Array.isArray(state[key]))state[key]=state[key].filter(entry=>!removed.has(entry));
  for(const state of Object.values(campaignDraft.layouts||{}))for(const key of ['positions','folds'])if(state[key])for(const entry of removed)delete state[key][entry];
  if(removed.has(campaignDraft.activeCombatPlanId))campaignDraft.activeCombatPlanId=null;
  if(removed.has(campaignDraft.activeCombatSessionId))campaignDraft.activeCombatSessionId=null;
  if(removed.has(deskId)){deskId='root';try{localStorage.removeItem('avbord-last-desk-campaign')}catch{}}
  if(editorOrigin&&removed.has(editorOrigin.desk))editorOrigin=null;
  campaignDraft.selected=null;saveCampaign();renderEditor();
}
function selected(){return campaignDraft?.items.find(i=>i.id===campaignDraft.selected)}
function selectItem(id){campaignDraft.selected=id;saveCampaign();renderEditor();if(currentPage==='campaign')rememberNav()}
function openCampaign(id,itemId=null,origin=null){
  editorOrigin=origin;
  campaignDraft=campaigns.find(c=>c.id===id)||campaigns[0];if(!campaignDraft)return;
  campaignDraft.selected=itemId;
  el('campaign-heading').textContent=campaignDraft.name;el('campaign-description').textContent=campaignDraft.description;
  renderEditor();showPage('campaign');
}
function openCampaignDesk(id){
  editorOrigin=null;campaignDraft=campaigns.find(c=>c.id===id)||campaigns[0]||null;if(!campaignDraft)return;
  campaignDraft.selected=null;visitDesk('root');
}
function parentFor(type){
  let item=selected();
  const target=type==='Scen'?'Äventyr':type==='Äventyr'?'Akt':null;
  while(item && target){if(item.type===target)return item.id;item=campaignDraft.items.find(i=>i.id===item.parent)}
  return null;
}
function addItem(type,name,note=''){
  const parent=parentFor(type);
  if(!name)name=resourceName(type,campaignDraft.items.filter(i=>i.parent===parent&&i.type===type));
  const item={id:newId(),type,name,note,parent};
  campaignDraft.items.push(item);selectItem(item.id);showPage('campaign');
}
const npcGroups = [
  ['Identitet', [['generatedRole','Berättelseroll'],['ancestry','Art / folkslag'],['profession','Yrke eller funktion'],['tags','Egenskaper för rollförslag (kommaseparerade)']]],
  ['Att läsa upp', [['appearance','Utseende och klädsel']]],
  ['Vid spelbordet', [['voice','Röst'],['manner','Manér'],['line','Öppningsreplik'],['goal','Vill just nu'],['pressure','Reaktion under press']]],
  ['För spelledaren', [['secret','Hemlighet'],['notes','Egna anteckningar']]]
];
const traits=[['knows','Vet något'],['recruit','Kan rekryteras']];
function hasTrait(person,key){return person.cardTraits?.[key]??false}
function planning(item){
  const scene=sceneData(item);
  return {minutes:scene.minutes??'',paths:scene.paths??''};
}
function badgeRow(entry){
  const labels=[];
  if(entry.character){labels.push('Nivå '+entry.level);if(window.abCharacterDeskCharacter)labels.push(window.abCharacterDeskCharacter.hp+'/'+window.abCharacterDeskCharacter.maxHp+' HP');}
  if(entry.type==='Person')traits.forEach(([key,label])=>{if(hasTrait(entry,key))labels.push(label)});
  if(entry.type==='Scen'){
    const {minutes,paths}=planning(entry),count=paths.split('\n').filter(s=>s.trim()).length;
    if(minutes)labels.push('Ca '+minutes+' min');
    if(count)labels.push(count+(count===1?' möjlig väg':' möjliga vägar'));
  }
  if(['Akt','Äventyr'].includes(entry.type)){
    const act=entry.type==='Akt',count=campaignDraft.items.filter(i=>i.parent===entry.id&&i.type===(act?'Äventyr':'Scen')).length;
    labels.push(count+' '+(act?'äventyr':count===1?'scen':'scener'));
  }
  const row=document.createElement('div');row.className='tags';
  for(const label of labels){const tag=document.createElement('span');tag.className='tag green';tag.textContent=label;row.append(tag)}
  return row;
}
function portraitBox(person){
  const box=document.createElement('div');box.className='person-image';
  if(person.portrait){
    const img=document.createElement('img');img.src=person.portrait;img.alt='Porträtt av '+person.name;box.append(img);
  }else if(person.character){box.classList.add('character-portrait-mark');box.textContent=person.name?.trim().slice(0,1)||'◇';}
  else{box.textContent=person.name?.trim().slice(0,1)||'◇';box.title='Porträtt saknas';box.disabled=true}
  return box;
}
function viewPortrait(person){
  showLightbox(person.name,'Porträtt',true);
  if(person.portrait){
    const img=document.createElement('img');img.src=person.portrait;img.alt=person.name;
    document.querySelector('#lightbox-art').append(img);
  }
}
async function encodePortraitSvg(file,maxLength=150_000){
  const text=await file.text();if(text.length>120_000)throw Error('SVG-bilden är för stor att spara.');
  if(/<!DOCTYPE|<!ENTITY/i.test(text))throw Error('SVG-bilden innehåller ogiltig XML.');
  const doc=new DOMParser().parseFromString(text,'image/svg+xml'),root=doc.documentElement;
  if(root.localName!=='svg'||doc.querySelector('parsererror'))throw Error('Filen innehåller ingen giltig SVG-bild.');
  for(const node of [...root.querySelectorAll('script,foreignObject,iframe,object,embed,audio,video')])node.remove();
  for(const node of [...root.querySelectorAll('style')]){if(/@import|url\(\s*['\"]?(?!#)/i.test(node.textContent))node.remove();else node.textContent=node.textContent.replace(/!important\b/g,'');}
  for(const element of [root,...root.querySelectorAll('*')])for(const attribute of [...element.attributes]){
    const name=attribute.name.toLowerCase(),value=attribute.value;
    if(name.startsWith('on')){element.removeAttribute(attribute.name);continue;}
    if((name==='href'||name.endsWith(':href'))&&!value.trim().startsWith('#')){element.removeAttribute(attribute.name);continue;}
    if(/javascript:|expression\s*\(|@import/i.test(value)||/url\(\s*['\"]?(?!#)/i.test(value)){element.removeAttribute(attribute.name);continue;}
    if(name==='style')element.setAttribute(attribute.name,value.replace(/\s*!important\b/g,''));
  }
  const viewBox=(root.getAttribute('viewBox')||'').trim().split(/[ ,]+/).map(Number);
  if(!root.hasAttribute('width')&&viewBox.length===4)root.setAttribute('width',String(viewBox[2]));
  if(!root.hasAttribute('height')&&viewBox.length===4)root.setAttribute('height',String(viewBox[3]));
  const bytes=new TextEncoder().encode(new XMLSerializer().serializeToString(root));let binary='';
  for(let offset=0;offset<bytes.length;offset+=8192)binary+=String.fromCharCode(...bytes.subarray(offset,offset+8192));
  const dataUrl='data:image/svg+xml;base64,'+btoa(binary);if(dataUrl.length>maxLength)throw Error('SVG-bilden är för stor att spara.');return dataUrl;
}
window.abEncodePortraitSvg=encodePortraitSvg;
function npcCardOptions(host,person,onChange){
  const box=document.createElement('details'),head=document.createElement('summary');head.textContent='Porträtt och markeringar';box.open=true;box.append(head);
  for(const [key,title] of traits){
    const label=document.createElement('label'),check=document.createElement('input');label.className='trait-check';
    check.type='checkbox';check.checked=hasTrait(person,key);
    check.onchange=()=>{(person.cardTraits??={})[key]=check.checked;onChange()};
    label.append(check,title);box.append(label);
  }
  const label=document.createElement('label'),file=document.createElement('input');label.textContent='Porträtt';file.type='file';file.accept='image/*,.svg';
  const status=document.createElement('small');
  file.onchange=async()=>{
    if(!file.files[0])return;
    try{
      const imageFile=file.files[0];if(imageFile.type==='image/svg+xml'||/\.svg$/i.test(imageFile.name)){person.portrait=await encodePortraitSvg(imageFile);onChange();status.textContent='SVG-porträtt tillagt';return;}
      const bitmap=await createImageBitmap(imageFile),scale=Math.min(1,420/Math.max(bitmap.width,bitmap.height));
      const c=document.createElement('canvas');c.width=Math.max(1,Math.round(bitmap.width*scale));c.height=Math.max(1,Math.round(bitmap.height*scale));
      c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height);bitmap.close();
      person.portrait=c.toDataURL('image/jpeg',.78);onChange();status.textContent='Porträtt tillagt';
    }catch(error){status.textContent=error.message||'Bilden kunde inte läsas.'}finally{file.value='';}
  };
  label.append(file,status);box.append(label);host.append(box);
}
function detailText(host,label,value){
  if(!value)return;
  const h=document.createElement('h4'),p=document.createElement('p');h.textContent=label;renderFormulaText(p,String(value));p.style.whiteSpace='pre-line';host.append(h,p);
}
function weaponArtColor(attack){const modifier=Math.max(-3,Math.min(3,Number(attack.weaponModifier)||0));return modifier===0?(attack.weaponMagic?'#a16ad1':'#6bc8ea'):({1:'#42bfa5',2:'#8068d9',3:'#e0b644','-1':'#d99a45','-2':'#cf5c52','-3':'#8c3555'}[modifier]);}
function weaponArtElement(entry,large=false){
  const attack=entry.attack??{},api=window.AventyrsbordetWeapons;if(!attack.weaponId)return null;
  const color=weaponArtColor(attack),src=attack.weaponImage?.dataUrl||(api?.artworkUrl?.(attack.weaponArtworkKey||api.defaultArt?.[attack.weaponId],color)||''),wrap=document.createElement('div');wrap.className='desk-weapon-art'+(large?' desk-weapon-art-large':'');wrap.style.setProperty('--weapon-color',color);wrap.setAttribute('aria-label',`${entry.name} · ${attack.weaponArtworkKey||api?.defaultArt?.[attack.weaponId]?'vapenbild':'ingen bild'}`);
  if(src){const image=document.createElement('img');image.src=src;image.alt='';image.setAttribute('aria-hidden','true');wrap.append(image);}else{const square=document.createElement('span');square.title='Vapen utan bild';square.setAttribute('aria-hidden','true');wrap.append(square);}
  const modifier=Math.max(-3,Math.min(3,Number(attack.weaponModifier)||0));if(modifier||attack.weaponMagic){const badge=document.createElement('small');badge.textContent=modifier?`${modifier>0?'+':''}${modifier}`:'✦';badge.title=modifier?`Vapenförstärkning ${modifier>0?'+':''}${modifier}`:'Magiskt vapen';wrap.append(badge);}return wrap;
}
function weaponArtworkControls(entry){
  const attack=entry.attack??{},api=window.AventyrsbordetWeapons;if(!attack.weaponId||!window.abUpdateCharacterWeaponArtwork||!api?.artworks)return null;
  const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])),section=document.createElement('section');section.className='desk-weapon-art-controls';
  const heading=document.createElement('h3');heading.textContent='Vapenbild';const label=document.createElement('label');label.textContent='Byt bild';const select=document.createElement('select');select.setAttribute('aria-label','Välj vapenbild');select.innerHTML='<option value="">Standardbild för vapnet</option>'+[['Närstridsbilder',api.artworks.filter(a=>!/bow|crossbow|sling|repeater/i.test(a.label))],['Distansbilder',api.artworks.filter(a=>/bow|crossbow|sling|repeater/i.test(a.label))]].map(([group,items])=>`<optgroup label="${group}">${items.map(item=>`<option value="${esc(item.key)}">${esc(item.label)}</option>`).join('')}</optgroup>`).join('');select.value=attack.weaponArtworkKey??'';label.append(select);
  const upload=document.createElement('label');upload.textContent='Ladda upp bild';const file=document.createElement('input');file.type='file';file.accept='image/png,image/jpeg,image/webp,image/gif,image/avif';upload.append(file);
  const status=document.createElement('small');status.setAttribute('role','status');const update=async data=>{select.disabled=true;file.disabled=true;status.textContent='Sparar bild…';try{await window.abUpdateCharacterWeaponArtwork(attack.id,data);status.textContent='Vapenbilden sparades.';}catch(error){status.textContent=error.message;}finally{select.disabled=false;file.disabled=false;}};
  select.addEventListener('change',()=>update({weaponArtworkKey:select.value,weaponImage:null}));file.addEventListener('change',async()=>{const imageFile=file.files?.[0];file.value='';if(!imageFile)return;try{const image=await window.abDeskImages.importWeaponImage(imageFile);await update({weaponArtworkKey:'',weaponImage:image});}catch(error){status.textContent=error.message;}});
  const reset=document.createElement('button');reset.type='button';reset.className='secondary';reset.textContent='Återställ standardbild';reset.addEventListener('click',()=>{select.value='';update({weaponArtworkKey:'',weaponImage:null});});
  section.append(heading,label,upload,reset,status);return section;
}
function cardDetail(host,entry){
  host.append(badgeRow(entry));
  if(entry.playerCard){
    const record=entry.record??{},c=window.abCharacterDeskCharacter;
    if(entry.type==='Attack'&&c){
      const ability=Math.floor((Number(c[entry.attack.ability]??10)-10)/2),bonus=ability+(entry.attack.proficient?Number(c.proficiency??0):0)+Number(entry.attack.attackAdjustment??0),damageBonus=(entry.attack.addAbilityDamage?ability:0)+Number(entry.attack.damageAdjustment??0),damage=(entry.attack.twoHanded&&entry.attack.versatileDamage?entry.attack.versatileDamage:entry.attack.damageDice)+(damageBonus?(damageBonus>0?'+':'')+damageBonus:'');
      detailText(host,'Attack bonus',`${bonus>=0?'+':''}${bonus}`);detailText(host,'Skada och räckvidd',`${damage} ${entry.attack.damageType||''} · ${entry.attack.normalRange?`${entry.attack.normalRange}/${entry.attack.longRange} fot`:entry.attack.reach?`${entry.attack.reach} fot räckvidd`:'närstrid'}`);
      const artControls=weaponArtworkControls(entry);if(artControls)host.append(artControls);
      const hit=button(`Slå träff ${bonus>=0?'+':''}${bonus}`,()=>{},'dice-link');hit.dataset.roll=`1d20${bonus>=0?'+':''}${bonus}`;hit.dataset.rollLabel=entry.name+' · träff';
      const hurt=button(`Slå skada ${damage}`,()=>{},'dice-link');hurt.dataset.roll=damage;hurt.dataset.rollLabel=entry.name+' · skada';host.append(hit,hurt);
    }else if(entry.type==='Inventory'){detailText(host,'Poster',String(entry.entries?.length??0));detailText(host,'Grupper',[...new Set((entry.entries??[]).map(item=>item.category||'Utrustning'))].join(', '));}
    else if(entry.type==='Spell'){detailText(host,'Nivå',String(record.level??0));detailText(host,'Räckvidd',record.range);detailText(host,'Skada',record.damage);detailText(host,'Detaljer',record.notes);}
    else if(entry.type==='Feature'){detailText(host,'Effekt',record.detail);if(record.maximum)detailText(host,'Användningar',`${record.uses}/${record.maximum}`);}
    else if(entry.type==='Resource')detailText(host,'Återställning',record.recovery==='short'?'Kort vila':record.recovery==='long'?'Lång vila':'Manuell');
    else if(entry.type==='Purse')detailText(host,'Mynt',`${entry.coins.gp} gp · ${entry.coins.sp} sp · ${entry.coins.cp} cp`);
    const actions=window.abCharacterDeskCardActions?.(entry);if(actions)host.insertAdjacentHTML('beforeend',actions);
    return;
  }
  if(entry.character){
    if(window.abCharacterDeskCharacter){const c=window.abCharacterDeskCharacter;detailText(host,'Rollperson',`${c.ancestry||'Art ej angiven'} · ${c.className||'Klass ej angiven'} · nivå ${c.level}`);detailText(host,'Strid',`${c.hp}/${c.maxHp} HP · AC ${c.ac} · Hastighet ${c.speed} fot`);const details=window.abCharacterDeskDetails?.(c);if(details)host.insertAdjacentHTML('beforeend',details);if(c.portrait)host.append(button('Visa porträtt större',()=>viewPortrait({name:c.name,portrait:c.portrait}),'secondary'));}
    host.append(button(window.abCharacterDeskCharacter?'Öppna rollpersonens blad':'Skapa eller importera karaktär',()=>window.abOpenCharacter?.('edit'),'primary'));return;
  }
  if(entry.type==='Scenöversikt')host.append(window.abSceneOverview.sceneOverviewBody(entry));
  if(entry.type==='Äventyrsbakgrund'){
    detailText(host,'Bakgrund',entry.background?.text||backgroundParagraphs(entry).join('\n\n'));
  }
  if(entry.type==='Person'){
    host.append(portraitBox(entry));
    if(entry.portrait)host.append(button('Visa porträtt större',()=>viewPortrait(entry),'secondary'));
    for(const [,fields] of npcGroups)for(const [key,label] of fields){
      const value=key==='tags'?entry.tags?.join(', '):entry[key]??(key==='notes'?entry.note:'');
      detailText(host,label,value);
    }
    const statBlock=window.AventyrsbordetNPCStatBlockView?.npcStatBlockMarkup(entry.rules,{open:true});
    if(statBlock)host.insertAdjacentHTML('beforeend',statBlock);
  }
  if(entry.type==='Plats'){
    const place=entry.placeData??{},businesses=place.businesses??place.placeContext?.businesses??[];
    detailText(host,'Beskrivning',place.description||entry.note);
    for(const dimension of place.descriptionDimensions??[]){const section=document.createElement('section'),heading=document.createElement('h4'),text=document.createElement('p');heading.textContent=dimension.label??dimension.id??'Platsdel';text.textContent=dimension.text??'';section.append(heading,text);host.append(section)}
    for(const room of place.subplaces??[]){const section=document.createElement('section'),heading=document.createElement('h4'),text=document.createElement('p');heading.textContent=room.name??room.roomType??'Rum';text.textContent=`${room.type??'Rum'} · ${room.roomType??''} · ID ${room.id} · hör till ${room.parentId}`;section.append(heading,text);host.append(section)}
    const typeLabels={village:'By',city:'Stad',district:'Stadsdel',inn:'Värdshus',shop:'Handelsbod',smith:'Smedja',farm:'Gård',fish:'Fiskbod',mine:'Gruvförråd',bakery:'Bageri',warehouse:'Lager',fortress:'Borg',court:'Palats',house:'Hus',archive:'Arkiv',library:'Bibliotek',camp:'Läger',barn:'Lada',workshop:'Verkstad','animal-house':'Djurhus',room:'Rum',well:'Brunn',home:'Bostadshus'};
    const headingFor=business=>{const name=String(business.name??'').trim(),label=typeLabels[business.type]??'';return name===label?name:[name,label].filter(Boolean).join(' · ')};
    const appendStaffGroup=(title,people)=>{
      const section=document.createElement('section'),heading=document.createElement('h4');heading.textContent=title;section.append(heading);
      for(const person of people??[]){const card=campaignDraft.items.find(item=>item.id===person.personCardId);if(card)section.append(button(`${card.generatedRole||person.roleLabel||'Personal'} · ${card.name}`,()=>showDeskDetail(card),'secondary'))}
      if(section.children.length>1)host.append(section);
    };
    for(const component of place.components??[]){const section=document.createElement('section'),heading=document.createElement('h4');heading.textContent=component.name??component.type??'Byggnad';section.append(heading);for(const d of component.descriptionDimensions??[]){const p=document.createElement('p');p.textContent=`${d.label}: ${d.text}`;section.append(p)}host.append(section)}
    if(place.staff?.length)appendStaffGroup(`${entry.name} · personal`,place.staff);
    for(const business of businesses)if(business.staff?.length)appendStaffGroup(headingFor(business),business.staff);
  }
  if(entry.type==='Scen'){
    const scene=sceneData(entry);
    const overview=window.abSceneOverview?.sceneOverviewFor(entry);
    if(overview)host.append(window.abSceneOverview.sceneOverviewBody(overview));
    for(const id of scene.links){
      const linked=campaignDraft.items.find(i=>i.id===id);
      if(linked)host.append(button(linked.type+' · '+linked.name,()=>showDeskDetail(linked)));
    }
    for(const media of campaignDraft.items.filter(item=>['Bild','Karta'].includes(item.type)&&scene.media.includes(item.id)))host.append(button(media.name,()=>showDeskDetail(media)));
  }
}
function adventureBackgroundData(adventure){
  return adventure?.background??adventure?.generatedAdventure?.bakgrund??null;
}
function backgroundCardFor(adventure){
  const source=adventureBackgroundData(adventure),typed=adventure.generatedAdventure;
  const raw=source?.text??formattedBackgroundText(source,source?.format??typed?.generator?.format);
  const text=String(window.avbordAdventureText?.publicText(raw)??raw??'').trim();
  if(!text)return null;
  return {id:adventure.backgroundCardId||'background-'+adventure.id,type:'Äventyrsbakgrund',name:'Bakgrund · '+adventure.name,parent:adventure.id,adventureId:adventure.id,openingSceneId:adventure.openingSceneId,contract:'aventyrsbordet.adventure-background',version:'1.0.0',background:{title:source?.title??source?.titel??adventure.name,realm:source?.realm??typed?.rike?.namn??'',format:source?.format??typed?.generator?.format??'custom',text}};
}
function renderAdventureBackground(panel,adventure){
  const data=adventure.background??(adventure.background={contract:'aventyrsbordet.adventure-background',version:'1.0.0',title:adventure.name,realm:adventure.generatedAdventure?.rike?.namn??'',format:adventure.generatedAdventure?.generator?.format??'custom',text:formattedBackgroundText(adventure.generatedAdventure?.bakgrund,adventure.generatedAdventure?.generator?.format)});
  if(window.avbordAdventureText?.restorePrivateNotes(adventure))saveCampaign();
  if(!data.text)data.text=formattedBackgroundText(data, data.format);
  data.text=window.avbordAdventureText?.publicText(data.text)??data.text;
  const section=document.createElement('section');section.className='adventure-background-editor';
  const heading=document.createElement('h3');heading.textContent='Bakgrund';section.append(heading);
  const input=document.createElement('textarea');
  input.setAttribute('aria-label','Bakgrund');input.rows=8;input.value=data.text??'';
  input.oninput=()=>{data.text=input.value;saveCampaign()};section.append(input);
  panel.append(section);
}
function npcFields(host,person,onChange){
  npcCardOptions(host,person,onChange);
  for(const [section,fields] of npcGroups){
    const group=document.createElement('details'),heading=document.createElement('summary');
    heading.textContent=section;group.open=section==='Identitet';group.append(heading);
    for(const [key,label] of fields){
      const wrap=document.createElement('label'),input=document.createElement(section==='Identitet'?'input':'textarea');
      wrap.textContent=label;
      input.value=key==='tags'?(person.tags||[]).join(', '):person[key]??(key==='notes'?person.note||'':'');
      input.oninput=()=>{
        person[key]=key==='tags'?input.value.split(',').map(t=>t.trim()).filter(Boolean):input.value;
        onChange();
      };
      wrap.append(input);group.append(wrap);
    }
    host.append(group);
  }
  const markup=window.AventyrsbordetNPCStatBlockView?.npcStatBlockMarkup(person.rules,{editable:true,open:true});
  if(markup){
    const section=document.createElement('section');section.className='npc-stat-editor';section.innerHTML=markup;host.append(section);
    section.querySelectorAll('[data-npc-stat-path]').forEach(input=>input.addEventListener('input',()=>{
      const path=input.dataset.npcStatPath.split('.');let target=person.rules;
      for(const key of path.slice(0,-1))target=target[key];
      const key=path.at(-1),raw=input.value;
      if(key==='rangeFeet'){const range=raw.split(/[\/,\s]+/).filter(Boolean).map(Number).filter(Number.isFinite);if(range.length)target[key]=range;else delete target[key];}
      else if(input.type==='number')target[key]=Number(raw)||0;
      else target[key]=raw;
      onChange();
    }));
  }
}
function createPerson(after=()=>{}){
  const person={id:newId(),type:'Person',parent:null,name:resourceName('Person',campaignDraft.items),tags:[],notes:'',archived:false,memories:[],reactions:[]};
  campaignDraft.items.push(person);saveCampaign();after(person);return person;
}
function requestItem(type){
  if(type==='Person'){createPerson(person=>{selectItem(person.id);showPage('campaign')});return}
  addItem(type);
}
function reorder(item,target){
  if(!target||target===item||target.parent!==item.parent||target.type!==item.type)return;
  const items=campaignDraft.items,from=items.indexOf(item),to=items.indexOf(target);
  items.splice(from,1);items.splice(to,0,item);saveCampaign();renderEditor();
}
function rowFor(item,indent=0){
  const row=document.createElement('div');row.className='editor-row';row.dataset.item=item.id;
  row.style.paddingInlineStart=Math.min(indent,3)*10+'px';
  const pick=button(item.name,()=>selectItem(item.id),'tree-item');
  pick.classList.toggle('selected',item===selected());pick.title=item.type;
  row.append(pick);
  if(['Äventyr','Scen'].includes(item.type)){
    const handle=button('⠿',()=>{},'sort-grip');row.append(handle);
    handle.setAttribute('aria-label','Flytta '+item.name+' med drag eller piltangenter');
    handle.title='Håll och dra för att flytta';
    let dragging=false,origin=null;
    handle.onpointerdown=e=>{
      if(e.button!==0)return;
      origin=[e.clientX,e.clientY];handle.setPointerCapture(e.pointerId);
    };
    function destination(e){
      const hit=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-item]');
      return campaignDraft.items.find(i=>i.id===hit?.dataset.item && i.type===item.type && i.parent===item.parent);
    }
    function clear(){origin=null;dragging=false;row.classList.remove('moving');document.querySelectorAll('.drop-here').forEach(r=>r.classList.remove('drop-here'))}
    handle.onpointermove=e=>{
      if(!origin || (!dragging && Math.hypot(e.clientX-origin[0],e.clientY-origin[1])<5))return;
      dragging=true;row.classList.add('moving');
      document.querySelectorAll('.drop-here').forEach(r=>r.classList.remove('drop-here'));
      if(destination(e))document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-item]')?.classList.add('drop-here');
    };
    handle.onpointerup=e=>{const target=dragging&&destination(e);clear();if(target)reorder(item,target)};
    handle.onpointercancel=clear;
    handle.onkeydown=e=>{
      if(!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();
      const siblings=campaignDraft.items.filter(i=>i.type===item.type&&i.parent===item.parent);
      reorder(item,siblings[siblings.indexOf(item)+(e.key==='ArrowUp'?-1:1)]);
      el('created-structure').querySelector('[data-item="'+item.id+'"] .sort-grip')?.focus();
    };
  }
  return row;
}
function sceneData(item){
  if(item.scene){item.scene.links??=[];item.scene.media??=[];item.scene.notes??='';return item.scene;}
  const scene=item.scene={opening:item.note||'',stakes:'',notes:'',links:[],media:[]};
  saveCampaign();
  return scene;
}
function renderScene(panel,item,parent){
  const scene=sceneData(item);
  const body=document.createElement('section');body.className='scene-sheet';panel.append(body);
  function field(key,label,host){
    const wrapper=document.createElement('label');wrapper.className='scene-field';wrapper.textContent=label;
    const input=document.createElement('textarea');input.rows=key==='opening'?3:2;input.value=scene[key];
    input.oninput=()=>{scene[key]=input.value;saveCampaign()};
    wrapper.append(input);host.append(wrapper);
  }
  function fold(label,open=false){
    const box=document.createElement('details'),summary=document.createElement('summary');
    summary.textContent=label;box.open=open;box.append(summary);body.append(box);return box;
  }
    field('opening','Vad händer när scenen börjar?',body);
    if(scene.alternativeOpening){const alternate=fold('Alternativ öppning');for(const [key,label] of [['read','Alternativ uppläsning'],['assignment','Alternativt uppdrag']]){const wrapper=document.createElement('label'),input=document.createElement('textarea');wrapper.textContent=label;input.value=scene.alternativeOpening[key]??'';input.oninput=()=>{scene.alternativeOpening[key]=input.value;saveCampaign()};wrapper.append(input);alternate.append(wrapper)}}
    const plan=planning(item),extras=fold('Speltid och möjliga vägar',!!(plan.minutes||plan.paths));
    const timeLabel=document.createElement('label'),time=document.createElement('input');
    timeLabel.textContent='Uppskattad speltid (minuter)';time.type='number';time.min=1;time.value=plan.minutes;
    time.oninput=()=>{scene.minutes=time.valueAsNumber>0?Math.round(time.valueAsNumber):'';saveCampaign()};
    timeLabel.append(time);extras.append(timeLabel);scene.paths=plan.paths;
    field('paths','Möjliga vägar · en per rad',extras);
    field('stakes','Vad står på spel?',fold('Insatser',!!scene.stakes));
    field('notes','Privat anteckning',fold('Spelledaranteckning'));
  const links=document.createElement('div');links.className='scene-links';body.append(links);
  function drawLinks(){
    links.replaceChildren();
    for(const id of scene.links){
      const linked=campaignDraft.items.find(i=>i.id===id);
      if(!linked)continue;
      links.append(button(linked.type+' · '+linked.name,()=>selectItem(id)));
      const unlink=button('×',()=>{scene.links=scene.links.filter(x=>x!==id);saveCampaign();drawLinks();renderChoices()});
      unlink.setAttribute('aria-label','Ta bort koppling till '+linked.name);links.append(unlink);
    }
  }
  const choices=document.createElement('div');choices.className='scene-links';body.append(choices);
  function renderChoices(){
    choices.replaceChildren();
    for(const type of ['Plats','Person']){
      const picker=document.createElement('select'),caption=type==='Plats'?'Koppla plats':'Lägg till person';
      picker.setAttribute('aria-label',caption);picker.add(new Option(caption,''));
      for(const entry of campaignDraft.items.filter(i=>i.type===type&&!scene.links.includes(i.id)))picker.add(new Option(entry.name,entry.id));
      picker.add(new Option('Skapa ny '+type.toLowerCase()+'…','new'));
      picker.onchange=()=>{
        if(picker.value!=='new'){scene.links.push(picker.value);saveCampaign();drawLinks();renderChoices();return}
        if(type==='Person'){
          picker.selectedIndex=0;
          createPerson(person=>{scene.links.push(person.id);saveCampaign();renderEditor()});
          return;
        }
        const entry={id:newId(),type,name:resourceName(type,campaignDraft.items),note:'',parent:null};
        campaignDraft.items.push(entry);scene.links.push(entry.id);saveCampaign();renderEditor();
      };
      choices.append(picker);
    }
  }
  drawLinks();renderChoices();
  const linkedMedia=document.createElement('div');
  linkedMedia.className='scene-links';
  body.append(linkedMedia);
  function showLinkedMedia(){
    linkedMedia.replaceChildren();
    for(const media of campaignDraft.items.filter(entry=>['Bild','Karta'].includes(entry.type)&&scene.media.includes(entry.id)))linkedMedia.append(button(media.name,()=>{visitDesk(item.id);showDeskDetail(media)}));
  }
  showLinkedMedia();
  const box=fold('Välj bilder och kartor');
    for(const media of campaignDraft.items.filter(entry=>['Bild','Karta'].includes(entry.type))){
      const key=media.id,name=media.name;
      const label=document.createElement('label'),check=document.createElement('input');
      check.type='checkbox';check.checked=scene.media.includes(key);
      check.onchange=()=>{
        scene.media=scene.media.filter(x=>x!==key);
        if(check.checked)scene.media.push(key);
        saveCampaign();showLinkedMedia();
      };
      label.append(check,' '+name);box.append(label);
  }
  const actions=document.createElement('div');actions.className='scene-links';body.append(actions);
  actions.append(button('Öppna skrivbordet',()=>visitDesk(item.id)));
  if(parent?.type==='Äventyr')actions.append(button('＋ Nästa scen',()=>requestItem('Scen')));
  actions.append(button('Radera scen',()=>deleteItem(item.id),'danger'));
}
function openDeskScene(){
  const scene=deskItem();if(scene)editFromDesk(scene)
}
function renderEditor(){
  syncCampaignContext();
  const tree=el('created-structure'),panel=el('editor-panel'),item=selected();
  tree.replaceChildren();panel.replaceChildren();
  if(editorOrigin && editorOrigin.campaign===campaignDraft.id){
    const origin=campaignDraft.items.find(i=>i.id===editorOrigin.desk);
    panel.append(button('← Tillbaka till skrivbordet · '+(origin?.name||campaignDraft.name),()=>visitDesk(editorOrigin.desk),'text-back'));
  }
  function branch(parent,depth){
    for(const child of campaignDraft.items.filter(i=>i.parent===parent&&i.type!=='Äventyrsbakgrund')){tree.append(rowFor(child,depth));branch(child.id,depth+1)}
  }
  if(item?.type==='Scen')sceneData(item);
  branch(null,0);
  if(!item){
    panel.innerHTML=campaignDraft.items.some(i=>i.type!=='Äventyrsbakgrund')?'<h2>Kampanjöversikt</h2>':'<h2>Vad börjar kampanjen med?</h2>';
    panel.append(button('Öppna kampanjens skrivbord',()=>visitDesk('root'),'primary'));
    panel.append(button(campaignDraft.items.some(i=>i.type==='Äventyr')?'＋ Lägg till äventyr':'＋ Skapa första äventyret',()=>requestItem('Äventyr')),button('Lägg till akt',()=>requestItem('Akt')));
    appendCampaignDelete(panel);
    return;
  }
  const parent=campaignDraft.items.find(i=>i.id===item.parent);
  if(parent)panel.append(button('← '+parent.name,()=>selectItem(parent.id),'text-back'));
  const kind=document.createElement('div');kind.className='eyebrow';kind.textContent=item.type;panel.append(kind);
  const title=document.createElement('h2');
  const rename=button(item.name,()=>{
    const input=document.createElement('input');input.className='name-edit';input.maxLength=100;input.value=item.name;input.setAttribute('aria-label','Namn');
    title.replaceChildren(input);input.focus();input.select();
    let done=false;
    function finish(cancel){
      if(done)return;done=true;
      if(!cancel)item.name=input.value.trim()||resourceName(item.type,campaignDraft.items.filter(entry=>entry.id!==item.id));
      saveCampaign();rename.textContent=item.name;title.replaceChildren(rename);
      document.querySelectorAll('[data-item="'+item.id+'"] .tree-item').forEach(b=>b.textContent=item.name);
    }
    input.onblur=()=>finish(false);
    input.onkeydown=e=>{if(!e.isComposing && ['Enter','Escape'].includes(e.key)){e.preventDefault();e.stopPropagation();finish(e.key==='Escape');rename.focus()}};
  },'rename-title');
  rename.title='Byt namn';title.append(rename);panel.append(title);
  if(item.type==='Person'){
    const profile=document.createElement('div');profile.className='npc-profile';
    npcFields(profile,item,saveCampaign);panel.append(profile);appendCampaignDelete(panel);return;
  }
  if(item.type==='Scen'){renderScene(panel,item,parent);appendCampaignDelete(panel);return}
  const actions=document.createElement('div');actions.className='editor-actions';panel.append(actions);
  if(item.type==='Äventyr'){
    actions.append(button('＋ Lägg till scen',()=>requestItem('Scen'),'primary'));
    const hasAdventureMap=(campaignDraft.adventureMaps??[]).some(map=>map.adventureId===item.id);
    actions.append(button(hasAdventureMap?'＋ Skapa en karta till':'＋ Skapa äventyrskarta',()=>{visitDesk(item.id);window.dispatchEvent(new CustomEvent('ab:new-adventure-map',{detail:{adventureId:item.id}}))},'secondary'));
  }
  if(item.type==='Akt')actions.append(button('＋ Lägg till äventyr',()=>requestItem('Äventyr'),'primary'));
  if(['Akt','Äventyr'].includes(item.type))actions.append(button('Radera '+item.type.toLowerCase(),()=>deleteItem(item.id),'danger'));

  if(item.type==='Äventyr')renderAdventureBackground(panel,item);
  if(item.type!=='Äventyr'||adventureBackgroundData(item)){
    const noteWrap=document.createElement('label'),note=document.createElement('textarea');
    noteWrap.textContent=item.type==='Äventyr'?'Spelledaranteckningar':'Anteckning';note.placeholder='Lägg till en anteckning…';note.setAttribute('aria-label',noteWrap.textContent);note.value=item.note||'';
    note.oninput=()=>{item.note=note.value;saveCampaign()};noteWrap.append(note);panel.append(noteWrap);
  }
  const children=campaignDraft.items.filter(i=>i.parent===item.id);
  if(children.length){
    const heading=document.createElement('h3');heading.textContent=item.type==='Äventyr'?'Scener':'Innehåll';panel.append(heading);
    children.forEach(i=>panel.append(rowFor(i)));
  }
  if(['Akt','Äventyr'].includes(item.type))panel.append(button('Öppna skrivbordet',()=>visitDesk(item.id)));
  appendCampaignDelete(panel);

}
campaignTiles();
document.querySelectorAll('[data-new-structure]').forEach(button=>button.onclick=()=>requestItem(button.dataset.newStructure));
el('structure-add').onchange=event=>{const type=event.target.value;event.target.value='';if(type)requestItem(type)};
function resourceName(type,existing=[]){return window.AventyrsbordetResourceNames?.defaultResourceName(type,existing)??('Nytt '+String(type).toLocaleLowerCase('sv-SE'));}
function createCampaign(){
  campaignDraft={id:newId(),name:resourceName('Kampanj',campaigns),description:'',items:[]};
  campaigns.push(campaignDraft);saveCampaign();campaignTiles();openCampaignDesk(campaignDraft.id);
}
document.querySelector('#import-asset').onclick=()=>addOnDesk('Bild');document.querySelectorAll('[data-open-battle]').forEach(b=>b.onclick=()=>showPage('battle'));document.querySelector('#open-generators').onclick=()=>showToast('Generatorer öppnas som valfria verktyg');

const root=document.documentElement,themeKey='avbord-ui-theme',accentKey='avbord-ui-accent',appearanceKey='avbord-ui-appearances-v1';
const customThemeNames={miriel:'Míriel',minusia:'Minusia'},themeColorVars={canvas:['--canvas'],surface:['--paper','--card','--header'],accent:['--green','--green2'],text:['--ink']};
let appearanceSettings={};try{appearanceSettings=JSON.parse(localStorage.getItem(appearanceKey)||'{}')||{}}catch{}
const isCustomTheme=theme=>Object.hasOwn(customThemeNames,theme),isHexColor=value=>/^#[0-9a-f]{6}$/i.test(value||'');
function saveAppearanceSettings(){try{localStorage.setItem(appearanceKey,JSON.stringify(appearanceSettings));return true}catch{return false}}
function applyAccent(color){root.style.setProperty('--green',color);root.style.setProperty('--green2',color+'24')}
function applyCustomAppearance(theme){
  const settings=appearanceSettings[theme]||{},colors=settings.colors||{};
  for(const name of Object.values(themeColorVars).flat())root.style.removeProperty(name);
  for(const [key,properties]of Object.entries(themeColorVars)){const color=colors[key];if(!isHexColor(color))continue;for(const property of properties){root.style.setProperty(property,key==='accent'&&property==='--green2'?color+'24':color)}}
  if(typeof settings.image==='string'&&settings.image.startsWith('data:image/'))root.style.setProperty('--canvas-background',`url("${settings.image}")`);else root.style.removeProperty('--canvas-background');
}
function syncAppearancePanel(theme){
  const custom=isCustomTheme(theme),panel=document.querySelector('#theme-customizer'),legacy=document.querySelector('#legacy-custom-appearance');
  panel.hidden=!custom;legacy.hidden=custom;
  if(!custom)return;
  const settings=appearanceSettings[theme]||{},colors=settings.colors||{},computed=getComputedStyle(root);
  document.querySelector('#theme-customizer-name').textContent=customThemeNames[theme];
  for(const input of document.querySelectorAll('[data-theme-color]')){const key=input.dataset.themeColor,variable=themeColorVars[key]?.[0],value=colors[key];input.value=isHexColor(value)?value:computed.getPropertyValue(variable).trim()}
  document.querySelector('#theme-background-status').textContent=settings.image?'Egen bakgrundsbild används.':'Förinställd bakgrundsbild används.';
}
function setTheme(theme,save=true){
  root.dataset.theme=theme;
  for(const name of Object.values(themeColorVars).flat())root.style.removeProperty(name);
  root.style.removeProperty('--canvas-background');
  if(isCustomTheme(theme))applyCustomAppearance(theme);
  document.querySelectorAll('[data-theme-choice]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.themeChoice===theme)));
  const picker=document.querySelector('#custom-accent');if(picker)picker.value=getComputedStyle(root).getPropertyValue('--green').trim();
  syncAppearancePanel(theme);
  if(save){try{localStorage.setItem(themeKey,theme);localStorage.removeItem(accentKey)}catch{}}
}
const themeParameters=new URLSearchParams(location.search),requestedTheme=themeParameters.get('theme'),themeChoices=new Set([...document.querySelectorAll('[data-theme-choice]')].map(button=>button.dataset.themeChoice));themeChoices.add('default');
const linkedTheme=themeChoices.has(requestedTheme)?requestedTheme:null;
try{
  if(linkedTheme)setTheme(linkedTheme,true);
  else{setTheme(localStorage.getItem(themeKey)||'default',false);const savedAccent=localStorage.getItem(accentKey);if(savedAccent&&!isCustomTheme(root.dataset.theme)){document.querySelector('#custom-accent').value=savedAccent;applyAccent(savedAccent);document.querySelectorAll('[data-theme-choice]').forEach(button=>button.setAttribute('aria-pressed','false'))}}
}catch{setTheme('high-fantasy',false)}
if(linkedTheme){themeParameters.delete('theme');const query=themeParameters.toString();try{history.replaceState(history.state,'',location.pathname+(query?'?'+query:'')+location.hash)}catch{}}
document.querySelector('#appearance-open').onclick=()=>showOverlay('appearance-view');
document.querySelectorAll('[data-theme-choice]').forEach(button=>button.onclick=()=>setTheme(button.dataset.themeChoice));
document.querySelector('#custom-accent').addEventListener('input',event=>{applyAccent(event.target.value);document.querySelectorAll('[data-theme-choice]').forEach(button=>button.setAttribute('aria-pressed','false'));try{localStorage.setItem(accentKey,event.target.value)}catch{}});
document.querySelectorAll('[data-theme-color]').forEach(input=>input.addEventListener('input',event=>{
  const theme=root.dataset.theme;if(!isCustomTheme(theme))return;
  const settings=appearanceSettings[theme]??={colors:{}};settings.colors??={};settings.colors[event.target.dataset.themeColor]=event.target.value;
  if(saveAppearanceSettings())applyCustomAppearance(theme);else document.querySelector('#theme-background-status').textContent='Färgen kunde inte sparas på den här enheten.';
}));
document.querySelector('#theme-background-file').addEventListener('change',async event=>{
  const file=event.target.files?.[0],theme=root.dataset.theme;if(!file||!isCustomTheme(theme))return;
  const status=document.querySelector('#theme-background-status');
  try{
    const bitmap=await createImageBitmap(file),scale=Math.min(1,1800/Math.max(bitmap.width,bitmap.height));
    const image=document.createElement('canvas');image.width=Math.max(1,Math.round(bitmap.width*scale));image.height=Math.max(1,Math.round(bitmap.height*scale));
    image.getContext('2d').drawImage(bitmap,0,0,image.width,image.height);bitmap.close();
    const settings=appearanceSettings[theme]??={colors:{}};settings.image=image.toDataURL('image/jpeg',.84);
    if(!saveAppearanceSettings())throw new Error('localStorage full');
    applyCustomAppearance(theme);status.textContent='Bakgrundsbilden har sparats.';
  }catch{status.textContent='Bilden kunde inte läsas eller sparas.'}
});
document.querySelector('#reset-theme-background').onclick=()=>{
  const theme=root.dataset.theme;if(!isCustomTheme(theme))return;
  if(appearanceSettings[theme])delete appearanceSettings[theme].image;
  saveAppearanceSettings();applyCustomAppearance(theme);syncAppearancePanel(theme);document.querySelector('#theme-background-file').value='';
};
document.querySelector('#reset-theme').onclick=()=>{
  try{localStorage.removeItem(themeKey);localStorage.removeItem(accentKey);localStorage.removeItem(appearanceKey)}catch{}
  appearanceSettings={};document.querySelector('#custom-accent').value='#415c49';setTheme('default',false);
};

let deskId = 'root';
const combatMapDeskCards=()=>((campaignDraft?.combatMaps??[]).map(map=>({id:'combat-map-'+map.id,type:'Stridskarta',name:map.name,mapTemplate:map,summary:`${map.width} × ${map.height} rutor · ${map.gridFeet} fot per ruta`,view:()=>{showPage('create');window.dispatchEvent(new CustomEvent('ab:edit-combat-map',{detail:{id:map.id}}))}})));
function adventureMapCardTitle(map){
  const adventure=campaignDraft?.items?.find(item=>item.id===map.adventureId&&item.type==='Äventyr');
  const openingPlace=adventure?.generatedAdventure?.['öppning']?.plats;
  let name=openingPlace?.name;
  if(!name){
    const openingScene=campaignDraft?.items?.find(item=>item.id===adventure?.openingSceneId)||campaignDraft?.items?.find(item=>item.type==='Scen'&&item.parent===map.adventureId&&item.scene?.openingScene);
    const linkedPlace=(openingScene?.scene?.links??[]).map(id=>campaignDraft.items.find(item=>item.id===id&&item.type==='Plats')).find(Boolean);
    name=linkedPlace?.name;
  }
  return name?`${name} · översiktskarta`:map.name;
}
const adventureMapDeskCards=()=>((campaignDraft?.adventureMaps??[]).map(map=>({id:'adventure-map-'+map.id,type:'Äventyrskarta',name:adventureMapCardTitle(map),parent:map.adventureId,adventureId:map.adventureId,adventureMap:map,summary:`${map.elements.filter(element=>element.type==='place').length} platser · ${map.elements.filter(element=>element.type==='person').length} personmarkörer`})));
const pocket = document.createElement('dialog');
pocket.className='material-pocket';
document.body.append(pocket);
const contextActions = document.createElement('div');
contextActions.className='desk-nav';
document.querySelector('.board-wrap').append(contextActions);
const deskPanel=document.createElement('aside');
deskPanel.className='inspect desk-detail';
el('workspace').append(deskPanel);
el('workspace').addEventListener('click',event=>{
  if(!deskPanel.classList.contains('open')||deskPanel.contains(event.target)||event.target.closest('.desk-pin,.pin'))return;
  deskPanel.classList.remove('open');
});
const deskItem=()=>campaignDraft?.items?.find(i=>i.id===deskId);
function layout(){
  if(playerPortalMode)return playerDeskState.layout;
  const layouts=campaignDraft.layouts??={};
  return layouts[deskId]??={hidden:[],extra:[],positions:{},folds:{}};
}
function storedDeskPosition(entry){
  const own=layout().positions?.[entry.id];
  if(own)return own;
  if(deskId==='root'&&entry.type==='Äventyrskarta')return campaignDraft.layouts?.[entry.adventureId]?.positions?.[entry.id];
  return undefined;
}
function catalog(){
  const backgrounds=campaignDraft.items.filter(i=>i.type==='Äventyr').map(backgroundCardFor).filter(Boolean);
  const sceneOverviews=campaignDraft.items.filter(item=>item.type==='Scen').map(item=>window.abSceneOverview?.sceneOverviewFor(item)).filter(Boolean);
  const gmNotes=campaignDraft.items.flatMap(item=>{
    const note=item.type==='Scen'?item.scene?.notes:item.type==='Äventyr'?item.note:'';
    return String(note??'').trim()?[{id:'gm-notes-'+item.id,type:'Spelledaranteckning',name:'Spelledaranteckningar',note,parent:item.id,...(item.type==='Scen'?{sceneId:item.id}:{adventureId:item.id})}]:[];
  });
  return [...campaignDraft.items,...backgrounds,...sceneOverviews,...gmNotes,...combatMapDeskCards(),...adventureMapDeskCards()];
}
function lootScope(){
  return playerPortalMode||campaignDraft.characterOnly?null:JSON.stringify([campaignDraft.id,deskId]);
}
window.abRefreshLoot=()=>{if(currentPage==='desk'&&campaignDraft)drawDesk(true)};
function material(){
  return [...deskMaterial(),...(window.abLoot?.cards(lootScope())??[])];
}
window.abShowLootCrate=(scope,id,refreshOnly=false)=>{const entry=material().find(item=>item.id===id&&item.lootCrate);if(entry)showDeskDetail(entry,{toggle:!refreshOnly})};
window.addEventListener('ab:open-loot-chest',event=>{if(!campaignDraft||campaignDraft.characterOnly)return;showPage('desk');window.abLoot?.chest(lootScope(),event.detail??{})});
function deskMaterial(){
  if(playerPortalMode||campaignDraft.characterOnly){const cards=window.abPlayerDeskCards?.()??[],views=window.abDeskCardViews?.projectDeskViews(cards,layout(),window.abCharacterDeskCharacter?.id)??[];return [...cards,...views,...(playerPortalMode?playerDeskState.notes:characterDeskNotes)];}
  const owner=deskItem(),all=catalog();
  let ids=[];
  if(owner?.type==='Scen'){
    const data=sceneData(owner);
    const overview=all.find(item=>item.type==='Scenöversikt'&&item.sceneId===owner.id);
    ids=[overview?.id,...data.links,...data.media.map(key=>all.some(card=>card.id===key)?key:'media-'+key),...all.filter(i=>['Strid','Stridsupplägg','Slumpmöte'].includes(i.type)&&i.parent===owner.id).map(i=>i.id)];
    if(String(data.notes??'').trim())ids.push('gm-notes-'+owner.id);
  }else if(owner?.type==='Äventyr')ids=[all.find(i=>i.type==='Äventyrsbakgrund'&&i.adventureId===owner.id)?.id,all.find(i=>i.type==='Spelledaranteckning'&&i.adventureId===owner.id)?.id,...all.filter(i=>i.parent===owner.id&&['Scen','Strid','Stridsupplägg','Slumpmöte','Äventyrskarta'].includes(i.type)).map(i=>i.id)].filter(Boolean);
  else{
    const adventures=all.filter(i=>i.type==='Äventyr'&&(!owner||i.parent===owner.id));
    const adventureIds=new Set(adventures.map(adventure=>adventure.id));
    const nestedMapIds=new Set(Object.entries(campaignDraft.layouts??{}).filter(([id])=>id!=='root').flatMap(([,state])=>(state.extra??[])));
    ids=[...adventures.map(adventure=>adventure.id),...all.filter(i=>i.type==='Äventyrskarta'&&adventureIds.has(i.adventureId)).map(i=>i.id),...all.filter(i=>['Strid','Stridsupplägg'].includes(i.type)&&i.parent===owner?.id).map(i=>i.id),...all.filter(i=>i.type==='Stridskarta'&&i.mapTemplate&&!nestedMapIds.has(i.id)).map(i=>i.id)];
  }
  return [...new Set([...ids,...layout().extra])].map(id=>catalog().find(i=>i.id===id)).filter(entry=>entry&&!(owner?.type==='Scen'&&(entry.id===owner.id||entry.type==='Äventyrsbakgrund'&&entry.adventureId===owner.parent||entry.type==='Äventyr'&&entry.id===owner.parent)));
}
function visitDesk(id){
  if(!campaignDraft){showPage('campaigns');return}
  const item=campaignDraft.items.find(i=>i.id===id);
  deskId=item&&['Akt','Äventyr','Scen'].includes(item.type)?id:'root';
  try{localStorage.setItem('avbord-last-desk-campaign',campaignDraft.id)}catch{}
  campaignDraft.lastDesk=deskId;saveCampaign();
  showPage('desk');drawDesk(true);
}
function editFromDesk(entry){
  if(entry.type==='Äventyrskarta'){
    deskPanel.classList.remove('open');window.dispatchEvent(new CustomEvent('ab:edit-adventure-map',{detail:{id:entry.adventureMap?.id}}));return;
  }
  if(entry.type==='Strid'){
    deskPanel.classList.remove('open');showPage('battle');window.dispatchEvent(new CustomEvent('ab:open-combat-session',{detail:{id:entry.id}}));return;
  }
  if(entry.type==='Stridskarta'&&!entry.mapTemplate){
    deskPanel.classList.remove('open');showPage('create');window.dispatchEvent(new CustomEvent('ab:new-combat-map',{detail:{replaceDeskItemId:entry.id}}));return;
  }
  openCampaign(campaignDraft.id,entry.id,{campaign:campaignDraft.id,desk:deskId});
}
function deskFromContext(){
  if(!campaignDraft){showPage('campaigns');return}
  if(currentPage==='campaign'){
    const item=selected();
    visitDesk(item && ['Akt','Äventyr','Scen'].includes(item.type)?item.id:item?(editorOrigin?.desk||campaignDraft.lastDesk||'root'):'root');
  }
  else if(currentPage==='desk' && deskPanel.classList.contains('open')){
    const picked=campaignDraft.items.find(i=>i.id===deskPanel.dataset.item);
    visitDesk(picked&&['Akt','Äventyr','Scen'].includes(picked.type)?picked.id:deskId);
  }
  else if(currentPage==='campaigns')visitDesk('root');
  else visitDesk(campaignDraft.lastDesk||'root');
}
function stow(entry){
  if(!layout().hidden.includes(entry.id))layout().hidden.push(entry.id);
  saveCampaign();drawDesk();
}
function place(entry,{autoFrame=false}={}){
  const state=layout(),owner=deskItem();
  state.hidden=state.hidden.filter(id=>id!==entry.id);
  if(owner?.type==='Scen' && ['Bild','Karta'].includes(entry.type)){
    const keys=sceneData(owner).media;
    if(!keys.includes(entry.id))keys.push(entry.id);
    state.extra=state.extra.filter(id=>id!==entry.id);
  }else if(!material().some(i=>i.id===entry.id)){
    if(owner?.type==='Scen' && ['Person','Plats'].includes(entry.type))sceneData(owner).links.push(entry.id);
    else state.extra.push(entry.id);
  }
  saveCampaign();pocket.close();drawDesk(autoFrame);
}
function addOnDesk(type,name){
  if(type==='Stridskarta'){
    if(combatMapDeskCards().length){openPocket(type);return;}
    const placeholder=campaignDraft.items.find(item=>item.type==='Stridskarta'&&!item.mapTemplate&&!String(item.note??'').trim());
    showPage('create');window.dispatchEvent(new CustomEvent('ab:new-combat-map',{detail:{replaceDeskItemId:placeholder?.id}}));return;
  }
  const owner=deskItem();
  const parent=(type==='Scen'&&owner?.type==='Äventyr'||type==='Äventyr'&&owner?.type==='Akt')?owner.id:null;
  const entry={id:newId(),type,name:name||resourceName(type,campaignDraft.items.filter(i=>i.type===type&&i.parent===parent)),note:'',parent};
  campaignDraft.items.push(entry);place(entry);
  showDeskDetail(entry);
}
function createDeskNote(){
  const note={id:(playerPortalMode?'player-note-':campaignDraft?.characterOnly?'character-note-':'note-')+newId(),type:'Anteckning',name:resourceName('Anteckning',playerPortalMode?playerDeskState.notes:campaignDraft?.items||characterDeskNotes),note:'',playerNote:true};
  if(playerPortalMode)playerDeskState.notes.push(note);
  else if(campaignDraft?.characterOnly)characterDeskNotes.push(note);
  else campaignDraft.items.push(note);
  if(playerPortalMode||campaignDraft?.characterOnly){saveCampaign();drawDesk()}
  else place(note);
  requestAnimationFrame(()=>{
    const pin=document.getElementById('desk-entry-'+note.id),title=pin?.querySelector('.desk-note-title'),body=pin?.querySelector('.desk-note-body');
    if(!pin||!title||!body)return;
    const view=canvas.getBoundingClientRect(),rect=pin.getBoundingClientRect();
    if(rect.left<view.left||rect.top<view.top||rect.right>view.right||rect.bottom>view.bottom){
      canvas.scrollBy({left:rect.left+rect.width/2-(view.left+canvas.clientLeft+canvas.clientWidth/2),top:rect.top+rect.height/2-(view.top+canvas.clientTop+canvas.clientHeight/2),behavior:'smooth'});
    }
    body.focus();const selection=getSelection(),range=document.createRange();range.selectNodeContents(body);range.collapse(false);selection?.removeAllRanges();selection?.addRange(range);
  });
}
function deleteDeskNote(entry){
  if(entry.type!=='Anteckning')return;
  if(playerPortalMode)playerDeskState.notes=playerDeskState.notes.filter(note=>note.id!==entry.id);
  else if(campaignDraft?.characterOnly)characterDeskNotes=characterDeskNotes.filter(note=>note.id!==entry.id);
  else campaignDraft.items=campaignDraft.items.filter(note=>note.id!==entry.id);
  const state=layout();state.hidden=state.hidden.filter(id=>id!==entry.id);state.extra=state.extra.filter(id=>id!==entry.id);delete state.positions[entry.id];delete state.folds[entry.id];
  saveCampaign();drawDesk();
}
function deleteDeskCombat(entry){
  if(!['Strid','Stridsupplägg'].includes(entry.type))return;
  const isPlan=entry.type==='Stridsupplägg',started=campaignDraft.items.filter(item=>item.type==='Strid'&&item.planId===entry.id).length;
  const note=isPlan&&started?(started===1?' Den startade spelomgången lämnas kvar på scenen.':` De ${started} startade spelomgångarna lämnas kvar på scenen.`):'';
  const label=isPlan?'stridsupplägget':'stridstillfället';
  if(!confirm(`Radera ${label} ”${entry.name}”?${note} Det går inte att ångra.`))return;
  campaignDraft.items=campaignDraft.items.filter(item=>item.id!==entry.id);
  for(const state of Object.values(campaignDraft.layouts??{})){
    state.hidden=(state.hidden??[]).filter(id=>id!==entry.id);state.extra=(state.extra??[]).filter(id=>id!==entry.id);
    if(state.positions)delete state.positions[entry.id];if(state.folds)delete state.folds[entry.id];
  }
  if(campaignDraft.activeCombatPlanId===entry.id)campaignDraft.activeCombatPlanId=null;
  if(campaignDraft.activeCombatSessionId===entry.id)campaignDraft.activeCombatSessionId=null;
  saveCampaign();deskPanel.classList.remove('open');drawDesk();
}
function openPocket(type){
  pocket.replaceChildren();
  const header=document.createElement('header'),h=document.createElement('h2');
  h.textContent=type;header.append(h,button('Stäng',()=>pocket.close()));pocket.append(header);
  const matches=i=>(i.type===type||type==='Stridsupplägg'&&i.type==='Strid')&&(type!=='Stridskarta'||i.mapTemplate),local=material(),available=catalog().filter(matches),usableLocal=local.filter(matches);
  function section(title,entries,restore){
    if(!entries.length)return;
    const label=document.createElement('h3');label.textContent=title;pocket.append(label);
    entries.forEach(i=>pocket.append(button(i.name+(restore?'　＋':'　−'),()=>restore?place(i):(stow(i),openPocket(type)),'pocket-row')));
  }
  const visible=i=>!layout().hidden.includes(i.id);
  section('Undanlagda',usableLocal.filter(i=>!visible(i)),true);
  section('På skrivbordet',usableLocal.filter(visible),false);
  section('Hämta material',available.filter(i=>!local.some(j=>j.id===i.id)),true);
  if(type==='Stridsupplägg'){
    pocket.append(button('＋ Förbered ny strid',()=>{pocket.close();window.dispatchEvent(new CustomEvent('ab:new-combat-plan'));showPage('battle')},'primary'));
  }else if(type==='Stridskarta'){
    pocket.append(button('＋ Skapa stridskarta',()=>{pocket.close();showPage('create');window.dispatchEvent(new CustomEvent('ab:new-combat-map'))},'primary'));
  }else if(type==='Bild'){
    pocket.append(button('＋ Ladda upp bild',()=>{pocket.close();addOnDesk('Bild')},'primary'));
  }else{
    const create=button('＋ Skapa '+type.toLowerCase(),()=>{
      pocket.close();
      if(type==='Person'){createPerson(person=>{place(person);showDeskDetail(person)});return}
      if(type==='Anteckning'){createDeskNote();return}
      addOnDesk(type);
    });pocket.append(create);
  }
  if(!pocket.open)pocket.showModal();
}
function deskViews(){
 const state=layout(),api=window.abDeskCardViews;
 if(!api)return null;
 if(!state.cardViews)state.cardViews=api.normalizeDeskViews(state);return state.cardViews;
}
function addDeskView(type){
 const owner=window.abCharacterDeskCharacter?.id,views=deskViews();if(!owner||!views)return;
 const view=window.abDeskCardViews.createDeskView(owner,type,'desk-view-'+newId());
 views.entries.push(view);saveCampaign();pocket.close();drawDesk();
}
function viewConfig(entry){return deskViews()?.entries.find(view=>view.id===entry.id);}
function spellViewPicker(entry){
 const select=document.createElement('select');select.className='spell-card-select';select.setAttribute('aria-label','Välj besvärjelse');
 const empty=document.createElement('option');empty.value='';empty.textContent='Välj besvärjelse…';select.append(empty);
 const config=viewConfig(entry);for(const card of window.abPlayerDeskCards?.()??[]){if(card.type!=='Spell')continue;const option=document.createElement('option');option.value=card.id;option.textContent=card.name;option.selected=card.id===config?.spellCardId;select.append(option)}
 select.onchange=()=>{config.spellCardId=select.value;saveCampaign();drawDesk()};return select;
}
function deskViewSettings(entry){
 const section=document.createElement('section'),config=viewConfig(entry);if(!config)return section;
 if(entry.type==='Inventory'){
  const label=document.createElement('label');label.textContent='Kortets rubrik';const name=document.createElement('input');name.value=config.name;name.setAttribute('aria-label','Inventariekortets rubrik');name.onchange=()=>{config.name=name.value.trim()||'Inventarie';saveCampaign();drawDesk()};label.append(name);section.append(label);
  const details=document.createElement('details'),summary=document.createElement('summary');summary.textContent='Välj föremål på kortet';details.append(summary);
  const all=document.createElement('label'),check=document.createElement('input');check.type='checkbox';check.checked=config.itemIds===null;check.setAttribute('aria-label','Visa alla föremål');all.append(check,document.createTextNode(' Visa alla föremål'));details.append(all);
  check.onchange=()=>{config.itemIds=check.checked?null:[];saveCampaign();drawDesk();showDeskDetail(material().find(card=>card.id===entry.id),{toggle:false})};
  for(const item of window.abCharacterDeskCharacter?.equipmentEntries??[]){const row=document.createElement('label'),choice=document.createElement('input');choice.type='checkbox';choice.checked=config.itemIds===null||config.itemIds.includes(item.id);choice.setAttribute('aria-label','Visa '+item.name);row.append(choice,document.createTextNode(' '+item.name));details.append(row);choice.onchange=()=>{const ids=new Set(config.itemIds??(window.abCharacterDeskCharacter.equipmentEntries??[]).map(record=>record.id));if(choice.checked)ids.add(item.id);else ids.delete(item.id);config.itemIds=[...ids];saveCampaign();drawDesk();showDeskDetail(material().find(card=>card.id===entry.id),{toggle:false})};}
  section.append(details);
 }
 section.append(button('Ta bort kortvyn',()=>{const views=deskViews();views.entries=views.entries.filter(view=>view.id!==entry.id);const state=layout();state.hidden=state.hidden.filter(id=>id!==entry.id);delete state.positions[entry.id];delete state.folds[entry.id];saveCampaign();drawDesk()},'secondary'));
 return section;
}

function openStowedCards(){
  pocket.replaceChildren();
  const header=document.createElement('header'),h=document.createElement('h2');h.textContent='Lägg fram kort';header.append(h,button('Stäng',()=>pocket.close()));pocket.append(header);
  const stowed=material().filter(entry=>layout().hidden.includes(entry.id));
  pocket.append(button('＋ Inventariekort',()=>addDeskView('Inventory'),'pocket-row'),button('＋ Magikort',()=>addDeskView('Spell'),'pocket-row'));
  if(!stowed.length){const empty=document.createElement('p');empty.className='field-help';empty.textContent='Alla kort ligger redan på skrivbordet.';pocket.append(empty);}
  else for(const entry of stowed)pocket.append(button('＋ '+entry.name,()=>place(entry),'pocket-row'));
  if(!pocket.open)pocket.showModal();
}
function backgroundParagraphs(entry){
  const text=String(entry.background?.text??'').trim();
  if(text)return text.split(/\n\s*\n/).map(paragraph=>paragraph.trim()).filter(Boolean);
  return formattedBackgroundText(entry.background,entry.background?.format).split(/\n\s*\n/).map(paragraph=>paragraph.trim()).filter(Boolean);
}
function deskSummary(entry){
  if(entry.loot||entry.playerCard)return entry.summary||'';
  if(entry.type==='Stridsupplägg')return `Förberett upplägg · ${(entry.combatState?.participants??[]).length} deltagare`;
  if(entry.type==='Strid'){
    const combat=entry.combatState??{},participants=combat.participants??[],phase=combat.phase==='active'?`Pågår · runda ${combat.round}`:combat.phase==='ended'?'Avslutad':'Förbereds';
    const situation=combat.encounterSituation?.situation;
    return `${phase} · ${participants.length} deltagare${situation?` · ${situation}`:''}`;
  }
  if(entry.type==='Slumpmöte')return entry.encounter?.situation?.situation||'Sparat slumpmöte med deltagare och spelbara lösningar.';
  if(entry.type==='Stridskarta'&&entry.mapTemplate)return entry.summary||'';
  if(entry.type==='Äventyrskarta')return entry.summary||'Karta över äventyrets platser.';
  if(entry.playerNote)return entry.note||'Skriv en egen anteckning.';
  if(entry.character)return entry.appearance||'Skapa eller importera din karaktär.';
  if(entry.type==='Äventyrsbakgrund')return backgroundParagraphs(entry)[0]||'';
  if(entry.type==='Äventyr'){
    const source=adventureBackgroundData(entry),typed=entry.generatedAdventure;
    const raw=source?.text||formattedBackgroundText(source,source?.format??typed?.generator?.format);
    const background=String(window.avbordAdventureText?.publicText(raw)??raw??'').trim();
    const opening=String(typed?.['öppning']?.['läs högt']??'').trim();
    return (background||opening||String(entry.description??'').trim()).split(/\n\s*\n/)[0]||'';
  }
  if(entry.type==='Scen')return String(entry.scene?.opening??entry.note??'').trim();
  if(entry.type!=='Person'){
    if(entry.note || entry.scene?.opening)return entry.scene?.opening||entry.note;
    return '';
  }
  const identity=[entry.generatedRole,entry.ancestry,entry.profession].filter(Boolean).join(' · ');
  const description=[entry.appearance,entry.line,entry.voice,entry.manner,entry.goal,entry.pressure].find(Boolean);
  const tags=entry.tags?.join(', ');
  const text=[identity,description,tags].filter(Boolean).join(' — ');
  if(text)return text;
  if(entry.notes||entry.note||entry.secret)return 'Spelledaranteckningar finns på personkortet.';
  return 'Personuppgifter saknas. Öppna kortet för att fylla i dem.';
}
function playerPinActions(entry){
  const c=window.abCharacterDeskCharacter,record=entry.record??{};
  const attr=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  if(entry.character&&entry.type==='Person'&&c)return `<div class="desk-card-actions desk-rest-actions"><label>Hit Dice vid kort vila<input type="number" min="0" max="${Number(c.hitDiceRemaining??0)}" value="0" data-rest-dice aria-label="Hit Dice att spendera"></label><button type="button" data-rest="short">Kort vila</button><button type="button" data-rest="long">Lång vila</button></div>`;
  if(!entry.playerCard||entry.type==='Inventory')return null;
  if(entry.type==='Attack'&&c){
    const ability=Math.floor((Number(c[entry.attack.ability]??10)-10)/2),bonus=ability+(entry.attack.proficient?Number(c.proficiency??0):0)+Number(entry.attack.attackAdjustment??0),damageBonus=(entry.attack.addAbilityDamage?ability:0)+Number(entry.attack.damageAdjustment??0),damage=(entry.attack.twoHanded&&entry.attack.versatileDamage?entry.attack.versatileDamage:entry.attack.damageDice)+(damageBonus?(damageBonus>0?'+':'')+damageBonus:'');
    return `<div class="desk-card-actions"><button type="button" class="dice-link" data-roll="1d20${bonus>=0?'+':''}${bonus}" data-roll-label="${attr(entry.name)} · träff">Träff ${bonus>=0?'+':''}${bonus}</button><button type="button" class="dice-link" data-roll="${attr(damage)}" data-roll-label="${attr(entry.name)} · skada">Skada ${attr(damage)}</button></div>`;
  }
  if(entry.type==='Feature'&&record.maximum)return `<div class="desk-card-actions"><span>${record.uses}/${record.maximum} användningar</span><button type="button" data-use-feature="${attr(record.id)}" ${record.uses<=0?'disabled':''}>Använd</button></div>`;
  if(entry.type==='Resource')return `<div class="desk-card-actions"><span>${record.current}/${record.maximum} kvar</span><button type="button" data-use-resource="${attr(record.id)}" ${record.current<=0?'disabled':''}>Använd</button></div>`;
  if(entry.type==='Spell'){
    if(!record.id)return null;
    if(record.speciesSpell)return `<div class="desk-card-actions"><span>Artens besvärjelse · nivå ${Number(record.level)||0}${record.spellAbility?` · ${attr(record.spellAbility)} · attack ${record.spellAttack>=0?'+':''}${Number(record.spellAttack)||0} · Save DC ${Number(record.spellSaveDc)||0}`:''}</span></div>`;
    const resource=(c?.resources??[]).find(item=>item.id===record.resourceId),free=Number(record.level)===0,pointCost=Math.max(0,Number(record.spellPointCost??1)),points=record.resourceId==='spell-points',usable=free||points?free||Number(c?.spellPointsCurrent??0)>=pointCost:!!resource&&resource.current>0;
    return `<div class="desk-card-actions"><span>${free?'Cantrip':points?`Spell points ${c?.spellPointsCurrent??0}/${c?.spellPointsMax??0} · kostar ${pointCost}`:resource?`${resource.current}/${resource.maximum} resurs`:'Ingen resurs vald'}</span>${record.damage?`<button type="button" class="dice-link" data-roll="${attr(record.damage)}" data-roll-label="${attr(entry.name)} · skada">Skada ${attr(record.damage)}</button>`:''}<button type="button" data-use-spell="${attr(record.id)}" ${usable?'':'disabled'}>Använd</button></div>`;
  }
  return null;
}
function inventoryPin(entry){
  const entries=entry.entries??[],groups=[...new Set(entries.map(item=>item.category||'Utrustning'))];
  const section=document.createElement('section');section.className='inventory-pin';
  if(!groups.length){section.textContent='Inga föremål ännu.';return section}
  const owner=window.abCharacterDeskCharacter?.id||'player',key=window.abDeskCardViews.inventoryGroupKey(owner,entry.id),legacyGroupKey='avbord-inventory-group-v2-'+owner,legacyKey='avbord-inventory-group-v1-'+owner,consumableCategories=['Mat','Drycker'],hasConsumables=groups.some(category=>consumableCategories.includes(category)),consumableGroup='__food-drink__',availableGroups=new Set(groups.filter(category=>!consumableCategories.includes(category)));if(hasConsumables)availableGroups.add(consumableGroup);let selected=hasConsumables?consumableGroup:groups[0];
  try{const saved=localStorage.getItem(key)??(!entry.deskView?localStorage.getItem(legacyGroupKey):null);if(availableGroups.has(saved))selected=saved;else{const legacy=localStorage.getItem(legacyKey);if(legacy&&consumableCategories.includes(legacy)&&hasConsumables)selected=consumableGroup;else if(legacy==='Utrustning'&&hasConsumables)selected=consumableGroup;else if(availableGroups.has(legacy))selected=legacy}}catch{}
  const select=document.createElement('select');select.className='inventory-group-select';select.setAttribute('aria-label','Välj inventariegrupp');
  if(hasConsumables){const option=document.createElement('option');option.value=consumableGroup;option.textContent=`Mat & dryck · ${entries.filter(item=>consumableCategories.includes(item.category||'Utrustning')).length}`;option.selected=selected===consumableGroup;select.append(option)}
  groups.filter(category=>!consumableCategories.includes(category)).forEach(category=>{const option=document.createElement('option');option.value=category;option.textContent=`${category} · ${entries.filter(item=>(item.category||'Utrustning')===category).length}`;option.selected=category===selected;select.append(option)});
  const list=document.createElement('div');list.className='inventory-pin-list';
  const paint=()=>{
    selected=select.value;try{localStorage.setItem(key,selected)}catch{}
    list.replaceChildren();
    const categories=selected===consumableGroup?consumableCategories:[selected];
    for(const item of entries.filter(value=>categories.includes(value.category||'Utrustning'))){
      const edible=/mat|food|ration|provian|förnödenhet/i.test((item.category||'')+' '+item.name),drink=/dryck|drink/i.test(item.category||''),decrease=edible?'Ät en':drink?'Drick en':'Minska';
      const row=document.createElement('div');row.className='inventory-pin-row';
      const name=document.createElement('strong');name.textContent=item.name;
      if(item.weaponId||item.equipmentSlot==='weapon'){
        const api=window.AventyrsbordetWeapons,modifier=Math.max(-3,Math.min(3,Number(item.weaponModifier)||0)),color=modifier===0?(item.weaponMagic?'#a16ad1':'#6bc8ea'):({1:'#42bfa5',2:'#8068d9',3:'#e0b644','-1':'#d99a45','-2':'#cf5c52','-3':'#8c3555'}[modifier]);
        const src=item.weaponImage?.dataUrl||(api?.artworkUrl?.(item.weaponArtworkKey||api.defaultArt?.[item.weaponId],color)||'');
        const art=document.createElement(src?'img':'span');art.className='inventory-weapon-art';art.setAttribute('aria-hidden','true');art.style.setProperty('--weapon-color',color);if(src){art.src=src;art.alt='';}else art.title='Vapen utan bild';
        const label=document.createElement('span');label.className='inventory-weapon-visual';label.append(art);if(modifier){const badge=document.createElement('small');badge.textContent=modifier>0?`+${modifier}`:`${modifier}`;badge.style.setProperty('--weapon-color',color);label.append(badge);}else if(item.weaponMagic){const badge=document.createElement('small');badge.textContent='✦';badge.title='Magiskt';badge.style.setProperty('--weapon-color',color);label.append(badge);}row.append(label);
      }
      const controls=document.createElement('div');controls.className='inventory-stepper';controls.setAttribute('role','group');controls.setAttribute('aria-label','Antal '+item.name);
      const dec=document.createElement('button');dec.type='button';dec.textContent='−';dec.dataset.inventoryDec=item.id;dec.disabled=item.quantity<=0;dec.setAttribute('aria-label',`${decrease} ${item.name}`);dec.title=drink?'Drick en':edible?'Ät en':'Minska med en';
      const count=document.createElement('output');count.textContent=item.quantity;count.setAttribute('aria-label','Antal');
      const inc=document.createElement('button');inc.type='button';inc.textContent='+';inc.dataset.inventoryInc=item.id;inc.setAttribute('aria-label','Lägg till en '+item.name);
      controls.append(dec,count,inc);row.append(name,controls);list.append(row);
    }
  };
  select.addEventListener('change',paint);paint();section.append(select,list);return section;
}
function pursePin(entry){
  const keys=[['cp','Koppar'],['sp','Silver'],['ep','Elektrum'],['gp','Guld'],['pp','Platina']],owner=window.abCharacterDeskCharacter?.id||'player',selectionKey=`avbord-purse-currency-v1-${owner}`;
  const transient=window.abPurseUI.state(owner,entry.id),selected=transient.currency;
  const list=document.createElement('div');list.className='purse-list';list.dataset.purseList='';list.dataset.purseOwner=owner;list.dataset.purseCard=entry.id;
  for(const [key,label] of keys){
    const row=document.createElement('div');row.className='purse-resource';
    const choose=document.createElement('button');choose.type='button';choose.className='purse-denomination';choose.dataset.purseSelect=key;choose.setAttribute('aria-pressed',String(key===selected));choose.setAttribute('aria-label','Välj '+label);
    const title=document.createElement('strong');title.textContent=label;const count=document.createElement('span');count.textContent=entry.coins[key]+' st';choose.append(title,count);
    const adjust=document.createElement('div');adjust.className='purse-adjuster';adjust.hidden=key!==selected;
    const stepper=document.createElement('div');stepper.className='inventory-stepper';stepper.setAttribute('role','group');stepper.setAttribute('aria-label','Ändra '+label);
    const value=document.createElement('input');value.type='number';value.min='1';value.max='999999999';value.step='1';value.value=transient.steps[key]??'1';value.dataset.coinStep='';value.setAttribute('aria-label','Belopp att ändra för '+label);value.title='Belopp per klick';
    const inc=document.createElement('button');inc.type='button';inc.textContent='+';inc.dataset.coin=key;inc.dataset.coinDelta='1';inc.setAttribute('aria-label','Öka '+label+' med valt belopp');
    const dec=document.createElement('button');dec.type='button';dec.textContent='−';dec.dataset.coin=key;dec.dataset.coinDelta='-1';dec.disabled=entry.coins[key]<=0;dec.setAttribute('aria-label','Minska '+label+' med valt belopp');
    stepper.append(value,inc,dec);adjust.append(stepper);row.append(choose,adjust);list.append(row);
  }
  return list;
}
function showDeskImage(entry){showLightbox(entry.name,'Bild');const art=document.createElement('img');art.src=entry.image.dataUrl;art.alt=entry.name;document.querySelector('#lightbox-art').append(art);}
function imageCardFields(entry){
  const section=document.createElement('section');section.className='desk-image-fields';
  const owner=campaignDraft,api=window.abDeskImages;
  if(api.validDeskImage(entry.image)){
    const preview=button('',()=>showDeskImage(entry),'desk-image-preview');preview.setAttribute('aria-label','Förstora bild '+entry.name);const img=document.createElement('img');img.className='desk-image-full';img.src=entry.image.dataUrl;img.alt=entry.name;preview.append(img);section.append(preview);
  }
  const label=document.createElement('label'),file=document.createElement('input'),status=document.createElement('p');label.textContent=entry.image?'Byt bild':'Ladda upp bild';file.type='file';file.accept=api.DESK_IMAGE_ACCEPT;file.dataset.deskImageInput='';file.setAttribute('aria-label','Ladda upp bild');status.className='field-help';status.setAttribute('role','status');
  file.onchange=async()=>{
    const source=file.files[0];if(!source)return;file.disabled=true;status.textContent='Läser bilden…';
    try{
      const image=await api.importDeskImage(source);if(campaignDraft!==owner)throw Error('Skrivbordet har ändrats. Öppna bildkortet igen och välj bilden där.');
      const stored=owner.items.find(item=>item.id===entry.id),target=stored??{id:entry.id,type:'Bild',name:entry.name,note:entry.note??''},previous=target.image;
      target.image=image;if(!stored)owner.items.push(target);
      if(!saveCampaign()){if(stored){if(previous)target.image=previous;else delete target.image;}else owner.items=owner.items.filter(item=>item!==target);throw Error('Bilden kunde inte sparas. Det lokala lagringsutrymmet kan vara fullt. Den tidigare bilden finns kvar.');}
      drawDesk();showDeskDetail(target,{toggle:false});const message=deskPanel.querySelector('.desk-image-fields [role="status"]');if(message)message.textContent='Bilden är sparad.';
    }catch(error){status.textContent=error.message;}finally{file.disabled=false;file.value='';}
  };
  label.append(file);section.append(label,status);return section;
}

function showDeskDetail(entry,{toggle=true}={}){
  inspect.classList.remove('open');
  if(toggle&&deskPanel.classList.contains('open')&&deskPanel.dataset.item===entry.id){deskPanel.classList.remove('open');return}
  deskPanel.dataset.item=entry.id;deskPanel.replaceChildren();deskPanel.classList.add('open');
  const header=document.createElement('div');header.className='inspect-head';
  header.append(entry.type,button('×',()=>deskPanel.classList.remove('open'),'close'));
  const name=document.createElement('h2');name.textContent=entry.type==='Äventyrsbakgrund'?entry.background?.title||entry.name:entry.name;
  const copy=document.createElement('p');copy.textContent=deskSummary(entry);
  const parent=campaignDraft.items.find(i=>i.id===entry.parent);
  if(parent)header.firstChild.textContent=entry.type+' · '+parent.name;
  deskPanel.append(header,name);if(entry.type==='Attack'){const art=weaponArtElement(entry,true);if(art)deskPanel.append(art);}if(entry.type!=='Äventyrsbakgrund'&&entry.type!=='Scen'&&entry.type!=='Scenöversikt'&&entry.type!=='Spelledaranteckning'&&entry.type!=='Plats'&&!entry.playerNote)deskPanel.append(copy);
  if(entry.type==='Bild'){
    deskPanel.append(imageCardFields(entry));
  }else if(entry.type==='Äventyrskarta'&&entry.adventureMap){
    const preview=document.createElement('div');preview.className='adventure-map-inspector-preview';preview.innerHTML=window.avbordAdventureMapView?.adventureMapPreviewMarkup?.(entry.adventureMap)??'';deskPanel.append(preview);
    deskPanel.append(button('Öppna stor karta',()=>window.dispatchEvent(new CustomEvent('ab:open-adventure-map',{detail:{id:entry.adventureMap.id}})),'primary'));
    deskPanel.append(button('Redigera karta',()=>window.dispatchEvent(new CustomEvent('ab:edit-adventure-map',{detail:{id:entry.adventureMap.id}})),'secondary'));
  }else if(entry.type==='Äventyr'){
    const existing=(campaignDraft.adventureMaps??[]).some(map=>map.adventureId===entry.id);
    deskPanel.append(button(existing?'＋ Skapa en karta till':'＋ Skapa äventyrskarta',()=>{visitDesk(entry.id);window.dispatchEvent(new CustomEvent('ab:new-adventure-map',{detail:{adventureId:entry.id}}))},'primary'));
  }else if(entry.type==='Spelledaranteckning'){
    const scene=campaignDraft.items.find(i=>i.id===entry.sceneId);
    const adventure=campaignDraft.items.find(i=>i.id===entry.adventureId);
    if(scene||adventure){
      const wrapper=document.createElement('label'),input=document.createElement('textarea');
      wrapper.textContent='Privat anteckning';input.rows=8;input.value=scene?.scene?.notes??adventure?.note??'';input.setAttribute('aria-label','Spelledaranteckningar');
      input.oninput=()=>{
        syncGmNote(entry,input.value);entry.note=input.value;copy.textContent=input.value;saveCampaign();
        const summary=document.getElementById('desk-entry-'+entry.id)?.querySelector(':scope > p');if(summary)summary.textContent=input.value;const body=document.getElementById('desk-entry-'+entry.id)?.querySelector('.desk-note-body');if(body){const parts=window.abDeskNotes.splitDeskNote(input.value);body.textContent=parts.body;body.closest('.desk-pin').querySelector('.desk-note-title').textContent=parts.title;}
      };
      input.onblur=()=>{if(!input.value.trim()){deskPanel.classList.remove('open');drawDesk()}};
      wrapper.append(input);deskPanel.append(wrapper);
    }
  }else if(entry.playerNote){
    const title=document.createElement('label');title.textContent='Rubrik';const nameInput=document.createElement('input');nameInput.value=entry.name;nameInput.maxLength=80;nameInput.setAttribute('aria-label','Anteckningens rubrik');nameInput.oninput=()=>{entry.name=nameInput.value;name.textContent=entry.name;const pick=document.querySelector(`#desk-entry-${CSS.escape(entry.id)} .desk-pick`);if(pick)pick.textContent=entry.name;saveCampaign()};title.append(nameInput);
    const wrapper=document.createElement('label');wrapper.textContent='Anteckning';const input=document.createElement('textarea');input.rows=9;input.maxLength=5000;input.value=entry.note;input.setAttribute('aria-label','Egen anteckning');input.oninput=()=>{entry.note=input.value;saveCampaign()};wrapper.append(input);deskPanel.append(title,wrapper);
  }else if(entry.lootCrate){
    window.abLoot?.renderCrate(lootScope(),entry.id,deskPanel);
  }else if(entry.type==='Strid'||entry.type==='Stridsupplägg'){
    const combat=entry.combatState??{},section=document.createElement('section'),heading=document.createElement('h3');heading.textContent=entry.type==='Stridsupplägg'?'Sparat stridsupplägg':combat.phase==='active'?`Pågående · runda ${combat.round}`:combat.phase==='ended'?'Avslutad strid':'Stridsförberedelse';section.append(heading);
    const situation=combat.encounterSituation;
    if(situation){for(const [label,text] of [['Situation',situation.situation],['Beteende',situation.behavior],['Konflikt utlöses när',situation.conflictTrigger]]){const block=document.createElement('p');block.textContent=`${label}: ${text??''}`;section.append(block)}}
    const roster=document.createElement('ul');for(const person of combat.participants??[]){const item=document.createElement('li');item.textContent=`${person.name} · AC ${person.ac??'—'} · ${person.hp}/${person.maxHp} HP`;roster.append(item)}if(roster.childNodes.length)section.append(roster);deskPanel.append(section);
    deskPanel.append(button(entry.type==='Stridsupplägg'?'Redigera upplägg':'Öppna strid',()=>{deskPanel.classList.remove('open');showPage('battle');window.dispatchEvent(new CustomEvent('ab:open-combat-session',{detail:{id:entry.id}}))},'secondary'));
    deskPanel.append(button(entry.type==='Stridsupplägg'?'Starta från upplägg':combat.phase==='active'?'Fortsätt strid':combat.phase==='ended'?'Visa avslutad strid':'Starta strid',()=>{deskPanel.classList.remove('open');showPage('battle');window.dispatchEvent(new CustomEvent('ab:start-combat-session',{detail:{id:entry.id}}))},'primary'));
    deskPanel.append(button(entry.type==='Stridsupplägg'?'Radera upplägg':'Radera strid',()=>deleteDeskCombat(entry),'danger'));
  }else if(entry.type==='Slumpmöte'&&entry.encounter){
    const encounter=entry.encounter,section=document.createElement('section'),heading=document.createElement('h3');heading.textContent='Mötesunderlag';section.append(heading);
    const difficultyLabel={low:'Låg',moderate:'Måttlig',high:'Hög','below-low':'Under låg'}[encounter.difficulty]??'Möte';
    for(const [label,text] of [['Miljö och svårighet',`${encounter.input?.environment??'—'} · ${difficultyLabel} · ${encounter.xp??0}/${encounter.budget??0} XP`],['Beteende',encounter.situation?.behavior],['Konflikt utlöses när',encounter.situation?.conflictTrigger]]){const block=document.createElement('p');block.textContent=`${label}: ${text??''}`;section.append(block)}
    const roster=document.createElement('ul');for(const person of encounter.participants??[]){const item=document.createElement('li');item.textContent=`${person.name} · AC ${person.profile?.ac??'—'} · ${person.hp}/${person.maxHp} HP`;roster.append(item)}section.append(roster);
    const approaches=document.createElement('ul');for(const approach of encounter.situation?.approaches??[]){const item=document.createElement('li');item.textContent=approach;approaches.append(item)}section.append(approaches);deskPanel.append(section);
    deskPanel.append(button('Redigera',()=>editFromDesk(entry),'secondary'));
    deskPanel.append(button('Starta',()=>{deskPanel.classList.remove('open');showPage('battle');window.dispatchEvent(new CustomEvent('ab:start-combat-session',{detail:{id:entry.id}}))},'primary'));
  }else cardDetail(deskPanel,entry);
  const overviewTarget=entry.type==='Äventyrsbakgrund'?campaignDraft.items.find(item=>item.id===entry.adventureId):entry.type==='Scenöversikt'?campaignDraft.items.find(item=>item.id===entry.sceneId):null;
  if(overviewTarget)deskPanel.append(button('Redigera',()=>editFromDesk(overviewTarget),'primary'));
  if(entry.deskView)deskPanel.append(deskViewSettings(entry));
  if(entry.playerCard&&entry.type==='Inventory')deskPanel.append(button('Redigera inventarie',()=>{deskPanel.classList.remove('open');window.abOpenCharacter?.('edit','gear')},'secondary'));
  if(entry.id!==deskId && ['Äventyr','Scen','Akt'].includes(entry.type)){
    deskPanel.append(button('Öppna '+entry.type.toLowerCase(),()=>visitDesk(entry.id),'primary'));
  }
  if(campaignDraft.items.includes(entry)&&entry.type!=='Äventyrsbakgrund'&&entry.type!=='Strid'&&entry.type!=='Stridsupplägg')deskPanel.append(button('Redigera '+entry.type.toLowerCase(),()=>editFromDesk(entry)));
  if(!['Äventyrsbakgrund','Scenöversikt'].includes(entry.type)&&!entry.lootCrate)deskPanel.append(button('Lägg undan',()=>stow(entry)));
  if(entry.type==='Anteckning'&&(entry.playerNote||campaignDraft.items.includes(entry)))deskPanel.append(button('Radera anteckning',()=>deleteDeskNote(entry),'danger'));
}
function refreshSceneOverview(sceneId){const scene=campaignDraft.items.find(item=>item.id===sceneId),body=document.getElementById('desk-entry-scene-overview-'+sceneId)?.querySelector('.scene-overview-content');if(scene&&body){body.replaceWith(window.abSceneOverview.sceneOverviewBody(window.abSceneOverview.sceneOverviewFor(scene)));requestAnimationFrame(updateConnections);}}
function syncGmNote(entry,value){const scene=campaignDraft.items.find(item=>item.id===entry.sceneId),adventure=campaignDraft.items.find(item=>item.id===entry.adventureId);if(scene){(scene.scene??={}).notes=value;refreshSceneOverview(scene.id)}else if(adventure)adventure.note=value;}
function customPin(entry,index){
  const p=document.createElement('div');p.className='desk-pin';p.dataset.entry=entry.id;p.dataset.kind=entry.type;p.dataset.slot=index;p.id='desk-entry-'+entry.id;
  if(entry.type==='Äventyrskarta')p.dataset.adventureId=entry.adventureId;
  const isSceneOverview=entry.type==='Scenöversikt';
  const gmNote=entry.type==='Spelledaranteckning',noteParts=gmNote?window.abDeskNotes?.splitDeskNote(entry.note):null,editableNote=gmNote||entry.type==='Anteckning'&&(entry.playerNote||campaignDraft.items.includes(entry));
  if(entry.type==='Äventyrsbakgrund')p.classList.add('adventure-background-card');
  const group=campaignDraft.items.find(i=>i.id===entry.parent);
  const label=document.createElement('small');label.textContent=gmNote?'Anteckning':entry.type==='Äventyrskarta'?'Karta':entry.type==='Äventyrsbakgrund'?['Bakgrund',entry.background?.realm].filter(Boolean).join(' · '):[entry.type,group?.name].filter(Boolean).join(' · ');
    const pick=button(noteParts?.title??(entry.type==='Äventyrsbakgrund'?entry.background?.title||entry.name:entry.name),()=>entry.type==='Bild'?showDeskDetail(entry):entry.view?entry.view():showDeskDetail(entry),'desk-pick');
  const summary=document.createElement(entry.type==='Scen'?'blockquote':'p');summary.className=entry.type==='Scen'?'desk-scene-readaloud':'';summary.textContent=entry.type==='Scen'?deskSummary(entry):deskSummary(entry).slice(0,125);
  const fold=button(layout().folds[entry.id]?'▾':'▴',()=>{layout().folds[entry.id]=!layout().folds[entry.id];saveCampaign();drawDesk()},'desk-fold');
  fold.classList.add('fold-toggle');fold.title=layout().folds[entry.id]?'Fäll ut kortet':'Fäll ihop kortet';fold.setAttribute('aria-label',fold.title);fold.setAttribute('aria-expanded',String(!layout().folds[entry.id]));const put=button('×',()=>stow(entry),'desk-fold desk-close');put.title='Stäng kortet på skrivbordet';put.setAttribute('aria-label','Lägg undan '+entry.name);if(entry.loot||entry.type==='Äventyrsbakgrund'||entry.character&&playerPortalMode)put.hidden=true;
  const head=document.createElement('div');head.className='desk-header';
  if(['Akt','Äventyr'].includes(entry.type))p.classList.add('desk-folder');if(entry.character)p.dataset.playerCharacter='true';
  const combatName=['Strid','Stridsupplägg','Slumpmöte'].includes(entry.type)?window.abDeskCardNames?.editableCardName(entry,{fallback:resourceName(entry.type,campaignDraft.items.filter(item=>item!==entry&&item.type===entry.type)),onChange:()=>{pick.textContent=entry.name;put.setAttribute('aria-label','Lägg undan '+entry.name);if(deskPanel.dataset.item===entry.id){const heading=deskPanel.querySelector('h2');if(heading)heading.textContent=entry.name;}saveCampaign();}}):null;
  if(isSceneOverview){
    p.classList.add('scene-overview');p.tabIndex=0;p.setAttribute('role','button');p.setAttribute('aria-label','Visa scenöversiktens detaljer · '+entry.name);p.onkeydown=event=>{if(event.target===p&&['Enter',' '].includes(event.key)){event.preventDefault();showDeskDetail(entry);}};label.textContent='Scenöversikt';head.append(label);const title=document.createElement('h2');title.textContent=entry.name;p.append(head,title,window.abSceneOverview.sceneOverviewBody(entry));
  }else if(layout().folds[entry.id]){
    p.classList.add('desk-compact');
    label.textContent=gmNote?'Anteckning':entry.type;
    const caption=document.createElement('div');caption.className='compact-caption';caption.append(label,combatName??pick);
    head.append(caption,fold,put);p.append(head);
  }else{
    const symbol={Scen:'◉',Plats:'⌂',Anteckning:'✎',Spelledaranteckning:'✎'}[entry.type];
    if(symbol){
      const icon=document.createElement('span');icon.className='desk-symbol';icon.textContent=symbol;
      icon.setAttribute('aria-hidden','true');head.append(icon);
    }
    head.append(label,fold,put);p.append(head);
    if(entry.type==='Stridskarta'&&entry.mapTemplate){const preview=button('',()=>entry.view?.(),'desk-combat-map-preview');preview.title='Öppna karteditorn';preview.setAttribute('aria-label','Öppna stridskartan '+entry.name);preview.style.setProperty('--map-cols',entry.mapTemplate.width);preview.style.setProperty('--map-rows',entry.mapTemplate.height);preview.style.setProperty('--map-cell-width',100/entry.mapTemplate.width+'%');preview.style.setProperty('--map-cell-height',100/entry.mapTemplate.height+'%');const view=window.avbordCombatMapView,background=view?.backgroundImageMarkup?.(entry.mapTemplate)??'',terrain=view?.terrainSvgMarkup?.(entry.mapTemplate)??'';preview.innerHTML=background+terrain+'<span class="combat-map-grid"></span>';p.append(preview)}
    if(!editableNote){
      if(entry.loot||entry.playerCard&&entry.type==='Attack'){
        const art=weaponArtElement(entry);if(art){art.classList.add('desk-weapon-art-card');p.append(art);}p.append(combatName??pick);
      }else p.append(combatName??pick);
    }
  }
  if(!isSceneOverview&&!layout().folds[entry.id]){
    if(entry.type==='Scen'){
      const linkedPlace=(entry.scene?.links??[]).map(id=>campaignDraft.items.find(item=>item.id===id&&item.type==='Plats')).find(Boolean);
      if(linkedPlace){const place=document.createElement('p');place.className='desk-scene-place';place.textContent='Plats: '+linkedPlace.name;p.append(place);}
      if(entry.scene?.stakes){const stakes=document.createElement('p');stakes.className='desk-stakes';stakes.textContent='Insats: '+entry.scene.stakes;p.append(stakes);}
    }
    if(entry.type==='Bild'&&window.abDeskImages?.validDeskImage(entry.image)){const preview=button('',()=>showDeskImage(entry),'desk-image-preview');preview.setAttribute('aria-label','Förstora bild '+entry.name);const img=document.createElement('img');img.src=entry.image.dataUrl;img.alt=entry.name;preview.append(img);p.insertBefore(preview,pick);}
    if(entry.type==='Äventyrskarta'&&entry.adventureMap){const preview=button('',()=>window.dispatchEvent(new CustomEvent('ab:open-adventure-map',{detail:{id:entry.adventureMap.id}})),'adventure-map-card-preview');preview.title='Öppna stor karta';preview.setAttribute('aria-label','Öppna äventyrskartan '+entry.name);preview.innerHTML=window.avbordAdventureMapView?.adventureMapPreviewMarkup?.(entry.adventureMap)??'';p.insertBefore(preview,pick);}
    if(entry.type==='Person')p.insertBefore(portraitBox(entry),pick);
    if(editableNote){
      const title=document.createElement('h3');title.className='desk-note-title';title.contentEditable='true';title.setAttribute('role','textbox');title.setAttribute('aria-label','Anteckningens rubrik');title.dataset.placeholder='Rubrik';title.textContent=noteParts?.title??entry.name??'';title.oninput=()=>{entry.name=title.innerText;if(gmNote){noteParts.labelled=true;entry.note=window.abDeskNotes.joinDeskNote(title.innerText,copy.innerText);syncGmNote(entry,entry.note);}saveCampaign()};
      const copy=document.createElement('div');copy.className='desk-note-body';copy.contentEditable='true';copy.setAttribute('role','textbox');copy.setAttribute('aria-multiline','true');copy.setAttribute('aria-label','Anteckningens text');copy.dataset.placeholder='Skriv anteckningen…';copy.textContent=noteParts?.body??entry.note??'';copy.oninput=()=>{entry.note=gmNote?window.abDeskNotes.joinDeskNote(title.innerText,copy.innerText,noteParts):copy.innerText;if(gmNote)syncGmNote(entry,entry.note);saveCampaign();updateConnections()};copy.onpaste=e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))};copy.onkeydown=e=>{if(e.key!=='Enter'||e.shiftKey||e.isComposing)return;e.preventDefault();document.execCommand('insertLineBreak');copy.dispatchEvent(new Event('input',{bubbles:true}))};p.append(title,copy);
    }else if(summary.textContent&&entry.type!=='Äventyrsbakgrund')p.append(summary);
    if(entry.loot)p.append(button(entry.type==='Skickat'?'Visa länk':'Skicka',entry.view,'secondary'));
    p.append(badgeRow(entry));
    const cardActions=playerPinActions(entry);if(cardActions)p.insertAdjacentHTML('beforeend',cardActions);
    if(entry.playerCard&&entry.type==='Inventory')p.append(inventoryPin(entry));
    if(entry.playerCard&&entry.type==='Purse')p.append(pursePin(entry));
    if(entry.deskView&&entry.type==='Spell')p.insertBefore(spellViewPicker(entry),p.querySelector('.desk-card-actions'));
    if(entry.type==='Äventyrsbakgrund'){
      const heading=document.createElement('h3');heading.textContent='Bakgrund';
      const paragraphs=backgroundParagraphs(entry),content=document.createElement('div');content.className='background-copy';
      for(const text of paragraphs){const paragraph=document.createElement('p');paragraph.textContent=text;content.append(paragraph)}
      p.append(pick,heading,content);
    }
  }
  const navigationTarget=entry;
  if(navigationTarget&&['Akt','Äventyr','Scen'].includes(navigationTarget.type)){const actions=document.createElement('div');actions.className='desk-navigation-actions';actions.append(button('Öppna',()=>visitDesk(navigationTarget.id),'primary desk-open-card'),button('Redigera',()=>editFromDesk(navigationTarget),'secondary desk-edit-card'));p.append(actions);}
  const pos=storedDeskPosition(entry)||[30+(index%3)*255,140+Math.floor(index/3)*165];
  Object.assign(p.style,{left:pos[0]+'px',top:pos[1]+'px'});
  let drag=null,moved=false;
  p.onpointerdown=e=>{
    if(e.button!==0||pinchState||e.target.closest('button,input,textarea,select,[contenteditable="true"]'))return;
    p.setPointerCapture(e.pointerId);p.style.zIndex=String(++deskStack);moved=false;drag=[e.clientX,e.clientY,p.offsetLeft,p.offsetTop];
  };
  p.onpointermove=e=>{
    if(pinchState){drag=null;moved=true;return}
    if(!drag||(!moved&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6))return;
    moved=true;
    p.style.left=(drag[2]+(e.clientX-drag[0])/zoom)+'px';p.style.top=(drag[3]+(e.clientY-drag[1])/zoom)+'px';updateConnections();
  };
  p.onpointerup=p.onpointercancel=()=>{if(moved&&drag){layout().positions[entry.id]=[p.offsetLeft,p.offsetTop];saveCampaign()}drag=null};
  p.addEventListener('click',e=>{if(moved){moved=false;e.stopImmediatePropagation()}else if(!e.target.closest('button,input,textarea,select,[contenteditable="true"]'))pick.click()},true);
  board.append(p);
}
let deskStack=25;
function placeAdventureFlow(owner,cards){
  const entries=cards.filter(entry=>(entry.type==='Scen'&&entry.parent===owner.id)||(entry.type==='Äventyrsbakgrund'&&entry.adventureId===owner.id));
  const positions=layout().positions;
  if(!entries.length||entries.some(entry=>positions[entry.id]))return false;
  const pinFor=entry=>entry&&document.getElementById('desk-entry-'+entry.id);
  const opening=entries.find(entry=>entry.type==='Scen'&&entry.scene?.openingScene);
  const ending=entries.find(entry=>entry.type==='Scen'&&entry.scene?.endingScene);
  const background=entries.find(entry=>entry.type==='Äventyrsbakgrund');
  const standalone=entries.filter(entry=>entry.type==='Scen'&&entry!==opening&&entry!==ending);
  const openingPin=pinFor(opening),endingPin=pinFor(ending),backgroundPin=pinFor(background);
  if(!openingPin)return false;
  const gap=34,center=Math.max(900,(canvas.clientWidth/zoom)*.52,40+(backgroundPin?.offsetWidth??0)+72+openingPin.offsetWidth/2);
  const rowWidth=standalone.reduce((width,entry)=>width+(pinFor(entry)?.offsetWidth??0),0)+gap*Math.max(0,standalone.length-1);
  const openingTop=90,backgroundTop=34,rowTop=Math.max(openingTop+openingPin.offsetHeight,backgroundPin?backgroundTop+backgroundPin.offsetHeight:0)+72;
  if(background)positions[background.id]=[40,backgroundTop];
  positions[opening.id]=[center-openingPin.offsetWidth/2,openingTop];
  let left=center-rowWidth/2;
  for(const entry of standalone){const pin=pinFor(entry);if(!pin)continue;positions[entry.id]=[left,rowTop];left+=pin.offsetWidth+gap}
  if(ending){const endTop=standalone.length?rowTop+Math.max(...standalone.map(entry=>pinFor(entry)?.offsetHeight??0))+72:openingTop+openingPin.offsetHeight+72;positions[ending.id]=[center-(endingPin?.offsetWidth??0)/2,endTop]}
  for(const entry of entries){const pin=pinFor(entry),position=positions[entry.id];if(pin&&position){pin.style.left=position[0]+'px';pin.style.top=position[1]+'px'}}
  saveCampaign();return true;
}
function repairDeskPositions(pins){
  const state=layout(),placed=[],gap=24,maxWidth=Math.max(225,...pins.map(pin=>pin.offsetWidth||0)),maxHeight=Math.max(165,...pins.map(pin=>pin.offsetHeight||0)),columnStep=maxWidth+gap,rowStep=maxHeight+gap;let changed=false;
  const rect=(position,pin)=>({left:position[0],top:position[1],right:position[0]+(pin.offsetWidth||0),bottom:position[1]+(pin.offsetHeight||0)});
  const collides=(candidate,other)=>candidate.left<other.right+gap&&candidate.right+gap>other.left&&candidate.top<other.bottom+gap&&candidate.bottom+gap>other.top;
  const fallback=()=>{
    for(let index=0;index<Math.max(1,pins.length)*pins.length+9;index++){
      const position=[30+(index%3)*columnStep,140+Math.floor(index/3)*rowStep],candidate=rect(position,{offsetWidth:maxWidth,offsetHeight:maxHeight});
      if(!placed.some(other=>collides(candidate,other)))return position;
    }
    return [30,140+placed.length*rowStep];
  };
  const ordered=[...pins].sort((a,b)=>{
    const hasPosition=pin=>{const raw=storedDeskPosition({id:pin.dataset.entry,type:pin.dataset.kind,adventureId:pin.dataset.adventureId});return Array.isArray(raw)&&raw.length===2&&raw.every(Number.isFinite)&&!(raw[0]===0&&raw[1]===0)};
    return Number(hasPosition(b))-Number(hasPosition(a));
  });
  for(const pin of ordered){
    const id=pin.dataset.entry,raw=storedDeskPosition({id,type:pin.dataset.kind,adventureId:pin.dataset.adventureId}),valid=Array.isArray(raw)&&raw.length===2&&raw.every(Number.isFinite)&&!(raw[0]===0&&raw[1]===0),position=valid?[raw[0],raw[1]]:fallback(),candidate=rect(position,pin);
    if(!valid||placed.some(other=>collides(candidate,other))){
      const repaired=fallback();state.positions[id]=repaired;pin.style.left=repaired[0]+'px';pin.style.top=repaired[1]+'px';placed.push(rect(repaired,pin));changed=true;
    }else placed.push(candidate);
  }
  if(changed)saveCampaign();
}
function drawDesk(autoFrame=false){
  const owner=deskItem();
  const cards=material().filter(i=>!layout().hidden.includes(i.id));
  inspect.classList.remove('open');deskPanel.classList.remove('open');
  board.querySelectorAll('.desk-pin').forEach(p=>p.remove());
  const svg=el('connections');
  svg.replaceChildren();
  const visibleCards=cards;
  if(owner?.type==='Scen'){
    const overview=cards.find(card=>card.type==='Scenöversikt'&&card.sceneId===owner.id);
    if(overview)for(const card of cards.filter(card=>card.id!==overview.id)){
      const line=document.createElementNS('http://www.w3.org/2000/svg','line');
      line.dataset.from=overview.id;line.dataset.to=card.id;svg.append(line);
    }
  }
  if(owner?.type==='Äventyr'){
    const scenes=cards.filter(card=>card.type==='Scen'&&card.parent===owner.id);
    const opening=scenes.find(card=>card.scene?.openingScene),ending=scenes.find(card=>card.scene?.endingScene);
    const background=cards.find(card=>card.type==='Äventyrsbakgrund'&&card.adventureId===owner.id);
    const standalone=scenes.filter(scene=>scene!==opening&&scene!==ending);
    const connect=(from,to)=>{if(!from||!to)return;const line=document.createElementNS('http://www.w3.org/2000/svg','line');line.dataset.from=from.id;line.dataset.to=to.id;svg.append(line)};
    connect(background,opening);
    if(opening)for(const scene of (standalone.length?standalone:ending?[ending]:[]))connect(opening,scene);
    if(ending)for(const scene of (standalone.length?standalone:opening?[opening]:[]))connect(scene,ending);
  }
  let slot=0,previousGroup;
  const groupOf=i=>i.type==='Äventyr'?(i.parent||'root'):i.type==='Äventyrskarta'?(campaignDraft.items.find(adventure=>adventure.id===i.adventureId)?.parent||'root'):'material';
  const grouped=deskId==='root'?Array.from(new Set(visibleCards.map(groupOf))).flatMap(group=>visibleCards.filter(i=>groupOf(i)===group)):visibleCards;
  for(const entry of grouped){
    const group=groupOf(entry);
    if(deskId==='root'&&previousGroup!==undefined&&previousGroup!==group)slot=3*Math.ceil(slot/3);
    if(deskId!=='root'&&['Äventyrsbakgrund','Scenöversikt'].includes(entry.type)){
      customPin(entry,0);slot=3;previousGroup=group;continue;
    }
    customPin(entry,slot++);previousGroup=group;
  }
  const pins=[...board.querySelectorAll('.desk-pin')];
  if(owner?.type==='Äventyr')placeAdventureFlow(owner,cards);
  repairDeskPositions(pins);
  const sceneOverview=pins.find(pin=>pin.dataset.kind==='Scenöversikt');
  if(sceneOverview&&!layout().positions[sceneOverview.dataset.entry]){
    const left=30;let top=140;
    for(const pin of pins.filter(pin=>pin!==sceneOverview&&layout().positions[pin.dataset.entry]).sort((a,b)=>a.offsetTop-b.offsetTop)){
      if(left<pin.offsetLeft+pin.offsetWidth+24&&left+sceneOverview.offsetWidth+24>pin.offsetLeft&&top<pin.offsetTop+pin.offsetHeight+24&&top+sceneOverview.offsetHeight+24>pin.offsetTop)top=pin.offsetTop+pin.offsetHeight+32;
    }
    sceneOverview.style.left=left+'px';sceneOverview.style.top=top+'px';layout().positions[sceneOverview.dataset.entry]=[left,top];saveCampaign();
  }
  let rowTop=sceneOverview?.offsetTop??140,rowHeight=0,previousRow=-1,bottom=760,autoPositionsChanged=false;
  for(const pin of pins){
    const row=Math.floor(Number(pin.dataset.slot)/3);
    if(row!==previousRow){
      if(previousRow>=0)rowTop+=rowHeight+24;
      previousRow=row;rowHeight=0;
    }
    if(pin.dataset.entry.startsWith('loot-')&&!layout().positions[pin.dataset.entry]){
        let top=rowTop;
        // Borttagna kort kan lämna nästa automatiska plats upptagen.
        const placed=pins.filter(other=>layout().positions[other.dataset.entry]&&Math.abs(other.offsetLeft-pin.offsetLeft)<pin.offsetWidth);
        for(const other of placed.sort((a,b)=>a.offsetTop-b.offsetTop)){
          if(top<other.offsetTop+other.offsetHeight+12&&top+pin.offsetHeight+12>other.offsetTop)top=other.offsetTop+other.offsetHeight+24;
        }
        pin.style.top=top+'px';layout().positions[pin.dataset.entry]=[pin.offsetLeft,pin.offsetTop];autoPositionsChanged=true;
    }
    if(!layout().positions[pin.dataset.entry]){pin.style.top=rowTop+'px';layout().positions[pin.dataset.entry]=[pin.offsetLeft,pin.offsetTop];autoPositionsChanged=true;}
    rowHeight=Math.max(rowHeight,pin.offsetHeight);
    bottom=Math.max(bottom,pin.offsetTop+pin.offsetHeight+50);
  }
  if(autoPositionsChanged)saveCampaign();
  board.style.minHeight=bottom+'px';
  baseW=Math.max(850,board.clientWidth,canvas.clientWidth/zoom);
  baseH=Math.max(760,canvas.clientHeight/zoom,bottom);
  board.style.width=baseW+'px';board.style.height=baseH+'px';sizeBoardSurface();
  document.querySelector('.board-title').textContent=playerPortalMode?'Spelarens skrivbord':(owner?.type||'Kampanj')+' · '+(owner?.name||campaignDraft.name);
  const bar=document.querySelector('.addbar');bar.replaceChildren();const characterOnly=playerPortalMode||campaignDraft.characterOnly;bar.hidden=false;bar.style.display='';
  if(playerPortalMode||campaignDraft.characterOnly){
    bar.setAttribute('aria-label',playerPortalMode?'Spelarens skrivbord':'Rollpersonens skrivbord');
    bar.append(button('＋ Anteckning',createDeskNote,'primary'));
    bar.append(button('＋ Lägg fram kort',openStowedCards,'secondary'));
    bar.append(button('＋ Inventarie',()=>addDeskView('Inventory'),'secondary'));
    if(window.abLoot&&window.abCharacterDeskCharacter)bar.append(button('＋ Föremål',window.abLoot.choose),button('Skicka pengar',window.abLoot.money),button('Ta emot',window.abLoot.paste));
    bar.append(button('＋ Magi',()=>addDeskView('Spell'),'secondary'));
  }else if(!characterOnly){
    const primary=owner?.type==='Äventyr'?'Scen':owner?.type==='Scen'?null:'Äventyr';
    if(primary)bar.append(button('＋ Lägg till '+primary.toLowerCase(),()=>openPocket(primary),''));
    if(window.abLoot)bar.append(button('＋ Lootkista',()=>window.abLoot.chest(lootScope())));
    bar.append(button('＋ Strid',()=>openPocket('Stridsupplägg'),'primary'));
    for(const type of [...(primary?[]:['Scen']),'Person','Plats','Anteckning','Bild'])bar.append(button('＋ '+type,()=>openPocket(type),''));
    if(owner?.type==='Äventyr'){
      const hasAdventureMap=(campaignDraft.adventureMaps??[]).some(map=>map.adventureId===owner.id);
      bar.append(button(hasAdventureMap?'＋ Skapa en karta till':'＋ Skapa äventyrskarta',()=>window.dispatchEvent(new CustomEvent('ab:new-adventure-map',{detail:{adventureId:owner.id}})),''));
    }else bar.append(button('＋ Karta',()=>openPocket('Karta'),''));
  }
  contextActions.replaceChildren();
  if(owner){
    const parent=campaignDraft.items.find(i=>i.id===owner.parent);
    contextActions.append(button('← '+(parent?.name||campaignDraft.name),()=>visitDesk(parent?.id||'root'),'mini'));
  }
  if(owner?.type==='Scen')contextActions.append(button('Redigera scen',()=>editFromDesk(owner),'mini'));
  if(!cards.length)contextActions.append('Inga kort framme');
  requestAnimationFrame(()=>{updateConnections();if(autoFrame)focusCards(false,campaignDraft.characterOnly?'instant':'smooth')});
}
window.addEventListener('ab:combat-map-view-ready',()=>{if(campaignDraft)drawDesk()});
window.addEventListener('ab:combat-map-templates-change',()=>{if(campaignDraft&&!campaignDraft.characterOnly)drawDesk()});
window.addEventListener('ab:adventure-map-view-ready',()=>{if(campaignDraft)drawDesk()});
window.addEventListener('ab:adventure-maps-change',()=>{if(campaignDraft&&!campaignDraft.characterOnly)drawDesk()});
try{campaignDraft=campaigns.find(c=>c.id===localStorage.getItem('avbord-last-desk-campaign'))||campaigns[0]||null}catch{campaignDraft=campaigns[0]||null}
function rememberNav(replace=false){
  if(restoringNav)return;
  const route={page:currentPage,campaign:campaignDraft?.id??null,desk:deskId,
    item:currentPage==='campaign'?campaignDraft?.selected??null:null,
    origin:currentPage==='campaign'?editorOrigin:null};
  try{
    if(!replace && JSON.stringify(history.state?.avDesk)===JSON.stringify(route))return;
    history[replace?'replaceState':'pushState']({avDesk:route},'');
  }catch{}
}
function restoreNav(route){
  const c=campaigns.find(c=>c.id===route?.campaign);
  if(!c||!Object.hasOwn(pages,route.page))return false;
  restoringNav=true;
  try{
    campaignDraft=c;deskId=route.desk||'root';
    if(route.page==='desk')visitDesk(deskId);
    else if(route.page==='campaign')openCampaign(c.id,route.item,route.origin);
    else showPage(route.page);
  }finally{restoringNav=false}
  return true;
}
window.addEventListener('popstate',e=>restoreNav(e.state?.avDesk));
window.abShowCharacterDesk=()=>{
  if(playerPortalMode&&!window.abCharacterDeskCharacter){showPage('players');window.abShowPlayerWelcome?.();return;}
  const openItem=deskPanel.classList.contains('open')?deskPanel.dataset.item:null;
  ensureCharacterOnlyDesk();showPage('desk');drawDesk(true);
  if(openItem){const entry=material().find(item=>item.id===openItem);if(entry)showDeskDetail(entry,{toggle:false});else deskPanel.classList.remove('open');}
};
let initialRoute;try{initialRoute=history.state?.avDesk}catch{}
if(!restoreNav(initialRoute)){
  if(campaignDraft)visitDesk(campaignDraft.lastDesk||'root');
  else if(playerPortalMode)showPage('players');
  else{window.addEventListener('DOMContentLoaded',createCampaign,{once:true});}
}
restoringNav=false;rememberNav(true);
syncCampaignContext();
window.addEventListener('ab:character-change',()=>{if(!campaignDraft&&!playerPortalMode||playerPortalMode&&!window.abCharacterDeskCharacter)return;if(currentPage==='desk'){const openItem=deskPanel.classList.contains('open')?deskPanel.dataset.item:null;drawDesk(false);if(openItem){const entry=material().find(item=>item.id===openItem);if(entry)showDeskDetail(entry,{toggle:false});}}});
window.avbordCombatHost={getCampaign:()=>playerPortalMode||campaignDraft?.characterOnly?null:campaignDraft,saveCampaign,showPage,returnToDesk:id=>visitDesk(id||'root'),openCampaigns:()=>showPage('campaigns'),openCharacters:()=>showPage('players'),getCharacters:()=>window.abCombatCharacters?.()??[],getCurrentSceneId:()=>deskItem()?.type==='Scen'?deskId:null,getCurrentDeskId:()=>deskItem()&&['Akt','Äventyr','Scen'].includes(deskItem().type)?deskId:null,defaultResourceName:(type,existing)=>resourceName(type,existing),saveEncounter:encounter=>window.avbordEncounterHost?.save(encounter),openDice:loadDiceFormula,toast:showToast};
window.avbordAdventureMapHost={
 getCampaign:()=>playerPortalMode||campaignDraft?.characterOnly?null:campaignDraft,
 saveCampaign,
 toast:showToast,
 refreshDesk:()=>{if(currentPage==='desk'&&campaignDraft)drawDesk()},
 attachAdventureMapToDesk(map){const layouts=campaignDraft.layouts??={},state=layouts[map.adventureId]??(layouts[map.adventureId]={hidden:[],extra:[],positions:{},folds:{}});state.extra??=[];const id='adventure-map-'+map.id;if(!state.extra.includes(id))state.extra.push(id)},
 getAdventureData(adventureId){
  const adventure=campaignDraft?.items?.find(item=>item.id===adventureId&&item.type==='Äventyr');if(!adventure)return null;
  const scenes=campaignDraft.items.filter(item=>item.type==='Scen'&&item.parent===adventureId),placeIds=new Set(),personIds=new Set();
  for(const scene of scenes)for(const id of scene.scene?.links??[]){const item=campaignDraft.items.find(candidate=>candidate.id===id);if(item?.type==='Plats')placeIds.add(id);if(item?.type==='Person')personIds.add(id)}
  for(const place of [adventure.generatedAdventure?.['öppning']?.plats,...(adventure.generatedAdventure?.scener??[]).map(scene=>scene.plats)])if(place?.id)placeIds.add(place.id);
  for(const scene of adventure.generatedAdventure?.scener??[])for(const id of scene.personIds??[])if(typeof id==='string')personIds.add(id);
  const cast=campaignDraft.items.filter(item=>item.type==='Person'&&personIds.has(item.id));
  const characters=(window.abCombatCharacters?.()??[]).map((character,index)=>({id:'character-'+String(character.id??character.characterId??index),name:character.name||'Rollperson',isCharacter:true}));
  return {adventure,scenes,places:campaignDraft.items.filter(item=>item.type==='Plats'&&(placeIds.has(item.id)||item.parent===adventureId)),people:[...cast,...characters]};
 }
};
window.avbordEncounterHost={toast:showToast,save(encounter){if(playerPortalMode||!campaignDraft||campaignDraft.characterOnly)throw Error('Öppna en kampanj för att spara mötet.');const parent=window.avbordCombatHost.getCurrentDeskId(),item={id:newId(),type:'Slumpmöte',parent,name:resourceName('Slumpmöte',campaignDraft.items.filter(entry=>entry.type==='Slumpmöte')),encounter:structuredClone(encounter)};campaignDraft.items.push(item);if(!parent){const layouts=campaignDraft.layouts??={};const rootDesk=layouts.root??(layouts.root={hidden:[],extra:[],positions:{},folds:{}});rootDesk.extra??=[];if(!rootDesk.extra.includes(item.id))rootDesk.extra.push(item.id);}saveCampaign();showToast('Slumpmötet sparades på skrivbordet.')}};
if(playerPortalMode){document.body.classList.add('player-mode');window.abShowCharacterDesk();}

window.addEventListener('ab:desk-controls-ready',()=>{if(currentPage==='desk'&&campaignDraft)drawDesk(deskItem()?.type==='Scen');if(currentPage==='library')renderLibraryMaterials()});
