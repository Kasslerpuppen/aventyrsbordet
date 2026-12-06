// Real-browser acceptance test against the actual static dist files.
// npm run test:portal (first run: npx playwright install chromium)
import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,mkdtemp} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {tmpdir} from 'node:os';
import {randomBytes} from 'node:crypto';
import {parseTransferJSON} from '../../dist/character-transfer.js';
const root=resolve('dist'),requests=[];
const server=createServer(async(req,res)=>{
  requests.push(req.url);const path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
  if(!path.startsWith(root+'/')&&path!==root){res.writeHead(403).end();return;}
  try{const file=path===root?root+'/index.html':path,body=await readFile(file);res.setHeader('content-type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'})[extname(file)]??'application/octet-stream');res.end(body);}catch{res.writeHead(404).end();}
});
await new Promise(ready=>server.listen(0,'127.0.0.1',ready));
const base='http://127.0.0.1:'+server.address().port+'/',output=await mkdtemp(resolve(tmpdir(),'aventyr-portal-'));
let browser;
try{
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{}),args:['--no-sandbox','--disable-dev-shm-usage']});
  const dmContext=await browser.newContext({viewport:{width:1440,height:1000}}),playerContext=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const dm=await dmContext.newPage(),player=await playerContext.newPage(),errors=[];
  for(const page of [dm,player])page.setDefaultTimeout(10000);
  player.on('pageerror',error=>console.error('Player runtime:',error.message));
  for(const page of [dm,player])page.on('pageerror',error=>errors.push(error.message));
  const click=(page,name)=>page.getByRole('button',{name,exact:true}).click();
  const fill=(page,label,value)=>page.getByLabel(label,{exact:true}).fill(value);
  const values=page=>page.locator('#portal-sheet').evaluate(form=>Object.fromEntries(new FormData(form)));
  const importLink=async(page,link)=>{await click(page,'Importera karaktär');await fill(page,'Portal-länk eller JSON',link);await click(page,'Granska import');};
  const closeTool=page=>page.locator('.character-dialog [data-close]').click();
  const card=()=>dm.locator('.character-card').filter({hasText:'Åsa Portaltest'});
  await dm.goto(base);await dm.locator('[data-action="nav"][data-p*="players"]').click();
  await click(dm,'Ny rollperson');await fill(dm,'Rollpersonens namn','Åsa Portaltest');await fill(dm,'Art / folkslag','Alv (Elf)');await fill(dm,'Klass','Wizard');await fill(dm,'Spelarens anteckningar','Bara spelarens anteckningar');
  await fill(dm,'Inventory · antal, vikt, behållare och förbrukning','2 rep');
  const dmDraftDownload=dm.waitForEvent('download');await click(dm,'Hämta JSON-kopia');await (await dmDraftDownload).saveAs(output+'/dm-draft.json');assert.equal((await parseTransferJSON(await readFile(output+'/dm-draft.json','utf8'))).character.name,'Åsa Portaltest');await click(dm,'Spara');
  await card().getByRole('button',{name:'Dela karaktär',exact:true}).click();
  const link=await dm.locator('.character-dialog [data-link]').inputValue();assert.match(link,/portal\.html#character=/);await closeTool(dm);
  await player.goto(link);await click(player,'Lägg till karaktär');
  assert.equal(new URL(player.url()).hash,'');assert.equal((await values(player)).name,'Åsa Portaltest');
  assert.equal(await player.evaluate(()=>localStorage.getItem('aventyrsklubben-v1')),null);
  await fill(player,'Nuvarande HP','7');await fill(player,'Tillfälliga HP','5');await fill(player,'Guld (GP)','17');await fill(player,'Inventory · antal, vikt, behållare och förbrukning','1 rep');await fill(player,'Besvärjelser · nivå, förberedda, attackbonus och DC','Ljus');
  await click(player,'Spara på den här enheten');await player.getByText('Karaktären sparades på den här enheten.',{exact:true}).waitFor();await player.reload();
  assert.equal((await values(player)).hp,'7');assert.equal((await values(player)).tempHp,'5');assert.equal((await values(player)).gp,'17');
  assert.equal(await player.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'mobile must not overflow');
  await player.evaluate(()=>window.scrollTo(0,0));await player.screenshot({path:output+'/portal-mobile.png'});await dm.screenshot({path:output+'/dm-library.png'});
  await click(player,'Skicka tillbaka till spelledaren');const returned=await player.locator('.character-dialog [data-link]').inputValue();
  const download=player.waitForEvent('download');await click(player,'Hämta JSON-fil');const file=await download;await file.saveAs(output+'/returned.json');await closeTool(player);
  assert.equal((await parseTransferJSON(await readFile(output+'/returned.json','utf8'))).character.hp,7);
  await importLink(dm,returned);await dm.getByText('Kopian bygger på din nuvarande version.',{exact:false}).waitFor();await click(dm,'Importera ändringarna');
  await card().getByRole('button',{name:'Öppna / redigera',exact:true}).click();assert.equal(await dm.getByLabel('Nuvarande HP',{exact:true}).inputValue(),'7');assert.equal(await dm.getByLabel('Tillfälliga HP',{exact:true}).inputValue(),'5');
  await fill(dm,'Nuvarande HP','9');await click(dm,'Spara');
  const before=await dm.evaluate(()=>localStorage.getItem('aventyrsklubben-v1'));
  await importLink(dm,returned);await click(dm,'Ersätt trots versionskonflikt');await dm.getByText('Bekräfta först att din lokala version ska ersättas, eller spara en separat karaktär.',{exact:true}).waitFor();
  assert.equal(await dm.evaluate(()=>localStorage.getItem('aventyrsklubben-v1')),before,'unconfirmed conflict must not mutate');
  await click(dm,'Spara som separat karaktär');assert.equal(await card().count(),2);
  await importLink(dm,returned);await dm.locator('.character-dialog [data-confirm]').check();await click(dm,'Ersätt trots versionskonflikt');
  const returnedId=(await parseTransferJSON(await readFile(output+'/returned.json','utf8'))).character.id;
  assert.equal(await dm.evaluate(id=>JSON.parse(localStorage.getItem('aventyrsklubben-v1')).players.find(p=>p.id===id).hp,returnedId),7);
  // A separate DM tab changes the workspace while the import review is open.
  await importLink(dm,returned);
  const otherDM=await dmContext.newPage();await otherDM.goto(base);await otherDM.locator('[data-action="nav"][data-p*="players"]').click();
  await otherDM.locator('.character-card').filter({hasText:'Åsa Portaltest'}).first().getByRole('button',{name:'Öppna / redigera',exact:true}).click();await fill(otherDM,'Nuvarande HP','6');await click(otherDM,'Spara');
  await click(dm,'Använd denna kopia');await dm.getByText('Arbetsytan har ändrats i en annan flik.',{exact:false}).waitFor();
  assert.equal(await dm.evaluate(id=>JSON.parse(localStorage.getItem('aventyrsklubben-v1')).players.find(p=>p.id===id).hp,returnedId),6);await closeTool(dm);
  // JSON on a third isolated session verifies the fallback without a shared localStorage.
  const fileContext=await browser.newContext(),filePage=await fileContext.newPage();filePage.on('pageerror',e=>errors.push(e.message));await filePage.goto(base+'portal.html');await filePage.locator('header').getByRole('button',{name:'Importera karaktär',exact:true}).click();await filePage.locator('.character-dialog [data-file]').setInputFiles(output+'/returned.json');await click(filePage,'Lägg till karaktär');assert.equal((await values(filePage)).hp,'7');
  // Large incompressible notes must use a JSON file instead of an oversized SMS link.
  await fill(filePage,'Spelarens anteckningar',randomBytes(7000).toString('base64'));await click(filePage,'Spara på den här enheten');await filePage.getByText('Karaktären sparades på den här enheten.',{exact:true}).waitFor();await click(filePage,'Skicka tillbaka till spelledaren');
  await filePage.getByText('Länken blir för lång för säker delning.',{exact:false}).waitFor();assert.equal(await filePage.locator('.character-dialog [data-link]').count(),0);await closeTool(filePage);
  // Stale portal tabs cannot overwrite another tab's saved edit.
  const stale=await fileContext.newPage();await stale.goto(base+'portal.html');await fill(filePage,'Nuvarande HP','6');await click(filePage,'Spara på den här enheten');await filePage.getByText('Karaktären sparades på den här enheten.',{exact:true}).waitFor();await fill(stale,'Nuvarande HP','2');await click(stale,'Spara på den här enheten');await stale.locator('#portal-error').getByText('En annan flik har ändrat karaktärerna.',{exact:false}).waitFor();assert.equal((await values(stale)).hp,'2');
  // Invalid fragments preserve the previously saved character.
  await player.goto(base+'portal.html#character=abc');await player.locator('#portal-message').getByText('Karaktärslänken kunde inte packas upp',{exact:false}).waitFor();assert.equal((await values(player)).hp,'7');
  // Quota failure keeps the visible draft and supports an export of that draft.
  const quotaContext=await browser.newContext();await quotaContext.addInitScript(()=>{const original=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){if(key==='aventyrsbordet-player-portal-v1')throw new DOMException('Quota exceeded','QuotaExceededError');return original.call(this,key,value);};});
  const quota=await quotaContext.newPage();await quota.goto(base+'portal.html');await click(quota,'Ny karaktär');await fill(quota,'Rollpersonens namn','Ej sparad');await click(quota,'Spara på den här enheten');await quota.locator('#portal-error').getByText('Kunde inte spara i webbläsaren.',{exact:false}).waitFor();assert.equal((await values(quota)).name,'Ej sparad');const draftDownload=quota.waitForEvent('download');await click(quota,'Hämta JSON-kopia av formuläret');await (await draftDownload).saveAs(output+'/unsaved.json');assert.equal((await parseTransferJSON(await readFile(output+'/unsaved.json','utf8'))).character.name,'Ej sparad');
  assert.equal(requests.some(url=>url.includes('#')||url.includes('character=')),false,'no character payload reaches the static server');
  assert.deepEqual(errors,[]);
  console.log('PASS: real Chromium, isolated DM/player/file sessions; link and JSON roundtrip, local reload, mobile width, conflict confirmation/copy, long-link fallback, stale tab, malformed link and quota recovery.');
  console.log('Screenshots and temporary exports: '+output);
}catch(error){if(browser)for(const context of browser.contexts())for(const page of context.pages()){console.error('PAGE',page.url(),(await page.locator('body').innerText()).slice(-4000));await page.screenshot({path:output+'/failure-'+Math.random().toString(16).slice(2)+'.png'}).catch(()=>{});}throw error;}finally{await browser?.close();server.closeAllConnections();await new Promise(done=>server.close(done));}
