'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateZiweiChart, calculateZiweiCharts, inspectZiweiPalace } = require('..');
const input = { datetime: '2000-08-16T04:00:00+08:00', gender: 'female' };
const pointer = (obj, ref) =>
  ref
    .slice(1)
    .split('/')
    .reduce((v, k) => v[k], obj);

test('upstream example, classical palace counts and four traceable transformations', async () => {
  const c = await calculateZiweiChart(input);
  assert.deepEqual(c.lunar, { year: 2000, month: 7, day: 17, isLeap: false });
  const life = inspectZiweiPalace(c, c.lifePalaceIndex);
  assert.equal(life.palace.branch, '午');
  assert.deepEqual(
    life.palace.majorStars.map((s) => s.name),
    ['紫微']
  );
  assert.equal(life.opposite.branch, '子');
  assert.equal(c.palaces[c.bodyPalaceIndex].branch, '戌');
  assert.equal(new Set(c.palaces.map((p) => p.branch)).size, 12);
  assert.equal(new Set(c.palaces.flatMap((p) => p.majorStars.map((s) => s.name))).size, 14);
  assert.deepEqual(
    c.transformations.map((t) => t.type),
    ['祿', '權', '科', '忌']
  );
  for (const t of c.transformations) assert.equal(pointer(c, t.ref), t.type);
  for (const p of c.palaces) assert.equal(c.palaces[p.opposite].opposite, p.index);
  assert.throws(() => inspectZiweiPalace(c, -1), RangeError);
});

test('twelve hours follow the month-and-hour rule independently of the palace mapper', async () => {
  const branches = '子丑寅卯辰巳午未申酉戌亥';
  const inputs = Array.from({ length: 12 }, (_, i) => ({
    ...input,
    datetime: '2000-08-16T' + String(i * 2).padStart(2, '0') + ':30+08:00',
  }));
  const charts = await calculateZiweiCharts(inputs);
  charts.forEach((c, i) => {
    const start = 2 + c.lunar.month - 1;
    assert.equal(c.palaces[c.lifePalaceIndex].branch, branches[(start - i + 12) % 12]);
    assert.equal(c.palaces[c.bodyPalaceIndex].branch, branches[(start + i) % 12]);
  });
});

test('late Zi rolls exactly once under the 23:00 convention', async () => {
  const at = (datetime, dayBoundary) => ({ ...input, datetime, dayBoundary });
  const [prev, late, midnight, next] = await calculateZiweiCharts([
    at('2024-02-09T22:59+08:00', 'zi-23'),
    at('2024-02-09T23:00+08:00', 'zi-23'),
    at('2024-02-09T23:00+08:00', 'midnight'),
    at('2024-02-10T00:00+08:00', 'zi-23'),
  ]);
  assert.equal(prev.timing.hourIndex, 11);
  assert.equal(late.timing.hourIndex, 0);
  assert.equal(late.timing.placementDate, '2024-02-10');
  assert.equal(midnight.timing.placementDate, '2024-02-09');
  assert.deepEqual(late.palaces, next.palaces);
  assert.notDeepEqual(late.lunar, midnight.lunar);
});

test('apparent solar time follows the UTC instant and longitude across civil offsets', async () => {
  const birth = { ...input, clock: 'apparent-solar', longitude: -74 };
  const [first, utc, second] = await calculateZiweiCharts([
    { ...birth, datetime: '2024-11-03T01:30-04:00' },
    { ...birth, datetime: '2024-11-03T05:30Z' },
    { ...birth, datetime: '2024-11-03T01:30-05:00' },
  ]);
  assert.equal(first.timing.clockDateTime, utc.timing.clockDateTime);
  assert.deepEqual(first.palaces, utc.palaces);
  assert.notEqual(first.timing.instant, second.timing.instant);
});

test('leap-month choice changes the placement month after day fifteen', async () => {
  const birth = { ...input, datetime: '2023-04-10T04:00+08:00' };
  const [split, same] = await calculateZiweiCharts([birth, { ...birth, leapMonth: 'same-month' }]);
  assert.equal(same.lunar.isLeap, true);
  assert.ok(same.lunar.day > 15);
  assert.notEqual(split.lifePalaceIndex, same.lifePalaceIndex);
});
test('a caller configuring its own iztro instance cannot change this public profile', async () => {
  const { astro } = require('../vendor/iztro/lib/index.js');
  astro.config({ yearDivide: 'exact', algorithm: 'default', dayDivide: 'current' });
  const outcomes = await Promise.all([calculateZiweiChart(input), calculateZiweiChart(input)]);
  assert.deepEqual(outcomes[0], outcomes[1]);
  assert.equal(outcomes[0].palaces[outcomes[0].lifePalaceIndex].branch, '午');
  assert.equal(astro.getConfig().yearDivide, 'exact');
});
test('malformed dates, clocks and incomplete batches fail explicitly', async () => {
  for (const patch of [
    { datetime: '2023-02-29T01:00Z' },
    { datetime: '2024-01-01T01:00' },
    { datetime: '2024-01-01T24:00Z' },
    { gender: 'none' },
    { clock: 'apparent-solar' },
    { longitude: 181 },
    { leapMonth: 'other' },
  ]) {
    await assert.rejects(calculateZiweiChart({ ...input, ...patch }), RangeError);
  }
  await assert.rejects(calculateZiweiCharts([]), RangeError);
});
