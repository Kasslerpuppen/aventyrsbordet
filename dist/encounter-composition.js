// Encounter grouping and tactical hooks are independent from XP rules, profiles and UI.
export const ENCOUNTER_COMPOSITION_VERSION='1.0.0';

export const encounterCreatureTypes=Object.freeze([
 {id:'any',label:'Alla motståndartyper'},
 {id:'aberration',label:'Avgrundsvarelser'},
 {id:'beast',label:'Djur'},
 {id:'celestial',label:'Himmelska väsen'},
 {id:'construct',label:'Konstruktioner'},
 {id:'dragon',label:'Drakar'},
 {id:'elemental',label:'Elementarvarelser'},
 {id:'fey',label:'Feväsen'},
 {id:'fiend',label:'Demoner och djävlar'},
 {id:'giant',label:'Jättar'},
 {id:'humanoid',label:'Humanoider'},
 {id:'monstrosity',label:'Monster'},
 {id:'ooze',label:'Slemmiga varelser'},
 {id:'plant',label:'Växtvarelser'},
 {id:'undead',label:'Odöda'},
 {id:'custom',label:'Egna eller okända'},
]);

const knownTypes=new Set(encounterCreatureTypes.map(type=>type.id).filter(type=>type!=='any'&&type!=='custom'));
export function creatureTypeId(profile){const type=String(profile?.creatureType??'').toLocaleLowerCase('en-US');return knownTypes.has(type)?type:'custom'}
export function composeEncounterRoster(candidates,budget,random,{creatureId='',creatureType='any'}={}){
 const eligible=candidates.filter(item=>(!creatureId||item.creature.id===creatureId)&&(creatureType==='any'||creatureTypeId(item.profile)===creatureType));
 const pool=eligible.length?eligible:candidates.filter(item=>!creatureId||item.creature.id===creatureId);
 if(!pool.length)throw Error('Det finns inga stridsprofiler för det valda motståndet.');
 const options=[];
 for(const item of pool){const xp=Math.max(0,Number(item.profile.xp)||0);if(!xp){if(creatureId)options.push({item,count:1,total:0,ratio:0,score:1});continue;}for(let count=1;count<=6&&xp*count<=budget;count++){const ratio=xp*count/budget;if(ratio<.55)continue;const score=Math.abs(ratio-.9)+Math.max(0,count-4)*.025;options.push({item,count,total:xp*count,ratio,score});}}
 if(!options.length){const item=pool[Math.floor(random()*pool.length)];return {item,count:1,total:item.profile.xp||0,underpowered:!item.profile.xp||item.profile.xp<budget*.55,overBudget:item.profile.xp>budget};}
 const best=Math.min(...options.map(option=>option.score)),shortlist=options.filter(option=>option.score<=best+.075),chosen=shortlist[Math.floor(random()*shortlist.length)];
 return {...chosen,underpowered:chosen.ratio<.55,overBudget:false};
}
