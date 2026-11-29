import test from 'node:test';
import assert from 'node:assert/strict';
import {createInitialState,generateAdventure,generateRoleNPC,editScene,sceneHistory,adventureHasPlayed,rememberAdventureMethod,saveDraft,beginScene,updateSceneNotes,completeScene,replaceNPC,suggestions,generatePlace,generateEncounter,rollDice,validateState,makeCampaign,clone,now,campaignParty,adventureParty,syncAdventureParty,refreshPartyData,parsePartyLevels,latestReaction,recordNPCReaction,undoNPCReaction,rerollAdventureParts,resolveText,adventureFlavour,toggleFlavourLock,storyFrames} from '../dist/model.js';
import {narrativeEditor} from '../dist/narrative-editor.js';

test('generate → save → play creates memories only when a scene is actually started',()=>{
  const state=createInitialState(),campaign=state.campaigns[0];
  state.draft=generateAdventure({terrain:'Kust',theme:'Intrig',type:'Räddningsuppdrag',length:'Längre äventyr'});
  assert.equal(state.draft.adventure.terrain,'Kust');assert.equal(state.draft.adventure.theme,'Intrig');assert.equal(state.draft.adventure.type,'Räddningsuppdrag');assert.equal(state.draft.adventure.scenes.length,5);
  const adventure=saveDraft(state,campaign.id),scene=adventure.scenes[0];
  const npc=state.npcs.find(n=>n.id===adventure.cast[0].npcId);
  assert.equal(npc.memories.length,0);
  updateSceneNotes(state,campaign.id,adventure.id,scene.id,'Förberett löfte.');
  assert.equal(npc.memories.length,0);
  beginScene(state,campaign.id,adventure.id,scene.id);
  assert.equal(npc.memories.length,1);assert.equal(npc.memories[0].notes,'Förberett löfte.');assert.deepEqual(npc.memories[0].playerIds,campaign.playerIds);
  updateSceneNotes(state,campaign.id,adventure.id,scene.id,'Lyra lovade att återlämna kartan.');
  beginScene(state,campaign.id,adventure.id,scene.id);
  assert.equal(npc.memories.length,1);assert.equal(npc.memories[0].notes,'Lyra lovade att återlämna kartan.');
  completeScene(state,campaign.id,adventure.id,scene.id);assert.equal(npc.memories[0].completed,true);
  const restored=validateState(JSON.parse(JSON.stringify(state)));assert.deepEqual(restored.npcs.find(n=>n.id===npc.id).memories,npc.memories);
});
test('reusing and replacing an NPC keeps its identity and earlier meeting memories',()=>{
  const state=createInitialState(),c=state.campaigns[0],first=state.adventures[0],oldNPC=state.npcs.find(n=>n.id===first.cast[0].npcId);
  beginScene(state,c.id,first.id,first.scenes[0].id);updateSceneNotes(state,c.id,first.id,first.scenes[0].id,'En skuld uppstår.');
  state.draft=generateAdventure();const slot=state.draft.adventure.cast[0];
  assert.ok(suggestions(state,slot,c.id).some(s=>s.npc.id===oldNPC.id&&s.reasons.includes('har mött gruppen')));
  replaceNPC(state,state.draft.adventure,slot.key,oldNPC.id,state.draft);
  const second=saveDraft(state,c.id);assert.equal(second.cast[0].npcId,oldNPC.id);
  const before=clone(oldNPC.memories);beginScene(state,c.id,second.id,second.scenes[0].id);assert.equal(oldNPC.memories.length,2);assert.deepEqual(oldNPC.memories[0],before[0]);
  const replacement=state.npcs.find(n=>!second.cast.some(s=>s.npcId===n.id)),replacementMemory=clone(replacement.memories);replaceNPC(state,second,'guide',replacement.id);assert.equal(oldNPC.memories.length,2);assert.deepEqual(replacement.memories,replacementMemory);
  assert.equal(c.session.records[0].npcIds.includes(oldNPC.id),true);
  assert.throws(()=>replaceNPC(state,second,'guide',second.cast[1].npcId));
});
test('ended sessions are frozen and a replay gets a separate memory',()=>{
  const state=createInitialState(),c=state.campaigns[0],a=state.adventures[0],scene=a.scenes[0],npc=state.npcs.find(n=>n.id===a.cast[0].npcId);
  completeScene(state,c.id,a.id,scene.id);updateSceneNotes(state,c.id,a.id,scene.id,'Första mötet.');c.session.endedAt=now();
  updateSceneNotes(state,c.id,a.id,scene.id,'Nästa mötes förberedelse.');assert.equal(npc.memories[0].notes,'Första mötet.');
  beginScene(state,c.id,a.id,scene.id);assert.equal(npc.memories.length,2);assert.equal(npc.memories[0].completed,true);assert.equal(npc.memories[1].completed,false);assert.equal(c.sessions.length,1);
  assert.notEqual(npc.memories[0].sessionId,npc.memories[1].sessionId);assert.doesNotThrow(()=>validateState(state));
});
test('suggested NPC does not get used until chosen and unused generated cards are discarded',()=>{
  const state=createInitialState(),c=state.campaigns[0],existing=state.npcs[0];state.draft=generateAdventure();
  const generated=state.draft.npcs[0].id,count=state.npcs.length;replaceNPC(state,state.draft.adventure,'guide',existing.id,state.draft);saveDraft(state,c.id);
  assert.equal(state.npcs.length,count+2);assert.equal(state.npcs.some(n=>n.id===generated),false);assert.equal(state.npcs.filter(n=>n.id===existing.id).length,1);
});
test('place cards vary their name and building across the five most recent cards',()=>{
  for(const kind of ['Värdshus','Affär','By']){const history=[];for(let i=0;i<40;i++){const p=generatePlace({kind},history),last=history.slice(-5);assert.equal(p.kind,kind);assert.ok(!last.some(old=>old.name===p.name));assert.ok(!last.some(old=>old.fingerprint.split('|')[2]===p.fingerprint.split('|')[2]));assert.ok(p.description.length<650);history.push(p);}}
});
test('shared place cards, drafts and automatic memory survive a backup round trip',()=>{
  const state=createInitialState(),c=state.campaigns[0],place=generatePlace({kind:'Värdshus'});place.campaignIds=[c.id];state.places.push(place);state.draft=generateAdventure();state.draft.adventure.scenes[0].placeId=place.id;
  const c2=makeCampaign('En annan kampanj');state.campaigns.push(c2);saveDraft(state,c2.id);assert.ok(place.campaignIds.includes(c2.id));
  assert.deepEqual(validateState(JSON.parse(JSON.stringify(state))),state);
});
test('encounter budgets honor level bounds and never overspend',()=>{
  for(const level of [1,3,8,15,20])for(const difficulty of ['Låg','Medel','Hög']){const e=generateEncounter({levels:[level,level,level,level],difficulty,kind:'Strid'});assert.ok(e.groups.length>0);assert.ok(e.xp<=e.budget);assert.equal(e.xp,e.groups.reduce((sum,g)=>sum+g.xp*g.count,0));assert.ok(e.groups.reduce((sum,g)=>sum+g.count,0)<=8);}
  assert.throws(()=>generateEncounter({levels:[0,4]}));assert.throws(()=>generateEncounter({kind:'Strid',levels:[]}));assert.equal(generateEncounter({kind:'Socialt'}).groups.length,0);
});
test('dice retain the correct number of faces and reject invalid or oversized input',()=>{
  for(const expression of ['2d20kh1','2d20kl1']){const r=rollDice(expression);assert.equal(r.groups[0].faces.filter(f=>f.kept).length,1);const values=r.groups[0].faces.map(f=>f.value);assert.equal(r.total,expression.includes('kh')?Math.max(...values):Math.min(...values));}
  const r=rollDice('2d6 + 1d4 - 3');assert.ok(r.total>=0&&r.total<=13);assert.equal(r.modifier,-3);
  for(const invalid of ['0d6','2d1','99d6','2d20kh3','abc','1d20;alert(1)','3'])assert.throws(()=>rollDice(invalid));
});
test('backup import rejects corrupt references and prototype keys',()=>{
  const s=createInitialState();assert.doesNotThrow(()=>validateState(s));
  const missingNPC=clone(s);missingNPC.adventures[0].cast[0].npcId='missing';assert.throws(()=>validateState(missingNPC));
  const missingPlayer=clone(s);missingPlayer.campaigns[0].playerIds.push('missing');assert.throws(()=>validateState(missingPlayer));
  assert.throws(()=>validateState(JSON.parse('{"version":1,"campaigns":[{"__proto__":{}}],"players":[],"npcs":[],"adventures":[]}')));
});

test('quick reactions persist per NPC and individual PC without inventing a meeting',()=>{
  const state=createInitialState(),c=state.campaigns[0],npc=state.npcs[0],[lyra,thorn]=state.players;
  const reaction=recordNPCReaction(state,{npcId:npc.id,playerId:lyra.id,attitude:'dislike'});
  assert.equal(latestReaction(npc,lyra.id).attitude,'dislike');assert.equal(latestReaction(npc,thorn.id),null);
  assert.equal(reaction.sceneId,null);assert.equal(reaction.sessionId,null);assert.equal(npc.memories.length,0);
  reaction.note='Lyra var otrevlig. Vill ha en ursäkt.';
  assert.equal(recordNPCReaction(state,{npcId:npc.id,playerId:lyra.id,attitude:'dislike'}).id,reaction.id);
  const liked=recordNPCReaction(state,{npcId:npc.id,playerId:thorn.id,attitude:'like'});
  const reloaded=validateState(JSON.parse(JSON.stringify(state))),reloadedNPC=reloaded.npcs.find(n=>n.id===npc.id);
  assert.equal(latestReaction(reloadedNPC,lyra.id).note,reaction.note);assert.equal(latestReaction(reloadedNPC,thorn.id).id,liked.id);
  assert.equal(npc.reactions.length,2);
  const neutral=recordNPCReaction(state,{npcId:npc.id,playerId:lyra.id,attitude:'neutral'});assert.equal(latestReaction(npc,lyra.id).attitude,'neutral');
  undoNPCReaction(state,npc.id,neutral.id);assert.equal(latestReaction(npc,lyra.id).id,reaction.id);assert.equal(npc.reactions.length,3);
});
test('quick notes acquire real scene context only when NPC and PC both take part',()=>{
  const state=createInitialState(),c=state.campaigns[0],a=state.adventures[0],scene=a.scenes[0],npc=state.npcs.find(n=>n.id===a.cast[0].npcId),other=state.npcs.find(n=>n.id===a.cast[2].npcId),player=state.players[0];
  beginScene(state,c.id,a.id,scene.id);
  const r=recordNPCReaction(state,{npcId:npc.id,playerId:player.id,attitude:'dislike'});
  assert.equal(r.sceneId,scene.id);assert.equal(r.adventureId,a.id);assert.equal(r.sessionId,c.session.id);
  const absent=recordNPCReaction(state,{npcId:other.id,playerId:player.id,attitude:'like'});assert.equal(absent.sceneId,null);
  c.session.endedAt=now();const afterwards=recordNPCReaction(state,{npcId:npc.id,playerId:player.id,attitude:'like'});assert.equal(afterwards.sceneId,null);
  assert.doesNotThrow(()=>validateState(state));
});
test('live party levels track roster changes and level-ups without rounding mixed levels',()=>{
  const state=createInitialState(),c=state.campaigns[0],a=state.adventures[0];
  state.players[0].level=1;state.players[1].level=5;c.playerIds=state.players.slice(0,2).map(p=>p.id);refreshPartyData(state);
  assert.deepEqual(campaignParty(state,c.id).levels,[1,5]);assert.deepEqual(a.partyLevels,[1,5]);assert.equal(a.level,null);assert.equal(a.partySize,2);
  const encounter=generateEncounter({kind:'Strid',difficulty:'Medel',levels:adventureParty(state,a).levels});assert.equal(encounter.budget,825);
  state.players[0].level=2;refreshPartyData(state);assert.deepEqual(a.partyLevels,[2,5]);
  const empty=makeCampaign('Tom grupp');state.campaigns.push(empty);state.draft=generateAdventure();const saved=saveDraft(state,empty.id);assert.equal(saved.level,null);assert.equal(saved.partySize,0);
  assert.equal(generateEncounter({levels:[]}).groups.length,0);
});
test('explicit planning groups persist while linked groups follow the save destination',()=>{
  const state=createInitialState(),c=state.campaigns[0],other=makeCampaign('Ny grupp');other.playerIds=[state.players[0].id];state.players[0].level=7;state.campaigns.push(other);
  state.draft=generateAdventure();const linked=saveDraft(state,other.id);assert.deepEqual(linked.partyLevels,[7]);assert.equal(linked.partySize,1);
  state.draft=generateAdventure({partyMode:'custom',partyLevels:'2, 4, 6'});const custom=saveDraft(state,c.id);assert.deepEqual(custom.partyLevels,[2,4,6]);
  c.playerIds=[];refreshPartyData(state);assert.deepEqual(custom.partyLevels,[2,4,6]);assert.equal(custom.partyMode,'custom');
  assert.throws(()=>parsePartyLevels('3,,5'));assert.throws(()=>parsePartyLevels('21'));assert.throws(()=>parsePartyLevels(''));
  assert.doesNotThrow(()=>validateState(state));
});
test('scoped environment and tone rerolls preserve story, cast, scene IDs, notes and memory',()=>{
  const state=createInitialState(),c=state.campaigns[0],a=state.adventures[0],npc=state.npcs[0];
  beginScene(state,c.id,a.id,a.scenes[0].id);updateSceneNotes(state,c.id,a.id,a.scenes[0].id,'Mötet har skett.');recordNPCReaction(state,{npcId:npc.id,playerId:state.players[0].id,attitude:'dislike'});
  a.notes='Behåll min förberedelse.';const before=clone(a),memories=clone(npc.memories),reactions=clone(npc.reactions);
  rerollAdventureParts(state,a,{terrain:true});assert.notEqual(a.terrain,before.terrain);
  for(const key of ['id','title','theme','type','hook','secret','stakes','reward','cast','scenes','notes'])assert.deepEqual(a[key],before[key]);
  assert.equal(resolveText(a.scenes[0].title,a,state),resolveText(before.scenes[0].title,before,state));
  assert.notEqual(resolveText(a.scenes[0].read,a,state),resolveText(before.scenes[0].read,before,state));
  rerollAdventureParts(state,a,{theme:true});assert.notEqual(a.theme,before.theme);assert.deepEqual(a.scenes,before.scenes);assert.deepEqual(npc.memories,memories);assert.deepEqual(npc.reactions,reactions);
  assert.throws(()=>rerollAdventureParts(state,a,{}));
});
test('adventures use generated NPC and place cards before and after saving',()=>{
  const state=createInitialState(),before={npcs:state.npcs.length,places:state.places.length};
  state.draft=generateAdventure({storyKey:'claims',terrain:'Skog',length:'Längre äventyr'},state.places);
  const draft=state.draft,a=draft.adventure,start=draft.places.find(p=>p.id===a.scenes[0].placeId),end=draft.places.find(p=>p.id===a.scenes.at(-1).placeId);
  assert.ok(start);assert.ok(end);assert.notEqual(start.id,end.id);assert.equal(end.kind,'By');
  assert.ok(resolveText(a.scenes[0].title,a,state,draft).includes(start.name));
  assert.equal(resolveText('[placeDetail]',a,state,draft),start.description);
  assert.ok(resolveText(a.scenes.at(-1).title,a,state,draft).includes(end.name));
  for(const slot of a.cast){const npc=draft.npcs.find(n=>n.id===slot.npcId);assert.ok(npc.appearance&&npc.voice&&npc.manner&&npc.pressure);assert.ok(slot.tags.some(tag=>npc.tags.includes(tag)));assert.equal(npc.memories.length,0);}
  assert.equal(state.npcs.length,before.npcs);assert.equal(state.places.length,before.places);
  syncAdventureParty(state,a,state.activeCampaignId);
  const imported=validateState(JSON.parse(JSON.stringify(state)));assert.deepEqual(imported.draft,draft);
  const saved=saveDraft(imported,imported.activeCampaignId);
  assert.equal(imported.places.length,before.places+2);assert.equal(imported.npcs.length,before.npcs+3);
  assert.ok(imported.places.find(p=>p.id===start.id).campaignIds.includes(saved.campaignId));
  assert.equal(resolveText('[placeDetail]',saved,imported),start.description);
  assert.ok(imported.npcs.filter(n=>saved.cast.some(s=>s.npcId===n.id)).every(n=>n.memories.length===0));
  assert.doesNotThrow(()=>validateState(imported));
});
test('reusing a saved place updates scene text and discards the unused generated card',()=>{
  const state=createInitialState(),existing=state.places[0],count=state.places.length;
  state.draft=generateAdventure({storyKey:'escape'});const draft=state.draft,discarded=draft.places[0].id;
  draft.adventure.scenes[0].placeId=existing.id;
  const a=saveDraft(state,state.activeCampaignId);assert.equal(state.places.length,count+1);assert.ok(!state.places.some(p=>p.id===discarded));
  existing.name='Det återkommande värdshuset';existing.description='En öppen gård med rep på tork.';
  assert.match(resolveText(a.scenes[0].title,a,state),/Det återkommande värdshuset/);
  assert.equal(resolveText('[placeDetail]',a,state),existing.description);
  assert.equal(state.places.filter(p=>p.id===existing.id).length,1);
});
test('story variants and rerolls preserve linked place identities without orphan references',()=>{
  const state=createInitialState();state.draft=generateAdventure({storyKey:'escape'});const a=saveDraft(state,state.activeCampaignId),cards=clone(state.places),ids=a.scenes.map(s=>s.placeId);
  const variant=rerollAdventureParts(state,a,{type:true,copy:true});
  assert.deepEqual(variant.scenes.map(s=>s.placeId),ids);assert.deepEqual(state.places,cards);
  assert.doesNotThrow(()=>validateState(state));
  state.draft=generateAdventure({storyKey:'claims'});const draftPlaces=clone(state.draft.places),draftIds=state.draft.adventure.scenes.map(s=>s.placeId);
  rerollAdventureParts(state,state.draft.adventure,{type:true},state.draft);
  assert.deepEqual(state.draft.places,draftPlaces);assert.deepEqual(state.draft.adventure.scenes.map(s=>s.placeId),draftIds);
  assert.doesNotThrow(()=>validateState(state));
});
test('missing draft places are rejected before any cards are promoted',()=>{
  const state=createInitialState();state.draft=generateAdventure();state.draft.adventure.scenes[0].placeId='missing-place';const before=clone(state);
  assert.throws(()=>saveDraft(state,state.activeCampaignId),/En plats saknas/);assert.deepEqual(state,before);
  assert.throws(()=>validateState(clone(state)));
  const legacy=clone(state);legacy.draft.adventure.scenes.forEach(s=>delete s.placeId);delete legacy.draft.places;
  assert.doesNotThrow(()=>validateState(legacy));assert.deepEqual(legacy.draft.places,[]);
});
test('rerolling a single NPC keeps other roles and the old card intact',()=>{
  const state=createInitialState(),a=state.adventures[0],before=clone(a),old=state.npcs.find(n=>n.id===a.cast[0].npcId),oldCard=clone(old);
  rerollAdventureParts(state,a,{npcKeys:['guide']});assert.notEqual(a.cast[0].npcId,before.cast[0].npcId);assert.deepEqual(a.cast.slice(1),before.cast.slice(1));assert.deepEqual(a.scenes,before.scenes);assert.deepEqual(old,oldCard);
  assert.notEqual(state.npcs.find(n=>n.id===a.cast[0].npcId).name,old.name);
});
test('a new story after playing requires a separate variant and does not copy actual events',()=>{
  const state=createInitialState(),c=state.campaigns[0],a=state.adventures[0];beginScene(state,c.id,a.id,a.scenes[0].id);updateSceneNotes(state,c.id,a.id,a.scenes[0].id,'Riktiga spelhändelser.');
  const before=clone(a),memory=clone(state.npcs[0].memories);assert.throws(()=>rerollAdventureParts(state,a,{type:true}));
  const variant=rerollAdventureParts(state,a,{type:true,copy:true});assert.notEqual(variant.id,a.id);assert.notEqual(variant.type,a.type);assert.deepEqual(a,before);assert.deepEqual(variant.cast,a.cast);assert.ok(variant.scenes.every(s=>!s.done&&!s.sessionNotes));assert.equal(variant.status,'Planerat');assert.deepEqual(state.npcs[0].memories,memory);assert.doesNotThrow(()=>validateState(state));
});

test('the requested traveller/flood/machinery story can become diplomat/volcano/pass without changing its people',()=>{
  const state=createInitialState(),c=state.campaigns[0];state.draft=generateAdventure({storyKey:'escape',flavourValues:{target:'travelers',threat:'flood',method:'machinery',obstacle:'none',complication:'none'}});
  state.draft.npcs[0].name='Tora Vinter';state.draft.npcs[1].name='Alrik Mossa';const a=saveDraft(state,c.id),cast=clone(a.cast),sceneIds=a.scenes.map(s=>s.id);
  assert.equal(resolveText(a.hook,a,state),'Tora Vinter försöker få en grupp resenärer i säkerhet innan en översvämning. Alrik Mossa vet var det gamla maskineriet som öppnar vägen finns.');
  a.notes='Behåll min egen kampanjkoppling.';a.scenes[0].sessionNotes='En förberedd replik.';
  rerollAdventureParts(state,a,{flavourValues:{target:'orc-diplomat',threat:'volcano',method:'mountain-pass'}});
  assert.equal(resolveText(a.hook,a,state),'Tora Vinter försöker få en orchisk diplomat i säkerhet innan ett vulkanutbrott. Alrik Mossa vet vägen genom bergspasset.');
  const rendered=[a.hook,a.stakes,a.secret,...a.scenes.flatMap(s=>[s.title,s.read,s.text,s.clue])].map(value=>resolveText(value,a,state)).join('\n');
  assert.match(rendered,/Marken skakar/);assert.match(rendered,/svavellukt/);assert.match(rendered,/bergspass/);assert.doesNotMatch(rendered,/Vattnet stiger|översvämning|gamla maskineriet|hålla reglaget/);
  assert.deepEqual(a.cast,cast);assert.deepEqual(a.scenes.map(s=>s.id),sceneIds);assert.equal(a.notes,'Behåll min egen kampanjkoppling.');assert.equal(a.scenes[0].sessionNotes,'En förberedd replik.');
});
test('flavour locks protect chosen components while all other selected components change',()=>{
  const state=createInitialState(),a=state.adventures[0];toggleFlavourLock(a,'target');toggleFlavourLock(a,'method');const before=clone(a),keys=adventureFlavour(a).map(part=>part.key);
  rerollAdventureParts(state,a,{flavourKeys:keys});
  assert.equal(a.flavour.target,before.flavour.target);assert.equal(a.flavour.method,before.flavour.method);
  for(const key of keys.filter(k=>!['target','method'].includes(k)))assert.notEqual(a.flavour[key],before.flavour[key]);
  assert.equal(a.storyKey,before.storyKey);assert.equal(a.type,before.type);assert.deepEqual(a.cast,before.cast);assert.deepEqual(a.scenes,before.scenes);
  const restored=validateState(JSON.parse(JSON.stringify(state)));assert.deepEqual(restored.adventures[0].flavourLocks,a.flavourLocks);
});
test('narrative components combine independently into hundreds of distinct rescue situations',()=>{
  const state=createInitialState(),seen=new Set();
  for(const target of ['travelers','orc-diplomat','pilgrims'])for(const threat of ['flood','volcano','warband'])for(const method of ['machinery','mountain-pass','hidden-stairs'])for(const obstacle of ['papers','language','watchers'])for(const complication of ['guide-debt','old-rule','public-truth']){
    const draft=generateAdventure({storyKey:'escape',flavourValues:{target,threat,method,obstacle,complication}}),a=draft.adventure;
    draft.npcs.forEach((n,i)=>n.name=['Guide','Witness','Opponent'][i]);
    const rendered=[a.hook,a.secret,a.stakes,a.scenes[1].text,a.scenes[2].text].map(value=>resolveText(value,a,state,draft)).join('\n');seen.add(rendered);
    assert.doesNotMatch(rendered,/\[(?:fl\.|guide|witness|opponent)/);
  }
  assert.equal(seen.size,243);
});
test('shared opposition, twists and rewards are available across every objective',()=>{
  const state=createInitialState();
  for(const storyKey of ['signal','message','restore','escape','claims','borrowed']){
    const draft=generateAdventure({storyKey,flavourValues:{obstacle:'language',complication:'guide-debt',reward:'workshop'}}),a=draft.adventure;
    const rendered=[a.hook,a.secret,a.reward,...a.scenes.flatMap(s=>[s.text,s.clue,s.read])].map(value=>resolveText(value,a,state,draft)).join('\n');
    assert.match(rendered,/lokala förhandlingsspråket/);assert.match(rendered,/tre matleveranser/);assert.match(rendered,/verkstad/);assert.doesNotMatch(rendered,/\[(?:fl\.|ctx\.)/);
    for(let i=0;i<10;i++){const random=generateAdventure({storyKey});for(const scene of random.adventure.scenes)for(const field of ['text','clue','read'])assert.doesNotMatch(resolveText(scene[field],random.adventure,state,random),/\[fl\./);}
  }
});
test('a language misunderstanding identifies the request, both meanings and a usable clarification',()=>{
  const state=createInitialState();state.draft=generateAdventure({storyKey:'escape',flavourValues:{target:'orc-diplomat',threat:'volcano',method:'mountain-pass',obstacle:'language',complication:'none'}});
  state.draft.npcs.forEach((npc,i)=>npc.name=['Tora Vinter','Alrik Mossa','Siv Kopparblad'][i]);
  const a=saveDraft(state,state.campaigns[0].id);
  assert.match(resolveText(a.hook,a,state),/Tora Vinter ber att få föra diplomaten i säkerhet via bergspasset, men Siv Kopparblad säger nej/);
  const setup=resolveText(a.scenes[1].text,a,state),clue=resolveText(a.scenes[1].clue,a,state),solution=resolveText(a.scenes[2].text,a,state);
  assert.match(setup,/Med ordet ”följe” menar Tora Vinter ledsagare som hjälper diplomaten/);
  assert.match(setup,/”följe”/);assert.match(setup,/beväpnad trupp/);
  assert.match(setup,/Siv Kopparblad håller därför vägen via bergspasset stängd för diplomaten/);
  assert.match(clue,/Alrik Mossa har den ursprungliga begäran/);
  assert.match(solution,/Vi ber om passage för diplomaten och ledsagarna. Ni behåller kontrollen över bergspasset/);
  const before=clone(a),npcs=clone(state.npcs);
  rerollAdventureParts(state,a,{flavourValues:{target:'travelers',method:'machinery'}});
  const after=resolveText(a.scenes[1].text,a,state);
  assert.match(after,/resenärerna/);assert.match(after,/det gamla maskineriet/);assert.doesNotMatch(after,/diplomat|bergspass/);
  assert.deepEqual(a.cast,before.cast);assert.deepEqual(a.scenes,before.scenes);assert.deepEqual(state.npcs,npcs);
});
test('the misunderstood transaction follows the objective rather than inventing an unrelated agreement',()=>{
  const state=createInitialState();
  const cases=[
    ['signal',{target:'school'},/privat möte med klassen/,/klassen i fångenskap/,/tala med klassen på en trygg mötesplats/],
    ['message',{target:'whisper'},/enskilt om det som snäckan förmedlar/,/offentligt vittne/,/Avsändarens namn ska hållas inom mötet/],
    ['restore',{target:'seed'},/transporterar fröet/,/äga fröet/,/transportera fröet/],
    ['claims',{target:'water'},/undersöka vilket anspråk/,/erkänna motpartens anspråk/,/underlaget till vattenavtalet/],
    ['borrowed',{target:'mask'},/förvaringen av masken/,/äganderätten till masken/,/undersöka masken medan ni är närvarande/]
  ];
  for(const [storyKey,values,intended,heard,request] of cases){
    const draft=generateAdventure({storyKey,flavourValues:{...values,obstacle:'language',complication:'none'}}),a=draft.adventure;
    const setup=resolveText(a.scenes[1].text,a,state,draft),solution=resolveText(a.scenes[2].text,a,state,draft);
    assert.match(setup,intended,storyKey);assert.match(setup,heard,storyKey);assert.match(solution,request,storyKey);
    assert.doesNotMatch(setup+solution,/En viktig överenskommelse|\[(?:fl\.|ctx\.)/);
  }
});
test('every shared obstacle and twist resolves its roles and context across all objectives',()=>{
  const state=createInitialState();
  for(const frame of storyFrames)for(const obstacle of frame.axes.obstacle.options)for(const complication of frame.axes.complication.options){
    const draft=generateAdventure({storyKey:frame.key,flavourValues:{obstacle:obstacle.id,complication:complication.id}}),a=draft.adventure;
    draft.npcs.forEach((npc,i)=>npc.name=['Tora Vinter','Alrik Mossa','Siv Kopparblad'][i]);
    const rendered=[a.hook,a.secret,...a.scenes.flatMap(s=>[s.text,s.clue])].map(text=>resolveText(text,a,state,draft)).join('\n');
    assert.doesNotMatch(rendered,/\[(?:fl\.|ctx\.|guide|witness|opponent)|undefined|En viktig överenskommelse/,[frame.key,obstacle.id,complication.id].join('/'));
    if(complication.id==='old-rule')assert.match(rendered,/hänvisar till regeln: ”[^”]+” Alrik Mossa hittar ett tillägg: ”[^”]+”/);
    if(complication.id==='changed-promise')assert.match(rendered,/Tora Vinter lovade Siv Kopparblad att .+\. Nu /);
  }
});
test('damage belongs to the selected route or evidence and changes when only that part is rerolled',()=>{
  const state=createInitialState();state.draft=generateAdventure({storyKey:'escape',flavourValues:{target:'orc-diplomat',threat:'volcano',method:'mountain-pass',obstacle:'broken',complication:'none'}});
  const a=saveDraft(state,state.campaigns[0].id);
  const pass=resolveText(a.scenes[1].text,a,state);assert.match(pass,/Säkringsrepets fäste/);assert.doesNotMatch(pass,/maskineri|manöverstång/);
  assert.match(resolveText(a.scenes[2].text,a,state),/fästa ett nytt säkringsrep/);
  rerollAdventureParts(state,a,{flavourValues:{method:'root-path'}});
  const roots=resolveText(a.scenes[1].text,a,state);assert.match(roots,/rotstigens melodi/);assert.doesNotMatch(roots,/säkringsrep|maskineri/);
  for(const frame of storyFrames)for(const method of frame.axes.method.options){
    const draft=generateAdventure({storyKey:frame.key,flavourValues:{method:method.id,obstacle:'broken',complication:'none',...(['escape','restore'].includes(frame.key)?{threat:'warband'}:{})}}),story=draft.adventure;
    const rendered=[story.scenes[1].text,story.scenes[1].clue,story.scenes[2].text].map(text=>resolveText(text,story,state,draft)).join('\n');
    assert.doesNotMatch(rendered,/En anordning som behövs|\[(?:fl\.|ctx\.)/);
    if(['signal','claims','borrowed'].includes(frame.key))assert.doesNotMatch(rendered,/manöverstång|lastkorg|säkringsrep/);
  }
});
test('the charter memory echo explains its relevance, question, answer and next lead',()=>{
  const state=createInitialState(),draft=generateAdventure({storyKey:'claims',flavourValues:{target:'charter',threat:'council',method:'echo',obstacle:'identity',complication:'none'}}),a=draft.adventure;
  draft.npcs.forEach((npc,i)=>npc.name=['Tora Vinter','Neri Gråvik','Siv Kopparblad'][i]);
  const destination=draft.places.find(p=>p.id===a.scenes.at(-1).placeId).name;
  const hook=resolveText(a.hook,a,state,draft),scene=resolveText(a.scenes[1].text,a,state,draft),clue=resolveText(a.scenes[1].clue,a,state,draft);
  assert.match(hook,/Neri Gråvik kan väcka arkivets minneseko som visar vem som senast hämtade fribrevet/);
  assert.match(hook,/personer som båda säger sig vara Neri Gråvik/);
  assert.doesNotMatch(hook,/vet hur ett minneseko kan ställas en enda fråga/);
  assert.match(scene,/minnessten i arkivets utlämningsdisk/);assert.match(scene,/bevarar utlämningen av fribrevet/);
  assert.match(clue,/Vem hämtade fribrevet från arkivet\?/);assert.match(clue,/Siv Kopparblad tar emot fribrevet över disken/);
  assert.equal(clue.match(/Vem hämtade fribrevet från arkivet\?/g)?.length,1);assert.match(clue,/jämföra rivkanterna/);
  assert.ok(clue.includes(destination));assert.match(clue,/där fribrevet nu förvaras/);
  assert.match(resolveText(a.scenes.at(-1).text,a,state,draft),/hämta fribrevet hos Siv Kopparblad och jämföra båda parternas anspråk/);
});
test('all evidence types name their subject, yield a concrete lead and resolve across every supported target',()=>{
  const state=createInitialState();
  for(const frame of storyFrames.filter(f=>['signal','claims','borrowed'].includes(f.key)))for(const target of frame.axes.target.options)for(const method of frame.axes.method.options){
    const draft=generateAdventure({storyKey:frame.key,flavourValues:{target:target.id,method:method.id,obstacle:'none',complication:'none'}}),a=draft.adventure;
    draft.npcs.forEach((npc,i)=>npc.name=['Tora Vinter','Neri Gråvik','Siv Kopparblad'][i]);
    const knowledge=resolveText('[fl.method.knowledge]',a,state,draft),scene=resolveText(a.scenes[1].text,a,state,draft),clue=resolveText('[fl.method.clue]',a,state,draft);
    const destination=draft.places.find(p=>p.id===a.scenes.at(-1).placeId).name;
    assert.ok(knowledge.includes(target.subject),frame.key+'/'+method.id+'/'+target.id);assert.ok(scene.includes(target.subject));
    assert.ok(clue.includes(destination));assert.ok(clue.includes('Siv Kopparblad'));assert.ok(clue.includes(target.subject));
    assert.doesNotMatch(knowledge+scene+clue,/\[(?:ctx\.|fl\.|guide|witness|opponent|placeEnd)|undefined/);
  }
});
test('evidence follows target, NPC and place changes while saved meeting snapshots stay literal',()=>{
  const state=createInitialState();state.draft=generateAdventure({storyKey:'claims',flavourValues:{target:'charter',method:'echo',obstacle:'none',complication:'none'}});
  const a=saveDraft(state,state.activeCampaignId),first=a.scenes[0];beginScene(state,a.campaignId,a.id,first.id);
  const memories=clone(state.npcs.flatMap(n=>n.memories));
  const variant=rerollAdventureParts(state,a,{flavourValues:{target:'water'},copy:true});
  const replacement=state.npcs.find(n=>!variant.cast.some(slot=>slot.npcId===n.id));replaceNPC(state,variant,'witness',replacement.id);
  state.places.find(p=>p.id===variant.scenes.at(-1).placeId).name='Den nya mötesplatsen';
  const hook=resolveText(variant.hook,variant,state),clue=resolveText('[fl.method.clue]',variant,state);
  assert.ok(hook.includes(replacement.name+' kan väcka arkivets minneseko'));assert.match(hook,/hämtade vattenavtalet/);
  assert.match(clue,/Vem hämtade vattenavtalet från arkivet/);assert.match(clue,/Den nya mötesplatsen/);assert.doesNotMatch(hook+clue,/fribrevet/);
  assert.deepEqual(state.npcs.flatMap(n=>n.memories),memories);assert.equal(a.flavour.target,'charter');assert.doesNotThrow(()=>validateState(state));
});
test('fresh generation and random method rerolls avoid the last two eligible methods without blocking explicit choices',()=>{
  for(const storyKey of ['signal','claims','borrowed']){
    const state=createInitialState();state.recentMethods=['echo','ledger'];
    for(let i=0;i<14;i++){
      const previous=state.recentMethods.slice(-2),draft=generateAdventure({storyKey,recentMethods:state.recentMethods});
      assert.ok(!previous.includes(draft.adventure.flavour.method));rememberAdventureMethod(state,draft.adventure);
    }
    const explicit=generateAdventure({storyKey,recentMethods:['echo','ledger'],flavourValues:{method:'echo'}});assert.equal(explicit.adventure.flavour.method,'echo');
    state.draft=explicit;const a=saveDraft(state,state.activeCampaignId),before=clone(a);state.recentMethods=['ledger','echo'];
    for(const part of adventureFlavour(a).filter(part=>part.key!=='method'))toggleFlavourLock(a,part.key);
    rerollAdventureParts(state,a,{flavourKeys:adventureFlavour(a).map(part=>part.key)});
    assert.ok(!['ledger','echo'].includes(a.flavour.method));
    for(const key of Object.keys(a.flavour).filter(key=>key!=='method'))assert.equal(a.flavour[key],before.flavour[key]);
    rerollAdventureParts(state,a,{flavourValues:{method:'echo'}});assert.equal(a.flavour.method,'echo');assert.equal(state.recentMethods.at(-1),'echo');
  }
});
test('recent method preferences survive backup and migrate older saves without rewriting custom text',()=>{
  const state=createInitialState();state.recentMethods=['echo','ledger','map'];
  assert.deepEqual(validateState(JSON.parse(JSON.stringify(state))).recentMethods,state.recentMethods);
  const old=clone(state);delete old.recentMethods;const imported=validateState(old);assert.equal(imported.recentMethods.at(-1),old.adventures.at(-1).flavour.method);
  const corrupt=clone(state);corrupt.recentMethods=[{}];assert.throws(()=>validateState(corrupt));
  state.draft=generateAdventure({storyKey:'claims'});const a=saveDraft(state,state.activeCampaignId);
  const custom={label:'Mitt eget minne',knowledge:'minns vad tullaren sade vid fribrevet',trial:'Tullaren har lämnat en anteckning.',clue:'Anteckningen nämner en tullbod.',final:'Följ tullarens spår.',place:'tullboden'};
  rerollAdventureParts(state,a,{flavourCustomValues:{method:custom}});const before=clone(a.customFlavour.method);
  rerollAdventureParts(state,a,{flavourValues:{target:'sanctuary'}});
  assert.deepEqual(a.customFlavour.method,before);assert.match(resolveText(a.hook,a,state),/minns vad tullaren sade vid fribrevet/);assert.match(resolveText(a.hook,a,state),/ett fristadsbrev/);
});
test('custom methods and explicit custom obstacles are retained without adding stock damage',()=>{
  const state=createInitialState();state.draft=generateAdventure({storyKey:'escape',flavourValues:{obstacle:'broken',complication:'none'}});
  const a=saveDraft(state,state.campaigns[0].id);
  rerollAdventureParts(state,a,{flavourCustomValues:{method:{label:'Månporten',knowledge:'kan öppna månporten',trial:'Månporten kräver att tre speglar riktas mot samma stjärna.',clue:'En ristning anger stjärnans läge.',final:'Gruppen behöver hålla speglarna stilla under passagen.',place:'månporten'}}});
  const rendered=resolveText(a.scenes[1].text,a,state);assert.match(rendered,/Månporten kräver att tre speglar/);assert.doesNotMatch(rendered,/manöverstång|bromsband|säkringsrep/);
  const obstacle={label:'Min egen motgång',hook:'Portvakten har tappat sin katt.',setup:'Katten sitter på hyllan.',clue:'Ett snöre hänger bredvid hyllan.',solution:'Locka ner katten med snöret.'};
  rerollAdventureParts(state,a,{flavourCustomValues:{obstacle}});
  const before=clone(a.customFlavour.obstacle);
  rerollAdventureParts(state,a,{flavourValues:{target:'pilgrims'}});
  assert.deepEqual(a.customFlavour.obstacle,before);assert.match(resolveText(a.hook,a,state),/Portvakten har tappat sin katt/);
  assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
});
test('incompatible combinations fail atomically rather than changing unrelated parts',()=>{
  const state=createInitialState(),c=state.campaigns[0];state.draft=generateAdventure({storyKey:'escape'});const a=saveDraft(state,c.id),before=clone(state);
  assert.throws(()=>rerollAdventureParts(state,a,{terrain:true,npcKeys:['guide'],flavourValues:{target:'injured-giant',method:'tunnel'}}));assert.deepEqual(state,before);
  assert.throws(()=>generateAdventure({storyKey:'escape',flavourValues:{target:'injured-giant',method:'ferry'}}));
});
test('legacy rescue stories gain combinable components without replacing manual notes or the original variant',()=>{
  const state=createInitialState(),c=state.campaigns[0];state.draft=generateAdventure({storyKey:'escape'});const a=saveDraft(state,c.id);
  delete a.storyKey;delete a.flavour;delete a.flavourLocks;delete a.customFlavour;delete a.situation;for(const scene of a.scenes)delete scene.kind;
  a.title='Bron före gryningen';a.hook='[guide] försöker få en grupp resenärer i säkerhet innan en översvämning. [witness] vet var det gamla maskineriet som öppnar vägen finns.';
  a.scenes[0].text=a.hook;a.stakes='Vattnet stiger. Efter tre tydliga förvarningar är den lägsta vägen oframkomlig.';a.scenes[1].text='[placeHazard] [witness] känner igen ett märke på den säkrare vägen.';a.scenes[1].clue='Maskineriets instruktioner visar hur porten kan öppnas från båda sidor samtidigt.';
  a.reward='Resenärernas förtroende och tillgång till deras nätverk av säkra rastplatser.';a.notes='Min egen tråd.';a.scenes[0].sessionNotes='Min egen notering.';toggleFlavourLock(a,'target');const before=clone(a);
  const variant=rerollAdventureParts(state,a,{flavourKeys:['target'],flavourValues:{threat:'volcano',method:'mountain-pass'},copy:true});
  assert.equal(variant.title,a.title+' · variant');
  assert.deepEqual(a,before);assert.equal(variant.flavour.target,'travelers');assert.equal(variant.flavour.threat,'volcano');assert.ok(variant.flavourLocks.includes('target'));assert.equal(variant.notes,a.notes);
  assert.doesNotMatch(resolveText(variant.scenes[1].text,variant,state),/reglage|maskineri/);assert.doesNotThrow(()=>validateState(state));
  const diplomat=rerollAdventureParts(state,variant,{flavourValues:{target:'orc-diplomat'}});assert.match(resolveText(diplomat.reward,diplomat,state),/orchiska delegationen/);assert.doesNotMatch(resolveText(diplomat.reward,diplomat,state),/Resenärernas/);
});
test('custom narrative parts expand the catalogue and remain valid after export/import',()=>{
  const state=createInitialState(),c=state.campaigns[0];state.draft=generateAdventure({storyKey:'escape',flavourValues:{method:'machinery'}});const a=saveDraft(state,c.id);
  rerollAdventureParts(state,a,{flavourCustomValues:{threat:{label:'Stjärnregn',event:'ett regn av glödande stjärnskärvor når dalen',stakes:'När den sista stjärnan slocknar täcks färdvägen av glödande splitter.',signs:'Nya ljusstreck på himlen och varm metall som faller i gräset.'}}});
  assert.match(resolveText(a.hook,a,state),/glödande stjärnskärvor/);assert.match(resolveText(a.stakes,a,state),/sista stjärnan/);assert.match(resolveText(a.scenes[0].read,a,state),/varm metall/);
  const restored=validateState(JSON.parse(JSON.stringify(state))),reloaded=restored.adventures.find(item=>item.id===a.id);assert.equal(adventureFlavour(reloaded).find(p=>p.key==='threat').value,'Stjärnregn');assert.equal(resolveText(reloaded.stakes,reloaded,restored),resolveText(a.stakes,a,state));
});
test('played scenes and NPC memories remain snapshots when flavour becomes a new variant',()=>{
  const state=createInitialState(),c=state.campaigns[0],a=state.adventures[0],scene=a.scenes[0];beginScene(state,c.id,a.id,scene.id);updateSceneNotes(state,c.id,a.id,scene.id,'Ett verkligt möte.');recordNPCReaction(state,{npcId:a.cast[0].npcId,playerId:state.players[0].id,attitude:'dislike'});
  const before=clone(state);assert.throws(()=>rerollAdventureParts(state,a,{flavourKeys:['target']}));assert.deepEqual(state,before);
  const variant=rerollAdventureParts(state,a,{flavourKeys:adventureFlavour(a).map(p=>p.key),copy:true});assert.notEqual(variant.id,a.id);assert.equal(variant.storyKey,a.storyKey);assert.deepEqual(a,before.adventures[0]);assert.deepEqual(state.npcs,before.npcs);assert.ok(variant.scenes.every(s=>!s.done&&!s.sessionNotes));assert.doesNotThrow(()=>validateState(state));
});
test('archived play without NPCs still protects the original and retains scene notes',()=>{
  const state=createInitialState(),c=state.campaigns[0],a=state.adventures[0],scene=a.scenes[0];scene.npcSlots=[];
  beginScene(state,c.id,a.id,scene.id);updateSceneNotes(state,c.id,a.id,scene.id,'Gruppen gömde fribrevet under bron.');completeScene(state,c.id,a.id,scene.id);c.session.endedAt=now();
  assert.ok(!state.npcs.some(n=>n.memories.some(m=>m.adventureId===a.id)));
  state.draft=generateAdventure();const other=saveDraft(state,c.id);beginScene(state,c.id,other.id,other.scenes[0].id);
  assert.equal(adventureHasPlayed(state,a),true);assert.match(sceneHistory(state,a.id,scene.id)[0].notes,/gömde fribrevet/);
  const before=clone(a);assert.throws(()=>rerollAdventureParts(state,a,{type:true}));assert.deepEqual(a,before);
  assert.doesNotThrow(()=>validateState(state));
});
test('a new meeting starts fresh notes while prior notes and explicit preparations survive',()=>{
  const state=createInitialState(),c=state.campaigns[0],a=state.adventures[0],scene=a.scenes[0];
  beginScene(state,c.id,a.id,scene.id);updateSceneNotes(state,c.id,a.id,scene.id,'Första löftet.');completeScene(state,c.id,a.id,scene.id);c.session.endedAt=now();
  beginScene(state,c.id,a.id,scene.id);assert.equal(scene.sessionNotes,'');assert.equal(c.session.records[0].notes,'');assert.equal(c.sessions[0].records[0].notes,'Första löftet.');
  updateSceneNotes(state,c.id,a.id,scene.id,'Andra löftet.');c.session.endedAt=now();updateSceneNotes(state,c.id,a.id,scene.id,'Förbered en ny förhandling.');
  beginScene(state,c.id,a.id,scene.id);assert.equal(scene.sessionNotes,'Förbered en ny förhandling.');assert.equal(c.sessions[1].records[0].notes,'Andra löftet.');
  assert.doesNotThrow(()=>validateState(state));
});
test('replaying a completed adventure resets scene progress and keeps completed records',()=>{
  const state=createInitialState(),c=state.campaigns[0],a=state.adventures[0];
  for(const scene of a.scenes)completeScene(state,c.id,a.id,scene.id);
  assert.equal(a.status,'Avslutat');assert.ok(a.scenes.every(s=>s.done));c.session.endedAt=now();
  beginScene(state,c.id,a.id,a.scenes[0].id);assert.equal(a.status,'Pågår');assert.ok(a.scenes.every(s=>!s.done));
  assert.ok(c.sessions[0].records.every(record=>record.completed));assert.doesNotThrow(()=>validateState(state));
});
test('scene edits cannot link a saved adventure to an unrelated unsaved place',()=>{
  const state=createInitialState(),a=state.adventures[0],scene=a.scenes[0];state.draft=generateAdventure();
  const values={...clone(scene),placeId:state.draft.places[0].id,npcSlots:[...scene.npcSlots]},before=clone(state);
  assert.throws(()=>editScene(state,a,scene.id,values,state.draft),/Spara platskortet/);assert.deepEqual(state,before);
  const draft=state.draft,own=draft.adventure.scenes[0];editScene(state,draft.adventure,own.id,{...clone(own),placeId:draft.places[1].id,npcSlots:[...own.npcSlots]},draft);
  assert.doesNotThrow(()=>validateState(state));
  const saved=state.places[0];editScene(state,a,scene.id,{...clone(scene),placeId:saved.id,npcSlots:[...scene.npcSlots]});assert.ok(saved.campaignIds.includes(a.campaignId));
});
test('editing actual scene participants adds memory immediately and retains earlier participants',()=>{
  const state=createInitialState(),c=state.campaigns[0],a=state.adventures[0],scene=a.scenes[0],guide=state.npcs.find(n=>n.id===a.cast[0].npcId),opponent=state.npcs.find(n=>n.id===a.cast[2].npcId);
  beginScene(state,c.id,a.id,scene.id);updateSceneNotes(state,c.id,a.id,scene.id,'De delade på brödet.');
  editScene(state,a,scene.id,{...clone(scene),placeId:scene.placeId??'',npcSlots:['witness','opponent']});
  assert.equal(guide.memories.length,1);assert.equal(opponent.memories.length,1);assert.match(opponent.memories[0].notes,/brödet/);
  assert.ok(c.session.records[0].npcIds.includes(guide.id));assert.ok(c.session.records[0].npcIds.includes(opponent.id));
  assert.doesNotThrow(()=>validateState(state));
});
test('readable scene editing preserves untouched bindings across later rerolls',()=>{
  const state=createInitialState();state.draft=generateAdventure({storyKey:'claims',flavourValues:{target:'charter',method:'echo',obstacle:'none',complication:'none'}});
  const a=saveDraft(state,state.activeCampaignId),scene=a.scenes[1],editor=narrativeEditor(scene,['title','read','text','clue','challenge'],value=>resolveText(value,a,state));
  assert.doesNotMatch(Object.values(editor.values).join(' '),/\[(?:fl\.|ctx\.|witness)/);
  editScene(state,a,scene.id,{...editor.merge({...editor.values,challenge:'Jag vill lägga till en klocka på bordet.'}),placeId:scene.placeId??'',npcSlots:[...scene.npcSlots]});
  rerollAdventureParts(state,a,{flavourValues:{target:'water'}});
  assert.match(resolveText(scene.clue,a,state),/vattenavtalet/);assert.doesNotMatch(resolveText(scene.clue,a,state),/fribrevet/);assert.equal(scene.challenge,'Jag vill lägga till en klocka på bordet.');
});
test('component choices expose incompatibility before an invalid selection is submitted',()=>{
  const draft=generateAdventure({storyKey:'escape',flavourValues:{target:'injured-giant',threat:'warband',method:'mountain-pass'}}),a=draft.adventure;
  const methods=adventureFlavour(a).find(part=>part.key==='method').options;
  for(const id of ['ferry','tunnel','ropeway'])assert.equal(methods.find(method=>method.id===id).compatible,false);
  assert.equal(methods.find(method=>method.id==='mountain-pass').compatible,true);assert.equal(methods.find(method=>method.id==='machinery').compatible,true);
});
test('role generation and role rerolls use the same profession matching and distinct names',()=>{
  const state=createInitialState(),a=state.adventures[0];
  for(const slot of a.cast){const npc=generateRoleNPC(slot,a.cast.map(s=>state.npcs.find(n=>n.id===s.npcId).name));assert.ok(slot.tags.some(tag=>npc.tags.includes(tag)));assert.ok(!a.cast.some(s=>state.npcs.find(n=>n.id===s.npcId).name===npc.name));}
  rerollAdventureParts(state,a,{npcKeys:a.cast.map(slot=>slot.key)});
  for(const slot of a.cast)assert.ok(slot.tags.some(tag=>state.npcs.find(n=>n.id===slot.npcId).tags.includes(tag)));
});
test('scene titles, read-alouds and guidance follow the current route or evidence',()=>{
  const state=createInitialState();
  for(const frame of storyFrames)for(const method of frame.axes.method.options){
    const draft=generateAdventure({storyKey:frame.key,flavourValues:{method:method.id,...(['escape','restore'].includes(frame.key)?{threat:'warband'}:{})}}),a=draft.adventure,scene=a.scenes[1];
    const rendered=[scene.title,scene.read,scene.challenge,a.scenes.at(-1).read].map(text=>resolveText(text,a,state,draft)).join('\n');
    assert.doesNotMatch(rendered,/\[(?:ctx\.|fl\.|place)|Något viktigt har lämnats kvar|En säker omväg kostar tid/);
    if(method.id==='echo')assert.match(rendered,/fråga/);
  }
  state.draft=generateAdventure({storyKey:'claims',flavourValues:{method:'echo'}});const a=saveDraft(state,state.activeCampaignId),before=resolveText(a.scenes[1].read,a,state),ids=a.scenes.map(s=>s.id);
  rerollAdventureParts(state,a,{flavourValues:{method:'ledger'}});assert.notEqual(resolveText(a.scenes[1].read,a,state),before);assert.match(resolveText(a.scenes[1].challenge,a,state),/registerposten/);assert.deepEqual(a.scenes.map(s=>s.id),ids);
  assert.equal(resolveText(a.scenes.at(-1).read,a,state),state.places.find(p=>p.id===a.scenes.at(-1).placeId).description);
});
test('old generated guidance migrates only in unplayed scenes and leaves authored text intact',()=>{
  const state=createInitialState(),a=state.adventures[0],scene=a.scenes[1];
  scene.title='Spåren längs [placeRoute]';scene.read='Någon har tagit samma väg alldeles nyligen. Något viktigt har lämnats kvar längs vägen.';scene.challenge='Mitt eget spelstöd.';
  const loaded=validateState(clone(state)),updated=loaded.adventures[0].scenes[1];assert.equal(updated.title,'[ctx.travelTitle]');assert.equal(updated.read,'[ctx.travelRead]');assert.equal(updated.challenge,'Mitt eget spelstöd.');
  beginScene(state,a.campaignId,a.id,a.scenes[0].id);const played=validateState(clone(state));assert.equal(played.adventures[0].scenes[1].title,scene.title);assert.equal(played.adventures[0].scenes[1].read,scene.read);
});
test('place diversity counts distinct cards when saved cards and recent drafts overlap',()=>{
  const history=[];for(let i=0;i<5;i++)history.push(generatePlace({kind:'Värdshus'},history));
  const p=generatePlace({kind:'Värdshus'},[...history,...history.slice(-2),...history.slice(-2)]);
  assert.ok(!history.some(old=>old.name===p.name));assert.ok(!history.some(old=>old.fingerprint.split('|')[2]===p.fingerprint.split('|')[2]));
});
test('backup identifiers cannot inject markup into linked cards or scenes',()=>{
  const state=createInitialState(),bad=clone(state),id='x\" autofocus onfocus=\"alert(1)';bad.npcs[0].id=id;bad.adventures[0].cast[0].npcId=id;assert.throws(()=>validateState(bad));
  const badScene=clone(state);badScene.adventures[0].scenes[0].id=id;assert.throws(()=>validateState(badScene));
});
test('short adventures stay focused while explicit obstacle and twist combinations remain available',()=>{
  for(const frame of storyFrames)for(let i=0;i<5;i++){
    const {adventure}=generateAdventure({storyKey:frame.key});assert.ok(adventure.flavour.obstacle==='none'||adventure.flavour.complication==='none');assert.equal(adventure.scenes.length,3);
  }
  const {adventure}=generateAdventure({storyKey:'claims',flavourValues:{obstacle:'language',complication:'old-rule'}});assert.equal(adventure.flavour.obstacle,'language');assert.equal(adventure.flavour.complication,'old-rule');
  const longer=generateAdventure({storyKey:'claims',length:'Längre äventyr',flavourValues:{obstacle:'language',complication:'old-rule'}});assert.equal(longer.adventure.scenes.length,5);
  assert.match(resolveText(longer.adventure.scenes[2].text,longer.adventure,createInitialState(),longer),/hänvisar till regeln/);
});
test('older meeting records recover saved NPC snapshots without duplicating old notes on a new meeting',()=>{
  const state=createInitialState(),c=state.campaigns[0],a=state.adventures[0],scene=a.scenes[0];beginScene(state,c.id,a.id,scene.id);updateSceneNotes(state,c.id,a.id,scene.id,'Ett äldre faktiskt möte.');
  for(const key of ['notes','completed','sceneTitle','context'])delete c.session.records[0][key];delete scene.notesSessionId;
  const loaded=validateState(clone(state)),campaign=loaded.campaigns[0],adventure=loaded.adventures[0];assert.equal(campaign.session.records[0].notes,'Ett äldre faktiskt möte.');
  campaign.session.endedAt=now();beginScene(loaded,campaign.id,adventure.id,adventure.scenes[0].id);assert.equal(adventure.scenes[0].sessionNotes,'');assert.equal(campaign.sessions[0].records[0].notes,'Ett äldre faktiskt möte.');
});
test('the whispering shell is a snäcka throughout overview, scenes and component choices',()=>{
  const state=createInitialState(),draft=generateAdventure({storyKey:'message',flavourValues:{target:'whisper',obstacle:'language',complication:'none'}}),a=draft.adventure;
  const rendered=[a.hook,a.secret,...a.scenes.flatMap(s=>[s.text,s.clue])].map(text=>resolveText(text,a,state,draft)).join('\n');
  assert.match(rendered,/en viskande snäcka/);assert.match(rendered,/snäckan förmedlar/);assert.doesNotMatch(rendered,/viskande skal|\bskalet\b/);
  assert.equal(adventureFlavour(a).find(part=>part.key==='target').value,'En viskande snäcka');
});
test('an opening scene starts play instead of repeating the DM overview or revealing the investigation answer',()=>{
  const state=createInitialState();
  for(const frame of storyFrames){
    const draft=generateAdventure({storyKey:frame.key}),a=draft.adventure,opening=a.scenes[0],place=draft.places.find(p=>p.id===opening.placeId);
    const summary=resolveText(a.hook,a,state,draft),body=resolveText(opening.text,a,state,draft),clue=resolveText(opening.clue,a,state,draft);
    assert.notEqual(body,summary);assert.ok(body.includes(place.name));assert.match(body,/Gruppen|gruppen|Låt dem/);assert.doesNotMatch(body+clue,/\[(?:ctx\.|fl\.|guide|witness|place)/);
    assert.doesNotMatch(clue,/Ekot visar:|Posten om .+ är signerad/);
  }
});
test('duplicate stock openings migrate while authored scenes and played opening memories stay intact',()=>{
  const state=createInitialState(),a=state.adventures[0],first=a.scenes[0];first.text=a.hook;first.clue=a.scenes[1].clue;
  const loaded=validateState(clone(state));assert.equal(loaded.adventures[0].scenes[0].text,'[ctx.openingText]');assert.equal(loaded.adventures[0].scenes[0].clue,'[ctx.openingClue]');
  const authored=clone(state);authored.adventures[0].scenes[0].text='Mitt eget möte vid den röda dörren.';assert.equal(validateState(authored).adventures[0].scenes[0].text,'Mitt eget möte vid den röda dörren.');
  beginScene(state,a.campaignId,a.id,first.id);const before=clone(state.npcs.flatMap(n=>n.memories));
  const played=validateState(clone(state));assert.equal(played.adventures[0].scenes[0].text,a.hook);assert.deepEqual(played.npcs.flatMap(n=>n.memories),before);
});
