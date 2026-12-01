import {expeditionEligibility as expeditionEligibility11} from './expedition11-engine.js';
import {expeditionEligibility12} from './expedition12-engine.js';
import {expeditionEligibility} from './expedition-engine.js';
import {reviewEligibility} from './review-engine.js';
import {spreadEligibility} from './spread-engine.js';
import {rescueEligibility} from './rescue-engine.js';
import {adventureEligibility} from './adventure-edition6.js';
import {compositionPlanEligibility} from './composition-rules.js';
import {blueprintPlanEligibility} from './blueprint-engine.js';

export function compositionRequirementsMarkup(a,plan,{esc,world=null,play=false,text=esc}){
  if([5,6,7,8,9,10,11,12].includes(a.situation?.contentVersion)){
    const descriptions=Object.entries(plan.requires).map(([key,value])=>(value?'':'Ska inte längre gälla: ')+a.situation.conditionLabels[key]);
    const status=(a.situation.contentVersion===12&&a.situation.config.family==='expedition'?expeditionEligibility12:a.situation.contentVersion===11?expeditionEligibility11:a.situation.contentVersion===10?expeditionEligibility:a.situation.contentVersion===9?reviewEligibility:a.situation.contentVersion===8?spreadEligibility:a.situation.contentVersion===7?rescueEligibility:a.situation.contentVersion===6?adventureEligibility:blueprintPlanEligibility)(a,plan,world??{conditions:a.situation.initialConditions});
    return '<div class="field-help"><strong>Förutsättningar:</strong><ul>'+descriptions.map(x=>'<li>'+text(x)+'</li>').join('')+'</ul>'+(status.missing.length?'<p>'+text(status.missing.join(' '))+'</p>':play?'<p>Förutsättningarna är registrerade. Notera insatsen först när den är genomförd.</p>':'')+'</div>';
  }
  if(a.situation?.contentVersion!==4)return '';
  const descriptions=Object.entries(plan.requires).map(([key,value])=>!value&&key==='routeBlocked'?'Reservens passage är säkrad eller en annan väg fungerar.':!value&&['aAvailable','bAvailable'].includes(key)?'Resursen är fortfarande bunden till verksamhetens eget arbete.':a.situation.conditionLabels[key]);
  const status=play&&world?compositionPlanEligibility(a,plan,world):null;
  return '<div class="field-help"><strong>Förutsättningar:</strong><ul>'+descriptions.map(x=>'<li>'+text(x)+'</li>').join('')+'</ul>'+(status?'<p>'+esc(status.ready?'Förutsättningarna är registrerade.':'Förutsättningar återstår innan insatsens förändringar kan registreras.')+'</p>':'')+'</div>';
}

export function compositionRemaining(a,world){
  const conditions=world.conditions;
  return ['peopleExposed','partnerWaiting'].flatMap((key,index)=>conditions[key]?[a.situation.actors.find(x=>x.key===(index?'opponent':'guide')).goal]:[]).join(' ');
}

export function compositionReading(a,scene,world){
  if(!world)return null;
  const s=a.situation,c=world.conditions;
  if(scene.key==='entry'&&!c.peopleExposed)return s.actors.find(x=>x.key==='guide').goal+' '+s.config.catalog.activities.find(x=>x.id===s.config.first).local;
  if(scene.key==='control'&&!c.partnerWaiting)return s.actors.find(x=>x.key==='opponent').goal+' '+s.config.catalog.activities.find(x=>x.id===s.config.second).local;
  if(scene.key==='source'&&!c.routeBlocked)return 'En kontrollerad väg gör det nu möjligt att föra reservresursen förbi det tidigare hindret. Utgå från om gruppen reparerade passagen eller ordnade en omväg.';
  if(scene.key==='reserve'&&!c.reserveAvailable)return 'Reservresursen har tagits i anspråk för en genomförd insats. Följ upp den avtalade avlösningen, ersättningen och återlämnandet.';
  return null;
}
