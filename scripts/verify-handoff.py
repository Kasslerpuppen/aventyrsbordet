"""Verify untouched package, build HTML and test without Git/network."""
import argparse, hashlib, json, re, shutil, subprocess, sys
from pathlib import Path
root=Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('--check-only',action='store_true')
a=p.parse_args()
if not (root/'HANDOFF_PACKAGE.json').exists(): sys.exit('HANDOFF_PACKAGE.json saknas. Kör från det uppackade paketet.')
m=json.loads((root/'HANDOFF_PACKAGE.json').read_text())
digest=lambda path:hashlib.sha256(path.read_bytes()).hexdigest()
bad=[]
for name,expected in m['files_sha256'].items():
 path=(root/name).resolve()
 if not path.is_relative_to(root) or not path.is_file() or digest(path)!=expected: bad.append(name)
if bad: sys.exit('Saknade eller ändrade filer: '+', '.join(bad[:5]))
print(json.dumps({'files_verified':len(m['files_sha256']),'version':m['verified_html_version'],'commit':m['commit'],'git_required':False},ensure_ascii=False),flush=True)
if a.check_only: sys.exit(0)
missing=[tool for tool in ['node','npm'] if not shutil.which(tool)]
if missing: sys.exit('Källfilerna finns. Körmiljön saknar: '+', '.join(missing))
out=root/'output';out.mkdir(exist_ok=True)
html=out/'handoff-verified.html'
build=subprocess.run(['node',str(root/'scripts/build-axis-lab.mjs'),str(html),'wild-lab'],cwd=root,capture_output=True,text=True)
(out/'handoff-build.log').write_text(build.stdout+build.stderr)
build_ok=build.returncode==0 and html.exists() and digest(html)==m['html_sha256']
tests=subprocess.run(['npm','test'],cwd=root,capture_output=True,text=True)
log=tests.stdout+tests.stderr;(out/'handoff-tests.log').write_text(log)
counts={}
for key in ['tests','pass','fail','cancelled','skipped']:
 match=re.search(r'(?m)^\s*(?:[#ℹ]\s*)?'+key+r'\s+(\d+)\s*$',log)
 counts[key]=int(match.group(1)) if match else None
tests_ok=tests.returncode==0 and counts['tests']==m['expected_tests'] and counts['pass']==m['expected_tests'] and all(counts[k]==0 for k in ['fail','cancelled','skipped'])
report={'commit':m['commit'],'files_verified':len(m['files_sha256']),'html_version':m['verified_html_version'],'html_matches_reference':build_ok,'html_sha256':digest(html) if html.exists() else None,'tests':counts,'tests_passed':tests_ok,'git_required':False,'network_required':False,'ui_events_tested':False,'passed':build_ok and tests_ok}
(out/'handoff-verification.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(report,ensure_ascii=False))
sys.exit(0 if report['passed'] else 1)
