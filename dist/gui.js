// AdventureDeskGUI 1.1.0 — canonical GUI, from working-tree source.

const inspect=document.querySelector('#inspect'),toast=document.querySelector('#toast');let activeCard='place';const details={npc:['Person','Noro den långväga','NPC · Budbärare','Ett kompakt kort visar bild, roll och ett par spelbara ledtrådar. Tryck för hela personkortet, relationer och egna noteringar.'],place:['Plats','Stengården','Plats · Vadställe','Platskortet visar miljö och vad gruppen kan upptäcka eller göra här. Kampanjkartan och scenen är länkade som separata kort.'],scene:['Scen','Portarna sjunger','Scen · Aktiv','Scenkortet samlar spelledarens stöd: vad som händer, uppläsning, val och möjliga följder. Förberedelser ändrar inte kampanjens spelade tillstånd.'],map:['Karta','Flodvägen','Karta · Kampanjöversikt','Kartkort kan placeras bredvid personer, platser och scener. Markörer visar bara kampanjens platser och kopplingar.'],photo:['Bild','Stengården','Bild · Stämning','Bilder kan användas som handouts eller privata SL-referenser. Källa, bildtext och synlighet finns i detaljpanelen.'],note:['Anteckning','Fråga om lyktorna','Anteckning · Privat för SL','Egna lappar får finnas löst på skrivbordet eller fästas vid en scen eller person.'],battle:['Stridskarta','Kajen','Strid · 2 mot 2','Stridskartan öppnas i ett eget fokuserat läge med rutnät, terräng, markörer, initiativ och tärningar.']};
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
function raiseCard(p){document.querySelectorAll('.pin.raised').forEach(x=>x.classList.remove('raised'));p.classList.add('raised')}function openCard(id){if(id==='npc'||id==='scene'){const item=material().find(i=>original[i.id]===id);if(item){showDeskDetail(item);return}}if(id==='photo'){showLightbox('Stengården');return}if(id==='map'){showOverlay('map-view');return}if(id==='battle'){showOverlay('battle-view');return}if(inspect.classList.contains('open')&&activeCard===id){inspect.classList.remove('open');return}activeCard=id;const d=details[id];document.querySelector('#i-type').textContent=d[0].toUpperCase();document.querySelector('#i-title').textContent=d[1];document.querySelector('#i-meta').textContent=d[2];renderFormulaText(document.querySelector('#i-copy'),d[3]);document.querySelector('#i-weapon').hidden=id!=='npc';if(id==='npc')renderFormulaText(document.querySelector('#i-weapon-copy'),'Skada: 2d4+2');inspect.classList.add('open')}
const canvas=document.querySelector('#canvas'),board=document.querySelector('#board'),boardScale=document.querySelector('#boardScale');let zoom=1,baseW=0,baseH=0,dragState=null,skipPinClick=false;const touchPoints=new Map();let pinchState=null,panState=null;
function applyZoom(next){if(!baseW){baseW=Math.max(850,board.clientWidth);baseH=Math.max(760,canvas.clientHeight)}zoom=Math.max(.6,Math.min(1.6,Math.round(next*10)/10));board.style.width=baseW+'px';board.style.height=baseH+'px';board.style.minWidth='0';board.style.transformOrigin='top left';board.style.transform=`scale(${zoom})`;boardScale.style.maxWidth='none';boardScale.style.width=(baseW*zoom)+'px';boardScale.style.height=(baseH*zoom)+'px';document.querySelector('#zoom-level').textContent=Math.round(zoom*100)+'%';updateConnections()}
function distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
function updateConnections(){if(!baseW){baseW=Math.max(850,board.clientWidth);baseH=Math.max(760,board.clientHeight,canvas.clientHeight)}const svg=document.querySelector('#connections');svg.setAttribute('viewBox',`0 0 ${board.clientWidth||baseW} ${board.clientHeight||baseH}`);const br=board.getBoundingClientRect();for(const line of svg.querySelectorAll('line')){const from=document.getElementById('desk-entry-'+line.dataset.from),to=document.getElementById('desk-entry-'+line.dataset.to);if(!from||!to)continue;const a=from.getBoundingClientRect(),b=to.getBoundingClientRect();const ax=(a.left+a.width/2-br.left)/zoom,ay=(a.top+a.height/2-br.top)/zoom,bx=(b.left+b.width/2-br.left)/zoom,by=(b.top+b.height/2-br.top)/zoom,dx=bx-ax,dy=by-ay;const edge=(cx,cy,w,h,dx,dy)=>{if(!dx&&!dy)return [cx,cy];const t=1/Math.max(Math.abs(dx)/(w/2||1),Math.abs(dy)/(h/2||1));return [cx+dx*t,cy+dy*t]};const p1=edge(ax,ay,a.width/zoom,a.height/zoom,dx,dy),p2=edge(bx,by,b.width/zoom,b.height/zoom,-dx,-dy);line.setAttribute('x1',p1[0]);line.setAttribute('y1',p1[1]);line.setAttribute('x2',p2[0]);line.setAttribute('y2',p2[1])}}

document.querySelectorAll('.pin').forEach(p=>{p.addEventListener('pointerdown',e=>{if(e.target.closest('.collapse-control')||e.button>0&&e.pointerType==='mouse')return;const r=p.getBoundingClientRect();dragState={p,id:e.pointerId,startX:e.clientX,startY:e.clientY,offX:e.clientX-r.left,offY:e.clientY-r.top,moved:false};try{p.setPointerCapture(e.pointerId)}catch{}});p.addEventListener('pointermove',e=>{if(!dragState||dragState.id!==e.pointerId)return;const dx=e.clientX-dragState.startX,dy=e.clientY-dragState.startY;if(!dragState.moved&&Math.hypot(dx,dy)<6)return;if(!dragState.moved){dragState.moved=true;dragState.p.classList.add('dragging')}const r=board.getBoundingClientRect();const left=(e.clientX-r.left)/zoom-dragState.offX/zoom;const top=(e.clientY-r.top)/zoom-dragState.offY/zoom;dragState.p.style.left=Math.max(0,left)+'px';dragState.p.style.top=Math.max(0,top)+'px';dragState.p.style.transform='none';updateConnections()});p.addEventListener('pointerup',e=>{if(!dragState||dragState.id!==e.pointerId)return;if(dragState.moved){skipPinClick=true;dragState.p.classList.remove('dragging');raiseCard(dragState.p);setTimeout(()=>skipPinClick=false,0)}dragState=null});p.addEventListener('pointercancel',()=>{if(dragState){dragState.p.classList.remove('dragging');dragState=null}});p.addEventListener('click',e=>{if(skipPinClick){e.preventDefault();e.stopPropagation();return}raiseCard(p);openCard(p.dataset.card)});const c=p.querySelector('.collapse-control');c.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();p.classList.toggle('collapsed');const isCollapsed=p.classList.contains('collapsed');c.setAttribute('aria-pressed',String(isCollapsed));c.setAttribute('aria-label',(isCollapsed?'Fäll ut ':'Fäll ihop ')+details[p.dataset.card][0].toLowerCase());c.textContent=isCollapsed?'▾':'▴';raiseCard(p);updateConnections()});c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();c.click()}})});
canvas.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;touchPoints.set(e.pointerId,{x:e.clientX,y:e.clientY});if(touchPoints.size===2){dragState=null;panState=null;const pts=[...touchPoints.values()];pinchState={distance:distance(pts[0],pts[1]),zoom};e.preventDefault()}else if(touchPoints.size===1&&!e.target.closest('.pin,.desk-pin')){panState={id:e.pointerId,x:e.clientX,y:e.clientY,left:canvas.scrollLeft,top:canvas.scrollTop}}},true);
canvas.addEventListener('pointermove',e=>{if(!touchPoints.has(e.pointerId))return;touchPoints.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pinchState&&touchPoints.size>=2){const pts=[...touchPoints.values()];applyZoom(pinchState.zoom*distance(pts[0],pts[1])/pinchState.distance);e.preventDefault()}else if(panState&&panState.id===e.pointerId){canvas.scrollLeft=panState.left-(e.clientX-panState.x);canvas.scrollTop=panState.top-(e.clientY-panState.y)}},true);
function endTouch(e){touchPoints.delete(e.pointerId);if(touchPoints.size<2)pinchState=null;if(panState&&panState.id===e.pointerId)panState=null}canvas.addEventListener('pointerup',endTouch,true);canvas.addEventListener('pointercancel',endTouch,true);
document.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>applyZoom(zoom+(b.dataset.zoom==='in'?.1:-.1)));canvas.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();applyZoom(zoom+(e.deltaY<0?.1:-.1))}},{passive:false});document.addEventListener('keydown',e=>{if(e.ctrlKey&&(e.key==='+'||e.key==='=')){e.preventDefault();applyZoom(zoom+.1)}else if(e.ctrlKey&&e.key==='-'){e.preventDefault();applyZoom(zoom-.1)}});
document.querySelector('#close').onclick=()=>inspect.classList.remove('open');document.querySelector('#lightbox-info').onclick=()=>{closeOverlay('lightbox');activeCard='photo';const d=details.photo;document.querySelector('#i-type').textContent=d[0].toUpperCase();document.querySelector('#i-title').textContent=d[1];document.querySelector('#i-meta').textContent=d[2];document.querySelector('#i-copy').textContent=d[3];inspect.classList.add('open')};document.querySelector('#card-npc .portrait').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();viewPortrait(campaignDraft.items.find(i=>i.id==='demo-noro')||{name:'Noro den långväga',id:'demo-noro'})});
let currentPage = 'desk';
let editorOrigin=null, restoringNav=true;
let playingScene = null;
function sceneInContext(){
  if(currentPage === 'desk') return deskItem()?.type==='Scen'?deskItem():null;
  if(currentPage === 'campaign' && selected()?.type === 'Scen') return selected();
  return null;
}
function syncMode(){
  const scene = sceneInContext();
  const group = document.querySelector('.mode');
  group.style.display = scene ? '' : 'none';
  const playing = !!scene && scene === playingScene;
  for(const control of group.querySelectorAll('[data-mode]')){
    const active = (control.dataset.mode === 'play') === playing;
    control.classList.toggle('active', active);
    control.setAttribute('aria-pressed', String(active));
  }
  document.querySelector('#workspace').classList.toggle('playing', currentPage === 'desk' && playing);
  const c = campaignDraft;
  document.querySelector('.campaign strong').textContent = c.name;
  const path = [{id:'root',name:c.name}];
  if(currentPage === 'campaign' || currentPage === 'desk'){
    const parts=[];
    for(let i=currentPage==='desk'?deskItem():selected();i;i=c.items.find(parent=>parent.id===i.parent))parts.unshift(i);
    path.push(...parts);
  }
  const bar=document.querySelector('.context');
  bar.querySelectorAll('.crumb,.slash').forEach(node=>node.remove());
  path.forEach((part,index)=>{
    const anchor=bar.querySelector('.context-right');
    if(index){const slash=document.createElement('span');slash.className='slash';slash.textContent='/';bar.insertBefore(slash,anchor)}
    const crumb=button(part.name,()=>{
      if(currentPage==='desk')visitDesk(part.id);
      else openCampaign(c.id,part.id==='root'?null:part.id);
    },'crumb'+(index===path.length-1?' current':''));
    if(index===path.length-1)crumb.setAttribute('aria-current','location');
    bar.insertBefore(crumb,anchor);
  });
}
function setSceneMode(playing){
  const scene = sceneInContext();
  if(!scene)return;
  playingScene = playing ? scene : null;
  if(playing && currentPage!=='desk'){visitDesk(scene.id);return}
  if(currentPage==='campaign')renderEditor();
  syncMode();
  if(currentPage==='desk')renderPlayBar();
}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>setSceneMode(b.dataset.mode==='play'));
document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{showToast(b.dataset.add+' tillagt på skrivbordet')});document.querySelector('#focus').onclick=()=>{document.querySelector('#canvas').scrollTo({top:0,left:0,behavior:'smooth'});showToast('Skrivbordet centrerat')};document.querySelector('#share').onclick=()=>showToast('Fler skrivbordsval');document.querySelector('#open-card').onclick=()=>{inspect.classList.remove('open');if(activeCard==='scene'){openDeskScene()}else{const d=details[activeCard];document.querySelector('#full-title').textContent=d[1];document.querySelector('#full-meta').textContent=d[2];renderFormulaText(document.querySelector('#full-copy'),activeCard==='npc'?d[3]+' Noro bär en flodkniv som gör 2d4+2 skada.':d[3]);showOverlay('full-card')}};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>closeOverlay(b.dataset.close));document.querySelectorAll('.overlay').forEach(o=>o.addEventListener('click',e=>{if(e.target===o)closeOverlay(o.id)}));document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelectorAll('.overlay.show').forEach(o=>closeOverlay(o.id));inspect.classList.remove('open')}});document.querySelectorAll('[data-map-place]').forEach(b=>b.onclick=()=>{closeOverlay('map-view');openCard('place')});document.querySelector('#start-battle').onclick=e=>{document.querySelector('#battle-state').textContent='Strid pågår';e.currentTarget.textContent='Strid pågår';showToast('Stridsläget är öppet')};document.querySelector('#scene-action').onclick=e=>{e.currentTarget.textContent='Scenen pågår';showToast('Scenen aktiv · registrera handlingar uttryckligen')};
new ResizeObserver(()=>{if(zoom===1){baseW=0;baseH=0}updateConnections()}).observe(canvas);requestAnimationFrame(updateConnections);
const pages={desk:document.querySelector('#workspace'),campaigns:document.querySelector('#campaigns-page'),campaign:document.querySelector('#campaign-detail-page'),create:document.querySelector('#create-page'),library:document.querySelector('#library-page')};function showPage(name){currentPage=name;syncMode();Object.entries(pages).forEach(([key,el])=>{if(key==='desk'){el.style.display=name==='desk'?'flex':'none'}else el.classList.toggle('active',key===name)});document.querySelectorAll('[data-page-nav]').forEach(b=>b.classList.toggle('active',b.dataset.pageNav===name||name==='campaign'&&b.dataset.pageNav==='campaigns'));if(name==='desk')requestAnimationFrame(updateConnections);rememberNav()}
document.querySelectorAll('[data-page-nav]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.pageNav==='battle'){showOverlay('battle-view');return}if(b.dataset.pageNav==='desk')deskFromContext();else showPage(b.dataset.pageNav)}));document.querySelectorAll('[data-new-campaign]').forEach(b=>b.onclick=()=>showOverlay('new-campaign-view'));
const el = id => document.getElementById(id);
const newId = () => 'item-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const sample = {id:'existing',name:'Skymningslanden',description:'En egen värld längs Flodvägen.',selected:'portar',items:[
  ['flod','Akt','Flodvägen'],['portar','Äventyr','Genljudets portar','flod','En ton från den gamla stenporten drar gruppen mot floden.'],
  ['port','Scen','Portarna sjunger','portar','Stengården · Aktiv scen'],['vass','Scen','Spåren i vassen','portar','Flodstranden'],['val','Scen','Val vid norra porten','portar','Norrporten'],
  ['lyktor','Äventyr','Lyktorna vid åsen','flod'],['sten','Akt','Stenriket']
].map(([id,type,name,parent=null,note=''])=>({id,type,name,parent,note}))};
let campaigns=[sample];
const storageKey='avbord-ui-campaigns-v2';
try {
  const saved=JSON.parse(localStorage.getItem(storageKey));
  if(Array.isArray(saved)) campaigns=saved;
  else {
    const old=JSON.parse(localStorage.getItem('avbord-ui-demo-campaign'));
    if(old?.name) campaigns.push({...old,id:newId(),items:(old.items||[]).map(item=>({...item,id:newId(),parent:null}))});
  }
} catch {}
let campaignDraft=campaigns[0];
function saveCampaign(){try{localStorage.setItem(storageKey,JSON.stringify(campaigns))}catch{}}
function button(label,action,style='secondary'){
  const b=document.createElement('button');b.type='button';b.className=style;b.textContent=label;b.onclick=action;return b;
}
function campaignTiles(){
  const list=el('campaign-list'),createTile=list.querySelector('.new-campaign-tile');
  list.querySelectorAll('.campaign-tile,.campaign-empty').forEach(tile=>tile.remove());
  if(!campaigns.length){const empty=document.createElement('p');empty.className='campaign-empty';empty.textContent='Inga kampanjer ännu. Skapa en ny för att börja.';list.insertBefore(empty,createTile)}
  for(const c of campaigns){
    const tile=document.createElement('article');tile.className='campaign-tile created-campaign';
    tile.innerHTML='<div class="tile-art river-art"><span></span></div><div class="tile-content"><h2></h2><p></p><div class="tile-footer"></div></div>';
    tile.querySelector('.tile-art span').textContent=c.id==='existing'?'EXEMPELKAMPANJ':'EGEN KAMPANJ';
    tile.querySelector('h2').textContent=c.name;tile.querySelector('p').textContent=c.description;
    tile.querySelector('.tile-footer').append(button('Öppna kampanj',()=>openCampaign(c.id)));
    list.insertBefore(tile,createTile);
  }
}
function deleteCampaign(id){
  const campaign=campaigns.find(c=>c.id===id);if(!campaign)return;
  if(!confirm(`Radera kampanjen ”${campaign.name}” och allt innehåll i den? Det går inte att ångra.`))return;
  campaigns=campaigns.filter(c=>c.id!==id);saveCampaign();
  if(campaignDraft?.id===id){campaignDraft=campaigns[0]||null;editorOrigin=null;playingScene=null;try{if(localStorage.getItem('avbord-last-desk-campaign')===id)localStorage.removeItem('avbord-last-desk-campaign')}catch{}}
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
  if(removed.has(deskId)){deskId='root';try{localStorage.removeItem('avbord-last-desk-campaign')}catch{}}
  if(editorOrigin&&removed.has(editorOrigin.desk))editorOrigin=null;
  playingScene=null;campaignDraft.selected=null;saveCampaign();renderEditor();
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
function parentFor(type){
  let item=selected();
  const target=type==='Scen'?'Äventyr':type==='Äventyr'?'Akt':null;
  while(item && target){if(item.type===target)return item.id;item=campaignDraft.items.find(i=>i.id===item.parent)}
  return null;
}
function addItem(type,name,note=''){
  const parent=parentFor(type);
  if(!name){
    const siblings=campaignDraft.items.filter(i=>i.parent===parent && i.type===type);
    let n=siblings.length+1;
    while(siblings.some(i=>i.name===type+' '+n)) n++;
    name=type+' '+n;
  }
  const item={id:newId(),type,name,note,parent};
  campaignDraft.items.push(item);selectItem(item.id);showPage('campaign');
}
const npcGroups = [
  ['Identitet', [['ancestry','Art / folkslag'],['profession','Yrke eller funktion'],['tags','Egenskaper för rollförslag (kommaseparerade)']]],
  ['Att läsa upp', [['appearance','Utseende och klädsel']]],
  ['Vid spelbordet', [['voice','Röst'],['manner','Manér'],['line','Öppningsreplik'],['goal','Vill just nu'],['pressure','Reaktion under press']]],
  ['För spelledaren', [['secret','Hemlighet'],['notes','Egna anteckningar']]]
];
const traits=[['knows','Vet något'],['recruit','Kan rekryteras']];
function hasTrait(person,key){return person.cardTraits?.[key]??(person.id==='demo-noro')}
function planning(item){
  const scene=sceneData(item),demo=campaignDraft.id==='existing'&&item.id==='port';
  return {minutes:scene.minutes??(demo?12:''),paths:scene.paths??(demo?'Följ Noro till färjan\nUndersök stenporten\nLyssna från kajen':'')};
}
function badgeRow(entry){
  const labels=[];
  if(entry.type==='Person')traits.forEach(([key,label])=>{if(hasTrait(entry,key))labels.push(label)});
  if(entry.type==='Scen'){
    const {minutes,paths}=planning(entry),count=paths.split('\n').filter(s=>s.trim()).length;
    if(minutes)labels.push('Ca '+minutes+' min');
    if(count)labels.push(count+(count===1?' möjlig väg':' möjliga vägar'));
  }
  if(entry.id==='demo-place')labels.push(...Array.from(document.querySelectorAll('#card-place .tag'),tag=>tag.textContent));
  if(entry.id==='demo-note')labels.push('Privat för SL');
  if(['Akt','Äventyr'].includes(entry.type)){
    const act=entry.type==='Akt',count=campaignDraft.items.filter(i=>i.parent===entry.id&&i.type===(act?'Äventyr':'Scen')).length;
    labels.push(count+' '+(act?'äventyr':count===1?'scen':'scener'));
  }
  const row=document.createElement('div');row.className='tags';
  for(const label of labels){const tag=document.createElement('span');tag.className='tag green';tag.textContent=label;row.append(tag)}
  return row;
}
function portraitBox(person){
  const box=button('',()=>viewPortrait(person),'person-image');
  box.setAttribute('aria-label','Visa porträtt för '+person.name);
  if(person.portrait){
    const img=document.createElement('img');img.src=person.portrait;img.alt='';box.append(img);
  }else if(person.id==='demo-noro'){box.classList.add('portrait')}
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
function npcCardOptions(host,person,onChange){
  const box=document.createElement('details'),head=document.createElement('summary');head.textContent='Porträtt och markeringar';box.open=true;box.append(head);
  for(const [key,title] of traits){
    const label=document.createElement('label'),check=document.createElement('input');label.className='trait-check';
    check.type='checkbox';check.checked=hasTrait(person,key);
    check.onchange=()=>{(person.cardTraits??={})[key]=check.checked;onChange()};
    label.append(check,title);box.append(label);
  }
  const label=document.createElement('label'),file=document.createElement('input');label.textContent='Porträtt';file.type='file';file.accept='image/*';
  const status=document.createElement('small');
  file.onchange=async()=>{
    if(!file.files[0])return;
    try{
      const bitmap=await createImageBitmap(file.files[0]),scale=Math.min(1,420/Math.max(bitmap.width,bitmap.height));
      const c=document.createElement('canvas');c.width=Math.max(1,Math.round(bitmap.width*scale));c.height=Math.max(1,Math.round(bitmap.height*scale));
      c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height);bitmap.close();
      person.portrait=c.toDataURL('image/jpeg',.78);onChange();status.textContent='Porträtt tillagt';
    }catch{status.textContent='Bilden kunde inte läsas.'}
  };
  label.append(file,status);box.append(label);host.append(box);
}
function detailText(host,label,value){
  if(!value)return;
  const h=document.createElement('h4'),p=document.createElement('p');h.textContent=label;renderFormulaText(p,String(value));p.style.whiteSpace='pre-line';host.append(h,p);
}
function cardDetail(host,entry){
  host.append(badgeRow(entry));
  if(entry.type==='Äventyrsbakgrund'){
    for(const [index,paragraph] of backgroundParagraphs(entry).entries())detailText(host,index===0?'Äventyrsöversikt':'Bakgrund',paragraph);
  }
  if(entry.type==='Person'){
    host.append(portraitBox(entry));
    for(const [,fields] of npcGroups)for(const [key,label] of fields){
      const value=key==='tags'?entry.tags?.join(', '):entry[key]??(key==='notes'?entry.note:'');
      detailText(host,label,value);
    }
    if(entry.id==='demo-noro')detailText(host,'Flodkniv','Skada: 2d4+2');
  }
  if(entry.type==='Scen'){
    const scene=sceneData(entry);
    detailText(host,'Vad står på spel?',scene.stakes);
    detailText(host,'Möjliga vägar',planning(entry).paths);
    detailText(host,'Spelledaranteckning',scene.notes);
    detailText(host,'Vad hände i spel?',scene.outcome);
    for(const id of scene.links){
      const linked=campaignDraft.items.find(i=>i.id===id);
      if(linked)host.append(button(linked.type+' · '+linked.name,()=>showDeskDetail(linked)));
    }
    for(const [key,label,view] of sceneMedia)if(scene.media.includes(key))host.append(button(label,view));
  }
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
}
function createPerson(after){
  const person={id:newId(),type:'Person',parent:null,name:'',tags:[],notes:'',archived:false,memories:[],reactions:[]};
  const dialog=document.createElement('dialog');dialog.className='material-pocket npc-profile';
  const form=document.createElement('div'),heading=document.createElement('h2'),label=document.createElement('label'),name=document.createElement('input');
  heading.textContent='Skapa person';label.textContent='Namn';name.required=true;name.maxLength=140;label.append(name);form.append(heading,label);
  npcFields(form,person,()=>{});
  function save(){
    person.name=name.value.trim();
    name.setCustomValidity(person.name?'':'Skriv ett namn.');if(!name.reportValidity())return;
    campaignDraft.items.push(person);saveCampaign();dialog.close();after(person);
  }
  name.oninput=()=>name.setCustomValidity('');
  name.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();save()}};
  form.append(button('Skapa person',save,'primary'),button('Avbryt',()=>dialog.close()));
  dialog.append(form);document.body.append(dialog);dialog.onclose=()=>dialog.remove();dialog.showModal();name.focus();
}
function requestItem(type){
  if(type==='Person'){createPerson(person=>{selectItem(person.id);showPage('campaign')});return}
  if(type==='Äventyr'||type==='Scen')addItem(type);
  else openStructureForm(type);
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
const sceneMedia = [
  ['bild','Stämningsbild · Stengården',()=>showLightbox('Stengården')],
  ['karta','Karta · Flodvägen',()=>showOverlay('map-view')],
  ['strid','Stridskarta · Kajen',()=>showOverlay('battle-view')]
];
function sceneData(item){
  if(item.scene){
    const layout=campaignDraft.layouts?.[item.id];
    const extras=layout?.extra?.filter(id=>sceneMedia.some(([key])=>id==='media-'+key))||[];
    if(extras.length){
      item.scene.media=[...new Set([...item.scene.media,...extras.map(id=>id.slice(6))])];
      layout.extra=layout.extra.filter(id=>!extras.includes(id));saveCampaign();
    }
    return item.scene;
  }
  const demo=campaignDraft.id==='existing' && item.id==='port';
  const scene=item.scene={opening:item.note||'',stakes:'',notes:'',outcome:'',links:[],media:[]};
  if(demo){
    if(!item.note || item.note==='Stengården · Aktiv scen')
      scene.opening='En låg ton stiger ur vattnet. Noro avbryter sig mitt i en mening och nynnar nästa ton innan den hörs.';
    scene.stakes='Färjan håller på att lägga ut. Noro tänker följa med.';
    scene.notes='Noro lärde sig melodin av den förra färjkarlen. Från kajen hörs ett svar från andra stranden.';
    for(const [id,type,name] of [['demo-place','Plats','Stengården'],['demo-noro','Person','Noro den långväga']]){
      if(!campaignDraft.items.some(i=>i.id===id))campaignDraft.items.push({id,type,name,parent:null,note:''});
      scene.links.push(id);
    }
    scene.media=['bild'];
  }
  saveCampaign();
  return scene;
}
function renderScene(panel,item,parent){
  const playing = playingScene === item;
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
  function read(label,value){
    if(!value)return;
    const heading=document.createElement('h3'),copy=document.createElement('p');
    heading.textContent=label;copy.textContent=value;body.append(heading,copy);
  }
  if(playing){
    read('När scenen börjar',scene.opening);
    read('Vad står på spel?',scene.stakes);read('Möjliga vägar',planning(item).paths);
    field('outcome','Vad hände i spel?',body);
    if(scene.notes){const copy=document.createElement('p');copy.textContent=scene.notes;fold('Spelledaranteckning').append(copy)}
  }else{
    field('opening','Vad händer när scenen börjar?',body);if(scene.generatedSupport){const support=fold('Generatorns spelledarstöd');for(const [label,key] of [['Uppläsning','read'],['Ledtråd','clue'],['Att spela på','challenge']]){if(!scene.generatedSupport[key])continue;const heading=document.createElement('h3'),copy=document.createElement('p');heading.textContent=label;copy.textContent=scene.generatedSupport[key];support.append(heading,copy)}}
    const plan=planning(item),extras=fold('Speltid och möjliga vägar',!!(plan.minutes||plan.paths));
    const timeLabel=document.createElement('label'),time=document.createElement('input');
    timeLabel.textContent='Uppskattad speltid (minuter)';time.type='number';time.min=1;time.value=plan.minutes;
    time.oninput=()=>{scene.minutes=time.valueAsNumber>0?Math.round(time.valueAsNumber):'';saveCampaign()};
    timeLabel.append(time);extras.append(timeLabel);scene.paths=plan.paths;
    field('paths','Möjliga vägar · en per rad',extras);
    field('stakes','Vad står på spel?',fold('Insatser',!!scene.stakes));
    field('notes','Privat anteckning',fold('Spelledaranteckning'));
  }
  const links=document.createElement('div');links.className='scene-links';body.append(links);
  function drawLinks(){
    links.replaceChildren();
    for(const id of scene.links){
      const linked=campaignDraft.items.find(i=>i.id===id);
      if(!linked)continue;
      links.append(button(linked.type+' · '+linked.name,()=>selectItem(id)));
      if(!playing){
        const unlink=button('×',()=>{scene.links=scene.links.filter(x=>x!==id);saveCampaign();drawLinks();renderChoices()});
        unlink.setAttribute('aria-label','Ta bort koppling till '+linked.name);links.append(unlink);
      }
    }
  }
  const choices=document.createElement('div');choices.className='scene-links';body.append(choices);
  function renderChoices(){
    choices.replaceChildren();if(playing)return;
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
        choices.replaceChildren();
        const input=document.createElement('input');input.placeholder='Namn på '+type.toLowerCase();input.setAttribute('aria-label',input.placeholder);
        function create(){
          if(!input.value.trim()){input.focus();return}
          const entry={id:newId(),type,name:input.value.trim(),note:'',parent:null};
          campaignDraft.items.push(entry);scene.links.push(entry.id);saveCampaign();renderEditor();
        }
        input.onkeydown=e=>{if(e.key==='Enter')create();if(e.key==='Escape')renderChoices()};
        choices.append(input,button('Skapa och koppla',create),button('Avbryt',renderChoices));input.focus();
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
    for(const [key,name,view] of sceneMedia){
      if(scene.media.includes(key))linkedMedia.append(button(name,view));
    }
  }
  showLinkedMedia();
  if(!playing){
    const box=fold('Välj bilder och kartor');
    for(const [key,name] of sceneMedia){
      const label=document.createElement('label'),check=document.createElement('input');
      check.type='checkbox';check.checked=scene.media.includes(key);
      check.onchange=()=>{
        scene.media=scene.media.filter(x=>x!==key);
        if(check.checked)scene.media.push(key);
        saveCampaign();showLinkedMedia();
      };
      label.append(check,' '+name);box.append(label);
    }
  }
  const actions=document.createElement('div');actions.className='scene-links';body.append(actions);
  actions.append(button(playing?'Till förberedelser':'Spela scen',()=>setSceneMode(!playing),'primary'),button('Öppna skrivbordet',()=>visitDesk(item.id)));
  if(!playing && parent?.type==='Äventyr')actions.append(button('＋ Nästa scen',()=>requestItem('Scen')));
  if(!playing)actions.append(button('Radera scen',()=>deleteItem(item.id),'danger'));
}
function openDeskScene(){
  const scene=deskItem();if(scene)editFromDesk(scene)
}
function renderEditor(){
  syncMode();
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
      if(!cancel && input.value.trim())item.name=input.value.trim();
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
  if(item.type==='Äventyr')actions.append(button('＋ Lägg till scen',()=>requestItem('Scen'),'primary'));
  if(item.type==='Akt')actions.append(button('＋ Lägg till äventyr',()=>requestItem('Äventyr'),'primary'));
  if(['Akt','Äventyr'].includes(item.type))actions.append(button('Radera '+item.type.toLowerCase(),()=>deleteItem(item.id),'danger'));

  const note=document.createElement('textarea');note.placeholder='Lägg till en anteckning…';note.setAttribute('aria-label','Anteckning');note.value=item.note||'';
  note.oninput=()=>{item.note=note.value;saveCampaign()};panel.append(note);
  const children=campaignDraft.items.filter(i=>i.parent===item.id);
  if(children.length){
    const heading=document.createElement('h3');heading.textContent=item.type==='Äventyr'?'Scener':'Innehåll';panel.append(heading);
    children.forEach(i=>panel.append(rowFor(i)));
  }
  if(['Akt','Äventyr'].includes(item.type))panel.append(button('Öppna skrivbordet',()=>visitDesk(item.id)));
  appendCampaignDelete(panel);

}
campaignTiles();
bindLocalEditor('new-campaign-form', 'campaign-name', form => {
  campaignDraft = {
    name: form.querySelector('#campaign-name').value.trim(),
    description: form.querySelector('#campaign-desc').value.trim(),
    items: []
  };
  campaignDraft.id=newId();
  campaigns.push(campaignDraft);saveCampaign();campaignTiles();openCampaign(campaignDraft.id);
  closeOverlay('new-campaign-view');
  form.reset();
});

function bindLocalEditor(formId, nameId, save){
  const form = document.getElementById(formId);
  const name = document.getElementById(nameId);
  function commit(){
    name.setCustomValidity(name.value.trim() ? '' : 'Skriv ett namn.');
    if (form.reportValidity()) save(form);
  }
  name.addEventListener('input', () => name.setCustomValidity(''));
  form.querySelector('[data-save-form]').addEventListener('click', commit);
  name.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      commit();
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    commit();
  });
}

function openStructureForm(type){el('structure-form').reset();document.querySelector('#structure-form-type').textContent='EGET '+type.toUpperCase();document.querySelector('#structure-form-title').textContent=type==='Akt'?'Lägg till en akt':type==='Äventyr'?'Skriv ett eget äventyr':type==='Scen'?'Skriv en egen scen':'Skapa '+type.toLowerCase();document.querySelector('#structure-name').placeholder=type==='Akt'?'Till exempel: Norr om floden':'Ge det ett namn';document.querySelector('#structure-form').dataset.type=type;showOverlay('structure-form-view')}
document.querySelectorAll('[data-new-structure]').forEach(b=>b.onclick=()=>requestItem(b.dataset.newStructure));
el('structure-add').onchange=e=>{const type=e.target.value;e.target.value='';if(type)requestItem(type)};
bindLocalEditor('structure-form','structure-name',form=>{
  addItem(form.dataset.type,el('structure-name').value.trim(),el('structure-copy').value.trim());
  closeOverlay('structure-form-view');form.reset();
});
document.querySelectorAll('[data-open-scene]').forEach(b=>b.onclick=()=>showOverlay('scene-view'));document.querySelector('#import-asset').onclick=()=>showToast('Lägg till bild, karta eller eget material');document.querySelectorAll('[data-open-image]').forEach(b=>b.onclick=()=>showLightbox('Stengården'));document.querySelectorAll('[data-open-map]').forEach(b=>b.onclick=()=>showOverlay('map-view'));document.querySelectorAll('[data-open-battle]').forEach(b=>b.onclick=()=>showOverlay('battle-view'));document.querySelector('#open-generators').onclick=()=>showToast('Generatorer öppnas som valfria verktyg');

const root=document.documentElement,themeKey='avbord-ui-theme',accentKey='avbord-ui-accent';function applyAccent(color){root.style.setProperty('--green',color);root.style.setProperty('--green2',color+'24')}
function setTheme(theme,save=true){root.dataset.theme=theme;root.style.removeProperty('--green');root.style.removeProperty('--green2');document.querySelectorAll('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeChoice===theme)));const picker=document.querySelector('#custom-accent');if(picker)picker.value=getComputedStyle(root).getPropertyValue('--green').trim();if(save){try{localStorage.setItem(themeKey,theme);localStorage.removeItem(accentKey)}catch{}}}
try{setTheme(localStorage.getItem(themeKey)||'default',false);const savedAccent=localStorage.getItem(accentKey);if(savedAccent){document.querySelector('#custom-accent').value=savedAccent;applyAccent(savedAccent);document.querySelectorAll('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed','false'))}}catch{setTheme('high-fantasy',false)}
document.querySelector('#appearance-open').onclick=()=>showOverlay('appearance-view');document.querySelectorAll('[data-theme-choice]').forEach(b=>b.onclick=()=>setTheme(b.dataset.themeChoice));document.querySelector('#custom-accent').addEventListener('input',e=>{applyAccent(e.target.value);document.querySelectorAll('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed','false'));try{localStorage.setItem(accentKey,e.target.value)}catch{}});document.querySelector('#reset-theme').onclick=()=>{try{localStorage.removeItem(themeKey);localStorage.removeItem(accentKey)}catch{}root.style.removeProperty('--green');root.style.removeProperty('--green2');document.querySelector('#custom-accent').value='#415c49';setTheme('default',false)};

let deskId = 'port';
const staticPins = [...board.querySelectorAll('.pin')];
const original = {port:'scene','demo-place':'place','demo-noro':'npc','media-bild':'photo','media-karta':'map','media-strid':'battle','demo-note':'note'};
const mediaCards = sceneMedia.map(([key,name,view],index)=>({id:'media-'+key,name,type:['Bild','Karta','Stridskarta'][index],view}));
const demoNote = {id:'demo-note',type:'Anteckning',name:'Fråga om lyktorna',note:'Om de frågar Noro: håll tillbaka namnet tills någon visar sig vilja hjälpa.'};
const pocket = document.createElement('dialog');
pocket.className='material-pocket';
document.body.append(pocket);
const contextActions = document.createElement('div');
contextActions.className='desk-nav';
document.querySelector('.board-wrap').append(contextActions);
const deskPanel=document.createElement('aside');
deskPanel.className='inspect desk-detail';
el('workspace').append(deskPanel);
const deskItem=()=>campaignDraft.items.find(i=>i.id===deskId);
function layout(){
  const layouts=campaignDraft.layouts??={};
  return layouts[deskId]??={hidden:[],extra:[],positions:{},folds:{}};
}
function catalog(){
  return [...campaignDraft.items,...mediaCards,...(campaignDraft.id==='existing'?[demoNote]:[])];
}
function material(){
  const owner=deskItem(),all=catalog();
  let ids=[];
  if(owner?.type==='Scen'){
    const data=sceneData(owner);
    ids=[owner.id,...data.links,...data.media.map(key=>'media-'+key)];
    if(owner.id==='port')ids.push('demo-note','media-karta','media-strid');
  }else if(owner?.type==='Äventyr')ids=all.filter(i=>i.parent===owner.id&&i.type==='Scen').map(i=>i.id);
  else{
    const adventures=all.filter(i=>i.type==='Äventyr'&&(!owner||i.parent===owner.id));
    ids=adventures.flatMap(adventure=>[adventure.id,...(!owner?[all.find(i=>i.type==='Äventyrsbakgrund'&&i.adventureId===adventure.id)?.id].filter(Boolean):[])]);
  }
  return [...new Set([...ids,...layout().extra])].map(id=>catalog().find(i=>i.id===id)).filter(Boolean);
}
function visitDesk(id){
  if(!campaignDraft){showPage('campaigns');return}
  const item=campaignDraft.items.find(i=>i.id===id);
  deskId=item&&['Akt','Äventyr','Scen'].includes(item.type)?id:'root';
  try{localStorage.setItem('avbord-last-desk-campaign',campaignDraft.id)}catch{}
  campaignDraft.lastDesk=deskId;saveCampaign();
  showPage('desk');drawDesk();
}
function editFromDesk(entry){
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
function place(entry){
  const state=layout(),owner=deskItem();
  state.hidden=state.hidden.filter(id=>id!==entry.id);
  const media=mediaCards.find(card=>card.id===entry.id);
  if(owner?.type==='Scen' && media){
    const keys=sceneData(owner).media, key=media.id.slice(6);
    if(!keys.includes(key))keys.push(key);
    state.extra=state.extra.filter(id=>id!==media.id);
  }else if(!material().some(i=>i.id===entry.id)){
    if(owner?.type==='Scen' && ['Person','Plats'].includes(entry.type))sceneData(owner).links.push(entry.id);
    else state.extra.push(entry.id);
  }
  saveCampaign();pocket.close();drawDesk();
}
function addOnDesk(type,name){
  const owner=deskItem();
  const parent=(type==='Scen'&&owner?.type==='Äventyr'||type==='Äventyr'&&owner?.type==='Akt')?owner.id:null;
  const entry={id:newId(),type,name:name||type+' '+(campaignDraft.items.filter(i=>i.type===type&&i.parent===parent).length+1),note:'',parent};
  campaignDraft.items.push(entry);place(entry);
  showDeskDetail(entry);
}
function openPocket(type){
  pocket.replaceChildren();
  const header=document.createElement('header'),h=document.createElement('h2');
  h.textContent=type;header.append(h,button('Stäng',()=>pocket.close()));pocket.append(header);
  const local=material(),available=catalog().filter(i=>i.type===type);
  function section(title,entries,restore){
    if(!entries.length)return;
    const label=document.createElement('h3');label.textContent=title;pocket.append(label);
    entries.forEach(i=>pocket.append(button(i.name+(restore?'　＋':'　−'),()=>restore?place(i):(stow(i),openPocket(type)),'pocket-row')));
  }
  const visible=i=>!layout().hidden.includes(i.id);
  section('Undanlagda',local.filter(i=>i.type===type&&!visible(i)),true);
  section('På skrivbordet',local.filter(i=>i.type===type&&visible(i)),false);
  section('Hämta material',available.filter(i=>!local.some(j=>j.id===i.id)),true);
  if(!mediaCards.some(i=>i.type===type)){
    const create=button('＋ Skapa '+type.toLowerCase(),()=>{
      if(type==='Person'){createPerson(person=>{place(person);showDeskDetail(person)});return}
      if(['Äventyr','Scen'].includes(type)){addOnDesk(type);return}
      const input=document.createElement('input');input.placeholder='Namn';input.setAttribute('aria-label','Namn');
      const save=()=>{if(input.value.trim())addOnDesk(type,input.value.trim());else input.focus()};
      create.replaceWith(input,button('Lägg fram',save));input.focus();input.onkeydown=e=>{if(e.key==='Enter')save()};
    });pocket.append(create);
  }
  if(!pocket.open)pocket.showModal();
}
function backgroundParagraphs(entry){
  const parts=entry.background?.parts??[];
  const groups=entry.background?.format==='protector'?[[0],[1],[2,3],[4]]:parts.map((_,index)=>[index]);
  return groups.map(group=>group.map(index=>parts[index]?.text).filter(Boolean).join(' ')).filter(Boolean);
}
function deskSummary(entry){
  if(entry.type==='Äventyrsbakgrund')return backgroundParagraphs(entry)[0]||'';
  if(entry.type!=='Person'){
    if(entry.note || entry.scene?.opening)return entry.scene?.opening||entry.note;
    if(entry.id==='demo-place')return document.querySelector('#card-place p').textContent;
    return '';
  }
  const identity=[entry.ancestry,entry.profession].filter(Boolean).join(' · ');
  const description=[entry.appearance,entry.line,entry.voice,entry.manner,entry.goal,entry.pressure].find(Boolean);
  const tags=entry.tags?.join(', ');
  const text=[identity,description,tags].filter(Boolean).join(' — ');
  if(text)return text;
  if(entry.id==='demo-noro')return 'Budbärare · Har sett lyktor röra sig uppströms efter mörkrets inbrott.';
  if(entry.notes||entry.note||entry.secret)return 'Spelledaranteckningar finns på personkortet.';
  return 'Personuppgifter saknas. Öppna kortet för att fylla i dem.';
}
function showDeskDetail(entry){
  inspect.classList.remove('open');
  if(deskPanel.classList.contains('open')&&deskPanel.dataset.item===entry.id){deskPanel.classList.remove('open');return}
  deskPanel.dataset.item=entry.id;deskPanel.replaceChildren();deskPanel.classList.add('open');
  const header=document.createElement('div');header.className='inspect-head';
  header.append(entry.type,button('×',()=>deskPanel.classList.remove('open'),'close'));
  const name=document.createElement('h2');name.textContent=entry.type==='Äventyrsbakgrund'?entry.background?.title||entry.name:entry.name;
  const copy=document.createElement('p');copy.textContent=deskSummary(entry);
  const parent=campaignDraft.items.find(i=>i.id===entry.parent);
  if(parent)header.firstChild.textContent=entry.type+' · '+parent.name;
  deskPanel.append(header,name,copy);cardDetail(deskPanel,entry);
  if(entry.id!==deskId && ['Äventyr','Scen','Akt'].includes(entry.type)){
    deskPanel.append(button('Öppna '+entry.type.toLowerCase(),()=>visitDesk(entry.id),'primary'));
  }
  if(entry.type==='Äventyrsbakgrund'){
    const opening=campaignDraft.items.find(i=>i.id===entry.openingSceneId);
    if(opening)deskPanel.append(button('Öppna öppningsscen',()=>visitDesk(opening.id),'primary'));
  }
  if(campaignDraft.items.includes(entry)&&entry.type!=='Äventyrsbakgrund')deskPanel.append(button('Redigera '+entry.type.toLowerCase(),()=>editFromDesk(entry)));
  if(entry.type!=='Äventyrsbakgrund')deskPanel.append(button('Lägg undan',()=>stow(entry)));
}
function customPin(entry,index){
  const p=document.createElement('div');p.className='desk-pin';p.dataset.entry=entry.id;p.dataset.kind=entry.type;p.dataset.slot=index;p.id='desk-entry-'+entry.id;
  if(entry.type==='Äventyrsbakgrund')p.classList.add('adventure-background-card');
  const group=campaignDraft.items.find(i=>i.id===entry.parent);
  const label=document.createElement('small');label.textContent=entry.type==='Äventyrsbakgrund'?['Äventyrsbakgrund',entry.background?.realm].filter(Boolean).join(' · '):[entry.type,group?.name].filter(Boolean).join(' · ');
  const pick=button(entry.type==='Äventyrsbakgrund'?entry.background?.title||entry.name:entry.name,()=>entry.view?entry.view():showDeskDetail(entry),'desk-pick');
  const summary=document.createElement('p');summary.textContent=(deskSummary(entry)).slice(0,125);
  const fold=button(layout().folds[entry.id]?'▾':'▴',()=>{layout().folds[entry.id]=!layout().folds[entry.id];saveCampaign();drawDesk()},'desk-fold');
  fold.classList.add('fold-toggle');fold.title=layout().folds[entry.id]?'Fäll ut kortet':'Fäll ihop kortet';fold.setAttribute('aria-label',fold.title);fold.setAttribute('aria-expanded',String(!layout().folds[entry.id]));const put=button('×',()=>stow(entry),'desk-fold desk-close');put.title='Stäng kortet på skrivbordet';put.setAttribute('aria-label','Lägg undan '+entry.name);if(entry.type==='Äventyrsbakgrund')put.hidden=true;
  const head=document.createElement('div');head.className='desk-header';
  if(['Akt','Äventyr'].includes(entry.type))p.classList.add('desk-folder');
  if(layout().folds[entry.id]){
    p.classList.add('desk-compact');
    label.textContent=entry.type;
    const caption=document.createElement('div');caption.className='compact-caption';caption.append(label,pick);
    head.append(caption,fold,put);p.append(head);
  }else{
    const symbol={Scen:'◉',Plats:'⌂',Anteckning:'✎'}[entry.type];
    if(symbol){
      const icon=document.createElement('span');icon.className='desk-symbol';icon.textContent=symbol;
      icon.setAttribute('aria-hidden','true');head.append(icon);
    }
    head.append(label,fold,put);p.append(head,pick);
    const artSelector={'media-bild':'#card-photo .photo','media-karta':'#card-map .map','media-strid':'#card-battle .battle'}[entry.id];
    if(artSelector){
      const art=document.querySelector(artSelector).cloneNode(true);
      art.setAttribute('aria-hidden','true');
      const caption=document.createElement('span');caption.className='media-caption';caption.textContent=entry.name;
      pick.classList.add('media-pick');pick.replaceChildren(art,caption);
    }
  }
  if(!layout().folds[entry.id]){
    if(entry.type==='Person')p.insertBefore(portraitBox(entry),pick);
    if(summary.textContent&&entry.type!=='Äventyrsbakgrund')p.append(summary);
    if(entry.type==='Scen'&&entry.scene?.stakes){
      const stakes=document.createElement('p');stakes.className='desk-stakes';stakes.textContent=entry.scene.stakes;p.append(stakes);
    }
    p.append(badgeRow(entry));
    if(entry.type==='Äventyrsbakgrund'){
      const paragraphs=backgroundParagraphs(entry),lead=document.createElement('p');lead.className='background-lead';lead.textContent=paragraphs.shift()||'';
      const top=document.createElement('div');top.className='background-top';top.append(pick,lead);
      const content=document.createElement('div');content.className='background-columns';
      for(const text of paragraphs){const column=document.createElement('p');column.textContent=text;content.append(column)}
      const opening=campaignDraft.items.find(i=>i.id===entry.openingSceneId);
      p.append(top,content);
      if(opening){const open=button('Öppna öppningsscen',()=>visitDesk(opening.id),'primary');open.classList.add('background-open');p.append(open)}
    }
  }
  const pos=layout().positions[entry.id]||[30+(index%3)*255,140+Math.floor(index/3)*165];
  Object.assign(p.style,{left:pos[0]+'px',top:pos[1]+'px'});
  let drag=null,moved=false;
  p.onpointerdown=e=>{
    if(e.button!==0||pinchState||e.target.closest('button'))return;
    p.style.zIndex=String(++deskStack);moved=false;drag=[e.clientX,e.clientY,p.offsetLeft,p.offsetTop];
  };
  p.onpointermove=e=>{
    if(pinchState){drag=null;moved=true;return}
    if(!drag||(!moved&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6))return;
    moved=true;p.setPointerCapture(e.pointerId);
    p.style.left=Math.max(0,drag[2]+(e.clientX-drag[0])/zoom)+'px';p.style.top=Math.max(0,drag[3]+(e.clientY-drag[1])/zoom)+'px';updateConnections();
  };
  p.onpointerup=p.onpointercancel=()=>{if(moved&&drag){layout().positions[entry.id]=[p.offsetLeft,p.offsetTop];saveCampaign()}drag=null};
  p.addEventListener('click',e=>{if(moved){moved=false;e.stopImmediatePropagation()}else if(!e.target.closest('button'))pick.click()},true);
  board.append(p);
}
let deskStack=25;
function renderPlayBar(){
  const bar=document.querySelector('.scene-banner'), owner=deskItem();
  bar.replaceChildren();
  bar.hidden=!owner || owner.type!=='Scen' || owner!==playingScene;
  if(bar.hidden)return;
  const title=document.createElement('strong');title.textContent=owner.name;
  bar.append(title,button('Anteckna utfall',()=>openPlayTool(owner,false),'mini'),
    button('Byt scen',()=>openPlayTool(owner,true),'mini'));
}
function openPlayTool(owner,switching){
  const dialog=document.createElement('dialog'),heading=document.createElement('h2');
  dialog.className='material-pocket play-tool';
  heading.textContent=switching?'Byt scen':'Vad hände i spel?';
  dialog.append(heading);
  if(switching){
    const selectScene=scene=>{
      playingScene=scene;dialog.close();visitDesk(scene.id);
    };
    for(const scene of campaignDraft.items.filter(i=>i.type==='Scen'&&i.parent===owner.parent && i!==owner)){
      dialog.append(button(scene.name,()=>selectScene(scene),'pocket-row'));
    }
    dialog.append(button('＋ Ny scen',()=>{
      const names=new Set(campaignDraft.items.filter(i=>i.type==='Scen' && i.parent===owner.parent).map(i=>i.name));
      let n=names.size+1;while(names.has('Scen '+n))n++;
      const scene={id:newId(),parent:owner.parent,type:'Scen',name:'Scen '+n,note:''};
      campaignDraft.items.push(scene);selectScene(scene);
    }));
  }else{
    const data=sceneData(owner),input=document.createElement('textarea');
    input.value=data.outcome||'';input.setAttribute('aria-label','Vad hände i '+owner.name+'?');
    input.oninput=()=>{data.outcome=input.value;saveCampaign()};
    dialog.append(owner.name,input);
  }
  dialog.append(button('Klar',()=>dialog.close(),'primary'));
  dialog.onclose=()=>dialog.remove();document.body.append(dialog);dialog.showModal();
  dialog.querySelector('textarea')?.focus();
}
function drawDesk(){
  const owner=deskItem();
  const cards=material().filter(i=>!layout().hidden.includes(i.id));
  inspect.classList.remove('open');deskPanel.classList.remove('open');
  board.querySelectorAll('.desk-pin').forEach(p=>p.remove());
  staticPins.forEach(pin=>{pin.hidden=true});
  const svg=el('connections');
  svg.replaceChildren();
  const visibleCards=cards;
  if(owner?.type==='Scen' && cards.some(card=>card.id===owner.id)){
    const scene=sceneData(owner);
    const linked=new Set([...scene.links,...scene.media.map(key=>'media-'+key)]);
    for(const card of cards.filter(card=>linked.has(card.id))){
      const line=document.createElementNS('http://www.w3.org/2000/svg','line');
      line.dataset.from=owner.id;line.dataset.to=card.id;svg.append(line);
    }
  }
  if(owner?.type==='Äventyr'){
    const opening=cards.find(card=>card.type==='Scen'&&card.parent===owner.id&&card.scene?.openingScene);
    if(opening)for(const id of opening.scene.links){const linked=cards.find(card=>card.id===id&&card.type==='Scen');if(linked){const line=document.createElementNS('http://www.w3.org/2000/svg','line');line.dataset.from=opening.id;line.dataset.to=linked.id;svg.append(line)}}
  }
  let slot=0,previousGroup;
  const groupOf=i=>i.type==='Äventyr'?(i.parent||'root'):i.type==='Äventyrsbakgrund'?(campaignDraft.items.find(adventure=>adventure.id===i.adventureId)?.parent||'root'):'material';
  const grouped=deskId==='root'?Array.from(new Set(visibleCards.map(groupOf))).flatMap(group=>visibleCards.filter(i=>groupOf(i)===group)):visibleCards;
  for(const entry of grouped){
    const group=groupOf(entry);
    if(deskId==='root'&&previousGroup!==undefined&&previousGroup!==group)slot=3*Math.ceil(slot/3);
    if(deskId==='root'&&entry.type==='Äventyrsbakgrund'&&slot%3!==0)slot=3*Math.ceil(slot/3);
    customPin(entry,slot++);previousGroup=group;
    if(deskId==='root'&&entry.type==='Äventyrsbakgrund')slot=3*Math.ceil(slot/3);
  }
  const pins=[...board.querySelectorAll('.desk-pin')];
  let rowTop=140,rowHeight=0,previousRow=-1,bottom=760;
  for(const pin of pins){
    const row=Math.floor(Number(pin.dataset.slot)/3);
    if(row!==previousRow){
      if(previousRow>=0)rowTop+=rowHeight+24;
      previousRow=row;rowHeight=0;
    }
    if(!layout().positions[pin.dataset.entry])pin.style.top=rowTop+'px';
    rowHeight=Math.max(rowHeight,pin.offsetHeight);
    bottom=Math.max(bottom,pin.offsetTop+pin.offsetHeight+50);
  }
  board.style.minHeight=bottom+'px';
  baseH=Math.max(canvas.clientHeight,bottom);
  board.style.height=baseH+'px';boardScale.style.height=baseH*zoom+'px';
  document.querySelector('.board-title').textContent=(owner?.type||'Kampanj')+' · '+(owner?.name||campaignDraft.name);
  const bar=document.querySelector('.addbar');bar.replaceChildren();
  const primary=owner?.type==='Äventyr'?'Scen':owner?.type==='Scen'?null:'Äventyr';
  if(primary)bar.append(button('＋ Lägg till '+primary.toLowerCase(),()=>addOnDesk(primary),''));
  for(const type of [...(primary?[primary]:['Scen']),'Person','Plats','Anteckning','Bild','Karta','Stridskarta']){
    bar.append(button(type===primary?type+' ▾':'＋ '+type,()=>openPocket(type),''));
  }
  contextActions.replaceChildren();
  if(owner){
    const parent=campaignDraft.items.find(i=>i.id===owner.parent);
    contextActions.append(button('← '+(parent?.name||campaignDraft.name),()=>visitDesk(parent?.id||'root'),'mini'));
  }
  if(owner?.type==='Scen')contextActions.append(button('Öppna scenkort',()=>editFromDesk(owner),'mini'));
  if(!cards.length)contextActions.append('Inga kort framme');
  renderPlayBar();
  requestAnimationFrame(updateConnections);
}
board.addEventListener('pointerup',e=>{
  const pin=e.target.closest('.pin');
  if(!pin||pin.hidden||deskId!=='port'||!pin.style.left)return;
  const id=Object.keys(original).find(key=>original[key]===pin.dataset.card);
  if(id){layout().positions[id]=[pin.offsetLeft,pin.offsetTop];saveCampaign()}
});
board.addEventListener('click',e=>{
  const pin=e.target.closest('.pin');
  if(!pin||deskId!=='port')return;
  if(!['npc','scene'].includes(pin.dataset.card))deskPanel.classList.remove('open');
  if(e.target.closest('.collapse-control'))queueMicrotask(()=>{
    const id=Object.keys(original).find(key=>original[key]===pin.dataset.card);
    if(id){layout().folds[id]=pin.classList.contains('collapsed');saveCampaign()}
  });
},true);
inspect.append(button('Lägg undan',()=>{
  const entry=material().find(i=>original[i.id]===activeCard);
  if(entry)stow(entry);
}));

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
let initialRoute;try{initialRoute=history.state?.avDesk}catch{}
if(!restoreNav(initialRoute)){
  if(campaignDraft)visitDesk(campaignDraft.lastDesk||(campaignDraft.id==='existing'?'port':'root'));
  else showPage('campaigns');
}
restoringNav=false;rememberNav(true);
syncMode();
