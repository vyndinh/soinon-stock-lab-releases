# Lab · Practise on historical data

[User guide](README.md) · [Glossary](stock-terms.md) · [Safety and permissions](safety-and-data.md)

Press `F3` then `6`. [Strategy Preview](strategy.md) uses made-up stocks to explain allocation. Lab tests past prices. A standard single-stock run fetches daily prices over the internet. A test opened from Find uses saved daily prices. Check the dates and assumptions before comparing results.

## Try your first backtest

A backtest asks what would have happened if you had followed a rule in the past. You can read the example below even if **Recent work** is empty. The test has its own simulated money and leaves your Paper account alone.

1. On Lab Home, press `1` for **Backtest**. On **Run**, use `↑/↓` to select **Stock**. Press `Enter`, replace the code with `FPT` and press `Enter` again.
2. Use `←/→` on **Rule** to choose **MA cross 20/50**. This rule buys when the 20-day average price crosses above the 50-day average and sells when it crosses back. Choose **Last 2 years** under **Period** and use `s` to select **unit** sizing if needed.
3. Press uppercase `R` to **review** the test. Check the stock, dates and costs. With **Run backtest** selected, press `Enter` to fetch prices, run the simulation and save a summary. To stay offline, press `Esc` and follow the pictures instead.
4. Look for **Result**. Compare **The rule** with **Holding** (buying once and keeping the shares). Then check **Worst drop** and the number of trades. Your dates and prices can differ from the illustration.

**No result yet?** Each daily bar represents one trading session. The example needs 51 bars to calculate its starting indicators before testing begins on bar 52. If the download fails, check your connection. If there are too few bars, try a longer period with available history. A short history may be enough to start but still produce no trades. You can [read the example](#2-backtest-would-a-rule-have-worked) without downloading anything.

## 1. Lab Home

**Recent work** fills in as you save results. Use the dates and stock code to find a previous test.

**Choose a question first.** To test the same entry repeatedly, choose Backtest. To see what you would do without seeing tomorrow, choose Replay. Under Recent work, FPT’s −8.8% is the rule result. Read the holding column alongside it to see how simply keeping FPT would have done.

![Lab Home showing a saved four-trade FPT moving-average backtest, its return versus holding, and the small-sample warning](images/lab-home.png)

<details>
<summary>When do Backtest, Replay and Paper use different prices?</summary>

### Comparing `vnt` decision & execution clocks

| Workflow | Signal / Decision clock | Execution & fill price | Which prices stay hidden? | Orders / Cash changed? |
|---|---|---|---|---|
| **Live Paper (`5`)** | Live session quotes & saved stops | Executable quote (`≤ 60s` fresh), queue depth, real `T+2 13:00` | Future bars don't exist yet (live market) | Paper cash, positions, and open orders |
| **Backtest (`Backtest`)** | Completed daily close (`T`) | Queued for **next eligible open (`T+1`)**, defers limit-locked bars, enforces `T+2` | Historical window already visible (beware hindsight / over-tuning) | Simulated test ledger only (zero Paper changes) |
| **Manual Replay (`Replay`)** | One session open at a time | Fills at **today's revealed open** (`T+2`, fees/tax, optional copied Paper guards) | Today's `H`/`L`/`C` + all future days hidden until closed | Isolated `100M ₫` Replay ledger only |
| **Chart Study (`Chart study`)** | Revealed daily closes (`-30…0`) | Directional call (`BUY`/`WAIT`/`SELL`) at current bar; **no real execution** | Future bars ahead (`20 bars hidden` by default) | **None** (`no orders`, `no cash`) |

</details>

---

## 2. Backtest (`Would a rule have worked?`)

**When does the trade happen?** The rule needs the closing price to decide. It can trade at the next eligible opening price. If a stock is locked at its price limit, the fill may have to wait longer. The example includes commission, sell tax and slippage (the difference between the expected and simulated execution price). For assumptions and limitations, see [how backtesting works](backtesting.md).

**Follow the first trade.** The averages cross, the rule buys at 53.00 and it exits at 52.00 when they cross back. That row loses 2.4% including costs. Across four trades the rule loses 9.2%, 2.2 percentage points worse than holding. Even with shares held on just 46% of days, its largest fall from a previous high reaches 12.1%. A signal can wait for an eligible fill.

![Lab Backtest Run view comparing rule and holding sparklines, return metrics, exit reasons, and OTHER RULES including RSI under 30, exit over 70](images/lab-backtest.png)

<details>
<summary>Quick check · The rule held shares on fewer than half the days. Did it lose less than holding?</summary>

No. It lost 9.2% against 7.0% for holding. Its worst fall was also larger (12.1% versus 9.1%). Four trades tell you what happened here, but they give little evidence about other periods.

</details>

**What changes with sizing?** Press `s` on Run to switch from unit sizing to a simulated account that buys in lots of 100 shares. Unit sizing shows how the rule compounds gains and losses without that lot constraint. With 100 million ₫ and 100-share lots, a purchase must fit both cash and risk limits. Rounding down can leave money idle. The minimum fee can weigh especially heavily on a small trade.

![Lab Backtest completed 100-share account run showing editable settings beside returns, fees, ending cash and individual trades](images/lab-backtest-sizing.png)

This completed example starts with **`100 M ₫`**, a **`100%`** position cap, **`2%`** risk setting and **`50,000 ₫`** minimum commission. The right side shows **`91.2 M ₫`** ending equity, **`-8.8%`** return versus holding's **`-7.0%`** (**`-1.8 pts`**), and `4` trades. `Fees paid` separates commission (`1,102,500 ₫`), sell tax (`364,000 ₫`) and slippage (`367,500 ₫`); `Skipped buys` explains whether lot/risk limits or unsettled cash prevented entries. **Four trades are too few to judge a rule.**

The next image is a separate, smaller-position example: **`50 M ₫`**, **`25%`** position cap, **`1%`** risk and **`25,000 ₫`** minimum commission. Changing these assumptions changes both the quantities and the result:

**This run uses different settings.** A 25% cap on 50 million ₫ allows at most 12.5 million ₫ per position before other limits. Whole lots can leave more cash unused. The account ends near 48.9 million ₫, down 2.2%, with a worst drop of 2.8%. It beat holding by 4.8 points while still losing money.

![Lab Backtest Run view using 100-share account sizing showing ending cash, fees paid, and individual fills](images/lab-backtest-result-sizing.png)

**What the `100-sh account` Run screen shows (`s` toggles between `unit` and `100-sh account`):**
- **`WHAT TO TEST` (left):** Select `Stock`, `Rule`, `Period` (`1y` / `2y` / `5y` / custom), `Costs`, **`Sizing`** (`unit` compounding vs `100-sh account`), **`Cash`** (`50 M ₫`), **`Max pos`** (`25%`), **`Risk`** (`1%`), **`Min fee`** (`25,000 ₫`), and **`T+2`** (`T+2 settled` vs `immediate`, where `immediate` reuses sale proceeds right away as a simplified backtest assumption without simulating Paper's `T+2 + advance` policy or financing fees).
- **`RESULT` & `TRADES` (right):** Compares `Return`, `Worst drop`, `In the market`, and `Trades` beside `HOLDING` and `DIFFERENCE`, then shows exact cash & settlement state (`Account: 50 M ₫ -> 48.9 M ₫ equity`, `T+2 pending`), exact `Fees paid` (`comm`, `sell tax`, `slip`), `Skipped buys` (`lot/risk`, `T+2 cash`), and trade exit notes (`sold: averages crossed back`).

### The four built-in strategies

| Rule | Buys when (signal at close → fills next open) | Sells when |
|---|---|---|
| **Moving-average cross 20/50** | `MA20` crosses above `MA50` | `MA20` crosses below `MA50` |
| **20-day breakout** | Close > prior 20D high on volume `> 1.5×` 20D avg | Close < prior 20D low, or `>= 5%` below entry (uses closes) |
| **RSI under 30, exit over 70** | `RSI14` closes below `30` | `RSI14` closes above `70` |
| **Bollinger reversion** | Close below lower 20-day Bollinger band (`-2 SD`) | Close above upper Bollinger band (`+2 SD`) |

From **Run**, you can inspect **d details** (full statistical report including **Profit factor**, **Return ex-best**, **MaxDD intrabar/trade**, **Sharpe ratio**, and **Degraded fills**), switch to **Saved runs** to reopen past results without recalculating, or switch to **Compare**:

### Reopening Saved runs

Switch to **Saved runs**, select a row with **↑/↓**, and press **Enter** to inspect its saved result. This list is separate from the **Run** screen; opening it does not start another backtest.

**Watch the sort key.** A rule that loses 2% when holding loses 7% is five points ahead and can rank highly. Check the period and sizing, then rerun entries marked with an older calculation before comparing them with current results.

![Saved Backtest summaries with green positive returns, red losses, and a selected row preserving its result colors](images/lab-saved-runs.png)

This separate example shows three older saved summaries. The selected `SSI` row returned **+4.2%**, or **+1.3 percentage points** above holding. `HPG` returned **−2.1%** in red but **+0.4 points** versus holding in green: it lost money while losing less than holding did. The `›` marker identifies the selected row. **▲** warns that a record uses older definitions; compare rankings only when stocks, dates, costs and execution assumptions are compatible.

### Review a saved run

**Read the gap in points.** The rule lost 32.3% and holding lost 25.5%, so the rule lagged by 6.8 percentage points. One trade falls well short of the 30 needed here. This summary lacks the original curve, trade list, open-position details and lock counts. Missing details cannot establish that no delays occurred.

![Saved backtest and run settings](images/lab/saved-run.png)

### Arriving from Find (`FROM FIND`) & reading `RUN DETAILS` (`d`)
When you press **`b`** on an eligible single-signal match in **Find** (`Oversold`, `Golden cross`, or `Breakout` in Pick v3 / Idea 4 v2 without a liquidity minimum), Backtest opens with that stock, rule, 2-year window, and paper cost profile prefilled — **waiting cleanly until you press `R` to run** (if you already had an edited or unrun setup open, Backtest asks whether to **Keep** or **Replace** it first):

![VHM Oversold setup from Find with R to run, s for sizing and P for the shared pool](images/lab-backtest-from-find.png)

This VHM example starts from **Oversold**, a separate search from the HPG Breakout example in [Find](find.md). **WHAT R WILL TEST** covers one stock over its saved history. Check the period and costs before running. Use `s` to change sizing or `P` to open the separate shared-pool test.

Pressing **`d`** after running opens the unified **`RUN DETAILS`** page, grouping four audit sections together:
- **`FROM FIND`:** Provenance banner when handed off from Find (`Scope: One stock`, not a market-wide historical scan).
- **`DATA USED`:** `Asked for` dates vs actual `Saved bars`, `51 warm-up bars`, `Left out` unfinished session bars, and any price gaps.
- **`RESULT IN NUMBERS`** shows how costs and open positions affect the outcome. Just three trades closed here.
- **`FILLS`** lists signals, execution dates and delays. Use `PgDn` for more data notes.

**Separate three stages.** The VHM buy signal came on 24 March. It filled on 25 March at 52.80. Zero locked sessions means the normal wait for the next fill incurred no extra exchange-limit delay. Closed trades lost 4.3% before costs and 5.7% after costs. Including the position still open brings the result to −6.7%.

![VHM Run Details with three closed trades, zero locked-session delays and the first buy and last sell dates](images/lab-backtest-run-details.png)

**Compare** starts the four rules on the same bar after warm-up. A `+blk` marks an exit still blocked at the end. Use `w` for Watchlist, `P` for Shared Pool or `p` for Replay.

**Compare across a row.** The moving-average rule loses 8.8%, falls as much as 11.6% and holds shares 45.8% of the time. The RSI rule loses 12.6%, falls 12.6% and holds shares 52.1% of the time. Check **Band-deferred** for waits at exchange price limits. Neither rule reaches 30 trades. A rule that never traded tells you little about its exits.

![Backtest Compare showing four rules against holding FPT, with each rule below the 30-trade threshold for judging results](images/lab-backtest-compare.png)

### Shared-pool portfolio backtest (`P`)
- **What it means:** Runs one strategy across **`VN30`** or **`WATCHLIST`** using one shared cash ledger, a slot cap (e.g., `Max 5 slots`), `100-sh` round lots, and **`T+2` sale-cash settlement** (`0` network calls; `1` `bps` = `0.01%`).
- **Try it.** Use `Enter` to switch between the summary and individual fills. These examples use synthetic VN30 data. A pool built from today’s members can leave out stocks that disappeared from the index.

**Read the pool as one account.** Starting with 500 million ₫, the five stock results add up to +11,837,330 ₫ after costs. That gives 511,837,330 ₫, up 2.4% against a 6.6% loss for holding. The lead is 9 percentage points, even though the pool fell 18.5% from its peak along the way.

**Where did the other signals go?** Five slots filled and ten signals found no space. None waited for unsettled cash. Each slot can use up to 20% of starting capital. Unspent cash stays in the pool. That percentage measures money committed, while days invested measures time.

![Shared-pool VN30 20-day breakout backtest showing pool equity vs equal-weight hold, slot contention, and contributors](images/lab-pool-summary.png)

**Trace MWG.** The pool bought 1,600 shares on 5 October and closed them on 13 November after a close below the prior low. A zero-day lock means no price-limit delay. The 13.1% trade gain contributed 12,753,760 ₫ after costs, about 2.6% of the whole starting pool. The summary already includes fees and tax.

![Portfolio Pool individual fills ledger and trade P&L](images/lab-pool-fills.png)

---

## 3. Replay (`Could I have traded it myself?`)

Use `:replay new` to choose a stock and dates. A dated command such as `:replay FPT 2026-01-02 2026-03-31 ma-cross` opens review. Adding `manual` at the end skips review and creates the session immediately.

**Purpose:** Practise daily buying, selling, stop placement, and `T+2` cash management one day at a time while future bars stay hidden (`today`'s high/low/close stay locked until you close the day).

**Which results are yours?** Continue resumes FPT on day 14 of 45. Among finished runs, SSI shows you at −1.4% and the rule at +0.6%. The HPG run was driven by the rule, so only two hand-played runs contribute to the personal summary.

![Replay library listing ongoing and finished manual and strategy replays](images/lab-replay-library.png)

### Recommended setup: Blind `Surprise me`
Leaving Stock and Period on **`< surprise me >`** picks a random watchlist symbol and random 45-day window from the past 3 years with **stock name & dates hidden**, testing your genuine skill rather than your memory (`100,000,000 ₫` isolated replay cash; new setups are **manual practice only** while legacy strategy-replay runs stay readable read-only, and you can optionally **copy one Paper account's guards** — stop-on-every-buy, per-stock cap, and drawdown pause):

![Replay New setup configuring Surprise me blind stock, 45-day window, and copied DEMO_01 guards with cap 95% and MA cross 20/50 comparison](images/lab-replay-setup.png)

In the **separate saved Replay examples** below (`cap 25%` copied from a `DEMO_01` account using `20-day breakout` as the comparison rule), you see today's opening price (`39.80` on blind **`Stock A`** after buying `500` shares at `40.56` with armed stop `37.50`), decide (`Buy`, `Sell`, `Save stop`, or `Advance day`), and watch copied **Guards** (`DEMO_01 · stop on · cap 25% · drawdown 10%`) enforce limits deterministically whenever a rule triggers (for instance blocking a `BUY` whenever drawdown is exceeded):

**Value the open position.** The 500 shares bought at 40.56 are worth 19,900,000 ₫ at 39.80. Add that to roughly 79.7 million ₫ in cash to estimate equity. The 380,000 ₫ decline is still open. Closing the day reveals the range and close before you see the next open.

![Replay live session on blind Stock A showing varied candlesticks, armed stop 37.50, unrealized -380,000 ₫, and copied cap 25% DEMO_01 guards](images/lab-replay-session.png)

Once that breakout-comparison run completes, Replay reveals `FPT` (`Mon 19 Jan to Fri 20 Mar`) and compares **You (`+0.8%` · `1 trade` · `Worst drop 4.0%`) vs The rule (`-6.4%` · `1 trade · 20-day breakout` · `Worst drop 11.5%`) vs Holding (`+3.7%` · `Worst drop 17.4%`)**, bar-by-bar decision timing (`YOUR DECISIONS BESIDE THE RULE`), copied **`Guards from DEMO_01`**, and **`YOUR REASONS`** side-by-side:

**Read all three outcomes.** The account grew from 100,000,000 ₫ to 100,769,625 ₫, about +0.8%. That beat the rule’s −6.4% but trailed holding FPT at +3.7% over the same 45 days.

![Replay finished result on FPT comparing You (+0.8%) against The rule (-6.4% breakout), Holding (+3.7%), bar-by-bar choices, and Worst drop](images/lab-replay-finished.png)

---

## 4. Chart study & Regime Packs (Blind bar-by-bar reading)

**Purpose:** Focus purely on **reading price, volume, levels, and indicators** — no cash, no orders, faster to repeat than Replay (`▌STUDY · no orders`). Pressing **`C`** (on Board, Stock chart, or Lab Home) opens the **Chart Study hub**: `New study`, `Study your trades`, `Saved studies`, and **`Regime packs`**. Pressing **`t`** inside **Idea Check** also launches a blind drill directly.

### Step 1: Set up a study or launch a `Regime pack`
- **Single study:** Choose a specific stock or let `vnt` pick blindly (`Hide name, dates: Yes` shows **`Stock A`** and relative day numbers `-30 … 0`), select overlays (`MA20`, `MA20 + MA50`, or `Bollinger`), choose a lower pane (`RSI14`, `MACD`, `Stochastic`, `vs VN-Index`, `Foreign flow`, or `None` — volume always shows), and leave **Limit days** on (`60` bars required before start + `20` hidden bars ahead; **`Ctrl+L`** opens the **History library**).
- **Regime packs (`5` windows):** Drill 5 blind windows (`Stock A–E`, 60 visible + 20 hidden bars each) categorized strictly from pre-reveal bars `0..59` into **`Uptrend`**, **`Downtrend`**, or **`Sideways`** across `Saved history`, `VN30`, or `VN100`:

![Chart study setup choosing blind mode, overlays, lower RSI14 pane, and limit-day markers](images/lab-study-setup.png)

![Chart Study Regime Pack selecting Uptrend blind drills across 5 hidden stocks](images/lab-study-regime-pack.png)

*(In blind studies, `Foreign flow` shows buying days only without VND amounts that could give away mega-cap stocks, `vs VN-Index` hides raw index point levels so dates stay masked, and confirmed ex-dividend bars mark `◆` on revealed bars only.)*

### Step 2: Inspect revealed bars (`←` `→`), record a call (`Tab` / `Enter`), then reveal (`n` / `Space`)
Notice **`20 bars hidden`** hides the future completely. Chart study cleanly separates **inspecting past bars** from **revealing future bars**:
- **`←` `→`** moves an inspection marker across already-revealed bars (`End` returns to the latest revealed bar) without truncating the chart.
- **`Enter` or `Tab`** opens the **`Call`** / **`Stop`** / **`Target`** / **`Reason`** editor on the active chart (pressing **`Enter` inside the editor** records the call, preventing accidental one-key default `BUY` calls).
- **`n`** reveals the **next 1 hidden bar**, and **`Space`** reveals **5 bars** (`Esc` pauses cleanly and asks `Record`, `Discard`, or `Keep editing` if a call draft is open).

At day `6` (with `14 bars hidden` ahead and drawn level `L1 50.00` live on the right), read `MA20 52.64`, `close 54.00`, `RSI14 57`, `volume 0.9×`, and `ATR14 2.21`, then open the editor. This screenshot shows an unsaved `BUY` draft already filled with Stop `49.00`, Target `58.00`, and the reason “Support held; stop below the level.” Nothing is recorded yet: press `Enter` inside the editor to record it before revealing more bars:

![Chart study blind Stock A canvas at day 6 with 14 bars hidden, drawn level L1 50.00 ±1% live touches, and an unrecorded BUY draft with stop 49.00, target 58.00 and a reason](images/lab-study-call.png)

### Step 3: Step forward, draw levels (`d`), inspect `Level touches` & `Explain`
After recording **`BUY at 54.00`** with `stop 49.00` and `target 58.00` on day `6`, press **`Space`** to reveal `5` more bars (`day 11 of 20 · 9 bars hidden`). The canvas now shows the green entry marker (`▲`), dashed **`T 58.00`** and **`S 49.00`** lines, updated `L1 50.00` touch outcomes (`1 return: 1 turned back · 1 gap`), and **`YOUR CALLS · 1`** above the day-11 call summary (`close 46.08`):

**Step through day 11.** The horizontal stop at 49.00 is above the revealed close of 46.08. An earlier call can still be on the chart even after price crosses its level. Advancing one bar reveals day 12 and leaves eight bars hidden. The drawing creates no order.

![Chart study blind Stock A stepped to day 11 with 9 bars hidden showing recorded day-6 BUY at 54.00, dashed stop/target lines, and gap crossing L1 50.00](images/lab-study-stepped.png)

- **Draw mode (`d`) & `Level touches` (`±1%` zone):** Press **`d`** to enter drawing mode on revealed bars (`h` horizontal level, `t` trendline, `n` one-line note, `m` temporary swing measure, **`x` on a drawing followed by `y` confirms deletion** — up to 20 saved drawings per study). Pressing **`Enter` on a drawn horizontal level** (or **`l` in Review**) shades its **`±1%` zone** and lists every revealed visit (`turned back`, `crossed`, `crossed on a gap`, or `still in the zone`, marking visits that began *after* you drew the level with `•`):

![Chart study Review Touches tab shading 47.20–48.16 around the 47.68 level, with one crossed visit](images/lab-study-level-touches.png)

- **`Explain this bar` (`e`):** Summarizes each factor from revealed bars only (`Enter` on any factor explains how it is measured and what it cannot tell you), and transparently marks whether Explain was opened before you recorded your call:

**What evidence supports the explanation?** Day 11 closed at 46.08, below the 20-day average of 50.30. Volume at 1.0× was typical. To tell whether that candle rose or fell during the day, compare its close with its own open. The moving average answers a different question.

![Chart study bar explanation showing plain-English readings from revealed bars only](images/lab-study-explain.png)

### Step 4: Unified 3-tab Review (`Calls`, `Touches`, `Trade`) & Your studies
Once finished, switch Review tabs with `1`–`3` or `Tab`:
- **`[1 Calls]` (separate completed `FPT` study example):** Shows `+5 BARS`, `+10 BARS`, `+20 BARS`, `FIRST HIT`, `R`-multiple excursions, and the horizontal target (`T ↑ 99.0`) and stop (`S ↓ 40.0`) lines (`l` jumps straight to drawn level touches; descriptive counts only, never a skill score):

**Read across the BUY at 48.31.** Prices fell 6.1% after five bars and 4.3% after ten, then stood 9.8% higher after twenty. Neither 40.00 nor 99.00 was reached. A positive change after a SELL would mean the price rose after the call, counting against that direction.

![Chart study Review of a completed FPT study showing +5/+10/+20 bar outcomes, high/low excursions, and R outcome](images/lab-study-review.png)

- **Why the same call shows `-6.1%` at 5 bars and `+9.8%` at 20 bars (`lab-study-review.png`):** In this separate completed `FPT` example, after committing `BUY FPT @ 48.31` on day `0`, price dipped first to `44.47` (`-8.0%`) on day `6` (`+5 BARS: -6.1%`, `+10 BARS: -4.3%`) before rallying to close at `53.02` (`+20 BARS: +9.8%`, `high 53.82` on day `20`). Neither `40.00` stop nor `99.00` target was hit (`FIRST HIT: neither hit`). Remember: `+5`/`+10`/`+20` figures in Chart Study are **raw close-to-close price observations**, not realized net trading profit after commissions, `0.10%` sell tax, slippage, or `T+2` locks.

- **`[2 Touches]`:** The Calls example above has zero touches. The [separate level example](chart-reading.md#support--resistance-are-zones-1-not-razor-thin-lines) shows one return through a drawn `±1%` zone (`←`/`→` or `[`/`]` switches levels).
- **`[3 Trade]`:** Compares **`YOUR CALL · PRICE OUTCOME`** beside **`ORIGINAL · FROZEN RECORD`** and your written **`REFLECTION`** (`n`) when studying your own **closed Paper trades** (`Study your trades`), noting adjusted study candles vs raw paper fill prices:

**Keep two records separate.** WAIT describes a study choice. The +9.8% is the later price change. The saved paper trade used different dates and raw prices. Buying 100 at 40.00 and selling at 41.00 earned 100,000 ₫ before 12,000 ₫ in fees, leaving 88,000 ₫.

![Chart study review of an own closed paper trade showing frozen trade record, reflection, and price-basis note](images/lab-study-own-trade.png)

In **Your studies** (`S` on Lab Home), `vnt` aggregates across reviewed studies — keeping paused blind studies masked until finished, and comparing your `BUY`/`SELL` counts after 10 bars directly beside **the market's own 10-bar up/down base rate** across all complete 10-bar windows in those studies:

**Count complete observations.** Stock A has revealed one of twenty bars. FPT has twenty bars and three calls. A call near the end can lack twenty later bars even in a finished study. Compare the available count for each horizon.

![Your studies list comparing your calls against the market's own 10-bar base rate across reviewed studies](images/lab-study-list.png)

---

## 5. Guided practice & Agent practice

- **Guided practice:** Examine saved indicator readings from one of the agent's historical decision points, commit *your* action (`Hold`, `Buy 100`, `Buy 300`), choose the top reason, and type why **before** revealing what the agent picked and how price moved over the next 5 and 20 sessions:

**Read both sides before answering.** The 30.00 close above 28.90 supports the trend. Volume of 0.7× means only 70% of average activity. Three supporting readings and two opposing ones leave room for judgment. Save your choice before seeing later prices and the reference response.

![Guided practice answer screen before reveal showing technical facts and your decision draft](images/lab-guided-practice.png)

**Read the reveal in order.** Locate the vertical divider on the frozen chart. Prices to its right came later. The saved reference account has no execution outcome here. The Go rule chose HOLD on the same input. Neither line establishes a profit for your practice answer.

![Guided Practice reveal after saving an answer](images/lab/lab-guided-reveal.png)

- **Agent practice:** Watch the free **Go rule** (or optional paid **Model**) run across a past period inside strict capital limits (`Pause` or `Take over` anytime):

**Check the setup before starting.** This example runs FPT over 20 trading days with 100 million ₫ in simulated capital. Inspect the safety preset for limits on positions and losses. Go rule runs locally. Switching to Model introduces a separate provider cost and consent step.

![Agent practice setup screen configuring stock, period, Go rule or model, and limits](images/lab-agent-practice.png)

Read the [model budget and session terms](safety-and-data.md#sessions-and-retries) before authorizing paid practice. The free example below follows a Go rule. HOLD can mean staying in cash when the account has no shares.

**Why is the account empty?** Five scheduled closes produced five HOLD choices. With no shares initially, each left the position empty. The day count still advanced. Any model budget pays for requests separately from the simulated cash available for shares.

![Completed practice session with five HOLD decisions](images/lab/lab-agent-practice-runner.png)

## 6. Grade check & Idea Check (`Grades (g)` / `Ideas (i)`)

- **What Grade check means (`g`):** Audits statistically whether `A`-graded setups actually beat `D`-graded setups in **your own saved database** over the next `5` and `20` sessions vs `VN-Index` (needs `>= 100` graded sessions; shows **`A − D` spread** and a **90% confidence interval**).
- **What Idea Check means (`i` / `Tab`):** Tests `6` built-in scanner rules across saved **`VN30`** or **`VN100`** names (`0` network calls), reporting **median** `5D` / `20D` outcomes (middle sorted trade result) and `10D` high/low **excursions** (best peak and worst dip during 10 days), deduplicated within `<= 5d`:

**Read group A.** There are 1,200 usable five-session observations and 1,144 twenty-session observations. At five sessions the average edge over the index is 0.21% and 51% beat it. The A-minus-D five-session interval spans zero, so even the direction of the gap is uncertain. A “too few” cell has no reliable estimate.

![Lab Grade check comparing 5-day and 20-day excess returns vs VN-Index across grade buckets A through D](images/lab-grade-check.png)

- **How to read the actual Grade Check intervals above (`A − D` row):**
  - **`next 5` (`+0.33%`, 90% interval `-0.02% … +0.69%`, `spans zero`):** Even though `A`-graded sessions beat `D`-graded sessions on average over `5` days in this saved `38`-stock sample, the confidence interval crosses `0%` (`-0.02%` on the low end) — too noisy over `5` sessions to treat as a reliable separation.
  - **`next 20` (`+1.02%`, 90% interval `+0.21% … +1.85%`, `above zero`):** Across `20` sessions, the `90%` interval sits cleanly above zero (`+0.21%` to `+1.85%`), showing consistent historical separation on **your saved database**. **What it does not prove:** Overlapping 20-session forward windows share many of the same market days (inflating apparent precision), so a positive interval never guarantees future edge, fill feasibility, or survival across changing regimes and trading costs (see [statistical limits in Backtesting](backtesting.md#why-passing-30-trades-does-not-prove-an-enduring-edge)).

**Read the market backdrop at the signal date.** With the index above its 50-day average, 42 signals qualified and 38 had a 20-day result. The middle 20-day return was +6.4%. The median advantage over the index was 3.4 percentage points. The high and low columns describe the path over ten days. Check gaps and exclusions before comparing groups. Leave unavailable benchmark results blank in your own notes.

![Lab Idea Check showing 5-day and 20-day outcomes and 10-day high/low excursions split by VN-Index vs MA50](images/lab-idea-check.png)

![Lab Idea Check showing suppressed regime split notice when fewer than 30 20-day trades exist per cohort](images/lab-idea-check-suppressed.png)

**What each column in Idea Check shows:**
- **`COHORT` & `SIGS` / `20D`:** Setup row (`All VN30 signals`, `VN-Index > MA50`, `VN-Index <= MA50`), deduplicated signal count, and completed `20`-day trades.
- **`5D MED` / `5D EXC` and `20D MED` / `20D EXC`:** Median `%` return over `5` and `20` sessions plus percentage-point excess (`EXC`) vs `VN-Index`.
- **`10D HI / LO`:** Median best peak and deepest adverse dip (`excursion`) touched within `10` days of the signal.
- **`REGIME AT SIGNAL` & `Exclusions`:** Splits `VN-Index > MA50` vs `<= MA50` only when **both cohorts reach at least `30` completed `20D` trades**; otherwise displays `Regime split suppressed: needs >= 30 trades per cohort` (`> MA50: 12, <= MA50: 7`), lists `Exclusions` (`de-clustered <=5d`, `gaps`, `rewrites`), and prints a compact **`Key:`** legend at the bottom summarizing `SIGS`, `20D`, `MED`, `EXC`, and `10D HI/LO`. Press `t` on any setup to launch a blind **Chart Study** drill directly.

---

## How to open and use Lab (Controls)

Open **Lab** via `F3` → `6` or `:lab` (`C` opens **Chart study hub** from Market/Stock/Lab; `:replay` lists saved replays; `vnt backtest portfolio` runs pool mode from CLI).

- **Lab Home:** `1`–`4` start workflow · `g` Grade check / Idea Check · `C` / `S` Chart Study hub / Your studies · `Enter` open work · `p` replay same period · `v` compare · `x` export.
- **Backtest:** `R` review test · `Enter` confirm Run · `↑` `↓` field/rule · `←`/`→` edit · `s` toggle `unit` vs `100-sh account` sizing · `P` **`Shared-pool`** (`←`/`→` rule, `u` universe `VN30`/`WATCHLIST`, `c` cash, `m` max slots, `Enter` fills) · `p` replay period · `v` compare · `d` **`RUN DETAILS`** · `w` run across watchlist (`Ctrl+X` cancels) · `x` export (CSV/JSON/HTML page).
- **Replay session:** `→` close day & advance 1 bar · `B` buy · `X` sell (`X` again = Close all) · `p` save stop · `f` fast-forward · `q` end now · `R` restart · `x` export.
- **Chart study:** `←` `→` inspect revealed bars (`End` latest) · `n` reveal 1 bar · `Space` reveal 5 bars · `Enter` / `Tab` open call editor (`Call`/`Stop`/`Target`/`Reason`; `Enter` inside editor records it) · `d` draw mode (`h` level, `t` trendline, `n` note, `m` measure, `x` then `y` delete, `Enter` on level = **Level touches**) · `l` **Level touches** / `1`–`3` / `Tab` switch Review tabs · `e` explain bar · `r` reveal all · `Ctrl+L` history library · `Esc` pause & save.
- **Guided practice, Grade check & Idea Check:** `Enter` lock & reveal answer · `Ctrl+P` view Go rule · `g` / `i` / `Tab` switch **Grade check** / **Idea Check** (`↑`/`↓` setup, `←`/`→` `VN30`/`VN100`, `t` launch blind drill) · `r` rerun · `x` export.
