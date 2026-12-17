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

![Plan a Trade on a compact terminal](images/paper/trade-calculator-compact.png)

</details>

![Sizing checked against stock and sector caps](images/paper/paper-plan-calc-caps.png)

## Check the account

Open `:accounts`. Look for the active marker and check fees, limits and sale cash settings. In the example, OLD_TEST is archived. Return to the portfolio Overview to check available cash.

![Active DEMO_01, another paper account and an archived account](images/paper/paper-accounts.png)

![Account overview with cash and portfolio totals](images/paper/paper-overview.png)

## Edit, review and confirm

Use `B` on a stock to start a paper buy. In Edit, check shares, price type and duration. The VCB example shows how to move through the fields.

![VCB buy ticket with Shares selected](images/paper/paper-order-edit.png)

<details>
<summary>80×24 · Compact order editor with the focused field highlighted</summary>

![Compact order editor with the focused field highlighted](images/paper/order-entry-compact.png)

</details>

In this separate FPT example, check the linked research and press `Enter` to review. Confirm the account and when protective orders can start. `Esc` returns to editing. **Pressing `Enter` on Review places the paper order.**

![FPT ticket with a research decision attached](images/paper/paper-order-research-attached.png)

![FPT review showing the stop and target after settlement](images/paper/paper-order-review.png)

Before using an advance, check its fee and how much cash would remain. The VNM example leaves no cash.

![VNM review showing an advance fee and zero cash after purchase](images/paper/paper-order-review-advance.png)

## Read the result

A fill reports the executed quantity and cost. A refused sale moves no shares. Here the account owns 200 FPT but can sell zero until the displayed settlement time. A reminder only sets an alert.

![Paper fill for 100 FPT with fees included](images/paper/paper-order-result.png)

![FPT sale refused because the shares have yet to settle](images/paper/paper-order-rejected.png)

## Follow an order

In the portfolio, open **2 Orders** and press `Enter` for details. A trigger makes an order eligible for matching. A fill still depends on available liquidity. Orders are checked while the app is running.

![Open orders and finished attempts](images/paper/paper-orders.png)

<details>
<summary>80×24 · Orders with compact trigger and status information</summary>

![Orders with compact trigger and status information](images/paper/orders-compact.png)

</details>

Open **1 Positions** and check sellable shares and stop exposure for the selected row. Use **3 Journal** to revisit the recorded reason.

![Selected holding with risk and estimated sale proceeds](images/paper/paper-positions.png)

<details>
<summary>80×24 · Compact positions with sellability and stop information</summary>

![Compact positions with sellability and stop information](images/paper/positions-compact.png)

</details>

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

![Paper Risk view showing five guards, unsettled T+2 shares, stop decline, and unstopped exposure](images/paper-risk.png)

![Paper Risk details showing portfolio heat cap, active vs pending risk, and VN-Index context](images/paper-risk-heat.png)

---

Next · [Understand paper results](performance.md)
