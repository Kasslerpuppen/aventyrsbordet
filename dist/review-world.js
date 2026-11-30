import {materializeBlueprint,validateBlueprintBindings,worldProfiles} from './blueprint-world.js';
import {rescueProfiles} from './rescue-world.js';
import {questProfiles} from './quest-world.js';
const copy=structuredClone;
const place=(id,label,caps,description,features={},preposition='vid')=>({id,label,caps:['land','work',...caps],layouts:['open'],description,features,preposition});
const controls=[
 place('review-climbing','Klätterlägret',['climbingCamp'],'Ett övergivet klätterläger nedanför en brant.',{cacheFrom:'ur packkistan på den låga klipphyllan'}),
 place('review-tunnel','Gångmynningen',['tunnelEntrance'],'En gammal gång förbinder en liten ruin med gömstället. Öppningen ligger under en omkullvält stenhäll.',{cacheFrom:'ur stenkistan vid gångens början'}),
 place('review-bell','Ödestapeln',['bellRoom'],'En övergiven klockstapel med ett torrlagt förråd under klockrummet.',{cacheFrom:'ur förrådet under klockrummet'}),
 place('review-traces','Överfallsplatsen',['wild','reviewTraces'],'En vägkrök där spår efter överfallet finns kvar.'),
 place('review-home','Byn',['shelter','settlement'],'En by där de som lyckats fly har samlats för att söka skydd.',{},'i')
];
for(const p of controls)if(p.features.cacheFrom)p.features.cacheAt=p.features.cacheFrom.replace(/^ur /,'i ').replace(/^från /,'vid ');
const general=copy(worldProfiles);
general.places.push(place('review-hearth','Härdsgården',['shelter','oldHearth'],'En gård kring byns gamla härd. Låga murar skyddar elden, och öppningarna vetter mot vägarna mellan husen.'),place('review-spring-altar','Våraltaret',['springAltar'],'Ett lågt stenaltare med gamla rännor som leder ut mot åkrarna. En hålighet i mittstenen är avsedd för en varm sten.'));
const ritual=copy(general.places.find(p=>p.id==='rune-circle'));ritual.id='review-ritual';ritual.caps.push('water');ritual.description='En ring av resta stenar med skyddsrunor och en eldskål. En vattenränna går genom gården och under de smala gångbroarna.';ritual.layouts=['entries','critical','split','changing','open'];general.places.push(ritual);
general.objects.push(
 {id:'ward-lantern',kind:'relic',caps:['repelsDead','upright'],definite:'gravlyktan',indefinite:'en gravlykta',description:'En lykta med en välsignad låga som håller de döda utanför sitt sken.',trace:'Droppar av blått vax',effect:'De dödas fotspår stannar vid en cirkel av blått vax.'},
 {id:'ward-brazier',kind:'relic',caps:['repelsDead','upright'],definite:'vaktelden',indefinite:'en liten vakteld i en bärskål',description:'En bärbar eldskål vars låga skrämmer de döda.',trace:'Blå aska och märken efter en bärställning',effect:'De dödas spår stannar utanför en ring av blå aska.'},
 {id:'spring-stone',kind:'relic',caps:['fieldWarmth','hot'],definite:'vårstenen',indefinite:'en vårsten',description:'En het sten som kan leda vårvärme från ett gammalt altare till åkrarna.',trace:'Tinade fläckar mellan släpspåren',effect:'Marken har tinat där stenen satts ner.'},
 {id:'ember-stone',kind:'relic',caps:['fieldWarmth','hot'],definite:'glödstenen',indefinite:'en glödsten',description:'En sten som bevarar sommarvärme och kan väcka frusen jord.',trace:'Brända trärester och tinade fläckar',effect:'Fruset gräs har börjat växa i spåret efter stenen.'}
);
const questObjects=copy([...rescueProfiles.objects,...questProfiles.objects.filter(p=>!['foe','counter','soulVessel'].includes(p.kind))]);
for(const p of [...general.objects,...questObjects])p.possessive=/[sxz]$/i.test(p.definite)?p.definite:p.definite+'s';
const questPlaces=[...copy(rescueProfiles.places.filter(p=>p.caps.includes('rescueDetail')&&!p.caps.includes('rescueHome')&&!p.caps.includes('rescueTrace'))),...controls];
for(const p of questPlaces)if(p.features?.approach)p.features.approach=p.features.approach.replaceAll('fångarnas rum','de inre rummen');
export function profilesForReview(data){
 if(data.situation.config.family==='dependency')return{objects:[],groups:[],support:[],places:data.situation.locations.map(site=>place('dependency-'+site.key,site.name,data.situation.requirements.places[site.key].requires,site.see))};
 if(['menace','expedition'].includes(data.situation.config.family))return{support:[],objects:questObjects,places:questPlaces};
 return general;
}
export function refreshReviewBindings(a,places){
 const c=a.situation.config;
 for(const [key,b]of Object.entries(a.bindings.places)){
  const card=places.find(p=>p.id===b.entityId),profile=card?.blueprintProfile;if(!card||!profile)continue;
  b.name=card.name;b.preposition=profile.preposition??'vid';b.features=copy(profile.features??{});
  b.geography=key==='entry'?'i '+a.settlement:key==='control'?'en kort färd väster om '+a.settlement:key==='source'?'ett par timmars färd norr om '+a.settlement:'strax utanför '+a.settlement;
  if(key==='source'&&['menace','expedition'].includes(c.family)){
   const barrier=c.catalog.axes.find(a=>a.key==='barrier').options.find(p=>p.id===c.barrier);
   b.features.routeWork=profile.features[barrier.opensRoute?'crossingWork':'climbWork'];
   if(c.catalog.axes.find(a=>a.key==='clock').options.find(p=>p.id===c.clock).environmental)b.features.escapeWork+=' Märk ut en väg på höjden där vatten och ras inte når fram.';
  }
 }
 for(const [key,need]of Object.entries(a.situation.requirements.objects))if(need.bindTo&&a.bindings.objects[key])a.bindings.objects[key].boundTo??=a.bindings.objects[need.bindTo]?.entityId;
 for(const [key,g]of Object.entries(a.bindings.groups))if(['first','second'].includes(key)){
  const r=c.catalog.axes.find(a=>a.key==='resource').options.find(r=>r.id===c.resource),next=key==='first'?r.firstName:r.secondName;
  if(next&&g.name===g.roleName){g.name=next;g.subject=next[0].toLocaleUpperCase('sv-SE')+next.slice(1);g.possessive=/[sxz]$/i.test(next)?next:next+'s';g.roleName=next;}
 }
 a.bindings.region={name:a.settlement};
}
export function materializeReview(data,options){
 const used=new Set(),choose=pool=>{const fresh=pool[0]?.layouts?pool.filter(p=>!used.has(p.label)):pool,p=options.choose(fresh.length?fresh:pool);if(p.layouts)used.add(p.label);return p;};
 const world=materializeBlueprint(data,{...options,choose,profiles:profilesForReview(data)}),names=new Set();
 for(const [key,b]of Object.entries(world.bindings.places)){
  const card=world.places.find(p=>p.id===b.entityId),profile=card.blueprintProfile;let name=profile.label;
  if(key==='entry'&&['menace','expedition'].includes(data.situation.config.family))name=options.settlement;
  if(names.has(name))name=name+' vid norra stigen';names.add(name);card.name=name;b.name=name;
 }
 for(const [key,g]of Object.entries(world.bindings.groups)){
  const need=data.situation.requirements.groups[key];
  if(need.type==='undead')g.name='den vandrande dödsskaran';
  if(key==='hostile'&&need.type==='armed')g.name='rövarbandet';
  if(['first','second'].includes(key)){const c=data.situation.config,r=c.catalog.axes.find(a=>a.key==='resource').options.find(r=>r.id===c.resource);g.name=(key==='first'?r.firstName:r.secondName)??g.name;}
  g.subject=g.name[0].toLocaleUpperCase('sv-SE')+g.name.slice(1);g.possessive=/[sxz]$/i.test(g.name)?g.name:g.name+'s';
  g.roleName=g.name;
 }
 const a={situation:data.situation,bindings:world.bindings,settlement:options.settlement};refreshReviewBindings(a,world.places);return world;
}
export function validateReviewBindings(a,npcs,places){return validateBlueprintBindings(a,npcs,places)&&a.bindings.region?.name===a.settlement&&Object.values(a.bindings.places).every(b=>typeof b.preposition==='string'&&typeof b.geography==='string')&&Object.entries(a.situation.requirements.objects).every(([key,need])=>!need.bindTo||a.bindings.objects[key].boundTo===a.bindings.objects[need.bindTo]?.entityId);}
