# Stock terms (Glossary)

> **Archive · RC9 and RC10.** [Open the current guide](../../README.md). Some [older shortcuts](../../safety-and-data.md#shortcuts-that-can-send-immediately) can incur charges without confirmation.

Plain-English meanings of Vietnamese market rules, order mechanics, chart concepts, technical indicators, research records, and `vnt` terms. Where `vnt` computes something a specific way, this glossary tells you the exact rule.

*(New to stocks? Read [Stock market basics & how Vietnam's exchanges work](vietnam-stock-basics.md) for visual examples of shares, `ATO`/`ATC` auctions, order books, `T+2 13:00`, and ex-dividend math.)*

---

## Market and exchanges

- **Share & Market capitalization (`Market cap`):** One unit of ownership in a company (**share**). **Market cap** (`Share price × Total shares`) measures total company size — a `15.00` stock is not automatically "cheaper" than an `85.00` stock.
- **HOSE, HNX, UPCoM:** Vietnam's three public stock trading venues — Ho Chi Minh City Stock Exchange (`HOSE`), Hanoi Stock Exchange (`HNX`), and Unlisted Public Company Market (`UPCoM`). `vnt` follows all three.
- **VN-Index (VNI), VN30, VN100:** Index benchmarks measured in points. `VN-Index` covers HOSE; `VN30` and `VN100` cover its 30 and 100 largest, most traded companies. `Find` and watchlist backtests can scan `VN30` or `VN100` out of the box.
- **Stock code (Ticker):** Short symbol a stock trades under, such as `FPT`, `VCB`, `GEX`, or `HPG`.
- **Watchlist & Groups:** Curated lists of stock codes you follow, which can be organized into separate named groups (for example *Banks* or *Core*).
- **Sector:** Industry tag (such as Banks, Steel, Technology, Real Estate) shown on **Stock Summary**, **Market Sector heat map**, and **Paper** concentration checks.

---

## Trading sessions and auctions

All times are Vietnam time (**ICT**, UTC+7). On a normal weekday on **HOSE**:

| Time (ICT) | Session | Status line | What happens |
|---|---|---|---|
| Before `09:00` | Pre-open | `○ PRE-OPEN` | Orders queue; no matching yet |
| `09:00–09:15` | Opening auction (**ATO**) | `ATO` | Orders accumulate and match at one opening price |
| `09:15–11:30` | Morning continuous | `● CONTINUOUS` | Live tick-by-tick order matching |
| `11:30–13:00` | Lunch break | `LUNCH` | Market pauses (`┆` gap marker on intraday charts) |
| `13:00–14:30` | Afternoon continuous | `● CONTINUOUS` | Live matching resumes |
| `14:30–14:45` | Closing auction (**ATC**) | `ATC` | Orders accumulate and match at the day's official closing price |
| After `14:45` / Weekends | Closed | `○ CLOSED` | Final daily close saved; board displays last saved closes |

- **Trading day & Exchange calendar:** Weekends and Vietnamese public holidays are non-trading days. **Records → Health** verifies which calendar years are loaded and flags provisional future years.

---

## Prices, ticks, lots, and price bands

- **Prices in thousand dong (`kVND`):** Stock quotes omit three zeros: `43.00` means **43,000 ₫** per share. Cash, fees, and P&L display full dong with commas (`21,532,250 ₫`).
- **Reference price:** Normally yesterday's closing price (adjusted downward on **ex-dividend dates**). Daily percentage change is measured from this price.
- **Ceiling and floor (Daily price band) vs. Chart resistance/support:** Maximum statutory price rise (**Ceiling**, `Trần`) or fall (**Floor**, `Sàn`) allowed *in one session* around today's Reference price:
  - **HOSE:** ±**7%** (ceiling purple, floor cyan in Vietnam-board colour scheme)
  - **HNX:** ±**10%**
  - **UPCoM:** ±**15%**
  *(Newly listed or post-suspension stocks can have wider bands; `Chart` marks ceiling/floor closes with `▴` / `▾`. Do not confuse an exchange's statutory **daily ceiling** with **chart resistance** — resistance is a historical supply zone on the chart that price can pierce anytime up to the daily ceiling.)*
- **Tick size:** Minimum legal price increment per venue: **HOSE stocks** use `< 10,000 ₫`: **10 ₫**, `10,000–49,950 ₫`: **50 ₫**, and `≥ 50,000 ₫`: **100 ₫**; **HOSE ETFs** use flat **10 ₫**; **HNX** and **UPCoM** use flat **100 ₫**. `vnt` snaps order prices and saved chart levels to valid ticks automatically.
- **Lot size:** Standard trading unit of **100 shares** on HOSE/HNX.
- **Bid and ask / Order book / Spread / Passive limit queue (`FIFO`):** Best price buyers are currently bidding (**bid**) and sellers are offering (**ask**), plus queued share depth at each tier when supplied by the feed. The gap between best bid and best ask is the **spread**; orders at the same price match in **price-time priority (`FIFO`)** (`QUEUE · ~N sh ahead`, estimated from top-of-book and matched trades — cancellations ahead between polls are unobservable). Reducing quantity retains your queue priority, changing price resets priority to the back of the queue, and adding shares is not supported as an amendment (place a separate order instead).
- **Ceiling / Floor lock (`Trắng bên bán / bên mua`):** When price hits the daily ceiling (`▴`) or floor (`▾`) and one side of the order book empties out (`0` sellers at ceiling or `0` buyers at floor), new orders wait in a long queue and stops cannot fill until opposite liquidity returns.
- **Last:** Most recent matched trade price.
- **Volume:** Total shares traded (`4.6M` = 4.6 million shares).
- **OHLC bar / Candle:** One session's **O**pen, **H**igh, **L**ow, **C**lose prices and Volume.

---

## Buying, selling, settlement, and risk management

- **Basis point (`bps`):** One hundredth of one percent (`1 bps = 0.01%`), so `15 bps = 0.15%`, `10 bps = 0.10%`, and `3.5 bps = 0.035%`.
- **Receivable:** Cash owed to your account from a completed stock sale that has not yet finished `T+2 13:00` clearing into free settled cash.
- **Settlement (`T+2` at `13:00`):**
  - *Bought shares (`Risk → Settling (T+2)`):* Shares bought on day `T` settle at **13:00 two trading sessions later** (`T+2`). Until then they show as *settling* (`◐ pending`) and **cannot be sold** or covered by an active stop — even if price drops below your stop.
  - *Sale cash (`2 Orders → UNSETTLED T+2 SALE RECEIVABLES`):* Under `T+2 settled` or `T+2 + advance` sale-cash modes, proceeds from a completed sale wait separately as **receivables** until `T+2 13:00` before becoming settled free cash.
- **Cash advance (`Ứng trước`):** Under `T+2 + advance` sale-cash mode, BUY shortfalls against unsettled `T+2` sale proceeds borrow automatically using **`vnt`'s paper-simulation defaults of `3.5 bps/day` (`0.035%/day`) with a `10,000 ₫` minimum fee per order** (real broker rates and charging policies vary). Advance fees are disclosed separately in **Paper → Performance**, including any fee charged on orders canceled or expired before filling (`Unfilled-order advances`). See the [worked `500 VNM` cash-advance walkthrough](paper.md#separate-walkthrough-b-cash-advance-order--cancellation-500-vnm-synthetic-data).
- **Can sell:** Settled shares minus any shares already reserved by open sell orders.
- **Limit order:** Buy at this price or lower, or sell at this price or higher.
- **Market / ATO / ATC order:** Execute at best available live price (or at the opening/closing auction price).
- **Immediate orders (`IOC` / `FOK`):** *Immediate-or-Cancel* (fills what it can immediately, cancels rest) or *Fill-or-Kill* (fills completely now or cancels). Requires fresh live checks at submission.
- **Stop-loss & Stop order:** Your pre-committed exit price to cap losses (**invalidation**). A stop order waits until live price hits your trigger, then submits a sell (warning: overnight **gaps** or floor locks can cause fills worse than your stop price).
- **Target:** Pre-planned price where you take profits (`SELL limit`).
- **Bracket & Split-target bracket:** Paired **stop** and **target** orders placed together once shares settle; when one fills, the other cancels automatically. On a BUY of at least `200` shares (`s` inside `1 Edit`), a **split-target bracket** pairs `Target 1` + `Runner Target 2` and **reduces the stop quantity automatically** to remaining runner shares when `Target 1` fills (without changing stop price).
- **Protection states (Paper & Briefing):**
  - `● order active`: Live protective stop order is armed right now.
  - `◐ pending`: Buy hasn't settled yet; bracket stop will arm automatically at `T+2 13:00`.
  - `○ plan only`: You wrote a stop price in your plan, **but no live order is armed**.
  - `▲ no plan`: No stop price and no stop order exist.
- **Good for (`Today` / `Until canceled`):** Whether an unfilled order expires at close (`Today`) or remains open across days (`GTC`), plus queued drafts saved for the next continuous open.
- **Fee and sell tax:** Each paper account applies broker commission on buys/sells (for example `0.15%`) plus Vietnam's `0.10%` sell tax on sales.
- **Position, Cost, Unrealized P&L:** Shares held, weighted average price paid (**cost**), and open paper gain/loss (**unrealized** until sold).
- **Equity & Weight:** Account cash + market value of all positions (**equity**); single stock or sector share of total equity (**weight**).
- **Drawdown & Portfolio heat:** **Drawdown** is the percentage decline from peak equity (Paper separates a latched **Realized drawdown** pause requiring manual clear in Risk from **Marked drawdown**, recalculated dynamically from open saved closes). **Portfolio heat** totals (1) decline to active stops measured from each settled stock's **eligible saved close** (falling back to purchase cost only when unavailable) plus exit fees/tax, (2) unstopped or `T+2` settling shares (`shares × mark`), and (3) **open BUY commitments** (`entry cost + buy fee`); the Risk guard divides that total by **equity at cost**. See the [Portfolio Heat worked example](risk-management.md#how-vnt-calculates-portfolio-heat-what-it-means--worked-example).
- **Risk (`R` multiple) & Expectancy:** For an isolated entry, planned entry-to-stop dong risk (`Shares × (Entry − Stop)` **before costs**, separate from your selected sizing budget) = `1R`. **Paper → Performance** groups additional buys and partial exits into one position cycle, from flat back to zero shares. The cycle uses its first available saved BUY plan's stop; planned risk is total BUY value minus that stop × all shares bought. Its **`R`** divides realized **net** P&L (after commissions, sell tax, and advance fees) by that positive pre-cost risk (`n/a` without it or when a dividend/bonus was credited during the cycle); by contrast, the **Paper order ticket**'s pre-trade reward/risk (`1.3× the risk`) divides estimated **net** target profit by estimated **net** stopped loss after fees and sell tax. **Expectancy** is `(Win% × Avg Win R) − (Loss% × Avg Loss R)`. Distinguish **price outcome** (raw close-to-close bar change shown after `+5`/`+10`/`+20` bars in Chart Study or Grade Check) from **realized trading profit** (actual net VND P&L after fees, `0.10%` sell tax, slippage, and `T+2` settlement, as in the [worked `HPG` closed-trade example](records.md#worked-real-holdings-examples-csv-import-fifo-lots-closed-accounting-hpg--real-reasons)). See [Risk management & position sizing](risk-management.md).
- **Risk guards (Engine limits):** Deterministic rules checked locally in Go on every manual and agent order: daily loss limit, max open positions, plus **five guards**: stop-loss on every buy, cap per stock, pause on drawdown, cap per sector, and cap on portfolio heat.

---

## Charts, technical indicators & candlestick patterns

*(See [Reading charts & technical analysis](chart-reading.md) for visual examples and theory.)*

- **Swing high / Swing low:** Local price peak or trough where surrounding bars turned back — used to identify trends and draw support/resistance.
- **Support and resistance:** Historical zones where falls found buyers (**support**) or rallies met sellers (**resistance**).
- **Saved level ("Your level"):** Personal horizontal line (plus short note) saved on `Stock → Chart` (up to 8 per stock).
- **Candlestick signals (1–3 bar):** Short-term shapes checked on the latest daily candles in `Stock → Technicals → Context`: **Doji**, **Hammer**, **Shooting Star**, **Bullish / Bearish Engulfing**, **Morning / Evening Star**, and **Bullish / Bearish Marubozu**.
- **Moving average (`MA20`, `MA50`):** Average closing price over the last 20 or 50 sessions. **Golden cross** = `MA20` crossing above `MA50`; **Death cross** = `MA20` crossing below `MA50`.
- **RSI14:** Relative Strength Index over 14 sessions (`0–100`). In `vnt`'s 7-factor score, `50 ≤ RSI14 ≤ 70` scores **`+1`** (healthy bullish zone), `< 30` scores **`-1`** (oversold weakness), while `> 70` (stretched overbought) and `30–50` score **`0`**.
- **MACD histogram:** Distance between the `12/26` momentum line and its `9`-day average. Positive (`> +0.005`) = accelerating momentum; negative (`< -0.005`) = fading.
- **Divergence:** Price makes a new high/low while RSI or MACD moves the opposite direction — **Regular** (reversal warning) or **Hidden** (trend continuation).
- **Stochastic:** Momentum gauge comparing today's close against the 14-session high–low range.
- **Bollinger bands:** Upper and lower volatility bands placed 2 standard deviations around `MA20`.
- **VWAP:** Volume-Weighted Average Price for the current trading day.
- **ATR14 ("a usual day"):** Average True Range over 14 sessions — normal daily movement including overnight gaps, used by the Paper order ticket, `:plan` Trade Calculator, and `M` Pre-trade stress-test to check whether a stop-loss is dangerously tight.
- **ADX14:** Trend strength meter (`0–100`). Under `20` = sideways chop; above `25` = strong trend.
- **On-balance volume (`OBV`):** Cumulative running total adding volume on up days and subtracting on down days over 5 sessions.
- **Relative strength (`vs VN-Index`):** Stock `%` return minus `VN-Index` `%` return over identical dates.
- **Foreign flow & Foreign room:** Net foreign investor share buying/selling, plus remaining shares allowed under Vietnam foreign ownership limits.
- **The Grade (`A+` to `D`):** Transparent sum of 7 daily factors (`Price vs MA20`, `Price vs MA50`, `MA20 vs MA50`, `RSI14`, `MACD histogram`, `Volume`, and half-weight `Foreign flow`). Summary only — never a forecast.

---

## Corporate actions, backtesting & practice

*(See [Backtesting theory & how `vnt` tests rules](backtesting.md) for a full guide to evaluating strategy statistics.)*

- **Ex-date (Ex-dividend date):** Shares bought *before* this date receive the dividend (cash minus 5% Vietnam dividend tax, or bonus shares). On ex-date morning, the exchange drops the reference price by roughly the payout — tight stops can trigger unexpectedly if unadjusted.
- **Median & Excursion (`Idea Check`):** **Median** is the middle sorted value (half of outcomes sit above, half below, reducing skew from outliers). **Excursion** (`10D HI / LO`) measures the highest peak gain and deepest trough loss touched during the window regardless of where price closed at day 10 or 20.
- **Backtest:** Simulating a fixed trading rule over saved daily bars (next-day open fills, exchange tick snapping, fees/tax/slippage, and `T+2` settlement; needs `>= 30` trades to judge reliably).
- **Warm-up bars:** Leading historical days (`51` bars by default across Lab comparisons) excluded from trading so indicators like `MA50` stabilize before both rules and **Holding** start on equal footing.
- **Against holding (`Alpha`, `pts`):** Strategy return minus buy-and-hold return over identical dates (`percentage points`).
- **Max drawdown (`Daily / Intrabar / Trade-seq`):** Worst peak-to-valley percentage decline — tracked daily at close (**Daily**), including intraday lows while holding (**Intrabar**), or strictly across closed trades (**Trade-seq**).
- **Profit factor:** Total winning trade `%` divided by absolute total losing trade `%` (`> 1.0` means winners outweigh losers; `< 1.0` loses overall).
- **Sharpe ratio:** Risk-adjusted return per unit of daily equity volatility (using zero risk-free rate in `vnt`).
- **Slippage:** Price difference between the expected order price and actual execution price (`5 bps` = `0.05%` per side in `vnt`'s default backtest cost profile).
- **Replay:** Practising daily trading one open at a time with future highs/lows/closes hidden (optional blind mode hides stock name & dates).
- **Chart study & Level touches (`±1%` zone):** Pure blind chart reading bar-by-bar with zero paper account — record `BUY`/`SELL`/`WAIT` calls, optional stops/targets, draw levels/trendlines/notes (`d`), and inspect **Level touches** (`Enter` on a drawn level or `l` in Review) to see every revealed `±1%` zone visit (`turned back`, `crossed`, `crossed on a gap`, or `still in the zone`).
- **Guided practice:** Locking in your own call and primary reason at an agent's historical decision point before revealing what the agent did and what happened next.
- **Grade check:** Local statistical audit checking whether higher TA grades (`A`) beat lower grades (`D`) over the next 5 and 20 sessions in your saved database (see [worked `Grade Check` intervals](lab.md#6-grade-check--idea-check-grades-g--ideas-i)).
- **Adjusted bars vs Raw account fills:** Historical daily chart candles from public feeds adjust past prices after dividends/splits so moving averages stay smooth, while Paper fill receipts record the exact unadjusted dong price traded that day. `vnt` states when bases differ instead of mixing them on one chart.
- **Source evidence (`FROM FIND`) & Saved research decision (`v1`, `v2`, …):** Immutable snapshot of why a stock matched in **Find**, carried into **Stock** even if Find reruns later. From `Source evidence`, you can save an account-free or account-scoped decision (`No change`, `Watch`, `Review plan`, `Plan to act` + note); editing creates a new numbered revision (`v2`) while preserving `v1`, and a specific revision can optionally attach to a **Paper** order (`Research` field) and carry into **Trade review** and HTML exports without setting order prices or placing orders.
- **Find-to-Backtest handoff (`b backtest`):** Pressing `b` on an eligible single-signal `Pick signals` or `Idea 4` result (`Oversold`, `Golden cross`, or `Breakout` in Pick v3 / Idea 4 v2 without a liquidity minimum) opens **Lab → Backtest** prefilled with that stock, rule, and `FROM FIND` provenance without auto-running (`R` runs). Tests that one stock's saved bars — not the whole market scanned across history.
- **Page export (`HTML`) & Sharing copy (`s`):** Self-contained offline `.html` report (`Trade review`, `Backtest`, `Replay`, or `Your reasons`) with inline SVG charts and zero scripts/network links. Pressing `s` creates a `-sharing` copy hiding dong amounts, personal free-text words, and account name (stock symbols, public prices, and dates remain visible).
- **Paper vs Real holdings:** **Paper** simulates orders with pretend cash; **Real holdings** under `Records` tracks your actual off-app broker shares read-only with zero order authority.

---

## AI agent & safety terms

*(See [How `vnt`'s LLM AI Agent works](ai-agents.md) for the full architecture and theory.)*

- **Go rule vs Model:** The free deterministic decision rule compiled in Go versus an optional paid LLM reading the exact same frozen facts under identical account limits.
- **`HOLD` vs `ABSTAIN` vs `FAILED`:** `HOLD` means complete evidence suggests taking no trade; `ABSTAIN` means **insufficient or conflicting evidence** (never guessing); `FAILED` means a provider timeout or validation refusal.
- **Evidence bundle & Numeric grounding:** A SHA-256-frozen snapshot of market facts. Every number cited in an AI answer must exactly match a field inside that bundle (`CheckNumerals`), blocking invented figures before display.
- **Invalidation (`Wrong if`):** A concrete condition (such as a close below `MA50`) saved alongside a trade thesis so post-trade **Lessons** can check objectively whether the premise broke.
- **Revalidate & Expiry (`60s` / `5m`):** Proposals expire after **60 seconds** and frozen evidence expires after **5 minutes** (or after `14:30 ICT` for buys/sells). Revalidating re-runs quote, settlement, and Go risk checks locally with zero extra model cost.
- **Model log:** Built-in 30-day audit ledger of every AI request across `vnt` (feature, symbol, prompt version, SHA-256 evidence hash, status, and exact micro-USD spend).
- **MCP (`Model Context Protocol`):** Local read/preview bridge (`vnt mcp serve`) allowing Claude Code or Codex to inspect quotes/watchlists and queue limit-order drafts for manual TUI approval.
