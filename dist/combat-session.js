import {createCombat,normalizeCombat} from './combat-model.js';

export const COMBAT_SESSION_CONTRACT='aventyrsbordet.combat-session';
export const COMBAT_SESSION_VERSION='1.2.0';
export const LEGACY_COMBAT_SESSION_VERSIONS=['1.0.0','1.1.0'];

export function createCombatSession({id,name,parent=null,planId=null,combatState=createCombat(),createdAt=new Date().toISOString(),encounter=null}={}){
 if(typeof id!=='string'||!id||typeof name!=='string'||!name.trim())throw Error('Striden behöver en intern identitet och ett visningsnamn.');
 return {contract:COMBAT_SESSION_CONTRACT,version:COMBAT_SESSION_VERSION,id,type:'Strid',name:name.trim(),parent:typeof parent==='string'&&parent?parent:null,...(typeof planId==='string'&&planId?{planId}:{}),createdAt:String(createdAt),combatState:normalizeCombat(combatState),...(encounter?{encounter:structuredClone(encounter)}:{})};
}

export function normalizeCombatSession(raw){
 if(!raw||typeof raw!=='object'||typeof raw.id!=='string'||!raw.id||typeof raw.name!=='string'||!raw.name.trim())throw Error('Stridssessionen saknar identitet eller namn.');
 if(raw.contract&&raw.contract!==COMBAT_SESSION_CONTRACT||raw.version&&![...LEGACY_COMBAT_SESSION_VERSIONS,COMBAT_SESSION_VERSION].includes(raw.version))throw Error('Stridssessionens formatversion stöds inte.');
 return createCombatSession({...raw,id:raw.id,name:raw.name,parent:typeof raw.parent==='string'?raw.parent:null,planId:raw.planId,combatState:raw.combatState??createCombat(),createdAt:raw.createdAt??new Date().toISOString()});
}
