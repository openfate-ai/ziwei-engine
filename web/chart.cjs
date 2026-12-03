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
function adjacent(id) {
  const step = profile.slug === 'ziwei' ? 2 : 1;
  const start = Date.parse(id.slice(0, 13) + ':30:00Z');
  const last = Date.parse(profile.end + 'T' + (24 - step) + ':30:00Z');
  const next = new Date(start + (start === last ? -step : step) * 3600000);
  const slot = next.getUTCHours() + (id.endsWith('/male') ? 1 : 0);
  return lookup(next.toISOString().slice(0, 10), slot);
}
module.exports = { lookup, profile, adjacent };
