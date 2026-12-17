# Soinon Stock Lab user guide

Use Soinon Stock Lab (`vnt`) to follow Vietnamese stocks and practise with simulated money. You can start without a brokerage account, an API key or any paid AI requests. **No order goes to a real broker.**

## Start here if you're new

These lessons use **RC12**, an unsigned prerelease for testing. If you already use an older version, [back up before upgrading](rc12.md#before-upgrading). [Older model shortcuts can charge you immediately](safety-and-data.md#shortcuts-that-can-send-immediately).

| I want to… | Start with |
| --- | --- |
| Understand what a share is and how Vietnam's market works | [Stock market basics](vietnam-stock-basics.md) · [Look up a term](stock-terms.md) |
| Open the app and read my first price | [Your first 15 minutes](rc12-start.md) |
| Practise buying and selling without risking money | [One FPT paper trade from start to finish](rc12-first-trade.md) |
| See how a strategy picks stocks without live data | [Offline Strategy Preview](rc12-strategy.md) |
| Know what gets sent and what can cost money | [AI requests and approvals](rc12-ai.md) |

**Suggested first session** — Try the 15-minute tour, then follow the paper trade. You can read the entire trade without waiting for the market to open.

Your main records stay on your device. Live data uses the internet. Optional AI and external chat tools can share information outside the app. [Check privacy and backups](safety-and-data.md). The examples are for learning and do not provide investment or tax advice.

## RC12 · unsigned prerelease

Run `vnt version` to check your version. [Start with the RC12 guide](rc12.md).

- [Back up, upgrade and roll back](rc12.md#before-upgrading)
- [Explore strategies without an API key](rc12.md#try-strategy-preview)
- [Review saved decisions](rc12.md#daily-briefing-and-saved-decisions)
- [Check spending limits](rc12.md#check-spending-limits-before-sending) and [reset session approvals](rc12.md#first-request-and-repeat-shortcuts)
- [Review separate scheduled permissions](rc12.md#scheduled-forward-runs-experimental)

## RC12 illustrated walkthroughs

Use these chapters as a reference after the [first two lessons](#start-here-if-youre-new). They show independent offline examples from RC12. Accounts, dates and prices vary between examples. Open an image for a closer look. Expand the compact examples to see the same task at 80×24.

| Task | What to look for |
| --- | --- |
| [Start with Today and the market](rc12-market.md) | Today, Board, Daily Briefing and Saved Decisions |
| [Investigate a stock](rc12-research.md) | Find results, grades, charts, order book and trades |
| [Explore strategies and practise in Lab](rc12-strategy.md) | Strategy Preview, cash limits, saved runs and practice |
| [Plan and place a paper order](rc12-paper.md) | Percentage inputs, sizing, order checks and settlement |
| [Understand paper results](rc12-review.md) | Equity, realized results, fees and trade review |
| [Control paid AI requests](rc12-ai.md) | First approval, repeat shortcuts, spending and resets |
| [Check Agent activity and local records](rc12-agent-records.md) | Decisions, Auto paper, MCP requests, health and exports |

---

## RC9 and RC10 · illustrated walkthroughs

> **Before trying model shortcuts**, check [which keys can send a paid request](safety-and-data.md#model-features). In **RC9 and RC10**, `M` on Stock → Summary or Technicals, `:agent explain`, `M` in Agent Decisions and `e` on a matched `:scan` row or in experimental Agent Portfolios can send immediately. For free evidence, use `e` in Find → Results or on Stock → Summary or Technicals.

Examples use illustrative, offline data. Some illustrations group information to make it easier to compare. In the terminal, the same details may appear on separate lines or require scrolling. Most screenshots show populated inputs and results so you can learn what the screen contains; setup, consent and warning examples show those specific states. Different walkthroughs may use different accounts or periods. Labels and keyboard hints can vary between application versions.

Read colors together with their labels and signs: green marks positive financial results or rising prices; red marks negative results, falling prices, or an adverse risk amount. A breached risk limit can be red even without a minus sign. Gray values may be unavailable or reference-only. In Chart Study, a price fall stays red after a SELL call because the figure describes the price move. Color alone is never a trading instruction.

---

<a id="quick-reading-route-start-here"></a>

## RC9 and RC10 reading route

| Stage | Read first | Time | What you gain |
|---|---|---|---|
| **1 · First session** | [Stock market basics](vietnam-stock-basics.md) → [Getting started](getting-started.md) → [1 · Today](today.md) | ~15 min | Know `kVND` quotes, `100`-sh lots, `T+2 13:00`, `±7%/10%/15%` bands, and safely inspect boards with `$0` risk. |
| **2 · First week** | [Chart reading](chart-reading.md) → [Risk management](risk-management.md) → [3 · Stock](stock.md) & [5 · Paper](paper.md) | 2–3 evenings | Place sized `0.5%–1%` equity simulated orders, protect settled shares with bracket stops, and avoid common `T+2`/gap traps. |
| **3 · Practice & advanced** | [Backtesting theory](backtesting.md) · [6 · Lab](lab.md) · [4 · Find](find.md) · [7 · Agent](agent.md) · [8 · Records](records.md) · [MCP](mcp.md) | Self-paced | Reduce hindsight bias (`Chart Study`, `Replay`), audit Real holdings, and keep AI/CLI tools inside deterministic Go guards. |

---

<a id="one-complete-learning-loop"></a>

## RC9 and RC10 learning loop

Use this route when you want to follow one idea from discovery through review. The examples in the later chapters use different synthetic accounts and dates, so keep your own symbol, account and data timestamp visible at each step.

1. **Check the context.** Open [Today](today.md) and [Market](market.md). Confirm the quote age, exchange, session and saved-bar date before interpreting a move.
2. **Find a candidate.** Run a ready-made [Find](find.md) Idea or a single-signal Pick search. Press `e` to read the frozen checks behind the match. Opening Evidence alone saves no decision.
3. **Write the research decision.** Open Stock with `Enter` or `F2`, compare the frozen **FROM FIND** values with the current view, then save **No change**, **Watch**, **Review plan** or **Plan to act**. This writes a Research decision and places no order.
4. **Test the rule.** From eligible single-signal Evidence, press `b` to prepare [Lab](lab.md) Backtest. Review the rule, period, costs and source before pressing `R`. A saved backtest changes the Lab record and never changes Paper cash or positions.
5. **Practise on hidden history.** Place simulated orders in Replay’s separate account or record a hypothetical call in Chart Study before revealing the next bars. Neither changes the orders in your ordinary Paper account.
6. **Plan a simulated trade.** Use `:plan SYMBOL` for account-free sizing, or open a Paper ticket. Review lot size, fees, tax, stop distance, settlement and account guards. Attaching Research preserves the selected revision with the order.
7. **Make the explicit execution decision.** A draft or chat request is not an order. In Paper Review, scroll to the end if needed. Use `Tab` to select **Place paper order** if it is not already selected. Press `Enter` on that action to submit. The order may still remain waiting or fill partially. The app must be running with usable quotes for matching and protection.
8. **Review and share carefully.** After the round trip closes, open Trade Review and compare the frozen Research revision with fills, reasons and costs. Press `x` in Trade review, then `s` in the export preview for a sharing copy. Save the page and inspect it in [Records → Exports](records.md#5-exports--standalone-html-pages) before sharing. Public symbols, prices, order numbers and dates remain visible.

### What changes at each step

| Action | What it changes | What it does not do |
|---|---|---|
| Find scan | Stores or displays scan results and source evidence | Places no order |
| Research decision | Saves a dated local decision revision | Reserves cash or shares |
| Backtest, Replay or Chart Study | Saves results, replay trades or study calls | Changes the balance of your ordinary Paper account |
| Paper Review → Place | Submits a simulated order to the selected Paper account | Sends anything to a broker |
| Trade Review | Reconstructs a completed simulated round trip | Rewrites the attached Research revision |
| Sharing HTML export | Writes a static local file | Hides public market identity fields |

---

## 1. What features Soinon Stock Lab supports & how they benefit you

| Capability | What it includes | How it benefits a beginner or trader |
|---|---|---|
| **Daily & Live Market Workspace** | Watchlists & custom groups, live quotes (`VPS`), intraday & daily candlesticks, news feed (`CafeF`), foreign investor flow, sector heat map, price/indicator alerts, a **Daily Briefing** tracking changes since your last review, and bilingual Vietnamese search (`?` / `:`) pointing to English destinations. | Replaces noisy social media and scattered browser tabs with one calm view showing only meaningful price moves, dividend dates, and stop warnings. |
| **Deep Single-Stock Research** | Six coordinated views for any stock: **Summary** (levels, 6-month trend, foreign flow, news, agent/events, grouped **`YOUR NOTES`**, and **`FROM FIND`** provenance), **Chart** (daily/weekly/intraday candles with crosshair, swing measure tool, saved price lines with **`±1%` Level touches**, RSI/MACD/VN-Index comparison, and direct stop editing), **Order Book**, **Technicals** (7-factor scorecard, flip thresholds, and 20-session grade history), **Recent Trades**, and local **Backtest** preview — plus **Saved Research Decisions (`v1`, `v2`, …)** with or without a paper account. | Lets you inspect a stock's trend, support/resistance, normal daily volatility (`ATR14`), and news in under a minute — and save your research judgment cleanly without rushing into an order. |
| **Transparent Stock Screening (`Find`)** | Six built-in free quantitative **Ideas**, custom **Pick signals** (with RSI/MACD divergence & **`20D` average value** liquidity filters), optional plain-English **Describe** queries (with explicit preview before scanning locally), immutable **Source evidence**, **`b` Find-to-Backtest handoff** (`Oversold`, `Golden cross`, `Breakout`), and the read-only **`Decisions`** inbox. | Helps you systematically find setups like oversold pullbacks or breakouts, filter illiquid names cleanly, record dated research decisions, and test single-signal entry rules on saved bars without auto-running. |
| **Realistic Paper Trading (`Paper`)** | Multiple paper accounts enforcing Vietnam market rules: **100-share lots**, exchange/ETF/HNX/UPCoM ticks, Covered Warrant buy guard, `±7%/10%/15%` daily price bands, **estimated passive queue positions**, **T+2 13:00** sale-cash & share settlement (`T+2 settled` / **`T+2 + advance (Ứng trước)`**), **Split-target brackets**, **account-free `:plan` Trade Calculator**, five configurable account guards (**stop required on every buy**, **cap per stock**, **drawdown pause**, **cap per sector**, and **portfolio heat**), plus daily-loss and open-position limits. It also includes single-reason ticket flow (`Research`, `Fact`, `Wrong if`, `Why`), **Journal**, **Performance breakdown (`i`, including unfilled-order advances)**, **Trade Review**, and **Your Reasons**. | Teaches real market mechanics and disciplined position sizing safely with pretend money — showing queue estimates, T+2 financing, split targets and closed-trade accounting. |
| **Hindsight-aware Historical Practice (`Lab`)** | **Backtest** (4 rules with floor/ceiling lock deferral, `100-sh account` sizing, **Shared-pool VN30 / Watchlist** capital-contention mode `P`, 30-trade validity checks), **Idea Check (`i`, `5d`/`20d` returns & `10d` excursions)**, blind **Replay** (with optional copied guards), blind **Chart Study** (with **`Regime packs`**, `BUY/SELL/WAIT` calls, drawn lines, **`±1%` Level touches**, and `Study your trades`), **Guided Practice**, **Agent Practice**, and **Grade Check**. | Helps reduce **hindsight bias** and exposes single-stock survivorship and capital-contention effects — measuring how your chart reading, drawn levels, and portfolio slot rules behaved on saved history. |
| **Accountable Trading Assistant (`Agent`)** | Scheduled **Auto Paper** sessions and co-pilot **Decisions (`Needs you`)** driven either by a free deterministic **Go rule** or an optional paid AI **Model**, **Smart-Veto Audit (`Track Record` comparing Model vs Go rule outcomes)**, **`$0` Pre-trade Stress-Test (`M`)**, **`$0` Habit Coach (`H`)**, **Lessons** (*did its reasons hold?*), **Model Cost Log**, and **MCP queued order/decision requests** (Codex, Claude Code, Claude Desktop, Cursor). Strict risk limits stay locked in Go code. | Lets you observe or co-pilot automated proposals inside strict capital limits, benchmark whether AI overrides beat the Go rule, and run `$0` pre-trade yardsticks and habit drills first. |
| **Private Local Records & Export** | Read-only **Real Holdings** tracker across **`Holdings & Plans`**, **`Closed Trips`** (FIFO tax/P&L), and **`Real Reasons`** (broker CSV presets + manual fills), **Dividends / Ex-date** calendar, **Annual Fees & Tax ledger (`:fees`, Real vs Paper separated)**, verified **SQLite Backups**, **CSV / JSON / standalone HTML exports** (including the **`s` sharing preset** in the HTML export preview), **Feed Health**, **Sectors**, and accessible **Themes**. | Keeps your real broker portfolio private on disk, flags potential ex-dividend effects, reconciles annual fees & taxes cleanly, and shares redacted HTML reviews safely. |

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
- **How you use `vnt`:** Before entering a trade in **Paper order**, look at **Stop against a usual day (`ATR14`)** to make sure your stop sits comfortably beyond normal daily swings (for example `1.5× ATR14` and tucked beneath clear **Support**). Then let **Size it from risk** calculate a starting estimate based on risking only `0.5%` of account equity. The ticket helper uses price distance first, so review its fee-and-tax preview or use `:plan` before treating the quantity as a budget-compliant size.

### Story 4 · The chart learner fighting hindsight bias
> *"Everything looks obvious in hindsight on a static chart, so I want an honest test of whether my setups actually work before breaking out."*
- **How you use `vnt`:** Run **Lab → Replay** or **Chart study** with dates and stock names hidden. Commit your call, stop, target, and written reason while future candles remain invisible, then step forward day-by-day and inspect your 5/10/20-bar follow-through against the market's own base rate. Open **Lab → Grade check** to test statistically whether `A`-graded setups outperform `D`-graded setups on your saved history.

### Story 5 · The systematic reviewer connecting research to trades
> *"I keep repeating the same trading mistakes because I jump straight from a stock screener into an impulse buy, then forget why I bought a month later."*
- **How you use `vnt`:** When a stock matches in **Find**, inspect its frozen **Source evidence**, press `b` on eligible single-signal matches to check how that entry rule behaved in **Backtest**, and save a dated **Research decision** (`Watch · v1` — zero order placed!). If the setup matures later, attach `v1` on the **Paper** buy ticket alongside your structured reason (`Price above MA20`, `Volume confirmation`) and *"Wrong if"* rule. When the trade closes, review the frozen `v1` research beside actual fills in **Trade review**, audit **Your reasons**, and press `x` → `s`, review the sharing settings and press `Enter` to save a `-sharing.html` page if you want feedback from a study partner.

---

## 3. Recommended reading order for beginners

1. **Understand the stock market, charts, risk math, testing & AI agents first** *(no keyboard shortcuts required yet)*:
   - **[Stock market basics & how Vietnam's exchanges work](vietnam-stock-basics.md)** — What a share is, why share price ≠ company size, `kVND` quotes, `HOSE`/`HNX`/`UPCoM` bands, `ATO`/`ATC` auctions, KRX rules, `T+2 13:00` settlement, fees/taxes, ex-dividend drops, and foreign flow.
   - **[Reading charts & technical analysis](chart-reading.md)** — How candlesticks, trends, `±1%` support/resistance zones (`Level touches`), volume, indicators, divergences, market regimes, `ATR14` stops, and the 7-factor Grade work.
   - **[Risk management & position sizing](risk-management.md)** — `1R` lot sizing, losing-streak survival math, expectancy, `ATR14` stops, Vietnam `T+2`/floor-gap/ex-date hazards, and engine risk guards.
   - **[Backtesting theory & how `vnt` tests rules](backtesting.md)** — Look-ahead bias, Vietnam `T+2`/limit-band execution, realistic costs, sample size (`>= 30`), Find-to-Backtest scope, drawdowns, and interpreting metrics honestly.
   - **[How `vnt`'s LLM AI Agent works](ai-agents.md)** — Prepared Agent choices versus validated coaching prose, `HOLD`/`ABSTAIN`/`FAILED`, local execution limits, evidence/privacy boundaries, `Lessons` evaluation and cost auditing. Start with the [illustrated FPT decision](agent.md#one-complete-fpt-example-facts--choice--your-confirmation).
   - **[Stock terms (Glossary)](stock-terms.md)** — Fast A-to-Z plain-English lookup for every market, chart, research, and `vnt` term.
2. **Understand how screens work, what they show, and real examples**:
   - [Getting started](getting-started.md) — Screen layout, the 8 workspaces, themes, and safe onboarding.
   - [1 · Today](today.md) · [2 · Market](market.md) · [3 · Stock](stock.md) · [4 · Find](find.md) · [5 · Paper](paper.md) · [6 · Lab](lab.md) · [7 · Agent](agent.md) · [8 · Records](records.md).
   *(Every chapter explains **purpose → benefits/stories → screen images & examples first**, and puts **navigation & keyboard controls cleanly at the bottom** once you know what each screen is for.)*
3. **Optional integrations & safety reference**:
   - [Soinon in Codex, Claude Code, Desktop and Cursor](mcp.md) — Set up a local chat, choose among the prompts and tools, and follow illustrated Paper-order and Watch-note workflows, worked sizing math, data-freshness checks and recovery examples.
   - [Command line](command-line.md) — `vnt` CLI commands for scripting, diagnostics, and database recovery.
   - [Safety and your data](safety-and-data.md) — Paper-only guarantees, local SQLite storage, model costs, and hard limits.

## Two words used everywhere in this guide

- **Saved** means read from your local SQLite database file on your computer. Pages always state how old saved data is.
- **Live** means fresh quotes polled from public market feeds while the Vietnamese exchanges are open (`ATO`, `● CONTINUOUS`, `ATC`).
