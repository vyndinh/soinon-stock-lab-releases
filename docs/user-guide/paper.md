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

Notice how **`NEEDS YOU`** puts risk gaps right up front (`VIX and TCX have no stop`, `GEX is 2.2% above its stop`, `TCX settles Mon 16 Nov 13:00`), while **`RISK`** displays live bars for hard **Daily loss** and **Open positions** limits plus **Decline to saved stops** (`To stops -21,000,000 ₫`).

### `1 Positions` — Detailed holdings & `Can sell`
**Purpose:** Check **Can sell** (settled shares not already reserved by open sell orders), individual entry lots, linked orders, and briefing notes per holding.

![Paper Positions tab showing holdings table and selected position lot breakdown, orders, and notes](images/paper-positions.png)

### `2 Orders` & Protection states
**Purpose:** Follow every resting, queued, filled, cancelled, or rejected order with plain-English triggers (**`IT FILLS WHEN`** and **`GOOD UNTIL`**) and saved **Drafts**.

![Paper Orders tab showing active bracket stops, waiting limit orders, and order lifecycle](images/paper-orders.png)

**Understanding stop protection states:**
- `● order active` — Live stop order armed and watching quotes while `vnt` runs.
- `◐ pending` — Bought shares haven't settled (`T+2 13:00`); bracket stop activates automatically upon settlement.
- `○ plan only` — You saved a planned stop price, **but no actual order is armed**.
- `▲ no plan` — Neither stop plan nor order exists.

**Drafts:** Save limit orders you are not ready to submit yet, or queue them for the next continuous open (all risk limits are re-checked before execution).

### `3 Journal` — Immutable facts + your notes
**Purpose:** Pair permanent account execution receipts (`Orders` and `Fills`) with your editable trading thoughts, tags, and revision history.

![Paper Journal tab pairing trade entries, reasons, and manual notes](images/paper-journal.png)

### `4 Performance` & `Trade review`
**Purpose:** Judge closed trades after fees and sell tax — tracking equity against `VN-Index`, win/loss averages, stop discipline (*With a stop* vs *Stop kept*), and **`R` multiples**. Pressing **`i`** opens closed-trade **Details**, breaking down exact **1-VND closed-trade P&L** (gross capture, credited dividends, and actual fill fees/tax), **decision-to-fill slippage coverage**, and **loss beyond planned risk (`-1R`)**. This compares the total after-cost net loss with the original planned risk; it is separate from the stop-to-fill price shortfall.

![Paper Performance tab showing equity curve vs VN-Index and closed trades table with R-multiples](images/paper-performance.png)

Selecting any closed trade opens **Trade review**, putting **Your plan** beside **What happened** over an enlarged price chart marking entry (`B`), exit (`S`), plan edits (`◆`), and fill receipts (plus an optional paid AI Trade coach reading objective facts only):

![Trade review screen comparing your entry plan, what happened, daily price chart with buy/sell/plan-change marks, and fill receipts](images/paper-trade-review.png)

#### Frozen Research on `Trade review` (`e`) & honest price-basis checks
When an order carried an attached **Research decision** (such as `Review plan · v1`), **Trade review** displays that exact frozen revision right at the top (`e` opens the original source evidence — editing that decision into `v2` later never alters your historical trade record!). Notice also that whenever public daily bars lack a verified adjustment match against raw account fill prices, `Trade review` lists fills cleanly instead of plotting mismatched scales on one chart, and you can press **`x`** to save a standalone offline **HTML page** (or **`s`** for a redacted sharing copy; see [8 · Records — Exports](records.md#5-exports--standalone-html-pages)):

![Trade review showing attached frozen Research v1 revision, account fill timestamps, and explicit price-basis disclosure](images/paper-trade-review-research.png)

### `5 Review` & `Your reasons`
**Purpose:** Evaluate your *process* each week (stop usage, written reasons, benchmark vs agent & `VN-Index`), never grading or lecturing you:

![Paper Review tab tracking weekly trades opened, stop discipline, benchmark comparison, and entry reasons](images/paper-review.png)

Opening **Your reasons** groups closed trades by the structured entry reasons you chose on buy tickets (*Volume confirmation*, *Price above MA20*, *A level you named*) and checks how often each condition still held 5 and 20 sessions later (*blind replays are counted separately so practice stays clean*):

![Your reasons ledger grouping trades by entry reason such as Volume confirmation and Price above MA20](images/paper-your-reasons.png)

### `More` → `Accounts` & `Risk`
- **Accounts:** Switch active accounts, create new sandboxes, edit fees/limits for future orders cleanly (never rewriting past fills), or reset an account with an automatic backup first:

![Paper Accounts manager listing DEMO_01 and other paper accounts](images/paper-accounts.png)

- **Risk:** Review **hard limits enforced by the engine on every order** (`Daily loss` pauses new buys; `Open positions` blocks excess slots), toggle optional **Guards** (*Stop-loss on every buy*, *Cap per stock*, *Pause after a drawdown*, which tracks both realized losses and marked open losses so new buys block while `Sell` and `Cancel` stay open), inspect **saved-close stop notices** (the dated saved close is below an active stop; this does not establish when it crossed or prove a gap, and a stop-limit may not fill below its limit), and measure current portfolio stop exposure:

![Paper Risk view showing engine-enforced daily loss and open position caps alongside toggleable guards](images/paper-risk.png)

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
4. **`SIZE IT FROM RISK`:** Risking `0.5%` of equity (`2,497,000 ₫`) allows up to `1,300` shares, so buying `300` shares (`-643,000 ₫`, `0.1%` risk) stays well within budget with `1.7×` reward-to-risk.
5. **`RESEARCH` & `YOUR REASON` *(optional accountability links)*:**
   - Move to the **`RESEARCH`** block (`c` choose, `r` remove, `Enter` inspect) to attach a saved [Research decision](stock.md#connected-research-from-find-source-evidence--saved-decisions) revision (such as `Watch · v1`) for this stock. The picker names the paper account and exact revision that will attach — **attaching research sets no price, size, stop, or reason, and places no order**:

![Paper order Edit ticket showing optional attached Research revision v1 above Your Reason](images/paper-order-research-attached.png)

   - Under **`YOUR REASON`**, optionally pick the primary technical fact (`Price above MA20`, `Volume confirmation`, `A level you named`), set **`Wrong if`**, and write a brief **`Why`** so **Your reasons** can verify 5 and 20 sessions later whether your premise held.
6. **`2 Review`:** Confirm all engine checks (`all pass`) and the dated settlement timeline:

![Paper order Review screen confirming all checks pass and showing final timeline before submission](images/paper-order-review.png)

7. **`3 Result`:** Once filled, see order confirmation, remaining cash, settlement timing, and your read-only **`YOUR REASON`** summary (`Enter` opens **Positions** cleanly; any populated `Research`, `Which fact`, `Wrong if`, or `Why` on Edit suppresses duplicate post-fill prompts and carries `Why` straight into **Journal**, while an empty ticket keeps the optional post-fill note box):

![Paper order Filled result confirming order #0012, settlement date, and optional journal note box](images/paper-order-result.png)

### What happens when an order violates a rule (`Not accepted`)
If you attempt something disallowed — such as selling shares bought yesterday before `T+2 13:00` settlement — `vnt` refuses cleanly, illustrates the timeline, and offers immediate next actions (set a reminder when settled, schedule a post-settlement stop, or edit the order):

![Paper order Not accepted screen explaining Vietnam T+2 settlement lock and actionable recovery keys](images/paper-order-rejected.png)

---

## How to open and use Paper (Controls)

Open **Paper** via `F3` → `5`, `:portfolio`, or `P` on the Market board. Switch tabs with `←` `→` or `0`–`5`, and open **Accounts / Risk** with `m` (`Esc`/`q` closes Paper).

### Quick reference keys
- **Order ticket (`B` buy / `X` sell anywhere):** `↑` `↓` field · `←` `→` choice · `t` order type · `r` size from risk (or remove attached research when on `Research`) · `c` choose research (on `Research` field) or list checks · `Enter` Review → submit (`r` refreshes stale quotes) · `Esc` discard.
- **Positions:** `B` / `X` buy/sell · `p` edit stop/target plan · `n` note · `F2` open Stock page.
- **Orders:** `Enter` details (`e` inspect attached Research) · `A` amend price/size · `C` cancel (asks first) · `f` filter · `d` drafts & queued orders.
- **Journal:** `n` new note · `A`/`Enter` edit/annotate · `D` delete (asks first) · `v` by trade/event · `/` filter · `r` note history · `x` export CSV.
- **Performance & Review:** `Enter` open Trade review (`e` original Research · `M` coach · `x` export CSV/JSON/HTML page, `s` sharing copy) · `s` save equity now · `w` open **Your reasons** · `A` Agent track record · `i` closed-trade P&L & slippage details.
- **Accounts & Risk:** `Enter` switch/restore account · `n` new · `e` edit fees/limits · `R` reset (backs up first) · `g` toggle guards on Risk.
