import {materializeBlueprint,validateBlueprintBindings} from './blueprint-world.js';
import {expeditionValues} from './expedition11-rules.js';
const copy=structuredClone;
const geometries={
 ring:{names:{gate:'Ringporten',control:'Sidokammaren',source:'Rundsalen',witness:'Bakre valvet'},intro:'En öppen gård omges av salar. En låg gång fortsätter bakom den innersta salens vägg.',rest:'på den runda stenbänken',exit:'En låg öppning leder ut bakom gården. Ovanför valvet sitter en lucka till en högre stig på andra sidan höjden.'},
 levels:{names:{gate:'Schaktporten',control:'Övre avsatsen',source:'Djupsalen',witness:'Nedre valvet'},intro:'Ett djupt schakt delar ruinen. En avsats går över den ristade dörren och en balkong löper längs den inre salen.',rest:'på stenbordet under balkongen',exit:'En låg öppning går ut bakom schaktets nedersta trappa. Ovanför den finns ett fönster och en hög berghylla som fortsätter till andra sidan höjden.'},
 wings:{names:{gate:'Broporten',control:'Västra flygeln',source:'Inre salen',witness:'Östra flygeln'},intro:'Två flyglar möts vid en sprucken bro. Under bron finns en låg gång med omärkta väggar.',rest:'på stenbordet vid den bortre väggen',exit:'Den östra flygelns bakre dörr leder till andra sidan höjden. Ovanför dörren finns en fönsterlucka och en hög avsats som kan nås med repstege.'}
};
export function expeditionProfiles(data){
 const v=expeditionValues(data.situation.config),g=copy(geometries[v.layout.geometry]);if(!g)throw Error('Planlösningen saknar en fysisk profil.');
 if(v.law.environmentalAccess)g.intro+=' '+v.law.siteFeature;
 const places=data.situation.locations.map(site=>({id:'exp-'+v.layout.geometry+'-'+site.key,label:site.key==='entry'?'Byn':g.names[site.key],caps:['land','expedition11','geometry-'+v.layout.geometry,site.key,...v.layout.provides],layouts:['open'],preposition:site.key==='entry'||site.key==='source'||site.key==='control'&&v.layout.geometry!=='levels'||site.key==='witness'&&v.layout.geometry==='wings'?'i':site.key==='control'?'på':'vid',description:site.key==='entry'?'En by där gruppen kan förbereda färden och möta dem som väntar.':g.intro,features:{focusRest:g.rest,farExit:g.exit,tools:'rep, hävstänger, en slägga, torr kåda, vatten och en polerad metallskiva',approach:g.intro}}));
 const object=(id,kind,caps,definite,description)=>({id,kind,caps,definite,indefinite:definite,description,subject:definite[0].toLocaleUpperCase('sv-SE')+definite.slice(1)});
 const objects=[object('heat-seed','expeditionRelic',['portable','storedHeat'],'sommarfröet','En glödande sten som håller sin värme utan att brinna ned. Den behöver beröra marken för att tina den.'),object('hearth-stone','expeditionRelic',['portable','storedHeat'],'härdstenen','En varm sten som kan leda sin värme genom gamla stenrännor ut i frusen jord.'),object('mist-beacon','expeditionBeacon',['stationary','guidance'],'dimfyren','Ett fast ljusverk med en brännare, vridbart fäste och ett stort glas som kan rikta ljus genom övernaturlig dimma.'),object('road-lantern','expeditionBeacon',['stationary','guidance'],'ledljuset','Ett ljusverk på en fast sockel. Dess glas visar resande en väg genom tät och förvillande dimma.'),object('memory-stone','expeditionAnchor',['echoBound','breakable'],'minnesstenen','En sten med ett tecken som binder ett minne till platsen.'),object('name-tablet','expeditionAnchor',['echoBound','breakable'],'namnplattan','En stenplatta med ett ristat namn. Den håller den dödas sista minne kvar.'),object('root-bear','expeditionBeast',['territorial'],'rotbjörnen','Ett stort pälsdjur som vaktar sina ungar och söker föda utanför boet.'),object('cave-badger','expeditionBeast',['territorial'],'grottgrävlingen','En väldig grävling som håller sina ungar i en torr sidokammare.')];
 return{places,objects,support:[]};
}
export function refreshExpeditionBindings(a,places){
 for(const [key,b]of Object.entries(a.bindings.places)){const card=places.find(p=>p.id===b.entityId),profile=card?.blueprintProfile;if(!card||!profile)continue;b.name=card.name;b.preposition=profile.preposition;b.features=copy(profile.features);b.geography=key==='entry'?'hemorten':'i samma ruin, en halv dags färd från '+a.settlement;}
 a.bindings.region={name:a.settlement};
}
export function materializeExpedition(data,options){
 const world=materializeBlueprint(data,{...options,profiles:expeditionProfiles(data)});
 for(const [key,b]of Object.entries(world.bindings.places)){const card=world.places.find(p=>p.id===b.entityId);card.name=key==='entry'?options.settlement:card.blueprintProfile.label;card.description=key==='entry'?card.blueprintProfile.description:data.situation.locations.find(p=>p.key===key).see;b.name=card.name;}
 for(const object of Object.values(world.bindings.objects))object.pronoun=object.id==='heat-seed'?'det':'den';
 for(const actor of data.situation.actors){const npc=world.npcs.find(n=>n.id===world.cast.find(c=>c.key===actor.key).npcId);npc.manifestation=actor.form??'living';world.cast.find(c=>c.key===actor.key).manifestation=npc.manifestation;}
 for(const [key,g]of Object.entries(world.bindings.groups)){g.name=key==='rivals'?'det andra upptäcktsföljet':'de väntande i '+options.settlement;g.subject=g.name[0].toLocaleUpperCase('sv-SE')+g.name.slice(1);}
 refreshExpeditionBindings({bindings:world.bindings,settlement:options.settlement},world.places);return world;
}
export function validateExpeditionBindings(a,npcs,places){return validateBlueprintBindings(a,npcs,places)&&a.bindings.region?.name===a.settlement&&a.situation.actors.every(actor=>{const npc=npcs.find(n=>n.id===a.cast.find(c=>c.key===actor.key)?.npcId);return npc&&(npc.manifestation??'living')===(actor.form??'living');});}
