# 3 · Stock

> **Archive · RC9 and RC10.** [Open the current guide](../../README.md). Some [older shortcuts](../../safety-and-data.md#shortcuts-that-can-send-immediately) can incur charges without confirmation.


**Purpose:** Inspect any single stock deeply before you make a decision — checking its technical grade and *exact* flip thresholds, reading daily/weekly/intraday candlestick charts beside your own position and saved levels, inspecting live order-book depth and matched trades, and previewing how four classic rules performed on its history.

> Want to learn the chart concepts first? Read [Reading charts & technical analysis](chart-reading.md).

---

## Use cases & user stories (Benefits)

- **30-second stock health check before buying:** *"Before buying `VCB`, I want one clean screen showing its 6-month trend, all 7 technical factors, support/resistance, normal daily swing (`ATR14`), foreign flow, and recent news."* → **Summary** gathers all of that on a single page.
- **Trailing a stop without getting tripped by routine volatility:** *"My `GEX` buy is up `+9.6%`. I want to raise my stop directly on the chart while checking whether my new stop is tighter than an average day's noise."* → Use **Move stop** directly on **Chart**, checking the live **ATR usual-day** comparison before confirming.
- **Measuring swings & marking personal levels:** *"I want to measure how much `GEX` gained vs `VN-Index` over an 8-day swing and save a dashed line at a gap level so I can turn it into an alert later."* → Use Chart **Crosshair**, **Measure**, and **Your levels**.
- **Understanding why a grade is `C` or `D`:** *"Instead of a black-box score, show me what each factor read, what would change the score, and whether `A` stocks beat `D` stocks in history."* → Inspect **Technicals** and **Why this grade**.

---

## 1. Summary

**Purpose:** Put everything essential about one stock on one calm page — price, grade history change, 6-month closes, factor summary, levels & volatility (`ATR14`), foreign flow & strength vs `VN-Index`, upcoming events, agent activity, news, and your personal notes.

![Stock Summary tab for FPT showing Open research & evidence, 6 months sparkline, 7-factor grade breakdown, levels with ATR14, 10-day foreign flow, upcoming ex-dividend, headlines, and Your Notes](../../images/stock-summary.png)

### Example walkthrough: reading `FPT 45.10`
- **Header & `CURRENT CONTEXT`:** Last price `45.10` (45,100 ₫), `+0.55 (+1.2%) vs prev close`, grade **`B+`**, and **`you hold 100 · Cost 42.00 · your stop 41.00`** — plus the **`Open research & evidence`** bar at the top when Find research is linked.
- **`6 MONTHS`:** Daily sparkline showing the 6-month high (`48.85` on `27 Jul`), low (`41.55` on `02 Nov`), and distance off peak (`7.7% below the high · Wed 13 May–Fri 13 Nov`).
- **`WHY GRADE B+`:** All 7 daily checks (`+` for, `×` against, `·` neutral), summing to **`+3.5 of 7`** (following the exact 7-factor rules in [Reading charts](chart-reading.md#how-vnt-computes-the-7-factor-grade-a-to-d)), with **`g Lab → Grade check`** directly below.
- **`LEVELS`:** Nearest resistance levels (`45.85` `+1.7%` and `45.35` `+0.6%`) and supports (`45.10` and `45.00`) around `45.10 now`, plus **`ATR14 1.30 (2.9%) · usual daily range`** — telling you any stop closer than `1.30` can easily be hit by normal daily noise.
- **`FLOW AND STRENGTH`:** Ten-day foreign bars (`Foreign, 10/10 sessions · +25.9 bn ₫`, `6 buying days`) beside 20-session performance **`Relative to VN-Index, 20 sessions: +1.1%`** and **`20d avg traded value: 185.3 bn ₫`**.
- **`COMING UP`, `NEWS`, `YOUR NOTES`:** Upcoming cash dividend (`FPT · ex Wed 18 Nov · in 3 sessions · cash 1,000 ₫ a share`), cached 7-day headlines (`13 Nov · Vietstock` and `13 Nov · CafeF`), and grouped **`Plan to act` Find decisions** (`Enter research & evidence`) + dated **`Watch closely` Briefing notes** *(note: uppercase `D` is retired on Stock Summary so `D` means Delete/Discard consistently)*.

### Connected research: `FROM FIND`, Source evidence & Saved decisions
When you open a stock from **Find** (`Enter` or `F2`), **Stock → Summary** preserves a dedicated **`FROM FIND`** strip above **`CURRENT CONTEXT`** (and displays a neutral **`RESEARCH`** header badge whenever paper trading is disabled):

![Stock Summary for ABC with the original Find match above Open research & evidence and the newer saved close below](../../images/stock-from-find.png)

The two dates answer different questions. **FROM FIND** shows why ABC matched on Fri 13 Nov at 18:00. **CURRENT CONTEXT** shows the later saved close of `22.00` on Mon 16 Nov. New bars leave the original match intact.

Press `Enter` on **Open research & evidence** to inspect the original checks. In the separate MBB example below, `Tab` has moved focus from the evidence to **Your decision**. Use `←` or `→` to choose, then `Tab` again if you want to add a note. Press `Enter` from the choice or note to save. While focus is on evidence, `Enter` saves nothing.

![Research & Evidence screen for MBB pairing frozen Find match facts with decision selector and note editor](../../images/research-source-evidence.png)

You can record **`No change`**, **`Watch`**, **`Review plan`**, or **`Plan to act`** plus an optional 200-character note — either **account-free** (no paper account required) or linked to a specific paper account:

![Saved Research Decision v1 screen for MBB showing Watch status, the original Find checks alongside the decision, and non-destructive v2 revision note](../../images/research-saved-decision.png)

- **Immutable revisions (`v1`, `v2`, …):** Editing a decision later (`e`) writes **`v2`** while keeping **`v1`** intact (`h` opens full revision history). If a save outcome is ever interrupted, `Enter` checks the receipt; if a linked paper account was later reset or ended, your written note remains safe to read and copy. **Saving a decision never places an order** — if you later decide to trade in **Paper**, you can optionally attach that exact saved revision on the order ticket (`Research` field, `c` choose).

---

## 2. Chart

**Purpose:** Study candlesticks across daily, weekly, and intraday views alongside your cost, protective stop, profit target, fills (`B`/`S`), decision notes (`N`), corporate events (`E`), ceiling/floor closes (`▴`/`▾`), and personal price lines.

![Stock Chart tab showing daily candles, position target/stop/cost lines, buy/note markers, and factual summary](../../images/stock-chart.png)

### Reading the Chart (`GEX` example)
- **Right price axis (`last ◀`):** Bold **`27.40 last ◀`** anchors current price. Dashed horizontal lines mark `31.00 target (+13.1%)`, `29.60 resistance`, `26.80 your stop`, and `25.00 your cost (+9.6%)`. Lines sitting outside the chart's visible height never squash the candles — they appear neatly under the plot (`Above view` / `Below view`).
- **Volume & marker row:** `B` marks days you bought shares, `N` marks decision notes, `E` marks ex-dividend dates, and `▲`/`▾` mark ceiling/floor closes.
- **`YOUR TRADE` & `THE CHART`:** Plain-English summary of your share average, fills, distance to cost/stop/target, and factual chart state (`below MA20 27.90 · above MA50 26.10 · volume 0.9×`).

### Intraday view (`1m`, `5m`, `15m`)
Switch to intraday candles to inspect session action beside **yesterday's close (`prev close`)**, **`session average` (`VWAP`)**, and a clean **`lunch` break** gap between `11:30` and `13:00`:

![Stock Chart 15-minute intraday view showing prev close, session average VWAP, lunch break gap, and off-range position notes](../../images/stock-chart-intraday.png)

### Crosshair inspection
Inspect any historical bar to read exact **Open, High, Low, Close, % Change, Volume**, what *you* traded on that bar (`ON THIS DAY`), and how price moved afterwards (`SINCE THEN: 15 sessions · +7.6%`):

![Stock Chart in Crosshair mode inspecting Fri 23 Oct buy bar with exact OHLC, MA, RSI14, and Since Then follow-up](../../images/stock-chart-crosshair.png)

### Measuring swings (`Measure`)
Anchor one date and move across any swing to read **sessions elapsed**, **% return**, **highest/lowest close**, **up-day count**, and **`SAME DAYS` performance against VN-Index** (`+17.0%` vs index `+0.8%` = `16.2 points better`) — without saving clutter:

![Stock Chart Measure tool comparing 8 sessions from Fri 23 Oct to Wed 4 Nov against VN-Index](../../images/stock-chart-measure.png)

### Personal price levels (`Your levels`)
Mark up to **8 personal lines per stock** (snapped to valid exchange ticks) with short notes like `"gap from 04 Nov"` or `"top of the range"`. Saved levels persist on both daily and intraday charts, show up in Summary, can prefill price alerts directly, and act as quick snap points when moving stops. On daily charts (`YOUR LEVELS`), newly saved levels also derive **`±1%` zone level touches** checked against their stored original close (`saved close unverified` appears on legacy levels saved without a baseline close; `price basis changed` / unresolved rewrite appears if later provider fetches altered historical closes—see [Warning & status recovery](records.md#warning--status-recovery-message--meaning--limitation--next-step) to know when to inspect vs refresh):

Here `43.80` is a new FPT level awaiting `Enter`. The four returns (three turned back, one crossed) belong to the saved `43.20` line. From the price field, `n` saves the level and opens an alert draft for separate confirmation.

![FPT level editor with an unsaved 43.80 line above the saved 43.20 level and its four returns](../../images/stock-chart-your-level.png)

### Indicator lower panes & Event marks
Rotate the bottom panel through **Volume**, **RSI14**, **MACD histogram**, and **Relative strength (`vs VN-Index`)**, while **`EVENTS`** below explains `E` ex-dividends and `▲`/`▾` ceiling/floor closes:

![Stock Chart showing vs VN-Index lower pane and E ex-dividend and ceiling close markers](../../images/stock-chart-lower-pane.png)

### Adjusting a protective stop or target directly on Chart (`Move the stop`)
Adjust your **stop** or **target** visually against candlesticks and support lines, with an automatic **`ATR14` usual-day check** (`▲ this stop is 0.5 of one under the last price · breached 23 of last 60 sessions`) before anything commits — paired bracket stops and targets update atomically:

![Moving a stop on the Chart with ATR usual-day check before confirming with Enter](../../images/stock-chart-move-stop.png)

---

## 3. Book

Open **Book** to see the best bids and asks available from the public feed. The price ladder shows what other traders are offering. Your paper account determines how many shares you can sell.

![GEX order book showing a stop for all 5,600 shares at 26.80, no free shares and a hypothetical purchase averaging 27.47](../../images/stock-book.png)

**Why does Book say “No free, settled shares” when you hold 5,600 GEX?**

The active stop at `26.80` already reserves all `5,600` shares. You have **0 shares available for another sell order**, even though buyers are bidding `27.40`. Check **Can sell** in [Paper → Positions](paper.md#1-positions--detailed-holdings--can-sell) to see how many shares are free.

- **If you bought 5,600 more** estimates a separate purchase. The visible asks cover `3,200` shares at `27.45` and the remaining `2,400` at `27.50`. That averages `27.47`, about `0.3%` above the last price. The estimate places no order.
- **Balance** shows `47,700` shares on the bid side and `23,700` on the ask side. Buyers account for `67%` of the volume at the three visible levels on each side. Orders can change before a fill, and larger orders can reach prices beyond those levels.
- **Foreign investors** shows net foreign trading and remaining room. **Near the price** lists resistance at `28.30` and `28.90` and support at `26.90` and `26.10`.

---

## 4. Technicals, Grade factors & Model answer

**Purpose:** Show every scoring factor (`FOR AND AGAINST`), displayed reading, score bar, **`WHAT WOULD CHANGE IT`** (rounded thresholds for the selected factor), chronological **`THE GRADE OVER 20 SESSIONS`** history, multi-timeframe trend (`5m`, `15m`, `1D`, `1W`), levels ladder, and non-scored **`CONTEXT`**.

![Stock Technicals tab for FPT showing 7-factor FOR AND AGAINST table, score bars, LEVELS, CONTEXT, and What Would Change It](../../images/stock-technicals.png)

**What each section shows (illustrative `FPT` synthetic screen):**
- **Header strip:** Headline letter grade (**`Grade B+ · score +3.5 of 7 factors · daily 13 Nov`**, explicitly noting *"A summary of the rows below, not a forecast"*).
- **`FOR AND AGAINST · daily bars` (table):** Shows all 7 weighted factors (`Price vs MA20` `+1.0`, `Price vs MA50` `+1.0`, `MA20 vs MA50` `-1.0`, `RSI14 63.52` `+1.0`, `MACD histogram +0.4055` `+1.0`, `Volume 4.9M · 1.1×` `0.0`, `Foreign flow net buying · +760,000 shares` `+0.5`), their `READING`, `SIDE`, and score bars. The close and MA50 both display as `45.10`. The calculation uses more precision, so the close can score above MA50 even when the displayed difference rounds to `0.0%`.
- **`LEVELS` (bottom-left) & `CONTEXT · not in the score` (bottom-right):** Resistance (`45.85`, `45.35`) and support (`45.10`, `45.00`) ladder around `45.10 now` plus **`ATR14 1.30 (2.9%)`**, beside unscored background context (`Trend strength ADX14 36.5 strong trend`, `On-balance volume rising over 5 sessions`, `Quote vs prev close 44.55`).
- **`WHAT WOULD CHANGE IT` & `THE GRADE OVER 20 SESSIONS`:** With the other rows held fixed, a close in the narrow neutral band around MA20 (displayed as `43.16`) changes the contribution from `+1` to `0` and the total from `+3.5` to `+2.5`. Below that band the factor contributes `−1`. The history uses saved daily bars and excludes past foreign flow.

### Factor rules & flip thresholds (`e` from Summary)
Press **`e`** on Summary (or `PgDn` in **Technicals**) to view **`WHAT WOULD CHANGE IT`** alongside chronological **`THE GRADE OVER 20 SESSIONS`** directly inside Technicals, and press **`Enter`** on any factor to expand its scoring rule in plain words (`Esc` collapses the guide first):

![Why this grade inside Stock Technicals showing What Would Change It close threshold and 20-session grade history](../../images/stock-why-grade.png)

### Optional Model explanation (`Ask the model`, paid per request)
Press `e` on Summary or Technicals for the free local score. **With a model configured, pressing `M` on either tab or entering `:agent explain` can start a paid request immediately.** The model can receive the score, quote context and up to three recent stored news items. `Esc` can cancel a pending request, but a call already sent may still cost money. Read saved answers for free with `:agent history` or `:agent history FPT`.

Compare **Facts** with the readings saved for that request. Check the last trade separately from the reference price, even when equal. Read MA20 and MA50 against their own labels. In the FPT example above, `63.52` is the RSI14 reading, `+1.0` is its contribution, `+3.5` is the total and `B+` is the grade. A later quote or grade can differ. Treat **Interpretation** as the model's reading of that evidence.

![Saved model explanation screen separating checked Facts from Interpretation](../../images/stock-model-answer.png)

---

## 5. Trades

**Purpose:** Inspect who drove matched trades (`Buyers lifting offers` vs `Sellers hitting bids`), where volume clustered across prices, and large block prints during today's session.

![Stock Trades tab showing aggressive buyer vs seller volume, volume-at-price histogram, large prints, and trade tape](../../images/stock-trades.png)

**What each section shows (illustrative `GEX` synthetic screen):**
- **`TODAY'S TRADES` coverage bar:** Shows total session volume (`4,210,300 shares`) and **what slice the public KBS feed delivered** (`last 12%: 14:10 to 14:45`), so you never mistake a partial tail window (such as 381K matched shares late in the afternoon) for the buying/selling balance of the whole 4.21M-share day.
- **`WHO PUSHED THE PRICE` (top-left):** Compares buyer-initiated trades (`Buyers lifting offers 118,400`) vs seller-initiated trades (`Sellers hitting bids 262,900`), while isolating `14:45 closing auction` volume (`no side`).
- **`WHERE THE VOLUME TRADED` & `LARGE PRINTS` (middle/bottom-left):** Horizontal volume-by-price histogram (`← close`, `day's low`, plus whether your `stop` and `cost` sit below the range) above prints over **`10× the usual trade`**.
- **`LATEST` (right):** Tick-by-tick matched print tape (`TIME`, `PRICE`, `SHARES`, `SIDE`); press `f` to filter strictly to large prints.

---

## 6. Backtest preview

**Purpose:** Compare four fixed strategies (`MA cross 20/50`, `Bollinger reversion`, `20-day breakout`, and `RSI under 30, exit over 70`) on this stock's saved daily bars from the exact same post-warmup start beside **Holding** and your open paper position (`YOUR OWN TRADE`) — fetching nothing and saving no clutter. *(Columns match [Lab → Backtest Compare](lab.md#2-backtest-would-a-rule-have-worked); see [Backtesting theory](backtesting.md).)*

![Stock Backtest tab showing 4-rule comparison table against Buy-and-Hold and open paper position](../../images/stock-backtest.png)

In the synthetic **`FPT`** example above (`Fri 01 May to Tue 27 Oct`), `MA cross 20/50` lost `-2.4%` (`+0.4 pts` vs Holding `-2.7%`, with a smaller `-5.5%` worst drop), while `RSI under 30, exit over 70` lost `-3.8%` (`-1.1 pts`) and the other two rules stayed flat in cash (`0` trades). **`YOUR OWN TRADE`** shows an active `100 FPT` holding entered `Tue 01 Sep` at `42.00` (`+24.7% at saved close, before exit costs`) overlapping `21` of the rule's `57` held sessions — too few trades (`<= 2`, vs `30` minimum) to prefer a mechanical signal over holding.

---

## Daily prices (`:history CODE`)

**Purpose:** Browse every saved daily OHLCV bar on your computer (`newest first`), verify trading-window performance since your first buy, and spot annotated event days quickly.

![Daily prices screen showing daily OHLCV table, summary stats, and trading notes column](../../images/stock-daily-prices.png)

**What each section shows (illustrative `GEX` synthetic screen):**
- **Period summary (`SINCE FIRST BUY`):** Tracks sessions elapsed (`20 sessions`), later entries, and `%` gain from average cost (`w` switches to the whole saved window).
- **Columns & `NOTES`:** Shows `DATE`, `OPEN`, `HIGH`, `LOW`, `CLOSE`, `CHANGE`, `VOLUME`, plus automatic annotations in **`NOTES`** (`1.6×` / `2.1×` usual volume, highest close since buy, or stop moves like `you moved the stop 26.00 -> 26.80`; press `n` to filter strictly to annotated days, `x` to export).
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
| `M` | In RC9 and RC10, request a paid score explanation immediately on Summary or Technicals when configured |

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
