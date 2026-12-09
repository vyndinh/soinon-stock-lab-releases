# 3 · Stock

**Purpose:** Inspect any single stock deeply before you make a decision — checking its technical grade and *exact* flip thresholds, reading daily/weekly/intraday candlestick charts beside your own position and saved levels, inspecting live order-book depth and matched trades, and previewing how four classic rules performed on its history.

> Want to learn the chart concepts first? Read [Reading charts & technical analysis](chart-reading.md).

---

## Use cases & user stories (Benefits)

- **30-second stock health check before buying:** *"Before buying `VCB`, I want one clean screen showing its 6-month trend, all 7 technical factors, support/resistance, normal daily swing (`ATR14`), foreign flow, and recent news."* → **Summary** gathers all of that on a single page.
- **Trailing a stop without getting tripped by routine volatility:** *"My `GEX` buy is up `+9.6%`. I want to raise my stop directly on the chart while checking whether my new stop is tighter than an average day's noise."* → Use **Move stop** directly on **Chart**, checking the live **ATR usual-day** comparison before confirming.
- **Measuring swings & marking personal levels:** *"I want to measure how much `GEX` gained vs `VN-Index` over an 8-day swing and save a dashed line at a gap level so I can turn it into an alert later."* → Use Chart **Crosshair**, **Measure**, and **Your levels**.
- **Understanding why a grade is `C` or `D`:** *"Instead of a black-box score, show me what each factor read, what exact closing price would change the grade, and whether `A` stocks beat `D` stocks in history."* → Inspect **Technicals** and **Why this grade**.

---

## 1. Summary

**Purpose:** Put everything essential about one stock on one calm page — price, grade history change, 6-month closes, factor summary, levels & volatility (`ATR14`), foreign flow & strength vs `VN-Index`, upcoming events, agent activity, news, and your personal notes.

![Stock Summary tab for VCB showing 6 months sparkline, 7-factor grade breakdown, levels with ATR14, foreign flow, agent status, and news](images/stock-summary.png)

### Example walkthrough: reading `VCB 62.10`
- **Header:** Last price `62.10` (62,100 ₫), down `-0.5%`, grade `C-` *(note: amber text warns `was B at your review`)*, plus your last closed trade result (`+168,000 ₫`).
- **`6 MONTHS`:** Daily sparkline showing the 6-month high (`64.10 on Wed 11 Nov`), low (`54.30 on Mon 08 Jun`), and distance off peak (`3.1% below`).
- **`WHY GRADE`:** All 7 daily checks (`+` for, `×` against), summing to `-0.5 of 7`.
- **`LEVELS`:** Nearest ceilings (`63.00` at `+1.4%`, `64.10` at `+3.2%`), floors (`61.20` at `-1.4%`, `MA50 59.80` at `-3.7%`), plus **`ATR14 0.92 (1.5%) · a usual day moves about 0.90`** — telling you any stop closer than `0.90` can easily be hit by normal daily noise.
- **`FLOW AND STRENGTH`:** Ten-day foreign bars (`-86.3 bn` net, `4 buying days`) beside 20-session performance **`Against VN-Index: +1.8 pts`** (stronger than the market).
- **`COMING UP`, `AGENT`, `NEWS`, `YOUR NOTES`:** Scheduled Auto paper checks or dividends, your agent's latest `VCB` lesson, cached 7-day headlines, and grouped Briefing decisions + saved Find research decisions *(uppercase `D` is retired on Stock Summary so `D` means Delete/Discard consistently)*.

### Connected research: `FROM FIND`, Source evidence & Saved decisions
When you open a stock from **Find** (`Enter` or `F2`), **Stock → Summary** preserves a dedicated **`FROM FIND`** strip above **`CURRENT CONTEXT`** (and displays a neutral **`RESEARCH`** header badge whenever paper trading is disabled):

![Stock Summary opened from Find showing preserved FROM FIND strip and Open source evidence action above Current Context](images/stock-from-find.png)

- **Why `FROM FIND` stays separate:** Even if new bars arrive tomorrow or you re-run Find with different filters later, the exact scan timestamp and matched signals that brought you to this stock stay frozen.
- **Saving a Research decision without trading:** Press `Enter` on **`Open research & evidence`** at the top of Summary to open the unified **Research & Evidence** screen (`Tab` moves between evidence, decision choice, and note; `Enter` in the note box saves):

![Source Evidence screen showing frozen Find match facts and Save decision action](images/research-source-evidence.png)

You can record **`No change`**, **`Watch`**, **`Review plan`**, or **`Plan to act`** plus an optional 200-character note — either **account-free** (no paper account required) or linked to a specific paper account:

![Saved Research Decision v1 screen showing Watch status, preserved Find source evidence link, and non-destructive v2 revision note](images/research-saved-decision.png)

- **Immutable revisions (`v1`, `v2`, …):** Editing a decision later (`e`) writes **`v2`** while keeping **`v1`** intact (`h` opens full revision history). If a save outcome is ever interrupted, `Enter` checks the receipt; if a linked paper account was later reset or ended, your written note remains safe to read and copy. **Saving a decision never places an order** — if you later decide to trade in **Paper**, you can optionally attach that exact saved revision on the order ticket (`Research` field, `c` choose).

---

## 2. Chart

**Purpose:** Study candlesticks across daily, weekly, and intraday views alongside your cost, protective stop, profit target, fills (`B`/`S`), decision notes (`N`), corporate events (`E`), ceiling/floor closes (`▴`/`▾`), and personal price lines.

![Stock Chart tab showing daily candles, position target/stop/cost lines, buy/note markers, and factual summary](images/stock-chart.png)

### Reading the Chart (`GEX` example)
- **Right price axis (`last ◀`):** Bold **`27.40 last ◀`** anchors current price. Dashed horizontal lines mark `31.00 target (+13.1%)`, `29.60 resistance`, `26.80 your stop`, and `25.00 your cost (+9.6%)`. Lines sitting outside the chart's visible height never squash the candles — they appear neatly under the plot (`Above view` / `Below view`).
- **Volume & marker row:** `B` marks days you bought shares, `N` marks decision notes, `E` marks ex-dividend dates, and `▲`/`▾` mark ceiling/floor closes.
- **`YOUR TRADE` & `THE CHART`:** Plain-English summary of your share average, fills, distance to cost/stop/target, and factual chart state (`below MA20 27.90 · above MA50 26.10 · volume 0.9×`).

### Intraday view (`1m`, `5m`, `15m`)
Switch to intraday candles to inspect session action beside **yesterday's close (`prev close`)**, **`session average` (`VWAP`)**, and a clean **`lunch` break** gap between `11:30` and `13:00`:

![Stock Chart 15-minute intraday view showing prev close, session average VWAP, lunch break gap, and off-range position notes](images/stock-chart-intraday.png)

### Crosshair inspection
Inspect any historical bar to read exact **Open, High, Low, Close, % Change, Volume**, what *you* traded on that bar (`ON THIS DAY`), and how price moved afterwards (`SINCE THEN: 15 sessions · +7.6%`):

![Stock Chart in Crosshair mode inspecting Fri 23 Oct buy bar with exact OHLC, MA, RSI14, and Since Then follow-up](images/stock-chart-crosshair.png)

### Measuring swings (`Measure`)
Anchor one date and move across any swing to read **sessions elapsed**, **% return**, **highest/lowest close**, **up-day count**, and **`SAME DAYS` performance against VN-Index** (`+17.0%` vs index `+0.8%` = `16.2 points better`) — without saving clutter:

![Stock Chart Measure tool comparing 8 sessions from Fri 23 Oct to Wed 4 Nov against VN-Index](images/stock-chart-measure.png)

### Personal price levels (`Your levels`)
Mark up to **8 personal lines per stock** (snapped to valid exchange ticks) with short notes like `"gap from 04 Nov"` or `"top of the range"`. Saved levels persist on both daily and intraday charts, show up in Summary, can prefill price alerts directly, and act as quick snap points when moving stops. On daily charts (`YOUR LEVELS`), newly saved levels also derive **`±1%` zone level touches** checked against their stored original close (showing `saved close unverified` on older levels without a stored close, or `price basis changed` if later bar rewrites changed that close):

![Stock Chart Your level editor saving a custom line at 28.00 with note](images/stock-chart-your-level.png)

### Indicator lower panes & Event marks
Rotate the bottom panel through **Volume**, **RSI14**, **MACD histogram**, and **Relative strength (`vs VN-Index`)**, while **`EVENTS`** below explains `E` ex-dividends and `▲`/`▾` ceiling/floor closes:

![Stock Chart showing vs VN-Index lower pane and E ex-dividend and ceiling close markers](images/stock-chart-lower-pane.png)

### Adjusting a protective stop or target directly on Chart (`Move the stop`)
Adjust your **stop** or **target** visually against candlesticks and support lines, with an automatic **`ATR14` usual-day check** (`▲ this stop is 0.5 of one under the last price · breached 23 of last 60 sessions`) before anything commits — paired bracket stops and targets update atomically:

![Moving a stop on the Chart with ATR usual-day check before confirming with Enter](images/stock-chart-move-stop.png)

---

## 3. Book

**Purpose:** Inspect live best bid/ask depth queues when supplied by the public feed, plus daily reference/ceiling/floor limits, share volume, your holding, and support/resistance. When a feed supplies no depth levels, Book says so honestly instead of guessing.

![Stock Book tab showing bid/ask order depth, daily price band, position, and support/resistance](images/stock-book.png)

---

## 4. Technicals, Grade factors & Model answer

**Purpose:** Show every scoring factor (`FOR AND AGAINST`), exact reading, score bar, **`WHAT WOULD CHANGE IT`** (the exact closing price needed to flip a factor), chronological **`THE GRADE OVER 20 SESSIONS`** history, multi-timeframe trend (`5m`, `15m`, `1D`, `1W`), levels ladder, and non-scored **`CONTEXT`** (**ADX14**, **OBV**, **1–3 bar candlestick signals**, **ATR14**, **7-day news sentiment**).

![Stock Technicals tab showing 7-factor FOR AND AGAINST table, score bars, LEVELS, and CONTEXT block](images/stock-technicals.png)

### Factor rules & flip thresholds (`e` from Summary)
Press **`e`** on Summary or Technicals to focus **`WHAT WOULD CHANGE IT`** and **`THE GRADE OVER 20 SESSIONS`** directly inside **Technicals**, and press **`Enter`** on any factor to expand its scoring rule in plain words (`Esc` collapses the guide first):

![Why this grade screen showing factor contributions, What Would Change It close threshold, and 20-session grade history](images/stock-why-grade.png)

### Optional Model explanation (`Ask the model`, paid per request)
With an API key configured and explicit cost confirmation, asks a language model to explain the 7 numbers in plain words — separating verified numeric **Facts (`●`)** from **Interpretation** and storing answers offline for later free reading:

![Saved model explanation screen separating checked Facts from Interpretation](images/stock-model-answer.png)

---

## 5. Trades

**Purpose:** View recent individual matched trade prints from KBS (timestamp, price, size, buyer- vs seller-initiated) alongside aggressive buy/sell volume totals and partial-day coverage percentages.

![Stock Trades tab showing aggressive buyer vs seller volume, large prints, and trade tape](images/stock-trades.png)

---

## 6. Backtest preview

**Purpose:** Preview immediately on open how four fixed strategies (`MA cross 20/50`, `Bollinger reversion`, `20-day breakout`, `RSI 30/70` — labeled `exit over 50` in the older sample screen below) would have performed from the exact same post-warmup start beside **Holding** and any open paper trade you already have on that stock — fetching nothing and saving no clutter. *(See [Backtesting theory & how `vnt` tests rules](backtesting.md) for how metrics, costs, and `T+2` work.)*

![Stock Backtest tab showing 4-rule comparison table against Buy-and-Hold](images/stock-backtest.png)

---

## Daily prices (`:history CODE`)

**Purpose:** Browse every saved daily OHLCV bar on your computer (newest first) alongside window performance summaries and a **`NOTES`** column highlighting your paper buys (`B`), sells (`S`), stop moves, decision notes, and high-volume days.

![Daily prices screen showing daily OHLCV table, summary stats, and trading notes column](images/stock-daily-prices.png)

*(Opening the daily chart `4` saves completed daily bars locally; today's bar finalizes only after `14:45` ICT.)*

---

## How to open and use Stock (Controls)

Open any stock by pressing `Enter` or `F2` on a row anywhere in `vnt`, or open **Go to** (`F3`), type the stock code (e.g. `VCB`), and press `Enter`. Move across the 6 tabs with `Tab` / `Shift+Tab` (`Esc` or `F2` goes back).

### Global Stock keys (most tabs)
| Key | Action |
|---|---|
| `B` / `X` | Open Paper BUY / SELL order ticket |
| `p` | Plan or move your stop-loss / target (or open the account-free `:plan` Trade Calculator when flat with no position or plan) |
| `n` | Create a new price/indicator alert |
| `e` | Jump to **What would change it** and **20-session grade** inside **Technicals** (`Enter` on a factor expands its rule) |
| `g` | Jump to **Lab → Grade check** (from Summary / Technicals) |
| `d` | Note a briefing decision (from Summary; `Enter` on `Open research & evidence` opens Find research decisions) |
| `M` | Ask configured AI model to explain the score (shows `$` cost first; on Summary / Technicals) |

### Chart tab controls
| Key | Action |
|---|---|
| `1` `5` `F` `4` `W` | Switch timeframe: `1m`, `5m`, `15m`, daily (`4`), weekly (`W`) |
| `←` `→` (`PgUp`/`PgDn`) | Enter / step crosshair (`5` bars with `PgUp`/`PgDn`) |
| `+` `-` / `[` `]` / `0` | Zoom in/out · pan earlier/later · reset to latest bars |
| `c` | Cycle chart style: thin candles → braille candles → block candles → line |
| `'` | Cycle lower pane: Volume → RSI14 → MACD → vs VN-Index |
| `v` | Toggle your trade/plan lines on/off |
| `p` | Move stop-loss or target (`t` toggles stop/target, `s` snaps to support/level, `Enter` saves) |
| `m` | In crosshair: measure swing & index comparison between two bars |
| `y` | In crosshair: save/edit personal price level (`D` removes) |
| `n` | In crosshair: prefill an alert at that price |
| `Enter` | In crosshair: jump to that date in **Daily prices** (`:history`) |
| `C` | Practise this stock blindly in **Lab → Chart study** |
| `Esc` | Exit tool / clear crosshair, then return |

### Trades, Backtest & Daily prices controls
- **Trades:** `f` filter large prints only · `r` refresh.
- **Backtest:** `↑` `↓` choose rule · `Enter` open full analysis in **Lab → Backtest**.
- **Daily prices (`:history FPT`):** `Enter` open date on Chart · `n` filter rows with notes/trades · `w` change window summary · `x` export CSV to `~/vnt-exports`.
