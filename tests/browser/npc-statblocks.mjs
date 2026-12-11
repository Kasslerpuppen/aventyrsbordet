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
 const options={};
 if(process.env.USE_SPARTICUZ){const {default:c}=await import('@sparticuz/chromium');options.executablePath=await c.executablePath();options.args=c.args;}
 browser=await chromium.launch({...options,headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});page.setDefaultTimeout(10000);
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto(`http://127.0.0.1:${server.address().port}/`);
 await page.locator('#workspace').waitFor({state:'visible'});
 const openGenerator=async tab=>{
  if(!(await page.locator('#generator-overlay').isVisible())){
   await page.locator('[data-page-nav="create"]').first().click();
   await page.locator('#open-generators').click();
  }
  if(tab)await page.locator(`[data-generator-tab="${tab}"]`).click();
 };
 const local=async()=>page.evaluate(()=>JSON.parse(localStorage.getItem('avbord-ui-campaigns-v2')));
 const generate=async()=>{await page.locator('#generator-form button[type=submit]').click();await page.locator('[data-save-generated]').waitFor();};

 await openGenerator('person');
 await generate();
 assert.ok(await page.locator('#generator-result .npc-stat-block').count(),'standalone NPC preview shows a statblock');
 const standaloneName=await page.locator('#generator-result h3').innerText();
 await page.locator('[data-save-generated]').click();
 const standalone=await page.locator('#editor-panel .npc-profile .npc-stat-block').count();
 assert.equal(standalone,1,'saved standalone NPC opens with its editable statblock');
 const firstCampaign=(await local())[0],standaloneItem=firstCampaign.items.find(item=>item.type==='Person'&&item.name===standaloneName);
 assert.ok(standaloneItem?.rules?.statBlock);
 const standaloneId=standaloneItem.id,profileId=standaloneItem.rules.profileId;
 await page.locator('#editor-panel [data-npc-stat-path="statBlock.armorClass"]').fill('19');
 assert.equal((await local())[0].items.find(item=>item.id===standaloneId).rules.statBlock.armorClass,19);
 await page.reload();await page.locator('#campaign-detail-page.active').waitFor();
 const restored=await page.evaluate(id=>JSON.parse(localStorage.getItem('avbord-ui-campaigns-v2')).flatMap(c=>c.items).find(item=>item.id===id),standaloneId);
 assert.equal(restored.rules.profileId,profileId);assert.equal(restored.rules.statBlock.armorClass,19,'edited statblock survives page reload');
 const standaloneRow=page.locator(`[data-item="${standaloneId}"] .tree-item`);await standaloneRow.waitFor();await standaloneRow.click();
 await page.locator('#editor-panel .npc-profile .npc-stat-block').waitFor();
 assert.equal(await page.locator('#editor-panel [data-npc-stat-path="statBlock.armorClass"]').inputValue(),'19');
 console.log('PASS standalone NPC save, edit, reload and reopen');

 await openGenerator('adventure');
 await page.locator('#generator-form select[name="format"]').selectOption('journey');
 await generate();
 assert.ok(await page.locator('#generator-result .generator-person-stat .npc-stat-block').count(),'adventure cast preview shows statblocks');
 const adventureTitle=await page.locator('#generator-result h3').innerText();
 await page.locator('[data-save-generated]').click();
 let saved=await local();
 let campaign=saved.find(item=>item.items.some(entry=>entry.type==='Äventyr'&&entry.name===adventureTitle));
 const adventure=campaign.items.find(item=>item.type==='Äventyr'&&item.name===adventureTitle);
 const castPeople=campaign.items.filter(item=>item.type==='Person'&&item.sourceNpcId&&item.generatedRole);
 assert.ok(castPeople.length>0&&castPeople.every(person=>person.rules?.statBlock),'adventure cast is saved as person cards with rules and story roles');
 const castIds=castPeople.map(person=>person.id);
 await page.reload();await page.locator('#workspace').waitFor({state:'visible'});
 saved=await local();campaign=saved.find(item=>item.id===campaign.id);
 assert.ok(castIds.every(id=>campaign.items.find(item=>item.id===id)?.rules?.statBlock),'adventure cast statblocks survive reload');
 await page.evaluate(({campaignId,itemId})=>{history.pushState({avDesk:{page:'campaign',campaign:campaignId,desk:'root',item:itemId}},'');dispatchEvent(new PopStateEvent('popstate',{state:history.state}))},{campaignId:campaign.id,itemId:castIds[0]});
 await page.locator('#editor-panel .npc-profile .npc-stat-block').waitFor();
 console.log('PASS adventure cast persistence and reload');

 await openGenerator('place');
 await page.locator('#generator-form select[name="type"]').selectOption('inn');
 await page.locator('#generator-form select[name="size"]').selectOption('2');
 await generate();
 assert.ok(await page.locator('#generator-result .generator-person-stat .npc-stat-block').count(),'place preview shows staff statblocks');
 const placeName=await page.locator('#generator-result h3').innerText();
 await page.locator('[data-save-generated]').click();
 saved=await local();campaign=saved[0];
 const place=campaign.items.find(item=>item.type==='Plats'&&item.name===placeName);
 assert.ok(place);
 const staff=[...(place.placeData.staff??[]),...(place.placeData.businesses??[]).flatMap(business=>business.staff??[])];
 assert.ok(staff.length>0);
 const staffIds=staff.map(person=>person.personCardId);
 const staffCards=staffIds.map(id=>campaign.items.find(item=>item.id===id));
 assert.ok(staffCards.every(person=>person?.parent===place.id&&person.rules?.statBlock&&person.professionId&&person.generatedRole),'staff statblocks are editable person cards linked to their place');
 await page.reload();await page.waitForFunction(()=>document.querySelector('#campaign-detail-page').classList.contains('active')||document.querySelector('#workspace').style.display==='flex'||document.querySelector('#create-page').classList.contains('active'));
 saved=await local();campaign=saved.find(item=>item.id===campaign.id);
 const reloadedStaff=staffIds.map(id=>campaign.items.find(item=>item.id===id));
 assert.ok(reloadedStaff.every(person=>person?.rules?.statBlock),'place staff statblocks survive reload');
 await page.evaluate(({campaignId,itemId})=>{history.pushState({avDesk:{page:'campaign',campaign:campaignId,desk:'root',item:itemId}},'');dispatchEvent(new PopStateEvent('popstate',{state:history.state}))},{campaignId:campaign.id,itemId:staffIds[0]});
 await page.locator('#editor-panel .npc-profile .npc-stat-block').waitFor();
 console.log('PASS place staff linked person cards survive reload and open');
 assert.deepEqual(errors,[],'NPC generation and statblock editing have no browser errors');
 console.log('PASS no page errors');
}finally{await browser?.close();server.close();}
