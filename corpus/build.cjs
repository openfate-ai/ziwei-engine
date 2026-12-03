'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { Readable } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const { createGzip, createGunzip } = require('node:zlib');
const { createInterface } = require('node:readline');
const { grid } = require('./grid.cjs');
const { profile } = require('./profile.cjs');
const { renderChapters } = require('../src/readings.cjs');

async function build(year, cacheDir, output) {
  fs.mkdirSync(output, { recursive: true });
  const file = path.join(output, profile.slug + '-' + year + '.jsonl.gz');
  const temp = file + '.' + process.pid + '.part';
  const expected = grid(year);
  async function* lines() {
    const src = fs.createReadStream(path.join(cacheDir, year + '.facts.jsonl.gz'));
    const unzip = src.pipe(createGunzip());
    src.on('error', (e) => unzip.destroy(e));
    for await (const line of createInterface({ input: unzip, crlfDelay: Infinity })) {
      const row = JSON.parse(line);
      if (row.id !== expected.next().value?.id) throw new Error('Unexpected input row: ' + row.id);
      const chapters = renderChapters(row.chart);
      if (chapters.length !== 13) throw new Error('Expected 13 chapters at ' + row.id);
      yield JSON.stringify({ ...row, chapters }) + '\n';
    }
    if (!expected.next().done) throw new Error('Incomplete year: ' + year);
  }
  try {
    await pipeline(
      Readable.from(lines(), { objectMode: false }),
      createGzip({ level: 6 }),
      fs.createWriteStream(temp, { flags: 'wx' }),
    );
    fs.renameSync(temp, file);
  } finally {
    fs.rmSync(temp, { force: true });
  }
}
module.exports = { build };
if (require.main === module)
  build(Number(process.argv[2]), process.argv[3], process.argv[4]).catch((e) => {
    console.error(e);
    process.exitCode = 1;
  });
