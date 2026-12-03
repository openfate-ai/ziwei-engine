'use strict';
const fs = require('node:fs'),
  path = require('node:path');
const { Readable } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const { createGzip } = require('node:zlib');
const { grid } = require('../corpus/grid.cjs');
const { inputChart } = require('./input.cjs');

async function writeYear(dir, year) {
  fs.mkdirSync(dir, { recursive: true });
  const name = path.join(dir, year + '.charts.jsonl.gz');
  const tmp = name + '.' + process.pid + '.part';
  function* lines() {
    for (const { id, input } of grid(year))
      yield JSON.stringify({ id, chart: inputChart(input) }) + '\n';
  }
  try {
    await pipeline(
      Readable.from(lines(), { objectMode: false }),
      createGzip({ level: 2 }),
      fs.createWriteStream(tmp, { flags: 'wx' }),
    );
    fs.renameSync(tmp, name);
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}
module.exports = { writeYear };
if (require.main === module)
  (async () => {
    const [dir, ...years] = process.argv.slice(2);
    if (!dir || !years.length) throw new Error('Usage: node atlas/cache.cjs DIRECTORY YEAR ...');
    for (const y of years) {
      await writeYear(dir, Number(y));
      console.log(y);
    }
  })().catch((e) => {
    console.error(e);
    process.exitCode = 1;
  });
