# Understand paper results

[All walkthroughs](README.md#illustrated-walkthroughs) · [Upgrades](upgrades/README.md) · [Safety](safety-and-data.md)

*Independent offline examples. Orders use simulated money.*

## Read the two totals separately

New to the numbers? [Trace one trade through fees and tax](first-paper-trade.md) first. **Equity** is the value of the account, including holdings. **Realized** means a trade has closed. A gain on a stock you still own is **unrealized**.

Open **4 Performance** in the portfolio. The upper section tracks sampled account equity. The six closed trades below it net −4,460,000 ₫ after fees and tax. These figures can cover different periods. Check gaps before comparing with the index. SESS counts trading sessions.

**How can four winners and two losers add up to a loss?** Four gains averaging 463,500 ₫ make 1,854,000 ₫. Two losses averaging 3,157,000 ₫ cost 6,314,000 ₫. The difference is **−4,460,000 ₫**. Count the size of each outcome as well as how often it happened.

![Account A equity and six closed trades](images/performance/performance-summary.png)

<details>
<summary>80×24 · Compact performance table with realized results</summary>

![Compact performance table with realized results](images/performance/performance-compact.png)

</details>

## Trace an advance fee

Press `i` for details and scroll. In account B, an advance on an unfilled order still cost 14,829 ₫. Check the line for unfilled-order advances before reconciling the result. Press `i` again to return.

![Account B performance details with advance fees](images/performance/paper-performance.png)

![Unfilled-order advances and the net after these fees](images/performance/paper-unfilled-advances.png)

## Review the original decision

In **5 Review**, check the period and number of trades. Press `w` to group trades by reason. On a closed trade, `Enter` opens the individual review. Look at the attached research before judging a decision by its outcome.

![Review period with no closed trades](images/performance/paper-review.png)

![Trades grouped by the reason recorded at entry](images/performance/paper-your-reasons.png)

![FPT trade review with linked research](images/performance/paper-trade-review-research.png)

## Decide whether to ask for coaching

Check [paid shortcut behavior](ai-consent.md) first. With the default preference, `M` opens the Trade Coach request for review. Use `Esc` to cancel.

![Trade Coach confirmation over the selected FPT trade](images/performance/paper-trade-review.png)

From Review, `H` opens Habit Coach. The local facts are free. A small sample can leave the optional model review unavailable. The second example shows a scripted answer for a larger sample.

![Four completed trips below the model review threshold](images/performance/agent-habit-floor.png)

![Habit Coach with twelve round trips and an example answer](images/performance/agent-habit-coach.png)

---

Next · [Control paid AI requests](ai-consent.md)
