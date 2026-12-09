// Real-browser acceptance test for the canonical desktop, structured sheet and static player portal.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
const root=resolve('dist');
const server=createServer(async(req,res)=>{
 const path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!path.startsWith(root+'/')&&path!==root){res.writeHead(403).end();return;}
 try{const file=path===root?root+'/index.html':path,body=await readFile(file);res.setHeader('content-type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'})[extname(file)]??'application/octet-stream');res.end(body);}catch{res.writeHead(404).end();}
});
await new Promise(ready=>server.listen(0,'127.0.0.1',ready));
const base='http://127.0.0.1:'+server.address().port+'/';let browser;
try{
 const launchOptions={headless:true,args:['--no-sandbox','--disable-dev-shm-usage']};
 if(process.env.BROWSER_EXECUTABLE)launchOptions.executablePath=process.env.BROWSER_EXECUTABLE;
 if(process.env.USE_SPARTICUZ){const {default:sparta}=await import('@sparticuz/chromium');launchOptions.executablePath=await sparta.executablePath();launchOptions.args=sparta.args;}
 browser=await chromium.launch(launchOptions);
 const errors=[],gm=await browser.newPage({viewport:{width:1440,height:1000}});gm.setDefaultTimeout(10000);gm.on('pageerror',error=>errors.push(error.message));
 const click=(page,name)=>page.getByRole('button',{name,exact:true}).click(),fill=(page,label,value)=>page.getByLabel(label,{exact:true}).fill(value);
 await gm.goto(base);await gm.locator('[data-page-nav="players"]').first().click();await gm.locator('[data-character-action="new"]').click();
 await fill(gm,'Rollpersonens namn','Åsa Portaltest');await fill(gm,'Art / folkslag','Alv (Elf)');await fill(gm,'Klass','Wizard');await fill(gm,'Nuvarande HP','10');await fill(gm,'Max HP','20');
 await gm.locator('[data-new-weapon]').selectOption('longsword');await click(gm,'Lägg till vapen');
 for(const kind of ['features','equipment','spells']){
  await gm.locator(`[data-record-add="${kind}"]`).click();
  const row=gm.locator(`[data-record-row="${kind}"]`).last();await row.locator('[data-record-key="name"]').fill(kind==='features'?'Arkan återhämtning':kind==='equipment'?'Långsvärd':'Ljus');if(kind==='features'){await row.locator('[data-record-key="uses"]').fill('1');await row.locator('[data-record-key="maximum"]').fill('1');await row.locator('[data-record-key="recovery"]').selectOption('long');}
 }
 await click(gm,'Spara rollperson');await gm.locator('#workspace').waitFor({state:'visible'});
 const deskCard=gm.locator('.desk-pin[data-kind="Person"][data-player-character="true"]');await deskCard.waitFor();
 await gm.locator('[data-page-nav="players"]').first().click();await gm.locator('.character-page-header h1').waitFor();
 await gm.locator('.character-view-tabs [data-character-view="player"]').click();await gm.locator('#workspace').waitFor({state:'visible'});assert.equal(await gm.locator('.character-board').count(),0,'Skrivbord opens the campaign canvas, not a parallel character board');
 await gm.locator('[data-page-nav="players"]').first().click();
 await click(gm,'Dela');await gm.locator('.character-dialog [data-link]').waitFor();
 const link=await gm.locator('.character-dialog [data-link]').inputValue();assert.match(link,/index\.html\?view=player#character=/);await gm.locator('.character-dialog [data-close]').click();
 await gm.locator('#context-desk').click();const pin=gm.locator('.desk-pin[data-kind="Person"][data-player-character="true"]');await pin.waitFor();
 await gm.waitForFunction(()=>{const card=document.querySelector('[data-player-character="true"]')?.getBoundingClientRect(),canvas=document.querySelector('#canvas')?.getBoundingClientRect();return Boolean(card&&canvas&&card.left>=canvas.left&&card.right<=canvas.right&&card.top>=canvas.top&&card.bottom<=canvas.bottom);});
 const pinId=await pin.getAttribute('data-entry'),before=await pin.boundingBox(),grip=pin.locator('.desk-header small').first(),box=await grip.boundingBox();assert.ok(box);
 await gm.mouse.move(box.x+box.width/2,box.y+box.height/2);await gm.mouse.down();await gm.mouse.move(box.x+box.width/2+80,box.y+box.height/2+60,{steps:8});await gm.mouse.up();
 const after=await pin.boundingBox();assert.ok(Math.abs(after.x-before.x)>20||Math.abs(after.y-before.y)>20,'character pin remains draggable');
 await gm.waitForFunction(id=>{const layouts=JSON.parse(localStorage.getItem('avbord-character-desk-layout-v1'));return Boolean(layouts?.root?.positions?.[id]);},pinId);
 const player=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});player.setDefaultTimeout(10000);player.on('pageerror',error=>errors.push(error.message));
 await player.goto(link);await click(player,'Lägg till karaktär');
 assert.equal(await player.locator('body').evaluate(el=>el.classList.contains('player-mode')),true);
 assert.equal(await player.locator('#workspace').isVisible(),true,'player mode uses the shared desktop');
 assert.equal(await player.locator('.desk-pin').count(),1,'player mode exposes only the character card');
 assert.equal(await player.locator('.character-board').count(),0,'player portal does not render a separate character board');
 assert.equal(await player.locator('.addbar button').count(),0,'player mode cannot add campaign material');
 const playerPin=player.locator('.desk-pin[data-kind="Person"][data-player-character="true"]');await playerPin.waitFor();
 assert.equal(await playerPin.getAttribute('class'),'desk-pin','player card uses the same standard card class as campaign material');
 const playerBefore=await playerPin.boundingBox(),playerGrip=playerPin.locator('.desk-header small').first(),playerGripBox=await playerGrip.boundingBox();assert.ok(playerGripBox);
 await player.mouse.move(playerGripBox.x+playerGripBox.width/2,playerGripBox.y+playerGripBox.height/2);await player.mouse.down();await player.mouse.move(playerGripBox.x+playerGripBox.width/2+80,playerGripBox.y+playerGripBox.height/2+60,{steps:8});await player.mouse.up();
 const playerAfter=await playerPin.boundingBox();assert.ok(Math.abs(playerAfter.x-playerBefore.x)>20||Math.abs(playerAfter.y-playerBefore.y)>20,'player character card can be moved on the shared desk');
 assert.match(await player.locator('#workspace').innerText(),/Åsa Portaltest/);
 await player.locator('.desk-pin .desk-pick').click();
 const useFeature=player.getByRole('button',{name:'Använd Arkan återhämtning'});await useFeature.click();
 await player.locator('.desk-pin[data-kind="Person"][data-player-character="true"]').waitFor();
 await player.locator('.desk-pin .desk-pick').click();
 const attackRolls=player.locator('.desk-detail .character-attack .dice-link');assert.equal(await attackRolls.count(),2,'standard card details expose the attack and damage dice buttons');
 await click(player,'Öppna rollpersonens blad');
 await player.locator('[data-record-row="equipment"] [data-record-key="name"]').waitFor();
 assert.equal(await player.locator('.character-library').count(),0,'player view exposes no GM character library');
 await player.locator('[name="hp"]').fill('7');await click(player,'Spara rollperson');
 await player.locator('.desk-pin[data-kind="Person"][data-player-character="true"]').waitFor();
 assert.equal(await player.evaluate(()=>JSON.parse(localStorage.getItem('aventyrsbordet-player-portal-v2')).version),2);
 assert.equal(await player.evaluate(()=>localStorage.getItem('aventyrsbordet-character-desk-v2')),null,'player storage is separated from the GM character desk');
 assert.equal(await player.locator('.desk-pin').count(),1);assert.equal(await player.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'portal fits a mobile viewport');
 assert.deepEqual(errors,[]);console.log('PASS: campaign canvas on both routes, no parallel player board, movable Person card, structured side panel and editor, SRD attack, link import, isolated player storage and mobile layout.');
}finally{await browser?.close();server.closeAllConnections();await new Promise(done=>server.close(done));}
