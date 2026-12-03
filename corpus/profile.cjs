'use strict';
const { readingFacts } = require('../src/reading-facts.cjs');
const { profile, sample } = require('../src/edition.cjs');
function facts(input) {
  return readingFacts(require('../src/chart.cjs').natal(input));
}
module.exports = { profile, sample, facts };
