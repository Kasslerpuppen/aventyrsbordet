import vm from 'node:vm';
import {webcrypto,createHash} from 'node:crypto';
import {readFileSync,writeFileSync,openSync,writeSync,closeSync,unlinkSync,mkdirSync,readdirSync,existsSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
export const defaultHTML=join(root,'artifacts/aventyrsklubben-vilda-aventyr-kontroll-3.html');
export const hash=value=>createHash('sha256').update(value).digest('hex');
export function normalize(value){
  if(Array.isArray(value))return value.map(normalize);
  if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().filter(k=>!['createdAt','updatedAt','created_at','updated_at','timestamp'].includes(k)).map(k=>[k,normalize(value[k])]));
  return value;
}
const canonical=value=>JSON.stringify(normalize(value));
const save=(path,value)=>writeFileSync(path,JSON.stringify(value,null,2)+'\n');

export function loadHTML(htmlPath){
  const bytes=readFileSync(htmlPath),html=bytes.toString('utf8');
  const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
  if(scripts.length!==1||/<script\b[^>]*\bsrc\s*=/i.test(html))throw Error('Adaptern kräver en fristående HTML med exakt ett inbäddat skript.');
  const ending=/require\("dist\/wild-lab-app\.js"\);\s*\}\)\(\);\s*$/;
  if(!ending.test(scripts[0][1]))throw Error('Okänt HTML-paketformat. Ingen alternativ motor kördes.');
  // Only the in-memory entry point changes. The artifact and factories stay intact.
  const probe=scripts[0][1].replace(ending,'globalThis.probe={...require("dist/wild-lab-engine.js"),...require("dist/axis-lab-engine.js"),...require("dist/lab-components.js")};\n})();');
  const context=vm.createContext({crypto:webcrypto,structuredClone});
  new vm.Script(probe,{filename:htmlPath}).runInContext(context,{timeout:10000});
  for(const name of ['generateWildLab','checkWildLab','checkAxisLab','wildComponentChoices','newAxisWorld','axisActionEligibility','canCompleteWildLab','validateLabSituation'])if(typeof context.probe[name]!=='function')throw Error('Motorns gränssnitt saknas: '+name);
  return {api:context.probe,source:{file:htmlPath,sha256:hash(bytes),bytes:bytes.length}};
}

export function structureOf(lab){
  const s=lab.adventure.situation;
  const consequences=r=>({initial:r.initial??null,clock:r.clock?.map(c=>({atMinutes:c.atMinutes,effects:c.effects,consequences:c.consequences.map(x=>({when:x.when,effects:x.effects}))}))??null,event:r.event?{requires:r.event.requires,effects:r.event.effects}:null,reactions:r.reactions.map(x=>({when:x.when,effects:x.effects}))});
  return normalize({story:s.story.id,goals:s.story.goalConditions,cause:lab.cause?{id:lab.cause.id,personFree:lab.cause.personFree,danger:lab.cause.danger}:null,activities:s.config?{first:s.config.first,second:s.config.second}:null,resistance:{id:lab.resistance.id,kind:lab.resistance.kind,...consequences(lab.resistance)},initial:s.initialConditions,paths:s.approaches.map(a=>({id:a.id,site:a.sceneKey,requires:a.requires,effects:a.effects,...(lab.resistance.clock?{minutes:a.minutes}:{})})).sort((a,b)=>a.id.localeCompare(b.id))});
}

export function presented(api,lab){
  const s=lab.adventure.situation,render=t=>(lab.cause?api.wildText:api.labText)(lab,t);
  const fields=[lab.adventure.hook,lab.adventure.stakes,s.goal,...['departure','truth','rule','targetWish','aftermath'].map(k=>lab.cause?.[k]),lab.resistance.intro,lab.resistance.signs,lab.resistance.details,...s.locations.flatMap(p=>[p.name,p.see,p.do,p.resistance,p.gain]),...s.approaches.flatMap(a=>[a.label,a.action,a.success,a.cost]),...(lab.resistance.clock??[]).flatMap(c=>[c.text,...c.consequences.map(x=>x.text)]),...lab.npcs.flatMap(n=>[n.name,n.appearance,n.goal,n.voice,n.manner,n.pressure,n.line,n.secret])];
  return {render,texts:fields.filter(x=>typeof x==='string').map(render)};
}

export function inspect(api,lab){
  const errors=[],s=lab.adventure.situation,world=api.newAxisWorld(lab),before=canonical({lab,world});
  const report=lab.cause?api.checkWildLab(lab):api.checkAxisLab(lab);
  if(!report.passed)errors.push('ENGINE_CHECK_FAILED');
  try{api.validateLabSituation(s);}catch{errors.push('SITUATION_CONTRACT');}
  if(![lab.seed,lab.adventure.hook,s.goal,s.story.id,s.fingerprint].every(x=>typeof x==='string'&&x.trim()))errors.push('REQUIRED_FIELD');
  const {render,texts}=presented(api,lab);
  if(texts.some(t=>/\{\{[^}]*\}\}|\[(?:site\.[a-z]+|guide|opponent|witness|target|sibling|antagonist)\]|\bundefined\b/.test(t)))errors.push('UNRESOLVED_TEXT');
  const people=new Map(lab.npcs.map(n=>[n.id,n])),places=new Set(s.locations.map(p=>p.key));
  if(people.size!==lab.npcs.length||lab.adventure.cast.some(c=>people.get(c.npcId)?.key!==c.key)||lab.npcs.some(n=>lab.names[n.key]!==n.name))errors.push('NPC_REFERENCE');
  if(lab.npcs.some(n=>['name','ancestry','profession','appearance','voice','manner','goal','pressure','line','secret'].some(k=>typeof n[k]!=='string'||!n[k].trim())))errors.push('NPC_FIELD');
  if(s.approaches.some(a=>!places.has(a.sceneKey)||Object.keys({...a.requires,...a.effects}).some(k=>!Object.hasOwn(s.initialConditions,k))))errors.push('WORLD_REFERENCE');
  if(lab.cause){const choices=api.wildComponentChoices({cause:lab.cause.id,identifier:lab.identifier.id,resistance:lab.resistance.id,environment:lab.environment.id});if(!choices.objects.some(o=>o.id===lab.object.id&&o.compatible)||!choices.trails.some(t=>t.id===lab.trail.id&&t.compatible))errors.push('COMPATIBILITY');}
  else if(!api.canCompleteWildLab(lab,world))errors.push('TIMED_GOAL_UNREACHABLE');
  for(const a of s.approaches){const ready=api.axisActionEligibility(lab,world,a.id);if(typeof ready.ready!=='boolean'||!Array.isArray(ready.missing))errors.push('ELIGIBILITY_CONTRACT');}
  if(canonical({lab,world})!==before)errors.push('READ_MUTATED_STATE');
  const start=render(lab.adventure.hook),firstScene=render(s.locations.find(p=>p.key==='entry').see);
  if(start.trim().toLocaleLowerCase('sv-SE')===firstScene.trim().toLocaleLowerCase('sv-SE'))errors.push('DUPLICATE_START_SCENE');
  return {errors:[...new Set(errors)],report,start,firstScene};
}

export function configurations(api){
  const configs=[];
  for(const environment of api.wildEnvironments)for(const resistance of api.labResistances){
    configs.push({skeleton:'dependency',environment:environment.id,resistance:resistance.id,first:'water_supply',second:'village_pump'});
    for(const cause of api.disappearanceCauses)configs.push({skeleton:'missing_person',environment:environment.id,cause:cause.id,resistance:resistance.id,identifier:'Slumpa',trail:'Slumpa',object:'Slumpa'});
  }
  return configs;
}

function manifest(){return existsSync(join(root,'dist'))?Object.fromEntries(readdirSync(join(root,'dist')).filter(n=>/\.(js|html)$/.test(n)).sort().map(n=>['dist/'+n,hash(readFileSync(join(root,'dist',n)))])):{};}
function sample(api,lab,seed,config){const {render}=presented(api,lab),s=lab.adventure.situation;return {seed,config,start:render(lab.adventure.hook),goal:render(s.goal),cause:lab.cause?{truth:render(lab.cause.truth),rule:render(lab.cause.rule),wish:render(lab.cause.targetWish),aftermath:render(lab.cause.aftermath)}:null,opposition:[lab.resistance.intro,lab.resistance.details].map(render),observations:s.locations.map(p=>({site:p.key,see:render(p.see)})),actions:s.approaches.map(a=>({id:a.id,label:render(a.label),action:render(a.action),cost:render(a.cost),requires:a.requires,effects:a.effects})),npcs:lab.npcs.map(n=>({role:n.key,name:n.name,goal:render(n.goal),pressure:render(n.pressure)}))};}

export async function runBaseline({html=defaultHTML,out=join(root,'baseline/control-3'),seeds=20,manual='all'}={}){
  if(!Number.isInteger(seeds)||seeds<2||seeds>10000||!['all','none'].includes(manual))throw Error('Ogiltigt seedantal eller manuellt urval.');
  mkdirSync(out,{recursive:true});const started=performance.now(),initialManifest=manifest(),{api,source}=loadHTML(html),configs=configurations(api);
  const tooling={adapter:hash(readFileSync(fileURLToPath(import.meta.url))),audit:hash(readFileSync(join(root,'scripts/audit.py')))};
  const raw=join(out,'results.jsonl'),fd=openSync(raw,'w'),negativeFD=openSync(join(out,'rejections.jsonl'),'w');
  const coverage={story:new Set(),environment:new Set(),cause:new Set(),resistance:new Set(),identifier:new Set(),trail:new Set(),object:new Set()},samples=[],extraErrors=[],acceptedSeeds=new Set(),structureGroups=new Map();
  const sampleKeys=new Set(['missing_person|shadow|mountain|profiteer','missing_person|echo|canal|storm','missing_person|collapse|road|unrest','missing_person|lost|mountain|storm','missing_person|hiding|canal|profiteer','dependency||canal|profiteer','dependency||road|storm','dependency||mountain|unrest']);
  let runs=0,negatives=0,negativeFailures=0,engineChecks=0,manualRuns=0;
  const run=(seed,config)=>{
    let record={seed,config};runs++;acceptedSeeds.add(seed);
    try{
      const lab=api.generateWildLab({...config,seed}),review=inspect(api,lab);engineChecks+=review.report.checks.length;
      record={...record,output:normalize(lab),story:lab.adventure.situation.story.id,structure:structureOf(lab),npc:lab.npcs.map(n=>({key:n.key,id:n.id,name:n.name})).sort((a,b)=>a.key.localeCompare(b.key)),start:review.start,first_scene:review.firstScene,errors:review.errors};
      if(!structureGroups.has(record.story))structureGroups.set(record.story,new Set());structureGroups.get(record.story).add(hash(canonical(record.structure)));
      for(const [key,value]of Object.entries({story:record.story,environment:lab.environment.id,cause:lab.cause?.id,resistance:lab.resistance.id,identifier:lab.identifier?.id,trail:lab.trail?.id,object:lab.object?.id}))if(value)coverage[key].add(value);
      const key=[record.story,lab.cause?.id??'',lab.environment.id,lab.resistance.id].join('|');
      if(seed==='baseline-01'&&sampleKeys.has(key)){samples.push(sample(api,lab,seed,config));sampleKeys.delete(key);}
    }catch(error){record={...record,errors:['RUNTIME_EXCEPTION'],exception:{name:error.name,message:error.message}};}
    writeSync(fd,JSON.stringify(record)+'\n');return record;
  };
  try{
    for(let i=1;i<=seeds;i++){const seed='baseline-'+String(i).padStart(2,'0');for(const config of configs)run(seed,config);}
    // Same exact inputs, with complete normalized outputs compared by audit.py.
    for(const config of configs)run('baseline-01',config);
    if(manual==='all')for(const environment of api.wildEnvironments)for(const cause of api.disappearanceCauses)for(const resistance of api.labResistances)for(const identifier of api.personIdentifiers){
      const base={skeleton:'missing_person',environment:environment.id,cause:cause.id,resistance:resistance.id,identifier:identifier.id};
      const choices=api.wildComponentChoices(base),objects=choices.objects.filter(o=>o.compatible),trails=choices.trails.filter(t=>t.compatible);
      for(const object of objects)for(const trail of trails){run('manual-01',{...base,object:object.id,trail:trail.id});manualRuns++;}
      for(const config of [...choices.objects.filter(o=>!o.compatible).slice(0,1).map(o=>({...base,object:o.id,trail:trails[0].id})),...choices.trails.filter(t=>!t.compatible).slice(0,1).map(t=>({...base,object:objects[0].id,trail:t.id}))]){
        negatives++;let rejected=false,message='';try{api.generateWildLab({...config,seed:'negative-01'});}catch(error){rejected=/passar inte/.test(error.message);message=error.message;}
        if(!rejected)negativeFailures++;
        writeSync(negativeFD,JSON.stringify({seed:'negative-01',config,expected:'rejection',passed:rejected,message})+'\n');
      }
    }
    // Known UI-report inputs: inspect the actual generated facts, without claiming DOM coverage.
    const base={skeleton:'missing_person',environment:'canal',cause:'collapse',resistance:'profiteer',trail:'footprints',object:'copper_lantern'};
    const scarf=run('skugga-1',{...base,identifier:'wine_scarf'}),coat=run('skugga-1',{...base,identifier:'green_coat'});
    if(scarf.output&&coat.output){
      if(!coat.start.includes('grön rock')||coat.start.includes('vinröd halsduk'))extraErrors.push('COAT_FACTS');
      if(canonical(scarf.npc)!==canonical(coat.npc))extraErrors.push('IDENTITY_CHANGED_ON_CLOTHES');
      if(coat.output.npcs.length!==4||!coat.output.npcs.every(n=>n.voice&&n.manner&&n.pressure))extraErrors.push('NPC_GENERATOR_FIELDS');
    }else extraErrors.push('REGRESSION_RUNTIME');
  }finally{closeSync(fd);closeSync(negativeFD);}
  const auditRun=spawnSync('python3',[join(root,'scripts/audit.py'),raw],{encoding:'utf8',maxBuffer:2**20});
  if(auditRun.status!==0)throw Error('Audit misslyckades: '+auditRun.stderr);
  const audit=JSON.parse(auditRun.stdout);save(join(out,'audit.json'),audit);save(join(out,'sanity-samples.json'),samples);
  const finalManifest=manifest(),unchanged=canonical(initialManifest)===canonical(finalManifest)&&hash(readFileSync(html))===source.sha256;
  const compression=spawnSync('python3',['-c','import lzma,shutil,sys\nwith open(sys.argv[1],"rb") as src,lzma.open(sys.argv[2],"wb",preset=3) as dst: shutil.copyfileobj(src,dst)',raw,raw+'.xz'],{encoding:'utf8'});
  if(compression.status!==0)throw Error('Loggkomprimering misslyckades: '+compression.stderr);unlinkSync(raw);
  const summary={source:{...source,file:source.file.startsWith(root+'/')?source.file.slice(root.length+1):source.file},tooling,matrixSeeds:seeds,uniqueGenerationSeeds:acceptedSeeds.size,baseConfigurations:configs.length,generated:runs,manualRuns,expectedRejections:negatives,failedRejections:negativeFailures,totalAttempts:runs+negatives,engineChecks,coverage:Object.fromEntries(Object.entries(coverage).map(([k,v])=>[k,[...v].sort()])),structuresByStory:Object.fromEntries([...structureGroups].map(([k,v])=>[k,v.size])),audit,regressionErrors:extraErrors,sourceUnchanged:unchanged,uiEventsTested:false,settingsNotExposed:['spelton','farlighet'],sanitySamples:samples.length,elapsedSeconds:Number(((performance.now()-started)/1000).toFixed(3)),passed:audit.runs_with_issues===0&&negativeFailures===0&&extraErrors.length===0&&unchanged};
  save(join(out,'summary.json'),summary);save(join(out,'source-manifest.json'),{html:summary.source,dist:initialManifest});
  return summary;
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const args=process.argv.slice(2),options={};
  for(let i=0;i<args.length;i+=2){const flag=args[i],value=args[i+1];if(!['--html','--out','--seeds','--manual'].includes(flag)||!value)throw Error('Använd --html FIL --out MAPP --seeds ANTAL --manual all|none.');options[flag.slice(2)]=flag==='--seeds'?Number(value):flag==='--manual'?value:resolve(value);}
  const result=await runBaseline(options);console.log(JSON.stringify({passed:result.passed,generated:result.generated,repeatChecks:result.audit.repeat_checks,expectedRejections:result.expectedRejections,errors:result.audit.issues,structures:result.audit.observed_structures,sourceUnchanged:result.sourceUnchanged,out:options.out??'baseline/control-3'}));if(!result.passed)process.exitCode=1;
}
