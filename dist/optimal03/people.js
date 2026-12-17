// Observable actions and register selected from the actual NPC generator's
// portrayal (not from the role). No new secret, skill, mandate or allegiance.
import {generateNPC,portrayals} from '../npc-generator/npc-generator.js';
const styles=[
 ['sänker rösten och väntar tills ni lyssnar','En sak i taget.','Vad är viktigast just nu?','Vill ha ett tydligt besked innan nästa steg.'],
 ['räknar på fingrarna, tappar räkningen och börjar om','Vänta, vi måste räkna.','Vem av er tar första steget?','Söker praktisk arbetsfördelning när tiden är knapp.'],
 ['står tyst ett ögonblick innan orden kommer','Det kunde ha varit enklare.','Vad tänker ni göra?','Svarar kort; uppskattar att ett löfte hålls.'],
 ['vänder sig mot dem som väntar','Vi måste tänka på dem som väntar.','Hur får vi med dem också?','Sätter de utsatta före den egna bekvämligheten.'],
 ['rätar på ryggen innan frågan ställs','Först vill jag ha ett klart besked.','Vad kan vi faktiskt kontrollera?','Vill kunna visa underlag för sitt beslut.'],
 ['lutar sig närmare och sänker rösten','Hör på mig en stund.','Kan jag lita på att ni inte lovar mer än ni kan hålla?','Vill veta vem som står fast vid ett avtal.'],
 ['ser från er till arbetsplatsen','Vi tar det i tur och ordning.','Vilken del börjar vi med?','Ordnar arbetet i små kontrollerbara steg.'],
 ['tittar på var och en av er i tur och ordning','Jag vill höra vad ni har sett.','Vad har vi missat?','Söker nya möjligheter men behöver prioritera.'],
 ['betraktar er en stund innan frågan kommer','Jag vill skilja på det vi vet och det vi tror.','Vad har ni själva sett?','Begär stöd för påståenden före beslut.'],
 ['möter er blick och väntar på ett tydligt svar','Vi kan hjälpas åt.','Vad behöver ni av mig?','Vill ha klara åtaganden och konkreta villkor.']
];
export function persona(n){const index=portrayals.findIndex(p=>p.voice===n.voice);if(index<0||!styles[index])throw Error('Okänd litterär NPC-röst');const [gesture,preface,question,habit]=styles[index];return {index,gesture,preface,question,habit,voice:n.voice};}
export const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
export const introduce=n=>cap(n.naming.introduction);
export const quote=s=>'”'+String(s).replace(/^”|”$/g,'')+'”';
export function dialogue(n,line,{gesture=false,register=true}={}){const p=persona(n);return `${gesture?introduce(n)+' '+p.gesture+'. ':n.name+' säger: '}${quote((register?p.preface+' ':'')+line)}`;}

// An independent second portrayal of the same stable role/identity. Mechanics,
// profession, name, knowledge, allegiance, line and goals are deliberately fixed.
export function alternatePortrait(n,seed){
 for(let i=0;i<32;i++){
  const alt=generateNPC({id:n.id,seed:seed+'|portrait|'+i,fixedName:n.name,ancestry:n.ancestry,catalog:[{id:n.professionId,name:n.profession,goal:n.story.goals[0],tags:n.tags,secrets:[n.secret]}],professionId:n.professionId,statBlock:false});
  if(alt.voice!==n.voice){const {voice,manner,appearance,pressure}=alt;return {...n,voice,manner,appearance,pressure};}
 }
 throw Error('Ingen alternativ NPC-gestaltning');
}
