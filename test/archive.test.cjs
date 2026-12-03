'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { gunzipSync } = require('node:zlib');

test('every public sample has a distinct ID and both manifest hashes match', () => {
  const dir = path.join(__dirname, '..', 'data');
  const manifest = require('../data/manifest.json');
  const gz = fs.readFileSync(path.join(dir, '2024.jsonl.gz'));
  const raw = gunzipSync(gz);
  const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
  assert.equal(hash(gz), manifest.gzipSha256);
  assert.equal(hash(raw), manifest.uncompressedSha256);
  const rows = raw
    .toString('utf8')
    .trimEnd()
    .split('\n')
    .map((line) => JSON.parse(line));
  assert.equal(rows.length, manifest.rows);
  assert.equal(new Set(rows.map((row) => row.id)).size, rows.length);
  assert.ok(rows.some((row) => row.id.startsWith('2024-02-29T')));
  assert.ok(rows[0].id.startsWith('2024-01-01T00:30:00+08:00'));
  assert.ok(rows.at(-1).id.startsWith('2024-12-31T22:30:00+08:00'));
  for (const row of rows) assert.deepEqual(Object.keys(row), manifest.columns);
});
