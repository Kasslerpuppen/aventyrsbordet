import {effectiveCharacter} from './character-items.js';
import {normalizeResources} from './character-rules.js';
import {normalizeRecords} from './character-records.js';

export const CHARACTER_REST_VERSION='character-rest-v1.1.0';
const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
export function finishRest(character,kind,{hitDiceToSpend=0,random=Math.random}={}){
  if(kind!=='short'&&kind!=='long')throw Error('Välj kort eller lång vila.');
  const next=structuredClone(character),results=[];
  next.resources=normalizeResources(next.resources).map(resource=>{
    if(resource.recovery==='manual'||kind==='short'&&resource.recovery!=='short')return resource;
    const restored=resource.maximum-resource.current;
    if(restored)results.push(`${resource.name}: +${restored}`);
    return {...resource,current:resource.maximum};
  });
  next.featureEntries=normalizeRecords('features',next.featureEntries).map(feature=>{
    if(feature.recovery==='manual'||kind==='short'&&feature.recovery!=='short')return feature;
    const restored=feature.maximum-feature.uses;if(restored)results.push(`${feature.name}: +${restored}`);return {...feature,uses:feature.maximum};
  });
  if(kind==='short'){
    const count=Number(hitDiceToSpend);
    if(!Number.isInteger(count)||count<0||count>Number(next.hitDiceRemaining??0))throw Error('Antalet tärningar överstiger dina återstående Hit Dice.');
    const die=Number(next.hitDieSize??8),constitution=Math.floor((Number(effectiveCharacter(next).constitution??10)-10)/2);
    let regained=0;
    for(let i=0;i<count;i++)regained+=Math.max(0,1+Math.floor(random()*die)+constitution);
    const actual=Math.min(Math.max(0,regained),Math.max(0,Number(next.maxHp??0)-Number(next.hp??0)));
    next.hp=clamp(Number(next.hp??0)+actual,0,Number(next.maxHp??0));
    next.hitDiceRemaining=Number(next.hitDiceRemaining??0)-count;
    if(count)results.push(`Hit Dice: −${count} · HP: +${actual}`);
  }else{
    next.hp=Number(next.maxHp??next.hp??0);next.tempHp=0;next.deathSaves='';
    const total=Number(next.hitDiceTotal??next.level??0),remaining=Number(next.hitDiceRemaining??0),recovered=Math.min(total-remaining,Math.max(1,Math.floor(total/2)));
    next.hitDiceRemaining=remaining+Math.max(0,recovered);
    next.exhaustion=Math.max(0,Number(next.exhaustion??0)-1);
    results.push('HP återställda · resurser för lång vila återställda');
    if(recovered)results.push(`Hit Dice: +${recovered}`);
  }
  return {character:next,summary:results.length?results.join(' · '):(kind==='short'?'Kort vila avslutad. Inga resurser behövde återställas.':'Lång vila avslutad.')};
}
