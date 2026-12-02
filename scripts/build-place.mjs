import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const read=name=>readFileSync(new URL('../dist/'+name,import.meta.url),'utf8');
// Closed module list; offline HTML uses exactly the same sources as Node tests.
function bundle(name,variable,imports,exports){
  const source=read(name).replace(/^import .*?;\s*$/gm,'').replace(/^export /gm,'');
  return `const ${variable}=(()=>{\n${imports}\n${source}\nreturn {${exports}};\n})();\n`;
}
const engine=bundle('names.js','Names','','generateName,styleForAncestry,npcAncestries')+
  bundle('npc-generator.js','NPC','const {generateName,styleForAncestry,npcAncestries}=Names;','generateNPC,generateRoleNPC,professionCatalog,professionNames,looks,portrayals')+
  bundle('random.js','Random','','seededRandom')+
  bundle('seeded-npc.js','SeededNPC','const {generateNPC}=NPC; const {seededRandom}=Random;','generateNPCFromSeed,generateNPCVariants,seededPicker')+
  bundle('place-staff.js','Staff','const {generateNPCFromSeed,seededPicker}=SeededNPC;','generatePlaceStaff,localAncestryMix')+
  bundle('place-engine.js','Engine','const {generatePlaceStaff}=Staff; const {generateName}=Names;','PlaceEngine')+
  'const PlaceEngine=Engine.PlaceEngine;\nif(typeof module!==\'undefined\')module.exports=PlaceEngine;\n';
const html=read('place-template.html').replace('/* ENGINE */',()=>engine).replace('/* UI */',()=>read('place-ui.js'));
writeFileSync(fileURLToPath(new URL('../dist/platsgenerator.html',import.meta.url)),html);
