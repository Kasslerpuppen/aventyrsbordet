import { capitalizeExpert, namedSkill, stories, adventures, decisionMakers, realms, realmVariants, templates, heldThreats, seedReadAlouds, priceTemplates, epicProtectorStories, epicProtectorRealms, epicProtectorOffset, epicSceneColors, journeyColors, journeyOptions, lureDetails, lureSignals, lureDetailOrder, routeDetails, discoveryDetails, journeyRealms, journeyNpcs, journeySideScenes, epicJourneys, epicJourneyRealms, epicJourneyCompanions, epicJourneyOtherCompanions, journeyCampaigns, journeyReadAloudOpeners, epicProtectionRealms, regionalContacts, capitalizeName, journeyContactScene, journeyLocalScenes, journeyParts, journeyMotifColors, journeyTemplates, epicJourneyTemplates, journeyAdventureParts, epicProtectionStories, protectionStories, protectionRealms, protectionArchetypes, protectionPackages, protectionTitleVariants, sidequestSeeds, sidequestRealmProfiles, sidequestColors, sidequestArchetypes } from './scenario-content-v20.js';
    const sharedFieldLabels = {
      "Plats": ["place", "Plats"],
      "Läs högt för spelarna": ["read-aloud", "Läs högt för spelarna"],
      "Ledtrådar": ["clues", "Ledtrådar"],
      "Rollpersonerna kan": ["possible-paths", "Möjliga vägar"],
      "Möjlig handling": ["possible-paths", "Möjliga vägar"],
      "Om de misslyckas": ["failure-consequences", "Följder vid misslyckande"],
      "Om rollpersonerna misslyckas": ["failure-consequences", "Följder vid misslyckande"],
      "Om färden dröjer": ["waiting-consequences", "Följder vid väntan"],
      "Insats": ["waiting-consequences", "Följder vid väntan"],
      "Om de lyckas": ["success-consequences", "Följder vid framgång"],
      "Belöning vid framgång": ["reward", "Belöning"],
      "Belöning": ["reward", "Belöning"],
      "Följder vid väntan": ["waiting-consequences", "Följder vid väntan"],
      "Följder vid misslyckande": ["failure-consequences", "Följder vid misslyckande"],
      "Möjliga vägar": ["possible-paths", "Möjliga vägar"],
      "Uppdraget": ["quest", "Uppdrag"],
      "Situation för spelledaren": ["gm-situation", "Situation för spelledaren"],
      "Scenens förlopp": ["scene-flow", "Scenens förlopp"],
      "Spelledarstöd": ["gm-guidance", "Spelledarstöd"],
      "För rollpersonerna": ["gm-note", "För rollpersonerna"],
      "Målet": ["objective", "Mål"],
      "Möjlig fortsättning": ["continuation", "Fortsättning"],
      "Avslutning": ["finale", "Avslutning"]
    };
    function outputField(label) {
      if (sharedFieldLabels[label]) return { id: sharedFieldLabels[label][0], label: sharedFieldLabels[label][1] };
      const id = label.toLocaleLowerCase("sv").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      return { id: id || "text", label };
    }

// Keep V20's ordered field list independent of HTML and campaign storage.
function block(role,title,place,read,items){
  return {role,title,place,read,fields:items.map(([label,text])=>({...outputField(label),text}))};
}
export function compose(format,current,realmKeyInput,length,random){
const realm=realmKeyInput;
    function choose(options, previous) {
      const available = options.filter(option => option !== previous);
      return available[Math.floor(random() * available.length)];
    }
const decisionBags = new Map();
let decisionMaker;
function drawDecisionMaker() {
  const realm = realmKeyInput;
  let bag = decisionBags.get(realm);
  if (!bag?.length) {
    bag = decisionMakers[realm].slice();
    decisionBags.set(realm, bag);
  }
  const eligible = bag.filter(candidate => candidate !== decisionMaker);
  const position = bag.indexOf(eligible[Math.floor(random() * eligible.length)]);
  decisionMaker = bag.splice(position, 1)[0];
}
function decisionScene(scene) {
  const {name, place, concern, support} = decisionMaker;
  return {
    ...scene, title:"Mötet med " + name, place, color:"red",
    concern,
    situation:scene.dispute + " Gruppen behöver övertyga " + name + " om att hjälpa till.",
    success:support + " " + scene.success
  };
}

function factsForCurrent(){
  const d = {...stories[current].facts};
  if (current >= epicProtectorOffset) {
    const [sign, stakes] = epicProtectorRealms[realm][current - epicProtectorOffset];
    return { ...d, realmSign: sign, realmStakes: stakes, horizon: d.horizon + " " + stakes };
  }
  const v=realmVariants[realm][current];
  d.crisis=v[0];d.consequence=v[1];d.cause=v[2]+(v[2].includes(",")?",":"")+" är bunden "+v[3]+" och håller "+heldThreats[current]+" tillbaka.";
  d.proof=v[4];d.horizon=v[5];d.price=priceTemplates[current](v[2].split(",")[0]);
  return d;
}
function makeTitle(base,previous=""){const place=realms[realm].scenePlaces[2],options=[base,`${base} — ${place}`].filter(value=>value!==previous);return options[Math.floor(random()*options.length)]}

function protector(){
 const indices=Object.fromEntries(Object.entries(templates).map(([key,list])=>[key,Math.floor(random()*list.length)]));
 drawDecisionMaker();
 const title=makeTitle(stories[current].title);
  const s=stories[current],d=factsForCurrent(),m=length,paragraphs=["blue","red","green","amber","violet"].map(key=>templates[key][indices[key]](d));
  if (s.methodHead) {
    const blueOptions = [
      [d.crisis, d.realmSign, d.consequence],
      [d.realmSign, d.crisis, d.consequence],
      [d.consequence, d.crisis, d.realmSign]
    ];
    const useLong = m === "long" || (m === "mixed" && random() < 0.5);
    paragraphs[0] = [...blueOptions[indices.blue], ...(useLong ? [d.realmStakes] : [])].join(" ");
  } else if(m==="short"){
    paragraphs[0]=`${d.crisis} ${d.consequence}`;paragraphs[1]=`${d.cause} ${d.proof} ${d.price}`;paragraphs[2]=`${d.method} ${d.limit}`;paragraphs[3]=`${namedSkill(d)} ${d.assignment}`;paragraphs[4]=`${d.enemy} ${d.refuge}`;
  }else if(m==="mixed"){
    const short=[`${d.crisis} ${d.consequence}`,`${d.cause} ${d.proof} ${d.price}`,`${d.method} ${d.limit}`,`${namedSkill(d)} ${d.assignment}`,`${d.enemy} ${d.refuge}`];
    paragraphs.forEach((_,i)=>{if(random()<.5)paragraphs[i]=short[i]});
  }
  const methodHead=s.methodHead || ["En avledningsränna","Så sjukdomen på tom mark","Återför de förlorade namnen","Tänd fyren genom vattnet","Rikta om borgens åskledare"][current];

 const a=adventures[current],realmData=realms[realm];
  const useLongOpening=m==="long"||(m==="mixed"&&random()<.65);
  const openingRead=current===1?seedReadAlouds[realm]:s.long;
  const epicOpening = useLongOpening ? s.long : s.short;
  const epicLead = [null, s.alternativeOpening, d.realmSign][indices.blue];
  const openingText = s.methodHead
    ? (epicLead ? epicOpening.replace(/^.*?[.!?](?=\s|$)/, epicLead) : epicOpening)
    : (useLongOpening ? openingRead : openingRead.split(/(?<=[.!?])\s+/).slice(0,3).join(" "));
  const epicOpeningPlaces = ["slagfältet nedanför kröningstornet", "stadens port vid segerparaden", "sundet mellan de båda flottorna"];
  const openingPlace = s.methodHead ? epicOpeningPlaces[current - epicProtectorOffset] : realmData.scenePlaces[2];

 const quest=capitalizeExpert(d.expert)+" förmedlar en vädjan från "+decisionMaker.name+". Uppdraget är att "+a.mission.replace(/[.!?…]+$/, "")+".";
 const opening=block('opening','Öppningsscen',openingPlace,openingText,[['Uppdraget',quest],['Om rollpersonerna misslyckas',d.horizon]]);
 const scenes=a.scenes.map((record,index)=>{
   const scene=index===1?decisionScene(record):record;
   const longMode=m==="long"||(m==="mixed"&&random()<.65);
   const place=s.methodHead||index===1?scene.place:realmData.scenePlaces[index];
  const shortRead=scene.read.split(/(?<=[.!?])\s+/).slice(0,2).join(" ");
  const readAloud = longMode ? scene.read : shortRead;

   return block('middle',scene.title,place,[readAloud,scene.concern].filter(Boolean).join(' '),[
    [longMode?'Scenens förlopp':'Situation för spelledaren',scene.situation],['Rollpersonerna kan',scene.action.replace(/[.!?…]+$/,".")],
    ['Om de lyckas',scene.success],['Om de misslyckas',scene.failure]]);
 });
 return {title,background:paragraphs,methodHead,scenes:[opening,...scenes],
   guidance:'Välj de scener som passar. De kan spelas i valfri ordning och behöver inte alla användas.',
   goal:a.goal,reward:a.reward,continuation:a.continuation,stakes:d.horizon,cause:d.cause,proof:d.proof,
   people:[[d.expert,d.skill,d.assignment],[decisionMaker.name,decisionMaker.concern,decisionMaker.support]]};
}
    let journeyContent = {};
    const journeyRotations = new Map();
    function drawJourneyOption(items) {
      if (!journeyRotations.has(items)) {
        const order = items.slice();
        for (let index = order.length - 1; index > 0; index--) {
          const other = Math.floor(random() * (index + 1));
          [order[index], order[other]] = [order[other], order[index]];
        }
        journeyRotations.set(items, { order, index: -1 });
      }
      const rotation = journeyRotations.get(items);
      rotation.index = (rotation.index + 1) % rotation.order.length;
      return rotation.order[rotation.index];
    }
    const fillJourney = (template, data) => template.replace(/\{(\w+)\}/g, (_, key) => {
      if (typeof data[key] !== "string") throw new Error("Saknat textfält i färdformatet: " + key);
      return data[key];
    });
    function makeAdventureTitle(baseTitle, realmKey, previous = "", place = "") {
      const landmark = place || journeyRealms[realmKey].scenePlaces[2];
      const options = [baseTitle, `${baseTitle} — ${landmark}`];
      return choose(options, previous);
    }
    function chooseJourneyTemplates(mode, previous = []) {
      const longIndices = new Set();
      if (mode === "mixed") {
        const available = journeyParts.map((_, index) => index);
        const count = 1 + Math.floor(random() * (journeyParts.length - 1));
        for (let i = 0; i < count; i++) {
          longIndices.add(available.splice(Math.floor(random() * available.length), 1)[0]);
        }
      }
      return journeyParts.map((part, index) => {
        const useLong = mode === "long" || longIndices.has(index);
        const library = journeyContent.campaign.id === "free" ? journeyTemplates : epicJourneyTemplates;
        const options = library[part][useLong ? "long" : "short"];
        const prior = previous[index];
        const available = index === 0 && prior
          ? options.filter(option => option.split(" ", 1)[0] !== prior.split(" ", 1)[0])
          : options;
        return choose(available, prior);
      });
    }
    function chooseJourneySceneTemplates(mode, previous = []) {
      const longIndices = new Set();
      if (mode === "mixed") {
        const available = journeyAdventureParts.map((_, index) => index);
        const count = 1 + Math.floor(random() * (journeyAdventureParts.length - 1));
        for (let i = 0; i < count; i++) {
          longIndices.add(available.splice(Math.floor(random() * available.length), 1)[0]);
        }
      }
      return journeyAdventureParts.map((part, index) => {
        return {
          long: mode === "long" || longIndices.has(index),
          version: previous[index] ? 1 - previous[index].version : Math.floor(random() * 2)
        };
      });
    }
    function journeyValues() {
      const { campaign, lure, route, discovery } = journeyContent;
      const realmKey = realmKeyInput;
      const realm = journeyRealms[realmKey];
      const localized = epicJourneyRealms[realmKey][campaign.realmKind];
      const [realmOpening, realmRouteEcho, realmDecisionEcho] = localized || [realm.opening, realm.routeEcho, realm.decisionEcho];
      return {
        realmOpening, realmName: realm.name, realmRouteEcho, realmDecisionEcho,
        lureBackground: lure.background, lureCustom: lure.custom, lureEcho: lure.echo,
        lureSign: lure.sign, lureGoal: lure.goal, lureHorizon: lure.horizon,
        routeBackground: route.background, routeEcho: route.echo, routeCondition: route.condition,
        routePrice: route.price, routeChoice: route.choice,
        discoveryBackground: discovery.background, discoveryEcho: discovery.echo,
        discoverySign: discovery.sign, discoveryReveal: discovery.reveal,
        discoveryDecision: discovery.decision, discoveryCost: discovery.cost
      };
    }
    function renderJourneyBackground() {
      const values = journeyValues();
      const motifs = new Set();
      const templates = journeyContent.archetypes.map(template => template.replace(/\{(?:lureEcho|routeEcho|discoveryEcho)\}/g, motif => {
        if (motifs.has(motif)) return "";
        motifs.add(motif);
        return motif;
      }).replace(/ {2,}/g, " ").trim());

 return templates.map(t=>fillJourney(t,values));
}
    function openingWithNewFirstSentence(text, firstSentence) {
      return text.replace(/^.*?[.!?](?=\s|$)/, firstSentence);
    }

    function chooseJourneyReadAloud(scene, index, version) {
      if (version === 0) return scene.readAloud;
      if (scene.alternativeReadAloud) return openingWithNewFirstSentence(scene.readAloud, scene.alternativeReadAloud);
      const records = [journeyOptions.lure, journeyNpcs, journeySideScenes, journeyOptions.route, null, journeyOptions.discovery];
      const selected = [journeyContent.lure, journeyContent.npc, journeyContent.extra, journeyContent.route, null, journeyContent.discovery];
      const key = records[index] ? records[index].indexOf(selected[index]) : realm;
      return openingWithNewFirstSentence(scene.readAloud, journeyReadAloudOpeners[index][key]);
    }

    function makeJourneyScene(scene, part, index) {
      const role = index === 0 ? "opening" : index === 5 ? "finale" : "middle";
      const { long, version } = journeyContent.sceneArchetypes[index];
      const selectedReadAloud = chooseJourneyReadAloud(scene, index, version);
      const readAloud = long
        ? selectedReadAloud
        : selectedReadAloud.split(/(?<=[.!?])\s+/).slice(0, index === 0 ? 3 : 2).join(" ");
      const action = scene.action.replace(/[.!?…]+$/, "") + ".";
      const outcome = version === 0
        ? [["Om de lyckas", scene.success], ["Om de misslyckas", scene.failure]]
        : [["Om de misslyckas", scene.failure], ["Om de lyckas", scene.success]];
      const situation = ["Situation för spelledaren", scene.situation];
      const possibleAction = ["Rollpersonerna kan", action];
      const guide = version === 0 ? [situation, possibleAction, ...outcome] : [possibleAction, situation, ...outcome];
      const supportFields = long
        ? (version === 0 ? [["Scenens förlopp", scene.situation], possibleAction, ...outcome] : [possibleAction, ["Scenens förlopp", scene.situation], ...outcome])
        : guide;

 return block(role,scene.title,scene.place,readAloud,supportFields);
}
    function renderJourneyAdventure() {
      const { campaign, lure, route, discovery, npc, extra } = journeyContent;
      const realm = journeyRealms[realmKeyInput];
      const opening = { title: `Öppningsscen: ${lure.title}`, place: campaign.id === "free" ? realm.scenePlaces[2] : lure.place, readAloud: lure.openingReadAloud, alternativeReadAloud: lure.alternativeReadAloud, situation: lure.openingSituation, action: lure.openingAction, success: lure.openingSuccess, failure: lure.openingFailure };
      const npcScene = { title: `Mötet med ${npc.name}`, place: npc.place, readAloud: npc.readAloud, alternativeReadAloud: npc.alternativeReadAloud, situation: npc.situation, action: npc.action, success: npc.success, failure: npc.failure, role: npc.role };
      const sideScene = extra;
      const realmScene = journeyContent.contact;
      const routeScene = { title: route.title, place: route.path, readAloud: route.sceneReadAloud, alternativeReadAloud: route.alternativeReadAloud, situation: route.situation, action: route.action, success: route.success, failure: route.failure, condition: route.condition, price: route.price };
      const finalScene = { title: `Upptäckt: ${discovery.title}`, place: discovery.place, readAloud: discovery.readAloud, alternativeReadAloud: discovery.alternativeReadAloud, situation: campaign.id === "free" ? discovery.situation : discovery.situation + " " + discovery.cost, action: discovery.decision.replace(/^Ni kan /, ""), success: discovery.success, failure: discovery.failure, reveal: discovery.reveal };
      const scenes = [
        makeJourneyScene(opening, "lure", 0), makeJourneyScene(npcScene, "route", 1),
        makeJourneyScene(sideScene, "route", 2), makeJourneyScene(routeScene, "route", 3),
        makeJourneyScene(realmScene, "realm", 4), makeJourneyScene(finalScene, "discovery", 5)
      ];
      const consequenceFirst = journeyContent.sceneArchetypes[0].version === 1;
      const stakes = consequenceFirst
        ? lure.horizon + " Därför behöver ni " + lure.goal + "."
        : "Målet är att " + lure.goal + ". " + lure.horizon;
      const support = consequenceFirst
        ? "Låt rollpersonerna välja vart de går först. Om de följer leden mot målet kan du spela vägscenen. Övriga möten kan komma före eller efter den."
        : "Du kan spela vägscenen när rollpersonerna ger sig av mot målet. Lägg mötet, sidospåret och den lokala kontakten där de passar längs färden.";

 return {title:journeyContent.adventureTitle,background:renderJourneyBackground(),scenes,stakes,guidance:support,
 goal:lure.goal,reward:discovery.success,continuation:discovery.decision,
 people:[[npc.name,npc.situation,npc.action,npc.role],[realmScene.title.startsWith('Mötet med ')?realmScene.title.slice(10):({south:'vägvisare',north:'vägvisare',heartlands:'vägvisare',elves:'vårdare',orcs:'spejare',dwarves:'väktaren'})[realmKeyInput],realmScene.situation,realmScene.action]]};
}
    function generateJourney() {
      journeyRotations.clear();
      const previousTitle = journeyContent.adventureTitle;
      const selected = current;
      const campaign = selected === "all" ? choose(journeyCampaigns, journeyContent.campaign)
        : journeyCampaigns.find(item => item.id === selected);
      journeyContent = {
        campaign,
        lure: drawJourneyOption(campaign.lure),
        route: drawJourneyOption(campaign.route),
        discovery: drawJourneyOption(campaign.discovery),
        npc: drawJourneyOption(campaign.npc),
        extra: drawJourneyOption(campaign.extra),
        contact: choose(journeyLocalScenes[realm], journeyContent.contact)
      };
      journeyContent.adventureTitle = makeAdventureTitle(journeyContent.lure.title, realm, previousTitle, journeyRealms[realm].scenePlaces[2]);

 journeyContent.archetypes=chooseJourneyTemplates(length);
 journeyContent.sceneArchetypes=chooseJourneySceneTemplates(length);
 return renderJourneyAdventure();
}
    let protectionContent;
    let protectionContact;
    let protectionTitle = "";
    const protectionContactRotations = new Map();
    function drawProtectionContact() {
      const realm = realmKeyInput;
      let remaining = protectionContactRotations.get(realm);
      if (!remaining?.length) {
        remaining = regionalContacts[realm].slice();
        protectionContactRotations.set(realm, remaining);
      }
      const next = choose(remaining, protectionContact);
      remaining.splice(remaining.indexOf(next), 1);
      protectionContact = next;
    }
    let protectionVariants = [];
    let protectionCopyText = "";

    function selectProtectionArchetypes() {
      const mode = length;
      const sections = protectionArchetypes.length + 4;
      const longSections = new Set(mode === "long" ? Array.from({length: sections}, (_, i) => i) : []);
      if (mode === "mixed") {
        while (longSections.size < sections / 2) longSections.add(Math.floor(random() * sections));
      }
      protectionVariants = Array.from({length: sections}, (_, i) => ({
        length: longSections.has(i) ? "long" : "short",
        version: protectionVariants[i] ? 1 - protectionVariants[i].version : Math.floor(random() * 2)
      }));
    }

    function localizeProtectionText(text, realmKey, storyIndex) {
      const place = protectionRealms[realmKey][storyIndex][0];
      const originalPlace = protectionRealms.heartlands[storyIndex][0];
      let result = text.replaceAll(originalPlace, place);
      if (realmKey === "orcs" && storyIndex === 0) {
        result = result.replace(/näckens/giu, "floddemonens").replace(/näcken/giu, "floddemonen")
          .replace(/kungens/giu, "klanledarens").replace(/kungen/giu, "klanledaren")
          .replaceAll("Vallmästaren Borin", "Vallväktare Oruk");
      }
      return result;
    }
    function makeProtectionTitle(storyIndex, realmKey, previous = "") {
      const place = protectionRealms[realmKey][storyIndex][0];
      const base = localizeProtectionText(protectionStories[storyIndex].title, realmKey, storyIndex);
      const options = storyIndex === 0
        ? protectionTitleVariants[realmKey]
        : [base, `${base} — ${place}`];
      return choose(options, previous);
    }

    function protectionValues() {
      const { crisis, cause, method, expert, refuge } = protectionContent;
      const index = Number(current);
      const [place, realmStakes, localResponse, localAction] = protectionRealms[realm][index];
      const localize = text => localizeProtectionText(text, realm, index);
      const title = protectionTitle || makeProtectionTitle(index, realm);
      const [contact, , resource, terms] = protectionContact;
      const localHelp = capitalizeName(contact) + " kan ordna " + resource + ". " + terms;
      const localFacts = Object.fromEntries(Object.entries({ ...crisis, ...cause, ...method, ...refuge })
        .map(([key, text]) => [key, localize(text)]));
      return {
        ...localFacts, title, place, realmStakes, localResponse, localAction, localHelp, methodAction: localize(method.action),
        expert: localize(expert.person) + " " + localize(expert.clue),
        expertLead: localize(expert.person) + " föreslår en annan lösning.",
        clue: localize(expert.pronoun + " " + expert.clue),
        person: expert.person
      };
    }

    function renderProtection() {
      const values = protectionValues();
      const background = protectionArchetypes.map((part, i) => {
        const { length, version } = protectionVariants[i];
        const fragments = Array.from(part[length][version].matchAll(/\{(\w+):(\w+)\}/g), ([, color, key]) => [color, values[key]]);

 return fragments.map(([,text])=>text).join(' ');
 });
      const alternativeScene = openingWithNewFirstSentence(values.scene, values.alternativeScene);
      const shortScene = text => text.split(/(?<=[.!?])\s+/).slice(0, 3).join(" ");
      const opening = [
        [shortScene(values.scene), shortScene(alternativeScene)],
        [values.scene, alternativeScene]
      ];
      const sceneTemplates = [
        ["Öppningsscen", "blue", "Läs högt för spelarna", opening],
        ["Förnya eden", "red", "Möjlig handling", [
          [values.action + " " + values.direct, values.direct + " " + values.action],
          [values.direct + " " + values.action + " " + values.shelter, values.opposition + " " + values.action + " " + values.direct]
        ]],
        ["Ta en annan väg", "green", "Möjlig handling", [
          [values.result + " " + values.methodAction, values.methodAction + " " + values.result],
          [values.expert + " " + values.methodAction + " " + values.result, values.path + " " + values.cost + " " + values.methodAction + " " + values.result]
        ]],
        ["Om tiden går ut", "blue", "Insats", [
          [values.stakes, values.realmStakes],
          [values.stakes + " " + values.realmStakes, values.realmStakes + " " + values.stakes]
        ]]
      ];
      const scenes = sceneTemplates.map(([title, color, label, options], i) => {
        const { length, version } = protectionVariants[protectionArchetypes.length + i];
        const text = options[Number(length === "long")][version];
        const role = i === 0 ? "opening" : i === 3 ? "waiting-consequences" : "middle";
        const help = version === 0
          ? (length === "long" ? values.localResponse + " " + values.localHelp + " " + values.localAction : values.localHelp + " " + values.localAction)
          : (length === "long" ? values.localAction + " " + values.localHelp + " " + values.shelter : values.localAction + " " + values.localHelp);
        const supportFields = i === 0
          ? [["Situation för spelledaren", help, "violet"]]
          : [[i === 3 ? "Följder vid väntan" : label, text, color]];

 return block(role,title,values.place,i===0?text:'',supportFields);
 });
 return {title:values.title,background,scenes:scenes.slice(0,3),stakes:scenes[3].fields[0].text,
 goal:values.action,proof:values.clue,people:[[values.person,values.clue,values.methodAction],[protectionContact[0],values.localHelp,values.localAction]]};
}
    function generateProtection() {
      const index = Number(current);
      const seed = protectionStories[index];
      protectionTitle = makeProtectionTitle(index, realm, protectionTitle);
      protectionContent = Object.fromEntries(protectionPackages.map(([key, variants]) => [key, choose(seed[variants])]));
      drawProtectionContact();
      selectProtectionArchetypes();

 return renderProtection();
}
    const sidequestContactsByRealm = new Map();
    let sidequestContent;
    let sidequestRealmProfile;
    let sidequestAdventureTitle = "";
    let sidequestContact;
    let sidequestVariants = [];
    let sidequestCopyText = "";
    function drawSidequestContact(realmKey, previous = sidequestContact) {
      const contacts = sidequestRealmProfile.contacts;
      sidequestContact = choose(contacts, previous && contacts.includes(previous) ? previous : null);
      sidequestContactsByRealm.set(realmKey, sidequestContact);
    }
    function selectSidequestArchetypes() {
      const mode = length;
      const sections = 6;
      const longSections = new Set(mode === "long" ? Array.from({length: sections}, (_, i) => i) : []);
      if (mode === "mixed") {
        while (longSections.size < 3) longSections.add(Math.floor(random() * sections));
      }
      sidequestVariants = Array.from({length: sections}, (_, i) => ({
        length: longSections.has(i) ? "long" : "short",
        version: Math.floor(random() * 2)
      }));
    }
    function sidequestValues() {
      const realmKey = realm;
      const realmProfile = sidequestRealmProfile;
      return {
        ...sidequestContent,
        realm: realmProfile,
        contact: {
          name: capitalizeName(sidequestContact[0]),
          nameLower: sidequestContact[0],
          place: sidequestContact[1],
          help: sidequestContact[2].replace(/^kan\s+/, ""),
          request: sidequestContact[3]
        },
        place: realmProfile.sites[sidequestContent.seed.site],
        title: sidequestAdventureTitle || makeAdventureTitle(sidequestContent.seed.title, realmKey, "", realmProfile.sites[sidequestContent.seed.site]),
        realmName: journeyRealms[realmKey].name
      };
    }
    function sidequestFill(template, values) {
      return template.replace(/\{(\w+)\.(\w+)\}/g, (_, group, key) => {
        const value = values[group]?.[key];
        if (typeof value !== "string") throw new Error("Saknat textfält i små uppdrag: " + group + "." + key);
        return value;
      });
    }
    function renderSidequest() {
      const values = sidequestValues();
      const background = sidequestColors.map(([key, color], index) => {
        const variant = sidequestVariants[index];
        const text = sidequestFill(sidequestArchetypes[key][variant.length][variant.version], values);

 return text;
 });
      const sceneTemplates = [
        {
          title: "Någon behöver hjälp", color: "blue", index: 3,
          read: [
            "{contact.name} hejdar er {contact.place}. Hen {contact.request}. {mission.opening}",
            "Ni ser {contact.name} {contact.place}. Hen {contact.request}. {mission.opening}"
          ],
          guide: [
            "Rollpersonerna kan fråga {contact.nameLower} vad som redan har prövats, börja arbeta eller söka en annan lösning. {mission.deadline} Om de lyckas kan {contact.nameLower} {contact.help}.",
            "{contact.name} ber rollpersonerna att hjälpa till. {mission.deadline} De kan först ta reda på vem som berörs eller sätta i gång direkt. En framgång gör att {contact.nameLower} kan {contact.help}."
          ],
          shortGuide: [
            "Fråga vad som redan prövats eller börja arbeta. {mission.deadline} Om de lyckas kan {contact.nameLower} {contact.help}.",
            "{contact.name} ber om hjälp. Rollpersonerna kan börja genast eller ta reda på vem som berörs först. {mission.deadline}"
          ]
        },
        {
          title: "Hindret visar sig", color: "red", index: 4,
          read: ["{obstacle.read} {obstacle.sign}", "{obstacle.sign} {obstacle.read}"],
          guide: [
            "{obstacle.situation} Rollpersonerna kan {obstacle.action}. Om de lyckas: {obstacle.success} Om de misslyckas: {obstacle.failure}",
            "Det här är vad som står i vägen: {obstacle.situation} Pröva att {obstacle.action}. Framgång: {obstacle.success} Bakslag: {obstacle.failure}"
          ],
          shortGuide: [
            "{obstacle.situation} Rollpersonerna kan {obstacle.action}. Framgång: {obstacle.success} Bakslag: {obstacle.failure}",
            "Prova en lösning: {obstacle.action}. Om den fungerar: {obstacle.success} Om den misslyckas: {obstacle.failure}"
          ]
        },
        {
          title: "Vad är värt att rädda?", color: "green", index: 5,
          read: ["{choice.question}", "{choice.question} {choice.options}"],
          guide: [
            "{choice.options} Om de lyckas: {choice.success} Om de misslyckas: {choice.failure}",
            "Låt gruppen välja vad som ska prioriteras. {choice.options} Ett lyckat försök leder till detta: {choice.success} Vid ett bakslag: {choice.failure}"
          ],
          shortGuide: [
            "{choice.options} Framgång: {choice.success} Bakslag: {choice.failure}",
            "Be gruppen välja vad som ska prioriteras. {choice.options} Lyckas de: {choice.success} Misslyckas de: {choice.failure}"
          ]
        }
      ];
      const scenes = sceneTemplates.map(scene => {
        const variant = sidequestVariants[scene.index];
        const read = sidequestFill(scene.read[variant.version], values);
        const guide = sidequestFill(scene[variant.length === "long" ? "guide" : "shortGuide"][variant.version], values);
        const role = scene.index === 3 ? "opening" : scene.index === 5 ? "finale" : "middle";
        const supportFields = [[variant.length === "long" ? "Scenens förlopp" : "Situation för spelledaren", guide, scene.color]];
        if (scene.index === 3) supportFields.push(["Följder vid väntan", values.mission.stakes, "blue"]);

 if(role==='finale') supportFields.push(['Belöning',values.choice.reward]);
 return block(role,scene.title,values.place,read,supportFields);
 });
 return {title:values.title,background,scenes,stakes:values.mission.stakes,reward:values.choice.reward,
 people:[[sidequestContact[0],values.contact.request,values.contact.help]]};
}
    function generateSidequest({keepStory = false, keepRealm = true} = {}) {
      const previousSeed = sidequestContent?.seed;
      if (!keepStory || current === "all") {
        if (current === "all") {
          sidequestContent = { seed: choose(sidequestSeeds, previousSeed) };
        } else {
          sidequestContent = { seed: sidequestSeeds[Number(current)] };
        }
      } else if (!sidequestContent) {
        sidequestContent = { seed: sidequestSeeds[Number(current)] || choose(sidequestSeeds) };
      }
      const seed = sidequestContent.seed;
      sidequestContent.mission = choose(seed.mission, sidequestContent.mission);
      sidequestContent.obstacle = choose(seed.obstacle, sidequestContent.obstacle);
      sidequestContent.choice = choose(seed.choice, sidequestContent.choice);
      const realmKey = realm;
      const profiles = sidequestRealmProfiles[realmKey];
      const oldProfile = keepRealm ? sidequestRealmProfile : null;
      sidequestRealmProfile = choose(profiles, oldProfile);
      sidequestAdventureTitle = makeAdventureTitle(seed.title, realmKey, sidequestAdventureTitle, sidequestRealmProfile.sites[seed.site]);
      drawSidequestContact(realmKey, sidequestContactsByRealm.get(realmKey));
      selectSidequestArchetypes();

 return renderSidequest();
}
return {protector,journey:generateJourney,protection:generateProtection,sidequest:generateSidequest}[format]();
}
