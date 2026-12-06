import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('dist');
const server=http.createServer(async(req,res)=>{try{const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));if(!file.startsWith(root+path.sep))throw Error();res.setHeader('content-type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html');res.end(await fs.readFile(file))}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 const executablePath=process.env.BROWSER_EXECUTABLE;
 const options=executablePath?{executablePath}:{};
 if(process.env.USE_SPARTICUZ){const {default:c}=await import('@sparticuz/chromium');options.executablePath=await c.executablePath();options.args=c.args;}
 browser=await chromium.launch({...options,headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});page.setDefaultTimeout(10000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(`http://127.0.0.1:${server.address().port}/`);
 await page.locator('[data-page-nav="create"]').first().click();
 await page.locator('#open-generators').click();
 for(const tab of ['adventure','person','place']){
  await page.locator(`[data-generator-tab="${tab}"]`).click();
  await page.locator('#generator-form button[type=submit]').click();
  await page.locator('[data-save-generated]').waitFor();
  assert.ok((await page.locator('#generator-result h3').innerText()).length>0);
  console.log('PASS generate',tab);
 }
 await page.locator('[data-generator-tab="adventure"]').click();
 await page.locator('#generator-form button[type=submit]').click();
 const title=await page.locator('#generator-result h3').innerText();
 await page.locator('[data-save-generated]').click();
 let saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('avbord-ui-campaigns-v2')));
 assert.ok(saved.some(c=>c.items.some(i=>i.type==='Äventyr'&&i.name===title)));
 await page.reload();
 assert.ok(await page.evaluate(title=>JSON.parse(localStorage.getItem('avbord-ui-campaigns-v2')).some(c=>c.items.some(i=>i.name===title)),title));
 console.log('PASS add adventure and reload');
 await page.locator('#open-dice').click();
 await page.getByRole('button',{name:'Lägg till d20',exact:true}).click();
 await page.locator('#roll-dice').click();
 assert.ok(await page.locator('#dice-stage .die-token').count()>0);
 assert.ok((await page.locator('#dice-totals').innerText()).length>0);
 console.log('PASS original dice tray');
 await page.locator('[data-close="dice-view"]').click();
 await page.screenshot({path:process.env.GUI_SCREENSHOT||'/tmp/aventyrsbordet-gui.png'});
 assert.deepEqual(errors,[]);
 console.log('PASS no page errors');
}finally{await browser?.close();server.close();}
