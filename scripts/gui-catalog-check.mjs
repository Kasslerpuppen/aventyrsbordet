import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {scenarioStories,emptyAdventureCatalogMessage} from '../dist/generator-engine.js';
const root=path.resolve('dist');
const server=http.createServer(async(req,res)=>{try{
 const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
 if(!file.startsWith(root+path.sep))throw Error();
 res.setHeader('content-type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html');
 res.end(await fs.readFile(file));
}catch{res.statusCode=404;res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 const options=process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{};
 if(process.env.USE_SPARTICUZ){const {default:c}=await import('@sparticuz/chromium');options.executablePath=await c.executablePath();options.args=c.args;}
 browser=await chromium.launch({...options,headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 await page.goto(process.env.GUI_PREVIEW_URL||`http://127.0.0.1:${server.address().port}/`);
 await page.locator('#workspace').waitFor({state:'visible'});
 await page.locator('[data-page-nav="create"]').first().click();
 await page.locator('#open-generators').click();
 await page.locator('#generator-form select[name="format"]').selectOption('optimal');
 const offered=await page.locator('#generator-form select[name="story"] option').evaluateAll(options=>options.map(o=>o.value));
 assert.deepEqual(offered,['Slumpa',...scenarioStories.map(story=>story.id)]);
 const submit=page.locator('#generator-form button[type=submit]');
 assert.equal(await submit.isEnabled(),Boolean(scenarioStories.length));
 if(!scenarioStories.length){
  assert.ok(await page.getByText(emptyAdventureCatalogMessage,{exact:true}).isVisible());
  assert.equal(await page.locator('[data-save-generated]').count(),0);
 }
 // Verify that the other tabs still work through the actual unmodified app.
 for(const tab of ['person','place']){
  await page.locator(`[data-generator-tab="${tab}"]`).click();
  await submit.click();
  await page.locator('[data-save-generated]').waitFor();
  await page.locator('[data-save-generated]').click();
  await page.locator('#generator-overlay').waitFor({state:'hidden'});
  if(tab==='person'){
   await page.locator('[data-page-nav="create"]').first().click();
   await page.locator('#open-generators').click();
  }
 }
 await page.reload();await page.locator('#workspace').waitFor({state:'visible'});
 const types=await page.evaluate(()=>JSON.parse(localStorage.getItem('avbord-ui-campaigns-v2')||'[]').flatMap(c=>c.items.map(i=>i.type)));
 assert.ok(types.includes('Person')&&types.includes('Plats'));
 assert.ok(!types.includes('Äventyr'));
 assert.deepEqual(errors,[]);
 console.log('PASS production catalogue: '+scenarioStories.length+' stories; person/place save and reload; no page errors');
}finally{await browser?.close();server.close();}
