import {generateNPC,placeProfessions,seededRandom} from './npc-generator/index.js';

export const localAncestryMix={
  farm:{'Människa':72,'Dvärg':8,'Alv':6,'Halvling':5,'Gnom':5,'Orc':1,'Goblin':1,'Tiefling':1,'Drakfödd':1},
  trade:{'Människa':55,'Dvärg':10,'Alv':8,'Halvling':7,'Gnom':5,'Orc':4,'Goblin':4,'Tiefling':4,'Drakfödd':3},
  coast:{'Människa':60,'Dvärg':8,'Alv':7,'Halvling':10,'Gnom':6,'Orc':3,'Goblin':2,'Tiefling':2,'Drakfödd':2},
  mine:{'Människa':55,'Dvärg':20,'Alv':5,'Halvling':6,'Gnom':8,'Orc':3,'Goblin':1,'Tiefling':1,'Drakfödd':1}
};

export const staffCatalog=Object.fromEntries(
  [...new Set(placeProfessions.map(profile=>profile.workplaceType))].map(type=>[
    type,Object.fromEntries(placeProfessions.filter(profile=>profile.workplaceType===type).map(profile=>[
      profile.roleLabel,{...profile}
    ]))
  ])
);

function localAncestry(seed,setting){
  const weights=localAncestryMix[setting]??localAncestryMix.farm;
  const roll=seededRandom(seed+'|local-ancestry')()*100;
  let cumulative=0;
  for(const [ancestry,weight] of Object.entries(weights)){
    cumulative+=weight;
    if(roll<cumulative)return ancestry;
  }
  throw Error('Befolkningsmixen måste summera till 100.');
}

export function generatePlaceStaff({role,id,seed,used=[],place}){
  const catalog=placeProfessions.filter(profile=>profile.workplaceType===place.type);
  const profile=catalog.find(item=>item.roleLabel===role);
  if(!profile)throw Error('Ingen personalkatalog för '+place.type+'/'+role);
  const duties=[...profile.duties];
  if(place.type==='inn'&&role==='Värdshusvärd'){
    if(place.size===1)duties.push('Laga mat','Servera mat och dryck');
    if(place.size===2)duties.push('Servera mat och dryck');
  }
  const work={placeId:place.id,workplace:place.name,workplaceType:place.type,workplaceSize:place.size,setting:place.setting,duties,roleLabel:role};
  const random=seededRandom(seed);
  const pick=items=>items[Math.floor(random()*items.length)];
  return generateNPC({catalog,professionId:profile.id,strictProfession:true,id,seed,pick,
    ancestry:localAncestry(seed,place.setting),excludeNames:used,work});
}
