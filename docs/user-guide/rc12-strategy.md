# Explore strategies and practise in Lab

[All RC12 walkthroughs](README.md#rc12-illustrated-walkthroughs) · [Upgrade and safety guide](rc12.md)

*RC12 · Independent offline examples. Orders use simulated money.*

## Compare four styles without an API key

Enter `:strategy` or press `s` on Agent Home. The preview uses synthetic stocks and places no orders. Use `1–4` to change style. In Balanced, 4,000,000 ₫ of the 10,000,000 ₫ starting cash stays in reserve. Two lots cost an estimated 2,003,000 ₫ including fees, leaving 3,997,000 ₫ unused above the reserve.

**Reserve** means money kept aside. A **target** is the amount assigned to a stock before the lot check. The preview tries one lot for each pick. BBB and CCC each use 1,001,500 ₫ of their 3,000,000 ₫ targets. Fit means the lot passes the rules. It says nothing about future profit.

![Balanced portfolio with two one-lot estimates](images/rc12/strategy.png)

Select a stock and press `Enter` to inspect its rank and target. Use `c` to compare styles or `r` to inspect the cash floor and caps.

![Selected stock with reasons behind its allocation](images/rc12/detail.png)

![Four styles compared on the same synthetic inputs](images/rc12/compare.png)

![Cash reserve and account limits](images/rc12/cash.png)

## Read a refusal

In this separate example, the lot costs 1,001,500 ₫ including fees. That exceeds the 1,000,000 ₫ limit by 1,500 ₫. The preview leaves the slot empty. A lower-ranked stock below the selection cutoff never reached that limit check.

![Refused lot with fee and amount over the limit](images/rc12/refused-lot.png)

<details>
<summary>80×24 · Compact refusal with the full amount and no backfill warning</summary>

![Compact refusal with the full amount and no backfill warning](images/rc12/compact-18.png)

</details>

## Review a saved run

Open Lab and check the rule and dates of a saved backtest. Keep historical results separate from the synthetic preview. In Guided Practice, save your answer before reading the reveal. In Agent Practice, check the decision and resulting holdings separately. Check the budget before stepping a paid run.

![Saved backtest and run settings](images/rc12/saved-run.png)

![Guided Practice reveal after saving an answer](images/rc12/lab-guided-reveal.png)

![Agent Practice decision and resulting position](images/rc12/lab-agent-practice-runner.png)

---

Next · [Plan and place a paper order](rc12-paper.md)
