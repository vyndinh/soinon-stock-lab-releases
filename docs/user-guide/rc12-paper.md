# Plan and place a paper order

[All RC12 walkthroughs](README.md#rc12-illustrated-walkthroughs) · [Upgrade and safety guide](rc12.md)

*RC12 · Independent offline examples. Orders use simulated money.*

For your first attempt, [follow one FPT trade](rc12-first-trade.md). The examples below use different accounts and quotes to explain individual controls.

## Estimate size without placing an order

Enter `:plan`. In this FPT example, type `88500` for the entry price in đồng. For a 0.15% fee and 0.10% sell tax, enter **0.15** and **0.10**. Entering 15 and 10 would make the rates 100 times larger. Check the suggested lots, buy outlay and estimated loss at the stop.

Here 500 shares at 88,500 ₫ cost 44,250,000 ₫ before fees. Adding the 66,375 ₫ buy fee gives the displayed **44,316,375 ₫ outlay**. The smaller **1,972,500 ₫** is the estimated loss if the stop fills at 84,900 ₫. A worse fill can increase that loss.

![Trade setup and after-cost sizing for FPT](images/rc12/paper-plan-calc.png)

Use `Ctrl+Y` to copy a valid checklist even while editing Symbol. Letters typed there edit the ticker. Move to another field for `B` to open a paper ticket. A plan below one lot cannot be copied.

![Symbol in focus with Ctrl+Y available for copying](images/rc12/plan-symbol.png)

<details>
<summary>80×24 · Plan a Trade on a compact terminal</summary>

![Plan a Trade on a compact terminal](images/rc12/compact-17.png)

</details>

![Sizing checked against stock and sector caps](images/rc12/paper-plan-calc-caps.png)

## Check the account

Open `:accounts`. Look for the active marker and check fees, limits and sale cash settings. In the example, OLD_TEST is archived. Return to the portfolio Overview to check available cash.

![Active DEMO_01, another paper account and an archived account](images/rc12/paper-accounts.png)

![Account overview with cash and portfolio totals](images/rc12/paper-overview.png)

## Edit, review and confirm

Use `B` on a stock to start a paper buy. In Edit, check shares, price type and duration. The VCB example shows how to move through the fields.

![VCB buy ticket with Shares selected](images/rc12/paper-order-edit.png)

<details>
<summary>80×24 · Compact order editor with the focused field highlighted</summary>

![Compact order editor with the focused field highlighted](images/rc12/compact-6.png)

</details>

In this separate FPT example, check the linked research and press `Enter` to review. Confirm the account and when protective orders can start. `Esc` returns to editing. **Pressing `Enter` on Review places the paper order.**

![FPT ticket with a research decision attached](images/rc12/paper-order-research-attached.png)

![FPT review showing the stop and target after settlement](images/rc12/paper-order-review.png)

Before using an advance, check its fee and how much cash would remain. The VNM example leaves no cash.

![VNM review showing an advance fee and zero cash after purchase](images/rc12/paper-order-review-advance.png)

## Read the result

A fill reports the executed quantity and cost. A refused sale moves no shares. Here the account owns 200 FPT but can sell zero until the displayed settlement time. A reminder only sets an alert.

![Paper fill for 100 FPT with fees included](images/rc12/paper-order-result.png)

![FPT sale refused because the shares have yet to settle](images/rc12/paper-order-rejected.png)

## Follow an order

In the portfolio, open **2 Orders** and press `Enter` for details. A trigger makes an order eligible for matching. A fill still depends on available liquidity. Orders are checked while the app is running.

![Open orders and finished attempts](images/rc12/paper-orders.png)

<details>
<summary>80×24 · Orders with compact trigger and status information</summary>

![Orders with compact trigger and status information](images/rc12/compact-15.png)

</details>

Open **1 Positions** and check sellable shares and stop exposure for the selected row. Use **3 Journal** to revisit the recorded reason.

![Selected holding with risk and estimated sale proceeds](images/rc12/paper-positions.png)

<details>
<summary>80×24 · Compact positions with sellability and stop information</summary>

![Compact positions with sellability and stop information](images/rc12/compact-16.png)

</details>

![Journal grouped by trade](images/rc12/paper-journal.png)

---

Next · [Understand paper results](rc12-review.md)
