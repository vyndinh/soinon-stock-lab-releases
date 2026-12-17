# Stock summary, chart and trades

[User guide](README.md) · [Glossary](stock-terms.md)

Select a symbol on Board and press `F2`, or open a result in [Find](find.md). Prices on the stock page are in thousands of đồng.

## Check the grade

On Summary, 43.00 and 0.0% mean the last price is unchanged from the previous close. The B+ grade answers a different question about the evidence available for this stock. It is possible to have a high grade and a flat or falling price.

Use `Tab` to move from Summary to Technicals. Select a factor with `↑/↓` and use `e` to inspect the evidence behind the grade. Check the underlying readings before saving a decision.

**Read the panels separately.** FPT at 43.00 is above the sample cost of 42.00 and below the six-month high of 47.15. The holding has a stop at 41.00. **Flow and strength** shows coverage of ten sessions. Three buying days can coexist with zero net flow if selling offsets them. The 20-session comparison is against the VN-Index. Check upcoming events and existing notes before adding a new decision.

![Stock summary with grade and available actions](images/stock/stock-summary.png)

**How did the score reach +3?** The header quote is 43.00 while the daily factor table uses the 13 November close of 46.80. These are separate sample inputs. Read the date and price basis of each panel. Do not substitute the header quote in the daily calculation.

| Evidence | Score |
| --- | ---: |
| Close above MA20 and MA50 | +2 |
| MA20 above MA50 | +1 |
| RSI14 at 59.39, in the displayed positive band | +1 |
| Negative MACD histogram | −1 |
| Average volume and neutral foreign flow | 0 |
| **Total** | **+3** |

![Technical factors for the selected stock](images/stock/stock-technicals.png)

**Test one change.** The selected factor compares 46.80 with MA20 at 46.67. At equality the factor becomes neutral. Holding the others fixed takes the sum from +3 to +2. The grade history shows past calculations. It cannot predict the next grade.

![Evidence explaining the stock grade](images/stock/stock-why-grade.png)

## Inspect the chart

Start with the word DAILY. Each candle covers one trading day. Its body connects the opening and closing prices. The thin line shows the high and low. MA20 is the average closing price across 20 sessions. Changing the interval changes what each candle covers.

On Chart, use `+` or `-` to zoom and `←/→` to inspect a day. With the crosshair active, use `↑/↓` to change price and `m` to measure. Check the interval before comparing two moves.

![Price chart with overlays](images/stock/stock-chart.png)

On 9 June, **O/H/L/C** reads 42.00 open, 44.00 high, 40.00 low and 43.00 close. Volume 1K means 1,000 shares. **On this day** uses what was available then and lacks enough bars for RSI14. **Since then** measures later moves. Keep those later observations out of a decision you are trying to recreate.

![Crosshair on a selected day and price](images/stock/stock-chart-crosshair.png)

Here each candle covers 15 minutes on 16 September. The visible price range is 42.77–44.68. A 20-bar average on this screen covers 20 intraday bars. Switch to daily bars before comparing it with the 20-session average on Technicals.

![Intraday candles on a shorter interval](images/stock/stock-chart-intraday.png)

**Against VN-Index** uses the same 18 sessions for both lines. FPT gained 5.1% and the index gained 1.7%. The 3.4 percentage point difference measures relative performance. The lower pane changes what you compare without changing the stock above.

![Stock chart with a comparison pane below it](images/stock/stock-chart-lower-pane.png)

For an existing plan, `p` opens the stop or target editor. Check which level you are moving before pressing `Enter` to save. Use `Esc` to leave the editor.

**Check the preview before saving.** At 42.65 one tick is 0.05. The stop is only about 0.8% from the last price, against a displayed usual move of 4.7%. The 8.5× ratio compares distances. It says nothing about the likelihood of reaching the target. Press `t` to verify which level is selected. `Esc` keeps the old level.

![Stop editor with tick and percentage controls](images/stock/stock-chart-move-stop.png)

## Compare quotes with completed trades

In this Book example, the highest buyer offers 42.95 (the **bid**, giá mua). The lowest seller wants 43.10 (the **ask**, giá bán). The difference, called the **spread**, is 150 ₫ per share. The last trade was at 43.00. You may have to pay more than that to buy now.

Only 80 shares are offered at 43.10. A larger buy can reach more expensive offers. Use Trades to see completed transactions and press `f` there to show large trades only.

![Bid and ask levels in the order book](images/stock/stock-book.png)

**Check feed coverage first.** The day totals 23,760 shares, but this feed contains only the last 47.4%. Within that part, 2,820 shares traded as buyers took offers, 5,040 as sellers hit bids and 3,400 at the closing auction with no side. **Latest** lists individual trades. **Where the volume traded** groups them by price. Avoid projecting that partial breakdown onto the entire day.

![Trade list with large-print filter](images/stock/stock-trades.png)

## Chart tools

### Measuring swings (`Measure`)
Anchor one date and move across any swing to read **sessions elapsed**, **% return**, **highest/lowest close**, **up-day count**, and **`SAME DAYS` performance against VN-Index** (`+17.0%` vs index `+0.8%` = `16.2 points better`) — without saving clutter:

![Stock Chart Measure tool comparing 8 sessions from Fri 23 Oct to Wed 4 Nov against VN-Index](images/stock-chart-measure.png)

### Personal price levels (`Your levels`)
Mark up to **8 personal lines per stock** (snapped to valid exchange ticks) with short notes like `"gap from 04 Nov"` or `"top of the range"`. Saved levels persist on both daily and intraday charts, show up in Summary, can prefill price alerts directly, and act as quick snap points when moving stops. On daily charts (`YOUR LEVELS`), newly saved levels also derive **`±1%` zone level touches** checked against their stored original close (`saved close unverified` appears on legacy levels saved without a baseline close; `price basis changed` / unresolved rewrite appears if later provider fetches altered historical closes—see [Warning & status recovery](records.md#warning--status-recovery-message--meaning--limitation--next-step) to know when to inspect vs refresh):

Here `43.80` is a new FPT level awaiting `Enter`. The four returns (three turned back, one crossed) belong to the saved `43.20` line. From the price field, `n` saves the level and opens an alert draft for separate confirmation.

![FPT level editor with an unsaved 43.80 line above the saved 43.20 level and its four returns](images/stock-chart-your-level.png)

## Backtest preview

**Purpose:** Compare four fixed strategies (`MA cross 20/50`, `Bollinger reversion`, `20-day breakout`, and `RSI under 30, exit over 70`) on this stock's saved daily bars from the exact same post-warmup start beside **Holding** and your open paper position (`YOUR OWN TRADE`) — fetching nothing and saving no clutter. *(Columns match [Lab → Backtest Compare](lab.md#2-backtest-would-a-rule-have-worked); see [Backtesting theory](backtesting.md).)*

In the moving-average row, **VS holding** shows +0.4 points even though the rule lost money. It lost less than holding. **Worst drop** measures the fall from an earlier peak. **Band-deferred** counts delays at trading limits. With only one trade, the comparison lacks the sample needed to judge the rule.

![Stock Backtest tab showing 4-rule comparison table against Buy-and-Hold and open paper position](images/stock-backtest.png)

In the synthetic **`FPT`** example above (`Fri 01 May to Tue 27 Oct`), `MA cross 20/50` lost `-2.4%` (`+0.4 pts` vs Holding `-2.7%`, with a smaller `-5.5%` worst drop), while `RSI under 30, exit over 70` lost `-3.8%` (`-1.1 pts`) and the other two rules stayed flat in cash (`0` trades). **`YOUR OWN TRADE`** shows an active `100 FPT` holding entered `Tue 01 Sep` at `42.00` (`+24.7% at saved close, before exit costs`) overlapping `21` of the rule's `57` held sessions — too few trades (`<= 2`, vs `30` minimum) to prefer a mechanical signal over holding.

---

## Daily prices (`:history CODE`)

**Purpose:** Browse every saved daily OHLCV bar on your computer (`newest first`), verify trading-window performance since your first buy, and spot annotated event days quickly.

**Read across one date.** On 13 November GEX opened at 28.20 and reached 28.35. Continue across to the low, close and volume. Check whether prices were adjusted for a corporate action before comparing with a fill. **Since first buy** measures from your own history. Press `w` to inspect the full saved period.

![Daily prices screen showing daily OHLCV table, summary stats, and trading notes column](images/stock-daily-prices.png)

**What each section shows (illustrative `GEX` synthetic screen):**
- **Period summary (`SINCE FIRST BUY`):** Tracks sessions elapsed (`20 sessions`), later entries, and `%` gain from average cost (`w` switches to the whole saved window).
- **Columns & `NOTES`:** Shows `DATE`, `OPEN`, `HIGH`, `LOW`, `CLOSE`, `CHANGE`, `VOLUME`, plus automatic annotations in **`NOTES`** (`1.6×` / `2.1×` usual volume, highest close since buy, or stop moves like `you moved the stop 26.00 -> 26.80`; press `n` to filter strictly to annotated days, `x` to export).
*(Opening the daily chart `4` saves completed daily bars locally; today's bar finalizes only after `14:45` ICT.)*

---

Next · [Try a strategy](strategy.md)
