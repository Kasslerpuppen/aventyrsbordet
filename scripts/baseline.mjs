import {mkdirSync,writeFileSync,readFileSync,readdirSync,unlinkSync} from 'node:fs';
import {resolve,relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync,execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {observe,cases,families} from './engine-adapter.mjs';
const root=fileURLToPath(new URL('../',import.meta.url)),out=process.argv[2];if(!out)throw Error('Usage: node scripts/baseline.mjs OUTPUT_DIRECTORY [seeds-per-family]');
const count=Number(process.argv[3]??10);if(!Number.isInteger(count)||count<1||count>1000)throw Error('Use 1–1000 seeds per family.');const dest=resolve(out);mkdirSync(dest,{recursive:true});
const configs=cases(count),records=configs.map(observe);for(const family of families)records.push(observe(configs.find(c=>c.family===family)));
const jsonl=records.map(x=>JSON.stringify(x)).join('\n')+'\n';writeFileSync(resolve(dest,'records.jsonl.gz'),gzipSync(jsonl));
// Feed the installed skill's audit unchanged through a temporary input, then retain compressed evidence.
const tmp=resolve(dest,'records.jsonl');writeFileSync(tmp,jsonl);
const audit=spawnSync('python',['scripts/audit.py',tmp],{cwd:root,encoding:'utf8'});if(audit.status!==0)throw Error(audit.stderr);const summary=JSON.parse(audit.stdout);unlinkSync(tmp);
const files=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?files(resolve(dir,x.name)):[resolve(dir,x.name)]);
const digest=createHash('sha256');for(const file of files(resolve(root,'dist')).sort()){digest.update(relative(root,file));digest.update('\0');digest.update(readFileSync(file));}
const coverage={};for(const key of ['family','terrain','theme','danger','length'])coverage[key]=Object.fromEntries([...new Set(configs.map(c=>c[key]))].map(v=>[v,configs.filter(c=>c[key]===v).length]));
const metrics={branch:'Äventyrsklubben – webbversionen',sourceCommit:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),distSha256:digest.digest('hex'),node:process.version,measuredAt:new Date().toISOString(),uniqueConfigurations:configs.length,coverage,...summary};writeFileSync(resolve(dest,'metrics.json'),JSON.stringify(metrics,null,2)+'\n');
writeFileSync(resolve(dest,'review-sample.json'),JSON.stringify(families.map(f=>{const r=records.find(r=>r.story===f);return{seed:r.seed,config:r.config,selected:r.selected,start:r.start,...r.review,errors:r.errors};}),null,2)+'\n');
console.log(JSON.stringify({runs:summary.runs,repeatChecks:summary.repeat_checks,issues:summary.issues,metrics:resolve(dest,'metrics.json')}));
if(summary.runs_with_issues)process.exitCode=1;
