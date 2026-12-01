import json, sys, collections, hashlib

def canonical(x):
    return json.dumps(x, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
def digest(x):
    return hashlib.sha256(canonical(x).encode()).hexdigest()
def audit(path):
    errors = collections.Counter(); examples = collections.defaultdict(list)
    seen = {}; repeats = 0; structures = set(); outputs = set(); stories = collections.Counter(); fields = collections.Counter(); npc = collections.defaultdict(lambda: collections.defaultdict(set)); n = 0; failed = 0
    for line in open(path, encoding='utf-8'):
        if not line.strip(): continue
        r = json.loads(line); n += 1; fields.update(r.keys()); issues = set(r.get('errors', [])); seed = r['seed']; cfg = canonical(r['config']); key = (canonical(seed), cfg)
        if 'output' in r:
            h = digest(r['output']); outputs.add(h)
            if key in seen:
                repeats += 1
                if h != seen[key]: issues.add('NONDETERMINISTIC')
            else: seen[key] = h
        else: issues.add('NO_OUTPUT')
        if 'structure' in r: structures.add(digest(r['structure']))
        if 'story' in r: stories[str(r['story'])] += 1
        if 'npc' in r: npc[cfg][canonical(seed)].add(canonical(r['npc']))
        if r.get('start') and r.get('first_scene') and ' '.join(r['start'].split()).casefold() == ' '.join(r['first_scene'].split()).casefold(): issues.add('DUPLICATE_START_SCENE')
        failed += bool(issues)
        for issue in sorted(issues):
            errors[issue] += 1
            if len(examples[issue]) < 3: examples[issue].append({'seed':seed,'config':r['config']})
    eligible = [v for v in npc.values() if len(v)>1]
    return {'runs':n,'runs_with_issues':failed,'repeat_checks':repeats,'unique_outputs':len(outputs),'observed_structures':len(structures) if fields['structure'] else None,'stories':dict(stories),'field_coverage':dict(fields),'npc_multi_seed_groups':len(eligible),'npc_constant_groups':sum(len(set.union(*v.values()))==1 for v in eligible),'issues':{k:{'count':v,'examples':examples[k]} for k,v in errors.items()}}
if __name__ == '__main__':
    print(json.dumps(audit(sys.argv[1]),ensure_ascii=False,indent=2))
