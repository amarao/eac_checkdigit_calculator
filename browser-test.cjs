const {chromium} = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM || '/usr/bin/chromium'});
  try {
    for (const width of [375, 1200]) {
      const page = await browser.newPage({viewport:{width,height:900}});
      await page.route('**/*', route => {
        const name = new URL(route.request().url()).pathname.split('/').pop();
        if (!['index.html','app.mjs','calculator.mjs','style.css'].includes(name)) return route.abort();
        return route.fulfill({path:'site/'+name, contentType:name.endsWith('mjs') ? 'text/javascript' : undefined});
      });
      await page.goto('https://example.test/project/index.html');
      await page.fill('#account','01626733164');
      await page.fill('#amount','155,41');
      await page.click('button');
      assert.equal(await page.textContent('output'),'465');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.fill('#amount','0');
      assert.equal(await page.textContent('output'),'–––');
      await page.press('#amount','Enter');
      assert.match(await page.textContent('[role=alert]'), /nonzero/);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})();
