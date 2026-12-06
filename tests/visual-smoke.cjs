// Browser integration test. No Firebase writes or external requests.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const types = { '.js':'text/javascript', '.html':'text/html', '.css':'text/css', '.svg':'image/svg+xml', '.webmanifest':'application/manifest+json' };
const server = http.createServer((req,res) => {
  const pathname = new URL(req.url,'http://localhost').pathname;
  const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end(); }
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});
  fs.createReadStream(file).pipe(res);
});
(async () => {
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  const url = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH || undefined, args:['--no-sandbox'] });
  try {
    for (const [size, colorScheme, reducedMotion] of [[{width:390,height:844},'light','no-preference'],[{width:1366,height:900},'dark','reduce'],[{width:320,height:640},'light','reduce']]) {
      const page = await browser.newPage({viewport:size,colorScheme,reducedMotion,serviceWorkers:'block'});
      const errors=[]; page.on('pageerror',e=>errors.push(e.message));
      await page.route('**/*',route => route.request().url().startsWith(url) ? route.continue() : route.abort());
      await page.addInitScript(() => localStorage.setItem('travel-english-v1',JSON.stringify({gender:'m',avatar:'m',level:1})));
      await page.goto(url+'/#home');
      await page.locator('.journey-ticket').waitFor();
      await page.waitForFunction(()=>window.Cloud?.ready);
      await page.locator('.journey-ticket').waitFor();
      const noOverflow = async () => assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth + 1),'page horizontally overflows at '+size.width);
      await noOverflow();
      assert(await page.locator('.ticket-action').isVisible());
      assert.equal(await page.locator('.journey-ticket').evaluate(el=>getComputedStyle(el).animationName),reducedMotion==='reduce'?'none':'ticket-arrive');
      assert.equal(await page.locator('.ledger-big>b').innerText().then(t=>t.split('/')[0]),'0');
      await page.locator('.ledger-link').click();
      await page.locator('.journal-map .jn.cur').waitFor();
      assert.equal(await page.locator('.jn.cur').getAttribute('aria-current'),'step');
      assert.equal(await page.locator('.jn.cur .jdot').evaluate(el=>getComputedStyle(el).animationName),'none');
      await noOverflow();
      await page.locator('.jn.cur').click();
      await page.locator('.flow-progress').waitFor();
      await page.locator('#n').click();
      await page.locator('.fl-en').waitFor();
      assert.equal(await page.locator('.flow-progress').getAttribute('aria-valuenow'),'2');
      await page.locator('.fl-x').click();
      await page.locator('.journey-ticket').waitFor();
      await page.locator('a[data-nav="badges"]:visible').click();
      await page.locator('.passport-cover').waitFor();
      assert(await page.locator('.pstamp').count()>0);
      await noOverflow();
      assert.deepEqual(errors,[]);
      console.log('Travel journal browser smoke passed:',size.width,colorScheme,reducedMotion);
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
