# Explore strategies and practise in Lab

[All walkthroughs](README.md#illustrated-walkthroughs) · [Upgrades](upgrades/README.md) · [Safety](safety-and-data.md)

*Independent offline examples. Orders use simulated money.*

## Compare four styles without an API key

Enter `:strategy` or press `s` on Agent Home. The preview uses synthetic stocks and places no orders. Use `1–4` to change style. In Balanced, 4,000,000 ₫ of the 10,000,000 ₫ starting cash stays in reserve. Two lots cost an estimated 2,003,000 ₫ including fees, leaving 3,997,000 ₫ unused above the reserve.

**Reserve** means money kept aside. A **target** is the amount assigned to a stock before the lot check. The preview tries one lot for each pick. BBB and CCC each use 1,001,500 ₫ of their 3,000,000 ₫ targets. Fit means the lot passes the rules. It says nothing about future profit.

**Work through the tie.** BBB’s ranks of 2 and 3 add to 5. CCC’s 3 and 2 also add to 5. Lower totals come first, then alphabetical order puts BBB ahead of CCC. Both fit the top two. AAA scores 6 and misses the cutoff despite having the smallest decline.

![Balanced portfolio with two one-lot estimates](images/strategy/strategy.png)

Select a stock and press `Enter` to inspect its rank and target. Use `c` to compare styles or `r` to inspect the cash floor and caps.

**Read BBB in three steps.** The 4.0% drawdown describes a fall from a high. Earnings grew 15.0% from a year earlier. The 20-day average traded value of 100 million ₫ describes liquidity. Compare the proposed lot including fees (1,001,500 ₫) with its own 3 million ₫ target.

![Selected stock with reasons behind its allocation](images/strategy/detail.png)

**Separate the opening purchases from the later results.**

| Day 0 | Balanced | Equal weight |
| --- | ---: | ---: |
| Lots that fit | 2 | 5 |
| Estimated cost including fees | 2,003,000 ₫ | 5,007,500 ₫ |
| Cash left | 7,997,000 ₫ | 4,992,500 ₫ |
| Still available above the 4 million ₫ reserve | 3,997,000 ₫ | 992,500 ₫ |

In the flat-price example, turnover of 20% versus 50% means different amounts were traded. Fees of 3,000 ₫ versus 7,500 ₫ explain the rounded 20-session losses of 0.03% and 0.08%. Each stock and sector reached at most 10% of the account. The worst decline from a peak matched the loss in each case. They cannot establish which strategy will perform better. A missing valuation price can prevent a comparison.

![Four styles compared on the same synthetic inputs](images/strategy/compare.png)

**Two meanings of Balanced.** The strategy chooses the order of stocks. The risk profile limits what can be bought, including 2 million ₫ per purchase, 30% per stock, 40% per sector and 60% overall, with at most five stocks. Each buy requires a stop. The example caps daily losses at 500,000 ₫ and open losses at 1 million ₫, with a pause at a 20% drawdown. With no extra open-buy fee gap, the 7,997,000 ₫ cash balance splits into 4 million ₫ reserved and 3,997,000 ₫ unused.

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
