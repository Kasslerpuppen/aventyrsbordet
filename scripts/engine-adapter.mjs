import {generateSituationAdventure,createInitialState,resolveText,validateState} from '../dist/model.js';
import {checkSituation} from '../dist/causal-engine.js';
import {causalStoryMarkup} from '../dist/causal-view.js';
import {sceneOptionsMarkup} from '../dist/situation-view.js';
export const families=['recovery','defense','conflict','menace','dependency','rescue','spread','expedition','spread-legacy'];
const uuid=/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;
// Preserve the reference graph; replace only UUID identities, never names or facts.
export function normalize(value){const ids=new Map();const string=s=>s.replace(uuid,id=>{if(!ids.has(id))ids.set(id,`identity-${ids.size+1}`);return ids.get(id);});
 const walk=x=>Array.isArray(x)?x.map(walk):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().filter(k=>!(['createdAt','updatedAt','at'].includes(k)&&typeof x[k]==='string'&&/^\d{4}-\d\d-\d\dT/.test(x[k]))).map(k=>[string(k),walk(x[k])])):typeof x==='string'?string(x):x;return walk(value);}
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function observe(config){const errors=[];const record={seed:config.seed,config:Object.fromEntries(Object.entries(config).filter(([k])=>k!=='seed')),story:config.family,errors};try{
 const d=generateSituationAdventure(config),a=d.adventure,s=a.situation,state=createInitialState(),text=x=>resolveText(x,a,state,d);
 if(!checkSituation(a).passed)errors.push('ENGINE_CONTRACT');state.draft=d;
 try{validateState(JSON.parse(JSON.stringify(state)));}catch{errors.push('BACKUP_VALIDATION');}
 if(!a.hook||!s.goal||!a.scenes.length||a.scenes.some(x=>!x.title||!x.read))errors.push('REQUIRED_FIELD');
 const o={esc,text,btn:()=>'',parts:'',footer:'',party:'Gruppen',displayDate:()=>'',sceneOptions:scene=>sceneOptionsMarkup(a,scene,o)};
 const html=causalStoryMarkup(a,o);
 if(/\[(?:(?:site|object|person|group|support|fl|ctx)\.[^\]]+|guide|witness|opponent)\]/.test(html))errors.push('UNRESOLVED_TOKEN');
 if(/\bundefined\b/.test(html))errors.push('UNDEFINED_RENDER');
 Object.assign(record,{output:normalize(d),npc:a.cast.map(slot=>d.npcs.find(n=>n.id===slot.npcId)?.name),start:text(a.hook),first_scene:text(a.scenes[0].read),
 structure:normalize({family:s.config.family,goal:s.goal,cause:s.cause,focus:s.focus,actors:s.actors,edges:s.edges,approaches:s.approaches,initialConditions:s.initialConditions,threat:s.threat,endings:s.endings}),
 selected:Object.fromEntries(Object.entries(s.config).filter(([k])=>!['catalog','strengths'].includes(k))),
 review:{goal:text(s.goal),truth:text(a.secret),actors:s.actors.map(x=>({role:x.label,goal:text(x.goal),knowledge:text(x.knowledge),limit:text(x.limit)})),scenes:a.scenes.map(x=>({title:text(x.title),read:text(x.read),action:text(x.text),clue:text(x.clue),challenge:text(x.challenge)})),approaches:s.approaches.map(x=>({id:x.id,action:text(x.action),requires:x.requires,effects:x.effects})),pressure:s.threat}});
 }catch(e){errors.push('RUNTIME_EXCEPTION');record.exception=e.message;}return record;}
export function cases(perFamily=10){return families.flatMap((family,f)=>Array.from({length:perFamily},(_,i)=>{const frame=i===perFamily-1&&perFamily>1?0:i;return({engine:3,contentVersion:11,family,seed:`web-baseline-${family}-${i+1}`,terrain:['Skog','Stad','Ruin','Kust'][frame%4],theme:['Mysterium','Hjältedåd','Intrig'][(frame+f)%3],danger:['Låg','Medel','Hög'][(frame+f)%3],length:frame%2?'Längre äventyr':'Kort äventyr'});}));}
