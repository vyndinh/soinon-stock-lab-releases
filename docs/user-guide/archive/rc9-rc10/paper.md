# 5 · Paper

> **Archive · RC9 and RC10.** [Open the current guide](../../README.md). Some [older shortcuts](../../safety-and-data.md#shortcuts-that-can-send-immediately) can incur charges without confirmation.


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

![Paper First run setup creating your initial simulated trading account](../../images/paper-first-run.png)

---

## 2. Portfolio workspace (`0 Overview` – `5 Review` + `More`)

### `0 Overview` — Portfolio health & `NEEDS YOU`
**Purpose:** Check total equity, available cash, urgent stop/settlement warnings, all positions, and hard engine caps on one screen.

![Paper Overview showing equity, Needs you closed-below-stop alert, open positions with Protection status, Risk Decline to Saved Stops, and open orders](../../images/paper-overview.png)

**What each block shows (illustrative `DEMO_01` synthetic screen):**
- **Top summary strip & Money map (`DEMO_01`):**
  - Total **`EQUITY`** (`508,732,500 ₫`), **`TODAY`** (`▼ -2,867,000 ₫ -0.6%` vs `VN-Index -0.8%`), **`SINCE START Fri 23 Oct`** (`▲ +8,732,500 ₫ +1.7%` vs `VN-Index -1.9% same days`), and **`CASH YOU CAN USE`** (`154,802,500 ₫ · 30.4%` free vs `5,000,000 ₫` reserved by open buy orders).
  - **How cash and equity fit together (Marked equity vs Equity at cost):**
    - *Overview's marked equity (`508,732,500 ₫`):* `154,802,500 ₫` free cash + `5,000,000 ₫` reserved cash + `348,930,000 ₫` holdings valued at latest/saved prices (+ any unsettled `T+2` sale receivables, `0 ₫` here) = **`508,732,500 ₫`**. Unsettled sale proceeds from completed sells wait under **`2 Orders → UNSETTLED T+2 SALE RECEIVABLES`** until `T+2 13:00`.
    - *Ticket/Risk's equity at cost (`454,200,000 ₫` on `paper-order-edit.png`):* Adds free/reserved cash + unsettled sale receivables + holdings valued at **purchase cost** rather than live quotes, so intraday price flickers cannot constantly shift your stock/sector/risk limits.
- **`NEEDS YOU · 4`:** Flags urgent actions up front (`ACB` plan without stop order, `VIX` without plan or stop, `TCX` stop `25.00` starts `Tue 17 Nov 13:00`, and **`GEX · saved close at or below a stop`** noting `GEX closed Fri 13 Nov at 26.40, below active stop 26.80 · the stop order stays armed for the next open`). Pressing `p` adds a plan on the selected holding.
- **`POSITIONS · 5` table:** Lists `QTY`, `COST`, `LAST`, `VALUE ₫`, `WEIGHT`, `P&L`, `STOP`, `TO STOP` distance, **`PROTECTION`** (`● order active`, `○ plan only`, `▲ no plan`, `◐ starts Tue 17 Nov`), and `HELD` days (`Enter` opens full holding details).
- **`RISK` & `OPEN ORDERS` (bottom):** Left side shows live bars for hard `Daily loss` and `Positions` (`5 of 10`) plus **`DECLINE TO SAVED STOPS`** (`-17,940,000 ₫ · 3.5% of equity` itemized across `● order active` `-5,600,000 ₫`, `◐ pending` `-300,000 ₫`, `○ plan only` `-12,040,000 ₫` where no order would sell, and `▲ no plan`); right side lists resting limits and armed/pending stops (`BUY 100 VCB`, `SELL stop 26.80 GEX · 25.30 HDB`, `SELL stop 25.00 TCX`).

### `1 Positions` — Detailed holdings & `Can sell`
**Purpose:** Check **Can sell**, individual FIFO lots, saved-close stop warnings, armed bracket orders, and briefing notes per holding.

![Paper Positions tab showing holdings table, GEX saved-close-below-stop notice, lot breakdown, orders, and notes](../../images/paper-positions.png)

**What each block shows (illustrative `DEMO_01` synthetic screen):**
- **Why `CAN SELL` can read `0`:** `CAN SELL` equals *settled shares minus shares already reserved by open SELL orders*. On `GEX` above (`5,600` settled shares, `+7,840,000 ₫` unrealized P&L at `26.40` vs `25.00` cost), **`CAN SELL` shows `0`** because resting `SELL 5,600 GEX · stop 26.80` reserves all `5,600` shares (`IF YOU SELL NOW` explains why, and the banner notes `GEX closed Fri 13 Nov at 26.40, below active stop 26.80 · the stop order stays armed for the next open`). On `TCX`, `CAN SELL` is `0` because its `200` shares have not yet reached `T+2 13:00` settlement.
- **`YOUR PLAN` & `LOTS` (bottom):** Shows entry cost vs last price (`5.6% above`), visual `stop ├●──────┤ target` gauge (`Saved close reached or passed a stop` when closed below active stop), individual buy lots (`26 Oct · 5,600 at 25.00 · settled` — or `◐ pending` until `T+2 13:00`), `ORDERS ON IT`, and **`FROM THE BRIEFING`** context.

### `2 Orders`, Passive Limit Queues, Split Targets & Unsettled Sale Cash (`Receivables`)
**Purpose:** Follow every resting, queued, filled, cancelled, or rejected order with plain-English triggers (**`IT FILLS WHEN`** and **`GOOD UNTIL`**) and saved **Drafts**.

![Paper Orders tab showing passive limit FIFO queue estimate, split-target bracket legs, and unsettled T+2 sale receivables](../../images/paper-orders.png)

**What the picture shows (illustrative examples using synthetic data):**
- **Passive limit queue (`PASSIVE LIMIT QUEUE`):**
  - *What it means:* Vietnamese exchanges fill same-price limit orders in **first-in, first-out (`FIFO`)** order. Open limit buys estimate shares ahead from public top-of-book depth and matched trades (for example `BUY 400 VCB @ 61.80` showing `QUEUE · ~142,300 sh ahead (42,700 traded) of 185,000 initial`; cancellations ahead between polls are not observable).
  - *What to do when amending (`A`):* **Reducing shares** keeps your place in line; **changing price** moves your order to the back of the new tier; **increasing shares is refused**, so place a separate new order for extra shares instead of disturbing your older spot.
- **Partial fills & canceling the remainder (worked `BUY 400 VCB @ 61.80` example, `0.15%` buy commission):**
  - *What it means:* A resting limit order can fill in stages. In this example, a matching quote fills `100` of the `400` shares at the limit price. The other `300` stay open.
  - *Worked money trail:*
    1. **Submitted (`400` shares):** Reserves `400 × 61,800 = 24,720,000 ₫` + `37,080 ₫` fee = **`24,757,080 ₫`** out of free cash.
    2. **`100`-share partial fill:** Debits **`6,189,270 ₫`** (`6,180,000 ₫` notional + `9,270 ₫` buy fee) and delivers **`100 VCB`** settling at `T+2 13:00` (`Can sell = 0` until then); **`18,567,810 ₫`** remains reserved for the open `300` shares.
    3. **Cancel the remaining `300` shares.** Select the order and press uppercase `C`. Check the remaining quantity and press `Enter` to confirm or `Esc` to keep the order. A successful cancellation in this example releases **`18,567,810 ₫`** (`18,540,000 ₫` + `27,810 ₫` fee) back to free settled cash (`6,189,270 + 18,567,810 = 24,757,080 ₫`).
  - **Reading RC9 and RC10.** Order details can still show the original reservation as `Cash held` after a partial fill or cancellation. Check the remaining quantity and account balance. Canceling the remainder leaves the `100` filled shares in **Positions** pending settlement.
- **Split-target brackets (`FPT` example)**
  - On a BUY of at least `200` shares, press `s` in `1 Edit` to split the exit. Each fill at Target 1 reduces the number of shares covered by the stop. Its price stays fixed. See the [600-share FPT example](#separate-walkthrough-a-split-target-buy-bracket-600-fpt-synthetic-data).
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

![Paper Journal tab pairing multi-trade history (VCB closed +2.5%, FPT open with reason, MBB, HPG, SSI) and detailed VCB entry/exit fill receipts](../../images/paper-journal.png)

**What each section shows (illustrative `DEMO_01` synthetic screen):**
- **Top table (`BY TRADE` or `v by event`):** Lists `STOCK`, `OPENED -> CLOSED` window, `RESULT`, your written **`WHY YOU BOUGHT`** (including the newly filled `FPT` order's `"Breakout above 42.50 on volume"` alongside closed `VCB` `+2.5%`, `MBB` `-3.7%`, `HPG` `+5.0%`, and blank `SSI` `no note`), and **`PLAN`** (`stop kept`, `stop 41.00 · target 46.00`, etc.).
- **Bottom detail timeline:** Highlights the selected **`VCB` closed 300-share trade** (`PLAN AT ENTRY stop 59.50 · target 66.00 · stop kept`, `WHY YOU BOUGHT ... Pullback to MA50 held cleanly`, `RESULT +465,210 ₫ · after fees and tax`), pairing permanent buy/sell fill receipts (`BUY 300 at 61.20 · cost 18,387,540 ₫ · fee 27,540 ₫` and `SELL 300 at 63.00 · proceeds 18,852,750 ₫ · fee 28,350 ₫ · tax 18,900 ₫`; `n` adds a note; `/ filter` searches; `r` shows edit history).

### `4 Performance` & `Trade review`
**Purpose:** Judge closed trades after fees, sell tax, and any cash-advance financing — tracking equity against `VN-Index`, win/loss averages, stop discipline (*With a stop* vs *Stop kept*), and **`R` multiples**.

**What `i` (`PERFORMANCE DETAILS`) shows:**
- **Exact 1-VND P&L bridge:** Sums gross price capture, credited dividends, commissions, sell tax, and **Advance fees** — matching `Positions` `LAST CLOSED` cleanly on the exact same closed round-trip.
- **Unfilled-order advance disclosure:** If a cash-advance limit order was canceled or expired before filling, its financing fee appears separately as **`Unfilled-order advances`** beside **`Net after unfilled adv.`** (and remains visible even after account resets) instead of vanishing or altering unrelated trades.
- **Slippage & risk beyond `-1R`:** Shows decision-to-fill slippage coverage and total net loss beyond original planned risk (`-1R`).

![Paper Performance Details showing an FPT loss of 179,529 ₫ after costs, including 14,829 ₫ in advance fees](../../images/paper-performance.png)

![Paper Performance Details reconciling closed-trade P&L with separate unfilled-order advance fees](../../images/paper-unfilled-advances.png)

Open a closed trade to compare **Your plan** with **What happened**. The chart marks entries (`B`), exits (`S`) and plan edits (`◆`). Read the fill receipts for actual execution prices.

**Trade coach.** Press `M` to see the estimated cost. Press `y` to send trade facts and summaries of cached bars or `Esc` to cancel the preview. Journal notes stay local. Closing the review after sending can leave the call running. Check the Model log before trying again to avoid a second charge. Check units in the answer. A price of `42,000 VND/share` for 100 shares gives an entry total of `4,200,000 VND` before fees. Compare the planned stop with the lowest actual sale price separately. They can differ.

![Trade review screen comparing your entry plan, what happened, daily price chart with buy/sell/plan-change marks, and fill receipts](../../images/paper-trade-review.png)

#### Frozen Research on `Trade review` (`e`) & honest price-basis checks
When an order carried an attached **Research decision** (such as `Review plan · v1`), **Trade review** displays that exact frozen revision right at the top (`e` opens the original source evidence — editing that decision into `v2` later never alters your historical trade record!). Notice also that whenever public daily bars lack a verified adjustment match against raw account fill prices, `Trade review` lists fills cleanly instead of plotting mismatched scales on one chart, and you can press **`x`** to open the export preview. Choose **Page (HTML)** for an offline file, or press **`s`** in that preview for a redacted sharing copy (see [8 · Records — Exports](records.md#5-exports--standalone-html-pages)):

![Trade review showing attached frozen Research v1 revision, account fill timestamps, and explicit price-basis disclosure](../../images/paper-trade-review-research.png)

### `5 Review` & `Your reasons`
Use **Review** to check your weekly trading habits and compare results over the same period.

![Paper Review showing six closed trades, two losses without stops and a summary of eight buys](../../images/paper-review.png)

- **This week** counts trades opened and closed during the week. The six rows under **Closed trades** include earlier weeks.
- **You, the agent and the index** compares the two paper accounts with VN-Index. The agent has only four closed trades. A comparison needs at least 60 sessions and 20 closed trades before the agent can receive a verdict.
- **What your closed trades show** groups trades by whether the plan included a stop. VND lost `8,184,925 ₫` and SSI lost `11,420,000 ₫`. Both trades had no stop. Together they account for **100.0% of gross realized losses** (`19,604,925 ₫`). This percentage counts losing trades only. Gains on the other four trades reduce the net loss.
- Select a closed trade and press `Enter` for **Trade review**. For a new **Trade coach** request, `M` previews the cost and `y` sends it. Press `H` for the free [Habit coach summary](agent.md#5-pre-trade-stress-test--habit-coach) or `A` for **Agent Track record**.

Press `w` for **Your reasons**. Use `←` and `→` to switch between filled buys and sells. The separate example below shows 37 filled buys, including trades still open. Blind replays have their own totals.

![Your reasons showing 37 filled buys, 31 with a reason and six without](../../images/paper-your-reasons.png)

**Held** tells you whether the reason still applied after 5 or 20 sessions. For **Volume confirmation**, 10 of 11 buys have a 20-session result. The condition held for three, including one losing trade. The eleventh buy is still waiting for its 20th session.

Press `Enter` to list the selected reason’s trades. RC9 and RC10 also offer `t` on the reason row to practise with a blind drill when matching history is available.

### `More` → `Accounts` & `Risk`
- **Accounts:** Switch active accounts, create new sandboxes, or edit fees, limits, and **Sale cash** policy (`Instant (legacy)`, `T+2 settled`, or **`T+2 + advance (Ứng trước)`**, which uses `vnt`'s paper-simulation defaults of `3.5 bps/day` — `1 bps = 0.01%` — and a `10,000 ₫` minimum fee per order; real broker policies vary). Changes apply strictly from the next order without rewriting past fills, and resetting an account saves a backup and keeps retained advance disclosures first:

![Paper Accounts manager listing DEMO_01 and other paper accounts](../../images/paper-accounts.png)

![Editing paper account fees, limits, and T+2 sale-cash policy](../../images/paper-account-policy.png)

- **Risk (`5` toggleable guards + settled shares vs. heat):**
  - **What it enforces:** Hard engine caps (`Daily loss` pauses new buys; `Open positions` blocks extra slots) plus **Five Guards** (`↑`/`↓` select, `g` opens the guard editor): *Stop-loss on every buy*, *Cap per stock (`at cost`)*, *Pause on drawdown* (closing losses latch a **Realized drawdown** pause until cleared in Risk, whereas **Marked drawdown** recalculates open close losses dynamically at Review and submit so a recovery close automatically re-allows BUYs), *Cap per sector* (`s` Sectors tagging — note that **untagged stocks bypass the sector-specific cap check**, so tag holdings first; for example, with `Banking` at `36%` under a `40%` sector cap, a `+10%` tagged `Banking` BUY is blocked at `46%` while an untagged stock passes the sector check), and *Cap on portfolio heat* (`Total heat ÷ Equity at cost`).
  - **Edit guards:** In the editor, use `Tab` or `↑`/`↓` to select a field, type percentages, or use `Space` / `←` / `→` to switch the stop requirement. Press `Enter` to review, then `Enter` again to confirm.
  - **Clear a latched realized-drawdown pause:** Open the guard editor with `g`, press `c` to review clearing the pause, then `Enter` to confirm.
    This restarts the drawdown peak from current equity; it does not erase past losses or switch the guards off.
  - **How Portfolio Heat works:** `vnt` normally computes active-stop decline from each settled stock's **eligible saved closing price** down to its stop price (falling back to **purchase cost** only when unavailable) plus exit fees/tax, then adds unstopped or unsettled shares (`shares × mark`) and **open BUY commitments** (`entry cost + buy fee`) — divided by **equity at cost**. See the [worked Portfolio Heat example](risk-management.md#how-vnt-calculates-portfolio-heat-what-it-means--worked-example).
  - **Unsettled shares (`Settling (T+2)`) vs. sale cash:** Risk's **`Settling (T+2)`** row (`200 sh · 5,300,000 ₫`) tracks **bought shares awaiting settlement** (cannot be sold or stop-protected yet), whereas **unsettled sale cash** (`receivables`) appears separately under **`2 Orders → UNSETTLED T+2 SALE RECEIVABLES`**. Press `PgUp`/`PgDn` in Risk to read `Decline to active stops`, `Unstopped / settling notional`, active vs pending rows, and the bottom **`VN-Index`** context line.

![Paper Risk view showing five guards, unsettled T+2 shares, stop decline, and unstopped exposure](../../images/paper-risk.png)

![Paper Risk details showing portfolio heat cap, active vs pending risk, and VN-Index context](../../images/paper-risk-heat.png)

---

## 3. Placing a planned order (`1 Edit` → `2 Review` → `3 Result`)

### How Paper validates and matches prices
Before filling any order, the engine enforces Vietnam's exact market rules:
- **Valid tick & rule tiers (`HOSE` / `HNX` / `UPCoM`):** HOSE stocks use `< 10,000 ₫` (`10 ₫`), `10,000–49,950 ₫` (`50 ₫`), and `≥ 50,000 ₫` (`100 ₫`); **HOSE ETFs** use flat `10 ₫` ticks (`43,130 ₫` is accepted for an ETF, rejected for a stock); **HNX** (`±10%` band) and **UPCoM** (`±15%` band, session-VWAP reference note) use `100 ₫` ticks; and **Covered Warrants** are guarded from accidental paper buys.
- **Quote freshness & bands:** Immediate fills require a live quote received within **`60 seconds`**, and limit/stop prices must sit within the daily **Floor–Ceiling** (`±7%` HOSE / `±10%` HNX / `±15%` UPCoM).
- **Top-of-book & depth matching:** **Limit buys** fill only when `BestAskPrice ≤ limit` (at the ask, capped by `BestAskVolume` — producing realistic partial fills on thin books); **Limit sells** fill when `BestBidPrice ≥ limit` (at the bid, capped by `BestBidVolume`). **Market** orders execute immediately at `BestAskPrice` / `BestBidPrice` (rejected if depth is zero).

### Worked beginner example: buying `500 FPT` with a full risk plan

![Paper order Edit screen buying 500 FPT with stop-loss, target, risk sizing, Research attachment, and Your Reason](../../images/paper-order-edit.png)

1. **`THE ORDER`:** Choose **`Market`** (`ask 43.00`, or press `t` for `Limit`) for `500` shares (five standard `100`-share board lots, costing **`about 21,532,250 ₫ with fees`** including `32,250 ₫` buy commission).
2. **`PROTECT IT`:** Set Stop-loss **`41.00`** (`-4.7% · under support 41.20`) and Target **`46.00`** (`+7.0%`). Keep *After it settles* active (`Place the stop and target for me`) so your protective bracket arms automatically on **`Fri 18 Sep 13:00`** when shares settle (meanwhile `WHAT HAPPENS` warns `▲ Until Fri 13:00 nothing protects these shares`).
3. **`SIZE IT FROM RISK` vs after-cost sizing:** Using `0.5%` of `454,200,000 ₫` equity at cost (`450,000,000 ₫` cash + `100 FPT` already held at `42,000 ₫`, giving **`2,271,000 ₫`** **before fees and tax**) divided by price distance (`43,000 − 41,000 = 2,000 ₫/sh`), the helper suggests **`1,100` shares** when you press `r` (`1,100 × 2,000 = 2,200,000 ₫` raw price loss, or **`2,383,700 ₫`** once default `0.15%` buy commission `70,950 ₫`, `0.15%` sell commission `67,650 ₫`, and `0.10%` sell tax `45,100 ₫` are included). This is a sizing suggestion; your editable Shares quantity is checked separately against available cash and configured account guards. Buying **`500` shares** (`-1,083,500 ₫`, `0.2%` of equity after fees/tax as previewed under `At the stop`) keeps the estimated stopped-out loss below your selected budget with **`1.3×`** net reward-to-risk (`+1,410,250 ₫` at target); use **`:plan`** when you want lot-rounded size computed directly **after** fees and sell tax. *(Because `ATR14` is `1.26` or `2.8%`, `STOP AGAINST A USUAL DAY` notes `This stop: 1.5 usual days`.)*
4. **`RESEARCH` & `YOUR REASON` *(attached on `1 Edit` before reviewing)*:** Move to **`RESEARCH`** (`c` choose, `r` remove) to link a saved [Research decision](stock.md#connected-research-from-find-source-evidence--saved-decisions) (`Watch · v1`), and record **`Which fact`** (`Price above MA20 · +4.2% · for`, browsed under `FACTS FOR A BUY`), **`Wrong if`** (`a close below 41`), and **`Why`** (`Breakout above 42.50 on volume`). *(See [Separate walkthrough C](#separate-walkthrough-c-attaching-a-saved-research-revision-100-mbb-synthetic-data) for a Limit-order variant on another account `VY`.)*
5. **`2 Review` (`500 FPT`) & Pre-trade `STRESS-TEST` (`M`):** Confirm all engine checks (`Session: Continuous`, `Quote available`, `Lot size: multiple of 100`, `Cash covers the estimate`, etc.), the attached `Research` / `Reason` summary, `MONEY` (`Cost about 21,532,250 ₫ with fees`, `Cash after 428,467,750 ₫ of 450,000,000 ₫`), `WORTH KNOWING` (settlement protection warning + market-order note), and the `Fri 18 Sep 13:00` settlement timeline — or press **`M`** for `$0` Go yardsticks vs `ATR14`, ceiling room, `T+2` lock, and sector `%` (read-only, never blocking `Place`):

![Paper order Review screen confirming all checks pass for BUY 500 FPT with Research and Reason before submission](../../images/paper-order-review.png)

   Read the full review, scrolling to the end if needed. The screenshot already has **Place paper order** selected. If it is not selected, use `Tab` and check the action shown. Press `Enter` on **Place paper order** only when ready to submit. A refresh or resize can clear the selection. `Esc` returns to Edit.

6. **`3 Result` (`500 FPT`, populated-reason variant):** Once filled, see order confirmation (**`#0001 · 500 FPT at 43.00 · 10:00:00`**), remaining settled cash (`428,467,750 ₫`), and settlement timing (`Fri 18 Sep 13:00`). Because this walkthrough populated `Research` and `YOUR REASON` on `1 Edit`, `3 Result` displays the read-only **`YOUR REASON · saved with the order on 1 Edit`** summary and carries those fields straight into **Journal** (`paper-journal.png` above); if all reason fields are left blank on `1 Edit`, `3 Result` shows an optional `200`-character `WHY YOU BOUGHT` text box instead:

![Paper order Filled result confirming order #0001 for 500 FPT, settlement date, and read-only YOUR REASON summary](../../images/paper-order-result.png)

### Separate walkthrough A: Split-target BUY bracket (`600 FPT`, synthetic data)

In `1 Edit`, enter a BUY for `600` FPT at `88.50` with a stop at `84.80`. With the share field selected, press `s` and set **Target 1** to `94.00` for `300` shares and **Runner Target 2** to `99.50` for the other `300`.

![Split Target preview for 600 FPT with a fixed stop at 84.80, two 300-share targets, a 37,065 ₫ advance fee and a 36,715 ₫ cash shortfall](../../images/paper-split-target.png)

**Check the cash.** The illustration shows `Cash shortfall: 36,715 ₫` in the preview. **RC9 and RC10** show the estimated advance fee here and flag insufficient cash in `2 Review`. They do not display the remaining gap on this screen.

Buying `600 × 88,500 ₫` plus the `0.15%` commission requires **53,179,650 ₫**. After the advance fee, at most `32,000,000 + 21,180,000 − 37,065 = 53,142,935 ₫` is available. That leaves **36,715 ₫** uncovered.

Select **Apply split target & return to Edit** and press `Enter` to update the draft. Review blocks this order with the balances shown. Reduce the quantity and recheck both targets, or wait for the sale cash to settle and review the updated estimate.

**How the stop changes.** In RC9 and RC10, `STOP lowers 600 -> 300` refers to shares. Assuming all `600` shares were bought and settled, a partial sale of `100` at Target 1 leaves `500` covered. Selling the remaining `200` at Target 1 leaves `300` covered. The stop price stays at **`84.80`** throughout.

**Read the estimates.** The three hypothetical outcomes include commissions, `0.10%` sell tax and the illustrated advance fee. Selling all shares at the stop gives `−2,463,915 ₫`. Reaching Target 1 and stopping out the rest gives `+289,185 ₫`. Reaching both targets gives `+4,688,160 ₫`. Changing the draft or funding changes the estimates.

### Separate walkthrough B: Cash-advance order & cancellation (`500 VNM`, synthetic data)
- **What it means:** In an account using `T+2 + advance (Ứng trước)`, `2 Review` lets a BUY draw against unsettled sale receivables using `vnt`'s paper-simulation defaults (`3.5 bps/day`, `10,000 ₫` minimum fee per order; actual broker policies vary).
- **Worked 2-calendar-day cash-advance & cancellation arithmetic (`500 VNM @ 42.30`, matching `paper-unfilled-advances.png`):**
  1. **Order reserve (`notional + 0.15% fee`):** `500 × 42,300 = 21,150,000 ₫` + `31,725 ₫` buy commission = **`21,181,725 ₫`**.
  2. **Settled cash shortfall:** Suppose free settled cash is `12,575 ₫` (`shortfall = 21,181,725 − 12,575 = 21,169,150 ₫`) while a `29,925,000 ₫` sale receivable settles `2` calendar days later at `T+2 13:00`.
  3. **Principal advanced & financing fee (`2` calendar days × `3.5 bps/day`):** Advancing **`21,183,979 ₫`** gross receivable incurs `max(10,000, ceil(21,183,979 × 2 × 3.5 / 10,000)) =` **`14,829 ₫`** fee (`21,183,979 − 14,829 = 21,169,150 ₫` net cash delivered).
- **What happens if canceled or expired unfilled:** Canceling returns the `21,181,725 ₫` order reserve, **but the `14,829 ₫` advance fee stays charged** — disclosed separately under **`Unfilled-order advances`** in **Performance Details (`i`)** (`paper-unfilled-advances.png` above, surviving account resets) so it never hides or distorts unrelated closed trades.
- **Separate `2 Review` advance screenshot below (`16,551 ₫` cash, `Fri 13 Nov → Wed 18 Nov`):** Note that `paper-order-review-advance.png` comes from a different test fixture (`16,551 ₫` settled cash on `Fri 13 Nov 19:58`, settling `Wed 18 Nov 13:00` — **`5` calendar days** across the weekend rather than `2` days — so its free cash drains to **`0 ₫ of 16,551 ₫`** while `1 Edit` itemizes the exact 5-day fee). Notice `+ Session: Unknown` appears in that screenshot only because the synthetic fixture left live session metadata unset (live TUI sessions show `Continuous`, `Closed`, or `Post-close`, and `vnt` re-runs all checks before accepting `Place`). Verify **`Cash covers the reserve`**, **`Stop-loss set`**, and the `Until Wed 18 Nov 13:00` warning before confirming `Place`.

![Paper order Review screen for synthetic 500 VNM cash-advance order at 42.30](../../images/paper-order-review-advance.png)

### Separate walkthrough C: Attaching a saved Research revision (`100 MBB`, synthetic data)
- **What it means:** Inside `1 Edit`, pressing `c` on **`RESEARCH`** lets you attach a saved revision such as **`Watch · v1`** (`optional · sets no price, size, stop or reason`) alongside **`Which fact`**, **`Wrong if`**, and **`Why`**.
- **What the picture shows:** In this separate synthetic ticket on account **`VY`** (`100 MBB @ 40.00`, stop **`38.00`** `-5.0%`, target **`46.00`** `+15.0%`), `Watch · v1` links the original analysis into the order record so it stays frozen in **Trade review** and HTML exports, and populating any field here switches `3 Result` to its read-only `YOUR REASON` summary view instead of prompting again after fill.

![Paper order Edit ticket for synthetic 100 MBB in account VY showing attached Research revision Watch v1 above Your Reason](../../images/paper-order-research-attached.png)

### What happens when an order violates a rule (`Not accepted`)
If you attempt something disallowed — such as selling shares bought yesterday before `T+2 13:00` settlement — `vnt` refuses cleanly, illustrates the timeline, and offers immediate next actions (set a reminder when settled, schedule a post-settlement stop, or edit the order):

![Paper order Not accepted screen explaining Vietnam T+2 settlement lock and actionable recovery keys](../../images/paper-order-rejected.png)

---

## 4. Account-Free Trade Calculator (`:plan` / `p`)

Open **`:plan [SYMBOL]`** from anywhere — or press **`p`** on a flat Stock page — to size a trade before committing to any order or even creating a paper account:

![Plan a Trade calculator sizing 500 FPT from 0.80% risk with fee, tax, ATR14 multiple, T+2 settlement, and broker checklist](../../images/paper-plan-calc.png)

![Plan a Trade calculator showing stock and sector concentration cap checks for FPT](../../images/paper-plan-calc-caps.png)

- **Nine inputs (`Symbol`, `Venue`, `Capital VND`, `Risk %`, `Entry VND`, `Stop VND`, `Target VND`, `Fee bps`, `Sell tax bps`; note `1 bps = 0.01%`):** In this **illustrative synthetic `FPT` example**, the calculator automatically outputs lot-rounded shares (`500` shares = `5` lots), total cash outlay + fee (`44,316,375 ₫`), stopped loss net of fees/tax (`-1,972,500 ₫` / `-0.8%`), target return (`+3,563,625 ₫` / `+1.81 R`), `ATR14` stop distance (`0.8× ATR14`), **`T+2 13:00`** sellable timestamp, and account stock/sector cap checks when an active paper account sets caps.
- **Zero-pressure handoffs (`Tab`/`↑`/`↓` field, `←`/`→` venue, when not typing in `Symbol`):**
  - **`c` (or `Ctrl+Y` from anywhere):** Copy the plain-text **`BROKER ORDER CHECKLIST`** (`zero credentials in vnt`).
  - **`d` save decision:** Save your calculated `entry`, `stop`, optional `target`, and sized shares as a frozen **`Plan to act`** Research decision (`no order placed`, returning to `:plan` on save or `Esc`).
  - **`B` open in paper:** Launch an editable Paper BUY limit draft prefilled with your sized shares, limit, stop, and target while **preserving validated exchange metadata** (for instance carrying **`SHS / HNX`** cleanly even without a cached quote; never auto-submitted).

---

## How to open and use Paper (Controls)

Open **Paper** via `F3` → `5`, `:portfolio`, or `P` on the Market board (`:plan [SYMBOL]` opens the calculator). Switch tabs with `←` `→` or `0`–`5`, and open **Accounts / Risk** with `m` (`Esc`/`q` closes Paper).

### Quick reference keys
- **Order ticket (`B` buy / `X` sell anywhere):** `↑` `↓` field · `←` `→` choice · `t` order type · `r` size from risk (or remove attached research when on `Research`) · `s` Split Targets (`>= 200` BUY shares) · `M` (`2 Review`) Pre-trade `STRESS-TEST` · `c` choose research (on `Research` field) or list checks · `Enter` to review · `r` to refresh checks · `Tab` to select **Place paper order** · `Enter` on that action to submit · `Esc` from Review to edit.
- **Positions:** `B` / `X` buy/sell · `p` edit stop/target plan · `n` note · `F2` open Stock page.
- **Orders:** `Enter` details (`e` inspect attached Research) · `A` amend (reduces qty keeping FIFO priority, changes price moving to back; extra shares need a new order) · `C` cancel (asks first) · `f` filter · `d` drafts & queued orders.
- **Journal:** `n` new note · `A`/`Enter` edit/annotate · `D` delete (asks first) · `v` by trade/event · `/` filter · `r` note history · `x` export CSV.
- **Performance & Review:** `Enter` open Trade review (`e` original Research · `M` coach · `x` export CSV/JSON/HTML page, `s` sharing copy) · `s` save quote observation · `D` commit today's completed close snapshot (`Performance Details`, asks to review before replacing an observation rather than deleting records) · `w` open **Your reasons** · `A` Agent track record · `H` Habit coach · `i` **`PERFORMANCE DETAILS`** (incl. unfilled advances).
- **Accounts & Risk:** `Enter` switch/restore account · `n` new · `e` edit fees/limits/Sale cash (`←`/`→` policy) · `R` reset (retaining unfilled advance disclosures) · `g` open the Risk guard editor (`Enter` reviews, then confirms) · `s` Sector tags · `PgUp`/`PgDn` scroll risk details.
