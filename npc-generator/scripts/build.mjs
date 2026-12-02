import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {professionCatalog} from '../src/npc-generator.js';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
function bundle(path,name,imports,exports){
  const source=read(path).replace(/^import .*?;\s*$/gm,'').replace(/^export /gm,'');
  return `const ${name}=(()=>{\n${imports}\n${source}\nreturn {${exports}};\n})();\n`;
}
const engine=bundle('src/names.js','Names','','generateName,styleForAncestry,npcAncestries')+
  bundle('src/npc-generator.js','NPC','const {generateName,styleForAncestry,npcAncestries}=Names;','generateNPC,generateRoleNPC,professionNames,professionCatalog,looks,portrayals')+
  bundle('src/random.js','Random','','seededRandom')+
  bundle('src/seeded-npc.js','SeededNPC','const {generateNPC}=NPC; const {seededRandom}=Random;','seededPicker,generateNPCFromSeed,generateNPCVariants')+
  'const NPCGenerator=SeededNPC;\nif(typeof module!==\'undefined\')module.exports=NPCGenerator;\n';
const html=read('dist/template.html')
  .replace('/* ENGINE */',()=>engine)
  .replace('/* UI */',()=>read('src/ui.js').replace('/* CATALOG */',JSON.stringify(professionCatalog)));
writeFileSync(fileURLToPath(new URL('../dist/npc-generator.html',import.meta.url)),html);
