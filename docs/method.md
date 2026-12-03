# 從農曆月與時辰找到命宮 · Reading the Life Palace

以 2000-08-16 04:00、UTC+8、女盤為例。從寅宮起正月，順數至七月是申。申起子時，逆數到寅時，命宮在午。從申順數到寅時，身宮在戌。換成卯時，命宮再退一宮到巳，身宮向前一宮到亥。這個例子可直接回到[寅時資料](../examples/yin.json)或[卯時資料](../examples/mao.json)。[安星法與排盤](https://docs.iztro.com/)

For the worked chart, count the lunar months forward from 寅 to 申, then count the birth hour backward for the Life Palace and forward for the Body Palace. The test independently repeats this count across all twelve hours. The four birth-year transformations reference a star in the output array. Follow a pointer such as `/palaces/0/majorStars/0/transformation` from the root of the chart. Palace indices start at 寅. 三方四正 includes the selected palace, the two trines (four and eight positions ahead) and the opposite palace (six ahead). Decade ages are traditional nominal ages.

| Setting | Public contract |
| --- | --- |
| `datetime` | Gregorian civil clock, explicit signed UTC offset or Z, from 1900-01-31 through 2099-12-31. Provide the offset actually in force at birth, including DST. The SDK accepts a known instant and local wall clock. |
| `clock` | `civil` uses the supplied wall clock. `apparent-solar` uses UTC plus four minutes per degree of east longitude plus the Meeus equation of time. The correction is rounded to the nearest second before selecting the hour. |
| `dayBoundary` | At 23:xx, `zi-23` advances the placement date once. `midnight` keeps the date. Both map the late Zi hour to 子. |
| `leapMonth` | `split-halves` follows iztro's split leap-month convention. `same-month` counts the whole intercalary month under its named month. |
| `gender` | `female` or `male` selects the input used by the traditional direction rule. |
| Profile | `openfate-ziwei-natal/1`. Uses Zhongzhou placement and upstream iztro's default birth-year transformation table. Birth-year transformations here describe natal positions. |

**自己試一題。** 保留同一時刻，把 2024-02-09T23:00:00+08:00 的 `dayBoundary` 從 `midnight` 改為 `zi-23`。先猜農曆年會不會換，再看 `timing.placementDate` 和 `lunar`。[換日、閏月與十二時辰的回歸命例](../test/chart.test.cjs) · [iztro 官方文件](https://docs.iztro.com/) · [真太陽時套件](https://github.com/openfate-ai/true-solar-time)
