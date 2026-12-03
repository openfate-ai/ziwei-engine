'use strict';
const { facts, sample, profile } = require('../corpus/profile.cjs');
const { renderChapters } = require('../src/readings.cjs');
function lookup(date, slot) {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    date < profile.start ||
    date > profile.end ||
    !Number.isInteger(slot) ||
    slot < 0 ||
    slot > 23
  )
    throw new RangeError('請從資料範圍內選一個日期和時刻。');
  const { id, input } = sample(date, slot);
  const chart = facts(input);
  return { id, chart, chapters: renderChapters(chart) };
}
module.exports = { lookup, profile };
