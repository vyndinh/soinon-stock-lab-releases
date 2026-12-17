# Your first paper trade · Follow 100 FPT shares

[User guide](README.md) · [First 15 minutes](getting-started.md) · [Paper reference](paper.md)

A paper trade is a rehearsal with simulated money. Nothing goes to a broker. Follow the screenshots to finish the whole exercise now, even when the market is closed. No AI or API key is required.

**All ten screens follow one practice account, DEMO_01.** The example uses simulated quotes from Monday 16 November to Wednesday 18 November 2026. These are teaching prices. Your quotes, dates, fees and results can differ. The live paper screen follows market time and won't fast-forward. If the example prices don't fit your quote, follow along here without placing anything.

## 1. Start with an empty account

Press `F3` then `5` for Paper. On a fresh setup, keep the example starting balance of 500,000,000 ₫ and the prompt to include a stop-loss. Read the limits and costs. Press `Enter` to create the practice account.

**Limits in this example.** A 20,000,000 ₫ daily loss pauses new buys, and the account can hold at most ten different stocks. These settings control the simulator. They do not cap what a holding could lose.

![First-run form with DEMO_01, 500 million đồng and the stop-loss prompt enabled](images/first-paper-trade/first-account.png)

Already have an account? Use `:accounts` to check which one is active. Press `n` there to make a separate account with an unused name if you want to practise from scratch. Leave your existing history intact.

On **0 Overview**, check the name, cash and number of positions. A position is a stock you hold. With no holdings or open orders, all 500 million đồng is available.

**Why is Today blank?** The account has just started. Its 500,000,000 ₫ of cash is also its total equity because it owns no shares. A daily change needs saved values at both ends of the comparison. The empty Positions and Open orders sections are expected.

![DEMO_01 Overview showing the opening balance and zero positions](images/first-paper-trade/first-cash.png)

## 2. Read the buy ticket

Return to Board with `F3` then `2`. Select FPT in the [watchlist](getting-started.md) and press uppercase `B`. Check that the header says **BUY FPT** and shows the right paper account. Use `↑/↓` to move through fields.

| Field | Example | Meaning |
| --- | --- | --- |
| Shares | 100 | One lot. Keep the quantity at 100 even if the sizing tool shows a larger maximum. |
| Price | Market | Buy against available sellers. The estimated 43.00 can change before the order fills. |
| Good for | Today | The buy instruction is for this trading day. |
| Stop-loss | 41 | Ask the simulator to try to sell if the price falls to the stop after settlement. |
| Target | 46 | Offer the shares for sale at 46.00 or better after settlement. |
| After it settles | Place the stop and target for me | Create two linked exits for the same 100 shares. |

**Why does the ticket also show 1,200 shares?** The optional sizing helper starts with 0.5% of 500,000,000 ₫, or 2,500,000 ₫. The difference between 43.00 and 41.00 is 2,000 ₫ per share. Dividing gives 1,250 shares before costs, rounded down to 1,200 in whole lots. That is a sizing estimate. Keep **Shares** at 100 for this exercise.

![Buy ticket for 100 FPT with a 43.00 offer, 41.00 stop and 46.00 target](images/first-paper-trade/first-edit.png)

**Watch the units.** This ticket shows prices in thousands of đồng. The separate [Plan a Trade calculator](paper.md) takes whole đồng. A stop of `41` here means `41000` in the calculator.

## 3. Check the cost before confirming

Move to **Review order** and press `Enter`. Nothing has been placed yet. Check the side, quantity, account, settlement date and cash after the purchase.

- 100 shares × 43,000 ₫ = 4,300,000 ₫.
- The example buy fee is 0.15% × 4,300,000 ₫ = 6,450 ₫.
- Total cost is **4,306,450 ₫**, leaving **495,693,550 ₫**.

![Review showing the buy cost, remaining cash and warning about the unprotected period](images/first-paper-trade/first-check.png)

The warning matters. The shares cannot be sold before settlement, so the stop cannot protect them during that wait. Even once active, a stop needs a buyer. A fill may happen below the stop price or may not happen at all.

Use `Esc` to edit. **When the footer says Enter place paper order, pressing `Enter` submits the simulated order.** If a check fails, read the reason before changing anything.

## 4. Confirm what actually filled

A fill (*khớp lệnh*) records how many shares actually traded and at what price. Here order **#0001** filled all 100 shares at 43.00. If your order is waiting or only partly filled, check **2 Orders** before doing anything else. Submitting another buy could double the intended quantity.

![Buy receipt showing 100 FPT filled and the Wednesday settlement time](images/first-paper-trade/first-buy.png)

Press `Enter` on the receipt to open Positions, or return to Paper → **1 Positions**. Read **QTY** and **CAN SELL** separately. Monday's purchase appears immediately, but zero shares are ready to sell. This example has no saved closing price. The dashes and incomplete valuation do not mean the shares are worthless.

**Why does Cost say 43.06?** The 4,306,450 ₫ paid includes the fee. Divide by 100 shares to get 43,064.50 ₫ per share. In thousands of đồng, the screen rounds this to 43.06. The fill itself was at 43.00.

![Positions showing 100 FPT held, zero sellable and a Wednesday settlement date](images/first-paper-trade/first-position.png)

## 5. Follow the exit through settlement

In this example, **T** is Monday, the trade date. Tuesday is the first trading session after purchase. Wednesday is the second, **T+2**. The receipt shows settlement at 13:00 Vietnam time on Wednesday. Use the date in your receipt because non-trading days can change the wait.

Open **2 Orders**. At 13:42 on Wednesday the paper engine has activated the stop **#0002** and target **#0003**. The two rows refer to the same 100 shares. There is no need to submit another sale.

![Orders after settlement with a 41.00 stop and 46.00 sell limit both open](images/first-paper-trade/first-armed.png)

At 13:43 a simulated buyer offers 46.00 for all 100 shares. The target fills and the linked stop is canceled. The header now counts **two filled orders** (one buy and one sale), **one canceled** and **zero open**.

![Completed target sale and automatically canceled stop in Orders](images/first-paper-trade/first-sale.png)

The app checks paper orders only while the app is running. It does not replay price moves that happened while it was closed. Reaching a displayed price alone does not guarantee enough buyers for your shares.

## 6. Explain the result in your own words

Open **4 Performance**. The trade is closed, even though this account has too few saved daily snapshots to draw its equity history. A completed trade has its own record of fills.

![Performance showing one closed FPT trade, a net gain of 282,050 đồng and no complete daily snapshots](images/first-paper-trade/first-net.png)

Why didn't the account earn the full 300,000 ₫ price difference?

| Calculation | Amount |
| --- | ---: |
| Sale value, 100 × 46,000 ₫ | 4,600,000 ₫ |
| Less purchase value, 100 × 43,000 ₫ | −4,300,000 ₫ |
| Less buy fee, 0.15% | −6,450 ₫ |
| Less sale fee, 0.15% | −6,900 ₫ |
| Less sell tax, 0.10% of sale value | −4,600 ₫ |
| **Net gain in this simulation** | **282,050 ₫** |

Select FPT and press `Enter` to open Trade Review. Compare the planned levels on the left with the recorded fills. The review can show the fills even when a chart is unavailable.

![Trade Review linking the Monday purchase to the Wednesday target sale, with the original stop and both fill prices](images/first-paper-trade/first-review.png)

The **+6.6%** is the return on this trade. It does not describe the whole 500 million đồng account. **1 R** here is the original price risk before costs, (43,000 − 41,000) × 100 = 200,000 ₫. Dividing the net result by 200,000 gives **+1.4 R** rounded. The ticket's earlier 1.3× estimate uses the loss including costs if the stop fills exactly at 41.00. That loss would be 216,700 ₫.

**Check your understanding** — Why were there two open sells for 100 shares, and why was one canceled?

<details>
<summary>Show the answer</summary>

They were two alternative ways out of one position. Once the target sold all 100 shares, there was nothing left for the stop to sell. The canceled stop is expected.

</details>

One profitable example cannot show whether a strategy works. [Learn how to read performance across trades](performance.md) or [explore other order outcomes](paper.md).
