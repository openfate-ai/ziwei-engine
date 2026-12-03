'use strict';
const { calculateZiweiCharts, inspectZiweiPalace } = require('..');
async function main() {
  const birth = { datetime: '2000-08-16T04:00:00+08:00', gender: 'female' };
  const [early, later] = await calculateZiweiCharts([
    birth,
    { ...birth, datetime: '2000-08-16T06:00:00+08:00' },
  ]);
  for (const chart of [early, later]) {
    const { palace, opposite } = inspectZiweiPalace(chart, chart.lifePalaceIndex);
    console.log(
      chart.timing.clockDateTime,
      palace.name,
      palace.branch,
      palace.majorStars.map((star) => star.name),
      '對宮',
      opposite.name,
      opposite.branch
    );
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
