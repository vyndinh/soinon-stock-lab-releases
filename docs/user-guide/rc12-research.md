# Investigate a stock

[All RC12 walkthroughs](README.md#rc12-illustrated-walkthroughs) · [Upgrade and safety guide](rc12.md)

*RC12 · Independent offline examples. Orders use simulated money.*

## Start with a local filter

Press `F3` then `4` for Find. [Run a first search in Ideas](rc12-start.md) or use Pick signals to choose your own conditions. Compare how many stocks were checked with the size of the watchlist. In this example only five of six were evaluated. If results are stale, `R` runs the search again.

![Results showing coverage and signal directions](images/rc12/find-results.png)

![Warning that a session has passed since the search](images/rc12/find-results-stale.png)

Press `e` for free evidence or `Enter` to open a stock. [Describe and model explanations](rc12-ai.md) can incur charges.

![Stock page opened from a Find result](images/rc12/stock-from-find.png)

## Check the grade

On Summary, 43.00 and 0.0% mean the last price is unchanged from the previous close. The B+ grade answers a different question about the evidence available for this stock. It is possible to have a high grade and a flat or falling price.

Use `Tab` to move from Summary to Technicals. Select a factor with `↑/↓` and use `e` to inspect the evidence behind the grade. Check the underlying readings before saving a decision.

![Stock summary with grade and available actions](images/rc12/stock-summary.png)

![Technical factors for the selected stock](images/rc12/stock-technicals.png)

![Evidence explaining the stock grade](images/rc12/stock-why-grade.png)

## Inspect the chart

Start with the word DAILY. Each candle covers one trading day. Its body connects the opening and closing prices. The thin line shows the high and low. MA20 is the average closing price across 20 sessions. Changing the interval changes what each candle covers.

On Chart, use `+` or `-` to zoom and `←/→` to inspect a day. With the crosshair active, use `↑/↓` to change price and `m` to measure. Check the interval before comparing two moves.

![Price chart with overlays](images/rc12/stock-chart.png)

![Crosshair on a selected day and price](images/rc12/stock-chart-crosshair.png)

![Intraday candles on a shorter interval](images/rc12/stock-chart-intraday.png)

![Stock chart with a comparison pane below it](images/rc12/stock-chart-lower-pane.png)

For an existing plan, `p` opens the stop or target editor. Check which level you are moving before pressing `Enter` to save. Use `Esc` to leave the editor.

![Stop editor with tick and percentage controls](images/rc12/stock-chart-move-stop.png)

## Compare quotes with completed trades

In this Book example, the highest buyer offers 42.95 (the **bid**, giá mua). The lowest seller wants 43.10 (the **ask**, giá bán). The difference, called the **spread**, is 150 ₫ per share. The last trade was at 43.00. You may have to pay more than that to buy now.

Only 80 shares are offered at 43.10. A larger buy can reach more expensive offers. Use Trades to see completed transactions and press `f` there to show large trades only.

![Bid and ask levels in the order book](images/rc12/stock-book.png)

![Trade list with large-print filter](images/rc12/stock-trades.png)

---

Next · [Explore strategies and practise in Lab](rc12-strategy.md)
