import {generateNPC} from './npc-generator.js';
import {seededRandom} from './random.js';

// A workplace defines the job and duties. The existing NPC generator provides
// identity, appearance, voice, manner and reaction; no adventure-specific facts.
const job=(name,tags,goal,duties)=>({name,tags,goal,duties});
export const staffCatalog={
  inn:{
    'Värdshusvärd':job('värdshusvärd',['kontakter','lokalkännedom','rykten'],'ha nöjda gäster och ordning på rummen',['Ta emot gäster','Sköta bokningar och inköp']),
    'Kock':job('kock',['matlagning','hushållning'],'laga god mat med det som finns att köpa',['Planera måltider','Laga mat']),
    'Serveringspersonal':job('servitör',['kontakter','servering'],'ge gästerna ett gott bemötande',['Servera mat och dryck','Hålla ordning i matsalen']),
    'Stallskötare':job('stallskötare',['djurhållning','transport'],'hålla gästers riddjur välskötta',['Utfodra och vattna djur','Sköta stallet'])
  },
  shop:{
    'Handlare':job('handlare',['förhandling','kontakter'],'hålla varulagret i skick och få handeln att löna sig',['Köpa in och sälja varor','Sköta räkenskaper']),
    'Biträde':job('butiksbiträde',['handel','kontakter'],'bli skicklig på att hjälpa kunder',['Betjäna kunder','Fylla på varulagret'])
  },
  smith:{
    'Smed':job('smed',['hantverk','metallarbete'],'leverera hållbara verktyg i tid',['Smida och reparera metallföremål','Sköta ässjan']),
    'Lärling':job('smedslärling',['hantverk','metallarbete'],'lära sig smedens hantverk',['Förbereda material','Hjälpa till vid enklare smidesarbeten'])
  },
  farm:{
    'Jordbrukare':job('jordbrukare',['odling','natur'],'få en tillräcklig skörd för hushållet och försäljning',['Planera sådd och skörd','Sköta mark och förråd']),
    'Gårdsarbetare':job('gårdsarbetare',['odling','natur'],'göra gårdens arbete väl och trygga sin försörjning',['Arbeta på åkrarna','Underhålla gården'])
  },
  fish:{
    'Fiskhandlare':job('fiskhandlare',['handel','lokalkännedom'],'sälja färsk fisk och minska svinnet',['Köpa in och sälja fisk','Kontrollera färskhet']),
    'Biträde':job('fiskbodbiträde',['handel','matberedning'],'lära sig ta vara på dagens fångst',['Rensa och förvara fisk','Hjälpa kunder'])
  },
  mine:{
    'Förrådsförvaltare':job('förrådsförvaltare',['logistik','kontakter'],'se till att gruvarbetet har rätt utrustning',['Hålla reda på verktyg och material','Lämna ut utrustning']),
    'Arbetare':job('förrådsarbetare',['logistik','transport'],'hålla materialet i ordning',['Ta emot och flytta material','Kontrollera förrådet'])
  },
  bakery:{
    'Bagare':job('bagare',['matlagning','hantverk'],'baka bröd av jämn kvalitet',['Baka bröd','Planera inköp av mjöl']),
    'Lärling':job('bagarlärling',['matlagning','hantverk'],'lära sig baka självständigt',['Förbereda deg','Sköta bakredskap'])
  },
  warehouse:{
    'Magasinsförvaltare':job('magasinsförvaltare',['logistik','handel'],'hålla varorna torra och leveranserna i ordning',['Registrera varor','Planera lagring']),
    'Lastare':job('lastare',['logistik','transport'],'få varorna säkert till rätt plats',['Lasta och lossa','Flytta varor i magasinet'])
  }
};
const everydaySecrets=['Vill gärna lära sig ett nytt hantverk men har inte berättat det för någon.','Är orolig för sin privatekonomi men vill inte prata om det.','Drömmer om att någon gång arbeta mindre och få mer tid för sig själv.','Tycker att det är svårt att säga nej till den som ber om hjälp.'];
export function generatePlaceStaff({role,id,seed,used=[],place}){
  const profile=staffCatalog[place.type]?.[role];
  if(!profile)throw Error('Ingen personalkatalog för '+place.type+'/'+role);
  const rng=seededRandom(seed),choose=items=>items[Math.floor(rng()*items.length)];
  const duties=[...profile.duties];
  // Fewer employees cover additional services; no fictitious extra person.
  if(place.type==='inn'&&role==='Värdshusvärd'){
    if(place.size===1)duties.push('Laga mat','Servera mat och dryck');
    if(place.size===2)duties.push('Servera mat och dryck');
  }
  const work={placeId:place.id,workplace:place.name,workplaceType:place.type,workplaceSize:place.size,setting:place.setting,duties,roleLabel:role};
  return generateNPC({profession:profile.name,catalog:[profile],strictProfession:true,pick:choose,excludeNames:used,id,secrets:everydaySecrets,work});
}
