'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { Readable } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const { createGzip } = require('node:zlib');
const { grid } = require('./grid.cjs');
require('./fixed-locale.cjs');
const { facts } = require('./profile.cjs');

async function main() {
  const [output, ...years] = process.argv.slice(2);
  if (!output || !years.length) throw new Error('Usage: node corpus/cache.cjs DIRECTORY YEAR ...');
  fs.mkdirSync(output, { recursive: true });
  for (const year of years.map(Number)) {
    const filename = path.join(output, year + '.facts.jsonl.gz');
    if (fs.existsSync(filename)) continue;
    function* lines() {
      for (const { id, input } of grid(year))
        yield JSON.stringify({ id, chart: facts(input) }) + '\n';
    }
    const tmp = filename + '.' + process.pid + '.part';
    try {
      await pipeline(
        Readable.from(lines(), { objectMode: false }),
        createGzip({ level: 1 }),
        fs.createWriteStream(tmp, { flags: 'wx' }),
      );
      fs.renameSync(tmp, filename);
    } finally {
      fs.rmSync(tmp, { force: true });
    }
    console.log(year);
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
