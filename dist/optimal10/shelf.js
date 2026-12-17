import {polishedCatalog} from '../optimal04/content/revision3/index.js';
import {catalog} from '../optimal04/content/index.js';
import {createCatalog} from '../optimal04/catalog.js';
export const origins={'nasta-vinter':'sju-eldar-ett-tak','fjarde-fyren':'tre-segel-ett-hav'};
const stories={
 'nasta-vinter':[
 'Gäster från nästa vinter',
 'Vid första snön öppnar sig två dörrar till samma vinterhus. Genom den ena kommer folk från de sju byarna. Genom den andra kommer samma människor ett år äldre. Vid gryningen stängs den andra dörren. Vad byarna förbrukar i natt kommer att saknas nästa vinter.',
 [
 ['Två lass med samma yxhugg','Ett vedlass syns på båda sidor om dörren. När en klabb brinner här försvinner den ur nästa vinters trave. Byarna har räknat samma ved två gånger.','Håll båda årens gäster varma. Räkna varje vedlass en gång.','Enas med värdarna om vilka vedlass som verkligen kan eldas och vilka rum som kan bemannas. Låt det som nästa vinter behöver stanna i traven.','Dela veden mellan byarna och förlägg gästerna där det finns både eld och folk som vakar.','I askan ligger ett brev från en vår som ännu inte kommit.'],
 ['Två gäster med samma namn','Ett bymärke går att visa från båda sidor, men ombuden stryker båda namnen när de upptäcker en dubblett. De lediga bäddarna tillhör huset, även när årtalen skiljer sig.','Ge båda gästerna en plats utan att röra sjukbäddarna.','Öppna de uppvärmda rummen för gäster från båda vintrarna efter behov. Fördela ved och vakter med värdarnas lov.','Hitta varma hus i byarna för de gäster som vill flytta. Ingen ska bli kvar i snön för att två namn är lika.','I gästboken står en hälsning till er med er egen handstil.'],
 ['Skolsalen i snön','På andra sidan dörren står redan en skola på husets grund. Därifrån kommer sjuka som förlorade sin vård när huset revs. Barnens familjer lånade bara ut marken till våren.','Ge barnen ett skolrum och de sjuka en varm plats innan huset rivs.','Låt patienterna behålla det varma huset. Be markägarna låna ut marken längre och hitta ett annat skolrum.','Värm och bemanna de två stugorna. Flytta endast de patienter som vill och faktiskt kan tas emot innan skolan öppnar.','Första skoldagen skriver barnen ner vad de minns av två olika vårar.']]],
 'fjarde-fyren':[
 'Den fjärde fyren',
 'Tre städer delar på vakten längs kusten. Förr var de fyra. När havet tog den fjärde staden strök rådet dess namn ur vaktboken. Nu lever hundratals familjer på pråmar bland hustaken. I natt har de tänt fyren igen. Den hamn som svarar måste enligt den gamla sjölagen också ge dem vinterhamn.',
 [
 ['Vakten under vattnet','Alla tre städerna har lämnat samma sträcka obevakad. Familjerna i tornet ser båtarna i mörkret men deras sista eka är full av barn. Hamnarna har plats om de flyttar på höstens spannmålsskepp.','Se till att någon kan ro dit den fjärde fyren pekar före nästa ebb.','Låt städerna dela på båtar, lotsar och mat till en vakt som kan svara fyren.','Dela leden mellan hamnarna och låt två båtar mötas där fyrens ljus skär gränsen.','I gryningen kommer den första pråmen med en skolklass ombord.'],
 ['Ett svar för mycket','Fyrvakten återger varje signal ett slag senare för att även pråmarna ska se den. De tre städerna läser dessutom samma flagga på olika sätt. Det sista svaret kom aldrig från fiskebåten.','Få svar från båten själv och skilj det från fyrens eko.','Pröva ett gemensamt tecken från båda uddarna och kräv ett personligt svar från båten.','Ge varje hamn en egen sträcka och byt signal först när nästa utkik fått svar från båten.','Fyrvaktens dotter kommer med en förteckning över alla som väntar på vinterhamn.'],
 ['Stadens sista lön','Tunnorna bär den sjunkna stadens bomärke. Fogden vill betala roddarna med lasten innan någon hinner läsa vem den tillhör. Ombord finns lönen till de sista väktarna i tornet.','Hjälp de skeppsbrutna och betala roddarna utan att ge bort väktarnas lön.','Dela på vakten och kostnaden för repen. Låt väktarna få lägga fram sitt krav när lasten bärgas.','Låt hamnarna hålla egna båtar och pröva bärgarlönen först när alla är i land.','Väktarna erbjuder sin lön för att köpa loss en kaj åt pråmarna.']]]
};
const added={};
for(const [id,[title,premise,variants]] of Object.entries(stories)){
 added[id]={};
 for(const [j,key] of ['a','b','c'].entries()){
  const p=structuredClone(polishedCatalog[origins[id]][key]);
  const [label,secret,goal,left,right,continuation]=variants[j];
  Object.assign(p,{id,title,premise,secret,goal,continuation});
  p.presentation.background=[premise,label,secret];p.presentation.label=label;
  p.scenes[0].title=label;
  p.scenes[2].actions.forEach((a,i)=>{a.way=i?right:left});
  const costs=id==='nasta-vinter'?[
   ['Värdarna har avtalat om unika vedlass och frivilliga pass. Byn som avstår ved måste ordna sin egen värme.','Byarna har avtalat om egna uppvärmda rum och frivillig flytt. De som flyttar lämnar platsen vid den gemensamma härden.'],
   ['De anslutna byarna tar emot gäster efter den nya regeln. Den som redan bokat en bädd kan få vänta.','Byarna har avtalat om egna mottagningsrum. Två versioner av samma familj kan behöva sova i olika byar.'],
   ['Markägaren har godkänt ett förlängt lån och ett skolrum är ordnat. Barnen får gå dit medan vården fortsätter här.','Mottagning och frivillig flytt till stugorna är ordnade. Vårdarna får gå mellan husen även när vägen snöar igen.']
  ]:[
   ['Städerna har en gemensamt bemannad vakt som kan svara fyren. När de svarar måste de också ordna vinterkaj; spannmålsskeppen kan behöva lossa på redden.','Hamnarna har avtalat om sina sträckor och bekräftat signalerna. När de tar emot pråmarna kan familjer behöva övervintra i skilda städer.'],
   ['Det gemensamma tecknet är prövat och båtens svar bekräftat. När städerna svarar fyren tillsammans delar de ansvaret för vinterkaj.','Gränser och direktkontakt är prövade. Den hamn som väljer att svara fyren får ordna vinterplats åt pråmarna.'],
   ['Städerna har skilt räddning från lön och delat på materialkostnaden. Väktarnas krav står kvar; nästa tross måste bekostas utan deras lön.','Hamnarna har ordnat egna räddningslag med avtalade gränser. Lasten väntar på prövning och roddarna får ännu ingen lön.']
  ];
  p.scenes[2].actions.forEach((a,i)=>{a.success=costs[j][i]});
  p.scenes[2].situation=secret;
  p.reward=id==='nasta-vinter'?'I gästboken kan ni läsa vad gästerna minns av den vinter som väntar.':'Pråmarnas lotsar visar er vägen mellan de sjunkna taken.';
  added[id][key]=createCatalog([p])[id];
 }
}
export const books={...polishedCatalog,...added};
export const registry={...catalog,...Object.fromEntries(Object.keys(added).map(id=>[id,added[id].a]))};
export const retiredStories=Object.freeze([...Object.values(origins),'de-andra-gravarna','den-tysta-fanan','klockans-arvingar','namn-vid-brunnen','tennskulden']);
export const activeBooks=Object.fromEntries(Object.entries(books).filter(([id])=>!retiredStories.includes(id)));
