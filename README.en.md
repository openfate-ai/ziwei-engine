# OpenFate Zi Wei Dou Shu

A local Node.js SDK for the twelve natal palaces, fourteen principal stars, four birth-year transformations and palace relationships. The public archive includes **8,784 reproducible synthetic records**. [繁體中文](README.md) · [Read all twelve palaces](docs/palaces.md) · [Annual index](data/README.md) · [MCP setup](https://github.com/openfate-ai/openfate-mcp#install)

<picture><source media="(max-width: 670px)" srcset="docs/chart-small.webp"><img width="100%" src="docs/chart.webp" alt="Two hours on August 16, 2000. At 04:00 the Life Palace is 午 with Zi Wei, at 06:00 it is 巳 with Tian Xiang."></picture>

## Two hours, two Life Palaces

At 04:00 on August 16, 2000 (female direction input, UTC+8 civil clock), the Life Palace is 午 and contains 紫微 (Zi Wei). At 06:00 it moves to 巳 and contains 天相 (Tian Xiang). In the first chart, palace 4 points across to 遷移 at 子. The second chart points across to 亥. Open either JSON file to follow the palace indices and star references. Star and palace names use Traditional Chinese. [04:00 chart](examples/yin.json) · [06:00 chart](examples/mao.json) · [Worked method](docs/method.md)

## Run locally

Install the SDK into a Node.js 20 or newer project.

```sh
curl -fLO https://github.com/openfate-ai/ziwei-engine/releases/download/v0.1.2/openfate-ziwei-engine-0.1.2.tgz
npm install ./openfate-ziwei-engine-0.1.2.tgz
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

Use a Gregorian date in 1901–2099 and an explicit offset at birth. The public profile uses iztro 2.5.8's Zhongzhou star placement, the package's default transformation table and a Spring Festival year boundary. The defaults are the civil clock, a 23:00 day boundary and a split leap month. For apparent solar time supply longitude and `clock: 'apparent-solar'`. Inspect `timing` to see the effective local clock and placement date. [Method and sources](docs/method.md) · [Dependencies](NOTICE.md)

The 2024 index samples twelve hours per day and two sex inputs per slot. Each row records palace locations, principal stars in the Life Palace and the four transformations. Use `npm run data` to reproduce it, `npm test` for chart contracts and `npm run build` for the declaration and package checks. [Dataset and attribution](data/README.md) · [Manifest](data/manifest.json)

The code uses [MIT](LICENSE). OpenFate's synthetic chart data uses [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
