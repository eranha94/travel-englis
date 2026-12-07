// Pure progress reconciliation; usable both in the browser and Node tests.
(function (root) {
  'use strict';
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o || {}, k);
  const copy = v => v === undefined ? undefined : JSON.parse(JSON.stringify(v));
  const equal = (a, b) => {
    if (a === b) return true;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every(k => own(b, k) && equal(a[k], b[k]));
  };
  const number = v => Number.isFinite(v) ? v : 0;
  const maps = new Set(['cards', 'dlg', 'stamps', 'vdone', 'badges']);
  const counters = new Set(['xp', 'lessons', 'bestStreak', 'aiChats', 'calls', 'goalDays']);
  const dates = new Set(['lastLesson', 'lastReview']);
  const validKey = k => !['__proto__', 'constructor', 'prototype'].includes(k);

  // Merge a device's changes since its last acknowledged snapshot into the latest
  // cloud snapshot. Preserve independent cards/achievements and use the newest
  // known review on conflicting cards. Counters use max to avoid double-crediting
  // retries and old clients; simultaneous increments are not an event ledger.
  function merge(base = {}, local = {}, remote = {}) {
    const out = copy(remote) || {};
    for (const k of new Set([...Object.keys(base), ...Object.keys(local), ...Object.keys(remote)])) {
      if (!validKey(k)) continue;
      const b = base[k], l = local[k], r = remote[k];
      if (maps.has(k)) {
        const merged = copy(r) || {};
        for (const id of new Set([...Object.keys(b || {}), ...Object.keys(l || {})])) {
          if (!validKey(id)) continue;
          const previous = (b || {})[id], value = (l || {})[id], current = (r || {})[id];
          if (equal(previous, value)) continue;
          if (!own(l, id)) {
            if (equal(previous, current)) delete merged[id];
          } else if (k === 'cards' && current && !equal(previous, current)) {
            // A timestamp is added when reviewing; older clients may not have one.
            if (number(value.reviewedAt) > number(current.reviewedAt)) merged[id] = copy(value);
          } else if (k === 'cards' || !own(r, id)) {
            merged[id] = copy(value);
          }
        }
        out[k] = merged;
      } else if (counters.has(k)) {
        out[k] = Math.max(number(l), number(r));
      } else if (k === 'days') {
        out[k] = [...new Set([...(Array.isArray(r) ? r : []), ...(Array.isArray(l) ? l : [])])].sort().slice(-90);
      } else if (k === 'today') {
        const ld = l?.d || '', rd = r?.d || '';
        out[k] = copy(ld > rd ? l : rd > ld ? r : { d: ld, n: Math.max(number(l?.n), number(r?.n)) });
      } else if (dates.has(k)) {
        out[k] = (l || '') > (r || '') ? l : r;
      } else if (!equal(b, l)) {
        if (own(local, k)) out[k] = copy(l);
        else if (equal(b, r)) delete out[k];
      }
    }
    return out;
  }
  const api = { merge, copy, equal };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ProgressSync = api;
})(typeof window === 'object' ? window : globalThis);
