'use strict';

const { profile, sample } = require('./profile.cjs');
function* grid(year) {
  if (
    !Number.isInteger(year) ||
    year < Number(profile.start.slice(0, 4)) ||
    year > Number(profile.end.slice(0, 4))
  )
    throw new RangeError('Year outside this edition.');
  const start = [profile.start, year + '-01-01'].sort()[1];
  const end = [profile.end, year + '-12-31'].sort()[0];
  for (let t = Date.parse(start + 'T00:00Z'); t <= Date.parse(end + 'T00:00Z'); t += 86400000) {
    const date = new Date(t).toISOString().slice(0, 10);
    for (let slot = 0; slot < 24; slot++) yield sample(date, slot);
  }
}
module.exports = { grid };
