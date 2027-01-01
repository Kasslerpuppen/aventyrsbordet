// The product intent resolver filters actual compatible plans before choosing
// one. It does not construct story text or promise additional scenes.
import {scopes,unpack} from './optimal10/edition.js';
import {optimal04 as modern} from './optimal04/api.js';
import {books,activeBooks as polishedCatalog,origins} from './optimal10/shelf.js';
import {experienceProfiles} from './optimal04/content/revision3/preferences.js';
import {families} from './optimal04/contracts.js';
import {optimalLiterary as legacy} from './optimal03/l2/acceptance/api.js';
import {optimalStories,generateOptimal04} from './optimal04/product-entry.js';
import {picker,invariant} from './optimal02/world.js';
export const intentLabels=Object.freeze({
 scope:scopes,
 experience:{investigation:'Undersökning',negotiation:'Förhandling',rescue:'Räddning',exploration:'Utforskning',dilemma:'Svåra val',coordination:'Samordning'},
 mood:{urgent:'Brådskande',uncanny:'Förunderlig och gåtfull',hopeful:'Hoppfull',grave:'Allvarlig'},
 stakes:{lives:'Liv och säkerhet',freedom:'Frihet och självbestämmande',home:'Hem och tillhörighet',livelihood:'Försörjning',community:'Gemenskap',realm:'Rikens framtid',truth:'Sanning och minne'},
 epicScale:{local:'Lokalt · en plats eller stad',regional:'Regionalt · flera samhällen',realm:'Ett helt rike', 'multiple-realms':'Flera riken'},
 environment:{mountain:'Berg och pass',coast:'Kust och hav',desert:'Öken och torrmarker',river:'Floder och vattenvägar',winter:'Vinterlandskap',city:'Stad',forest:'Skog',underground:'Under jord',countryside:'Landsbygd'},
 length:{short:'Kompakt',long:'Utförlig',mixed:'Blandad'}
});
const dimensions=['experience','mood','stakes','epicScale','environment'];
const any=v=>v==null||v===''||v==='Slumpa';
const stories=Object.fromEntries(optimalStories.map(s=>[s.key,s]));
const deepFreeze=o=>{if(o&&typeof o==='object'&&!Object.isFrozen(o)){Object.values(o).forEach(deepFreeze);Object.freeze(o);}return o;};
const all=deepFreeze([
 ...legacy.listIntent({}).map(x=>({...x,realm:stories[x.story].realm,family:x.format,cause:null,edition:'l2c'})),
 ...Object.entries(polishedCatalog).flatMap(([story,plans])=>Object.entries(plans).map(([cause,p])=>{const profile=experienceProfiles[origins[story]||story]?.[cause];invariant(profile,'Spelprofil saknas för '+story+'/'+cause);return {story,realm:p.realm,family:p.family,cause,edition:'library3',label:p.presentation.label,profile};}))
]);
for(const r of all)for(const k of dimensions)invariant(r.profile[k]?.length&&r.profile[k].every(v=>Object.hasOwn(intentLabels[k],v)),'Okänd spelprofil '+r.story+'/'+k);
const fields=[...dimensions,'realm','family','story','cause'];
const normalized=(k,v)=>k==='story'?String(v).replace(/^optimal-/,''):v;
function match(r,request,except){return (any(request.scope)||request.scope==='one-session'||Object.hasOwn(scopes,request.scope))&&fields.every(k=>k===except||any(request[k])||(dimensions.includes(k)?r.profile[k].includes(request[k]):r[k]===normalized(k,request[k])));}
export function compatiblePlans(request={},except=null){return all.filter(r=>match(r,request,except));}
export function intentFacets(request={}){return Object.fromEntries(fields.map(k=>[k,[...new Set(compatiblePlans(request,k).flatMap(r=>dimensions.includes(k)?r.profile[k]:r[k]==null?[]:[r[k]]))]]));}
export function intentSummary(request={}){const rows=compatiblePlans(request);return {plans:rows.length,stories:new Set(rows.map(r=>r.story)).size,families:new Set(rows.map(r=>r.family)).size,facets:{...intentFacets(request),scope:[...Object.keys(scopes),'one-session']},compatible:rows.length>0};}
export function describeIntent(request){return dimensions.filter(k=>!any(request[k])).map(k=>intentLabels[k][request[k]]??String(request[k]));}
export function explainIncompatibility(request){if(!any(request.scope)&&request.scope!=='one-session'&&!Object.hasOwn(scopes,request.scope))return 'Okänd omfattning.';const loosen=fields.filter(k=>!any(request[k])&&compatiblePlans(request,k).length>0);const labels={scope:'omfattning',experience:'speltyp',mood:'stämning',stakes:'insats',epicScale:'episk skala',environment:'miljö',realm:'rike',family:'familj',story:'grundhistoria',cause:'orsakspaket'};return 'Inget äventyr uppfyller alla val tillsammans. '+(loosen.length?'Välj valfritt för '+loosen.map(k=>labels[k]).join(' eller ')+'.':'Bredda två eller flera av dina val.')+' Inga krav ändras automatiskt.';}
export function profileForCode(code){if(/^O05~/i.test(code))return profileForCode(unpack(code).base);if(/^O04~library[23]~/i.test(code)){const d=modern.decode(code);return all.find(r=>r.story===d.story&&r.cause===d.cause)??(books[d.story]?.[d.cause]?{story:d.story,cause:d.cause,realm:books[d.story][d.cause].realm,family:books[d.story][d.cause].family,edition:'library3',label:books[d.story][d.cause].presentation.label,profile:experienceProfiles[d.story][d.cause]}:null);}if(/^O03~/i.test(code)){const d=legacy.decode(code);return all.find(r=>r.code===d.baseCode)??null;}return null;}
export function chooseIntentCode(request={},allowedStoryKeys=null){
 const raw=String(request.seed??'').trim();invariant(!/^O0[1-5][.~]|^(?:F39|V19)[:\-]/i.test(raw),'En befintlig kod ska öppnas separat, inte väljas på nytt.');
 const pool=compatiblePlans(request).filter(row=>allowedStoryKeys==null||allowedStoryKeys.includes(row.story));invariant(pool.length,explainIncompatibility(request));
 invariant(any(request.length)||Object.hasOwn(intentLabels.length,request.length),'Okänd detaljnivå');
 const seed=raw||globalThis.crypto.randomUUID();const selectedStory=picker(seed+'|intent-story')([...new Set(pool.map(r=>r.story))]);
 const row=picker(seed+'|intent-plan')(pool.filter(r=>r.story===selectedStory));
 const experience=request.experience,tone=request.tone||({urgent:'dark',uncanny:'dark',hopeful:'human',grave:'human'}[request.mood]);
 const options={story:row.story,seed,length:request.length||'long',...(tone?{tone}:{}),...(request.layout||experience==='rescue'?{layout:request.layout||'service'}:{}),...(request.person||['negotiation','investigation','exploration'].includes(experience)?{person:request.person||(experience==='negotiation'?'keeper':'guide')}:{}),...Object.fromEntries(['entrance','middle','finale','item','portrait','motif'].filter(k=>!any(request[k])).map(k=>[k,request[k]]))};
 const code=row.edition==='library3'?modern.selectPolished({...options,cause:row.cause}):legacy.select({...options,baseCode:row.code});
 return {code:request.scope==='one-session'?code:'O05~'+(any(request.scope)?'adventure':request.scope)+'~'+code,row};
}
export function generateDesiredAdventure(request={},allowedStoryKeys=null){const {code,row}=chooseIntentCode(request,allowedStoryKeys);const out=generateOptimal04({seed:code});const meta=out.adventure.generatedScenario;meta.seedExplicit=Boolean(String(request.seed??'').trim());meta.optimal.intent={schema:'aventyrsbordet.optimal.intent/1',requested:Object.fromEntries([...fields,'scope','length'].filter(k=>!any(request[k])).map(k=>[k,request[k]])),matched:meta.edition?{...structuredClone(row.profile),scope:[meta.edition.scope]}:structuredClone(row.profile),family:row.family,cause:row.cause};return out;}
export {families};
