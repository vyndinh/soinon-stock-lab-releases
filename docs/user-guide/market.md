# Market Board and Daily Briefing

[User guide](README.md) · [Glossary](stock-terms.md)

Press `F3` then `2` for Board. [Learn the controls](today.md) or [set up your watchlist](getting-started.md).

## Read a quote in context

Use `↑/↓` to select a stock and `Tab` to change panels. Check the market status and quote time before reading the change. A quote of 9.63 in thousands of đồng means 9,630 ₫ per share.

Read the selected DIG row from left to right. The app shows the day's price move separately from the return on shares already held.

| What you see | How to read it |
| --- | --- |
| DIG · B+ ↑ | DIG is the stock code. The grade rose from B at the last review. The arrow describes the grade. |
| Last 9.63 | The last trade was at 9,630 ₫ per share. CLOSED means this is a past price. |
| Change −0.15 · −1.5% | The stock is down about 150 ₫ per share from its reference price. |
| Volume 4.6M | About 4.6 million shares changed hands. |
| Held 1,000 · cost 9.20 · +4.7% | The sample account paid about 9,200 ₫ per share. The last price is still above that cost even though the stock fell today. |

**Read beyond the row**

| Panel | How to interpret this example |
| --- | --- |
| Top line | VNI and VN30 are market indices. Their percentage changes are separate from DIG's. The feed was observed at 19:58. The exchange timestamp is unavailable. |
| Stock | A 9.00 stop lies about 6.5% below 9.63. Support at 9.50 and resistance at 9.76 are chart references. They do not place orders. |
| Candle | Each bar covers one minute. VWAP weights prices by volume. MA20 averages the last 20 bars in that interval. |
| Why grade | Read the signs beside the factors. Missing volume evidence and a neutral reading mean different things. Check the daily data on [Stock](stock.md) before comparing with the minute chart. |
| Foreign flow | −124.7K means foreign investors sold about 124,700 more shares than they bought in this sample. Room is the displayed remaining capacity, a separate measure. |

![Board with a watchlist and the selected quote](images/market/market-board.png)

<details>
<summary>80×24 · Board with compact navigation and quit shortcut</summary>

**SYM** is the code, **GRD** the grade and **CHG%** the percentage move. Narrow layouts prioritize the selected quote. Use `Tab` to change panels and `F2` for a larger chart and the stock's evidence.

![Board with compact navigation and quit shortcut](images/market/market-board-compact.png)

</details>

In News, `W` restricts headlines to your stocks. Press `H` to show sectors and again to hide them.

**Read the source and date.** The 7d window covers seven days and relevance sorting can put an older item first. The selected PNJ headline came from CafeF on 13 November. Press `R` to change sorting, `D` to change the window and `Enter` to open the article. Its ticker can differ from the selected quote above.

![News panel in focus with headline controls](images/market/market-news-focused.png)

**Read the sector count before comparing bars.** In this sample both Banking and Securities show −1.5%. Banking has one stock and Securities has two. The percentage is the average change for included stocks. The sign shows direction even without color. A sector absent from the panel has no displayed result.

![Sector view alongside market news](images/market/market-sector-heatmap.png)

## Review a briefing

Enter `:brief`. Press `Enter` on a stock to see what changed, or `b` for the book. Check coverage first. With 0/5 priced, the known value alone cannot tell you what the whole portfolio is worth.

**First review sets a baseline.** FPT has a saved close of 46.80. **Since** has no earlier reviewed value yet. **Flow 10d** summarizes foreign flow over ten sessions in billions of đồng. ACB and BID lack closes. Use `c` to inspect gaps.

**Your book** can show 1/1 priced even with two missing watchlist closes because only one stock is held here. The cash and fill records do not reconcile, so some weights and comparisons are unavailable. **Coming up** lists saved events only.

![Daily Briefing with three stocks in scope](images/market/market-briefing-summary.png)

**What changed for FPT?** The price fell 0.7% since review while the grade rose from C to B+. The grade combines several factors. Compare the 60-session chart with the holding on the left. At 46.80 the distance to 41.00 is 5,800 ₫ per share. For 100 shares that is a 580,000 ₫ decline before costs. Check the prior note and news before recording a decision.

![FPT grade change and recent closes](images/market/market-briefing-stock.png)

**Why does the book still have a value?** In this separate example 159,623,000 ₫ is the known cash component. All five stock values are missing. Weights, returns and the invested share require complete marks and reconciled cash. Reload Briefing after refreshing prices. The saved report keeps the original coverage.

![Book with closing prices missing for all five positions](images/market/market-briefing-book.png)

Use `d` to record a decision. An existing Agent brief can be rated with `u`. [Generating a new brief can cost money](safety-and-data.md#other-paid-requests). Return to the summary and press `m` to review the confirmation before marking the briefing reviewed.

**Reading the saved brief.** Here `fixture` identifies an offline example. The packet is a snapshot from Friday at 19:58. **Look first** points to FPT. **Observed** describes the saved close, while **Tension** flags what it cannot show. Use `e` to check the source behind [1]. **Not read** means the brief did not evaluate ACB or BID. The reader chose *Partly useful* because the brief omitted flow. A rating records feedback without generating another answer.

![Agent brief with evidence and rating controls](images/market/market-briefing-agent.png)

**What does marking reviewed change?** This example has two changed stocks without notes. Press `d` to add notes first, `y` to save the local snapshot for the next comparison or `Esc` to leave the baseline untouched. Marking reviewed sends no request and places no order.

![Mark reviewed prompt with an option to add notes first](images/market/market-briefing-mark.png)

## Revisit a decision

Press `D` from Briefing. Use `/` to filter, then `Enter` to open a selection. The summary uses eligible decisions from the latest 500 Briefing notes loaded for the account. Filtering changes the list only. Check the export preview before sharing, since the export can include hidden rows.

**Compare like with like.** At +20 sessions the Watch closely row shows +2.2% against +1.8% for the index, a difference of **+0.4 percentage points**. The selected Review my plan row belongs to an earlier account lifetime. You can read it, but it does not count in this account's summary.

*Not yet due* means the checkpoint is still ahead. *No saved price* means the calculation lacks evidence. A choice needs five complete comparisons for an average. Brief ratings are counted separately.

![Saved Decisions list and selected note](images/market/saved-decisions.png)

<details>
<summary>80×24 · Saved Decisions with compact filter and navigation hints</summary>

**Brief** identifies a briefing decision. The number in parentheses is the index return. The selected strip identifies a prior account lifetime. Use `Enter` for the full note. Watch 1/5 means one eligible comparison toward the five required, even if you filter the list.

![Saved Decisions with compact filter and navigation hints](images/market/saved-decisions-compact.png)

</details>

## Set an alert and check the inbox

**Purpose:** Watch price levels or technical thresholds automatically while `vnt` is open so you never chase moves late. **Alerts only notify you — they never place orders.**

### Setting an alert with price context
When creating a new alert on a stock, `vnt` displays the stock's current price and nearby support/resistance levels so you can place triggers cleanly on valid ticks:

![New alert creation screen showing trigger rule choices and reference price context](images/market-new-alert.png)

Supported triggers:
- **Price above / below:** Live price crosses a chosen price level.
- **Cross MA20:** Daily close crosses above or below the 20-day moving average.
- **RSI above / below:** 14-session RSI crosses a chosen level (`1–99`).
- **Volume spike:** Trading volume exceeds a chosen multiple of the 20-day average.

### Managing triggered & waiting alerts (`Alert inbox`)

![Alert inbox showing fired alerts at top and waiting triggers with live distances below](images/market-alerts.png)

- **`FIRED`** sits at the top (`●` marks unread) showing when it fired, the trigger price, and current price.
- **`WAITING`** tracks every active rule alongside **`DISTANCE`** (e.g., `+1.9% to level`) so you know immediately which watches are getting close. When a trading day reaches the closing transition (`14:45` post-close or `15:00` closed), `vnt` performs a single daily-bar refresh bypassing the normal 5-minute cooldown so end-of-day indicator alerts reflect the official close promptly (subsequent refreshes retain the 5-minute interval). *(Alerts only check live quotes while `vnt` is open; moves while closed are not replayed. Start with `--notify bell|desktop` or run `:notify` to opt into local alert notifications, rate-limited to one per 30 seconds.)*
- **Alert lifecycle example (`trigger → fired → acknowledge/re-arm`):**
  1. **Set trigger:** Press `n` on `FPT` (`54.00`), pick `Price below 52.50` (`SUPPORT`), and save while checking valid tick steps.
  2. **Fired notification:** If live quotes touch `<= 52.50` while `vnt` is open, `FPT` moves from **`WAITING`** to **`FIRED ●`** (and chimes once if `:notify` is on).
  3. **Acknowledge or re-arm:** Inspect `FPT` (`Enter`), press `u` to mark read (`●` clears), `R` if you want to arm the same watch again after a bounce, or `D` (`y` confirms) to delete it.

---

Next · [Investigate a stock](stock.md)
