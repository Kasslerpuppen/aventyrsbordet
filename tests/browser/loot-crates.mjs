import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';

const root=path.resolve('dist');
const server=http.createServer(async(req,res)=>{try{const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname),file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));if(!file.startsWith(root+path.sep))throw Error();res.setHeader('content-type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html');res.end(await fs.readFile(file))}catch{res.statusCode=404;res.end()}});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));let browser;
try{
 const options={};if(process.env.BROWSER_EXECUTABLE)options.executablePath=process.env.BROWSER_EXECUTABLE;if(process.env.USE_SPARTICUZ){const {default:chromiumPack}=await import('@sparticuz/chromium');options.executablePath=await chromiumPack.executablePath();options.args=chromiumPack.args}
 browser=await chromium.launch({...options,headless:true});const page=await browser.newPage({viewport:{width:1440,height:960}});page.setDefaultTimeout(8000);const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto(`http://127.0.0.1:${server.address().port}/`);await page.locator('[data-page-nav="campaigns"]').first().click();await page.locator('[data-new-campaign]').first().click();
 const click=label=>page.getByRole('button',{name:label,exact:true}).filter({visible:true}).first().click();
 await click('＋ Lootkista');
 const dialogStyle=await page.locator('dialog[open]').evaluate(el=>({background:getComputedStyle(el).backgroundColor,radius:getComputedStyle(el).borderRadius,header:getComputedStyle(el.querySelector('.modal-head')).borderBottomWidth,fieldBackground:getComputedStyle(el.querySelector('select')).backgroundColor,fieldRadius:getComputedStyle(el.querySelector('select')).borderRadius}));
 assert.deepEqual(dialogStyle,{background:'rgb(255, 254, 250)',radius:'20px',header:'1px',fieldBackground:'rgb(251, 250, 245)',fieldRadius:'9px'});
 await page.locator('[data-add] option').nth(2).waitFor({state:'attached'});await page.locator('[data-add]').selectOption({index:2});await click('Spara på skrivbordet');
 const crates=page.locator('.desk-pin[data-kind="Lootkista"]'),panel=page.locator('.desk-detail');assert.equal(await crates.count(),1);
 await crates.first().locator('.desk-pick').click();const itemCount=await panel.getByRole('button',{name:'Föremål',exact:true}).count();assert.ok(itemCount>=2);
 for(let i=0;i<itemCount;i++){
  await panel.getByRole('button',{name:'Föremål',exact:true}).first().click();await click('Bekräfta och skapa länk');
  assert.match(await page.locator('dialog[open] textarea').inputValue(),/#gift=/);await click('Tillbaka till kistan');
  assert.equal(await panel.getByRole('button',{name:'Visa länk',exact:true}).count(),i+1);
 }
 await panel.getByRole('button',{name:'Pengakort',exact:true}).click();await click('Bekräfta och skapa länk');assert.match(await page.locator('dialog[open] textarea').inputValue(),/#gift=/);await click('Tillbaka till kistan');
 assert.equal(await panel.getByRole('button',{name:'Visa länk',exact:true}).count(),itemCount+1);
 await panel.getByRole('button',{name:'Visa länk',exact:true}).first().click();await click('Radera kort');assert.equal(await panel.getByRole('button',{name:'Visa länk',exact:true}).count(),itemCount);
 await click('Radera lootkista');assert.equal(await crates.count(),0);
 const savedCrates=await page.evaluate(()=>Object.keys(localStorage).filter(key=>key.startsWith('avbord-loot-v1-')).flatMap(key=>JSON.parse(localStorage.getItem(key)).crates??[]).length);
 await click('＋ Lootkista');await click('Öppna kista');await page.locator('dialog[open] .loot-crate-panel').waitFor();await click('Skapa delningslänk');assert.match(await page.locator('dialog[open] textarea').inputValue(),/#gift=/);await click('Tillbaka till kistan');await click('Skapa delningslänk');assert.match(await page.locator('dialog[open] textarea').inputValue(),/#gift=/);
 const remaining=await page.evaluate(()=>Object.keys(localStorage).filter(key=>key.startsWith('avbord-loot-v1-')).flatMap(key=>JSON.parse(localStorage.getItem(key)).crates??[]).length);assert.equal(remaining,savedCrates);
 assert.deepEqual(errors,[]);console.log('PASS return-to-crate navigation, sequential item and money sharing, sent-card deletion and one-time sharing');
}finally{await browser?.close();server.close()}
