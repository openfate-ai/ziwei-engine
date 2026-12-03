# 2024 紫微樣本索引 · Public chart index

[下載 8,784 筆 JSON Lines](2024.jsonl.gz) · [筆數與 SHA-256](manifest.json)

2024 年每天 00:30 至 22:30，每兩小時一次，固定 UTC+8 民用鐘面。每個時刻各排女、男兩筆。相同命盤結構可以重複出現。每行記錄出生 ID、命身宮地支、五行局、命宮主星、四化所在的星與地支，以及命宮大限歲數。完整十二宮可用出生 ID 重排。

```sh
npm ci
npm run data
gzip -dc data/2024.jsonl.gz | head -1
```

`life` and `body` contain branches. `transformations` contains [type, star, palace branch] triples in 祿、權、科、忌 order. `lifeDecade` gives the inclusive traditional age range. Sort order is civil date, hour, then female/male. The uncompressed SHA-256 identifies the canonical JSON Lines content across gzip implementations.

## Reuse

The synthetic index and OpenFate's original examples are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit OpenFate, link to this edition and the license, and identify any changes. The SDK, generator and original documentation are under [MIT](../LICENSE). Third-party software and reference measurements retain their own notices.

Attribution: OpenFate, *Zi Wei Dou Shu chart index*, edition 2024.1. [Source](https://github.com/openfate-ai/ziwei-engine/tree/v0.1.0/data).
