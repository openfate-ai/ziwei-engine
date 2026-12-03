'use strict';
require('../corpus/fixed-locale.cjs');
const { natal } = require('../src/chart.cjs');

// Preserve natal array indices so evidence in the public atlas resolves on a full SDK chart.
function inputChart(input) {
  const chart = natal(input);
  return {
    profile: chart.profile,
    lunar: chart.lunar,
    timing: { hourIndex: chart.timing.hourIndex },
    input: { gender: input.gender },
    fiveElementsClass: chart.fiveElementsClass,
    lifePalaceIndex: chart.lifePalaceIndex,
    bodyPalaceIndex: chart.bodyPalaceIndex,
    palaces: chart.palaces.map((p) => ({
      index: p.index,
      name: p.name,
      stem: p.stem,
      branch: p.branch,
      decadeAges: p.decadeAges,
      majorStars: p.majorStars,
      minorStars: p.minorStars,
      auxiliaryStars: p.auxiliaryStars,
    })),
  };
}
module.exports = { inputChart };
