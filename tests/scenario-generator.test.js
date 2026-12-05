import test from 'node:test';
import assert from 'node:assert/strict';
import {
  beginScene, createInitialState, editScene, generateScenarioAdventure, recordSceneOutcome,
  resolveText, saveDraft, validateState
} from '../dist/model.js';
import {scenarioFormats, scenarioLengths, scenarioRealms, scenarioStories, setScenarioArchetypes, advanceEpicBriefPart} from '../dist/scenario-generator.js';

function chooseBaseCause(draft) {
  const a=draft.adventure, brief=a.scenario.epicBrief;
  const target=brief.pools.cause[0].label;
  for(let i=0;i<brief.pools.cause.length&&brief.causeLabel!==target;i++)advanceEpicBriefPart(a,'cause',draft.npcs);
}

const resolved = (draft, value) => resolveText(value,draft.adventure,{npcs:[],places:[]},draft);
const textValues = (draft) => {
  const {adventure:a} = draft;
  return [a.title,a.hook,a.secret,a.stakes,a.reward,...a.scenario.paragraphs,
    ...Object.values(a.scenario.fields),...a.scenes.flatMap(s=>[s.title,s.read,s.text,s.clue,s.challenge]),
    ...a.scenario.routes.flatMap(r=>[r.action,r.success,r.cost,r.setback]),
    ...a.scenario.clock.flatMap(s=>[s.trigger,s.consequence])].map(value=>resolved(draft,value));
};

test('all scenario stories bind generated cards and reproduce their texts by seed', () => {
  for(const story of scenarioStories) for(const [length] of scenarioLengths) for(let index=0;index<6;index++){
    const options={format:story.format,story:story.id,length,seed:'scenario-'+index};
    const draft=generateScenarioAdventure(options);
    const again=generateScenarioAdventure(options);
    const {adventure:a,npcs,places}=draft;
    assert.equal(a.scenario.paragraphs.length,scenarioFormats[story.format].sections.length);
    assert.deepEqual(textValues(draft),textValues(again));
    assert.deepEqual(npcs.map(n=>n.name),again.npcs.map(n=>n.name));
    assert.deepEqual(places.map(p=>p.name),again.places.map(p=>p.name));
    assert.equal(new Set([...npcs,...places].map(item=>item.name)).size,npcs.length+places.length);
    assert.equal(new Set(a.scenes.map(s=>s.placeId)).size+(a.scenario.hearths?.length??0)+(a.scenario.epicBrief?.playableRefuges?2:0),places.length);
    assert.ok(a.scenario.routes.every(route=>route.sites.every(key=>a.scenes.some(s=>s.key===key))));
    assert.ok(a.scenes.every(s=>resolved(draft,s.title)===places.find(p=>p.id===s.placeId).name));
    for(const value of textValues(draft))assert.doesNotMatch(value,/\[(?:site\.|guide\]|witness\]|opponent\]|regent\])|\{\w+\}|Okänd NPC/);
  }
  assert.throws(()=>generateScenarioAdventure({format:'investigation',story:'mountain'}),/hör till formatet/);
  assert.equal(generateScenarioAdventure({format:'investigation',story:'Slumpa'}).adventure.scenario.story,'ledger');
});

test('scenario archetypes, backup and campaign play preserve the names, places and branches',()=>{
  const state=createInitialState();
  const draft=state.draft=generateScenarioAdventure({format:'epic',story:'mountain',seed:'bokens-berg'});
  chooseBaseCause(draft);
  const a=draft.adventure;
  const before=structuredClone(draft);
  setScenarioArchetypes(a,'short',a.scenario.revision+1);
  assert.notDeepEqual(a.scenario.paragraphs,before.adventure.scenario.paragraphs);
  assert.deepEqual(a.scenario.routes,before.adventure.scenario.routes);
  assert.deepEqual(a.scenes,before.adventure.scenes);
  assert.deepEqual(draft.npcs,before.npcs);
  assert.deepEqual(draft.places,before.places);
  assert.equal(a.scenario.routes.filter(route=>!route.crisisResponse).length,4);
  assert.match(a.scenario.routes.find(r=>r.label==='Öppna hästleden').cost,/Gravarnas framtid/);
  assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
  const c=state.activeCampaignId, saved=saveDraft(state,c);
  assert.ok(draft.npcs.every(npc=>state.npcs.some(n=>n.id===npc.id)));
  assert.ok(a.scenes.every(scene=>state.places.some(place=>place.id===scene.placeId&&place.campaignIds.includes(c))));
  const stage=saved.scenes.find(s=>s.key==='alternate');
  const place=state.places.find(p=>p.id===stage.placeId);
  place.name='Nytt namn på hästleden';
  assert.equal(resolveText(stage.title,saved,state),place.name);
  assert.throws(()=>editScene(state,saved,stage.id,{...stage,placeId:''}),/platskort/);
  beginScene(state,c,saved.id,stage.id);
  recordSceneOutcome(state,c,saved.id,stage.id,{action:'Gruppen öppnade hästleden.',consequence:'Kornet kom fram. Broarna är stängda.',conclude:true});
  assert.equal(saved.status,'Avslutat');
  assert.equal(state.campaigns[0].session.records[0].outcomes.length,1);
  assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
});

test('Asktronen generates seven working hearth towns, a human regent and a playable dog encounter',()=>{
  const state=createInitialState();
  const draft=state.draft=generateScenarioAdventure({story:'hearth',seed:'asktronen'});
  const {adventure:a,npcs,places}=draft;
  const regent=npcs.find(n=>n.id===a.cast.find(slot=>slot.key==='regent').npcId);
  assert.equal(regent.profession,'regent');
  assert.equal(npcs.length,4);
  assert.ok(npcs.every(person=>person.ancestry==='Människa'));
  assert.equal(a.scenario.hearths.length,7);
  assert.ok(a.scenario.hearths.every(row=>places.some(place=>place.id===row.placeId)));
  assert.equal(a.scenario.dogs.site,'refuge');
  const opening=resolved(draft,a.scenes[0].read);
  assert.ok(opening.includes(regent.name));
  assert.match(opening,/före kvällens ringning/);
  assert.doesNotMatch(opening,/tömde sin egen härd|olydig stads härdar/);
  const c=state.activeCampaignId;
  assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
  saveDraft(state,c);
  assert.ok(a.scenario.hearths.every(row=>state.places.find(place=>place.id===row.placeId).campaignIds.includes(c)));
  assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
});

test('the realm determines the full cast, places and story details across both formats',()=>{
  const results=new Set();
  for(const [realm,profile] of Object.entries(scenarioRealms)){
    for(const story of scenarioStories){
      for(let index=0;index<4;index++){
        const options={format:story.format,story:story.id,realm,seed:'realm-'+index};
        const draft=generateScenarioAdventure(options);
        const again=generateScenarioAdventure(options);
        assert.equal(draft.adventure.scenario.realm,realm);
        assert.ok(draft.npcs.every(npc=>npc.ancestry===profile.ancestry));
        assert.deepEqual(draft.npcs.map(npc=>npc.name),again.npcs.map(npc=>npc.name));
        assert.deepEqual(draft.places.map(place=>place.name),again.places.map(place=>place.name));
        assert.equal(new Set([...draft.npcs,...draft.places].map(item=>item.name)).size,draft.npcs.length+draft.places.length);
        for(const value of textValues(draft))assert.doesNotMatch(value,/\{\w+\}|\[(?:site\.|guide\]|witness\]|opponent\]|regent\])/);
        if(story.id==='hearth')assert.match(draft.adventure.title,new RegExp(profile.hearth));
        if(story.id==='flood')assert.match(draft.adventure.secret,/tidvatten|sötvattenkällor|stormfloden/);
        if(story.id==='flood'&&index===0)results.add(draft.places[0].name);
      }
    }
  }
  assert.equal(results.size,4);
  const drawn=new Set(Array.from({length:40},(_,i)=>
    generateScenarioAdventure({story:'flood',realm:'Slumpa',seed:'slump-'+i}).adventure.scenario.realm));
  assert.deepEqual(drawn,new Set(Object.keys(scenarioRealms)));
  const state=createInitialState();
  state.draft=generateScenarioAdventure({story:'hearth',realm:'dwarf',seed:'stenfacklan'});
  saveDraft(state,state.activeCampaignId);
  assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
});

test('the flood adventure describes a fallback at the broken latch and never splits the effects of cutting the chain',()=>{
  const draft=generateScenarioAdventure({story:'flood',realm:'orc',seed:'vallprovet'});
  chooseBaseCause(draft);
  const {adventure}=draft;
  const {routes}=adventure.scenario;
  const clock=adventure.scenario.clock.filter(step=>!step.crisisUrgency);
  assert.match(clock[1].trigger,/tredje skåran ligger torr/);
  assert.match(clock[2].consequence,/djupa ebben är över/);
  const ebb=routes.find(route=>route.label==='Vänta in den djupa ebben');
  const key=routes.find(route=>route.label==='Hämta reservnyckeln');
  const cut=routes.find(route=>route.label==='Kapa kedjan');
  assert.match(ebb.setback,/inspektionsgången i krönet/);
  assert.match(key.action,/inspektionsgången från krönet/);
  assert.match(key.setback,/Faller vattnet ännu.+Har strömmen vänt/);
  assert.match(cut.success,/blir fri och .+ får tillbaka vårfloden i samma stund/);
  assert.match(cut.cost,/blir fri och .+ får tillbaka vårfloden/);
  const deal=adventure.scenes.find(scene=>scene.key==='alternate');
  assert.match(deal.challenge,/köra familjerna över krönet.+släpper med ombudet ned till kedjan/);
  assert.match(deal.challenge,/Säger gruppen nej.+packlårarna.+röja undan dem eller ta övre gången/);
});

test('fresh seeds select alternate wording while a text shuffle keeps the adventure facts',()=>{
  for(const [format,story] of [['epic','flood'],['investigation','ledger']]){
    const openings=new Set(),causes=new Set();
    for(let i=0;i<32;i++){
      const draft=generateScenarioAdventure({format,story,length:'long',seed:'archetype-'+i});
      const {paragraphs,fields}=draft.adventure.scenario;
      openings.add(format==='epic'?draft.adventure.scenario.epicBrief.crisisLabel:paragraphs[0].includes(fields.openingAlt));
      causes.add(format==='epic'?draft.adventure.scenario.epicBrief.causeLabel:paragraphs[1].includes(fields.causeAlt));
    }
    if(format==='epic'){
      assert.equal(openings.size,3);
      assert.equal(causes.size,3);
    }else{
      assert.deepEqual(openings,new Set([true,false]));
      assert.deepEqual(causes,new Set([true,false]));
    }
    const draft=generateScenarioAdventure({format,story,length:'long'});
    const before=structuredClone(draft.adventure);
    setScenarioArchetypes(draft.adventure,'long',1);
    assert.equal(draft.adventure.scenario.seedExplicit,false);
    assert.notDeepEqual(draft.adventure.scenario.paragraphs,before.scenario.paragraphs);
    assert.deepEqual(draft.adventure.scenario.fields,before.scenario.fields);
    assert.deepEqual(draft.adventure.scenes,before.scenes);
  }
});

test('V5 cycles compatible overview components independently and restores the cycle after saving',()=>{
  const expected={flood:'Led om flodvågen',hearth:'Kör ut en härd på släde',mountain:'Fira över spannmålet'};
  for(const [story,extraRoute] of Object.entries(expected)){
    const state=createInitialState();
    const draft=state.draft=generateScenarioAdventure({story,realm:'dwarf',seed:'v5-loop'});
    chooseBaseCause(draft);
    const a=draft.adventure, original=structuredClone(a);
    const brief=a.scenario.epicBrief;
    assert.equal(brief.version,5);
    assert.ok(a.scenario.routes.some(route=>route.label===extraRoute));
    const renderedSections=()=>a.scenario.paragraphs.map(value=>resolved(draft,value));
    for(const [part,section] of [['expert',3],['refuge',4]]){
      const before=renderedSections();
      advanceEpicBriefPart(a,part);
      const after=renderedSections();
      assert.notEqual(after[section],before[section]);
      if(part==='expert')assert.equal(brief.heading,original.scenario.epicBrief.heading);
      for(const index of [0,1,2,3,4].filter(i=>i!==section&&!(part==='expert'&&i===2)&&!(part==='refuge'&&i===1)))assert.equal(after[index],before[index]);
      advanceEpicBriefPart(a,part);
      if(part==='refuge')advanceEpicBriefPart(a,part);
      assert.deepEqual(renderedSections(),before);
    }
    const before=renderedSections(), headings=[];
    for(let i=0;i<3;i++){
      headings.push(brief.heading);
      advanceEpicBriefPart(a,'method');
    }
    assert.equal(new Set(headings).size,3);
    assert.ok(headings.includes(extraRoute));
    assert.deepEqual(renderedSections(),before);
    assert.deepEqual(brief.templates,original.scenario.epicBrief.templates);
    assert.deepEqual(a.scenes,original.scenes);
    assert.deepEqual(a.cast,original.cast);
    assert.deepEqual(a.scenario.routes,original.scenario.routes);
    assert.deepEqual(a.scenario.clock,original.scenario.clock);
    advanceEpicBriefPart(a,'method');
    const stored=validateState(JSON.parse(JSON.stringify(state))).draft.adventure;
    advanceEpicBriefPart(a,'expert');
    advanceEpicBriefPart(stored,'expert');
    assert.deepEqual(stored.scenario,a.scenario);
  }
  assert.equal(generateScenarioAdventure({format:'investigation',story:'ledger'}).adventure.scenario.epicBrief,undefined);
});

test('all three playable crises and causes per epic world can cycle without replacing the cast or scene identities',()=>{
  for(const story of ['flood','hearth','mountain','bell']){
    const state=createInitialState();
    const draft=state.draft=generateScenarioAdventure({story,realm:'dwarf',seed:'playable-v5'});
    const a=draft.adventure, before=structuredClone(draft);
    const seenCrises=new Set(), seenCauses=new Set(), openings=new Set(), routes=new Set();
    for(let i=0;i<3;i++){
      const cause=a.scenario.epicBrief.causeLabel;
      seenCauses.add(cause);
      for(let j=0;j<3;j++){
        seenCrises.add(a.scenario.epicBrief.crisisLabel);
        openings.add(a.scenes[0].read);
        routes.add(a.scenario.routes.find(route=>route.crisisResponse).label);
        assert.equal(a.scenario.epicBrief.causeLabel,cause);
        assert.ok(a.scenario.routes.some(route=>route.label===a.scenario.epicBrief.heading));
        for(const value of textValues(draft))assert.doesNotMatch(value,/\{\w+\}|\[(?:site\.|crisis\.|guide\]|witness\]|opponent\]|regent\])/);
        assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
        advanceEpicBriefPart(a,'crisis');
      }
      advanceEpicBriefPart(a,'cause');
    }
    assert.equal(seenCrises.size,3);
    assert.equal(seenCauses.size,3);
    assert.equal(openings.size,3);
    assert.equal(routes.size,3);
    assert.deepEqual(draft.npcs,before.npcs);
    assert.deepEqual(draft.places,before.places);
    assert.deepEqual(a.scenes.map(s=>s.id),before.adventure.scenes.map(s=>s.id));
    assert.deepEqual(a.scenario.routes,before.adventure.scenario.routes);
  }
});


test('cause swaps update cause-bound NPC details and clues across all scenes',()=>{
  const moveTo=(draft,key,label)=>{
    const brief=draft.adventure.scenario.epicBrief;
    for(let i=0;i<brief.pools[key].length;i++){
      const selected=key==='cause'?brief.causeLabel:brief.crisisLabel;
      if(selected===label)return;
      advanceEpicBriefPart(draft.adventure,key,draft.npcs,draft.places);
    }
    assert.equal(key==='cause'?brief.causeLabel:brief.crisisLabel,label);
  };
  const npc=(draft,role)=>{
    const slot=draft.adventure.cast.find(item=>item.key===role);
    return draft.npcs.find(item=>item.id===slot.npcId);
  };
  const identity=draft=>draft.npcs.map(({id,name,profession,ancestry,appearance,personality})=>({id,name,profession,ancestry,appearance,personality}));

  const flood=generateScenarioAdventure({story:'flood',realm:'human',seed:'spel-0',length:'long'});
  moveTo(flood,'crisis','Spannmålsmagasinet blir isolerat');
  moveTo(flood,'cause','Löftet om en hamn');
  const floodFocus=flood.adventure.scenes.find(scene=>scene.key==='focus');
  const floodPlace=flood.places.find(place=>place.id===floodFocus.placeId);
  assert.equal(floodPlace.name,'Stengården');
  assert.equal(floodPlace.use,floodFocus.challenge);
  assert.match(floodPlace.use,/Den övergivna hamnen har förlorat sina ringar/);
  assert.doesNotMatch(floodPlace.use,/Den låga luckan tömmer låskammaren/);
  const floodIdentity=identity(flood);
  assert.match(npc(flood,'witness').secret,/valljournalerna|hamn/);
  assert.doesNotMatch(npc(flood,'witness').secret,/två hjärtslag|ritningen till länken/);
  assert.match(flood.adventure.scenes.find(scene=>scene.key==='refuge').clue,/hamnar.*löftet/);
  assert.doesNotMatch(flood.adventure.scenes.find(scene=>scene.key==='refuge').clue,/kedja|ebben|reservnyckel/);
  moveTo(flood,'cause',flood.adventure.scenario.epicBrief.pools.cause[0].label);
  moveTo(flood,'cause','Löftet om en hamn');
  assert.deepEqual(identity(flood),floodIdentity);

  const hearth=generateScenarioAdventure({story:'hearth',realm:'human',seed:'spel-0',length:'long'});
  moveTo(hearth,'crisis','Härdarna kallnar');
  moveTo(hearth,'cause','Glöden fördes till gränsvärnen');
  const hearthClue=hearth.adventure.scenes.find(scene=>scene.key==='refuge').clue;
  assert.match(hearthClue,/gränsvärn/);
  assert.doesNotMatch(hearthClue,/eden|stjärnlägen/);
  assert.match(npc(hearth,'guide').secret,/gränsvärn/);
  assert.doesNotMatch(npc(hearth,'guide').secret,/stjärn|eden/);

  const mountain=generateScenarioAdventure({story:'mountain',realm:'human',seed:'spel-0',length:'long'});
  moveTo(mountain,'cause','Tullrätten bröt löftet om fri lejd');
  const alternate=mountain.adventure.scenes.find(scene=>scene.key==='alternate');
  assert.match(alternate.clue,/tullrätten|vägrätten/);
  assert.doesNotMatch(alternate.clue,/gravjournal|förbjudna gången/);
  moveTo(mountain,'cause','De dödas namnhällar togs till brobanan');
  assert.match(alternate.clue,/namnhällarna/);
  assert.doesNotMatch(npc(mountain,'guide').secret,/tullbrev|vägrätten/);
});

test('all crisis and cause pairings generate across every epic story and realm',()=>{
  let generated=0;
  for(const story of scenarioStories.filter(item=>item.format==='epic'))for(const realm of Object.keys(scenarioRealms)){
    const probe=generateScenarioAdventure({story:story.id,realm,seed:`matrix-${story.id}-${realm}`,length:'long'});
    const brief=probe.adventure.scenario.epicBrief;
    for(const crisis of brief.pools.crisis)for(const cause of brief.pools.cause){
      const draft=generateScenarioAdventure({story:story.id,realm,seed:`matrix-${story.id}-${realm}-${crisis.id}-${cause.id}`,length:'long'});
      const a=draft.adventure, choices=a.scenario.epicBrief;
      for(let i=0;i<choices.pools.crisis.length&&choices.crisisLabel!==crisis.label;i++)advanceEpicBriefPart(a,'crisis',draft.npcs);
      for(let i=0;i<choices.pools.cause.length&&choices.causeLabel!==cause.label;i++)advanceEpicBriefPart(a,'cause',draft.npcs);
      assert.equal(choices.crisisLabel,crisis.label);
      assert.equal(choices.causeLabel,cause.label);
      assert.ok(a.scenario.routes.every(route=>route.sites.every(key=>a.scenes.some(scene=>scene.key===key))));
      for(const value of textValues(draft))assert.doesNotMatch(value,/\{\w+\}|\[(?:site\.|crisis\.|guide\]|witness\]|opponent\]|regent\])/);
      assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify({...createInitialState(),draft}))));
      generated++;
    }
  }
  assert.equal(generated,144);
});

test('each of the three refuges is a different generated location with reachable clues',()=>{
  for(const story of ['flood','hearth','mountain','bell']){
    const state=createInitialState(), draft=state.draft=generateScenarioAdventure({story,realm:'elf',seed:'refuge-v5'});
    const a=draft.adventure, refuge=a.scenes.find(scene=>scene.key==='refuge');
    const seen=new Set(), hazards=new Set();
    for(let i=0;i<3;i++){
      const place=draft.places.find(card=>card.id===refuge.placeId);
      assert.ok(place);
      assert.equal(resolved(draft,refuge.title),place.name);
      assert.ok(refuge.clue);
      seen.add(place.id);
      hazards.add(refuge.challenge);
      advanceEpicBriefPart(a,'refuge',draft.npcs,draft.places);
      assert.equal(draft.places.find(card=>card.id===refuge.placeId).use,refuge.challenge);
    }
    assert.equal(seen.size,3);
    assert.equal(hazards.size,3);
    saveDraft(state,state.activeCampaignId);
    assert.ok(state.places.some(place=>place.id===refuge.placeId));
    assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
  }
});
