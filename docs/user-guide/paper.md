# Plan and place a paper order

[All walkthroughs](README.md#illustrated-walkthroughs) · [Upgrades](upgrades/README.md) · [Safety](safety-and-data.md)

*Independent offline examples. Orders use simulated money.*

For your first attempt, [follow one FPT trade](first-paper-trade.md). The examples below use different accounts and quotes to explain individual controls.

## Estimate size without placing an order

Enter `:plan`. In this FPT example, type `88500` for the entry price in đồng. For a 0.15% fee and 0.10% sell tax, enter **0.15** and **0.10**. Entering 15 and 10 would make the rates 100 times larger. Check the suggested lots, buy outlay and estimated loss at the stop.

Here 500 shares at 88,500 ₫ cost 44,250,000 ₫ before fees. Adding the 66,375 ₫ buy fee gives the displayed **44,316,375 ₫ outlay**. The smaller **1,972,500 ₫** is the estimated loss if the stop fills at 84,900 ₫. A worse fill can increase that loss.

![Trade setup and after-cost sizing for FPT](images/paper/paper-plan-calc.png)

Use `Ctrl+Y` to copy a valid checklist even while editing Symbol. Letters typed there edit the ticker. Move to another field for `B` to open a paper ticket. A plan below one lot cannot be copied.

![Symbol in focus with Ctrl+Y available for copying](images/paper/plan-symbol.png)

<details>
<summary>80×24 · Plan a Trade on a compact terminal</summary>

In the smaller layout, read **Costs** before **Sizing & risk result**. Compare the amount paid at entry with the estimated loss at the stop. The checklist appears below the result. If the calculation cannot fund a whole lot, there is no valid checklist to copy.

![Plan a Trade on a compact terminal](images/paper/trade-calculator-compact.png)

</details>

![Sizing checked against stock and sector caps](images/paper/paper-plan-calc-caps.png)

## Check the account

Open `:accounts`. Look for the active marker and check fees, limits and sale cash settings. In the example, OLD_TEST is archived. Return to the portfolio Overview to check available cash.

**Selected and active are different.** The arrow moves as you browse. The dot marks the account used for orders. DEMO_01 shows 512,400,000 ₫ against 500,000,000 ₫ at the start, a gain of about 2.5%. SWING is the other available account. OLD_TEST is a third, archived row. Pressing `Enter` there restores it.

![Active DEMO_01, another paper account and an archived account](images/paper/paper-accounts.png)

### Read Overview from top to bottom

This separate example starts with **514,153,000 ₫ of equity**. Here is where the money sits.

| Part of the account | Amount | What it means |
| --- | ---: | --- |
| Cash you can use | 154,623,000 ₫ | Available for new purchases, subject to limits |
| Reserved | 5,000,000 ₫ | Set aside for an open buy |
| Five holdings | 354,530,000 ₫ | Current value of the shares |
| **Equity** | **514,153,000 ₫** | Sum of the three rows above |

The 14,153,000 ₫ unrealized gain is already included in the holdings. Adding it again would count the gain twice. **Today** needs two saved endpoints. **Since start** compares against starting cash.

Read **Needs you** alongside **Protection**. ACB has a plan without a stop order. VIX has neither. GEX has an active stop nearby. TCX is still settling. **Risk** shows how much of each limit is used, while **Open orders** lists instructions still waiting. Later screenshots use independent account snapshots.

![Account overview with cash and portfolio totals](images/paper/paper-overview.png)

## Edit, review and confirm

Use `B` on a stock to start a paper buy. In Edit, check shares, price type and duration. The VCB example shows how to move through the fields.

**Follow the VCB example.** A limit of 62.20 allows a purchase at that price or lower. At the limit, 300 × 62,200 ₫ plus 27,990 ₫ commission gives **18,687,990 ₫**. The ticket estimates a 643,215 ₫ loss at 60.30 and a 1,062,510 ₫ gain at 66.00 after costs. The projected gain is about 1.7 times the estimated loss. Neither outcome is guaranteed.

**Size it from risk** offers an alternative quantity using a 0.5% budget. It does not change the 300 shares until you use that control. With multiple lots, `s` lets you split a target. Read the settlement warning before reviewing.

![VCB buy ticket with Shares selected](images/paper/paper-order-edit.png)

<details>
<summary>80×24 · Compact order editor with the focused field highlighted</summary>

In the compact editor, use `↑/↓` to step through the fields and watch the focus marker. Check **Protect it** and use `c` for checks before moving to Review. Recheck shares, limit and stop on the review screen.

![Compact order editor with the focused field highlighted](images/paper/order-entry-compact.png)

</details>

In this separate FPT example, check the linked research and press `Enter` to review. Confirm the account and when protective orders can start. `Esc` returns to editing. **Pressing `Enter` on Review places the paper order.**

**Research** shows *Watch · v1* saved at 09:42. It records what you thought at that time. Attaching a note does not place an order or change its terms. Read the saved decision again if your current action differs from it.

![FPT ticket with a research decision attached](images/paper/paper-order-research-attached.png)

**Money** estimates the cost and the balance if filled. Here 450,000,000 − 4,306,450 = 445,693,550 ₫. **Checks** uses the displayed quote time. Press `r` to refresh. The app runs the checks again at placement. A passing check cannot guarantee a market price.

![FPT review showing the stop and target after settlement](images/paper/paper-order-review.png)

Before using an advance, check its fee and how much cash would remain. The VNM example leaves no cash.

**How can 16,551 ₫ cover this purchase?** This account can use proceeds from an earlier sale before the cash settles. The VNM buy costs 21,181,725 ₫ including commission. The 21,180,000 ₫ advance leaves 1,725 ₫ to pay from cash. Add the 14,826 ₫ advance fee and all 16,551 ₫ is used. A reservation can incur the fee even if the order never fills. [Compare the two accounting cases](performance.md#trace-an-advance-fee).

![VNM review showing an advance fee and zero cash after purchase](images/paper/paper-order-review-advance.png)

## Read the result

A fill reports the executed quantity and cost. A refused sale moves no shares. Here the account owns 200 FPT but can sell zero until the displayed settlement time. A reminder only sets an alert.

![Paper fill for 100 FPT with fees included](images/paper/paper-order-result.png)

![FPT sale refused because the shares have yet to settle](images/paper/paper-order-rejected.png)

## Follow an order

In the portfolio, open **2 Orders** and press `Enter` for details. A trigger makes an order eligible for matching. A fill still depends on available liquidity. Orders are checked while the app is running.

### Read a waiting order

| Column | VCB order 0001 |
| --- | --- |
| Order and trigger | Buy 100 shares at 50.00 or less. |
| Last and VS LVL | 62.10 is 24.2% above 50.00. This is the gap to the order level, not today's return. |
| Good until | Until canceled. Today's 57.80–66.40 band excludes 50.00, so it cannot fill in this session. |
| Cash held | 5,007,500 ₫ covers the limit value and estimated fee while waiting. |

GEX orders 0002 and 0003 are alternative exits for the same shares. A dash under **Last** means there is no price here to compare. **Today** includes finished attempts. Select the refused VCB sale and press `Enter` for its reason. Check the ID before amending or canceling.

![Open orders and finished attempts](images/paper/paper-orders.png)

<details>
<summary>80×24 · Orders with compact trigger and status information</summary>

**TRIG** is the condition, **LAST** is the displayed trade price and **VS LVL** measures their gap. When space is short, select the order and press `Enter` for the full terms or refusal reason.

![Orders with compact trigger and status information](images/paper/orders-compact.png)

</details>

Open **1 Positions** and check sellable shares and stop exposure for the selected row. Use **3 Journal** to revisit the recorded reason.

### Read a position without mixing up the losses

The selected ACB row has 4,300 shares at a cost of 21.39. The last saved price of 21.30 gives a value of 91,590,000 ₫, or 17.8% of equity. **Held** counts sessions. **Lots** shows when shares were bought and whether they have settled.

| Question | ACB example |
| --- | --- |
| What has changed since purchase? | (21,300 − 21,390) × 4,300 = **−387,000 ₫** before selling costs. |
| What if all shares sold at the saved close? | Deduct the 0.15% fee and 0.10% tax from 91,590,000 ₫. Estimated proceeds are **91,361,025 ₫**, a **615,975 ₫ loss** against cost. |
| How far is the saved stop from here? | (21,300 − 18,500) × 4,300 = **12,040,000 ₫** of additional decline before costs. This is part of the 21,300,000 ₫ estimate for the book. |

**Plan only means there is no active stop order for ACB.** Check **Orders on it** before relying on a saved level. The sale estimate uses a saved close. A buyer at that price may be unavailable.

![Selected holding with risk and estimated sale proceeds](images/paper/paper-positions.png)

<details>
<summary>80×24 · Compact positions with sellability and stop information</summary>

**Why can two stocks both show zero sellable?** GEX shares are committed to open sells. TCX shares have yet to settle. Select each row to check its status. Use `PgUp/PgDn` to reach the lower details, including the sale estimate when available.

![Compact positions with sellability and stop information](images/paper/positions-compact.png)

</details>

**Read Journal in two ways.** The trade view groups the FPT purchase with the original reason, “Breakout above 42.50 on volume”, and a stop at 41.00. Its result is blank because there is no comparable saved close. Press `v` to see individual events and `n` to add a note. Notes can be edited. A recorded fill cannot.

![Journal grouped by trade](images/paper/paper-journal.png)

## Account settings and risk limits

- **Accounts:** Switch active accounts, create new sandboxes, or edit fees, limits, and **Sale cash** policy (`Instant (legacy)`, `T+2 settled`, or **`T+2 + advance (Ứng trước)`**, which uses `vnt`'s paper-simulation defaults of `3.5 bps/day` — `1 bps = 0.01%` — and a `10,000 ₫` minimum fee per order; real broker policies vary). Changes apply strictly from the next order without rewriting past fills, and resetting an account saves a backup and keeps retained advance disclosures first:

![Editing paper account fees, limits, and T+2 sale-cash policy](images/paper-account-policy.png)

- **Risk (`5` toggleable guards + settled shares vs. heat):**
  - **What it enforces:** Hard engine caps (`Daily loss` pauses new buys; `Open positions` blocks extra slots) plus **Five Guards** (`↑`/`↓` select, `g` opens the guard editor): *Stop-loss on every buy*, *Cap per stock (`at cost`)*, *Pause on drawdown* (closing losses latch a **Realized drawdown** pause until cleared in Risk, whereas **Marked drawdown** recalculates open close losses dynamically at Review and submit so a recovery close automatically re-allows BUYs), *Cap per sector* (`s` Sectors tagging — note that **untagged stocks bypass the sector-specific cap check**, so tag holdings first; for example, with `Banking` at `36%` under a `40%` sector cap, a `+10%` tagged `Banking` BUY is blocked at `46%` while an untagged stock passes the sector check), and *Cap on portfolio heat* (`Total heat ÷ Equity at cost`).
  - **Edit guards:** In the editor, use `Tab` or `↑`/`↓` to select a field, type percentages, or use `Space` / `←` / `→` to switch the stop requirement. Press `Enter` to review, then `Enter` again to confirm.
  - **Clear a latched realized-drawdown pause:** Open the guard editor with `g`, press `c` to review clearing the pause, then `Enter` to confirm.
    This restarts the drawdown peak from current equity; it does not erase past losses or switch the guards off.
  - **How Portfolio Heat works:** `vnt` normally computes active-stop decline from each settled stock's **eligible saved closing price** down to its stop price (falling back to **purchase cost** only when unavailable) plus exit fees/tax, then adds unstopped or unsettled shares (`shares × mark`) and **open BUY commitments** (`entry cost + buy fee`) — divided by **equity at cost**. See the [worked Portfolio Heat example](risk-management.md#how-vnt-calculates-portfolio-heat-what-it-means--worked-example).
  - **Unsettled shares (`Settling (T+2)`) vs. sale cash:** Risk's **`Settling (T+2)`** row (`200 sh · 5,300,000 ₫`) tracks **bought shares awaiting settlement** (cannot be sold or stop-protected yet), whereas **unsettled sale cash** (`receivables`) appears separately under **`2 Orders → UNSETTLED T+2 SALE RECEIVABLES`**. Press `PgUp`/`PgDn` in Risk to read `Decline to active stops`, `Unstopped / settling notional`, active vs pending rows, and the bottom **`VN-Index`** context line.

**Read the limits in order.** Five of ten position slots are occupied. That leaves five slots, subject to the other checks. The five optional guards cover a required stop, concentration in a stock, drawdown, concentration in a sector and total portfolio heat. GEX at 28% of cost is below its 35% cap, but a new buy must also pass the other limits.

![Paper Risk view showing five guards, unsettled T+2 shares, stop decline, and unstopped exposure](images/paper-risk.png)

**Heat is potential exposure, not a loss already booked.** In this example the estimate is 118,144,075 ₫, or 23.6% of equity at cost, against a 6% cap. Read active stops, holdings without protection and pending buys together. A saved plan alone does not make the exposure disappear. Check missing prices and untagged sectors before treating the breakdown as complete. [See the worked heat example](risk-management.md#how-vnt-calculates-portfolio-heat-what-it-means--worked-example).

![Paper Risk details showing portfolio heat cap, active vs pending risk, and VN-Index context](images/paper-risk-heat.png)

---

Next · [Understand paper results](performance.md)
