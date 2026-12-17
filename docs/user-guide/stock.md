# Stock summary, chart and trades

[User guide](README.md) · [Glossary](stock-terms.md)

Select a symbol on Board and press `F2`, or open a result in [Find](find.md). Prices on the stock page are in thousands of đồng.

## Check the grade

On Summary, 43.00 and 0.0% mean the last price is unchanged from the previous close. The B+ grade answers a different question about the evidence available for this stock. It is possible to have a high grade and a flat or falling price.

Use `Tab` to move from Summary to Technicals. Select a factor with `↑/↓` and use `e` to inspect the evidence behind the grade. Check the underlying readings before saving a decision.

![Stock summary with grade and available actions](images/stock/stock-summary.png)

![Technical factors for the selected stock](images/stock/stock-technicals.png)

![Evidence explaining the stock grade](images/stock/stock-why-grade.png)

## Inspect the chart

Start with the word DAILY. Each candle covers one trading day. Its body connects the opening and closing prices. The thin line shows the high and low. MA20 is the average closing price across 20 sessions. Changing the interval changes what each candle covers.

On Chart, use `+` or `-` to zoom and `←/→` to inspect a day. With the crosshair active, use `↑/↓` to change price and `m` to measure. Check the interval before comparing two moves.

![Price chart with overlays](images/stock/stock-chart.png)

![Crosshair on a selected day and price](images/stock/stock-chart-crosshair.png)

![Intraday candles on a shorter interval](images/stock/stock-chart-intraday.png)

![Stock chart with a comparison pane below it](images/stock/stock-chart-lower-pane.png)

For an existing plan, `p` opens the stop or target editor. Check which level you are moving before pressing `Enter` to save. Use `Esc` to leave the editor.

![Stop editor with tick and percentage controls](images/stock/stock-chart-move-stop.png)

## Compare quotes with completed trades

In this Book example, the highest buyer offers 42.95 (the **bid**, giá mua). The lowest seller wants 43.10 (the **ask**, giá bán). The difference, called the **spread**, is 150 ₫ per share. The last trade was at 43.00. You may have to pay more than that to buy now.

Only 80 shares are offered at 43.10. A larger buy can reach more expensive offers. Use Trades to see completed transactions and press `f` there to show large trades only.

![Bid and ask levels in the order book](images/stock/stock-book.png)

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

![Stock Backtest tab showing 4-rule comparison table against Buy-and-Hold and open paper position](images/stock-backtest.png)

In the synthetic **`FPT`** example above (`Fri 01 May to Tue 27 Oct`), `MA cross 20/50` lost `-2.4%` (`+0.4 pts` vs Holding `-2.7%`, with a smaller `-5.5%` worst drop), while `RSI under 30, exit over 70` lost `-3.8%` (`-1.1 pts`) and the other two rules stayed flat in cash (`0` trades). **`YOUR OWN TRADE`** shows an active `100 FPT` holding entered `Tue 01 Sep` at `42.00` (`+24.7% at saved close, before exit costs`) overlapping `21` of the rule's `57` held sessions — too few trades (`<= 2`, vs `30` minimum) to prefer a mechanical signal over holding.

---

## Daily prices (`:history CODE`)

**Purpose:** Browse every saved daily OHLCV bar on your computer (`newest first`), verify trading-window performance since your first buy, and spot annotated event days quickly.

![Daily prices screen showing daily OHLCV table, summary stats, and trading notes column](images/stock-daily-prices.png)

**What each section shows (illustrative `GEX` synthetic screen):**
- **Period summary (`SINCE FIRST BUY`):** Tracks sessions elapsed (`20 sessions`), later entries, and `%` gain from average cost (`w` switches to the whole saved window).
- **Columns & `NOTES`:** Shows `DATE`, `OPEN`, `HIGH`, `LOW`, `CLOSE`, `CHANGE`, `VOLUME`, plus automatic annotations in **`NOTES`** (`1.6×` / `2.1×` usual volume, highest close since buy, or stop moves like `you moved the stop 26.00 -> 26.80`; press `n` to filter strictly to annotated days, `x` to export).
*(Opening the daily chart `4` saves completed daily bars locally; today's bar finalizes only after `14:45` ICT.)*

---

Next · [Try a strategy](strategy.md)
