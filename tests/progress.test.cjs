const { test } = require('node:test');
const assert = require('node:assert/strict');
const { merge, equal } = require('../progress.js');
const card = (reviewedAt, reps = 1) => ({ reviewedAt, reps, due: 1000 });
test('preserves independent progress from two devices', () => {
  const base = { cards: { a: card(1) }, stamps: {}, xp: 10, goalMin: 10, days: ['2026-12-01'] };
  const local = { ...base, cards: { ...base.cards, b: card(2) }, stamps: { hotel: 1 }, xp: 20, days: ['2026-12-01', '2026-12-02'] };
  const remote = { ...base, cards: { ...base.cards, c: card(3) }, stamps: { airport: 1 }, xp: 30, goalMin: 20, days: ['2026-12-01', '2026-12-03'] };
  const result = merge(base, local, remote);
  assert.deepEqual(Object.keys(result.cards).sort(), ['a','b','c']);
  assert.deepEqual(result.stamps, { airport: 1, hotel: 1 });
  assert.equal(result.goalMin, 20);
  assert.equal(result.xp, 30);
  assert.deepEqual(result.days, ['2026-12-01','2026-12-02','2026-12-03']);
});
test('latest review wins for the same card', () => {
  assert.deepEqual(merge({cards:{a:card(1)}}, {cards:{a:card(2)}}, {cards:{a:card(3)}}).cards.a, card(3));
  assert.deepEqual(merge({cards:{a:card(1)}}, {cards:{a:card(4)}}, {cards:{a:card(3)}}).cards.a, card(4));
});
test('new local choices and explicit trip cancellation survive', () => {
  const base = { goalMin:10, trip:{dest:'Athens'} };
  assert.deepEqual(merge(base, {goalMin:20,trip:null}, {...base}), {goalMin:20,trip:null});
});
test('deletion removes obsolete cards but not a newer remote review', () => {
  const base = { cards:{a:card(1)} };
  assert.deepEqual(merge(base,{cards:{}}, base).cards,{});
  assert.deepEqual(merge(base,{cards:{}},{cards:{a:card(2)}}).cards,{a:card(2)});
});
test('pending changes after a request are kept without counting twice', () => {
  const sent = { xp:10, cards:{a:card(1)} };
  const current = { xp:20, cards:{a:card(1),b:card(2)} };
  const ack = { xp:30,cards:{a:card(1),c:card(3)} };
  const result = merge(sent,current,ack);
  assert.equal(result.xp,30);
  assert.deepEqual(Object.keys(result.cards).sort(),['a','b','c']);
  assert.ok(equal(merge(ack,result,result),result));
});
test('new day wins and replay is idempotent', () => {
  const base = { today:{d:'2026-12-01',n:5}, xp:20 };
  const local = { today:{d:'2026-12-02',n:3}, xp:30 };
  const remote = { today:{d:'2026-12-01',n:10}, xp:40 };
  const result = merge(base,local,remote);
  assert.deepEqual(result.today,local.today);
  assert.deepEqual(merge(base,local,result),result);
});
