# 6 · Lab

**Purpose:** Practise reading charts and testing systematic ideas on **saved historical prices** with zero risk to your paper or real money. Every workflow in Lab is descriptive (counts and returns over past bars — never a forecast) and free unless you explicitly request an optional paid AI run in Agent practice.

---

## Use cases & user stories (Benefits)

- **Validating popular rules before trusting them:** *"Does buying `RSI < 30` or `MA20/MA50` golden crosses actually beat holding `FPT` over two years?"* → Run **Backtest** and verify across at least **30 trades**.
- **Breaking hindsight bias bar-by-bar:** *"Static charts make every past bottom look obvious. Let me hide the right half of the chart, commit a call (`BUY`, `SELL`, or `WAIT`) with a stop and target, and see what unfolds."* → Use **Chart study** in blind mode (`Stock A`) or **Replay**.
- **Testing `vnt`'s technical grades statistically:** *"Do `A`-graded days really outperform `D`-graded days over the next 5 and 20 sessions on my saved history?"* → Run **Grade check**.

---

## 1. Lab Home

Lab welcomes you with four plain-English testing questions, **Grade check**, a **Recent work** log, and an honest summary of whether your tested rules actually beat buy-and-hold (highlighting samples with too few trades):

![Lab Home showing four testing workflows, Grade check, Recent work history, and summary verdict](images/lab-home.png)

---

## 2. Backtest (`Would a rule have worked?`)

**Purpose:** Simulate fixed trading rules over saved daily bars cleanly — filling strictly at **next-day opens** (zero look-ahead), deferring fills past flat **floor- or ceiling-locked days** to the next unlocked open, deducting Vietnam commission/sell tax/slippage (`0.15%` + `0.10%` tax + `5 bps`), snapping exchange ticks, and enforcing **`T+2` settlement** before any sell or re-entry. All Backtest results — current runs, saved summaries, no-trade runs, and save-failure recovery (`s` retry / `D` discard) — share the same **Run** layout (`legacy_flat` summaries honestly show `costs unavailable` instead of guessing `0.0%`).

*(New to backtesting? Read [Backtesting theory & how `vnt` tests rules](backtesting.md) for how look-ahead bias, `T+2`, costs, drawdowns, Profit Factor, Sharpe, and outlier checks work.)*

![Lab Backtest run view showing equity curve against buy-and-hold, key stats, and rule warnings](images/lab-backtest.png)

### The four built-in strategies

| Rule | Buys when (signal at close → fills next open) | Sells when |
|---|---|---|
| **Moving-average cross 20/50** | `MA20` crosses above `MA50` | `MA20` crosses below `MA50` |
| **20-day breakout** | Close > prior 20D high on volume `> 1.5×` 20D avg | Close < prior 20D low, or `>= 5%` below entry (uses closes) |
| **RSI under 30, exit over 70** | `RSI14` closes below `30` | `RSI14` closes above `70` *(older mockup screenshots show `exit over 50`)* |
| **Bollinger reversion** | Close below lower 20-day Bollinger band (`-2 SD`) | Close above upper Bollinger band (`+2 SD`) |

From **Run**, you can inspect **d details** (full statistical report including **Profit factor**, **Return ex-best**, **MaxDD intrabar/trade**, **Sharpe ratio**, and **Degraded fills**), switch to **Saved runs** to reopen past results without recalculating, or switch to **Compare**:

### Arriving from Find (`FROM FIND`) & reading `RUN DETAILS` (`d`)
When you press **`b`** on an eligible single-signal match in **Find** (`Oversold`, `Golden cross`, or `Breakout` in Pick v3 / Idea 4 v2 without a liquidity minimum), Backtest opens with that stock, rule, 2-year window, and paper cost profile prefilled — **waiting cleanly until you press `R` to run** (if you already had an edited or unrun setup open, Backtest asks whether to **Keep** or **Replace** it first):

![Lab Backtest setup opened from Find showing FROM FIND provenance and What R Will Test scope](images/lab-backtest-from-find.png)

Notice **`WHAT R WILL TEST`** states **`Scope: One stock (VHM), not the Find search run across history`** — reminding beginners that testing one ticker you just spotted today is a single-stock history check, not a market-wide historical scan.

Pressing **`d`** after running opens the unified **`RUN DETAILS`** page, grouping **`FROM FIND`** provenance, **`DATA USED`** (`Asked for` dates vs actual `Saved bars`, `51 warm-up bars`, `Left out` unfinished session bars, and any gaps in saved prices), **`RESULT IN NUMBERS`**, and **`FILLS`** (keeping signal dates paired right beside next-eligible open fill dates and prices):

![Lab Backtest Run Details screen showing FROM FIND provenance, Data Used, Result in Numbers, and paired signal-to-open Fills](images/lab-backtest-run-details.png)

The **Compare** tab benchmarks all four rules side-by-side from the exact same post-warmup bar (`bar 52`) against **Holding**, highlighting **Worst drop (max drawdown)**, **In market %**, and **Enough?** (`>= 30` trades required before drawing conclusions — 2 lucky trades prove nothing!). You can also test across every stock in your **Watchlist** (`w`) or jump straight into **Replay** on that exact period (`p`):

![Lab Backtest compare tab contrasting all 4 rules against Holding with 30-trade significance flag](images/lab-backtest-compare.png)

---

## 3. Replay (`Could I have traded it myself?`)

**Purpose:** Practise daily buying, selling, stop placement, and `T+2` cash management one day at a time while future bars stay hidden (`today`'s high/low/close stay locked until you close the day).

![Replay library listing ongoing and finished manual and strategy replays](images/lab-replay-library.png)

### Recommended setup: Blind `Surprise me`
Leaving Stock and Period on **`< surprise me >`** picks a random watchlist symbol and random 45-day window from the past 3 years with **stock name & dates hidden**, testing your genuine skill rather than your memory (`100,000,000 ₫` isolated replay cash; optionally **copy one Paper account's guards** — stop-on-every-buy, per-stock cap, and drawdown pause):

![Replay New setup configuring Surprise me blind stock and 45-day window](images/lab-replay-setup.png)

During the session, you see today's opening price (`43.10`), make a decision (`Buy`, `Sell`, `Save stop`, or `Advance day`), and watch indicators recalculate strictly from revealed bars:

![Replay live session showing chart revealed up to today's open, current cash/position, and buy/sell/advance actions](images/lab-replay-session.png)

When finished, Replay reveals the stock and dates and compares **You vs Simple Rule vs Holding** return and worst drawdown side-by-side:

![Replay finished result comparing your return and drawdown beside the rule and holding](images/lab-replay-finished.png)

---

## 4. Chart study (Blind bar-by-bar chart reading)

**Purpose:** Focus purely on **reading price, volume, levels, and indicators** — no cash, no orders, faster to repeat than Replay (`▌STUDY · no orders`).

### Step 1: Set up a study
Choose a specific stock or let `vnt` pick blindly (`Hide name, dates: Yes` shows **`Stock A`** and relative day numbers `-40 … 0`), select overlays (`MA20`, `MA20 + MA50`, or `Bollinger`), choose a lower pane (`RSI14`, `MACD`, `Stochastic`, `vs VN-Index`, `Foreign flow`, or `None` — volume always shows), and leave **Limit days** on (`60` bars required before start + `20` hidden bars ahead; press **`Ctrl+L`** to inspect coverage or explicitly fetch history in the **History library**):

![Chart study setup choosing blind mode, overlays, lower RSI14 pane, and limit-day markers](images/lab-study-setup.png)

*(In blind studies, `Foreign flow` shows buying days only without VND amounts that could give away mega-cap stocks, `vs VN-Index` hides raw index point levels so dates stay masked, and confirmed ex-dividend bars mark `◆` on revealed bars only.)*

### Step 2: Inspect revealed bars (`←` `→`), commit a call, then reveal (`n` / `Space`)
Notice **`20 bars hidden`** hides the future completely. Chart study cleanly separates **inspecting past bars** from **revealing future bars**:
- **`←` `→`** moves an inspection marker across already-revealed bars (`End` returns to the latest revealed bar) without truncating the chart.
- **`n`** reveals the **next 1 hidden bar**, and **`Space`** reveals **5 bars** (`Tab` edits a call; trying to reveal or leave with an unfinished call draft safely asks `Record`, `Discard`, or `Keep editing`).

At day `0`, read `MA20 53.05`, `close 48.31`, `RSI14 30`, `volume 1.0×`, and `ATR14 1.65`, then record a call (`BUY`, `SELL`, or `WAIT`) with optional **Stop** (`45.90`), **Target** (`53.14`), and **Reason**:

![Chart study active screen at day 0 with 20 bars hidden, MA20 and RSI14, and BUY call draft](images/lab-study-call.png)

### Step 3: Step forward, draw levels (`d`), inspect `Level touches` & `Explain`
Reveal bars with `n` or `Space` and watch candles unfold against your entry marker (`▲`) and dashed stop/target lines:

![Chart study stepped to day 6 showing earlier BUY call outcome and a new WAIT draft](images/lab-study-stepped.png)

- **Draw mode (`d`) & `Level touches` (`±1%` zone):** Press **`d`** to open a bar-and-price cursor on revealed bars (`h` horizontal level, `t` trendline, `n` one-line note, `m` temporary swing measure, `x` delete — up to 20 saved drawings per study). Pressing **`Enter` on a drawn horizontal level** (or **`l` in Review**) shades its **`±1%` zone** and lists every revealed visit (`turned back`, `crossed`, `crossed on a gap`, or `still in the zone`, marking visits that began *after* you drew the level with `•`):

![Chart study Level Touches shading a ±1% zone around 100.00 and listing causal outcomes on revealed bars](images/lab-study-level-touches.png)

- **`Explain this bar` (`e`):** Summarizes each factor from revealed bars only (`Enter` on any factor explains how it is measured and what it cannot tell you), and transparently marks whether Explain was opened before you recorded your call:

![Chart study bar explanation showing plain-English readings from revealed bars only](images/lab-study-explain.png)

### Step 4: Review, study your own closed trades & compare against the market baseline
Once revealed, **Review** shows `+5`, `+10`, and `+20` bar follow-through, highest/lowest excursion, whether stop or target hit first, and `R` multiples (`l` inspects level touches; descriptive counts only, never a skill score):

![Chart study Review showing what followed each call in bars, high/low excursions, and R outcome](images/lab-study-review.png)

You can also study **your own closed Paper trades** side-by-side — comparing your blind study call (`YOUR CALL · PRICE OUTCOME`) against the **`ORIGINAL · FROZEN RECORD`**, adding a written **`REFLECTION`** (`n`), and seeing an explicit reminder that study candles use adjusted daily bars while paper fills keep raw account prices:

![Chart study review of an own closed paper trade showing frozen trade record, reflection, and price-basis note](images/lab-study-own-trade.png)

In **Your studies** (`S` on Lab Home), `vnt` aggregates across reviewed studies — keeping paused blind studies masked until finished, and comparing your `BUY`/`SELL` counts after 10 bars directly beside **the market's own 10-bar up/down base rate** across all complete 10-bar windows in those studies:

![Your studies list comparing your calls against the market's own 10-bar base rate across reviewed studies](images/lab-study-list.png)

---

## 5. Guided practice & Agent practice

- **Guided practice:** Examine saved indicator readings from one of the agent's historical decision points, commit *your* action (`Hold`, `Buy 100`, `Buy 300`), choose the top reason, and type why **before** revealing what the agent picked and how price moved over the next 5 and 20 sessions:

![Guided practice answer screen before reveal showing technical facts and your decision draft](images/lab-guided-practice.png)

![Guided practice reveal comparing your answer against the agent's choice and 5/20-day outcomes](images/lab-guided-reveal.png)

- **Agent practice:** Watch the free **Go rule** (or optional paid **Model**) run across a past period inside strict capital limits (`Pause` or `Take over` anytime):

![Agent practice setup screen configuring stock, period, Go rule or model, and limits](images/lab-agent-practice.png)

![Agent practice live runner showing simulated session progress, active stops, and decision log](images/lab-agent-practice-runner.png)

---

## 6. Grade check

**Purpose:** Audit statistically whether `A`-graded setups actually beat `D`-graded setups in **your own saved database** over the next 5 and 20 sessions vs `VN-Index` (minimum `100` graded sessions; displays **`A − D` spread** and a **90% confidence interval** flagging *"spans zero"* when the gap could be chance):

![Lab Grade check comparing 5-day and 20-day excess returns vs VN-Index across grade buckets A through D](images/lab-grade-check.png)

---

## How to open and use Lab (Controls)

Open **Lab** via `F3` → `6` or `:lab` (`C` opens **Chart study** from Market/Stock/Lab; `:replay` lists saved replays).

- **Lab Home:** `1`–`4` start workflow · `g` Grade check · `C` / `S` New Chart study / Your studies · `Enter` open work · `p` replay same period · `v` compare · `x` export.
- **Backtest:** `R` run test · `↑` `↓` select rule/field · `d` **`RUN DETAILS`** (or settings details) · `w` run across watchlist (`Ctrl+X` cancels) · `v` compare · `p` replay period · `x` export (CSV/JSON/HTML page).
- **Replay session:** `→` close day & advance 1 bar (manual/saved-decision) · `Space` step 5 bars in strategy replay (or pause in manual) · `B` buy · `X` sell (`X` again = Close all) · `p` save stop (or pause/resume in strategy replay) · `f` fast-forward · `q` end now · `R` restart · `x` export.
- **Chart study:** `←` `→` inspect revealed bars (`End` latest) · `n` reveal next bar · `Space` reveal 5 bars · `Tab`/`Enter` edit & record call · `d` draw mode (`h` level, `t` trendline, `n` note, `m` measure, `x` delete, `Enter` on level = **Level touches**) · `l` **Level touches** in Review · `e` explain bar · `r` reveal all · `Ctrl+L` history library · `Esc` pause & save.
- **Guided practice & Grade check:** `Enter` lock & reveal answer · `Ctrl+P` view Go rule · `r` rerun Grade check · `x` export.
