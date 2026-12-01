// Shared outcome recorder for both prototypes. It contains no story prose.
import {compositionPlanEligibility} from './composition-rules.js';
const clone=x=>structuredClone(x);
const matches=(state,requires={})=>Object.entries(requires).every(([key,value])=>state[key]===value);
const timeOK=value=>Number.isInteger(value)&&value>=0&&value<=600;
export function labGoalReached(lab,conditions){return matches(conditions,lab.adventure.situation.story.goalConditions);}
export function newAxisWorld(lab){return {fingerprint:lab.adventure.situation.fingerprint,conditions:clone(lab.adventure.situation.initialConditions),stage:0,elapsedMinutes:0,events:[]};}
function checkWorld(lab,world){
  const expected=lab.adventure.situation.initialConditions;
  if(world.fingerprint!==lab.adventure.situation.fingerprint||Object.keys(world.conditions).length!==Object.keys(expected).length||!Object.keys(expected).every(k=>typeof world.conditions[k]==='boolean')||!Number.isInteger(world.stage)||world.stage<0||world.stage>(lab.resistance.clock?.length??0)||!Number.isInteger(world.elapsedMinutes)||world.elapsedMinutes<0||!Array.isArray(world.events)||world.stage!==(lab.resistance.clock??[]).filter(step=>step.atMinutes<=world.elapsedMinutes).length||(!lab.resistance.clock&&world.elapsedMinutes!==0))throw Error('Världsläget hör inte till det här provet.');
}
function log(world,event){world.events.push({id:'event-'+(world.events.length+1),atMinutes:world.elapsedMinutes,...event});}
function reactions(lab,world){for(const r of lab.resistance.reactions)if(matches(world.conditions,r.when)&&Object.entries(r.effects).some(([k,v])=>world.conditions[k]!==v)){Object.assign(world.conditions,r.effects);log(world,{type:'reaction',text:r.text});}}
function tick(lab,world,minutes){
  if(!lab.resistance.clock)return;
  const target=world.elapsedMinutes+minutes;
  while(world.stage<lab.resistance.clock.length&&lab.resistance.clock[world.stage].atMinutes<=target){
    const step=lab.resistance.clock[world.stage++];world.elapsedMinutes=step.atMinutes;Object.assign(world.conditions,step.effects);
    const consequences=step.consequences.filter(c=>matches(world.conditions,c.when));for(const c of consequences)Object.assign(world.conditions,c.effects);
    log(world,{type:'clock',text:step.text+' '+consequences.map(c=>c.text).join(' ')});reactions(lab,world);
  }
  world.elapsedMinutes=target;
}
export function axisActionEligibility(lab,world,id,minutes){
  checkWorld(lab,world);const p=lab.adventure.situation.approaches.find(x=>x.id===id);if(!p)throw Error('Okänd insats.');
  const base=compositionPlanEligibility(lab.adventure,p,world);if(!base.ready)return base;
  const duration=minutes??p.minutes;if(!timeOK(duration))throw Error('Tiden behöver vara 0–600 hela minuter.');
  const forecast=clone(world);tick(lab,forecast,duration);
  const closed=(lab.accessKeys??['aAccess','bAccess','releaseAAllowed']).filter(key=>p.requires[key]===true&&!forecast.conditions[key]);
  return closed.length?{ready:false,missing:['Insatsen hinner inte bli klar innan stormen stoppar den. Ordna skydd eller en annan metod.']}:base;
}
export function performAxisAction(lab,world,id,{minutes}={}){
  const p=lab.adventure.situation.approaches.find(x=>x.id===id),eligibility=axisActionEligibility(lab,world,id,minutes);
  if(!eligibility.ready)throw Error('Förutsättningar återstår: '+eligibility.missing.join('; '));
  const next=clone(world);tick(lab,next,minutes??p.minutes);Object.assign(next.conditions,p.effects);
  log(next,{type:'action',action:id,text:p.success,cost:p.cost});reactions(lab,next);return next;
}
export function advanceAxisResistance(lab,world,minutes){
  checkWorld(lab,world);if(labGoalReached(lab,world.conditions))throw Error('Båda huvudmålen är redan uppnådda.');const next=clone(world),r=lab.resistance;
  if(r.clock){const duration=minutes??((r.clock[world.stage]?.atMinutes??world.elapsedMinutes+15)-world.elapsedMinutes);if(!timeOK(duration)||duration===0)throw Error('Ange 1–600 minuter.');tick(lab,next,duration);}
  else{if(!world.conditions.resistanceActive||!r.event||!matches(world.conditions,r.event.requires))throw Error('Händelsens förutsättningar gäller inte.');Object.assign(next.conditions,r.event.effects);log(next,{type:'opposition',text:r.event.text});reactions(lab,next);}
  return next;
}
