'use strict';
const { explainZiweiPattern } = require('../src/patterns.cjs');
const status = { matched: '成立', miss: '未成立', 'needs-input': '待補資料' };
const el = (id) => document.getElementById(id);
function observations(chart, rule) {
  const youth = rule.id === 'return-in-glory',
    years = rule.id === 'water-stars';
  el('observations').hidden = !youth && !years;
  if (!youth && !years) return;
  const form = el('observedForm');
  form.reset();
  el('observations').open = false;
  el('youthInput').hidden = !youth;
  el('yearInput').hidden = !years;
  el('observedResult').textContent = '';
  form.onsubmit = (event) => {
    event.preventDefault();
    let options = {};
    if (youth && el('youth').value !== '') options.youthSetback = el('youth').value === 'yes';
    if (years) {
      const age = Number(el('firstAge').value);
      if (!Number.isInteger(age) || age < 1 || age > 148) {
        el('observedResult').textContent = '首年虛歲可填 1 至 148。';
        return;
      }
      options.yearOutcomes = ['yearOne', 'yearTwo', 'yearThree'].flatMap((id, i) =>
        el(id).value ? [{ age: age + i, outcome: el(id).value }] : [],
      );
    }
    const result = explainZiweiPattern(chart, rule.id, options),
      notes = [];
    if (result.checks.observedAges) notes.push('虛歲 ' + result.checks.observedAges.join('、'));
    if (result.checks.periods?.length)
      notes.push(
        result.checks.periods
          .map((p) => chart.palaces[p.index].branch + '宮大限，虛歲 ' + p.ages.join('–'))
          .join('、'),
      );
    el('observedResult').textContent =
      '帶入資料後' + status[result.status] + (notes.length ? '。' + notes.join('。') : '') + '。';
  };
}
module.exports = { observations };
