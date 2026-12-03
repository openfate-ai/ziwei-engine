<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/hero-en-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/hero-en-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/hero-en-dark.webp">
  <img src="docs/figures/hero-en.webp" width="100%" alt="OpenFate Zi Wei Dou Shu Engine v0.2.0. Twelve palaces, 14 principal stars, 1.11 million charts.">
</picture>

<p align="center">
  <a href="https://github.com/openfate-ai/ziwei-engine/releases/latest"><img alt="release" src="https://img.shields.io/github/v/release/openfate-ai/ziwei-engine?style=flat-square&label=release&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="https://github.com/openfate-ai/ziwei-engine/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/openfate-ai/ziwei-engine/ci.yml?branch=main&style=flat-square&label=tests&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="LICENSE"><img alt="Code: MIT" src="https://img.shields.io/badge/code-MIT-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://creativecommons.org/licenses/by/4.0/"><img alt="Data: CC BY 4.0" src="https://img.shields.io/badge/data-CC%20BY%204.0-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://openfate-ai.github.io/ziwei-engine/"><img alt="Online reader" src="https://img.shields.io/badge/reader-online-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
</p>

<p align="center"><a href="README.md">繁體中文</a>　·　<a href="README.zh-Hans.md">简体中文</a>　·　<a href="README.en.md">English</a></p>

<p align="center"><em>Every placement rule, clock convention and reading rule is public: check it, change it, and rebuild the whole corpus.</em></p>

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/stats-en-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/stats-en-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/stats-en-dark.webp">
  <img src="docs/figures/stats-en.webp" width="100%" alt="1,111,872 chart samples, 14,454,336 reading chapters, 14 principal stars, 24 charts a day from 1900 to 2026.">
</picture>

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

## Dataset at a glance

| Edition | Samples | Reading chapters | Years | Sampling |
| :-- | --: | --: | :-- | :-- |
| **[v1.0.0](https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0)** | **1,111,872** | **14,454,336** | 1900–2026 | 12 hours a day × female, male |
| [2024 index](data/) | 8,784 | — | 2024 | 12 times a day × female, male |
| Change | ×126.6 | new | 1 year → 127 years | same per day |

## Changelog

| Date | Version | What changed |
| :-- | :-- | :-- |
| 2026‑12‑03 | SDK v0.2.0 | Thirteen Traditional Chinese chapters with rule branch and chart pointers; reproduce published chapters by corpus ID; online reader |
| 2026‑12‑03 | Corpus v1.0.0 | 1,111,872 charts and 14,454,336 chapters, 1900–2026, in 127 annual files |
| 2026‑12‑03 | SDK v0.1.2 | Bundles the original iztro 2.5.8 runtime and license; other dependencies from npm |
| 2026‑12‑03 | SDK v0.1.1 | Pinned translation dependency; every upstream iztro file can be verified |
| 2026‑12‑03 | SDK v0.1.0 | First release: twelve palaces, 14 principal stars, natal transformations and an 8,784-row 2024 index |

Full history: [Releases](https://github.com/openfate-ai/ziwei-engine/releases).

## Open-source scope

| In this repository | Stays on OpenFate.ai |
| :-- | :-- |
| Chart engine and reading rules (MIT) | Paid full reports |
| Corpus and original readings (CC BY 4.0) | AI chat and Q&A |
| Online reader and the twelve-palace lesson | Accounts, points and membership |
| Tests and corpus rebuild scripts | Other systems such as Bazi have their own repositories |

## Contributing

Issues and pull requests are welcome. When you report a discrepancy, include birth date, time and UTC offset, clock (civil or apparent solar), day boundary and leap-month setting, and the palace or star that differs. Run `npm ci` and `npm test` before opening a pull request. Details: [CONTRIBUTING.md](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md)

## About and contact

**Mission**　Every step of a Zi Wei reading should be traceable: which school places the stars, which clock, which rule produced this paragraph. So the algorithm, the rules and the whole corpus are public, for anyone to recompute, challenge or rewrite.

**Stack**　JavaScript (CommonJS with TypeScript declarations) · iztro 2.5.8 Zhongzhou placement · true-solar-time 4.0.2 equation of time · static reader on GitHub Pages · [OpenFate MCP](https://github.com/openfate-ai/openfate-mcp)

**Related**　[Bazi engine](https://github.com/openfate-ai/bazi-engine) · [Zi Wei engine](https://github.com/openfate-ai/ziwei-engine) · [Astrology engine](https://github.com/openfate-ai/astrology-engine) · [MCP](https://github.com/openfate-ai/openfate-mcp)

**Contact**　Questions and suggestions: open a [GitHub issue](https://github.com/openfate-ai/ziwei-engine/issues). To chart your own birth time, use [OpenFate](https://openfate.ai/en/ziwei-chart?utm_source=github&utm_medium=readme&utm_campaign=ziwei_engine).
