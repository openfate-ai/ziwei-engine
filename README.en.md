<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/hero-en-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/hero-en-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/hero-en-dark.webp">
  <img src="docs/figures/hero-en.webp" width="100%" alt="OpenFate Zi Wei Dou Shu Engine v0.3.0. Twelve palaces, 14 principal stars, 1.11 million charts.">
</picture>

<p align="center">
  <a href="https://github.com/openfate-ai/ziwei-engine/releases/latest"><img alt="release" src="https://img.shields.io/github/v/release/openfate-ai/ziwei-engine?style=flat-square&label=release&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="https://github.com/openfate-ai/ziwei-engine/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/openfate-ai/ziwei-engine/ci.yml?branch=main&style=flat-square&label=tests&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="LICENSE"><img alt="Code: MIT" src="https://img.shields.io/badge/code-MIT-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://creativecommons.org/licenses/by/4.0/"><img alt="Data: CC BY 4.0" src="https://img.shields.io/badge/data-CC%20BY%204.0-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://openfate-ai.github.io/ziwei-engine/"><img alt="Online reader" src="https://img.shields.io/badge/reader-online-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
</p>

<p align="center"><a href="https://openfate-ai.github.io/ziwei-engine/#date=2000-08-16&hour=4&gender=female&chapter=life"><strong>Read a chart</strong></a>　·　<a href="docs/palaces.md">Twelve-palace lesson</a>　·　<a href="https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0">Download the corpus</a>　·　<a href="#pattern-atlas">83 Zi Wei rules</a>　·　<a href="#developer">Developer guide</a>　·　<a href="README.md">繁體中文</a>　·　<a href="README.zh-Hans.md">简体中文</a></p>

<p align="center"><em>Every placement rule, clock convention and reading rule is public: check it, change it, and rebuild the whole corpus.</em></p>

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/stats-en-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/stats-en-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/stats-en-dark.webp">
  <img src="docs/figures/stats-en.webp" width="100%" alt="1,111,872 chart samples, 14,454,336 reading chapters, 14 principal stars, 24 charts a day from 1900 to 2026.">
</picture>

Read **1,111,872 synthetic Zi Wei charts**, each with **thirteen Traditional Chinese chapters** on the twelve palaces and the Life and Body Palaces together: **14,454,336 chapters** from January 31, 1900 through December 3, 2026. Each chapter includes its rule and pointers to its chart evidence. To chart your own birth time, use [OpenFate][chart-en].

<p><a id="two-hours"></a>
<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/two-hours-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/two-hours-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/two-hours-dark.webp">
  <img src="docs/figures/two-hours.webp" width="100%" alt="One Hour Apart. August 16, 2000, female. At 04:00 the Life Palace is 午 with 紫微 (Zi Wei); at 06:00 it is 巳 with 天相 (Tian Xiang).">
</picture></p>

<details>
<summary><strong>Two hours, two Life Palaces</strong>　Read the explanation</summary>

At 04:00 on August 16, 2000 (female direction input, UTC+8 civil clock), the Life Palace is 午 and contains 紫微 (Zi Wei). At 06:00 it moves to 巳 and contains 天相 (Tian Xiang). In the first chart, palace 4 points across to 遷移 at 子. The second chart points across to 亥. Star and palace names use Traditional Chinese. [04:00 chart](examples/yin.json) · [06:00 chart](examples/mao.json) · [Worked method](docs/method.md) · [Worked comparison in Chinese](corpus/READ_A_CHART.md)

</details>

<a id="pattern-atlas"></a>

## 83 Zi Wei rules

The four pattern lists in volume one of *Zi Wei Dou Shu Quan Shu* contain 49 entries. This atlas evaluates those entries and 34 additional star configurations. Pick a rule to see which palaces must meet, which star must be present and how many sampled charts satisfy the published conditions. Two entries require personal history.

[Explore the atlas](https://openfate-ai.github.io/ziwei-engine/atlas/) · [Download the annual pattern indexes](https://github.com/openfate-ai/ziwei-engine/releases/tag/patterns-v1.0.0) · [Reproduce the counts](atlas/)

**The same three stars stay together. Why does the rule stop matching?** At 20:30 on 8 May 1900, Zi Wei, Zuo Fu and You Bi share the Life Palace in Wei. At 22:30 the trio still occupies Wei, but Wei is now the Parents Palace. The classical Court Assembly entry requires the Life Palace. [20:30 match](https://openfate-ai.github.io/ziwei-engine/atlas/#rule=court-assembly&id=1900-05-08T20%3A30%3A00%2B08%3A00%2Ffemale) · [22:30 comparison](https://openfate-ai.github.io/ziwei-engine/atlas/#rule=court-assembly&id=1900-05-08T22%3A30%3A00%2B08%3A00%2Ffemale)

<a id="contents"></a>

| Section | What you will find |
| :-- | :-- |
| [**01　From a chapter back to the chart**](#readings) | Every chapter carries its rule and chart pointers |
| [**02　Open corpus**](#archive) | 1.11M charts, 1900–2026, by year |
| [**03　Developer guide**](#developer) | JavaScript SDK, batches and MCP |
| [**04　Conventions**](#conventions) | Zhongzhou placement, clocks, day boundary, leap months |
| [**05　Changelog**](#changelog) | What each release changed |
| [**06　Open-source scope**](#scope) | What lives here and what stays on OpenFate.ai |
| [**07　Corrections, contributing and licensing**](#credits) | How to report, change rules and cite |
| [**08　About and contact**](#about) | Mission, stack and related repositories |

<a id="readings"></a>

## 01　From a chapter back to the chart

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/rule-trace-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/rule-trace-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/rule-trace-dark.webp">
  <img src="docs/figures/rule-trace.webp" width="100%" alt="Rule trace. The Life Palace chapter uses rule zw.life.seat.紫微 and points to /palaces/4 (午, 紫微) and its opposite /palaces/10 (子, 貪狼).">
</picture>

Call `readZiweiChart(chart)` on a public natal chart to reproduce its thirteen chapters. Each chapter names its rule branch and lists JSON Pointers into the chart, so a paragraph can be traced to the palace and star it read. [Read 04:30][r0430] · [Read 06:30][r0630] · [Full example](examples/reading.json) · [Reading rules](src/readings.cjs)

<a id="archive"></a>

## 02　Open corpus

| Edition | Samples | Reading chapters | Years | Sampling |
| :-- | --: | --: | :-- | :-- |
| **[v1.0.0][release]** | **1,111,872** | **14,454,336** | 1900–2026 | 12 hours a day × female, male |
| [2024 index](data/) | 8,784 | — | 2024 | 12 times a day × female, male |
| Change | ×126.6 | new | 1 year → 127 years | same per day |

Each sampled hour has two traditional cycle-direction inputs, for 555,936 distinct instants. Every JSON line stores the 13 full chapters, their rules and chart pointers. [Download the 127 annual files][release] · [Reproduce the edition](corpus/)

The published chapter bodies contain **1,467,692,070 Unicode code points**, including punctuation and whitespace. Similar placements can share text. [SHA-256 and counts by year](corpus/manifest.json) · [Text lengths by topic](corpus/reading-statistics.json)

<details>
<summary>The 2024 index</summary>

The 2024 index samples twelve hours per day and two sex inputs per slot. Each row records palace locations, principal stars in the Life Palace and the four transformations. Use `npm run data` to reproduce it. [Dataset and attribution](data/README.md) · [Manifest](data/manifest.json)

</details>

<a id="developer"></a>

## 03　Developer guide

Install the SDK into a Node.js 20 or newer project.

```sh
curl -fLO https://github.com/openfate-ai/ziwei-engine/releases/download/v0.3.0/openfate-ziwei-engine-0.3.0.tgz
npm install ./openfate-ziwei-engine-0.3.0.tgz
```

Run this from the repository root. After installing the package, replace `require('.')` with `require('@openfate/ziwei-engine')`.

```js
const { calculateZiweiChart, inspectZiweiPalace } = require('.');
(async () => {
  const chart = await calculateZiweiChart({
    datetime: '2000-08-16T04:00:00+08:00', gender: 'female',
    clock: 'civil', dayBoundary: 'zi-23', leapMonth: 'split-halves'
  });
  const life = inspectZiweiPalace(chart, chart.lifePalaceIndex);
  console.log(life.palace.name, life.palace.branch, life.opposite.branch);
  console.log(chart.transformations);
})();
```

| If you want to… | Call |
| :-- | :-- |
| Generate all 13 chapters and check them against the chart | `readZiweiChart(chart)`; MCP: `read_ziwei_chapter` |
| Get stems, branches, stars and decade ages for 12 palaces | `calculateZiweiChart(input)` |
| Inspect a palace with its trines, opposite and transformations | `inspectZiweiPalace(chart, index)` (index 0–11) |
| Recalculate a batch | `calculateZiweiCharts(inputs)`, 1–128 per batch, order preserved |
| Reproduce a published chapter by corpus ID | `await readZiweiSample(id)` |
| Call it from an AI client | `calculate_ziwei_chart`, `inspect_ziwei_palace`. [MCP install](https://github.com/openfate-ai/openfate-mcp#install) |

Calls isolate iztro's mutable school and locale settings in a worker. The SDK returns plain JSON and includes TypeScript declarations.

<details>
<summary>Clone the repository and run the examples</summary>

```sh
git clone https://github.com/openfate-ai/ziwei-engine.git
cd ziwei-engine
npm ci
npm run example
```

</details>

<a id="conventions"></a>

## 04　Conventions

Use a Gregorian date in 1900-01-31 through 2099-12-31 and an explicit offset at birth. The public profile uses iztro 2.5.8's Zhongzhou star placement, the package's default transformation table and a Spring Festival year boundary. The defaults are the civil clock, a 23:00 day boundary and a split leap month. For apparent solar time supply longitude and `clock: 'apparent-solar'`. Inspect `timing` to see the effective local clock and placement date. [Method and sources](docs/method.md) · [Dependencies](NOTICE.md)

<a id="changelog"></a>

## 05　Changelog

| Date | Version | What changed |
| :-- | :-- | :-- |
| 2026‑12‑03 | SDK v0.3.0 | 83 Zi Wei rules · [Atlas](https://openfate-ai.github.io/ziwei-engine/atlas/) |
| 2026‑12‑03 | SDK v0.2.0 | Thirteen Traditional Chinese chapters with rule branch and chart pointers; reproduce published chapters by corpus ID; online reader |
| 2026‑12‑03 | Corpus v1.0.0 | 1,111,872 charts and 14,454,336 chapters, 1900–2026, in 127 annual files |
| 2026‑12‑03 | SDK v0.1.2 | Bundles the original iztro 2.5.8 runtime and license; other dependencies from npm |
| 2026‑12‑03 | SDK v0.1.1 | Pinned translation dependency; every upstream iztro file can be verified |
| 2026‑12‑03 | SDK v0.1.0 | First release: twelve palaces, 14 principal stars, natal transformations and an 8,784-row 2024 index |

Full history: [Releases](https://github.com/openfate-ai/ziwei-engine/releases).

<a id="scope"></a>

## 06　Open-source scope

| In this repository | Stays on OpenFate.ai |
| :-- | :-- |
| Chart engine and reading rules (MIT) | Paid full reports |
| Corpus and original readings (CC BY 4.0) | AI chat and Q&A |
| Online reader and the twelve-palace lesson | Accounts, points and membership |
| Tests and corpus rebuild scripts | Bazi and astrology live in their own repositories |

<a id="credits"></a>

## 07　Corrections, contributing and licensing

Issues and pull requests are welcome. For a discrepancy, include a synthetic input you can share, the birth date, time and UTC offset, clock, day boundary and leap-month setting, and the palace or star that differs. Run `npm ci` and `npm test` before opening a pull request. [Report an issue][issues] · [CONTRIBUTING.md](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md)

The code uses [MIT](LICENSE). OpenFate's corpus, annual index and original readings use [CC BY 4.0][cc], which permits commercial reuse and adaptation. Credit OpenFate, link to the source and license, and identify any changes.

<a id="about"></a>

## 08　About and contact

**Mission**　Every step of a Zi Wei reading should be traceable: which school places the stars, which clock, which rule produced this paragraph. So the algorithm, the rules and the whole corpus are public, for anyone to recompute, challenge or rewrite.

**Stack**　JavaScript (CommonJS with TypeScript declarations) · iztro 2.5.8 Zhongzhou placement · true-solar-time 4.0.2 equation of time · static reader on GitHub Pages · [OpenFate MCP][mcp]

**Related**　[Bazi engine](https://github.com/openfate-ai/bazi-engine) · [Zi Wei engine](https://github.com/openfate-ai/ziwei-engine) · [Astrology engine](https://github.com/openfate-ai/astrology-engine) · [MCP](https://github.com/openfate-ai/openfate-mcp)

**Contact**　Questions and suggestions: open a [GitHub issue][issues]. To chart your own birth time, use [OpenFate][chart-en].

[Back to contents](#contents) · [Read a chart][reader] · [繁體中文](README.md) · [简体中文](README.zh-Hans.md)

[reader]: https://openfate-ai.github.io/ziwei-engine/
[r0430]: https://openfate-ai.github.io/ziwei-engine/#date=2000-08-16&hour=4&gender=female&chapter=life
[r0630]: https://openfate-ai.github.io/ziwei-engine/#date=2000-08-16&hour=6&gender=female&chapter=life
[release]: https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0
[issues]: https://github.com/openfate-ai/ziwei-engine/issues
[cc]: https://creativecommons.org/licenses/by/4.0/
[mcp]: https://github.com/openfate-ai/openfate-mcp
[chart-zh]: https://openfate.ai/zh-hant/ziwei-chart?utm_source=github&utm_medium=readme&utm_campaign=ziwei_engine
[chart-en]: https://openfate.ai/en/ziwei-chart?utm_source=github&utm_medium=readme&utm_campaign=ziwei_engine
