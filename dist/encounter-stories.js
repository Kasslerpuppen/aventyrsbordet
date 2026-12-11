export const encounterStoryVersion='1.0.0';
const stories={
 Skog:[
  {situation:'Ett röjt spår korsar stigen vid ett tillfälligt läger. Varelserna håller sig nära skydd och följer gruppens rörelser.',behavior:'De bevakar platsen och försöker hålla ihop snarare än att förfölja långt.',conflictTrigger:'Konflikt börjar om någon tränger in i lägret, tar deras packning eller drar vapen först.',approaches:['Samtal: erbjud mat, information eller en tydlig väg ut.','Undvikande: ta den blötare stigen runt lägret eller vänta tills vakten byts.','Annan handling: visa ett säkert byte eller skapa ett ljud som leder bort uppmärksamheten.']},
  {situation:'Något har fastnat mellan rötter och lämnat färska spår. Varelserna ser gruppen men har ännu inte bestämt om den är ett hot.',behavior:'De håller avstånd, söker skydd och reagerar på vad gruppen gör.',conflictTrigger:'Konflikt börjar om gruppen rusar mot dem eller försöker ta det de bevakar.',approaches:['Samtal: ropa ut avsikten och fråga vad de vaktar.','Undvikande: följ stigen längs bäcken där spåren blir svårare att följa.','Annan handling: erbjud hjälp med det som sitter fast.']}
 ],
 Stad:[
  {situation:'En avspärrad gränd leder till en låst port. Varelserna blockerar vägen medan förbipasserande håller sig undan.',behavior:'De försöker kontrollera passagen och vill helst slippa uppmärksamhet från vakten.',conflictTrigger:'Konflikt börjar om gruppen bryter spärren eller hotar någon på platsen.',approaches:['Samtal: fråga efter tillstånd eller erbjud en överenskommelse.','Undvikande: ta gårdarna bakom handelsboden och gå runt kvarteret.','Annan handling: visa en stämpel, hitta en annan nyckel eller få hjälp av en förbipasserande.']}
 ],
 Ruin:[
  {situation:'I ett rum med nedrasat tak står en gammal kista mellan gruppen och varelserna. Något i rummet har nyligen rörts.',behavior:'De bevakar rummets utgångar och väntar på att gruppen ska visa sina avsikter.',conflictTrigger:'Konflikt börjar när någon öppnar kistan eller går in i den bevakade delen.',approaches:['Samtal: fråga vad de försöker skydda och lyssna efter ett byte.','Undvikande: ta den smala sprickan bakom pelaren.','Annan handling: undersök kistan på avstånd eller säkra den rasade utgången först.']}
 ],
 Kust:[
  {situation:'Vid strandkanten ligger ett uppspolat föremål intill en smal passage. Varelserna står mellan fyndet och den torrare vägen.',behavior:'De följer gruppens händer och försöker hålla sig nära flyktvägen.',conflictTrigger:'Konflikt börjar om gruppen tar föremålet utan att ge dem tid att reagera.',approaches:['Samtal: erbjud att dela fyndet eller fråga vem det tillhör.','Undvikande: invänta lågvatten och följ den yttre klippstigen.','Annan handling: använd en båtshake, lina eller annat redskap för att flytta föremålet utan att gå nära.']}
 ]
};
export function encounterStory(environment,random){const options=stories[environment]??stories.Skog;return structuredClone(options[Math.floor(random()*options.length)]);}
