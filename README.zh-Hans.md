<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/hero-zh-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/hero-zh-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/hero-zh-dark.webp">
  <img src="docs/figures/hero-zh.webp" width="100%" alt="OpenFate 紫微斗数引擎 v0.2.0。十二宫、十四主星、111 万张命盘库。">
</picture>

<p align="center">
  <a href="https://github.com/openfate-ai/ziwei-engine/releases/latest"><img alt="release" src="https://img.shields.io/github/v/release/openfate-ai/ziwei-engine?style=flat-square&label=release&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="https://github.com/openfate-ai/ziwei-engine/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/openfate-ai/ziwei-engine/ci.yml?branch=main&style=flat-square&label=tests&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="LICENSE"><img alt="Code: MIT" src="https://img.shields.io/badge/code-MIT-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://creativecommons.org/licenses/by/4.0/"><img alt="Data: CC BY 4.0" src="https://img.shields.io/badge/data-CC%20BY%204.0-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://openfate-ai.github.io/ziwei-engine/"><img alt="Online reader" src="https://img.shields.io/badge/reader-online-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
</p>

<p align="center"><a href="README.md">繁體中文</a>　·　<strong>简体中文</strong>　·　<a href="README.en.md">English</a></p>

<p align="center"><em>安星算法、时制与判读规则全部公开：可以查证，可以改写，也可以重算整个命盘库。</em></p>

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/stats-zh-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/stats-zh-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/stats-zh-dark.webp">
  <img src="docs/figures/stats-zh.webp" width="100%" alt="1,111,872 张命盘样本、14,454,336 章繁中解读、14 颗主星与生年四化、1900 至 2026 年每天 24 笔。">
</picture>

在 **1,111,872 笔紫微命盘样本**里，找一张盘，看它的命宫坐哪颗星。每张盘有 **13 章繁体中文解读**，从十二宫读到命身合参，全库共 **14,454,336 章**。读到空宫可以翻对宫，读到生年四化可以查是哪颗星。

[在线读一张盘](https://openfate-ai.github.io/ziwei-engine/#date=2000-08-16&hour=4&gender=female&chapter=life) · [下载 127 个年度成稿](https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0) · [十二宫读盘课](docs/palaces.md) · [判读原代码](src/readings.cjs) · [English](README.en.md)

<picture>
  <source media="(max-width: 670px)" srcset="docs/chart-small.webp">
  <img src="docs/chart.webp" width="100%" alt="2000 年 8 月 16 日女盘。04:00 寅时命宫在午，紫微坐命；06:00 卯时命宫在巳，天相坐命。">
</picture>

## 同一天，怎么从紫微坐命变成天相坐命？

2000 年 8 月 16 日，女，采 UTC+8 民用时间。04:00 是寅时，农历七月十七，命宫在午，身宫在戌。把出生时间改成 06:00，仍是同一个农历日，命宫移到巳，坐守的主星也换成天相。

| 只改时间 | 命宫 | 命宫主星 | 对宫 |
| --- | --- | --- | --- |
| 04:00 寅时 | 午 | 紫微 | 迁移宫，子 |
| 06:00 卯时 | 巳 | 天相 | 迁移宫，亥 |

打开第一张的 `palaces[4]`，可以找到紫微，再沿着 `opposite` 读迁移宫。四化也各附 JSON Pointer，可以从「化权」直接查到哪一宫、哪一颗星。[寅时原盘](examples/yin.json) · [卯时原盘](examples/mao.json) · [按步骤对读](docs/method.md)

## 从一章解读查回命盘

2000 年 8 月 16 日女盘，04:30 的命宫在午、坐紫微，06:30 移到巳、坐天相。打开两张盘的命宫章，看看前者谈谁能作决定，后者怎么读双方的条件。展开「盘面依据」便能查到主星、地支与规则。[读 04:30](https://openfate-ai.github.io/ziwei-engine/#date=2000-08-16&hour=4&gender=female&chapter=life) · [读 06:30](https://openfate-ai.github.io/ziwei-engine/#date=2000-08-16&hour=6&gender=female&chapter=life)

数据涵盖 **1900-01-31 至 2026-12-03**。每天取十二个时辰，各排女、男两种传统行运方向。每行 JSON 都存有 13 章全文、规则和盘面引用。你可以取用一章，也可以改写公开规则后重制自己的版本。[下载与重制方法](corpus/) · [完整单盘范例](examples/reading.json)

## 在本机排一张盘

已有 Node.js 20 或更新版本，可以把 SDK 装进自己的项目。

```sh
curl -fLO https://github.com/openfate-ai/ziwei-engine/releases/download/v0.2.0/openfate-ziwei-engine-0.2.0.tgz
npm install ./openfate-ziwei-engine-0.2.0.tgz
```

要查看下方范例与原始数据，可下载整个项目。

```sh
git clone https://github.com/openfate-ai/ziwei-engine.git
cd ziwei-engine
npm ci
npm run example
```

在项目根目录运行以下 JavaScript。安装独立套件后，把 `require('.')` 换成 `require('@openfate/ziwei-engine')`。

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

| 想查什么 | 入口 |
| --- | --- |
| 产生全盘 13 章，核对成稿与盘面 |  `readZiweiChart(chart)`，MCP 提供 `read_ziwei_chapter` |
| 十二宫的干支、主星、辅曜与大限岁数 | `calculateZiweiChart(input)` |
| 某宫的三方、对宫与生年四化 | `inspectZiweiPalace(chart, index)`，宫位索引为 0 至 11 |
| 批量重排同一组输入 | `calculateZiweiCharts(inputs)`，每批 1 至 128 笔，依输入顺序回传 |
| 在 AI 客户端调用 | `calculate_ziwei_chart`、`inspect_ziwei_palace`。[MCP 安装](https://github.com/openfate-ai/openfate-mcp#install) |

## 排盘采哪些约定？

公开版安星采 iztro 2.5.8 的中州派算法，生年四化采该套件的缺省四化表，年界取春节。输入为 **1900 年 1 月 31 日至 2099 年 12 月 31 日的公历日期**，必须给出生钟点与当时的 UTC 偏移。缺省使用民用钟面、23:00 换日，闰月分上下半月。

要看真太阳时，把 `clock` 设为 `apparent-solar` 并提供东经为正的 `longitude`。回传值会列出均时差、校正秒数、采用的钟面和最后安星的日期。不同门派可从这些设置逐项对照。[计算约定与边界](docs/method.md) · [排盘程序](src/chart.cjs) · [第三方来源](NOTICE.md)

## 2024 年的精简索引

2024 年有 366 天。每天从 00:30 到 22:30 取 12 个时刻，每个时刻各排女、男两笔。压缩档存命身宫、命宫主星、四化位置和命宫大限。下载原代码后可用 `npm run data` 重制全年。[下载 JSON Lines](data/2024.jsonl.gz) · [字段与署名](data/README.md) · [笔数与 SHA-256](data/manifest.json)

代码采 [MIT](LICENSE)，OpenFate 的年度索引与原创命例数据采 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。勘误时请附可公开的合成输入、采用的时制，以及和你结果不同的宫位。[回报问题](https://github.com/openfate-ai/ziwei-engine/issues)

## 数据集一览

| 版本 | 样本 | 繁中解读 | 年份 | 采样方式 |
| :-- | --: | --: | :-- | :-- |
| **[成稿版 v1.0.0](https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0)** | **1,111,872** | **14,454,336 章** | 1900–2026 | 每天 12 时辰 × 女、男 |
| [2024 精简索引](data/) | 8,784 | — | 2024 | 每天 12 时刻 × 女、男 |
| 变化 | ×126.6 倍 | 添加 | 1 年扩到 127 年 | 每天笔数相同 |

## 更新纪录

| 日期 | 版本 | 内容 |
| :-- | :-- | :-- |
| 2026‑12‑03 | SDK v0.2.0 | 13 章繁中解读，每章附规则分支与盘面引用；按命盘库 ID 重现已发布章节；在线阅读器 |
| 2026‑12‑03 | 命盘库 v1.0.0 | 1900–2026 年 1,111,872 张盘、14,454,336 章，按年分 127 份 |
| 2026‑12‑03 | SDK v0.1.2 | 内附 iztro 2.5.8 原始安星程序与授权，其余依赖改由 npm 安装 |
| 2026‑12‑03 | SDK v0.1.1 | 锁定翻译依赖，可逐档核对 iztro 上游文件 |
| 2026‑12‑03 | SDK v0.1.0 | 第一版：十二宫、十四主星、生年四化与 2024 年 8,784 笔索引 |

完整纪录见 [Releases](https://github.com/openfate-ai/ziwei-engine/releases)。

## 开源范围

| 在这个仓库 | 留在 OpenFate.ai |
| :-- | :-- |
| 排盘引擎与判读规则（MIT） | 付费完整报告 |
| 命盘库与原创解读（CC BY 4.0） | AI 对话与问答 |
| 在线阅读器与十二宫读盘课 | 帐号、点数与会员 |
| 测试与重制命盘库的脚本 | 八字等其他系统另有仓库 |

## 参与贡献

欢迎提 Issue 与 Pull Request。回报差异时请附出生日期时间与 UTC 偏移、时制（民用或真太阳时）、换日与闰月设置，以及和你结果不同的宫位或星曜。送出前请跑 `npm ci` 和 `npm test`。详见 [CONTRIBUTING.md](CONTRIBUTING.md) · [行为准则](CODE_OF_CONDUCT.md)

## 关于与联系

**理念**　紫微斗数的每一步都该查得到：用哪一派安星、哪个时制、哪条规则读出这一段。所以算法、规则和整个命盘库都公开，任何人都能重排、挑错、改写。

**技术组成**　JavaScript（CommonJS，附 TypeScript 声明）· iztro 2.5.8 中州派安星 · true-solar-time 4.0.2 均时差 · GitHub Pages 静态阅读器 · [OpenFate MCP](https://github.com/openfate-ai/openfate-mcp)

**相关仓库**　[八字引擎](https://github.com/openfate-ai/bazi-engine) · [紫微引擎](https://github.com/openfate-ai/ziwei-engine) · [占星引擎](https://github.com/openfate-ai/astrology-engine) · [MCP](https://github.com/openfate-ai/openfate-mcp)

**联系**　问题与建议请开 [GitHub Issue](https://github.com/openfate-ai/ziwei-engine/issues)。想排自己的盘，到 [OpenFate 在线排盘](https://openfate.ai/zh-hans/ziwei-chart?utm_source=github&utm_medium=readme&utm_campaign=ziwei_engine)。
