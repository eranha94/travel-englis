const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const src = fs.readFileSync(require.resolve('../sw.js'),'utf8');
function setup() {
  const handlers = new Map(), deleted = [], store = new Map([['index.html',new Response('<html>offline</html>')]]);
  const cache = { match: async req=>store.get(typeof req==='string'?req:req.url), put:async (req,res)=>store.set(req.url,res) };
  vm.runInNewContext(src, {URL,Response,Request,AbortSignal,location:{origin:'https://example.test'}, self:{registration:{scope:'https://example.test/'}, addEventListener:(key,cb)=>handlers.set(key,cb),clients:{claim:async()=>{}}},
    caches:{open:async()=>cache,keys:async()=>['other-app','travel-english-v17','travel-english-v18'],delete:async key=>deleted.push(key)},fetch:async()=>{throw new Error('offline')}});
  return {deleted,store,handlers, fetch(url,mode='cors',method='GET'){let result;handlers.get('fetch')({request:{url,mode,method},respondWith:p=>{result=p}});return result;}};
}
test('offline navigation serves cached HTML',async()=>{const h=setup();assert.match(await (await h.fetch('https://example.test/','navigate')).text(), /offline/);});
test('missing scripts and Firebase config never receive HTML',async()=>{const h=setup();for(const path of ['app.js','__/firebase/init.json'])assert.equal((await h.fetch('https://example.test/'+path)).status,503);});
test('cached JavaScript is served offline',async()=>{const h=setup();h.store.set('https://example.test/app.js',new Response('const x=1;'));assert.equal(await (await h.fetch('https://example.test/app.js')).text(),'const x=1;');});
test('API requests and unrelated resources are not intercepted',()=>{const h=setup();assert.equal(h.fetch('https://example.test/api/ai','cors','POST'),undefined);assert.equal(h.fetch('https://example.test/api/ai'),undefined);assert.equal(h.fetch('https://other.test/file.js'),undefined);});
test('activation deletes only prior app caches',async()=>{const h=setup();let done;h.handlers.get('activate')({waitUntil:p=>{done=p}});await done;assert.deepEqual(h.deleted,['travel-english-v17']);});
