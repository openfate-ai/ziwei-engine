'use strict';
const assert = require('node:assert/strict'),
  path = require('node:path'),
  fs = require('node:fs');
const { rows } = require('./build.cjs'),
  { inputChart } = require('./input.cjs'),
  { sampleForId } = require('../src/edition.cjs');
const api = require('../src/patterns.cjs'),
  detect = api.detectZiweiPatterns || api.detectWesternPatterns,
  explain = api.explainZiweiPattern || api.explainWesternPattern;
async function replay(year, cache, dir) {
  const source = rows(path.join(cache, year + '.charts.jsonl.gz'))[Symbol.asyncIterator]();
  let count = 0,
    last;
  for await (const line of rows(path.join(dir, year + '.patterns.jsonl.gz'))) {
    const record = JSON.parse(line),
      frame = await source.next();
    assert.ok(!frame.done, record.id);
    const { id, chart } = JSON.parse(frame.value);
    assert.equal(record.id, id);
    const scan = detect(chart);
    assert.deepEqual(record.matches, scan.matches, id);
    assert.deepEqual(record.pending || [], scan.pending, id);
    assert.equal(record.signature, scan.signature, id);
    if (count === 0) assert.deepEqual(chart, inputChart(sampleForId(id).input), id);
    last = { id, chart };
    count++;
  }
  assert.ok((await source.next()).done);
  assert.ok(last);
  assert.deepEqual(last.chart, inputChart(sampleForId(last.id).input), last.id);
  return count;
}
function examples(dir) {
  const m = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'))),
    cache = new Map();
  const get = (id) => {
    if (!cache.has(id)) cache.set(id, inputChart(sampleForId(id).input));
    return cache.get(id);
  };
  const list = api.listZiweiPatterns || api.listWesternPatterns;
  const catalog = list();
  assert.deepEqual(
    m.rules.map((r) => r.id),
    catalog.map((r) => r.id),
  );
  for (const [i, r] of m.rules.entries())
    for (const [key, value] of Object.entries(catalog[i]))
      assert.deepEqual(r[key], value, r.id + ' ' + key);
  assert.equal(
    m.years.reduce((total, y) => total + y.charts, 0),
    m.charts,
  );
  assert.equal(new Set(m.years.map((y) => y.year)).size, m.years.length);
  assert.ok(
    m.years.every(
      (y, i) => y.year === Number(m.from.slice(0, 4)) + i && /^[0-9a-f]{64}$/.test(y.sha256),
    ),
  );
  assert.equal(m.years.at(-1).year, Number(m.through.slice(0, 4)));
  for (const r of m.rules) {
    assert.equal(r.matched + r.miss + r.pending, m.charts);
    for (const [key, id] of Object.entries(r.examples)) {
      const c = get(id),
        e = explain(c, r.id);
      assert.equal(
        e.status,
        {
          matched: 'matched',
          pending: 'needs-input',
          miss: 'miss',
          pairedContrast: 'miss',
          nearMiss: 'miss',
        }[key],
        id + ' ' + r.id,
      );
      const visit = (x) => {
        if (!x || typeof x !== 'object') return;
        for (const ref of [...(x.refs || []), ...(x.ref ? [x.ref] : [])])
          assert.notEqual(
            ref
              .slice(1)
              .split('/')
              .reduce((v, k) => v?.[k], c),
            undefined,
            ref,
          );
        for (const child of Object.values(x)) visit(child);
      };
      visit(e);
    }
  }
  for (const [name, id] of Object.entries(m.signatureExamples))
    assert.equal(detect(get(id)).signature, name);
  console.log(m.rules.length + ' sets of published examples verified from original inputs.');
}
if (require.main === module)
  (async () => {
    const [mode, ...args] = process.argv.slice(2);
    if (mode === 'examples') {
      examples(args[0]);
      return;
    }
    if (mode !== 'years' || args.length < 3)
      throw Error('Use years CACHE DIRECTORY YEAR... or examples DIRECTORY');
    const [cache, dir, ...years] = args;
    for (const year of years) console.log(year, await replay(Number(year), cache, dir));
  })().catch((e) => {
    console.error(e);
    process.exitCode = 1;
  });
module.exports = { examples, replay };
