'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { gzipSync } = require('node:zlib');
const out = path.resolve(process.argv[2] || path.join(__dirname, '..', 'data'));
const days = Array.from({ length: 366 }, (_, i) =>
  new Date(Date.UTC(2024, 0, 1 + i)).toISOString().slice(0, 10)
);
const times = Array.from({ length: 12 }, (_, i) => String(2 * i).padStart(2, '0') + ':30:00+08:00');

function save(rows, profile, columns, settings) {
  fs.mkdirSync(out, { recursive: true });
  const text = rows.map((r) => JSON.stringify(r) + '\n').join('');
  const compressed = gzipSync(text, { level: 9 });
  const sha256 = (value) => createHash('sha256').update(value).digest('hex');
  const manifest = {
    edition: '2024.1',
    profile,
    dates: 366,
    firstDate: days[0],
    lastDate: days.at(-1),
    hoursPerDay: 12,
    rows: rows.length,
    settings,
    columns,
    uncompressedSha256: sha256(text),
    gzipSha256: sha256(compressed),
    gzipBytes: compressed.length,
    license: 'CC BY 4.0',
  };
  fs.writeFileSync(path.join(out, '2024.jsonl.gz'), compressed);
  fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log(profile, rows.length, manifest.uncompressedSha256);
}

const { calculateZiweiCharts } = require('..');
async function generate() {
  const inputs = [];
  for (const day of days)
    for (const time of times)
      for (const gender of ['female', 'male']) {
        inputs.push({
          datetime: day + 'T' + time,
          gender,
          clock: 'civil',
          dayBoundary: 'zi-23',
          leapMonth: 'split-halves',
        });
      }
  const rows = [];
  for (let offset = 0; offset < inputs.length; offset += 120) {
    const charts = await calculateZiweiCharts(inputs.slice(offset, offset + 120));
    for (const chart of charts) {
      const life = chart.palaces[chart.lifePalaceIndex],
        body = chart.palaces[chart.bodyPalaceIndex];
      rows.push({
        id: chart.input.datetime + '/' + chart.input.gender,
        life: life.branch,
        body: body.branch,
        bureau: chart.fiveElementsClass,
        lifeStars: life.majorStars.map((s) => s.name),
        transformations: chart.transformations.map((t) => [
          t.type,
          t.star,
          chart.palaces[t.palaceIndex].branch,
        ]),
        lifeDecade: life.decadeAges,
      });
    }
  }
  save(
    rows,
    'openfate-ziwei-natal/1',
    ['id', 'life', 'body', 'bureau', 'lifeStars', 'transformations', 'lifeDecade'],
    {
      clock: 'civil',
      offset: '+08:00',
      dayBoundary: 'zi-23',
      leapMonth: 'split-halves',
      genderInputs: ['female', 'male'],
    }
  );
}
generate().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
