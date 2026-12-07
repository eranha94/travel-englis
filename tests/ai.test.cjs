const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const src = fs.readFileSync(require.resolve('../functions/index.js'),'utf8');
function harness({initial={}, providerStatus=200, dbFails=false}={}) {
  let data = initial, calls = 0;
  const admin = {
    initializeApp(){},
    auth(){return {verifyIdToken:async token => { if(token!=='valid') throw Error('bad'); return {uid:'user'}; }}},
    firestore(){return {
      doc: path=>path,
      runTransaction: async callback => {
        if(dbFails) throw Error('db failed');
        return callback({get:async()=>({exists:true,data:()=>data}),set:(_,value)=>{data={...data,...value}}});
      }
    }}
  };
  const exports = {};
  vm.runInNewContext(src,{exports, require:name=>name==='firebase-admin'?admin:name==='firebase-functions/v2/https'?{onRequest:(_,cb)=>cb}:{defineSecret:()=>({value:()=> 'test-key'})}, Date, AbortSignal, console:{warn(){}}, fetch:async()=>{calls++;return {ok:providerStatus===200,status:providerStatus,json:async()=>({content:[{type:'text',text:'Hello'}],error:{message:'secret internal details'}})}}});
  async function request({method='POST',token='valid',prompt='hello',isJSON=true}={}) {
    const req = {method, get:()=>token?'Bearer '+token:'',is:()=>isJSON,body:{prompt}};
    const out = {status:200,headers:{}};
    const res = {set:(k,v)=>{out.headers[k]=v;return res},status:n=>{out.status=n;return res},json:j=>{out.body=j;return res}};
    await exports.ai(req,res);
    return out;
  }
  return {request, data:()=>data, calls:()=>calls};
}
test('valid request consumes one quota and returns text',async()=>{
  const h=harness();const r=await h.request();
  assert.equal(r.status,200);assert.equal(r.body.text,'Hello');assert.equal(h.data().count,1);assert.equal(h.calls(),1);
});
test('auth and data validation do not consume quota',async()=>{
  const h=harness();
  assert.equal((await h.request({token:''})).status,401);
  assert.equal((await h.request({token:'bad'})).status,401);
  assert.equal((await h.request({method:'GET'})).status,405);
  assert.equal((await h.request({prompt:' '})).status,400);
  assert.equal((await h.request({prompt:'x'.repeat(8001)})).status,400);
  assert.equal((await h.request({isJSON:false})).status,415);
  assert.equal(h.calls(),0);assert.equal(h.data().count,undefined);
});
test('daily quota blocks without incrementing or calling provider',async()=>{
  const h=harness({initial:{count:300}});
  const r=await h.request();assert.equal(r.status,429);assert.equal(r.body.limit,'daily');assert.equal(h.data().count,300);assert.equal(h.calls(),0);
});
test('minute quota blocks without incrementing',async()=>{
  const h=harness({initial:{count:12,minute:Math.floor(Date.now()/60000),minuteCount:12}});
  const r=await h.request();assert.equal(r.status,429);assert.equal(r.body.limit,'minute');assert.equal(h.data().count,12);assert.ok(Number(r.headers['Retry-After'])>0);
});
test('provider and database errors are sanitized',async()=>{
  const h=harness({providerStatus:500});const r=await h.request();
  assert.equal(r.status,502);assert.equal(r.body.error,'AI temporarily unavailable');
  assert.equal((await harness({dbFails:true}).request()).status,500);
});
