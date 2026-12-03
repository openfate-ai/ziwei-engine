# 參與貢獻 · Contributing

[繁體中文](#繁體中文) · [English](#english)

## 繁體中文

謝謝你願意幫忙。這個倉庫收三種貢獻：排盤差異、解讀規則修改、文件與範例。

### 1. 回報排盤差異

請開 [Issue](https://github.com/openfate-ai/ziwei-engine/issues)，附上能重現的資料：

- 出生日期、時間與 UTC 偏移
- 時制（`civil` 或 `apparent-solar`），用真太陽時請附經度
- 換日（例如 `zi-23`）與閏月設定
- 性別參數（決定行運方向）
- 你預期的宮位或星曜、引擎給的結果，以及依據（書名頁次或其他軟體與門派）

安星採 iztro 2.5.8 中州派。對其他門派的差異歡迎提出，請說明門派與出處；我們會在文件中列出差異，不一定改預設。

### 2. 修改解讀規則

規則在 [`src/readings.cjs`](src/readings.cjs)。改規則時請附兩個命例：一張應選到新規則，另一張應保留原本的解讀，測試放在 [`test/`](test)。

### 送出 Pull Request 前

```sh
npm ci
npm test
```

測試通過再送出。一個 Pull Request 只改一件事，說明裡寫清楚改了什麼、為什麼改。送出的程式碼採 [MIT](LICENSE)，資料與解讀採 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。請遵守 [行為準則](CODE_OF_CONDUCT.md)。

## English

Thanks for helping. This repository takes three kinds of contributions: calculation discrepancies, reading-rule changes, and docs or examples.

### 1. Report a calculation discrepancy

Open an [issue](https://github.com/openfate-ai/ziwei-engine/issues) with a reproducible input:

- Birth date, time and UTC offset
- Clock (`civil` or `apparent-solar`) and longitude when using solar time
- Day boundary (for example `zi-23`) and leap-month setting
- The sex input (it sets the direction of the decades)
- The palace or star you expected, the engine result, and your source (book and page, or another program and its school)

Placement follows iztro 2.5.8 (Zhongzhou school). Differences from other schools are welcome; name the school and source. We may document a difference rather than change the default.

### 2. Change a reading rule

Rules live in [`src/readings.cjs`](src/readings.cjs). Add two charts: one that selects the new rule and one that keeps its original reading. Put tests in [`test/`](test).

### Before you open a pull request

```sh
npm ci
npm test
```

Tests must pass. Keep one change per pull request and explain what changed and why. Code is released under [MIT](LICENSE); data and readings under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).
