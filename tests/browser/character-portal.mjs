// Real-browser acceptance test for the canonical GUI and player-limited desk.
// npm run test:portal (first run: npx playwright install chromium)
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
  const launchOptions={headless:true,...(process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{}),args:['--no-sandbox','--disable-dev-shm-usage']};
  if(process.env.USE_SPARTICUZ){const {default:sparta}=await import('@sparticuz/chromium');launchOptions.executablePath=await sparta.executablePath();launchOptions.args=sparta.args;}
  browser=await chromium.launch(launchOptions);
  const dm=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];dm.setDefaultTimeout(10000);dm.on('pageerror',error=>errors.push(error.message));
  const click=(page,name)=>page.getByRole('button',{name,exact:true}).click(),fill=(page,label,value)=>page.getByLabel(label,{exact:true}).fill(value);
  await dm.goto(base);await dm.locator('[data-page-nav="players"]').first().click();await dm.locator('[data-character-action="new"]').click();
  await click(dm,'Spara rollperson');await dm.getByRole('alert').getByText('Ange rollpersonens namn.').waitFor();assert.equal(await dm.locator('#character-save-state').innerText(),'Inte sparad');
  await fill(dm,'Rollpersonens namn','Åsa Portaltest');await dm.getByLabel('Art / folkslag',{exact:true}).selectOption('Aasimar');assert.equal(await dm.locator('[name="speed"]').inputValue(),'30');const speciesTraits=dm.locator('[name="speciesTraits"]'),aasimarTraits=await speciesTraits.inputValue();assert.match(aasimarTraits,/Mörkerseende 18 m/);assert.match(aasimarTraits,/Celestial Revelation/);await speciesTraits.fill(aasimarTraits+'\n\nEgen anteckning');await dm.getByLabel('Art / folkslag',{exact:true}).selectOption('Alv (Elf)');assert.match(await speciesTraits.inputValue(),/Fey Ancestry/);assert.match(await speciesTraits.inputValue(),/Egen anteckning/);await dm.getByLabel('Art / folkslag',{exact:true}).selectOption('__custom');await fill(dm,'Egen art','Önskefolk');assert.match(await speciesTraits.inputValue(),/Egen anteckning/);await dm.getByLabel('Art / folkslag',{exact:true}).selectOption('Aasimar');assert.match(await speciesTraits.inputValue(),/Celestial Revelation/);assert.match(await speciesTraits.inputValue(),/Egen anteckning/);await dm.getByLabel('Art / folkslag',{exact:true}).selectOption('Alv (Elf)');await fill(dm,'Klass','Wizard');await fill(dm,'Erfarenhetspoäng · XP','300');
  assert.equal(await dm.locator('[name="backgroundId"] option').count(),18,'background picker offers 16 PHB backgrounds plus empty and custom choices');
  await dm.locator('[data-class-skill-slot="0"]').selectOption('arcana');await dm.locator('[data-class-skill-slot="1"]').selectOption('history');
  await dm.locator('[name="backgroundId"]').selectOption('soldier');
  assert.equal(await dm.locator('[name="backgroundFeat"]').inputValue(),'Savage Attacker');
  assert.equal(await dm.locator('[data-ability-total="strength"]').innerText(),'11','background ability increase applies automatically');
  await dm.locator('[name="speciesTraits"]').fill('Mörkerseende 18 m');
  await dm.locator('.skill-grid').getByText('Atletik · träning').waitFor();await dm.locator('.skill-grid').getByText('Hot · träning').waitFor();
  await dm.locator('[data-expertise-slot-level="2"]').first().selectOption('arcana');
  await dm.waitForFunction(()=>document.querySelector('[name="level"]')?.value==='2');assert.equal(await dm.locator('[name="maxHp"]').inputValue(),'10');assert.equal(await dm.locator('[name="spellSaveDc"]').inputValue(),'10');
  await dm.locator('input[type="checkbox"][name="shieldEquipped"]').check();assert.equal(await dm.locator('[name="ac"]').inputValue(),'12');assert.equal(await dm.locator('[data-combat-ac]').innerText(),'12');
  await dm.locator('input[type="checkbox"][name="shieldEquipped"]').uncheck();assert.equal(await dm.locator('[name="ac"]').inputValue(),'10');
  assert.equal(await dm.locator('[name="subclass"]').isDisabled(),true);await fill(dm,'Erfarenhetspoäng · XP','900');await dm.waitForFunction(()=>document.querySelector('[name="level"]')?.value==='3');assert.equal(await dm.locator('[name="subclass"]').isDisabled(),false);
  await fill(dm,'Erfarenhetspoäng · XP','2700');await dm.waitForFunction(()=>document.querySelector('[name="level"]')?.value==='4');await dm.locator('[data-advancement-kind]').first().selectOption('asi');await dm.locator('[data-advancement-score="one"]').first().selectOption('strength:2');assert.equal(await dm.locator('[data-ability-total="strength"]').innerText(),'13');
  await fill(dm,'Erfarenhetspoäng · XP','300');await dm.waitForFunction(()=>document.querySelector('[name="level"]')?.value==='2');assert.equal(await dm.locator('[data-ability-total="strength"]').innerText(),'11');
  await fill(dm,'Erfarenhetspoäng · XP','0');await dm.waitForFunction(()=>document.querySelector('[name="level"]')?.value==='1');assert.equal(await dm.locator('[name="maxHp"]').inputValue(),'6');
  await fill(dm,'Erfarenhetspoäng · XP','300');await dm.waitForFunction(()=>document.querySelector('[name="level"]')?.value==='2');await fill(dm,'Nuvarande HP','2');await fill(dm,'Hit Dice kvar','2');
  await dm.locator('[data-add-resource]').click();await fill(dm,'Resursnamn','Arcane Recovery');await dm.locator('[data-resource-key="maximum"]').fill('1');await dm.locator('[data-resource-key="current"]').fill('0');
  await dm.locator('[data-new-weapon]').selectOption('longsword');await click(dm,'Lägg till vapen');
  await dm.locator('.attack-card').filter({hasText:'Långsvärd (Longsword)'}).waitFor();await click(dm,'Spara rollperson');
  await dm.locator('#character-edit-form').waitFor({state:'detached'});
  assert.equal(await dm.locator('.character-page-header h1').innerText(),'Åsa Portaltest');
  await dm.getByText('Mörkerseende 18 m').waitFor();await dm.getByText('Bakgrundsfeat: Savage Attacker').waitFor();
  await click(dm,'Dela');
  await dm.locator('.character-dialog [data-link]').waitFor();const link=await dm.locator('.character-dialog [data-link]').inputValue(),sharedURL=new URL(link);assert.equal(sharedURL.searchParams.get('view'),'player');assert.equal(sharedURL.pathname,new URL(base).pathname);assert.match(sharedURL.hash,/^#character=/);await dm.locator('.character-dialog [data-close]').click();
  await dm.locator('#context-desk').click();
  await dm.locator('.desk-pin.desk-character-pin').waitFor();
  const pin=dm.locator('.desk-pin.desk-character-pin');await pin.scrollIntoViewIfNeeded();
  const pinId=await pin.getAttribute('data-entry'),before=await pin.boundingBox(),grip=pin.locator('.desk-drag-handle');
  const gripBox=await grip.boundingBox();assert.ok(gripBox,'canvas card has a visible drag handle');
  const dragX=gripBox.x+gripBox.width/2,dragY=gripBox.y+gripBox.height/2;
  await dm.mouse.move(dragX,dragY);await dm.mouse.down();await dm.mouse.move(dragX+100,dragY+80,{steps:10});await dm.mouse.up();
  const after=await pin.boundingBox();assert.ok(Math.abs(after.x-before.x)>20||Math.abs(after.y-before.y)>20,'character pin should move on the canvas');
  assert.ok(await dm.evaluate(id=>{const c=JSON.parse(localStorage.getItem('avbord-ui-campaigns-v2')).find(item=>item.id==='existing');return Boolean(c.layouts?.[c.lastDesk]?.positions?.[id]);},pinId),'character pin position should be saved in the current desk layout');
  const player=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});player.setDefaultTimeout(10000);player.on('pageerror',error=>errors.push(error.message));
  await player.goto(link);await click(player,'Lägg till karaktär');await player.locator('.character-page-header h1').getByText('Åsa Portaltest').waitFor();
  assert.equal(await player.locator('.character-library').count(),0,'player view exposes no character library');
  assert.equal(await player.locator('body').evaluate(el=>el.classList.contains('player-mode')),true,'player route has the restricted player mode');
  assert.equal(await player.locator('#workspace').isVisible(),false,'player view hides the GM canvas');
  await click(player,'Redigera');await fill(player,'Nuvarande HP','2');await fill(player,'Hit Dice kvar','2');await fill(player,'Utmattning','1');await fill(player,'Death Saves · framgångar och misslyckanden','2 framgångar');
  await click(player,'Spara rollperson');await player.locator('[data-rest-dice]').waitFor();await player.locator('[data-rest-dice]').fill('1');await click(player,'Avsluta kort vila');
  await player.waitForFunction(()=>Number(document.querySelector('.character-caption .tag:nth-child(2)')?.textContent.match(/(\d+)\//)?.[1])>2);
  await click(player,'Avsluta lång vila');await player.waitForFunction(()=>document.querySelector('.character-caption .tag:nth-child(2)')?.textContent.includes('10/10 HP'));
  assert.equal(await player.evaluate(()=>localStorage.getItem('aventyrsbordet-character-desk-v8')),null,'player storage is separated from the DM character desk');
  assert.equal(await player.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'player desk fits a mobile viewport');
  assert.deepEqual(errors,[]);console.log('PASS: canonical GUI, canvas character pin, player-only route, save validation, XP progression, derived stats, share/import, attack setup, short/long rest and mobile layout.');
}finally{await browser?.close();server.closeAllConnections();await new Promise(done=>server.close(done));}
