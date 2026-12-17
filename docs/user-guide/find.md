# Find stocks by a rule

[User guide](README.md) · [Glossary](stock-terms.md)

## Start with a local filter

Press `F3` then `4` for Find. [Run a first search in Ideas](getting-started.md) or use Pick signals to choose your own conditions. Compare how many stocks were checked with the size of the watchlist. In this example only five of six were evaluated. If results are stale, `R` runs the search again.

**Read the VHM row.** CLOSE and CHG% describe the saved price and its change. **20D VAL** is average daily traded value over 20 sessions. **Leans** summarizes the selected signals. VHM has two upward signals even with a D+ grade because the grade uses a different set of factors. Read the RSI and MACD reasons below the row. TCX lacks a saved close, so a missing result is different from a failed match.

![Results showing coverage and signal directions](images/find/find-results.png)

**Why can an old match look wrong today?** ABC met the rule at 21.50. The later close of 20.80 is about 3.3% lower. **Matched then** preserves the original evidence. A fresh run may drop ABC because it evaluates a new window.

![Warning that a session has passed since the search](images/find/find-results-stale.png)

Press `e` for free evidence or `Enter` to open a stock. [Describe and model explanations](ai-consent.md) can incur charges.

**From Find** records the search and timestamp that brought you here. **Current context** can have newer information or gaps. For example, 0 of 20 sessions cannot establish an average. Press `Enter` on Open research & evidence to inspect the original match before saving a decision.

![Stock page opened from a Find result](images/find/stock-from-find.png)

## The six built-in ideas

| Idea | Exact filter rule | What kind of setup it finds |
|---|---|---|
| **1 · Oversold near support** | `RSI14 < 30` and close within `2%` above support | Stretched pullbacks resting close to buyers' prior floor |
| **2 · Grade moved up this week** | Daily grade today higher than 5 sessions ago | Stocks shifting out of weakness into improving factors |
| **3 · Foreign buying, 5 days** | Positive foreign net buying on each of the past 5 days | Steady multi-session institutional accumulation |
| **4 · Breaking a 20-day high** | Close above prior 20-day high on volume `> 1.5×` prior 20D avg | Fresh breakout backed by above-average participation |
| **5 · Strong trend, pulling back** | `ADX14 > 25` and close within `2%` of `MA20` | Healthy pullbacks inside established trends |
| **6 · My stocks with a warning** | Check grade changes, distance to a saved stop and upcoming events | Quick risk check across your own symbols |

## Choose your own signals

Tick any combination of **Lean up** (bullish) and **Lean down** (bearish) signals, choose whether stocks must satisfy **any ticked** or **all ticked** rules, and optionally save frequent setups as reusable custom Ideas:

![Find Pick signals tab showing bullish/bearish checkboxes with prior VN100 run counts, Min value ≥ 10 bn ₫ filter, and Run prompt](images/find-pick-signals.png)

| Lean up signals | Lean down signals |
|---|---|
| **Oversold:** `RSI14 < 30` | **Overbought:** `RSI14 > 70` |
| **Breakout:** close > prior 20D high, vol `> 1.5×` prior 20D avg | **Breakdown:** close < prior 20D low, vol `> 1.5×` |
| **Golden cross:** `MA20` crossed above `MA50` | **Death cross:** `MA20` crossed below `MA50` |
| **Volume surge:** `2×` 20D avg on an up day | **Volume surge:** `2×` 20D avg on a down day |
| **Foreign buying:** net bought 5 sessions | **Foreign selling:** net sold 5 sessions |
| **Bullish divergence:** `RSI14` or `MACD` diverges upward | **Bearish divergence:** `RSI14` or `MACD` diverges downward |

Set **`Match`** (*any* / *all* ticked), lookback window (`m`, default `90` days), and optional **`Min value`** (`Any`, `≥ 2`, `≥ 10`, or `≥ 30 bn ₫` 20-day average daily traded value across completed saved sessions; missing or inconsistent history reads `unavailable` and is excluded when a minimum is active). Pressing **`S`** on the Market board opens **Find** pre-scoped to your active watchlist group.

---

## Scan and explain a match

On a matched `:scan` row press `e` for local evidence. Check the rule and the number of stocks examined. Within the local explanation `M` can send a paid request immediately if you have session approval. [Check approvals and resets](ai-consent.md).

## Privacy, consent & numeric verification

Describe shares the request and filter vocabulary with a model provider. [Read the approval screen](ai-consent.md) first. Before running a returned filter, check that its numbers, units and comparison signs match your intent.

---

Next · [Read a stock page](stock.md)
