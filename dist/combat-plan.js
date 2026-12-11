import {createCombat,normalizeCombat} from './combat-model.js';

export const COMBAT_PLAN_CONTRACT='aventyrsbordet.combat-plan';
export const COMBAT_PLAN_VERSION='1.0.0';

export function createCombatPlan({id,name='Stridsupplägg',parent=null,combatState=createCombat(),createdAt=new Date().toISOString(),encounter=null}={}){
 if(typeof id!=='string'||!id)throw Error('Stridsupplägget saknar intern identitet.');
 return {contract:COMBAT_PLAN_CONTRACT,version:COMBAT_PLAN_VERSION,id,type:'Stridsupplägg',name:String(name||'Stridsupplägg').trim()||'Stridsupplägg',parent:typeof parent==='string'&&parent?parent:null,createdAt:String(createdAt),combatState:normalizeCombat(combatState),...(encounter?{encounter:structuredClone(encounter)}:{})};
}

export function normalizeCombatPlan(raw){
 if(!raw||typeof raw!=='object'||typeof raw.id!=='string'||!raw.id)throw Error('Stridsupplägget saknar intern identitet.');
 if(raw.contract&&raw.contract!==COMBAT_PLAN_CONTRACT||raw.version&&raw.version!==COMBAT_PLAN_VERSION)throw Error('Stridsuppläggets formatversion stöds inte.');
 return createCombatPlan({...raw,id:raw.id,name:raw.name,parent:typeof raw.parent==='string'?raw.parent:null,combatState:raw.combatState??createCombat(),createdAt:raw.createdAt??new Date().toISOString()});
}
