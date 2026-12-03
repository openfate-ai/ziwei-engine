'use strict';
const test = require('node:test'),
  assert = require('node:assert/strict');
const api = require('../src/index.cjs'),
  { natal } = require('../src/chart.cjs');
const { rules } = require('../src/pattern-rules.cjs');
const chart = natal({ datetime: '1900-01-31T00:30:00+08:00', gender: 'female' });
function visit(value, fn) {
  if (!value || typeof value !== 'object') return;
  fn(value);
  for (const x of Object.values(value)) visit(x, fn);
}
test('four complete classical lists, unique IDs, isolated catalog copies', () => {
  const catalog = api.listZiweiPatterns();
  assert.deepEqual(
    ['富', '貴', '貧', '雜'].map((g) => rules.filter((r) => r.section === g).length),
    [6, 27, 8, 8],
  );
  assert.equal(catalog.length, 83);
  assert.equal(new Set(catalog.map((r) => r.id)).size, 83);
  catalog[0].aliases.push('x');
  assert.ok(!api.listZiweiPatterns()[0].aliases.includes('x'));
});
test('every classification and every evidence pointer agrees with natal charts', () => {
  for (const input of [
    { datetime: '1900-01-31T00:30:00+08:00', gender: 'female' },
    { datetime: '2000-08-16T04:30:00+08:00', gender: 'male' },
    {
      datetime: '2023-03-22T23:10:00+08:00',
      gender: 'female',
      dayBoundary: 'midnight',
      leapMonth: 'same-month',
    },
  ]) {
    const c = natal(input),
      found = api.detectZiweiPatterns(c);
    for (const r of rules) {
      const e = api.explainZiweiPattern(c, r.id);
      assert.equal(
        e.status,
        found.matches.includes(r.id)
          ? 'matched'
          : found.pending.includes(r.id)
            ? 'needs-input'
            : 'miss',
        r.id,
      );
      visit(e.checks, (v) => {
        for (const ref of [...(v.refs || []), ...(v.ref ? [v.ref] : [])])
          assert.notEqual(
            ref
              .slice(1)
              .split('/')
              .reduce((x, k) => x?.[k], c),
            undefined,
            ref,
          );
      });
    }
  }
});
test('life, actual opposite, birth transformation and brightness can be checked independently', () => {
  const match = chart.palaces[chart.lifePalaceIndex].majorStars.some((s) => s.name === '紫微');
  assert.equal(api.detectZiweiPatterns(chart).matches.includes('emperor-life'), match);
  const checks = api.explainZiweiPattern(chart, 'nobles-opposite');
  const inPal = (p, s) =>
    [...p.majorStars, ...p.minorStars, ...p.auxiliaryStars].some((x) => x.name === s);
  const p = chart.palaces[chart.lifePalaceIndex],
    opp = chart.palaces[p.opposite];
  assert.equal(
    checks.status === 'matched',
    (inPal(p, '天魁') && inPal(opp, '天鉞')) || (inPal(p, '天鉞') && inPal(opp, '天魁')),
  );
  const core = new Set([p.index, ...p.trines, p.opposite]);
  assert.equal(
    api.detectZiweiPatterns(chart).matches.includes('three-transformations'),
    ['科', '權', '祿'].every((x) =>
      chart.transformations.some((t) => t.type === x && core.has(t.palaceIndex)),
    ),
  );
});
test('biographical rules distinguish missing, interrupted, alternating and observed contrary histories', () => {
  const get = (id, o) => api.explainZiweiPattern(chart, id, o);
  assert.equal(get('return-in-glory').status, 'needs-input');
  assert.equal(get('return-in-glory', { youthSetback: false }).status, 'miss');
  assert.equal(get('return-in-glory', { youthSetback: true }).status, 'matched');
  const years = (ages, values) => ({
    yearOutcomes: ages.map((age, i) => ({ age, outcome: values[i] ? 'favorable' : 'difficult' })),
  });
  assert.equal(get('water-stars', years([20, 21, 23], [1, 0, 1])).status, 'needs-input');
  assert.equal(get('water-stars', years([22, 20, 21], [1, 1, 0])).status, 'matched');
  assert.equal(get('water-stars', years([20, 21, 22], [1, 1, 1])).status, 'miss');
  assert.throws(() => get('water-stars', years([20, 20, 21], [1, 1, 0])), RangeError);
  assert.throws(() => get('invented-rule'), RangeError);
});
