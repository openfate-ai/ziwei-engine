# OpenFate Zi Wei Dou Shu

Read 1,111,872 synthetic Zi Wei chart samples, each with thirteen Traditional Chinese chapters on the twelve palaces and the Life and Body Palaces together. The 127 annual downloads contain **14,454,336 full chapters** from January 31, 1900 through December 3, 2026. Each chapter includes its rule and pointers to its chart evidence.

[Read a worked chart](https://openfate-ai.github.io/ziwei-engine/#date=2000-08-16&hour=4&gender=female&chapter=life) · [Download the annual files](https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0) · [Worked comparison in Chinese](corpus/READ_A_CHART.md) · [Reproduce the edition](corpus/) · [繁體中文](README.md)

<picture><source media="(max-width: 670px)" srcset="docs/chart-small.webp"><img width="100%" src="docs/chart.webp" alt="Two hours on August 16, 2000. At 04:00 the Life Palace is 午 with Zi Wei, at 06:00 it is 巳 with Tian Xiang."></picture>

## Two hours, two Life Palaces

At 04:00 on August 16, 2000 (female direction input, UTC+8 civil clock), the Life Palace is 午 and contains 紫微 (Zi Wei). At 06:00 it moves to 巳 and contains 天相 (Tian Xiang). In the first chart, palace 4 points across to 遷移 at 子. The second chart points across to 亥. Open either JSON file to follow the palace indices and star references. Star and palace names use Traditional Chinese. [04:00 chart](examples/yin.json) · [06:00 chart](examples/mao.json) · [Worked method](docs/method.md)

Call `readZiweiChart(chart)` on a public natal chart to reproduce its thirteen chapters. Each sampled hour has two traditional cycle-direction inputs, for 555,936 distinct instants. [Full example](examples/reading.json)

The published chapter bodies contain **1,467,692,070 Unicode code points**, including punctuation and whitespace. Similar placements can share text. [SHA-256 and counts by year](corpus/manifest.json) · [Text lengths by topic](corpus/reading-statistics.json)

## Run locally

Install the SDK into a Node.js 20 or newer project.

```sh
curl -fLO https://github.com/openfate-ai/ziwei-engine/releases/download/v0.2.0/openfate-ziwei-engine-0.2.0.tgz
npm install ./openfate-ziwei-engine-0.2.0.tgz
```

To run the examples with their original fixtures, clone the repository.

```sh
git clone https://github.com/openfate-ai/ziwei-engine.git
cd ziwei-engine
npm ci
npm run example
```

```js
const { calculateZiweiChart, inspectZiweiPalace } = require('.');
(async () => {
  const chart = await calculateZiweiChart({datetime:'2000-08-16T04:00:00+08:00', gender:'female'});
  console.log(inspectZiweiPalace(chart, chart.lifePalaceIndex));
})();
```

`calculateZiweiCharts(inputs)` accepts 1 to 128 inputs per batch and preserves order. Calls isolate iztro's mutable school and locale settings in a worker. The SDK returns plain JSON and includes TypeScript declarations. Use either `calculate_ziwei_chart` or `inspect_ziwei_palace` in the [OpenFate MCP server](https://github.com/openfate-ai/openfate-mcp#tools).

## Conventions and data

Use a Gregorian date in 1900-01-31 through 2099-12-31 and an explicit offset at birth. The public profile uses iztro 2.5.8's Zhongzhou star placement, the package's default transformation table and a Spring Festival year boundary. The defaults are the civil clock, a 23:00 day boundary and a split leap month. For apparent solar time supply longitude and `clock: 'apparent-solar'`. Inspect `timing` to see the effective local clock and placement date. [Method and sources](docs/method.md) · [Dependencies](NOTICE.md)

The 2024 index samples twelve hours per day and two sex inputs per slot. Each row records palace locations, principal stars in the Life Palace and the four transformations. Use `npm run data` to reproduce it, `npm test` for chart contracts and `npm run build` for the declaration and package checks. [Dataset and attribution](data/README.md) · [Manifest](data/manifest.json)

The code uses [MIT](LICENSE). OpenFate's synthetic chart data uses [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
