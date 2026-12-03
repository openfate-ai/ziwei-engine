'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { createGunzip } = require('node:zlib');
const { createInterface } = require('node:readline');
const { grid } = require('./grid.cjs');
const { profile, facts } = require('./profile.cjs');
const { renderChapters } = require('../src/readings.cjs');

const pointerParts = new Map();
function resolve(chart, pointer) {
  if (!pointer.startsWith('/')) throw new Error('Invalid evidence pointer: ' + pointer);
  if (!pointerParts.has(pointer)) pointerParts.set(pointer, pointer.slice(1).split('/'));
  let value = chart;
  for (const k of pointerParts.get(pointer)) {
    if (value === null || typeof value !== 'object' || !Object.hasOwn(value, k))
      throw new Error('Missing evidence: ' + pointer);
    value = value[k];
  }
  return value;
}
async function verify(year, output) {
  const filename = profile.slug + '-' + year + '.jsonl.gz';
  const file = path.join(output, filename);
  const gzHash = createHash('sha256'),
    rawHash = createHash('sha256');
  let rows = 0,
    chapters = 0,
    rawBytes = 0,
    firstId,
    lastId;
  const expected = grid(year);
  const zipped = fs.createReadStream(file);
  zipped.on('data', (chunk) => gzHash.update(chunk));
  const raw = zipped.pipe(createGunzip());
  zipped.on('error', (e) => raw.destroy(e));
  raw.on('data', (chunk) => {
    rawHash.update(chunk);
    rawBytes += chunk.length;
  });
  for await (const line of createInterface({ input: raw, crlfDelay: Infinity })) {
    const row = JSON.parse(line);
    const next = expected.next().value;
    if (!next || row.id !== next.id) throw new Error('Missing, extra or misplaced row: ' + row.id);
    if (rows === 0 || rows % 997 === 0) {
      if (JSON.stringify(facts(next.input)) !== JSON.stringify(row.chart))
        throw new Error('Fresh SDK chart differs: ' + row.id);
    }
    if (
      row.chapters.length !== 13 ||
      new Set(row.chapters.map((c) => c.id)).size !== 13 ||
      JSON.stringify(renderChapters(row.chart)) !== JSON.stringify(row.chapters)
    )
      throw new Error('Chapter replay failed: ' + row.id);
    for (const c of row.chapters) {
      if (
        !c.rule ||
        c.text.length < 60 ||
        /undefined|NaN|null|TODO/.test(c.text) ||
        c.refs.length < 2
      )
        throw new Error('Invalid copy: ' + row.id + '/' + c.id);
      for (const ref of c.refs) resolve(row.chart, ref);
    }
    firstId ??= row.id;
    lastId = row.id;
    rows++;
    chapters += row.chapters.length;
  }
  if (!expected.next().done || !rows) throw new Error('Truncated year: ' + year);
  const record = {
    year,
    file: filename,
    firstId,
    lastId,
    rows,
    chapters,
    bytes: fs.statSync(file).size,
    rawBytes,
    sha256: gzHash.digest('hex'),
    jsonlSha256: rawHash.digest('hex'),
  };
  const target = path.join(output, year + '.verified.json');
  fs.writeFileSync(target + '.part', JSON.stringify(record, null, 2) + '\n');
  fs.renameSync(target + '.part', target);
  return record;
}
module.exports = { verify, resolve };
if (require.main === module)
  verify(Number(process.argv[2]), process.argv[3])
    .then((x) => console.log(x.year, x.rows, x.chapters))
    .catch((e) => {
      console.error(e);
      process.exitCode = 1;
    });
