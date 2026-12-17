# Understand paper results

[All walkthroughs](README.md#illustrated-walkthroughs) · [Upgrades](upgrades/README.md) · [Safety](safety-and-data.md)

*Independent offline examples. Orders use simulated money.*

## Read the two totals separately

New to the numbers? [Trace one trade through fees and tax](first-paper-trade.md) first. **Equity** is the value of the account, including holdings. **Realized** means a trade has closed. A gain on a stock you still own is **unrealized**.

Press `F3` then `5` for Paper. Inside the portfolio, press `4` for Performance. If you see account setup, you can [start a practice account](first-paper-trade.md#1-start-with-an-empty-account) or follow the pictures here. A new account has no closed trades. An open purchase will appear under Positions until you sell.

**Why doesn’t the balance match the previous lesson?** The FPT lesson used DEMO_01. This example uses account A. Check the account name first, then compare dates. The equity strip covers sampled sessions. The table includes closed trades outside that window.

**Read the top strip before the trade table.** A decline of 80,000 ₫ on 500 million is just 0.016%, so this screen rounds the change to 0.0%. Compared with the index at −0.8%, the displayed difference is +0.8 percentage points. Dots are missing observations. The sampled drop cannot tell you what happened inside those gaps.

**How can four winners and two losers add up to a loss?** Four gains averaging 463,500 ₫ make 1,854,000 ₫. Two losses averaging 3,157,000 ₫ cost 6,314,000 ₫. The difference is **−4,460,000 ₫**. Count the size of each outcome as well as how often it happened.

Only two of six trades had a stop and one of those kept it. The two largest losses had none. That describes these six trades. It does not establish how a different exit would have performed.

![Account A equity and six closed trades](images/performance/performance-summary.png)

**Try reading the MBB row.** Over four sessions, the 1,000 shares earned 839,000 ₫ after costs. **Return** (+2.1%) measures the gain against the investment. **R** (+0.4) measures it against the amount originally put at risk. A dash under R means the planned risk needed for that calculation is missing.

<details>
<summary>Quick check · Did the account lose 4,460,000 ₫ during those 11 sessions?</summary>

You can’t infer that from the six closed trades. The sampled equity fell 80,000 ₫. For example, the table includes trades closed on 14 and 16 October, before the equity window began on 26 October. Equity also includes shares still held.

</details>

<details>
<summary>80×24 · Compact performance table with realized results</summary>

**4W / 2L** means four profitable trades and two losing ones. **SESS** counts trading sessions. **R** divides the net result by the original planned risk. A dash means there is no comparable figure. Move the highlight to read the selected trade and press `i` for the breakdown.

![Compact performance table with realized results](images/performance/performance-compact.png)

</details>

## Trace an advance fee

An advance lets you use sale proceeds before they settle. The simulator can charge a fee even if the new buy never fills. Press `i` for details and scroll within your report. The two pictures below are **separate examples** using the same account label and the same overall loss. Compare where the advance fee appears. Press `i` again to return.

### Case A · The fee belongs to the closed trade

The price movement lost 150,000 ₫. Add 9,850 ₫ commissions and 4,850 ₫ sell tax for a loss of 164,700 ₫. The **Advance fees** line adds 14,829 ₫ to this trade. Its net result is **−179,529 ₫**, or about −1.8 R against 100,000 ₫ of original risk. The loss exceeded that risk by 79,529 ₫.

![Account B performance details with advance fees](images/performance/paper-performance.png)

### Case B · A different order never filled

Here the FPT trade closed at **−164,700 ₫**, about −1.6 R. Its loss exceeded planned risk by 64,700 ₫. The **Unfilled-order advances** line belongs outside that trade. Subtract the 14,829 ₫ charged on the unfilled order once to get **−179,529 ₫** overall.

Both examples show 15,000 ₫ of adverse slippage. That is the cost of the difference between decision and fill prices, already included in the price result. Subtracting it again would overstate the loss.

![Unfilled-order advances and the net after these fees](images/performance/paper-unfilled-advances.png)

## Review the original decision

In **5 Review**, check the period and number of trades. Press `w` to group trades by reason. On a closed trade, `Enter` opens the individual review. Look at the attached research before judging a decision by its outcome.

**Check the dates above each block.** This week (9–13 November) has zero closes. The broader account history below has two closed trades. The index comparison requires at least two saved daily sessions, so “not comparable” is different from breaking even.

![No trades closed this week and two trades closed across the account history](images/performance/paper-review.png)

**Read one reason across the row.** Six filled buys include five with a reason. The app could check *Volume confirmation* again once (**RE-READ**). **HELD 5** and **HELD 20** ask whether the stated condition still held at each checkpoint, regardless of how long you owned the stock. **Closed** and **Above zero** describe the trades. A dash means no applicable check. With fewer than ten re-read decisions the row is too small to judge the pattern.

![Trades grouped by the reason recorded at entry](images/performance/paper-your-reasons.png)

**Compare the original plan with later records.** This FPT review links version 1 of the research. The saved stop and target were 39.00 and 45.00. The later amendment shows 40.00 and 46.00. A separate sale at 43.00 closed the position. A gain of 88,000 ₫ alone cannot show whether the original reason held.

![FPT trade review with linked research](images/performance/paper-trade-review-research.png)

## Decide whether to ask for coaching

Check [paid shortcut behavior](ai-consent.md) first. With the default preference, `M` opens the Trade Coach request for review. Use `Esc` to cancel.

**Read the bottom prompt separately.** In this offline example, “fake · scripted” identifies a simulated provider. In a configured account, `y` here can incur a charge for the analysis. The prompt lists trade facts and cached bars, while notes stay local. Use `Esc` to return to the trade without sending.

![Trade Coach confirmation over the selected FPT trade](images/performance/paper-trade-review.png)

From Review, `H` opens Habit Coach. The local facts are free. A small sample can leave the optional model review unavailable. The second example shows a scripted answer for a larger sample.

**4/10 and 0/15** count four completed buy-and-sell cycles and zero study calls. Reaching either ten round trips or fifteen study calls meets the sample requirement for model review. You can still use the local facts and drills below the threshold.

![Four completed trips below the model review threshold](images/performance/agent-habit-floor.png)

**Why check habits after eleven wins?** The 11W / 1L row describes outcomes. The stop count describes behavior. A high win rate can coexist with zero kept stops. Read the local counts first, then check whether the commentary on the right is supported by those counts.

![Habit Coach with twelve round trips and an example answer](images/performance/agent-habit-coach.png)

---

Next · [Control paid AI requests](ai-consent.md)
