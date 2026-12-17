# 4 · Find

> **Archive · RC9 and RC10.** [Open the current guide](../../README.md). Some [older shortcuts](../../safety-and-data.md#shortcuts-that-can-send-immediately) can incur charges without confirmation.


**Purpose:** Scan local saved daily bars across `VN30`, `VN100`, your watchlists, or custom ticker lists to discover stocks worth studying — using **6 free built-in quantitative Ideas**, custom **Pick signals** (with optional divergence and liquidity filters), or an optional plain-English **Describe** translator that always shows its exact rules before scanning — plus a read-only **`Decisions`** inbox across your saved Find and Briefing notes.

> Find runs **locally** on saved daily bars and **never** places orders or edits your watchlists unless you ask.

---

## Use cases & user stories (Benefits)

- **Finding bounce candidates fast without memorizing formulas:** *"I'm new to indicators and want to find liquid `VN100` stocks that have pulled back sharply right above historical support."* → Use **Idea 1** (*Oversold near support*).
- **Combining multiple confirmations cleanly:** *"I only want stocks breaking above a 20-day high **with** 5 straight days of foreign investor buying."* → Combine **Breakout** + **Foreign buying** under **Pick signals** using *All ticked*.
- **Plain-English search without hidden AI magic:** *"Let me type what I'm looking for in words, but prove to me exactly how my words became numeric filters — and keep my portfolio private."* → **Describe** asks by default and shows the proposed conditions. You decide whether to run that filter locally.

---

## 1. Ready-made Ideas (Best place for beginners, 100% free)

![Find Ideas tab showing 6 ready-made ideas, universe picker, natural-language box, and a saved Oversold near support result table](../../images/find-ideas.png)

### The 6 built-in ideas

| Idea | Exact filter rule | What kind of setup it finds |
|---|---|---|
| **1 · Oversold near support** | `RSI14 < 30` and close within `2%` above support | Stretched pullbacks resting close to buyers' prior floor |
| **2 · Grade moved up this week** | Daily grade today higher than 5 sessions ago | Stocks shifting out of weakness into improving factors |
| **3 · Foreign buying, 5 days** | Positive foreign net buying on each of the past 5 days | Steady multi-session institutional accumulation |
| **4 · Breaking a 20-day high** | Close above prior 20-day high on volume `> 1.5×` prior 20D avg | Fresh breakout backed by above-average participation |
| **5 · Strong trend, pulling back** | `ADX14 > 25` and close within `2%` of `MA20` | Healthy pullbacks inside established trends |
| **6 · My stocks with a warning** | Held or watched stocks showing a bearish signal today | Quick risk check across your own symbols |

### Example: running an Idea across `Watchlist` or `VN100`
Press **`1`–`6`** (or `Enter` / `R`) on any ready-made Idea to view its matches either directly in the bottom **`RESULT`** pane on Ideas (as shown for `Oversold near support · VN100 · 4 of 100 match` on `FPT`, `VHM`, `KDH`, and `VIX` above) or in **Results** — showing each matching stock's **Grade**, **Close**, **`FLOW 5d`** / **`20D VAL`**, **why it matched in plain words**, and whether you already watch or hold it *(the `BACKTEST` line above `RESULT` also reminds you which single-signal Pick scans hand off to Backtest via `b`)*.

---

## 2. Describe (Optional plain-English translator, asks first)

Type a plain-English request such as *"HOSE banks with RSI14 under 35"*.

### Privacy consent & numeric verification
**Ask me again** is the default. Review the model and estimate, scroll to the end if needed, then press `y` for one paid translation or `n` to leave without sending. The provider receives your words, field names and sector names. Keep private details out of the request. The app does not add holdings, orders, notes or watchlists.

Use `←` or `→` to choose **don't ask again for Find** before pressing `y` only if you want to skip future reviews. After that, submitting text with `Enter` or `:find REQUEST` can incur a charge immediately. Type `:find off` to restore the prompt.

![Find Describe first-request consent screen listing exactly what leaves your machine and what stays local](../../images/find-describe-consent.png)

Once approved, the model proposes rules — and **`CHECK THE FILTER`** displays your words beside the exact translated conditions so you can verify everything before running locally:

![Find Describe filter preview translating plain English into exact numeric criteria before running](../../images/find-describe-preview.png)

*(No model key? Describe politely steps aside while **Ideas** and **Pick signals** run 100% free.)*

---

## 3. Pick signals (Custom scanner, 100% free)

Tick any combination of **Lean up** (bullish) and **Lean down** (bearish) signals, choose whether stocks must satisfy **any ticked** or **all ticked** rules, and optionally save frequent setups as reusable custom Ideas:

![Find Pick signals tab showing bullish/bearish checkboxes with prior VN100 run counts, Min value ≥ 10 bn ₫ filter, and Run prompt](../../images/find-pick-signals.png)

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

## 4. Results, Source Evidence & Find-to-Backtest (`b`)

**Results** summarizes how many stocks were checked and groups matches cleanly above a selected-stock breakdown:

![Find Results tab showing 10 Watchlist stocks, VN-Index context, liquidity filter exclusions, directional lean counts, VHM divergence breakdown, and support/resistance gauge](../../images/find-results.png)

**What each section shows (illustrative Watchlist synthetic screen with `Min value ≥ 10 bn ₫`):**
- **Header & summary count:** `VN-Index 1,731.75 (13 Nov)` context strip above timestamp and total stocks checked (`10 of 10 checked · 4 lean up · 2 lean down · 2 mixed`, beside `Filter: ≥ 10 bn ₫ · 8 of 10 match · 2 skipped under 10 bn ₫`; `f` filters, `s` sorts, `x` exports, `S` saves an unsaved search + frozen results as a custom idea). Near-support/resistance notes sit in Context and never create matches on their own.
- **Results table columns:** `STOCK`, `GRADE`, `CLOSE`, `CHG%`, **`20D VAL`** (`78.2 bn` matching on `VHM` and `94.5 bn` on `HPG`, while lower-liquidity `QCG` `1.4 bn` and `DLG` `0.8 bn` read `Below minimum traded value`), **`LEANS`** (`▲ up 2`), and **`SIGNALS, IN WORDS`** translating indicator rules into plain English.
- **Bottom detail panel & price gauge:** Expands *why* the highlighted ticker matched (`VHM`: RSI14 & MACD bullish divergence on `Thu 12 Nov` plus oversold RSI14), flags **`Backtest unavailable: the preset cannot apply this liquidity minimum`** because a `Min value` filter is active, lists `1.1% above support 62.80 · 3.8% below resistance 66.00 · flow 5d -48 bn ₫`, and plots a visual **`support ├─────●──────────────────────┤ resistance`** slider (`Enter` opens **Stock**, `e` opens frozen Evidence).

**Interpreting non-matching stocks (`not matched` vs `not evaluable`):**
- **Passed technical signal, failed `Min value` (`not matched`):** Suppose `QCG` triggers `Oversold` (`RSI14 = 24.5`), **but** its 20-day average traded value is `1.4 bn ₫` while you set `Min value ≥ 10 bn ₫`. `vnt` evaluated `QCG` cleanly and excluded it because liquidity failed your threshold (`not matched`).
- **Insufficient history (`not evaluable` / `unavailable`):** Suppose `XYZ` lacks enough completed daily bars or has broken history (`20d traded value unavailable` or `history unavailable`). `Find` cannot test `RSI14` or liquidity honestly, so `XYZ` counts as **unavailable** (`N unavailable`) rather than silently pretending it failed or passed the technical rule.

If you change the universe or settings after a scan finishes, Find clearly flags results as **out of date** so you never mistake old matches for current rules:

![Find Results out of date warning showing changed settings before rerunning](../../images/find-results-stale.png)

### Inspecting `Why it matched` (`e`), saving Research decisions & testing in Backtest (`b`)
Pressing **`e`** on any matched stock opens its frozen **Evidence** screen (`WHY IT MATCHED`), keeping the exact checks from that scan separate from later reruns:

![Find Evidence screen for an eligible single-signal Breakout match on HPG showing b backtest handoff and Enter stock page](../../images/find-backtest-evidence.png)

From a match in **Find**, you have three safe research paths — **none of which place an order**:
1. **Open the stock with `FROM FIND` preserved (`Enter` or `F2`):** Jumps to **Stock** while keeping an immutable `FROM FIND` banner and **`Open research & evidence`** action at the top, so you can compare the scan's original numbers against live quotes and charts (see [3 · Stock — Connected research](stock.md#connected-research-from-find-source-evidence--saved-decisions)).
2. **Save and review dated Research decisions:** Press `Enter` on `Open research & evidence` to inspect the original match. Press `Tab` and use `←` or `→` to choose `No change`, `Watch`, `Review plan` or `Plan to act`. Optionally press `Tab` again to add a note of up to 200 characters. Press `Enter` from either editor field to save. Browse saved Find and Briefing decisions together in the read-only **`Decisions`** tab (also `:decisions` or Briefing `D`), showing each row's `ORIGIN` (`Find` vs `Briefing`).
3. **Hand off single-signal scans to Backtest (`b`):** When a **Pick signals** search uses a supported single-signal entry rule without a liquidity minimum (**`Oversold`** → `RSI under 30, exit over 70`; **`Golden cross`** → `MA cross 20/50`; or **`Breakout`** in Pick v3 / Idea 4 v2 → `20-day breakout`, as shown on **`HPG`** above), pressing **`b`** opens **Lab → Backtest** prefilled with that stock, rule, 2-year window, and active paper cost profile — **waiting for `R` before running** (`Esc` returns straight back to Evidence).
   - *Why multi-signal scans, liquidity minimums, and legacy Breakout don't map to `b`:* Searches with an extra signal, a `Min value` threshold, legacy v1 Breakout, or most ready-made Ideas add rules the single Backtest preset cannot reproduce. Instead of silently dropping part of your filter, `vnt` explains inline why `b` refuses that search.

---

## How to open and run Find (Controls)

Open **Find** via `F3` → `4`, `:find`, or `S` on the Market board. Use `:decisions` to open the read-only Decisions inbox. For a separate scan of a group, typed codes or a file, see [Scan and explain a match](#scan-and-explain-a-match).

| Key | Action |
|---|---|
| `1`–`6` (on Ideas) | Select/run a ready-made Idea |
| `←` `→` | Change **`Search in`** (`VN100`, `VN30`, watchlist group, or `u` typed codes), **`Match`**, or **`Min value`** |
| `Tab` / `Shift+Tab` | Move into `OR SAY IT` / cycle across `Ideas`, `Describe`, `Pick signals`, `Results`, and `Decisions` |
| `Space` (on Pick signals) | Tick / untick a signal |
| `R` | Run (or rerun) scan locally on saved daily bars |
| `s` (on Pick signals) | Save checked signals as a custom Idea |
| `S` (on Results) | Save an unsaved search and its frozen results as a custom idea. |
| `m` (on Pick signals) | Configure lookback window (default `90` days) & time limit (`30s`) |
| `Enter` / `F2` (on Results) | Open that stock's full **Stock** page carrying `FROM FIND` |
| `Enter` (on saved Research rows in Decisions) | Open the saved Research decision and its original evidence |
| `F2` (on Decisions) | Open the full **Stock** page with current context |
| `e` (on Results) | Open **Evidence** (`Why it matched`), save a Research decision, or hand off eligible rules with `b` |
| `b` (on eligible single-signal match) | Open **Lab → Backtest** prefilled with this stock and rule (waits for `R` to run) |
| `a` / `n` | Add match to watchlist / set price alert |
| `f` / `s` (on Results) | Filter / sort results |
| `x` | Export results to `~/vnt-exports` |
| `y` / `:find off` | Send the reviewed Describe request / restore the prompt |

---

## Scan and explain a match

**RC9 and RC10 only. Check the screen before pressing `e`.** In Find → Results, `e` opens free local Evidence. On a matched row in `:scan`, the same key opens a local explanation and can immediately start a paid request when a model is configured.

1. Type `:scan` in the app. Choose a watchlist group, typed symbols or a file. For a shell command, use [`vnt scan`](command-line.md).
2. Open **Signals** with `Enter`. Toggle names with `Space` and apply with `Enter`. To allow every signal type, press `a` in the picker and then `Enter`. **Direction** still applies. **All** allows mixed directions. **Bearish or neutral** includes Doji.
3. Press `R` to fetch quotes and daily history from public feeds. The scan itself uses no model. `Ctrl+X` stops the scan and keeps completed results.
4. Read the selected row. For example, if you selected **Breakout** and **Oversold**, either can qualify a stock. If only Oversold fired, both names belong under **Filter**, but only Oversold explains the match. The daily grade gives context.
5. To look up a saved explanation for free, press `h` on the scan page or enter `:agent history scans FPT` for one stock. `Esc` closes an open explanation. A request already sent can still incur a charge.

**Partial results.** In RC9 and RC10 the local explanation can count the whole group as checked even when a request failed. Use the **checked** count on Scan Results and the breakdown under **Limits**. If one of two stocks returned a result and the other request failed, only one was checked. Only an evaluated stock with no qualifying signal counts as **no match**.

**Timing.** The history setting is the lookback window. At explanation time the app flags a quote older than two minutes, a report at least five minutes old and a last daily bar more than seven calendar days old in Vietnam. Rerun with `R` on Scan Results for a new report.

**Check the model's wording.** Compare each reason and its direction with the actual matches on Scan Results. A filter can list a signal that never fired. Check the report time separately from the quote and last daily bar. Check the exact grade including any `+` or `−`, and verify each reading against its own label and unit. A correct number beside the wrong moving average can still mislead.
