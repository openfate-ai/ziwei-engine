'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { createGunzip } = require('node:zlib');
const { createInterface } = require('node:readline');
const { profile } = require('./profile.cjs');

function entry(id) {
  return { id, chapters: 0, characters: 0, shortest: Infinity, longest: 0, rules: new Set() };
}
function add(target, counts) {
  target.chapters += counts.chapters;
  target.characters += counts.characters;
  target.shortest = Math.min(target.shortest, counts.shortest);
  target.longest = Math.max(target.longest, counts.longest);
}
async function annual(output, year) {
  const verified = JSON.parse(fs.readFileSync(path.join(output, year + '.verified.json'), 'utf8'));
  const topics = new Map();
  const file = fs.createReadStream(path.join(output, verified.file));
  const unzip = file.pipe(createGunzip());
  file.on('error', (e) => unzip.destroy(e));
  let rows = 0;
  for await (const line of createInterface({ input: unzip, crlfDelay: Infinity })) {
    const row = JSON.parse(line);
    for (const chapter of row.chapters) {
      if (!topics.has(chapter.id)) topics.set(chapter.id, entry(chapter.id));
      // Count Unicode code points. Punctuation and spaces belong to the text. Titles and evidence do not.
      const length = Array.from(chapter.text).length;
      const t = topics.get(chapter.id);
      add(t, { chapters: 1, characters: length, shortest: length, longest: length });
      t.rules.add(chapter.rule);
    }
    rows++;
  }
  if (
    rows !== verified.rows ||
    topics.size !== 13 ||
    [...topics.values()].some((t) => t.chapters !== rows)
  )
    throw new Error('Incomplete text audit at ' + year);
  const data = {
    year,
    jsonlSha256: verified.jsonlSha256,
    topics: [...topics.values()].map((t) => ({ ...t, rules: [...t.rules].sort() })),
  };
  fs.writeFileSync(path.join(output, year + '.text-audit.json'), JSON.stringify(data));
}
function edition(output) {
  const manifest = JSON.parse(fs.readFileSync(path.join(output, 'manifest.json'), 'utf8'));
  const topics = new Map();
  for (const y of manifest.years) {
    const check = JSON.parse(
      fs.readFileSync(path.join(output, y.year + '.text-audit.json'), 'utf8'),
    );
    if (check.jsonlSha256 !== y.jsonlSha256)
      throw new Error('Year file changed after the text audit: ' + y.year);
    for (const c of check.topics) {
      if (!topics.has(c.id)) topics.set(c.id, entry(c.id));
      const t = topics.get(c.id);
      add(t, c);
      for (const rule of c.rules) t.rules.add(rule);
    }
  }
  const chapters = [...topics.values()].map((t) => ({
    id: t.id,
    chapters: t.chapters,
    characters: t.characters,
    shortest: t.shortest,
    longest: t.longest,
    distinctRuleIds: t.rules.size,
  }));
  if (chapters.length !== 13 || chapters.some((c) => c.chapters !== manifest.rows))
    throw new Error('Incomplete edition audit.');
  const result = {
    edition: manifest.edition,
    unit: 'Unicode code points of chapter.text including punctuation and spaces',
    records: manifest.rows,
    chapterCount: manifest.chapters,
    textCharacters: chapters.reduce((n, c) => n + c.characters, 0),
    topics: chapters,
  };
  fs.writeFileSync(
    path.join(output, 'reading-statistics.json'),
    JSON.stringify(result, null, 2) + '\n',
  );
  return result;
}
if (require.main === module) {
  const [out, year] = process.argv.slice(2);
  if (year)
    annual(out, Number(year)).catch((e) => {
      console.error(e);
      process.exitCode = 1;
    });
  else console.log(edition(out).textCharacters);
}
