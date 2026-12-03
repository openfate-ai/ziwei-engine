'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { profile } = require('./profile.cjs');
const { grid } = require('./grid.cjs');
function manifest(output) {
  const years = [];
  for (
    let year = Number(profile.start.slice(0, 4));
    year <= Number(profile.end.slice(0, 4));
    year++
  ) {
    const item = JSON.parse(fs.readFileSync(path.join(output, year + '.verified.json'), 'utf8'));
    const days =
      (Date.parse(item.lastId.slice(0, 10)) - Date.parse(item.firstId.slice(0, 10))) / 86400000 + 1;
    if (
      item.year !== year ||
      item.rows !== days * 24 ||
      item.chapters !== 13 * item.rows ||
      grid(year).next().value.id !== item.firstId ||
      fs.statSync(path.join(output, item.file)).size !== item.bytes
    )
      throw new Error('Invalid year: ' + year);
    years.push(item);
  }
  const sum = (key) => years.reduce((total, y) => total + y[key], 0);
  const result = {
    format: 'openfate-readings-jsonl/1',
    edition: profile.slug + '-readings/1',
    release: 'corpus-v1.0.0',
    license: 'CC BY 4.0',
    attribution: 'OpenFate · https://openfate.ai',
    from: profile.start,
    through: profile.end,
    settings: profile.settings,
    slotsPerDay: 24,
    chaptersPerChart: 13,
    rows: sum('rows'),
    chapters: sum('chapters'),
    compressedBytes: sum('bytes'),
    uncompressedBytes: sum('rawBytes'),
    releaseBase:
      'https://github.com/openfate-ai/' + profile.repo + '/releases/download/corpus-v1.0.0/',
    years,
  };
  const count = ((Date.parse(profile.end) - Date.parse(profile.start)) / 86400000 + 1) * 24;
  if (result.rows !== count || result.chapters !== count * 13)
    throw new Error('Incomplete edition.');
  fs.writeFileSync(path.join(output, 'manifest.json'), JSON.stringify(result, null, 2) + '\n');
  fs.writeFileSync(
    path.join(output, 'SHA256SUMS'),
    years.map((y) => y.sha256 + '  ' + y.file).join('\n') + '\n',
  );
  return result;
}
module.exports = { manifest };
if (require.main === module) {
  const m = manifest(process.argv[2]);
  console.log(m.rows, m.chapters, m.compressedBytes);
}
