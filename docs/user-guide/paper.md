# 5 · Paper

**Purpose:** Practise trading stocks with simulated cash under authentic Vietnamese market mechanics — **100-share lots, exchange ticks, `±7%/10%/15%` daily bands, T+2 settlement at `13:00`, broker fees, and sell tax** — plan your stop-loss and target before entering, keep hard risk guards on, and audit your decisions honestly when trades close.

*(New to position sizing, `1R`, `ATR14` stop distance, expectancy, or Vietnam `T+2` / gap hazards? Read [Risk management & position sizing](risk-management.md).)*

> **Paper only.** Simulated orders never reach a real broker. Live paper orders, stops, and targets are evaluated **only while `vnt` is open**; moves while the app is closed are not replayed.

---

## Use cases & user stories (Benefits)

- **Learning Vietnam trading mechanics safely:** *"As a newcomer, I keep mixing up round lots, tick sizes, and when newly bought shares actually settle. Let me make mistakes with pretend money first."* → Paper enforces exact exchange rules and shows clear settlement timelines whenever an order cannot fill yet.
- **Building risk-first sizing habits:** *"I want to cap every trade loss at 0.5% of my account and verify my stop isn't tighter than normal daily volatility (`ATR14`)."* → Every buy ticket calculates **`Size it from risk`** and **`Stop against a usual day`** before you confirm.
- **Fixing repeated emotional mistakes:** *"I want to know whether I actually follow my stops and which entry reasons (`Price above MA20`, `Volume confirmation`) make money over time."* → **Review**, **Your reasons**, and **Trade review** track your discipline and outcomes objectively.

---

## 1. Your first paper account

On your first visit, Paper offers a simple guided setup (`500,000,000 ₫` or custom starting cash, broker fees, sell tax, and safe default limits). You can run multiple paper accounts (`DEMO_01`, strategy sandboxes, etc.); one account stays **active** in the top-right header badge. *(Lab practice replays keep separate isolated cash.)*

![Paper First run setup creating your initial simulated trading account](images/paper-first-run.png)

---

## 2. Portfolio workspace (`0 Overview` – `5 Review` + `More`)

### `0 Overview` — Portfolio health & `NEEDS YOU`
**Purpose:** Check total equity, available cash, urgent stop/settlement warnings, all positions, and hard engine caps on one screen.

![Paper Overview showing equity curve, Needs you alerts, open positions table, Risk bars, and open orders](images/paper-overview.png)

**What each block shows (illustrative `DEMO_01` synthetic screen):**
- **Top summary strip:** Total `EQUITY` (`499,409,575 ₫` + mini curve), `TODAY` change (`-0.6%` vs `VN-Index -0.8%`), `SINCE START` (`-0.1%` vs `VN-Index -1.9%`), and `CASH YOU CAN USE` (`144,879,575 ₫` free vs `5,007,500 ₫` reserved by open buy orders).
- **`NEEDS YOU`:** Flags urgent actions up front (`VIX and TCX have no stop`, `GEX is 2.2% above its stop`, `TCX settles Mon 16 Nov 13:00`). Pressing `p` adds a plan on the selected holding.
- **`POSITIONS` table:** Lists `QTY`, `COST`, `LAST`, `VALUE ₫`, `WEIGHT`, `P&L`, active `STOP`, `TO STOP` distance, and `HELD` days (`Enter` opens full holding details).
- **`RISK` & `OPEN ORDERS` (bottom):** Left side shows live bars for hard `Daily loss` and `Positions` (`5 of 10`), `To stops` (`-21,000,000 ₫` across `3` armed stops), and `Largest` stock/sector (`GEX 30.7% · Banks 37.2%`); right side lists open limits, armed bracket stops, and **`LAST CLOSED`** (`HPG +165,575 ₫ · +0.4 R`).

### `1 Positions` — Detailed holdings & `Can sell`
**Purpose:** Check **Can sell**, individual FIFO lots, armed bracket orders, and briefing notes per holding.

![Paper Positions tab showing holdings table and selected position lot breakdown, orders, and notes](images/paper-positions.png)

**What each block shows (illustrative `DEMO_01` synthetic screen):**
- **Why `CAN SELL` can read `0`:** `CAN SELL` equals *settled shares minus shares already reserved by open SELL orders*. On `GEX` above, all `5,600` shares are settled, **yet `CAN SELL` shows `0`** because resting bracket orders (`SELL stop 26.80` + `SELL limit 31.00`) reserve all `5,600` shares (`IF YOU SELL NOW` explains why!). On `TCX`, `CAN SELL` is `0` because its `200` shares have not yet reached `T+2 13:00` settlement.
- **`YOUR PLAN` & `LOTS` (bottom):** Shows entry cost vs last price (`+9.6%`), visual `stop ──●─────── target` gauge, dong loss at stop (`-3,360,000 ₫`), individual buy lots (`16 Oct 3,000 settled`, `23 Oct 2,600 settled` — or `◐ pending` until `T+2 13:00`), `ORDERS ON IT`, and your latest **`FROM THE BRIEFING`** note.

### `2 Orders`, Passive Limit Queues, Split Targets & Unsettled Sale Cash (`Receivables`)
**Purpose:** Follow every resting, queued, filled, cancelled, or rejected order with plain-English triggers (**`IT FILLS WHEN`** and **`GOOD UNTIL`**) and saved **Drafts**.

![Paper Orders tab showing passive limit FIFO queue estimate, split-target bracket legs, and unsettled T+2 sale receivables](images/paper-orders.png)

**What the picture shows (illustrative examples using synthetic data):**
- **Passive limit queue (`PASSIVE LIMIT QUEUE`):**
  - *What it means:* Vietnamese exchanges fill same-price limit orders in **first-in, first-out (`FIFO`)** order. Open limit buys estimate shares ahead from public top-of-book depth and matched trades (for example `BUY 400 VCB @ 61.80` showing `QUEUE · ~142,300 sh ahead (42,700 traded) of 185,000 initial`; cancellations ahead between polls are not observable).
  - *What to do when amending (`A`):* **Reducing shares** keeps your place in line; **changing price** moves your order to the back of the new tier; **increasing shares is refused**, so place a separate new order for extra shares instead of disturbing your older spot.
- **Split-target brackets (`FPT` example):**
  - *What it means:* On a BUY of `200+` shares (`s` inside `1 Edit`), you can split profit exits across **`Target 1`** (e.g., `300 FPT @ 94.00`) and **`Runner Target 2`** (`300 FPT @ 99.50`). When `Target 1` fills, `vnt` **reduces the stop quantity automatically** (`600 -> 300` runner shares) without moving your stop price.
- **Unsettled sale cash (`UNSETTLED T+2 SALE RECEIVABLES`):**
  - *What it means:* A **receivable** is cash owed to your account from a completed sale waiting to finish clearing (`#0010 VNM 21,180,000 ₫` settling `Wed 18 Nov 13:00`).
  - *Why it matters:* Unlike unsettled *bought shares* shown under Risk, this table tracks **sale cash** you cannot reuse for new buys until `T+2 13:00` (unless `T+2 + advance` mode is on). Both Review and Submit recognize sale cash that has reached `T+2 13:00` consistently.

**Understanding stop protection states:**
- `● order active` — Live stop order armed and watching quotes while `vnt` runs.
- `◐ pending` — Bought shares haven't settled (`T+2 13:00`); bracket stop activates automatically upon settlement.
- `○ plan only` — You saved a planned stop price, **but no actual order is armed**.
- `▲ no plan` — Neither stop plan nor order exists.

**Drafts:** Save limit orders you are not ready to submit yet, or queue them for the next continuous open (all risk limits are re-checked before execution).

### `3 Journal` — Immutable facts + your notes
**Purpose:** Pair permanent account execution receipts (`Orders` and `Fills`) with your editable trading thoughts, tags, and revision history.

![Paper Journal tab pairing trade entries, reasons, and manual notes](images/paper-journal.png)

**What each section shows (illustrative `DEMO_01` synthetic screen):**
- **Top table (`BY TRADE` or `v by event`):** Lists `STOCK`, `OPENED -> CLOSED` window, `RESULT %`, your written **`WHY YOU BOUGHT`** (`no note` highlighted when blank), and **`PLAN`** (`stop 60.30 · target 66.00`, `stop kept`, `stop moved once`, or `no stop`).
- **Bottom detail timeline:** Shows exact immutable fill timestamps and cost (`Fri 13 Nov 10:42 · BUY 300 at 62.20 · order #0012 · cost 18,687,990 ₫`) beside your editable **`Your note`** (`n` adds a note; `/ filter` searches; `r` shows edit history) and upcoming `planned shares settle` milestone.

### `4 Performance` & `Trade review`
**Purpose:** Judge closed trades after fees, sell tax, and any cash-advance financing — tracking equity against `VN-Index`, win/loss averages, stop discipline (*With a stop* vs *Stop kept*), and **`R` multiples**.

**What `i` (`PERFORMANCE DETAILS`) shows:**
- **Exact 1-VND P&L bridge:** Sums gross price capture, credited dividends, commissions, sell tax, and **Advance fees** — matching `Positions` `LAST CLOSED` cleanly on the exact same closed round-trip.
- **Unfilled-order advance disclosure:** If a cash-advance limit order was canceled or expired before filling, its financing fee appears separately as **`Unfilled-order advances`** beside **`Net after unfilled adv.`** (and remains visible even after account resets) instead of vanishing or altering unrelated trades.
- **Slippage & risk beyond `-1R`:** Shows decision-to-fill slippage coverage and total net loss beyond original planned risk (`-1R`).

![Paper Performance tab showing equity curve vs VN-Index, advance-fee P&L bridge, and closed trades table](images/paper-performance.png)

![Paper Performance Details reconciling closed-trade P&L with separate unfilled-order advance fees](images/paper-unfilled-advances.png)

Selecting any closed trade opens **Trade review**, putting **Your plan** beside **What happened** over an enlarged price chart marking entry (`B`), exit (`S`), plan edits (`◆`), and fill receipts (plus an optional paid AI Trade coach reading objective facts only):

![Trade review screen comparing your entry plan, what happened, daily price chart with buy/sell/plan-change marks, and fill receipts](images/paper-trade-review.png)

#### Frozen Research on `Trade review` (`e`) & honest price-basis checks
When an order carried an attached **Research decision** (such as `Review plan · v1`), **Trade review** displays that exact frozen revision right at the top (`e` opens the original source evidence — editing that decision into `v2` later never alters your historical trade record!). Notice also that whenever public daily bars lack a verified adjustment match against raw account fill prices, `Trade review` lists fills cleanly instead of plotting mismatched scales on one chart, and you can press **`x`** to save a standalone offline **HTML page** (or **`s`** for a redacted sharing copy; see [8 · Records — Exports](records.md#5-exports--standalone-html-pages)):

![Trade review showing attached frozen Research v1 revision, account fill timestamps, and explicit price-basis disclosure](images/paper-trade-review-research.png)

### `5 Review` & `Your reasons`
**Purpose:** Evaluate your *process* each week (stop usage, written reasons, benchmark vs agent & `VN-Index`), never grading or lecturing you:

![Paper Review tab tracking weekly trades opened, stop discipline, benchmark comparison, and entry reasons](images/paper-review.png)

**What each section shows (illustrative `DEMO_01` synthetic screen):**
- **`THIS WEEK` & `YOU, THE AGENT AND THE INDEX`:** Summarizes weekly closed/opened counts with vs without stops, beside cumulative return against your `AGENT_ACC` book (`Too early to tell` when under 20 trades) and `VN-Index`.
- **`WHAT YOUR CLOSED TRADES SHOW`:** Compares stop-protected trades (`3 trades · avg +0.6 R`) against unstopped trades (`two losses = 133% of total loss`) so emotional exceptions stand out immediately.
- **`CLOSED TRADES` table & shortcuts:** Lists `CLOSED`, `STOCK`, `NET ₫`, `RESULT %`, `R`, `PLAN`, `NOTE`, and **`REVIEW`** status (`Enter` opens Trade review, `M` asks Trade coach, `w` opens **Your reasons**, `H` opens **Habit coach**, `A` opens Agent Track record).

Opening **Your reasons (`w`)** groups closed trades by the structured entry reasons you chose on buy tickets (*Volume confirmation*, *Price above MA20*, *A level you named*) and checks how often each condition still held 5 and 20 sessions later (*blind replays are counted separately so practice stays clean*). Pressing **`H`** opens **Habit coach** across up to 30 closed round-trips and 40 completed Chart Study calls (`$0` Go cohort facts + blind drill links via `t`; model summary unlocks once the account reaches `>= 10` closed round-trips or `>= 15` study calls — see [7 · Agent](agent.md#5-pre-trade-stress-test--habit-coach)):

![Your reasons ledger grouping trades by entry reason such as Volume confirmation and Price above MA20](images/paper-your-reasons.png)

### `More` → `Accounts` & `Risk`
- **Accounts:** Switch active accounts, create new sandboxes, or edit fees, limits, and **Sale cash** policy (`Instant (legacy)`, `T+2 settled`, or **`T+2 + advance (Ứng trước)`**, which uses `vnt`'s paper-simulation defaults of `3.5 bps/day` — `1 bps = 0.01%` — and a `10,000 ₫` minimum fee per order; real broker policies vary). Changes apply strictly from the next order without rewriting past fills, and resetting an account saves a backup and keeps retained advance disclosures first:

![Paper Accounts manager listing DEMO_01 and other paper accounts](images/paper-accounts.png)

![Editing paper account fees, limits, and T+2 sale-cash policy](images/paper-account-policy.png)

- **Risk (`5` toggleable guards + settled shares vs. heat):**
  - **What it enforces:** Hard engine caps (`Daily loss` pauses new buys; `Open positions` blocks extra slots) plus **Five Guards** (`↑`/`↓` select, `g` toggle): *Stop-loss on every buy*, *Cap per stock (`at cost`)*, *Pause on drawdown* (closing losses latch a **Realized drawdown** pause until cleared in Risk, whereas **Marked drawdown** recalculates open close losses dynamically at Review and submit so a recovery close automatically re-allows BUYs), *Cap per sector* (`s` Sectors tagging — note that **untagged stocks bypass the sector-specific cap check**, so tag holdings first; for example, with `Banking` at `36%` under a `40%` sector cap, a `+10%` tagged `Banking` BUY is blocked at `46%` while an untagged stock passes the sector check), and *Cap on portfolio heat* (`Total heat ÷ Equity at cost`).
  - **How Portfolio Heat works:** `vnt` normally computes active-stop decline from each settled stock's **eligible saved closing price** down to its stop price (falling back to **purchase cost** only when unavailable) plus exit fees/tax, then adds unstopped or unsettled shares (`shares × mark`) and **open BUY commitments** (`entry cost + buy fee`) — divided by **equity at cost**. See the [worked Portfolio Heat example](risk-management.md#how-vnt-calculates-portfolio-heat-what-it-means--worked-example).
  - **Unsettled shares (`Settling (T+2)`) vs. sale cash:** Risk's **`Settling (T+2)`** row (`200 sh · 5,300,000 ₫`) tracks **bought shares awaiting settlement** (cannot be sold or stop-protected yet), whereas **unsettled sale cash** (`receivables`) appears separately under **`2 Orders → UNSETTLED T+2 SALE RECEIVABLES`**. Press `PgUp`/`PgDn` in Risk to read `Decline to active stops`, `Unstopped / settling notional`, active vs pending rows, and the bottom **`VN-Index`** context line.

![Paper Risk view showing five guards, unsettled T+2 shares, stop decline, and unstopped exposure](images/paper-risk.png)

![Paper Risk details showing portfolio heat cap, active vs pending risk, and VN-Index context](images/paper-risk-heat.png)

---

## 3. Placing a planned order (`1 Edit` → `2 Review` → `3 Result`)

### How Paper validates and matches prices
Before filling any order, the engine enforces Vietnam's exact market rules:
- **Valid tick & rule tiers (`HOSE` / `HNX` / `UPCoM`):** HOSE stocks use `< 10,000 ₫` (`10 ₫`), `10,000–49,950 ₫` (`50 ₫`), and `≥ 50,000 ₫` (`100 ₫`); **HOSE ETFs** use flat `10 ₫` ticks (`43,130 ₫` is accepted for an ETF, rejected for a stock); **HNX** (`±10%` band) and **UPCoM** (`±15%` band, session-VWAP reference note) use `100 ₫` ticks; and **Covered Warrants** are guarded from accidental paper buys.
- **Quote freshness & bands:** Immediate fills require a live quote received within **`60 seconds`**, and limit/stop prices must sit within the daily **Floor–Ceiling** (`±7%` HOSE / `±10%` HNX / `±15%` UPCoM).
- **Top-of-book & depth matching:** **Limit buys** fill only when `BestAskPrice ≤ limit` (at the ask, capped by `BestAskVolume` — producing realistic partial fills on thin books); **Limit sells** fill when `BestBidPrice ≥ limit` (at the bid, capped by `BestBidVolume`). **Market** orders execute immediately at `BestAskPrice` / `BestBidPrice` (rejected if depth is zero).

### Worked beginner example: buying `300 VCB` with a full risk plan

![Paper order Edit screen buying 300 VCB with stop-loss, target, ATR usual-day comparison, risk sizing, and dated timeline](images/paper-order-edit.png)

1. **`THE ORDER`:** Choose `Limit 62.20` for `300` shares (`lot 100` enforced, costing `~18,687,990 ₫` with fees).
2. **`PROTECT IT`:** Set Stop-loss **`60.30`** (`-3.1%`, just under `support 61.20`) and Target **`66.00`** (`+6.1%`). Keep *After it settles* active so your protective bracket arms automatically on **`Tue 17 Nov 13:00`** when shares settle.
3. **`STOP AGAINST A USUAL DAY`:** `vnt` checks `ATR14` (`1.8%` / `1.12`) and confirms your stop sits **`1.6 usual days`** away (hit on only `4 of 60` past days) — and warns clearly that unsettled shares are unprotected until `Tue 13:00`.
4. **`SIZE IT FROM RISK` vs after-cost sizing:** Using `0.5%` equity risk (`2,497,000 ₫`) divided by price distance (`1,900 ₫/sh`), the ticket shows `1,300` shares max **before fees and tax** (`1,300 × 1,900 = 2,470,000 ₫` price loss, or **`2,787,265 ₫`** once `0.15%` buy/sell commissions and `0.10%` sell tax are included). Buying **`300` shares** (`-643,000 ₫`, `~0.1%` of equity after fees/tax as previewed under `At the stop`) keeps true loss well below budget with `1.7×` reward-to-risk; use **`:plan`** when you want lot-rounded size computed directly **after** fees and sell tax.
5. **`RESEARCH` & `YOUR REASON` *(optional accountability links, skipped in this basic `VCB` walkthrough)*:** Move to **`RESEARCH`** (`c` choose, `r` remove, `Enter` inspect) to link a saved [Research decision](stock.md#connected-research-from-find-source-evidence--saved-decisions) (`Watch · v1`), or record **`Which fact`**, **`Wrong if`**, and **`Why`** (see [Separate walkthrough C](#separate-walkthrough-c-attaching-a-saved-research-revision-100-mbb-synthetic-data)).
6. **`2 Review` (`300 VCB`) & Pre-trade `STRESS-TEST` (`M`):** Confirm all engine checks (`all pass`) and the dated settlement timeline (`Tue 17 Nov 13:00`, or press **`M`** for `$0` Go yardsticks vs `ATR14`, ceiling room, `T+2` lock, and sector `%` — read-only, never blocking `Place`):

![Paper order Review screen confirming all checks pass for BUY 300 VCB at 62.20 before submission](images/paper-order-review.png)

7. **`3 Result` (`300 VCB`, empty-reason variant):** Once filled, see order confirmation (`#0012 · 300 VCB at 62.20`), remaining settled cash (`126,191,585 ₫`), and settlement timing (`Tue 17 Nov 13:00`). Because this walkthrough left `Research`, `Which fact`, `Wrong if`, and `Why` blank on `1 Edit`, `3 Result` shows the **`WHY YOU BOUGHT`** optional `200`-character box (`Save and open Positions` on `Enter`); if any of those fields was populated on `1 Edit`, `3 Result` displays a read-only **`YOUR REASON`** summary instead and carries `Why` straight into **Journal** without prompting again:

![Paper order Filled result confirming order #0012 for 300 VCB, settlement date, and optional WHY YOU BOUGHT box](images/paper-order-result.png)

### Separate walkthrough A: Split-target BUY bracket (`600 FPT`, synthetic data)
- **What it means:** On any BUY order of `200` shares or more, pressing **`s`** inside `1 Edit` splits exit profit-taking into **`Target 1`** (e.g., `300 FPT @ 94.00`) and **`Runner Target 2`** (`300 FPT @ 99.50`) while leaving one protective **`STOP`** (`600 @ 84.80`).
- **Why it matters:** If `Target 1` fills, `vnt` **reduces the stop quantity automatically** from `600` to `300` runner shares without moving your stop price—letting you lock in partial gains while letting the remaining half run.
- **What the picture shows:** Below, `SPLIT TARGETS` previews net outcomes after fees, `0.10%` sell tax, and estimated `T+2` advance cost across stop-out (`-2,463,915 ₫`), `Target 1` + runner stop (`+289,185 ₫`), and full target hit (`+4,688,160 ₫`).

![Split Targets configuration for synthetic 600 FPT order showing Target 1, Runner Target 2, and net outcomes](images/paper-split-target.png)

### Separate walkthrough B: Cash-advance order & cancellation (`500 VNM`, synthetic data)
- **What it means:** In an account using `T+2 + advance (Ứng trước)`, `2 Review` lets a BUY draw against unsettled sale receivables using `vnt`'s paper-simulation defaults (`3.5 bps/day`, `10,000 ₫` minimum fee per order; actual broker policies vary).
- **Worked cash-advance arithmetic (`500 VNM @ 42.30`):**
  1. **Order reserve (`notional + 0.15% fee`):** `500 × 42,300 = 21,150,000 ₫` + `31,725 ₫` buy commission = **`21,181,725 ₫`**.
  2. **Settled cash shortfall:** Suppose free settled cash is `12,575 ₫` (`shortfall = 21,181,725 − 12,575 = 21,169,150 ₫`) while a `29,925,000 ₫` sale receivable settles `2` calendar days later at `T+2 13:00`.
  3. **Principal advanced & financing fee (`2` calendar days × `3.5 bps/day`):** Advancing **`21,183,979 ₫`** gross receivable incurs `max(10,000, ceil(21,183,979 × 2 × 3.5 / 10,000)) =` **`14,829 ₫`** fee (`21,183,979 − 14,829 = 21,169,150 ₫` net cash delivered).
  4. **What `1 Edit` vs `2 Review` shows:** `1 Edit` itemizes the exact `Cash-advance fee` row whenever settled cash is short; on `2 Review` below (`16,551 ₫` settled-cash capture captured after hours), `Cash after` reads **`0 ₫ of 16,551 ₫`** (free cash drains first) and checks show `+ Session: Unknown` because market hours were closed (live quote/session checks run again on submission).
- **What happens if canceled or expired unfilled:** Canceling returns the `21,181,725 ₫` order reserve, **but the `14,829 ₫` advance fee stays charged** — disclosed separately under **`Unfilled-order advances`** in **Performance Details (`i`)** (`paper-unfilled-advances.png` above, surviving account resets) so it never hides or distorts unrelated closed trades.
- **What to check:** Verify the `Until Wed 18 Nov 13:00` settlement warning and **Checks** list (`Cash covers the reserve`, `Stop-loss set`) before confirming `Place`.

![Paper order Review screen for synthetic 500 VNM cash-advance order at 42.30](images/paper-order-review-advance.png)

### Separate walkthrough C: Attaching a saved Research revision (`100 MBB`, synthetic data)
- **What it means:** Inside `1 Edit`, pressing `c` on **`RESEARCH`** lets you attach a saved revision such as **`Watch · v1`** (`optional · sets no price, size, stop or reason`) alongside **`Which fact`**, **`Wrong if`**, and **`Why`**.
- **What the picture shows:** In this separate synthetic ticket on account **`VY`** (`100 MBB @ 40.00`, stop **`38.00`** `-5.0%`, target **`46.00`** `+15.0%`), `Watch · v1` links the original analysis into the order record so it stays frozen in **Trade review** and HTML exports, and populating any field here switches `3 Result` to its read-only `YOUR REASON` summary view instead of prompting again after fill.

![Paper order Edit ticket for synthetic 100 MBB in account VY showing attached Research revision Watch v1 above Your Reason](images/paper-order-research-attached.png)

### What happens when an order violates a rule (`Not accepted`)
If you attempt something disallowed — such as selling shares bought yesterday before `T+2 13:00` settlement — `vnt` refuses cleanly, illustrates the timeline, and offers immediate next actions (set a reminder when settled, schedule a post-settlement stop, or edit the order):

![Paper order Not accepted screen explaining Vietnam T+2 settlement lock and actionable recovery keys](images/paper-order-rejected.png)

---

## 4. Account-Free Trade Calculator (`:plan` / `p`)

Open **`:plan [SYMBOL]`** from anywhere — or press **`p`** on a flat Stock page — to size a trade before committing to any order or even creating a paper account:

![Plan a Trade calculator sizing 500 FPT from 0.80% risk with fee, tax, ATR14 multiple, T+2 settlement, and broker checklist](images/paper-plan-calc.png)

![Plan a Trade calculator showing stock and sector concentration cap checks for FPT](images/paper-plan-calc-caps.png)

- **Nine inputs (`Symbol`, `Venue`, `Capital VND`, `Risk %`, `Entry VND`, `Stop VND`, `Target VND`, `Fee bps`, `Sell tax bps`; note `1 bps = 0.01%`):** In this **illustrative synthetic `FPT` example**, the calculator automatically outputs lot-rounded shares (`500` shares = `5` lots), total cash outlay + fee (`44,316,375 ₫`), stopped loss net of fees/tax (`-1,972,500 ₫` / `-0.8%`), target return (`+3,563,625 ₫` / `+1.81 R`), `ATR14` stop distance (`0.8× ATR14`), **`T+2 13:00`** sellable timestamp, and account stock/sector cap checks when an active paper account sets caps.
- **Zero-pressure handoffs (`Tab`/`↑`/`↓` field, `←`/`→` venue, when not typing in `Symbol`):**
  - **`c` (or `Ctrl+Y` from anywhere):** Copy the plain-text **`BROKER ORDER CHECKLIST`** (`zero credentials in vnt`).
  - **`d` save decision:** Save your calculated `entry`, `stop`, optional `target`, and sized shares as a frozen **`Plan to act`** Research decision (`no order placed`, returning to `:plan` on save or `Esc`).
  - **`B` open in paper:** Launch an editable Paper BUY limit draft prefilled with your sized shares, limit, stop, and target while **preserving validated exchange metadata** (for instance carrying **`SHS / HNX`** cleanly even without a cached quote; never auto-submitted).

---

## How to open and use Paper (Controls)

Open **Paper** via `F3` → `5`, `:portfolio`, or `P` on the Market board (`:plan [SYMBOL]` opens the calculator). Switch tabs with `←` `→` or `0`–`5`, and open **Accounts / Risk** with `m` (`Esc`/`q` closes Paper).

### Quick reference keys
- **Order ticket (`B` buy / `X` sell anywhere):** `↑` `↓` field · `←` `→` choice · `t` order type · `r` size from risk (or remove attached research when on `Research`) · `s` Split Targets (`>= 200` BUY shares) · `M` (`2 Review`) Pre-trade `STRESS-TEST` · `c` choose research (on `Research` field) or list checks · `Enter` Review → submit (`r` refreshes stale quotes) · `Esc` discard.
- **Positions:** `B` / `X` buy/sell · `p` edit stop/target plan · `n` note · `F2` open Stock page.
- **Orders:** `Enter` details (`e` inspect attached Research) · `A` amend (reduces qty keeping FIFO priority, changes price moving to back; extra shares need a new order) · `C` cancel (asks first) · `f` filter · `d` drafts & queued orders.
- **Journal:** `n` new note · `A`/`Enter` edit/annotate · `D` delete (asks first) · `v` by trade/event · `/` filter · `r` note history · `x` export CSV.
- **Performance & Review:** `Enter` open Trade review (`e` original Research · `M` coach · `x` export CSV/JSON/HTML page, `s` sharing copy) · `s` save equity now · `w` open **Your reasons** · `A` Agent track record · `H` Habit coach · `i` **`PERFORMANCE DETAILS`** (incl. unfilled advances).
- **Accounts & Risk:** `Enter` switch/restore account · `n` new · `e` edit fees/limits/Sale cash (`←`/`→` policy) · `R` reset (retaining unfilled advance disclosures) · `g` toggle guards on Risk · `s` Sector tags · `PgUp`/`PgDn` scroll risk details.
