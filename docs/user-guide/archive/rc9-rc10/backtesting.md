# Backtesting theory & how `vnt` tests rules

> **Archive · RC9 and RC10.** [Open the current guide](../../README.md). Some [older shortcuts](../../safety-and-data.md#shortcuts-that-can-send-immediately) can incur charges without confirmation.

Before committing paper cash — let alone real money — to any indicator rule, a trader asks an objective question: **"If I had followed this exact rule mechanically over saved history, with Vietnam's real market friction turned on, what would actually have happened?"**

This guide explains **the theory behind honest backtesting**, **why naive backtests mislead beginners**, **how `vnt`'s engine simulates Vietnam trades step by step**, and **how to read every metric without fooling yourself**.

*(To launch runs interactively inside the app, see [6 · Lab — Backtest](lab.md#2-backtest-would-a-rule-have-worked) and [3 · Stock — Backtest preview](stock.md#6-backtest-preview).)*

---

## 1. Use cases & why beginners need backtesting

- **Testing textbook rules against reality:** *"Everyone says buy when `RSI < 30` or when `MA20` crosses `MA50`. Does that actually beat simply holding the stock on Vietnamese equities?"* → Run all four built-in rules side-by-side against **Holding** over 1–5 years.
- **Separating cash preservation from real edge:** *"A rule says `+0.4 pts` vs Holding — is that because it picked great entries, or simply because the stock dropped while the rule sat in cash?"* → Check **In the market %**, **Win rate**, **Trades**, and **Worst drop** together.
- **Exposing fragile "lucky break" rules:** *"Total return is `+40%`, should I follow it?"* → Check **Trades (`>= 30`?)**, **Top winner share**, and **Return ex-best** before trusting any average.

---

## 2. Backtesting theory: why naive backtests lie

Most retail backtests fail in live trading not because indicators stopped working overnight, but because the simulation ignored real-world constraints:

| Trap | Why naive backtests lie | How `vnt` protects you |
|---|---|---|
| **Look-ahead bias** | Pretending you saw *today's closing price* at 14:45 and somehow traded at that same close (impossible in continuous trading without slippage/ATC uncertainty, and fatal if a script peeks at next bars). | Every signal evaluated on bar `T`'s close executes strictly at bar **`T+1`'s Open**. An automated check runs each strategy twice with altered placeholder future bars to prove today's signal never peeks ahead. |
| **Ignoring settlement locks (`T+2`)** | Many generic platforms assume you can buy today and sell tomorrow morning whenever a stop hits. In Vietnam, shares settle at **`T+2 13:00`**. | If an exit or stop fires before your shares have settled, `vnt` defers the simulated sell until the **first eligible open on or after the settlement date** — exposing gap risk during the lock window. |
| **Zero-cost illusions** | Ignoring broker fees, sell tax, and spread/slippage makes rapid bounce strategies appear profitable even when edge per trade is `0.3%`. | Applies realistic round-trip friction by default (**`vnt_default`**: `0.15%` commission per side with `50,000 ₫` minimum, `0.10%` sell tax, and `5 bps` (`0.05%`) slippage per side on a `100,000,000 ₫` trade size). |
| **Too few trades (small sample size)** | Judging a rule from 2, 5, or 10 trades is flipping a coin a few times and calling heads "a proven edge." | Requires at least **`30` completed trades** before marking **Enough? = yes**, displaying an explicit amber warning whenever sample size is below 30. |
| **Outlier dependency ("one lucky trade")** | A strategy might lose money on 11 trades and survive only because 1 lucky rally delivered 80% of all profit. | Computes **Return ex-best**, **Return ex-worst**, and **Top 1 / 3 / 5 winner contribution %**, raising a warning if **1 single trade drives `> 30%`** of total profits. |
| **Unfillable ceiling/floor & illiquid fills** | Assuming instant fills when a stock opens locked at ceiling/floor, or buying more shares than the market traded that morning. | Flags **Degraded fills** whenever a buy fills within `0.25%` of daily **ceiling**, a sell fills within `0.25%` of **floor**, or order size exceeds **`10%` of that day's volume**. |
| **Single-stock selection bias (`FROM FIND`)** | Spotting one stock in a screener *today* and assuming a 2-year backtest on that single ticker proves the screener worked across the whole market. | When handing off from `Find` (`b backtest`), **`FROM FIND`** and **`RUN DETAILS`** state explicitly: **`Scope: one stock, not the Find search run across history`**, and list exact **`DATA USED`** (`Asked for` vs `Saved bars`, `51` warm-up bars, unfinished bars left out, and price gaps). |
| **Curve-fitting / Hindsight bias** | Tweaking moving-average lengths (say `17/43`) until past curves look gorgeous overfits historical noise rather than market behavior. | `vnt` locks fixed, transparent rules (no parameter optimizer sliders) and pairs backtests with **Replay** / **Chart study** so you test out-of-sample human execution. |

> **Core rule of backtesting:** A backtest is **descriptive, not predictive**. It measures how a mechanical rule behaved on saved historical bars — it never guarantees the next 6 months will behave the same way.

---

## 3. How `vnt`'s backtest engine works step by step

When you run a rule on a stock's saved daily bars, `vnt` executes this deterministic pipeline locally on your machine:

1. **Validate & snap bars:** Checks bars are strictly chronological, one bar per calendar day, positive valid OHLCV, and snaps prices to legal **HOSE / HNX / UPCoM** tick increments.
2. **Enforce a fair shared warm-up (`51` bars, starting bar `52`):** Trend rules like `MA20/50` need 50 prior days before computing a single reading. When comparing all four presets in `Lab → Compare` or `Stock → Backtest`, `vnt` starts **every rule AND Buy-and-Hold** on the exact same post-warmup open (bar `52`) over identical fees/tax/slippage so nothing gets an unfair head start.
3. **Evaluate signals after each close → Queue for next eligible open:**
   - All-in single position (`100,000,000 ₫` benchmark capital per trade; never pyramiding overlapping entries).
   - Once sold, re-entry is blocked until after that exit fills cleanly.
4. **Deduct Vietnam fees, taxes, and slippage on both trades and Hold:**
   - **Buy side:** `0.15%` commission (min `50,000 ₫`) + `0.05%` (`5 bps`) slippage.
   - **Sell side:** `0.15%` commission (min `50,000 ₫`) + `0.10%` Vietnam sell tax + `0.05%` slippage.
   *(Or load your own paper account's exact fee profile in the account-aware Lab flow. The standalone `vnt backtest` command uses the saved default cost profile. Replay has its own `--cost-profile` option.)*
5. **Mark-to-market daily & track 3 drawdowns:** Even while holding a position (including any trade still open on the final day), `vnt` marks equity daily after estimated exit costs so equity curves and drawdowns reflect what holding felt like every day.
6. **Audit fill quality & outliers:** Checks every fill for limit-band proximity and liquidity participation, computes `Return without best trade`, and records a complete reproducibility snapshot (tick rules, next-day open policy, settlement calendar, and bar hash) alongside saved runs.

*(Note: `vnt` public daily bars from Entrade appear price-adjusted for dividends/splits, though no formal provider contract guarantees historical adjustment completeness.)*

---

## 4. The four built-in strategies & market regimes

No single indicator works in every market condition. Knowing **when each rule thrives vs suffers** is half of backtesting wisdom:

| Rule | Exact entry & exit (`vnt` engine) | Thrives when | Struggles / whipsaws when |
|---|---|---|---|
| **Moving-average cross 20/50** (`ma-cross`) | **Buy** when `MA20` crosses above `MA50`. **Sell** when `MA20` crosses back below `MA50`. | Long, sustained uptrends lasting months (captures multi-week leadership and avoids deep multi-month bear slides). | Sideways, choppy markets — buys near the top of a mini-bounce and exits after a pullback (**whipsaw**). Slow to react at sudden tops. |
| **20-day breakout** (`breakout`) | **Buy** when Close breaks above prior 20-day high **with** volume `> 1.5×` prior 20-day average. **Sell** when Close breaks below prior 20-day low **or** closes `>= 5%` below entry (optional `2× ATR14` stop via CLI config). | Strong accumulation breakouts backed by institutional volume that follow through immediately. | Range-bound markets full of **false breakouts / bull traps**, causing repeated `-5%` stop-outs. |
| **RSI under 30, exit over 70** (`rsi-reversal`) | **Buy** when `RSI14` closes below `30` (oversold). **Sell** when `RSI14` closes above `70` (overbought). | Stable oscillating ranges where quality stocks bounce repeatedly between panic dips and rallies. | **Falling knives** — buying `RSI < 30` early in a crash where a stock stays oversold (`RSI 20 → 18 → 15`) all the way down. |
| **Bollinger reversion** (`bb-reversion`) | **Buy** when Close drops below the lower 20-day Bollinger Band (`-2 SD`). **Sell** when Close rises above the upper band (`+2 SD`). | Mean-reverting sideways markets where sharp emotional selloffs snap back to the 20-day mean and beyond. | Strong downtrends **"walking the lower band"** down week after week without touching the upper band. |

---

## 5. How to read every backtest metric (with examples)

![Lab Backtest Run view comparing rule and holding sparklines, return metrics, exit reasons, and OTHER RULES including RSI under 30, exit over 70](../../images/lab-backtest.png)

### Core summary table metrics
- **Return (`Total return MTM` vs `Realized Net`):** Net `%` profit/loss after fees, sell tax, and slippage. **MTM** marks any open position at the final bar's close; **Realized** counts only closed trades.
- **Holding (`Buy & hold`) & Difference (`Alpha`):** Holding measures the return of buying once at the first tradable post-warmup open and holding until the end; **Difference (`Alpha`)** equals **`strategy return − holding return`**, measured in **percentage points (`pts`)** (`+` means the strategy beat holding; `−` means it trailed).
  - *Example from the `FPT` Run screenshot above (`Thu 09 Oct 2025 to Thu 12 Nov`):* `MA cross 20/50` lost **`-9.2%`** while Holding `FPT` lost **`-7.0%`**, giving **`-2.2 pts`** (`-9.2 - (-7.0) = -2.2 pts`). Even though its worst drop was larger (`-12.1%` vs `-9.1%`), it spent `46%` of days in the market across `4` losing trades (`0` above zero; `costs 2.0% of capital`).
  - *Separate `Compare` (`100-sh account`) example below (`Wed 01 Jan 2025 to Tue 14 Jul`):* Note this independent synthetic fixture covers an earlier date range and explicit `100-sh` account rules (`100 M ₫`, `risk 2%`, `T+2 settled`), so do not read it as a unit-vs-account comparison over October–November above. On this `Jan–Jul` window, `MA cross 20/50` lost **`-8.8%`** (**`-1.8 pts`** vs `-7.0%` holding) and `RSI under 30, exit over 70` lost **`-12.6%`** (**`-5.5 pts`**), while `20-day breakout` and `Bollinger reversion` did not trigger any trades (`T+2 settled` skipped `0` buys). Contrast that with [Stock → Backtest](stock.md#6-backtest-preview), where over May–October `MA cross 20/50` lost `-2.4%` vs Holding `-2.7%` (**`+0.4 pts`** — still `0` winning trades, just sitting in cash safely!).

![Backtest Compare showing four rules against holding FPT, with each rule below the 30-trade threshold for judging results](../../images/lab-backtest-compare.png)

- **Worst drop (`Max drawdown`):** Largest peak-to-valley decline (`%`) along the equity curve. Lower drawdown means smoother survival! In `vnt`'s full report (`d details` or CLI), three drawdowns are measured:
  1. **MaxDD daily:** Peak-to-trough measured across daily closes (shown in the summary table).
  2. **MaxDD intrabar:** Deepest drop including **intraday lows** while holding (shows hidden pain during volatile days).
  3. **MaxDD trade-seq:** Peak-to-trough across completed closed-trade equity only.
- **In the market (`% of days`):** Share of tradable days holding shares vs sitting safely in cash. Lower time in market reduces exposure to market-wide crashes.
- **Trades & `Enough?`:** Total completed trades, how many ended above zero (`wins`), and whether `>= 30` trades occurred (`no` means treat all metrics as anecdotal).

### Why passing 30 trades does not prove an enduring edge
Passing `Enough? yes` (`>= 30` trades) or seeing a positive confidence interval in **Grade Check** is **an application minimum sanity check, never statistical certification**:
1. **Overlapping observations:** A `20`-session **Grade Check** window overlaps heavily with the next day's `20`-session window — one broad rally or selloff creates many nearly identical "wins" or "losses" that aren't independent coin flips.
2. **Repeated testing (selection bias):** Trying dozens of tickers, lookback dates, or rules until one shows `+15%` or `+1.0% above zero` makes random noise look like skill.
3. **Unfamiliar test periods & regime changes:** A trend-following breakout tested during a quiet uptrend can suffer repeated `-5%` whipsaws when market conditions flip sideways or panic-driven.
4. **Hypothetical only:** All backtests and historical studies reflect past saved bars under simplified assumptions and never guarantee future returns ([Investor.gov investing bulletin](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47)). Check robustness across **different market periods (`1y`/`2y`/`5y`)**, **multiple stocks (`Shared pool P`)**, and **blind day-by-day execution (`Replay`)** before trusting any rule.

### Detailed statistical & robustness diagnostics (Full report / CLI / HTML export)
- **Profit factor:** `Sum of winning returns ÷ |Sum of losing returns|`.
  - `< 1.0` = loses money overall; `1.0` = breakeven; `1.5–2.0+` = healthy profit cushion relative to losses. *(Needs high trade count to trust!)*
- **Win rate vs Average return per trade (`Avg/trade`):** A high win rate (`75%`) can still lose money if winners average `+2%` while 25% losers average `-10%`. Always read both together alongside **Best trade** and **Worst trade**.
- **Annualized return, Volatility & Sharpe ratio:** Converts results onto a yearly (`252` trading days) scale. **Sharpe ratio** (zero risk-free rate in `vnt`) divides average daily equity return by daily volatility (`× √252`) — higher means more return per unit of daily roller-coaster swing.
- **Holding days (`min / avg / max`):** Confirms whether a strategy matches your patience and lifestyle (e.g., 5-day swing vs 45-day trend hold).
- **Return ex-best / ex-worst & Top 1/3/5 winner %:** Reveals fragility. If dropping the best trade flips `+18%` to `-4%`, the rule relies on catching one rare outlier.
- **Degraded fills (`limit-band` / `liquidity`):** Counts entries/exits that occurred near ceiling/floor locks or exceeded 10% of daily traded shares — a reality check on whether real brokerage execution was realistic.

---

## 6. Shared-Cash Portfolio Pool Backtests & Idea Check (`v0.2.0-rc.9`)

- **What it means:** Testing one ticker at a time hides **capital contention**: signals cluster together in rallies, competing for the same cash and position slots while **`T+2 13:00` settlement** holds sale proceeds (`receivables`) between exits and re-entries.
- **Why it matters:** A strategy that looked great across 30 separate single-stock backtests behaves very differently when all 30 stocks share one finite pool of cash.

### Comparing Backtest Modes (`unit` vs `100-sh account` vs `Shared-pool`)

| Mode | Where | Capital & Position Size | Simulates Cash Contention & Lot Rounding? | Best used for |
|---|---|---|---|---|
| **`unit` compounding** | `Lab → Run / Compare`, `Stock → Backtest` (`default`) | Normalized return curve with fixed benchmark friction (`100M ₫` trade reference) | **No** (`T+2` defers exits; ignores cash/100-sh rounding shrinkage) | Fast, clean signal comparison across single tickers (`4 rules` side-by-side). |
| **`100-sh account`** | Press `s` on `Lab → Run / Compare` | Realistic account (`Cash`, `Max pos %`, `Risk %`, `Min fee`, `T+2 settled` vs `immediate`) | Partial (`100`-share lots, `Skipped buys: lot/risk` & `T+2 cash` on 1 stock) | Checking whether minimum fees, small capital, or `T+2` cash lock ruin a single-stock rule. |
| **`Shared-pool` (`P`)** | `Lab → Backtest → P` or `vnt backtest portfolio` | Shared cash pool across `VN30` / `WATCHLIST` capped at `Max slots` (e.g., `5` slots) | **Yes** (`100`-share lots + multi-stock slot/`T+2` cash contention) | Seeing how signal clustering fills slots (`5/15`) while skipping competing signals (`10 skipped`). |

### Portfolio Pool Backtest (`Lab → Backtest → P` or `vnt backtest portfolio`)

![Shared-cash VN30 20-day breakout pool backtest showing capital contention, T+2 settlement, and per-stock contributors](../../images/lab-pool-summary.png)

- **What the picture shows (illustrative example using synthetic test bars):** Running **`20-day breakout`** across synthetic `VN30` bars (`29 Sep 2026 – 13 Nov 2026`, `500,000,000 ₫` pool, `Max 5 slots` = `20%` per slot, `100-sh` round lots, `T+2` cash lock, `20d RS vs VNI` ranking; Pool summary spells out **`Max drawdown`** and **`Profit factor`** alongside singular `"1 trade"` / plural trade counts):
  - **`6/30 eligible` meaning:** Only **`6` out of the `30` `VN30` constituents** had sufficient saved daily bars in this test database (`24` were skipped due to missing history) — **never mistake `6/30 eligible` for a complete historical test across all 30 index members!**
  - Across those `6` eligible names, `15` signals fired, **only `5` executed (`33.3%` capture)**, and **`10` signals were skipped** because all `5` slots were filled (`Skipped (slots/cash)`).
  - Pool equity finished at **`511,837,330 ₫` (`+2.4%` net)** vs `466,830,395 ₫` (`-6.6%`) Equal-Wt `VN30`, led by synthetic contributors `MWG (+12.75M ₫)`, `VCB (+8.34M ₫)`, `FPT (+3.73M ₫)` offsetting `SSI (-4.11M ₫)` and `HPG (-8.87M ₫)`.
  - **Survivorship caveat:** Evaluates today's `VN30` constituent list backwards over saved bars (delisted or replaced former index members are absent unless tracked separately).
- **What to do:** Press `Enter` to inspect individual **`POOL FILLS`**, or `s` to compare single-stock **`100-sh account`** sizing (`Cash`, `Max pos`, `Risk`, `Min fee`, and `T+2` settlement).

![Portfolio Pool individual fills log and equity ledger](../../images/lab-pool-fills.png)

### Idea Check (`Lab → Grade check → Ideas (i)`)

Before diving into a chart, **Idea Check** measures two plain summary stats across saved **`VN30`** or **`VN100`** names (`0` network calls):
- A **median** is the middle sorted outcome (half of trades finished higher, half lower), so one extreme lucky outlier cannot pull it up like a plain average does.
- An **excursion** (`10D HI / LO`) measures the highest favorable peak and deepest adverse dip reached inside those `10` sessions, even if price reversed by day `20`.

**Idea Check** de-clusters repeat signals (`<= 5d`), strips gaps/rewrites, and splits results by market regime (**`VN-Index > MA50`** vs **`<= MA50`**) only once **both cohorts reach at least `30` completed `20D` trades** (suppressing small splits cleanly).

![Lab Idea Check showing 5-day and 20-day cohort returns and 10-day high/low excursions split by VN-Index vs MA50](../../images/lab-idea-check.png)

- **What the picture shows (illustrative cohort example):** For `Oversold near support · VN30` (`72` completed `20D` trades), signals when `VN-Index > MA50` posted **`+3.1%` 5D median / `+6.4%` 20D median** (`+3.4 pts` vs index), whereas firing when `VN-Index <= MA50` saw **`-1.2%` 20D median** (`-4.6%` typical `10D` adverse excursion). Press `t` directly on any setup to drill it blind in **Chart Study**.

---

## 7. Recommended beginner workflow

Never judge any idea from a single number on a single stock:

1. **Quick glance in Stock (`Backtest` tab) & Idea Check (`i`):** Compare all 4 presets on one stock alongside **Idea Check** across `VN30`/`VN100` to see whether a setup works across the broad universe and which `VN-Index` regime favors it.
2. **Test Capital Realism in Lab (`Compare` & `Shared Pool P`):** Switch across `1y`, `2y`, `5y`, toggle `s` (`unit` vs `100-sh account` sizing), and inspect `P` (**Shared-Pool**) plus `d details` (`Profit factor`, `Return ex-best`, `Degraded fills`, `Band-deferred` exits).
3. **Verify your own execution with Replay & Chart Study:** Use **Replay same period (`p`)** or **Chart Study (`t` / `C`)** to step through exact past dates **blindly day by day**, verifying whether *you* actually take signals cleanly, respect `T+2`, and survive drawdowns!
