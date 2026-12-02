from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--disable-dev-shm-usage'])
    page = browser.new_page(viewport={'width': 1160, 'height': 850})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_content((Path(__file__).resolve().parents[1]/'dist/platsgenerator.html').read_text(encoding='utf-8'))
    page.select_option('#type','inn')
    page.select_option('#size','3')
    page.fill('#seed','plats-1')
    page.click('#go')
    page.locator('#out article').nth(3).wait_for()
    assert page.locator('#out article').count()==4
    assert 'stallskötare' in page.locator('#out').inner_text()
    first = page.locator('#out article strong').all_text_contents()
    page.locator('#out article summary').first.click()
    assert page.locator('#out article details[open]').count()==1
    assert 'Utseende:' in page.locator('#out article details[open]').inner_text()
    page.click('#go')
    page.locator('#out article').nth(3).wait_for()
    assert first==page.locator('#out article strong').all_text_contents()
    page.select_option('#size','1')
    page.click('#go')
    page.locator('#out article').first.wait_for()
    assert page.locator('#out article').count()==1
    assert 'Laga mat' in page.locator('#out article').first.inner_text()
    assert 'Servera mat och dryck' in page.locator('#out article').first.inner_text()
    page.click('#compare')
    page.locator('#out section').nth(2).wait_for()
    assert page.locator('#out section').count()==3
    page.select_option('#type','city')
    page.select_option('#size','1')
    page.click('#go')
    root=page.locator('#out section > details')
    district=root.locator(':scope > details').first
    district.wait_for()
    district.locator(':scope > summary').click()
    businesses=district.locator(':scope > details')
    businesses.first.wait_for()
    for i in range(businesses.count()):
        site=businesses.nth(i)
        site.locator(':scope > summary').click()
        if site.locator('article').count():
            break
        page.wait_for_timeout(40)
        if site.locator('article').count():
            break
    assert district.locator('article').count()>0
    before=page.input_value('#seed')
    page.click('#fresh')
    assert page.input_value('#seed')!=before
    assert not errors, errors
    print('PASS: in-memory HTML; 4 staff; NPC card; deterministic regenerate; small inn multi-duty; comparison; nested city/district/business; fresh seed; no pageerror')
    browser.close()
