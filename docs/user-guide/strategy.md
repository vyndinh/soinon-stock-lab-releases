# Strategy Preview · Compare four ways to pick stocks

[All walkthroughs](README.md#illustrated-walkthroughs) · [Upgrades](upgrades/README.md) · [Safety](safety-and-data.md)

*Independent offline examples. Orders use simulated money.*

## Compare four styles without an API key

Type `:strategy` and press `Enter`, or press `s` on Agent Home. The stocks are made up. You can explore every style without creating an account or placing orders.

| Key | Style | How it chooses |
| --- | --- | --- |
| `1` | Defensive | Picks the two stocks with the smallest recent declines from a peak. |
| `2` | Balanced | Adds each stock’s two ranks and picks the two lowest totals. |
| `3` | Growth | Picks the two with the fastest year-over-year earnings growth. |
| `4` | Equal weight | Splits the purchasing budget evenly across all five eligible stocks. |

Press `2` to follow the pictures. In Balanced, 4,000,000 ₫ of the 10,000,000 ₫ starting cash stays in reserve. Two lots cost an estimated 2,003,000 ₫ including fees, leaving 3,997,000 ₫ unused above the reserve.

**Reserve** means money kept aside. A **target** is the amount assigned to a stock before the lot check. The preview tries one lot for each pick. BBB and CCC each use 1,001,500 ₫ of their 3,000,000 ₫ targets. Fit means the lot passes the rules. It says nothing about future profit.

**Work through the tie.** BBB’s ranks of 2 and 3 add to 5. CCC’s 3 and 2 also add to 5. Lower totals come first, then alphabetical order puts BBB ahead of CCC. Both fit the top two. AAA scores 6 and misses the cutoff despite having the smallest decline.

![Balanced portfolio with two one-lot estimates](images/strategy/strategy.png)

Use `↑/↓` to select BBB and press `Enter`. Read Stock Detail, then press `Esc` to return to Portfolio. From there, `c` opens Compare and `r` opens cash and limits.

**Read BBB in three steps.** The 4.0% drawdown describes a fall from a high. Earnings grew 15.0% from a year earlier. The 20-day average traded value of 100 million ₫ describes liquidity. Compare the proposed lot including fees (1,001,500 ₫) with its own 3 million ₫ target.

![Selected stock with reasons behind its allocation](images/strategy/detail.png)

**Why buy only one lot?** At 10.00 (10,000 ₫ per share), 100 shares cost 1,000,000 ₫. Allow another 1,500 ₫ for fees. The preview tries one lot per pick, so BBB leaves 1,998,500 ₫ of its target unused even though another lot would fit.

**Compare the opening estimates with the later simulation.** On a compact screen, press `p` in Compare to switch between the opening numbers and the 20-session results. Use `Tab` to cycle through Portfolio, Compare and Cash/Limits. `Esc` from those views leaves the preview.

| Day 0 | Balanced | Equal weight |
| --- | ---: | ---: |
| Lots that fit | 2 | 5 |
| Estimated cost including fees | 2,003,000 ₫ | 5,007,500 ₫ |
| Cash left | 7,997,000 ₫ | 4,992,500 ₫ |
| Still available above the 4 million ₫ reserve | 3,997,000 ₫ | 992,500 ₫ |

In the flat-price example, turnover of 20% versus 50% means different amounts were traded. Fees of 3,000 ₫ versus 7,500 ₫ explain the rounded 20-session losses of 0.03% and 0.08%. Each stock and sector reached at most 10% of the account. The worst decline from a peak matched the loss in each case. These results cannot establish which strategy will perform better. A missing valuation price can prevent a comparison.

![Four styles compared on the same synthetic inputs](images/strategy/compare.png)

**Two meanings of Balanced.** The strategy chooses the order of stocks. The risk profile limits what can be bought, including 2 million ₫ per purchase, 30% per stock, 40% per sector and 60% overall, with at most five stocks. Each buy requires a stop. The example caps daily losses at 500,000 ₫ and open losses at 1 million ₫, with a pause at a 20% drawdown. With no extra open-buy fee gap, the 7,997,000 ₫ cash balance splits into 4 million ₫ reserved and 3,997,000 ₫ unused.

![Cash reserve and account limits](images/strategy/cash.png)

## Read a refusal

This separate example lowers the single-purchase limit from 2 million ₫ to 1 million ₫. Both BBB and CCC cost 1,001,500 ₫ per lot including fees. Each is **refused** by 1,500 ₫. AAA is **not selected** because it ranked third. “No backfill” means AAA never replaces either refused pick.

![Refused lot with fee and amount over the limit](images/strategy/refused-lot.png)

<details>
<summary>80×24 · Compact refusal with the full amount and no backfill warning</summary>

![Compact refusal with the full amount and no backfill warning](images/strategy/refused-lot-compact.png)

</details>

<details>
<summary>Quick check · After both refusals, is there 6 million or 10 million ₫ in cash?</summary>

All 10 million ₫ stays in cash. The 6 million ₫ is the unused purchasing budget. The other 4 million ₫ was reserved from the start.

</details>

---

Next · [Test a rule in Lab](lab.md)
