# 2 · Market

> **Archive · RC9 and RC10.** [Open the current guide](../../README.md). Some [older shortcuts](../../safety-and-data.md#shortcuts-that-can-send-immediately) can incur charges without confirmation.


**Purpose:** Follow live Vietnamese market prices across your watchlists, organize stocks into groups, read matched financial news and foreign investor flows, spot technical signals or sector moves, manage price alerts, and run a calm 2-minute Daily briefing after the close.

---

## Use cases & user stories (Benefits)

- **Watching live movers without juggling windows:** *"I follow 10 bank and tech stocks and want live quotes, intraday candles, 7-factor grades, headlines, and foreign flow all updating together in one place."* → The **Market board** links all six panels cleanly as you step down your watchlist.
- **Seeing the market mood at a glance:** *"When VN-Index drops, I want to tell whether selling is hitting every industry or only one sector — or quickly scan my active watchlist group for technical signals."* → **Sector heat map** shows industry breadth, and **`S`** opens **Find** pre-scoped to the active watchlist group.
- **Stepping away from the screen safely:** *"I can't stare at quotes all day. Tell me when FPT drops near support or crosses MA20."* → Set rule-based **Alerts** with clear distance readouts in **Alert inbox**.
- **Two-minute end-of-day review:** *"Show me only what moved, changed grade, or approached a stop since my last check."* → Run the **Daily briefing** and advance your baseline only when you finish reviewing.

---

## 1. The Market board

Select a symbol in **Watchlist** to update its quote, chart and grade. Press `Enter` there to open **Stock**. The footer changes with the focused panel.

![Market board with DIG selected, grade C down from B, a saved stop at 9.00 and the Enter stock shortcut](../../images/market-board.png)

### What each panel means (worked example: `DIG`)

- **Watchlist** shows DIG at `9.63`, down `0.15` (`1.5%`) for the day. The dot marks a change since your last review. `C↓` means the grade fell. The feed was observed at `10:42:06`, with no exchange timestamp supplied.
- **Stock** shows the previous grade `B` and a paper holding of `1,000` shares at `9.20`. The holding is up `4.7%` on cost even though the daily change is negative. The saved stop is `9.00`, below support at `9.50`. When fresh market depth is available, **Order book** can appear here instead.
- **Candle** shows 30 one-minute bars from `10:12` through `10:41`, with `VWAP 9.71`, `MA20 9.65` and `MA50 9.70`.
- **Why grade** breaks down the daily grade into seven factors. The three positive contributions total `+3`, the negative ones total `−2.5` and volume is neutral. The separate timeframe strip shows `N/A` here.
- **News** lists matched headlines. The first story concerns PNJ even though DIG is selected above.
- **Foreign flow** shows net shares traded today. Foreign investors sold a net `124.7K` DIG shares and bought a net `4.3K` HPG shares.

On compact **80×24** terminals the board omits borders and `TODAY` sparklines. After hours, check the time shown with the saved quotes.

### Sector Heat Map (`H`) & Group Scanning (`S` → Find)
- **Sector heat map (`H`):** Replaces **Foreign flow** with the equal-weighted average daily change and stock count for each tagged industry. In this example, Banking is up `1.2%` on one stock, while Real Estate is down `1.0%` across two. *(Pressing **`S`** from the Market board opens **Find** directly pre-scoped to the active watchlist group to scan for technical signals across its symbols.)*
- **Interpretation cautions (`Market` panels):**
  - **Sector averages & missing sector tags:** Any stock without an assigned sector tag is **excluded** from sector averages, and a tiny ticker can swing an equal-weighted small sector average just as much as a mega-cap leader. Tag your stocks under **Records → Sectors** (`vnt sectors import`) first.
  - **Partial news & foreign-flow coverage:** `NEWS` shows recent matched headlines only (not full company disclosures), and `FOREIGN FLOW` reflects the public intraday window available — compare across multi-day windows (`Stock → Summary`) before reacting to one headline or one hour of flow.

![Sectors replaces Foreign flow, with Banking first and Real Estate last](../../images/market-sector-heatmap.png)

### Focused News reader
Press `N` to focus **News**. The marker moves to the PNJ story and the line below the panels shows the headline, CafeF and `15m ago`. Use `↑` or `↓` to select a story, then `Enter` or `o` to open its link. On a grouped row, `Enter` narrows the list. Use `W` to filter to your watchlist and `D` to change the time window.

![News focused on the PNJ gold price story from CafeF, with Enter/o open in the footer](../../images/market-news-focused.png)

---

## 2. Alerts (New alert & Alert inbox)

**Purpose:** Watch price levels or technical thresholds automatically while `vnt` is open so you never chase moves late. **Alerts only notify you — they never place orders.**

### Setting an alert with price context
When creating a new alert on a stock, `vnt` displays the stock's current price and nearby support/resistance levels so you can place triggers cleanly on valid ticks:

![New alert creation screen showing trigger rule choices and reference price context](../../images/market-new-alert.png)

Supported triggers:
- **Price above / below:** Live price crosses a chosen price level.
- **Cross MA20:** Daily close crosses above or below the 20-day moving average.
- **RSI above / below:** 14-session RSI crosses a chosen level (`1–99`).
- **Volume spike:** Trading volume exceeds a chosen multiple of the 20-day average.

### Managing triggered & waiting alerts (`Alert inbox`)

![Alert inbox showing fired alerts at top and waiting triggers with live distances below](../../images/market-alerts.png)

- **`FIRED`** sits at the top (`●` marks unread) showing when it fired, the trigger price, and current price.
- **`WAITING`** tracks every active rule alongside **`DISTANCE`** (e.g., `+1.9% to level`) so you know immediately which watches are getting close. When a trading day reaches the closing transition (`14:45` post-close or `15:00` closed), `vnt` performs a single daily-bar refresh bypassing the normal 5-minute cooldown so end-of-day indicator alerts reflect the official close promptly (subsequent refreshes retain the 5-minute interval). *(Alerts only check live quotes while `vnt` is open; moves while closed are not replayed. Start with `--notify bell|desktop` or run `:notify` to opt into local alert notifications, rate-limited to one per 30 seconds.)*
- **Alert lifecycle example (`trigger → fired → acknowledge/re-arm`):**
  1. **Set trigger:** Press `n` on `FPT` (`54.00`), pick `Price below 52.50` (`SUPPORT`), and save while checking valid tick steps.
  2. **Fired notification:** If live quotes touch `<= 52.50` while `vnt` is open, `FPT` moves from **`WAITING`** to **`FIRED ●`** (and chimes once if `:notify` is on).
  3. **Acknowledge or re-arm:** Inspect `FPT` (`Enter`), press `u` to mark read (`●` clears), `R` if you want to arm the same watch again after a bounce, or `D` (`y` confirms) to delete it.

---

## 3. Daily briefing

**Purpose:** Replace chaotic scrolling with a calm **2-minute daily check**. Unlike live quotes, the Daily briefing compares today's saved daily closes against your **last reviewed baseline** — folding unchanged stocks out of the way.

![Daily briefing Summary showing portfolio change, needs-you count, changed stocks, and folded unchanged rows](../../images/market-briefing-summary.png)

### Example evening briefing flow
1. **Summary table:** Check the top equity strip (`514.15M ₫`, `▲ +14.15M ₫ since start`), **`NEEDS YOU`** warnings (e.g., holdings lacking an armed stop order), and stocks flagged under **`WHAT CHANGED`** (a `>= 2%` price swing, grade change, approaching stop, or upcoming event).
2. **Stock review:** Open any mover to inspect **60 sessions of closes**, **10-session foreign flow**, **20-session relative strength vs VN-Index**, a visual **`stop ──●─────── target`** gauge, your last decision note with how price moved since then, and record a new judgment note (**Watch closely**, **No change**, **Review my plan**, **Plan to act**) without placing any order:

![Briefing stock review showing what changed, 60-session sparkline, position stop gauge, foreign flow, news, and Decide selector](../../images/market-briefing-stock.png)

3. **Whole-book exposure check:** Check overall portfolio weight, biggest holdings/sectors, and stop protection across your entire book in one view:

![Briefing Book screen summarizing total equity, exposure weights, and stop protection](../../images/market-briefing-book.png)

4. **Mark reviewed:** Lock today's close as tomorrow's baseline only when you explicitly confirm (`view-only` browsing never resets your baseline):

![Briefing Mark reviewed confirmation recording today's baseline](../../images/market-briefing-mark.png)

### Optional AI Research brief (`a`, paid per request)
Press `a` in Daily briefing or use `:brief agent`. Reopening an available saved brief is free. For a new brief, review the model, estimate and up to five focus stocks. Press `p` before typing to choose stocks. Type `send` and press `Enter` only when ready.

**What can leave your computer.** The request can include saved changes, headlines, position details and notes, plus other stock symbols. Even with just one pinned stock, the provider can receive a summary of the entire paper portfolio, company events, notice text and market closures. RC9 and RC10 do not list all these extras in the preview. The same scope applies to a new CLI brief.

![Saved FPT brief with a 46.80 close, B+ grade, numbered evidence and decision and rating shortcuts](../../images/market-briefing-agent.png)

In this offline example, press `e` to check the sources. `[1]` is FPT’s saved close of `46.80` and `[2]` is its `B+` grade. **Observed** reports the grade. **Tension** explains why individual signals may disagree. **NOT READ** lists stocks outside this brief, here `ACB` and `BID`.

On the completed brief, `Enter` opens the selected stock, `d` records a decision and `u` rates the brief. Press `A` to review a new request before regenerating.

---

## How to open and use Market (Controls)

Open **Market** via `F3` → `2`, `:market`, or `2`/`Esc` from Today. Open **Alert inbox** with `:alerts` (or `A` on the board) and **Daily briefing** with `:brief` (or `v` on Today).

### Market board keys

| Key | Action |
|---|---|
| `↑` `↓` | Select a stock in the Watchlist |
| `Tab` | Cycle panel focus and check the footer for available actions |
| `Enter` | Open **Stock** from Watchlist or the selected story from News |
| `1` `5` `F` `4` `W` | With Candle focused, switch to `1m`, `5m`, `15m`, daily or weekly |
| `'` | With Candle focused, cycle the lower pane (`Volume`, `RSI14`, `MACD`, `Stochastic`) |
| `L` / `V` / `M` | Toggle prev-day H/L/C lines, VWAP, and pivots/Fibonacci on the board chart |
| `a` / `D` | Add / remove a stock in the active watchlist group |
| `K` / `J` | Reorder stocks manually up / down |
| `s` `p` `v` `m` | Sort by code, % change, volume, or manual order |
| `G`, `[` `]` | Manage watchlist groups (`n` new, `r` rename, `D` delete); switch prev/next group |
| `S` / `H` | Open **Find** for the active watchlist group / toggle **Sector heat map** |
| `N` | Focus **News** (`D` 1/3/7/30 days, `R` relevance/time, `W` watchlist filter, `:news export`) |
| `e` / `t` | Open full **Why this grade** breakdown / recent **Trades** prints |
| `n` / `A` | New alert on selected stock / open **Alert inbox** |
| `C` | Start a blind **Chart study** on this stock |
| `B` / `X` | Open Paper BUY / SELL order ticket |
| `P` / `1` | Open Paper portfolio / open Today from Watchlist |

### Alert inbox & Daily briefing keys

- **Alert inbox:** `Enter` open stock · `u` mark read · `n` new alert · `R` re-arm (asks first) · `D` delete (asks first) · `f` filter (`waiting` / `fired` / `all`).
- **Daily briefing:** `f` fetch fresh daily bars · `Enter` stock review · `b` whole-book summary · `d` decision note · `D` decision log · `m` mark reviewed (`y` confirms) · `a` AI research brief · `x` export JSON.
