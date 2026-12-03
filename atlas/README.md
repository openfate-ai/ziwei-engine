# 紫微格局圖鑑

《紫微斗數全書》卷一的四份格局表各收 6、27、8、8 條。本版保留這 49 個條目，另收 34 種星曜組合。按格名可以查宮位、地支、星曜、亮度和限運條件。命宮十四主星的每種實際組合另有筆數與代表盤。 這一版涵蓋 1900-01-31 至 2026-12-03，共 1,111,872 筆排盤樣本、127 份年度索引。[線上查圖鑑](https://openfate-ai.github.io/ziwei-engine/atlas/) · [下載索引](https://github.com/openfate-ai/ziwei-engine/releases/tag/patterns-v1.0.0) · [完整格局總表](CATALOG.md) · [機讀統計與代表盤](manifest.json)

## 從一張盤查起

```js
const engine = require('@openfate/ziwei-engine');
async function inspect() {
  const chart = await engine.calculateZiweiChart({ datetime: '2000-08-16T04:30:00+08:00', gender: 'female' });
  console.log(engine.detectZiweiPatterns(chart));
  console.dir(engine.explainZiweiPattern(chart, 'three-transformations'), { depth: null });
}
inspect();
```

`listZiweiPatterns()` 給出穩定 ID、名稱、分組及判準。傳給 `explainZiweiPattern` 的盤與取用證據的盤相同。例如 `/palaces/0/majorStars/0/name` 直接從 SDK 回傳的命盤根節點讀取。表中數字按排盤樣本計算，一張盤可以落入多個格局。

## 判準如何取捨

安星採本 SDK 公開的中州派設定。命宮三合取本位與相隔四宮、八宮的位置，四正再加對宮。「兩鄰分夾」要求兩顆星各在一側。「化祿」沿生年四化找到承載化祿的那顆星。本版按原條的用字編目，例如〈定貴局〉的「馬頭帶劍」和後世的午宮擎羊式各有 ID。原文只說「見前批註」或容許幾種讀法時，可以在規則中查本版採用的條件。[原書卷一](https://zh.wikisource.org/wiki/紫微斗數全書/卷一) · [判準表](../src/pattern-rules.cjs)

八條雜局用本命與限運另作判讀。本版將一宮有廟旺主星且四正見六吉之一稱作強宮，空宮或有陷曜且無廟旺主星稱作弱宮。大限順序依盤上十二個虛歲區間排列。「風雲際會」按每個大限內各虛歲的太歲地支定位流年命宮，再查本命祿馬。證據可列出首個符合的大限及相應流年。這些定義屬於本版的運算口徑。

「衣錦還鄉」先算四十歲後行墓庫大限，少年經歷由呼叫者傳入 `{youthSetback: true}` 或 `false`。「水上駕星」接受 `{yearOutcomes: [{age: 20, outcome: 'favorable'}, …]}`，至少三個連續虛歲才可判讀；其中兩種值為 `favorable`、`difficult`。年度庫只有出生樣本，因此這兩條各保留待補資料的狀態。古籍的格名用作對讀與索引，沒有把日後發生的事寫進出生樣本。

## 為什麼有格局是零筆？

〈定貧賤局〉的「財與囚仇」，注文把武曲和廉貞寫在同一處。本版取兩星同守命宮或同守身宮。看 1900 年 1 月 31 日子時女盤，武曲居寅守命，廉貞在戌守財帛。兩星都屬紫微星系，安星表把它們固定放在起點逆數的第四格與第八格。起點怎麼移，兩星始終相隔四宮。這說明此讀法在本版為什麼得零，也留下原條供其他讀法對照。[打開這張盤](https://openfate-ai.github.io/ziwei-engine/atlas/#rule=wealth-prison&id=1900-01-31T00%3A30%3A00%2B08%3A00%2Ffemale) · [查安星表](../vendor/iztro/lib/star/majorStar.js)

## 年度檔怎麼讀

每行 JSON 包含樣本 `id` 和成立的規則 `matches`。需要外部資料的規則另列在 `pending`。同一版目錄內其餘的 ID 均未成立。另存命宮主星組合 `signature`，空宮也有獨立分類。每個格局的 `matched`、`miss` 與 `pending` 三數相加等於全庫樣本數。零筆也公開。對全庫零成例且可由命盤判斷的格局，另在第一個年度尋找只差一項條件的對照盤；若有多項差距，記下最少差幾項。成例旁優先選同年時間最近的未成例，固定同一行運方向；沒有同年對照時可查看全庫的第一個未成例。

```sh
# 單一年度。將年份展開即可重建其他年份。
npm ci --ignore-scripts
node atlas/cache.cjs work/pattern-inputs 1900
node atlas/build.cjs years work/pattern-inputs work/pattern-index 1900
node atlas/replay.cjs years work/pattern-inputs work/pattern-index 1900

# 全部 127 年完成後，匯總並驗證。
node atlas/build.cjs assemble work/pattern-index
node atlas/build.cjs verify work/pattern-index
node atlas/replay.cjs examples work/pattern-index
```

`SHA256SUMS` 可用 `shasum -a 256 -c SHA256SUMS` 在下載目錄核對。程式採 MIT，發行索引採 CC BY 4.0。使用資料時請註明「OpenFate 紫微格局圖鑑，patterns-v1.0.0」，附上發行頁與授權連結，改寫的資料請說明變更。[資料授權](https://creativecommons.org/licenses/by/4.0/) · [程式授權](../LICENSE)
