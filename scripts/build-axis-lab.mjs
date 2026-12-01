import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {dirname,resolve,relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

// Small, deliberately restricted packager for this isolated static experiment.
// Only local named/namespace imports and named exports are supported.
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const destination=resolve(process.argv[2]??resolve(root,'../output/aventyrsklubben-miljo-motstand.html'));
const pageName=process.argv[3]??'axis-lab';
if(!/^[a-z-]+$/.test(pageName))throw Error('Unsupported page name.');
const modules=new Map();
const identifier=/^[A-Za-z_$][\w$]*$/;
async function bundleModule(path){
  const id=relative(root,path).replaceAll('\\','/');
  if(modules.has(id))return id;
  if(!id.startsWith('dist/')||!id.endsWith('.js')||id.includes('..'))throw Error('Unsupported module path: '+id);
  modules.set(id,'');
  let code=await readFile(path,'utf8');
  const imports=[...code.matchAll(/^import\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"];?\s*$/gm)];
  for(const match of imports){
    if(!match[2].startsWith('./'))throw Error('Only local named imports are supported.');
    const dependency=await bundleModule(resolve(dirname(path),match[2]));
    const bindings=match[1].split(',').map(x=>x.trim().split(/\s+as\s+/));
    if(!bindings.every(names=>names.length<=2&&names.every(name=>identifier.test(name))))throw Error('Unsupported import binding in '+id);
    code=code.replace(match[0],'const {'+bindings.map(names=>names.join(':')).join(',')+'}=require('+JSON.stringify(dependency)+');');
  }
  for(const match of [...code.matchAll(/^import\s+\*\s+as\s+([A-Za-z_$][\w$]*)\s+from\s*['"]([^'"]+)['"];?\s*$/gm)]){
    if(!match[2].startsWith('./'))throw Error('Only local imports are supported.');
    const dependency=await bundleModule(resolve(dirname(path),match[2]));
    code=code.replace(match[0],'const '+match[1]+'=require('+JSON.stringify(dependency)+');');
  }
  const forwarded=[];
  for(const match of [...code.matchAll(/^export\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"];?\s*$/gm)]){
    if(!match[2].startsWith('./'))throw Error('Only local exports are supported.');
    const dependency=await bundleModule(resolve(dirname(path),match[2]));
    const names=match[1].split(',').map(x=>x.trim());
    if(!names.every(x=>identifier.test(x)))throw Error('Unsupported export binding.');
    forwarded.push(...names.map(name=>name+':require('+JSON.stringify(dependency)+').'+name));
    code=code.replace(match[0],'');
  }
  const exports=new Set();
  code=code.replace(/^export\s+(const|let|function|class)\s+([A-Za-z_$][\w$]*)/gm,(_,kind,name)=>{exports.add(name);return kind+' '+name;});
  code=code.replace(/^export\s*\{([^}]+)\};?\s*$/gm,(_,list)=>{for(const name of list.split(',').map(x=>x.trim())){if(!identifier.test(name))throw Error('Unsupported export binding.');exports.add(name);}return '';});
  if(/^\s*(import|export)\b/m.test(code))throw Error('Unsupported module syntax in '+id);
  modules.set(id,'function(module,exports,require){\n'+code+'\nObject.assign(exports,{'+[...exports,...forwarded].join(',')+'});\n}');
  return id;
}
const entry=await bundleModule(resolve(root,'dist/'+pageName+'-app.js'));
const bundle='(()=>{\n"use strict";\nconst factories={'+[...modules].map(([id,factory])=>JSON.stringify(id)+':'+factory).join(',\n')+'};\nconst cache=Object.create(null);\nfunction require(id){if(cache[id])return cache[id].exports;if(!factories[id])throw Error("Unknown module: "+id);const module={exports:{}};cache[id]=module;factories[id](module,module.exports,require);return module.exports;}\nrequire('+JSON.stringify(entry)+');\n})();';
new vm.Script(bundle,{filename:'axis-lab-bundle.js'});
const source=await readFile(resolve(root,'dist/'+pageName+'.html'),'utf8');
const marker='<script type="module" src="'+pageName+'-app.js"></script>';
if(source.split(marker).length!==2)throw Error('Expected exactly one experiment entry point.');
const html=source.replace(marker,()=>'<script>'+bundle.replace(/<\/script/gi,'<\\/script')+'</script>');
if(/<(?:script|link)\b[^>]*(?:src|href)=/i.test(html))throw Error('Standalone file still has external assets.');
await mkdir(dirname(destination),{recursive:true});
await writeFile(destination,html);
console.log(JSON.stringify({file:destination,modules:modules.size,bytes:Buffer.byteLength(html)}));
