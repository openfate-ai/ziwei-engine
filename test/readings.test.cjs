'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { grid } = require('../corpus/grid.cjs');
const { sample, facts } = require('../corpus/profile.cjs');
const { resolve } = require('../corpus/verify.cjs');
const { lookup } = require('../web/chart.cjs');
const fixture = require('../examples/reading.json');

test('adjacent chart crosses midnight, preserves the sampling convention and stays inside the edition', () => {
  const { adjacent } = require('../web/chart.cjs');
  const after = adjacent(sample('2024-02-29', 23).id);
  assert.equal(after.id, sample('2024-03-01', 1).id);
  const end = adjacent(sample('2026-12-03', 23).id);
  assert.equal(end.id, sample('2026-12-03', 21).id);
  assert.deepEqual(after.chapters, lookup('2024-03-01', 1).chapters);
});

test('the first and last year clip exactly and leap dates have 24 ordered samples', () => {
  assert.equal([...grid(1900)].length, 335 * 24);
  assert.equal([...grid(2026)].length, 337 * 24);
  const leap = [...grid(2000)].filter((r) => r.id.startsWith('2000-02-29'));
  assert.equal(leap.length, 24);
  assert.equal(new Set(leap.map((x) => x.id)).size, 24);
  assert.throws(() => lookup('1900-01-30', 0), RangeError);
  assert.throws(() => lookup('2026-12-04', 0), RangeError);
  assert.throws(() => lookup('2000-02-30', 0), RangeError);
  assert.throws(() => lookup('2000-02-29', 24), RangeError);
});
test('the reader reproduces the worked book and every evidence pointer resolves', () => {
  const row = lookup(fixture.id.slice(0, 10), 4);
  assert.deepEqual(row, fixture);
  assert.equal(row.chapters.length, 13);
  assert.equal(new Set(row.chapters.map((c) => c.text)).size, 13);
  for (const c of row.chapters)
    for (const ref of c.refs) assert.notEqual(resolve(row.chart, ref), undefined);
  assert.throws(() => resolve(row.chart, '/missing/1'));
});
const { calculateZiweiCharts, readZiweiChart } = require('..');

test('the offline projection matches the isolated SDK across hours, directions and the early intercalary month', async () => {
  const samples = ['1900-01-31', '1900-09-24', '2024-02-29'].flatMap((d) =>
    Array.from({ length: 24 }, (_, i) => sample(d, i)),
  );
  const normal = await calculateZiweiCharts(samples.map((s) => s.input));
  require('../corpus/fixed-locale.cjs');
  for (const [i, s] of samples.entries())
    assert.deepEqual(facts(s.input), readZiweiChart(normal[i]).chart);
  assert.deepEqual(normal[0].lunar, { year: 1900, month: 1, day: 1, isLeap: false });
  assert.deepEqual(normal[24].lunar, { year: 1900, month: 8, day: 1, isLeap: true });
  assert.notDeepEqual(lookup('2000-08-16', 4).chapters[0], lookup('2000-08-16', 6).chapters[0]);
  await assert.rejects(
    calculateZiweiCharts([
      {
        datetime: '1900-01-31T00:00+14:00',
        gender: 'female',
        clock: 'apparent-solar',
        longitude: -179,
      },
    ]),
    RangeError,
  );
});

test('canonical SDK sample IDs match the public reader and reject off-grid IDs', async () => {
  const { readZiweiSample } = require('..');
  const { edition, ...book } = await readZiweiSample(fixture.id);
  assert.deepEqual(book, fixture);
  assert.equal(edition, 'ziwei-readings/1');
  for (const id of [
    fixture.id.replace(':30:00', ':31:00'),
    fixture.id.replace('+08:00', 'Z'),
    fixture.id.replace(fixture.id.slice(0, 10), '2026-12-04'),
  ]) {
    await assert.rejects(async () => readZiweiSample(id), RangeError);
  }
});
