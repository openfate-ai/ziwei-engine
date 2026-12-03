'use strict';
function catalog(manifest) {
  const base = 'https://openfate-ai.github.io/' + manifest.engine + '/atlas/';
  const lines = [
    '# ' + (manifest.engine === 'ziwei-engine' ? '紫微格局' : '占星圖形') + '總表',
    '',
    manifest.rules.length +
      ' 條規則，' +
      manifest.charts.toLocaleString('en-US') +
      ' 筆樣本。點格名可核對判準與盤面，點「對照」可看未成立的樣本。',
    '',
  ];
  function link(rule, id) {
    return base + '#' + new URLSearchParams({ rule: rule.id, ...(id ? { id } : {}) });
  }
  for (const group of new Set(manifest.rules.map((r) => r.group))) {
    lines.push(
      '## ' + group,
      '',
      '| 格局 | 全庫成立 | 待補資料 | 對照 |',
      '| --- | ---: | ---: | --- |',
    );
    for (const r of manifest.rules.filter((r) => r.group === group)) {
      const pos = r.examples.matched || r.examples.pending || r.examples.miss,
        neg = r.examples.pairedContrast || r.examples.nearMiss || r.examples.miss;
      lines.push(
        '| [' +
          r.name +
          '](' +
          link(r, pos) +
          ') | ' +
          r.matched.toLocaleString('en-US') +
          ' | ' +
          r.pending.toLocaleString('en-US') +
          ' | ' +
          (neg ? '[對照](' + link(r, neg) + ')' : '—') +
          ' |',
      );
    }
    lines.push('');
  }
  if (Object.keys(manifest.signatures).length) {
    lines.push('## 命宮主星組合', '', '| 實際主星 | 全庫筆數 |', '| --- | ---: |');
    for (const [name, count] of Object.entries(manifest.signatures).sort((a, b) => b[1] - a[1])) {
      const id = manifest.signatureExamples[name];
      const query = new URLSearchParams({
        date: id.slice(0, 10),
        hour: String(Number(id.slice(11, 13))),
        gender: id.split('/')[1],
        chapter: 'life',
      });
      lines.push(
        '| [' +
          name +
          '](https://openfate-ai.github.io/' +
          manifest.engine +
          '/#' +
          query +
          ') | ' +
          count.toLocaleString('en-US') +
          ' |',
      );
    }
    lines.push('');
  }
  return lines.join('\n');
}
module.exports = { catalog };
