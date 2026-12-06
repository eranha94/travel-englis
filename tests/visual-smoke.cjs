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
      await page.addInitScript(() => localStorage.setItem('travel-english-v1',JSON.stringify({gender:'m',avatar:'m',level:1,free:true})));
      // Deterministic browser audio stub; no microphone or network required.
      await page.addInitScript(() => {
        Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},getVoices(){return []},speak(u){setTimeout(()=>u.onend?.(),20)}}});
      });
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
      const ids = await page.evaluate(()=>[...window.JOURNEY.flatMap(c=>c.ids),...window.SIDE_STATIONS]);
      for(const id of ids){
        await page.evaluate(id=>location.hash='#go-'+id,id);
        const panel=page.locator('.flow .scene svg[data-scene="'+id+'"]');
        await panel.waitFor();
        assert.equal(await panel.locator('[data-who]').count(),2,id);
        assert(await panel.locator('[data-prop]').count()>0,id);
        await noOverflow();
        const motion=await panel.evaluate(svg=>{
          ILLU.cue(svg);
          return [...svg.querySelectorAll('[data-prop]')].some(e=>e.getAnimations().length>0);
        });
        assert.equal(motion,reducedMotion!=='reduce',id);
      }
      // A real typed answer drives the character reaction and keeps the entire sentence visible.
      await page.evaluate(()=>location.hash='#s-hotel');
      await page.locator('#scene svg[data-scene="hotel"]').waitFor();
      await page.locator('[data-t="dialog"]').click();
      await page.locator('[data-m="role"]').click();
      await page.locator('#stage input').waitFor();
      const answer=await page.evaluate(()=>window.SCENARIOS.find(s=>s.id==='hotel').dialogues[0].lines.find(l=>l[0]==='you')[1]);
      await page.locator('#stage input').fill(answer);
      await page.locator('#stage [data-go]').click();
      await page.locator('#scene .scene-words').waitFor();
      assert.equal(await page.locator('#scene .scene-words').innerText(),answer);
      await page.locator('#scene [data-who="them"] .mood-happy').waitFor();
      await noOverflow();
      // Run the entire airport mission, including error, help, resume, gate change and scoring.
      await page.evaluate(()=>location.hash='#home');
      await page.locator('.mission-invite').click();
      await page.locator('.mission-title').waitFor();
      await noOverflow();
      await page.locator('#m-start').click();
      async function respond(value,kind='accepted'){
        await page.locator('#m-say input').fill(value);
        await page.locator('#m-say [data-go]').click();
        await page.locator('.mission-feedback.'+kind).waitFor();
        await noOverflow();
      }
      const advance=async()=>{await page.locator('#m-next').click();};
      await respond('One apple.','retry');
      assert.equal(await page.locator('.mission-run-top>b').innerText(),'1/8');
      await respond('One bag, please.');await advance();
      await page.locator('#m-hint').click();await page.locator('.mission-hint').waitFor();
      await respond('An aisle seat, please.');
      assert.match(await page.locator('.m-pass-fields').innerText(),/\d+[CD]/);
      // Leave and come back: resolved step is still available; no raw text stored.
      await page.locator('.mission-exit').click();
      await page.locator('.mission-invite').click();
      await page.locator('#m-start').click();
      await page.locator('#m-next').waitFor();
      assert.equal(await page.locator('.mission-run-top>b').innerText(),'2/8');
      await advance();
      await respond('No, I have no liquids.');await advance();
      await respond("I don't have a laptop.");await advance();
      await respond('I am travelling for business.');await advance();
      assert.match(await page.locator('.mission-question').innerText(),/for business/);
      await page.locator('#m-reveal').click();
      await page.locator('.mission-feedback.revealed').waitFor();await advance();
      const gate=(await page.locator('.mission-question').innerText()).match(/to ([A-Z]\d{2})/)[1];
      assert.equal(await page.locator('.gate-changed').innerText(),gate);
      assert.equal(await page.locator('[data-mission-gate]').textContent(),gate);
      await respond('Gate B12.','retry');await respond('Where is gate '+gate+'?');await advance();
      await respond('Here you go.');await advance();
      await page.locator('.mission-finish').waitFor();
      assert.equal(await page.locator('.mission-scorebig b').innerText(),'4/8');
      assert.equal(await page.locator('.mission-report-row').count(),4);
      await noOverflow();
      const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('travel-english-v1:airport-mission-v1:guest:result')));
      assert.equal(stored.independent,4);assert.equal(stored.guided,3);assert.equal(stored.revealed,1);
      assert.equal(await page.evaluate(()=>localStorage.getItem('travel-english-v1:airport-mission-v1:guest:session')),null);
      assert.equal(await page.locator('.mission-result-seal').evaluate(el=>getComputedStyle(el).animationName),reducedMotion==='reduce'?'none':'ink-imprint');
      assert.deepEqual(errors,[]);
      console.log('Travel journal browser smoke passed:',size.width,colorScheme,reducedMotion);
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
