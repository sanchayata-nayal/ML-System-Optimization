"""Optional layout and interaction checks using Playwright and Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
URL = (ROOT/'lessons/CS02.html').as_uri()


def run(page, width, light):
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on("request",lambda req: errors.append(req.url) if not req.url.startswith('file:') else None)
    page.goto(URL)
    if light:
        page.locator('#theme').click()
    assert page.locator("html").get_attribute('data-theme') == ('light' if light else 'dark')
    assert page.locator('.twoteams').is_visible()
    page.get_by_role('button',name='12 min',exact=True).click()
    assert '0.8 min left' in page.locator('#image').inner_text()
    page.locator('#smallSteps summary').click()
    assert "40 tenths" in page.locator('#smallSteps').inner_text()
    page.locator('#openBook').click()
    assert page.locator('#bookList .strip').count()==41
    assert page.locator('#bookList .part').count()==9
    assert '24 ÷ 5 = 4.8 min' in page.locator('#bookList .bookWork').first.inner_text()
    assert page.locator('#bookList').evaluate('(el) => el.scrollWidth <= el.clientWidth + 1')
    page.locator('#bookCurrent').click()
    page.locator('#bookStart').click()
    page.locator('#exitBook').click()
    assert '0.8 min left' in page.locator('#image').inner_text()
    page.locator('#words').click()
    page.locator('#findWord').fill('GPU')
    assert 'Graphics processing unit' in page.locator('#entries').inner_text()
    page.keyboard.press("Escape")
    page.locator('#mathpad').click()
    page.keyboard.type('24/5=')
    assert page.locator('#total').inner_text()=='4.8'
    page.keyboard.press("Escape")
    assert page.locator('#pct').inner_text().endswith(' 0%')
    page.locator('.ans').first.click()
    assert "Incorrect" in page.locator('#answer').inner_text()
    page.locator('.ans').nth(1).click()
    assert "Correct" in page.locator('#answer').inner_text()
    assert page.locator('#pct').inner_text().endswith(' 2.4%')
    for i in range(41):
        page.locator('#map').click()
        page.locator(f'[data-go="{i}"]').click()
        setup=page.locator('.prose').bounding_box()
        figure=page.locator('#image').bounding_box()
        question=page.locator('#ask').bounding_box()
        assert setup['y']+setup['height'] <= figure['y']+1
        if width>=760:
            assert figure['x']+figure['width'] <= question['x']+1
        else:
            assert figure['y']+figure['height'] <= question['y']+1
        assert page.locator('.vignette .sceneArt').is_visible()
        assert page.locator('#carry').inner_text()
        assert page.locator('.guidebox').is_visible()
        assert page.locator('#image svg').is_visible()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
    assert not errors, errors


if __name__=="__main__":
    with sync_playwright() as pw:
        browser=pw.chromium.launch()
        for w in (360,768,1366):
            for light_mode in (False,True):
                page=browser.new_page(viewport={'width':w,'height':850},reduced_motion='reduce')
                run(page,w,light_mode)
                page.close()
        browser.close()
    print('CS2 browser checks passed.')

