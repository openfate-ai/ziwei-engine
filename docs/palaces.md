# 跟著一張盤讀十二宮

這張女盤取 2000 年 8 月 16 日 04:00（UTC+8，民用時）。先在圖上找到午，再沿著命宮的兩個三合宮與對宮，看紫微、廉貞與貪狼各站在哪裡。[可展開的完整命盤](../examples/yin.json) · [安星約定](method.md)

## 第一眼看哪裡？

命宮在午，坐紫微。命宮的兩個三合宮是戌與寅，分別是官祿與財帛。從午對面找到子，就是遷移宮，坐貪狼。程式裡從 `palaces[4]` 出發，讀 `trines` 會得到 8 和 0，讀 `opposite` 得到 10。這四個位置就是本例命宮的三方四正。

| 宮名 | 地支 | 主星 | 生年四化 | 對宮 | JSON Pointer |
| --- | --- | --- | --- | --- | --- |
| 命宮 | 午 | 紫微 | — | 遷移 | `/palaces/4` |
| 兄弟 | 巳 | 天機 | — | 僕役 | `/palaces/3` |
| 夫妻 | 辰 | 七殺 | — | 官祿 | `/palaces/2` |
| 子女 | 卯 | 太陽、天梁 | 太陽化祿 | 田宅 | `/palaces/1` |
| 財帛 | 寅 | 武曲、天相 | 武曲化權 | 福德 | `/palaces/0` |
| 疾厄 | 丑 | 天同、巨門 | 天同化忌 | 父母 | `/palaces/11` |
| 遷移 | 子 | 貪狼 | — | 命宮 | `/palaces/10` |
| 僕役 | 亥 | 太陰 | 太陰化科 | 兄弟 | `/palaces/9` |
| 官祿 | 戌 | 廉貞、天府 | — | 夫妻 | `/palaces/8` |
| 田宅 | 酉 | 空宮 | — | 子女 | `/palaces/7` |
| 福德 | 申 | 破軍 | — | 財帛 | `/palaces/6` |
| 父母 | 未 | 空宮 | — | 疾厄 | `/palaces/5` |

表內「空宮」指該宮沒有十四主星坐守。打開父母宮的 `minorStars` 與 `auxiliaryStars`，仍可查到其他星曜。宮位編號從寅宮 0 開始。換一張盤，命宮的編號也可能改變。

## 自己找一次武曲化權

先在 `transformations` 找到「權」。它記錄的星是武曲，宮位編號是 0。沿著 `/palaces/0/majorStars/0/transformation` 回查，可以在財帛宮找到同一個「權」。再把出生時間改成 06:00，命宮換到巳。用第二張盤的 `lifePalaceIndex` 找出新的兩個三合宮，最後再看對宮。[06:00 對照盤](../examples/mao.json)

## English reading key

At 04:00 the Life Palace is 午, index 4. Follow `trines` to the Career (8) and Wealth (0) palaces and `opposite` to Travel (10). The table lists each palace, its branch, principal stars, natal transformations, opposite palace and JSON Pointer. An empty principal-star list can coexist with other stars. In the second chart, start at the new Life Palace index and follow the same three references.
