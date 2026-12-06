const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require.resolve('../app.js'),'utf8');
const fn=src.slice(src.indexOf('function nextUnit()'),src.indexOf('function lessonCard()'));
function next({level=1,goalMin=10,cards={},trip=null}={}) {
  const stations=[{id:'first',phrases:[[1,'a'],[1,'b'],[1,'c'],[2,'d'],[3,'e']]},{id:'locked',phrases:[[1,'f']]}];
  const sandbox={S:{level,goalMin,cards},STATIONS:stations,isOpen:s=>s.id==='first',tripInfo:()=>trip?{active:true,onTrip:false,perDay:8,focus:[stations[1]]}:null};
  return vm.runInNewContext(fn+'\nnextUnit()',sandbox);
}
test('daily lesson respects learner level and selected goal',()=>{
  assert.equal(next({goalMin:5}).fresh.length,2);
  assert.equal(next({goalMin:20}).fresh.length,3);
  assert.equal(next({level:2}).fresh[0].p[0],2);
});
test('does not teach advanced content when the current station is waiting for its dialogue',()=>{
  const x=next({cards:{'first.0':{},'first.1':{},'first.2':{}}});
  assert.equal(x.fresh.length,0);assert.equal(x.sc,null);
});
test('trip preparation can prioritize selected travel scenarios',()=>{assert.equal(next({trip:true}).sc.id,'locked');});
