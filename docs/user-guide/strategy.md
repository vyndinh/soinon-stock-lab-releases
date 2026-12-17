# Explore strategies and practise in Lab

[All walkthroughs](README.md#illustrated-walkthroughs) · [Upgrades](upgrades/README.md) · [Safety](safety-and-data.md)

*Independent offline examples. Orders use simulated money.*

## Compare four styles without an API key

Enter `:strategy` or press `s` on Agent Home. The preview uses synthetic stocks and places no orders. Use `1–4` to change style. In Balanced, 4,000,000 ₫ of the 10,000,000 ₫ starting cash stays in reserve. Two lots cost an estimated 2,003,000 ₫ including fees, leaving 3,997,000 ₫ unused above the reserve.

**Reserve** means money kept aside. A **target** is the amount assigned to a stock before the lot check. The preview tries one lot for each pick. BBB and CCC each use 1,001,500 ₫ of their 3,000,000 ₫ targets. Fit means the lot passes the rules. It says nothing about future profit.

![Balanced portfolio with two one-lot estimates](images/strategy/strategy.png)

Select a stock and press `Enter` to inspect its rank and target. Use `c` to compare styles or `r` to inspect the cash floor and caps.

![Selected stock with reasons behind its allocation](images/strategy/detail.png)

![Four styles compared on the same synthetic inputs](images/strategy/compare.png)

![Cash reserve and account limits](images/strategy/cash.png)

## Read a refusal

In this separate example, the lot costs 1,001,500 ₫ including fees. That exceeds the 1,000,000 ₫ limit by 1,500 ₫. The preview leaves the slot empty. A lower-ranked stock below the selection cutoff never reached that limit check.

![Refused lot with fee and amount over the limit](images/strategy/refused-lot.png)

<details>
<summary>80×24 · Compact refusal with the full amount and no backfill warning</summary>

![Compact refusal with the full amount and no backfill warning](images/strategy/refused-lot-compact.png)

</details>

---

Next · [Test a rule in Lab](lab.md)
