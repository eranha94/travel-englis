const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('../airport-mission.js');
const solve=(s,answer)=>M.next(M.answer(s,answer));
test('all variants can complete independently and the gate in the prompt is accurate',()=>{
  for(let i=0;i<M.FLIGHTS.length;i++){
    let s=M.start(i);
    while(!M.finished(s)){
      const q=M.current(s);
      if(q.id==='gate')assert(q.ask.includes(s.flight.gate));
      s=M.answer(s,q.examples[0]); assert(M.resolved(s),q.id); s=M.next(s);
    }
    assert.deepEqual(M.summary(s).stages.map(x=>x.independent),[2,2,2,2]);
    assert.equal(M.summary(s).independent,8);
  }
});
test('choices create different downstream dialogue and seat selection',()=>{
  let s=solve(M.start(0),'No checked bags.');
  assert.match(M.current(s).ask,/No checked luggage/);
  s=solve(s,'An aisle seat, please.');assert.equal(s.context.seat,'aisle');
  s=solve(s,'I have a small bottle of water.');
  assert.match(M.current(s).ask,/Thank you/);
  s=solve(s,"I don't have a laptop.");s=solve(s,'For business.');
  assert.match(M.current(s).ask,/business/);
  s=solve(s,'For 4 nights.');s=solve(s,'Where is the new gate?');
  assert.match(M.current(s).ask,/aisle seat/);
  assert.equal(M.summary(s).independent,7);
});
test('wrong or irrelevant answer never advances; help changes scoring; reveal is not correct',()=>{
  let s=M.start(0);
  for(const t of ['No idea.', 'One apple.', 'I have one hotel reservation','I do not know.']){
    s=M.answer(s,t);assert.equal(s.feedback.kind,'retry');assert.equal(M.next(s).index,0);
  }
  s=M.answer(s,'One bag.');assert.equal(s.results[0].outcome,'guided');
  assert.equal(M.answer(s,'Two bags.'),s);
  s=M.next(s);s=M.hint(s);s=solve(s,'Aisle please.');assert.equal(s.results[1].outcome,'guided');
  assert.equal(M.answer(s,'No, I have water.').feedback.kind,'retry');
  s=M.reveal(s);assert.equal(s.results[2].outcome,'revealed');
  assert.equal(M.summary(s).independent,0);assert.equal(M.summary(s).guided,2);assert.equal(M.summary(s).revealed,1);
});
test('negation and wrong gate numbers require clarification',()=>{
  let s=M.start(1);
  for(let i=0;i<6;i++)s=solve(s,M.current(s).examples[0]);
  assert.equal(s.flight.gate,'A09');
  assert.equal(M.answer(s,'I need to go to gate B12.').feedback.kind,'retry');
  assert.equal(M.answer(s,'Where is gate C17?').feedback.kind,'retry');
  assert(M.resolved(M.answer(s,'Gate A9, please.')));
});
test('every example can be revealed without blocking the mission, and end is stable',()=>{
  let s=M.start(0);
  for(let i=0;i<8;i++){s=M.reveal(s);assert(M.resolved(s));s=M.next(s)}
  assert(M.finished(s));assert.equal(M.summary(s).revealed,8);assert.equal(M.next(s),s);assert.equal(M.answer(s,'yes'),s);
});
