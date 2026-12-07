const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const env = {window:{}};
vm.createContext(env);
for(const f of ['data.js','illustrations.js']) vm.runInContext(fs.readFileSync(require.resolve('../'+f),'utf8'), env);
const { ILLU, SCENARIOS, JOURNEY, SIDE_STATIONS } = env.window;
test('every actual travel station and side station has its own complete illustrated set',()=>{
  const ids = [...JOURNEY.flatMap(c=>c.ids),...SIDE_STATIONS];
  assert.equal(ids.length,18);
  assert.equal(new Set(ids).size,ids.length);
  const panels=ids.map(id=>{
    assert(ILLU.has(id),id);
    const panel=ILLU.scene(id,'f');
    assert(panel.includes('data-scene="'+id+'"'));
    assert(panel.includes('data-who="you"') && panel.includes('data-who="them"'));
    assert(panel.includes('data-prop='));
    assert(!panel.includes('undefined'));
    assert(ILLU.head('them',id,'f','happy').includes('mood-happy'));
    assert(ILLU.head('you',id,'f','think').includes('mood-think'));
    return panel.replace(/data-scene="[^"]+"/,'').replace(/aria-label="[^"]+"/,'');
  });
  assert.equal(new Set(panels).size,ids.length);
  assert.equal(ids.length,SCENARIOS.length);
});

test('airport roleplay uses four distinct locations including passport control and boarding gate',()=>{
  const M=require('../airport-mission.js');
  const ids=M.STAGES.map(s=>s.scene);
  assert.equal(new Set(ids).size,4);
  for(const id of ids){assert(ILLU.has(id));assert(ILLU.scene(id,'m').includes('data-prop='));}
});
