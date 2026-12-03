import { calculateZiweiChart, inspectZiweiPalace, type PalaceRef } from '..';
async function example() {
  const c = await calculateZiweiChart({ datetime: '2000-08-16T04:00+08:00', gender: 'female' });
  const opposite: PalaceRef = inspectZiweiPalace(c, c.lifePalaceIndex).opposite;
  return opposite.branch;
}
void example;
