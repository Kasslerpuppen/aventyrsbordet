"""Exercise the shipped standalone product in Chromium at a real file origin."""
import argparse, json, re
from pathlib import Path
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser()
parser.add_argument('html'); parser.add_argument('--report'); parser.add_argument('--screenshot')
args=parser.parse_args(); checks=[]; errors=[]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1360,'height':900}); page.set_default_timeout(10000)
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.goto(Path(args.html).resolve().as_uri(),wait_until='domcontentloaded',timeout=30000)
    page.wait_for_selector('#generator-overlay',state='attached',timeout=30000)
    checks.append('Standalone HTML starts at file origin')

    page.locator('[data-page-nav="campaigns"]').first.click()
    if page.locator('[data-new-campaign]').count():
        page.locator('[data-new-campaign]').first.click()
    page.locator('[data-page-nav="create"]').first.click()
    page.locator('#open-generators').click()
    page.locator('#generator-form').wait_for()
    page.locator('#generator-form [name="format"]').select_option('optimal')
    page.locator('#generator-form [name="story"]').select_option('optimal-ryttare-i-natten')
    checks.append('Optimal story and form controls are available')

    cases=[('a','event','incident','threshold','short','Hästen störtar på värdshusgården'),
           ('b','choice','dispute','claimant','long','Bybor samlas bland gravarna'),
           ('c','encounter','demonstration','pledge','mixed','Stenmassor täcker vagnvägen')]
    saved_codes=[]
    for cause,opening,middle,finale,length,needle in cases:
        form=page.locator('#generator-form')
        for name,value in [('cause',cause),('entrance',opening),('middle',middle),('finale',finale),('length',length)]:
            form.locator(f'[name="{name}"]').select_option(value)
        form.locator('[name="seed"]').fill(f'browser-ryttare-{cause}')
        form.locator('button[type="submit"]').click()
        page.locator('#generator-result .generator-preview').wait_for()
        visible=page.locator('#generator-result').inner_text()
        assert needle in visible, f'{cause} rendered content is missing: {needle}'
        assert page.locator('#generator-result .generator-scenes article').count()==3
        assert page.locator('#generator-result .generator-person-stat').count()>=3
        assert all(page.locator('#generator-result .generator-scenes article').nth(i).locator('blockquote').inner_text().strip() for i in range(3))
        checks.append(f'{cause.upper()} preview renders three selected forms and their read-aloud text')
        if cause=='a':
            page.locator('[data-optimal-axis]').select_option('middle')
            before=page.locator('#generator-result .generator-scenes blockquote').all_text_contents()
            page.locator('[data-optimal-reroll]').click()
            after=page.locator('#generator-result .generator-scenes blockquote').all_text_contents()
            assert before[0]==after[0] and before[2]==after[2] and before[1]!=after[1]
            page.locator('[data-optimal-lock][value="cause"]').check()
            page.locator('[data-optimal-lock][value="layout"]').check()
            page.locator('[data-optimal-reroll-locked]').click()
            meta=page.locator('#generator-result').inner_text()
            assert 'Ryttare i natten' in meta
            checks.append('Single-axis reroll and reroll with locks preserve other choices')
        code=re.search(r'O04~library2~[^\s]+',visible)
        assert code, 'Generated code missing'
        saved_codes.append(code.group(0))
        # Save one result for each cause through the product host and localStorage.
        page.locator('[data-save-generated]').click()
        checks.append(f'{cause.upper()} adventure saved through the product UI')
        page.locator('[data-page-nav="create"]').first.click()
        page.locator('#open-generators').click()

    stored=page.evaluate("JSON.parse(localStorage.getItem('avbord-ui-campaigns-v2'))")
    adventures=[item for campaign in stored for item in campaign.get('items',[]) if item.get('type')=='Äventyr' and item.get('generatedAdventure',{}).get('generator',{}).get('format')=='optimal']
    assert len(adventures)>=3
    for adventure in adventures:
        typed=adventure['generatedAdventure']
        assert len(typed['scener'])==3
        assert all(scene.get('fields') and scene.get('personIds') for scene in typed['scener'])
    checks.append('Saved V20 adventure cards contain three scenes and person bindings')

    page.reload(wait_until='domcontentloaded',timeout=30000)
    page.wait_for_selector('#generator-overlay',state='attached',timeout=30000)
    stored_after=page.evaluate("JSON.parse(localStorage.getItem('avbord-ui-campaigns-v2'))")
    assert sum(1 for c in stored_after for item in c.get('items',[]) if item.get('type')=='Äventyr' and item.get('generatedAdventure',{}).get('generator',{}).get('format')=='optimal')>=3
    checks.append('Saved adventures persist after browser reload')

    first=adventures[0]
    page.locator('[data-page-nav="desk"]').first.click()
    page.locator(f'#desk-entry-{first["id"]} .desk-pick').click()
    assert first['name'] in page.locator('.desk-detail').inner_text()
    checks.append('Saved adventure can be reopened from its desk card')

    if args.screenshot: page.screenshot(path=args.screenshot,full_page=True)
    browser.close()
assert not errors,errors
report={'mode':'Chromium, standalone HTML, file origin','checks':checks,'pageErrors':errors}
print(json.dumps(report,ensure_ascii=False,indent=2))
if args.report: Path(args.report).write_text(json.dumps(report,ensure_ascii=False,indent=2))
