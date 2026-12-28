"""Optional visual smoke check for a machine with Playwright and Chromium installed."""
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
url=(root/'lessons/MLSO_Coffee_Labs.html').as_uri()
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    for width in (360,768,1366):
        for dark in (True,False):
            page=browser.new_page(viewport={'width':width,'height':850},reduced_motion='reduce')
            errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.route('**/*',lambda route:route.continue_() if route.request.url==url else route.abort())
            page.goto(url)
            if not dark:
                page.locator('#theme').click()
            assert page.locator('html').get_attribute('data-theme')==('dark' if dark else 'light')
            page.locator('.answer').first.click()
            assert 'Incorrect' in page.locator('#response').inner_text()
            page.locator('.answer').nth(1).click()
            assert 'Correct' in page.locator('#response').inner_text()
            assert 'Split the bill' in page.locator('#next').inner_text()
            page.locator('#next').click()
            page.locator('[data-pick]').first.click()
            assert '4 × ₹55' in page.locator('#image').inner_text()
            for t in range(page.locator('#tracks button').count()):
                page.locator('#tracks button').nth(t).click()
                for i in range(page.locator('#dots button').count()):
                    page.locator('#dots button').nth(i).click()
                    assert page.locator('#image svg').is_visible()
                    assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
                    if page.locator('#show').is_visible():
                        page.locator('#show').click()
                        assert 'Answer' in page.locator('#response').inner_text()
                        assert page.locator('#next').is_enabled()
            assert not errors,errors
            page.close()
    browser.close()
print("Browser smoke checks passed.")

