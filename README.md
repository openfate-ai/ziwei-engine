<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/hero-zh-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/hero-zh-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/hero-zh-dark.webp">
  <img src="docs/figures/hero-zh.webp" width="100%" alt="OpenFate 紫微斗數引擎 v0.3.0。十二宮、十四主星、111 萬張命盤庫。">
</picture>

<p align="center">
  <a href="https://github.com/openfate-ai/ziwei-engine/releases/latest"><img alt="release" src="https://img.shields.io/github/v/release/openfate-ai/ziwei-engine?style=flat-square&label=release&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="https://github.com/openfate-ai/ziwei-engine/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/openfate-ai/ziwei-engine/ci.yml?branch=main&style=flat-square&label=tests&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="LICENSE"><img alt="Code: MIT" src="https://img.shields.io/badge/code-MIT-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://creativecommons.org/licenses/by/4.0/"><img alt="Data: CC BY 4.0" src="https://img.shields.io/badge/data-CC%20BY%204.0-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://openfate-ai.github.io/ziwei-engine/"><img alt="Online reader" src="https://img.shields.io/badge/reader-online-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
</p>

<p align="center"><a href="https://openfate-ai.github.io/ziwei-engine/#date=2000-08-16&hour=4&gender=female&chapter=life"><strong>線上讀盤</strong></a>　·　<a href="docs/palaces.md">十二宮讀盤課</a>　·　<a href="https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0">下載命盤庫</a>　·　<a href="#pattern-atlas">83 條紫微格局</a>　·　<a href="#developer">開發手冊</a>　·　<a href="README.zh-Hans.md">简体中文</a>　·　<a href="README.en.md">English</a></p>

<p align="center"><em>安星算法、時制與判讀規則全部公開：可以查證，可以改寫，也可以重算整個命盤庫。</em></p>

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/stats-zh-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/stats-zh-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/stats-zh-dark.webp">
  <img src="docs/figures/stats-zh.webp" width="100%" alt="1,111,872 張命盤樣本、14,454,336 章繁中解讀、14 顆主星與生年四化、1900 至 2026 年每天 24 筆。">
</picture>

在 **1,111,872 張紫微命盤**裡，找一張盤，看它的命宮坐哪顆星。每張盤有 **13 章繁體中文解讀**，從十二宮讀到命身合參，全庫共 **14,454,336 章**。讀到空宮可以翻對宮，讀到生年四化可以查是哪顆星。想看自己的盤，到 [OpenFate 線上排盤][chart-zh] 輸入出生時間即可。

<p><a id="two-hours"></a>
<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/two-hours-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/two-hours-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/two-hours-dark.webp">
  <img src="docs/figures/two-hours.webp" width="100%" alt="《一個時辰之差》2000 年 8 月 16 日女盤。04:00 寅時命宮在午，紫微坐命，對宮遷移在子；06:00 卯時命宮在巳，天相坐命，對宮遷移在亥。">
</picture></p>

<details>
<summary><strong>同一天，怎麼從紫微坐命變成天相坐命？</strong>　展開說明</summary>

2000 年 8 月 16 日，女，採 UTC+8 民用時間。04:00 是寅時，農曆七月十七，命宮在午，身宮在戌。把出生時間改成 06:00，仍是同一個農曆日，命宮移到巳，坐守的主星也換成天相。

| 只改時間 | 命宮 | 命宮主星 | 對宮 |
| --- | --- | --- | --- |
| 04:00 寅時 | 午 | 紫微 | 遷移宮，子 |
| 06:00 卯時 | 巳 | 天相 | 遷移宮，亥 |

打開第一張的 `palaces[4]`，可以找到紫微，再沿著 `opposite` 讀遷移宮。四化也各附 JSON Pointer，可以從「化權」直接查到哪一宮、哪一顆星。[寅時原盤](examples/yin.json) · [卯時原盤](examples/mao.json) · [按步驟對讀](docs/method.md) · [逐步對讀兩張盤](corpus/READ_A_CHART.md)

</details>

<a id="pattern-atlas"></a>

## 83 條紫微格局

《紫微斗數全書》卷一的定富、定貴、定貧賤、定雜四份表共 49 條，另收 34 種常查星系。「科權祿拱」要看三顆化星是否都入命宮四正。選一條規則，就能看全庫有幾筆成立，打開相近時辰的對照盤，逐宮找出差在哪裡。「衣錦還鄉」和「水上駕星」各有一項需要本人補資料。

[打開圖鑑](https://openfate-ai.github.io/ziwei-engine/atlas/) · [下載年度判格索引](https://github.com/openfate-ai/ziwei-engine/releases/tag/patterns-v1.0.0) · [重算全庫](atlas/)

**三顆星仍在一起，為什麼君臣慶會不成立了？** 1900 年 5 月 8 日女盤，20:30 的紫微、左輔、右弼同守未宮，此時未宮是命宮。到 22:30，三顆星仍在未，未宮卻成了父母宮。照〈定貴局〉的同守命宮條件，兩張盤的答案就不同。[20:30 成例](https://openfate-ai.github.io/ziwei-engine/atlas/#rule=court-assembly&id=1900-05-08T20%3A30%3A00%2B08%3A00%2Ffemale) · [22:30 對照](https://openfate-ai.github.io/ziwei-engine/atlas/#rule=court-assembly&id=1900-05-08T22%3A30%3A00%2B08%3A00%2Ffemale)

<a id="contents"></a>

| 章節 | 讀什麼 |
| :-- | :-- |
| [**01　從一章查回命盤**](#readings) | 每章解讀都附規則與盤面引用 |
| [**02　開放命盤庫**](#archive) | 1900–2026 年 111 萬張盤，按年下載 |
| [**03　開發手冊**](#developer) | JavaScript SDK、批次排盤與 MCP |
| [**04　排盤約定**](#conventions) | 中州派安星、時制、換日與閏月 |
| [**05　更新紀錄**](#changelog) | 每個版本改了什麼 |
| [**06　開源範圍**](#scope) | 哪些在這個倉庫，哪些留在 OpenFate.ai |
| [**07　勘誤、貢獻與授權**](#credits) | 怎麼回報、怎麼改規則、怎麼引用 |
| [**08　關於與聯絡**](#about) | 理念、技術組成與相關倉庫 |

<a id="readings"></a>

## 01　從一章查回命盤

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/rule-trace-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/rule-trace-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/rule-trace-dark.webp">
  <img src="docs/figures/rule-trace.webp" width="100%" alt="《從一章查回命盤》命宮章的規則是 zw.life.seat.紫微，盤面引用 /palaces/4 為午宮紫微，對宮 /palaces/10 為子宮貪狼。">
</picture>

2000 年 8 月 16 日女盤，04:30 的命宮在午、坐紫微，06:30 移到巳、坐天相。打開兩張盤的命宮章，看看前者談誰能作決定，後者怎麼讀雙方的條件。展開「盤面依據」便能查到主星、地支與規則。[讀 04:30][r0430] · [讀 06:30][r0630] · [十二宮讀盤課](docs/palaces.md) · [判讀原始碼](src/readings.cjs)

<a id="archive"></a>

## 02　開放命盤庫

| 版本 | 樣本 | 繁中解讀 | 年份 | 取樣方式 |
| :-- | --: | --: | :-- | :-- |
| **[成稿版 v1.0.0][release]** | **1,111,872** | **14,454,336 章** | 1900–2026 | 每天 12 時辰 × 女、男 |
| [2024 精簡索引](data/) | 8,784 | — | 2024 | 每天 12 時刻 × 女、男 |
| 變化 | ×126.6 倍 | 新增 | 1 年擴到 127 年 | 每天筆數相同 |

資料涵蓋 **1900-01-31 至 2026-12-03**。每天取十二個時辰，各排女、男兩種傳統行運方向。每行 JSON 都存有 13 章全文、規則和盤面引用。你可以取用一章，也可以改寫公開規則後重製自己的版本。[下載 127 個年度成稿][release] · [下載與重製方法](corpus/) · [完整單盤範例](examples/reading.json)

逐章讀回年度壓縮檔，正文合計 **1,467,692,070 個字元**，含標點與空格。相同盤象可以用到同一段文字。每個年度的實際筆數、壓縮檔大小和 SHA-256 都能下載核對。[逐年清單](corpus/manifest.json) · [13 個主題的字數統計](corpus/reading-statistics.json)

<details>
<summary>2024 年的精簡索引</summary>

2024 年有 366 天。每天從 00:30 到 22:30 取 12 個時刻，每個時刻各排女、男兩筆。壓縮檔存命身宮、命宮主星、四化位置和命宮大限。下載原始碼後可用 `npm run data` 重製全年。[下載 JSON Lines](data/2024.jsonl.gz) · [欄位與署名](data/README.md) · [筆數與 SHA-256](data/manifest.json)

</details>

<a id="developer"></a>

## 03　開發手冊

已有 Node.js 20 或更新版本，可以把 SDK 裝進自己的專案。

```sh
curl -fLO https://github.com/openfate-ai/ziwei-engine/releases/download/v0.3.0/openfate-ziwei-engine-0.3.0.tgz
npm install ./openfate-ziwei-engine-0.3.0.tgz
```

在專案根目錄執行以下 JavaScript。安裝獨立套件後，把 `require('.')` 換成 `require('@openfate/ziwei-engine')`。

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

| 想查什麼 | 入口 |
| :-- | :-- |
| 產生全盤 13 章，核對成稿與盤面 | `readZiweiChart(chart)`，MCP 提供 `read_ziwei_chapter` |
| 十二宮的干支、主星、輔曜與大限歲數 | `calculateZiweiChart(input)` |
| 某宮的三方、對宮與生年四化 | `inspectZiweiPalace(chart, index)`，宮位索引為 0 至 11 |
| 批次重排同一組輸入 | `calculateZiweiCharts(inputs)`，每批 1 至 128 筆，依輸入順序回傳 |
| 按命盤庫 ID 重現一筆成稿 | `await readZiweiSample(id)` |
| 在 AI 客戶端呼叫 | `calculate_ziwei_chart`、`inspect_ziwei_palace`。[MCP 安裝](https://github.com/openfate-ai/openfate-mcp#install) |

<details>
<summary>下載整個專案，跑範例與原始資料</summary>

```sh
git clone https://github.com/openfate-ai/ziwei-engine.git
cd ziwei-engine
npm ci
npm run example
```

</details>

<a id="conventions"></a>

## 04　排盤約定

公開版安星採 iztro 2.5.8 的中州派算法，生年四化採該套件的預設四化表，年界取春節。輸入為 **1900 年 1 月 31 日至 2099 年 12 月 31 日的公曆日期**，必須給出生鐘點與當時的 UTC 偏移。預設使用民用鐘面、23:00 換日，閏月分上下半月。

要看真太陽時，把 `clock` 設為 `apparent-solar` 並提供東經為正的 `longitude`。回傳值會列出均時差、校正秒數、採用的鐘面和最後安星的日期。不同門派可從這些設定逐項對照。[計算約定與邊界](docs/method.md) · [排盤程式](src/chart.cjs) · [第三方來源](NOTICE.md)

<a id="changelog"></a>

## 05　更新紀錄

| 日期 | 版本 | 內容 |
| :-- | :-- | :-- |
| 2026‑12‑03 | SDK v0.3.0 | 83 條紫微格局 · [Atlas](https://openfate-ai.github.io/ziwei-engine/atlas/) |
| 2026‑12‑03 | SDK v0.2.0 | 13 章繁中解讀，每章附規則分支與盤面引用；按命盤庫 ID 重現已發布章節；線上閱讀器 |
| 2026‑12‑03 | 命盤庫 v1.0.0 | 1900–2026 年 1,111,872 張盤、14,454,336 章，按年分 127 份 |
| 2026‑12‑03 | SDK v0.1.2 | 內附 iztro 2.5.8 原始安星程式與授權，其餘依賴改由 npm 安裝 |
| 2026‑12‑03 | SDK v0.1.1 | 鎖定翻譯依賴，可逐檔核對 iztro 上游檔案 |
| 2026‑12‑03 | SDK v0.1.0 | 第一版：十二宮、十四主星、生年四化與 2024 年 8,784 筆索引 |

完整紀錄見 [Releases](https://github.com/openfate-ai/ziwei-engine/releases)。

<a id="scope"></a>

## 06　開源範圍

| 在這個倉庫 | 留在 OpenFate.ai |
| :-- | :-- |
| 排盤引擎與判讀規則（MIT） | 付費完整報告 |
| 命盤庫與原創解讀（CC BY 4.0） | AI 對話與問答 |
| 線上閱讀器與十二宮讀盤課 | 帳號、點數與會員 |
| 測試與重製命盤庫的腳本 | 八字、占星另有倉庫 |

<a id="credits"></a>

## 07　勘誤、貢獻與授權

歡迎提 Issue 與 Pull Request。勘誤時請附可公開的合成輸入、出生日期時間與 UTC 偏移、時制、換日與閏月設定，以及和你結果不同的宮位或星曜。送出前請跑 `npm ci` 和 `npm test`。[回報問題][issues] · [CONTRIBUTING.md](CONTRIBUTING.md) · [行為準則](CODE_OF_CONDUCT.md)

程式碼採 [MIT](LICENSE)，OpenFate 的命盤庫、年度索引與原創解讀採 [CC BY 4.0][cc]，可商用及改作。請署名 OpenFate、連回本版與授權，並標明改動。

> 資料來源：OpenFate《紫微斗數命盤庫》，[成稿版 v1.0.0][release]，採 [CC BY 4.0][cc] 授權。

<a id="about"></a>

## 08　關於與聯絡

**理念**　紫微斗數的每一步都該查得到：用哪一派安星、哪個時制、哪條規則讀出這一段。所以算法、規則和整個命盤庫都公開，任何人都能重排、挑錯、改寫。

**技術組成**　JavaScript（CommonJS，附 TypeScript 宣告）· iztro 2.5.8 中州派安星 · true-solar-time 4.0.2 均時差 · GitHub Pages 靜態閱讀器 · [OpenFate MCP][mcp]

**相關倉庫**　[八字引擎](https://github.com/openfate-ai/bazi-engine) · [紫微引擎](https://github.com/openfate-ai/ziwei-engine) · [占星引擎](https://github.com/openfate-ai/astrology-engine) · [MCP](https://github.com/openfate-ai/openfate-mcp)

**聯絡**　問題與建議請開 [GitHub Issue][issues]。想排自己的盤，到 [OpenFate 線上排盤][chart-zh]。

[回本頁目錄](#contents) · [線上讀盤][reader] · [简体中文](README.zh-Hans.md) · [English](README.en.md)

[reader]: https://openfate-ai.github.io/ziwei-engine/
[r0430]: https://openfate-ai.github.io/ziwei-engine/#date=2000-08-16&hour=4&gender=female&chapter=life
[r0630]: https://openfate-ai.github.io/ziwei-engine/#date=2000-08-16&hour=6&gender=female&chapter=life
[release]: https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0
[issues]: https://github.com/openfate-ai/ziwei-engine/issues
[cc]: https://creativecommons.org/licenses/by/4.0/
[mcp]: https://github.com/openfate-ai/openfate-mcp
[chart-zh]: https://openfate.ai/zh-hant/ziwei-chart?utm_source=github&utm_medium=readme&utm_campaign=ziwei_engine
[chart-en]: https://openfate.ai/en/ziwei-chart?utm_source=github&utm_medium=readme&utm_campaign=ziwei_engine
