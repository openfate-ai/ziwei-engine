'use strict';
const fs = require('node:fs'),
  path = require('node:path'),
  crypto = require('node:crypto');
const readline = require('node:readline');
const { createGunzip, createGzip } = require('node:zlib');
const { Readable } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const { profile } = require('../src/edition.cjs');
const { grid } = require('../corpus/grid.cjs');
const api = require('../src/patterns.cjs');
const detect = api.detectZiweiPatterns || api.detectWesternPatterns;
const list = api.listZiweiPatterns || api.listWesternPatterns;
const rules = list();
const edition = 'patterns-v1.0.0';
function rows(file) {
  const input = fs.createReadStream(file),
    unzip = createGunzip();
  input.on('error', (e) => unzip.destroy(e));
  const lines = readline.createInterface({ input: input.pipe(unzip), crlfDelay: Infinity });
  return lines;
}
async function sha(file) {
  const h = crypto.createHash('sha256');
  for await (const bytes of fs.createReadStream(file)) h.update(bytes);
  return h.digest('hex');
}
function emptyStats() {
  return Object.fromEntries(
    rules.map((r) => [r.id, { matched: 0, miss: 0, pending: 0, examples: {} }]),
  );
}
function increment(stats, row) {
  const m = new Set(row.matches),
    p = new Set(row.pending || []);
  if (m.size !== row.matches.length || p.size !== (row.pending || []).length)
    throw Error('Duplicate result ' + row.id);
  for (const key of [...m, ...p])
    if (!stats[key] || (m.has(key) && p.has(key))) throw Error('Invalid pattern ' + key);
  for (const rule of rules) {
    const r = stats[rule.id],
      key = m.has(rule.id) ? 'matched' : p.has(rule.id) ? 'pending' : 'miss';
    r[key]++;
    r.examples[key] ??= row.id;
  }
}
function summary(year) {
  return { year, charts: 0, rules: emptyStats(), signatures: {} };
}
async function make(cache, dest, year) {
  fs.mkdirSync(dest, { recursive: true });
  const file = year + '.patterns.jsonl.gz',
    full = path.join(dest, file),
    tmp = full + '.' + process.pid + '.part',
    s = summary(year);
  const expected = grid(year);
  async function* lines() {
    for await (const line of rows(path.join(cache, year + '.charts.jsonl.gz'))) {
      const { id, chart } = JSON.parse(line);
      if (expected.next().value?.id !== id) throw Error('Input grid mismatch ' + id);
      const result = detect(chart),
        row = { id, matches: result.matches };
      if (result.pending?.length) row.pending = result.pending;
      if (result.signature) {
        row.signature = result.signature;
        s.signatures[row.signature] = (s.signatures[row.signature] || 0) + 1;
      }
      s.charts++;
      increment(s.rules, row);
      yield JSON.stringify(row) + '\n';
    }
    if (!expected.next().done) throw Error('Truncated chart input ' + year);
  }
  try {
    await pipeline(
      Readable.from(lines(), { objectMode: false }),
      createGzip({ level: 9 }),
      fs.createWriteStream(tmp, { flags: 'wx' }),
    );
    fs.renameSync(tmp, full);
  } finally {
    fs.rmSync(tmp, { force: true });
  }
  Object.assign(s, { file, bytes: fs.statSync(full).size, sha256: await sha(full) });
  const side = full + '.stats';
  fs.writeFileSync(side + '.part', JSON.stringify(s));
  fs.renameSync(side + '.part', side);
}
async function assemble(dest) {
  const start = Number(profile.start.slice(0, 4)),
    end = Number(profile.end.slice(0, 4));
  const total = emptyStats(),
    signatures = {},
    years = [];
  let charts = 0;
  for (let year = start; year <= end; year++) {
    const {
      file,
      bytes,
      sha256,
      charts: n,
      rules: rr,
      signatures: ss,
    } = JSON.parse(fs.readFileSync(path.join(dest, year + '.patterns.jsonl.gz.stats')));
    years.push({ year, file, charts: n, bytes, sha256 });
    charts += n;
    for (const [id, r] of Object.entries(rr)) {
      for (const k of ['matched', 'miss', 'pending']) {
        total[id][k] += r[k];
        if (r.examples[k] && !total[id].examples[k]) total[id].examples[k] = r.examples[k];
      }
    }
    for (const [k, n] of Object.entries(ss)) signatures[k] = (signatures[k] || 0) + n;
  }
  if (charts !== 1111872) throw Error('Unexpected edition size ' + charts);
  const manifest = {
    edition,
    engine: profile.repo,
    from: profile.start,
    through: profile.end,
    settings: profile.settings,
    charts,
    license: 'CC BY 4.0',
    rules: rules.map((r) => ({ ...r, ...total[r.id] })),
    signatures,
    years,
  };
  await require('./examples.cjs').enrich(manifest, dest);
  fs.writeFileSync(path.join(__dirname, 'CATALOG.md'), require('./catalog.cjs').catalog(manifest));
  const json = JSON.stringify(manifest, null, 2) + '\n';
  fs.writeFileSync(path.join(dest, 'manifest.json'), json);
  const mh = crypto.createHash('sha256').update(json).digest('hex');
  fs.writeFileSync(
    path.join(dest, 'SHA256SUMS'),
    [mh + '  manifest.json', ...years.map((y) => y.sha256 + '  ' + y.file)].join('\n') + '\n',
  );
  fs.writeFileSync(path.join(__dirname, 'manifest.json'), json);
}
async function verify(dest) {
  const manifest = JSON.parse(fs.readFileSync(path.join(dest, 'manifest.json'))),
    totals = emptyStats(),
    signatures = {};
  let count = 0;
  if (manifest.rules.map((r) => r.id).join() !== rules.map((r) => r.id).join())
    throw Error('Rule catalog differs');
  for (const y of manifest.years) {
    const full = path.join(dest, y.file);
    if ((await sha(full)) !== y.sha256 || fs.statSync(full).size !== y.bytes)
      throw Error('File digest ' + y.file);
    const expected = grid(y.year);
    let n = 0;
    for await (const line of rows(full)) {
      const row = JSON.parse(line);
      if (row.id !== expected.next().value?.id) throw Error('Grid replay ' + row.id);
      increment(totals, row);
      if (row.signature) signatures[row.signature] = (signatures[row.signature] || 0) + 1;
      n++;
    }
    if (!expected.next().done || n !== y.charts) throw Error('Short archive ' + y.year);
    count += n;
  }
  if (
    count !== manifest.charts ||
    JSON.stringify(signatures) !== JSON.stringify(manifest.signatures)
  )
    throw Error('Edition count');
  for (const r of manifest.rules) {
    const t = totals[r.id];
    for (const k of ['matched', 'miss', 'pending'])
      if (t[k] !== r[k] || t.examples[k] !== r.examples[k]) throw Error('Totals ' + r.id);
  }
  console.log(
    count +
      ' distinct grid IDs; ' +
      rules.length +
      ' rule totals; ' +
      manifest.years.length +
      ' annual SHA-256 digests verified.',
  );
}
module.exports = { make, assemble, verify, rows, sha };
if (require.main === module)
  (async () => {
    const [mode, ...args] = process.argv.slice(2);
    if (mode === 'years') {
      const [cache, dest, ...years] = args;
      for (const y of years) {
        await make(cache, dest, Number(y));
        console.log(y);
      }
    } else if (mode === 'assemble') await assemble(args[0]);
    else if (mode === 'verify') await verify(args[0]);
    else throw Error('Use years CACHE OUTPUT YEAR..., assemble OUTPUT, or verify OUTPUT.');
  })().catch((e) => {
    console.error(e);
    process.exitCode = 1;
  });
