# Soinon Stock Lab user guide

**Soinon Stock Lab (`vnt`)** is a local-first desktop terminal workbench for following Vietnamese stocks on **HOSE**, **HNX**, and **UPCoM**, learning how to read charts honestly, practising trades with simulated paper money, and testing rules on historical data. Everything runs privately on your computer in a single local SQLite file and requires **no brokerage account or API key** for market data.

> **Research and practice software only.** Every order in Soinon Stock Lab is a local paper simulation. Nothing ever reaches a real broker, and the app never gives investment, financial, or tax advice.

---

## 1. What features Soinon Stock Lab supports & how they benefit you

| Capability | What it includes | How it benefits a beginner or trader |
|---|---|---|
| **Daily & Live Market Workspace** | Watchlists & custom groups, live quotes (`VPS`), intraday & daily candlesticks, news feed (`CafeF`), foreign investor flow, sector heat map, price/indicator alerts, a **Daily Briefing** tracking changes since your last review, and bilingual Vietnamese search (`?` / `:`) pointing to English destinations. | Replaces noisy social media and scattered browser tabs with one calm view showing only meaningful price moves, dividend dates, and stop warnings. |
| **Deep Single-Stock Research** | Six coordinated views for any stock: **Summary** (levels, 6-month trend, foreign flow, news, agent/events, grouped **`YOUR NOTES`**, and **`FROM FIND`** provenance), **Chart** (daily/weekly/intraday candles with crosshair, swing measure tool, saved price lines with **`±1%` Level touches**, RSI/MACD/VN-Index comparison, and direct stop editing), **Order Book**, **Technicals** (7-factor scorecard, flip thresholds, and 20-session grade history), **Recent Trades**, and local **Backtest** preview — plus **Saved Research Decisions (`v1`, `v2`, …)** with or without a paper account. | Lets you inspect a stock's trend, support/resistance, normal daily volatility (`ATR14`), and news in under a minute — and save your research judgment cleanly without rushing into an order. |
| **Transparent Stock Screening (`Find`)** | Six built-in free quantitative **Ideas**, custom **Pick signals** (with RSI/MACD divergence & **`20D` average value** liquidity filters), optional plain-English **Describe** queries (with explicit preview before scanning locally), immutable **Source evidence**, **`b` Find-to-Backtest handoff** (`Oversold`, `Golden cross`, `Breakout`), and the read-only **`Decisions`** inbox. | Helps you systematically find setups like oversold pullbacks or breakouts, filter illiquid names cleanly, record dated research decisions, and test single-signal entry rules on saved bars without auto-running. |
| **Realistic Paper Trading (`Paper`)** | Multiple paper accounts enforcing Vietnam market rules: **100-share lots**, exchange/ETF/HNX/UPCoM ticks, Covered Warrant buy guard, `±7%/10%/15%` daily price bands, **T+2 settlement at 13:00**, fees, sell tax, bracket stops/targets, **Risk sizing** (`% of equity`), **`ATR14` stop check**, **marked + realized drawdown guards**, closed-gap stop notices, single-reason ticket flow (`Research`, `Fact`, `Wrong if`, `Why`), **Journal**, **Performance P&L breakdown (`i`)**, **Trade Review**, and **Your Reasons**. | Teaches real market mechanics and disciplined position sizing safely with pretend money — linking your original research revision and closed-trade accounting cleanly. |
| **Bias-Free Historical Practice (`Lab`)** | **Backtest** (4 fixed rules with floor/ceiling lock deferral, 30-trade validity checks, and unified **Run** results/details), blind **Replay** (with optional copied account guards, trading one open at a time with hidden ticker/dates), blind **Chart Study** (record `BUY/SELL/WAIT` calls bar-by-bar, draw levels/trendlines, inspect **`±1%` Level touches**, and study your own closed trades), **Guided Practice**, **Agent Practice**, and **Grade Check**. | Cures **hindsight bias** — proves whether your chart reading, drawn support/resistance levels, and indicator rules actually hold up when the right half of the chart is hidden. |
| **Accountable Trading Assistant (`Agent`)** | Scheduled **Auto Paper** sessions and co-pilot **Decisions (`Needs you`)** driven either by a free deterministic **Go rule** or an optional paid AI **Model** (plus **MCP chat order requests** from Codex / Claude Code), **Track Record**, **Lessons** (*did its reasons hold?*), and **Model Cost Log**. Strict risk limits stay locked in Go code. | Lets you observe or co-pilot automated rule/model trade proposals inside strict capital limits, then audit whether the reasoning held 5–20 sessions later. |
| **Private Local Records & Export** | Read-only **Real Holdings** tracker (CSV import with snapshot protection), **Dividends / Ex-date** calendar, verified local **SQLite Backups**, **CSV / JSON / standalone HTML page exports** (including one-key **`s` sharing copies** that redact dong amounts, personal words, and account names), **Feed Health** diagnostics, **Sector tags**, and accessible **Themes**. | Keeps your real broker portfolio private on disk, prevents surprise ex-dividend stop triggers, and lets you archive or share static trade reviews safely. |

---

## 2. User stories & real-world use cases

### Story 1 · The complete beginner learning without financial risk
> *"As someone new to Vietnamese stocks, words like T+2 settlement, HOSE ceiling/floor, stop-loss, and RSI confuse me — and I'm afraid of losing real money on simple mistakes."*
- **How you use `vnt`:** Start with [Stock market basics & how Vietnam's exchanges work](vietnam-stock-basics.md) and [Reading charts & technical analysis](chart-reading.md). Then open **Lab → Chart study** in blind mode (`Stock A`) to practise spotting trends, drawing horizontal levels (`d` → `h`), and inspecting **`±1%` Level touches** without risking even virtual cash. Finally, open a **Paper** account and place a small simulated buy to experience 100-share lots, `T+2 13:00` settlement locks, and automatic bracket stops firsthand.

### Story 2 · The busy weekday worker (5-minute daily routine)
> *"I work full time and can only check the market briefly at lunch or after the close. I need to know immediately if my holdings hit danger or if anything important changed."*
- **How you use `vnt`:** Open **Today** to see only stocks moving close to your stops, targets, or resistance lines plus upcoming ex-dividend dates. Set price or MA/RSI watches in **Market → Alerts**. After market close, open **Market → Daily briefing** to review every change against your previous baseline in two minutes.

### Story 3 · The trader trying to stop getting shaken out by noise
> *"My stop-losses keep getting hit on ordinary red mornings, only for the stock to bounce back the next afternoon."*
- **How you use `vnt`:** Before entering a trade in **Paper order**, look at **Stop against a usual day (`ATR14`)** to make sure your stop sits comfortably beyond normal daily swings (for example `1.5× ATR14` and tucked beneath clear **Support**). Then let **Size it from risk** calculate a safe share count based on risking only `0.5%` of account equity.

### Story 4 · The chart learner fighting hindsight bias
> *"Everything looks obvious in hindsight on a static chart, so I want an honest test of whether my setups actually work before breaking out."*
- **How you use `vnt`:** Run **Lab → Replay** or **Chart study** with dates and stock names hidden. Commit your call, stop, target, and written reason while future candles remain invisible, then step forward day-by-day and inspect your 5/10/20-bar follow-through against the market's own base rate. Open **Lab → Grade check** to test statistically whether `A`-graded setups outperform `D`-graded setups on your saved history.

### Story 5 · The systematic reviewer connecting research to trades
> *"I keep repeating the same trading mistakes because I jump straight from a stock screener into an impulse buy, then forget why I bought a month later."*
- **How you use `vnt`:** When a stock matches in **Find**, inspect its frozen **Source evidence**, press `b` on single-signal scans to check how that entry rule behaved in **Backtest**, and save a dated **Research decision** (`Watch · v1` — zero order placed!). If the setup matures later, attach `v1` on the **Paper** buy ticket alongside your structured reason (`Price above MA20`, `Volume confirmation`) and *"Wrong if"* rule. When the trade closes, review the frozen `v1` research beside actual fills in **Trade review**, audit **Your reasons**, and press `x` → `s` to save a redacted `-sharing.html` page if you want feedback from a study partner.

---

## 3. Recommended reading order for beginners

1. **Understand the stock market, charts, risk math, testing & AI agents first** *(no keyboard shortcuts required yet)*:
   - **[Stock market basics & how Vietnam's exchanges work](vietnam-stock-basics.md)** — What a share is, why share price ≠ company size, `kVND` quotes, `HOSE`/`HNX`/`UPCoM` bands, `ATO`/`ATC` auctions, KRX rules, `T+2 13:00` settlement, fees/taxes, ex-dividend drops, and foreign flow.
   - **[Reading charts & technical analysis](chart-reading.md)** — How candlesticks, trends, `±1%` support/resistance zones (`Level touches`), volume, indicators, divergences, market regimes, `ATR14` stops, and the 7-factor Grade work.
   - **[Risk management & position sizing](risk-management.md)** — `1R` lot sizing, losing-streak survival math, expectancy, `ATR14` stops, Vietnam `T+2`/floor-gap/ex-date hazards, and engine risk guards.
   - **[Backtesting theory & how `vnt` tests rules](backtesting.md)** — Look-ahead bias, Vietnam `T+2`/limit-band execution, realistic costs, sample size (`>= 30`), Find-to-Backtest scope, drawdowns, and interpreting metrics honestly.
   - **[How `vnt`'s LLM AI Agent works](ai-agents.md)** — Frozen evidence grounding (`CheckNumerals`), `HOLD`/`ABSTAIN`/`FAILED`, hard Go safety brakes, prompt-injection defense, `Lessons` evaluation, and cost auditing.
   - **[Stock terms (Glossary)](stock-terms.md)** — Fast A-to-Z plain-English lookup for every market, chart, research, and `vnt` term.
2. **Understand how screens work, what they show, and real examples**:
   - [Getting started](getting-started.md) — Screen layout, the 8 workspaces, themes, and safe onboarding.
   - [1 · Today](today.md) · [2 · Market](market.md) · [3 · Stock](stock.md) · [4 · Find](find.md) · [5 · Paper](paper.md) · [6 · Lab](lab.md) · [7 · Agent](agent.md) · [8 · Records](records.md).
   *(Every chapter explains **purpose → benefits/stories → screen images & examples first**, and puts **navigation & keyboard controls cleanly at the bottom** once you know what each screen is for.)*
3. **Optional integrations & safety reference**:
   - [Soinon in Codex and Claude Code](mcp.md) — Connect local AI chats (`vnt mcp serve`) with 5 worked trading scenarios (morning triage, thesis checks, `T+2`/band previews, and TUI-confirmed order requests).
   - [Command line](command-line.md) — `vnt` CLI commands for scripting, diagnostics, and database recovery.
   - [Safety and your data](safety-and-data.md) — Paper-only guarantees, local SQLite storage, model costs, and hard limits.

## Two words used everywhere in this guide

- **Saved** means read from your local SQLite database file on your computer. Pages always state how old saved data is.
- **Live** means fresh quotes polled from public market feeds while the Vietnamese exchanges are open (`ATO`, `● CONTINUOUS`, `ATC`).
