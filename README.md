# OpenFate 紫微斗數引擎

在 **1,111,872 筆紫微命盤樣本**裡，找一張盤，看它的命宮坐哪顆星。每張盤有 **13 章繁體中文解讀**，從十二宮讀到命身合參，全庫共 **14,454,336 章**。讀到空宮可以翻對宮，讀到生年四化可以查是哪顆星。

[線上讀一張盤](https://openfate-ai.github.io/ziwei-engine/#date=2000-08-16&hour=4&gender=female&chapter=life) · [下載 127 個年度成稿](https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0) · [十二宮讀盤課](docs/palaces.md) · [逐步對讀兩張盤](corpus/READ_A_CHART.md) · [判讀原始碼](src/readings.cjs) · [English](README.en.md)

<picture>
  <source media="(max-width: 670px)" srcset="docs/chart-small.webp">
  <img src="docs/chart.webp" width="100%" alt="2000 年 8 月 16 日女盤。04:00 寅時命宮在午，紫微坐命；06:00 卯時命宮在巳，天相坐命。">
</picture>

## 同一天，怎麼從紫微坐命變成天相坐命？

2000 年 8 月 16 日，女，採 UTC+8 民用時間。04:00 是寅時，農曆七月十七，命宮在午，身宮在戌。把出生時間改成 06:00，仍是同一個農曆日，命宮移到巳，坐守的主星也換成天相。

| 只改時間 | 命宮 | 命宮主星 | 對宮 |
| --- | --- | --- | --- |
| 04:00 寅時 | 午 | 紫微 | 遷移宮，子 |
| 06:00 卯時 | 巳 | 天相 | 遷移宮，亥 |

打開第一張的 `palaces[4]`，可以找到紫微，再沿著 `opposite` 讀遷移宮。四化也各附 JSON Pointer，可以從「化權」直接查到哪一宮、哪一顆星。[寅時原盤](examples/yin.json) · [卯時原盤](examples/mao.json) · [按步驟對讀](docs/method.md)

## 從一章解讀查回命盤

2000 年 8 月 16 日女盤，04:30 的命宮在午、坐紫微，06:30 移到巳、坐天相。打開兩張盤的命宮章，看看前者談誰能作決定，後者怎麼讀雙方的條件。展開「盤面依據」便能查到主星、地支與規則。[讀 04:30](https://openfate-ai.github.io/ziwei-engine/#date=2000-08-16&hour=4&gender=female&chapter=life) · [讀 06:30](https://openfate-ai.github.io/ziwei-engine/#date=2000-08-16&hour=6&gender=female&chapter=life)

資料涵蓋 **1900-01-31 至 2026-12-03**。每天取十二個時辰，各排女、男兩種傳統行運方向。每行 JSON 都存有 13 章全文、規則和盤面引用。你可以取用一章，也可以改寫公開規則後重製自己的版本。[下載與重製方法](corpus/) · [完整單盤範例](examples/reading.json)

逐章讀回年度壓縮檔，正文合計 **1,467,692,070 個字元**，含標點與空格。相同盤象可以用到同一段文字。每個年度的實際筆數、壓縮檔大小和 SHA-256 都能下載核對。[逐年清單](corpus/manifest.json) · [13 個主題的字數統計](corpus/reading-statistics.json)

## 在本機排一張盤

已有 Node.js 20 或更新版本，可以把 SDK 裝進自己的專案。

```sh
curl -fLO https://github.com/openfate-ai/ziwei-engine/releases/download/v0.2.0/openfate-ziwei-engine-0.2.0.tgz
npm install ./openfate-ziwei-engine-0.2.0.tgz
```

要查看下方範例與原始資料，可下載整個專案。

```sh
git clone https://github.com/openfate-ai/ziwei-engine.git
cd ziwei-engine
npm ci
npm run example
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
| --- | --- |
| 產生全盤 13 章，核對成稿與盤面 |  `readZiweiChart(chart)`，MCP 提供 `read_ziwei_chapter` |
| 十二宮的干支、主星、輔曜與大限歲數 | `calculateZiweiChart(input)` |
| 某宮的三方、對宮與生年四化 | `inspectZiweiPalace(chart, index)`，宮位索引為 0 至 11 |
| 批次重排同一組輸入 | `calculateZiweiCharts(inputs)`，每批 1 至 128 筆，依輸入順序回傳 |
| 在 AI 客戶端呼叫 | `calculate_ziwei_chart`、`inspect_ziwei_palace`。[MCP 安裝](https://github.com/openfate-ai/openfate-mcp#install) |

## 排盤採哪些約定？

公開版安星採 iztro 2.5.8 的中州派算法，生年四化採該套件的預設四化表，年界取春節。輸入為 **1900 年 1 月 31 日至 2099 年 12 月 31 日的公曆日期**，必須給出生鐘點與當時的 UTC 偏移。預設使用民用鐘面、23:00 換日，閏月分上下半月。

要看真太陽時，把 `clock` 設為 `apparent-solar` 並提供東經為正的 `longitude`。回傳值會列出均時差、校正秒數、採用的鐘面和最後安星的日期。不同門派可從這些設定逐項對照。[計算約定與邊界](docs/method.md) · [排盤程式](src/chart.cjs) · [第三方來源](NOTICE.md)

## 2024 年的精簡索引

2024 年有 366 天。每天從 00:30 到 22:30 取 12 個時刻，每個時刻各排女、男兩筆。壓縮檔存命身宮、命宮主星、四化位置和命宮大限。下載原始碼後可用 `npm run data` 重製全年。[下載 JSON Lines](data/2024.jsonl.gz) · [欄位與署名](data/README.md) · [筆數與 SHA-256](data/manifest.json)

程式碼採 [MIT](LICENSE)，OpenFate 的年度索引與原創命例資料採 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。勘誤時請附可公開的合成輸入、採用的時制，以及和你結果不同的宮位。[回報問題](https://github.com/openfate-ai/ziwei-engine/issues)
