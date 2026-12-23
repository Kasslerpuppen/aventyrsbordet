import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {characterDefaults} from '../../dist/character-model.js';
import {makeTransfer} from '../../dist/character-transfer.js';
import {generateEncounter} from '../../dist/encounter-engine.js';
import {appendParticipants,createCombat,startCombat} from '../../dist/combat-model.js';
import {createCombatSession} from '../../dist/combat-session.js';
const root=path.resolve('dist'),server=http.createServer(async(req,res)=>{try{const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html'));if(!file.startsWith(root+path.sep))throw Error();res.setHeader('content-type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html');res.end(await fs.readFile(file))}catch{res.statusCode=404;res.end()}});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));let browser;
try{
 browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const page=await browser.newPage({viewport:{width:1024,height:768},hasTouch:true,isMobile:true});page.setDefaultTimeout(10000);const errors=[];page.on('pageerror',error=>{errors.push(error.message);console.error('PAGE ERROR',error.stack)});
 const url=process.env.DESK_PREVIEW_URL||`http://127.0.0.1:${server.address().port}/`;
 await page.goto(url);
 const note='Uppdrag: När rollpersonerna svarar på vädjan berättar gravristaren vad dalen behöver hjälp med: återställa de förlorade namnen innan den döda hären når minneshallen.\n\nEn extra ledtråd som inte får kapas.';
 const character=characterDefaults({id:'desk-hero',name:'Korttest',className:'Fighter',classSkillProficiencies:['athletics','perception'],gp:10,equipmentEntries:[{id:'arrow',name:'Pilar',category:'Utrustning',quantity:20},{id:'food',name:'Ransoner',category:'Mat',quantity:3}],spellEntries:[{id:'light',name:'Ljus',level:0,prepared:true,damage:'1d4',notes:'Lyser.'},{id:'fire',name:'Eld',level:0,prepared:true,damage:'1d6'}]});
 const record=await makeTransfer(character),encounter=generateEncounter({creatureId:'worg',seed:'desk-attack-test'});
 const foe={...encounter.participants[0],attacks:[],initiative:20},target={...encounter.participants[0],id:'target',sourceId:'target',name:'Mål',side:'ally',initiative:1};
 const session=createCombatSession({id:'saved-battle',name:'Attacktest',combatState:startCombat(appendParticipants(createCombat(),[foe,target]))});
 // Reproduce older saved sessions: the full statblock exists but projected attacks are missing.
 session.combatState.participants[0].attacks=[];
 const campaign={id:'desk-campaign',name:'Kortkampanj',items:[{id:'adventure',type:'Äventyr',name:'Testäventyr',note:'Spelledarens hemliga bakgrund.'},{id:'scene',type:'Scen',name:'Öppningsscen',parent:'adventure',scene:{opening:'Start',notes:note,links:[],media:[],choices:[]}},{id:'person',type:'Person',name:'Vakt'},session],layouts:{},lastDesk:'scene'};
 await page.evaluate(({record,campaign})=>{localStorage.setItem('avbord-ui-campaigns-v2',JSON.stringify([campaign]));localStorage.setItem('aventyrsbordet-character-desk-v3',JSON.stringify({version:5,characters:[record],activeId:record.character.id}));history.replaceState({avDesk:{page:'desk',campaign:campaign.id,desk:'scene'}},'');},{record,campaign});await page.reload();
 const gm=page.locator('.desk-pin[data-kind="Spelledaranteckning"]'),body=gm.locator('.desk-note-body');await body.waitFor();assert.equal(await gm.locator('.desk-note-title').innerText(),'Uppdrag');assert.equal(await body.innerText(),note.slice('Uppdrag: '.length));
 for(const lines of [1,2,7,30]){const value=Array.from({length:lines},(_,i)=>`Rad ${i+1} med text.`).join('\n');await body.fill(value);const metrics=await body.evaluate(el=>({line:getComputedStyle(el).lineHeight,height:el.offsetHeight,scroll:el.scrollHeight,padding:getComputedStyle(el).paddingBottom,bg:getComputedStyle(el).backgroundSize}));assert.equal(metrics.line,'26px');assert.equal(metrics.padding,'0px');assert.ok(metrics.height>=lines*26,JSON.stringify({lines,...metrics}));assert.equal(metrics.height,metrics.scroll);assert.equal(metrics.bg,'100% 26px');}
 await body.fill(('En lång rad som måste brytas mellan orden. ').repeat(40)+'\n\nAvslutning.');const wrapped=await body.evaluate(el=>({height:el.offsetHeight,scroll:el.scrollHeight}));assert.equal(wrapped.height%26,0);assert.equal(wrapped.height,wrapped.scroll);
 await body.fill('Första raden');await body.press('Enter');await body.pressSequentially('Andra raden');assert.equal(await body.innerText(),'Första raden\nAndra raden');await page.reload();await body.waitFor();assert.equal(await body.innerText(),'Första raden\nAndra raden');
 await page.evaluate(()=>{history.pushState({avDesk:{page:'desk',campaign:'desk-campaign',desk:'adventure'}},'');dispatchEvent(new PopStateEvent('popstate',{state:history.state}))});
 const adventureNote=page.locator('.desk-pin[data-kind="Spelledaranteckning"]');await adventureNote.waitFor();assert.match(await adventureNote.innerText(),/Spelledarens hemliga bakgrund\./);
 await adventureNote.locator('.desk-note-body').fill('Uppdaterad äventyrsanteckning.');assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('avbord-ui-campaigns-v2'))[0].items.find(item=>item.id==='adventure').note),'Uppdaterad äventyrsanteckning.');
 await page.reload();assert.match(await page.locator('.desk-pin[data-kind="Spelledaranteckning"]').innerText(),/Uppdaterad äventyrsanteckning\./);
 await page.evaluate(()=>{history.pushState({avDesk:{page:'desk',campaign:'desk-campaign',desk:'scene'}},'');dispatchEvent(new PopStateEvent('popstate',{state:history.state}))});await page.locator('.desk-pin[data-kind="Spelledaranteckning"]').waitFor();
 if(process.env.DESK_SCREENSHOT)await page.screenshot({path:process.env.DESK_SCREENSHOT});
 const count=await page.evaluate(()=>window.avbordCombatHost.getCampaign().items.length);await page.getByRole('button',{name:'＋ Person',exact:true}).click();const pocket=page.locator('dialog[open]');await pocket.getByRole('button',{name:'Vakt　＋',exact:true}).click();assert.equal(await page.evaluate(()=>window.avbordCombatHost.getCampaign().items.length),count);assert.equal(await page.locator('.desk-pin[data-kind="Person"]').count(),1);
 // The saved statblock attacks are available in the combat controls, not just Statblock.
 await page.evaluate(()=>window.avbordCombatHost.showPage('battle'));await page.evaluate(()=>window.dispatchEvent(new CustomEvent('ab:open-combat-session',{detail:{id:'saved-battle'}})));
 const attacks=page.locator('.combat-attack-panel');assert.match(await attacks.innerText(),/Bite/);await attacks.locator('[data-roll-attack="hit"]').first().click();assert.match(await page.locator('.combat-roll-result').innerText(),/Bite/);
 // A newly generated quick encounter must also expose its enemy's attacks during its turn.
 await page.locator('[data-page-nav="battle"]').first().click();await page.locator('[data-open-quick-encounter]').click();await page.locator('.encounter-form [name="creatureId"]').selectOption('worg');await page.locator('.encounter-form button[type="submit"]').click();await page.locator('[data-create-combat-from-encounter]').click();
 if(!/Worg/i.test(await page.locator('.combat-turn-heading h2').innerText()))await page.locator('[data-next-turn]').click();assert.match(await page.locator('.combat-turn-heading h2').innerText(),/Worg/);assert.match(await page.locator('.combat-attack-panel').innerText(),/Bite/);
 // Open the player's desk and add independent references to existing inventory and magic.
 await page.locator('[data-page-nav="players"]').first().click();await page.locator('[data-select-character="desk-hero"]').first().click();await page.locator('.desk-pin[data-kind="Purse"]').waitFor();
 await page.getByRole('button',{name:'＋ Inventarie',exact:true}).click();await page.getByRole('button',{name:'＋ Inventarie',exact:true}).click();
 const inventory=page.locator('.desk-pin[data-kind="Inventory"]');assert.equal(await inventory.count(),3);
 await inventory.nth(1).locator('.desk-pick').click();let detail=page.locator('.desk-detail.open');await detail.getByLabel('Inventariekortets rubrik').fill('Koger');await detail.getByLabel('Inventariekortets rubrik').press('Tab');
 let quiver=page.locator('.desk-pin[data-kind="Inventory"]').filter({has:page.getByRole('button',{name:'Koger',exact:true})});await quiver.locator('.desk-pick').click();detail=page.locator('.desk-detail.open');await detail.getByText('Välj föremål på kortet',{exact:true}).click();await detail.getByLabel('Visa Ransoner',{exact:true}).uncheck();
 quiver=page.locator('.desk-pin[data-kind="Inventory"]').filter({has:page.getByRole('button',{name:'Koger',exact:true})});assert.match(await quiver.innerText(),/Pilar/);assert.doesNotMatch(await quiver.innerText(),/Ransoner/);
 await inventory.nth(2).locator('.inventory-group-select').selectOption('__food-drink__');await quiver.locator('.inventory-group-select').selectOption('Utrustning');assert.equal(await inventory.nth(2).locator('.inventory-group-select').inputValue(),'__food-drink__');
 await quiver.locator('[data-inventory-inc="arrow"]').click();await page.waitForFunction(()=>window.abCharacterDeskCharacter.equipmentEntries.find(item=>item.id==='arrow').quantity===21);assert.equal(await quiver.locator('output').innerText(),'21');
 await page.locator('.desk-detail.open .close').click();
 await page.getByRole('button',{name:'＋ Magi',exact:true}).click();await page.getByRole('button',{name:'＋ Magi',exact:true}).click();const magic=page.locator('.spell-card-select');assert.equal(await magic.count(),2);await magic.nth(0).selectOption('spells-desk-hero-light');await magic.nth(1).selectOption('spells-desk-hero-fire');assert.equal(await magic.nth(0).inputValue(),'spells-desk-hero-light');
 // Zoom and pan must remain unchanged after a coin adjustment; click away collapses it.
 if(await page.locator('.desk-detail.open .close').count())await page.locator('.desk-detail.open .close').click();await page.locator('#focus').click();await page.locator('[data-zoom="in"]').click();
 const purse=page.locator('.desk-pin[data-kind="Purse"]');await purse.locator('[data-purse-select="gp"]').click();await purse.locator('[data-coin-step]').filter({visible:true}).fill('2');
 const before=await page.evaluate(()=>({zoom:document.querySelector('#zoom-level').textContent,x:document.querySelector('#canvas').scrollLeft,y:document.querySelector('#canvas').scrollTop}));
 await purse.locator('[data-coin="gp"][data-coin-delta="1"]').click();await page.waitForFunction(()=>window.abCharacterDeskCharacter.gp===12);
 const after=await page.evaluate(()=>({zoom:document.querySelector('#zoom-level').textContent,x:document.querySelector('#canvas').scrollLeft,y:document.querySelector('#canvas').scrollTop}));assert.deepEqual(after,before);assert.equal(await purse.locator('[data-coin-step]').filter({visible:true}).inputValue(),'2');
 await page.locator('.board-title').click();assert.equal(await purse.locator('.purse-adjuster:visible').count(),0);
 const originalCounts={equipment:2,spells:2};assert.equal(await page.evaluate(()=>window.abCharacterDeskCharacter.equipmentEntries.length),originalCounts.equipment);assert.equal(await page.evaluate(()=>window.abCharacterDeskCharacter.spellEntries.length),originalCounts.spells);
 await page.reload();await page.locator('[data-page-nav="players"]').first().click();await page.locator('[data-select-character="desk-hero"]').first().click();assert.equal(await page.locator('.desk-pin[data-kind="Inventory"]').count(),3);assert.equal(await page.locator('.spell-card-select').nth(1).inputValue(),'spells-desk-hero-fire');assert.equal(await page.locator('.purse-adjuster:visible').count(),0);
 assert.deepEqual(errors,[]);console.log('PASS notes/line pitch/Enter/reopen, place existing card, statblock attack repair and roll, independent inventories and spells, shared quantities, touch coin adjustment without reframing, dismissal and reload.');
}finally{await browser?.close();server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
