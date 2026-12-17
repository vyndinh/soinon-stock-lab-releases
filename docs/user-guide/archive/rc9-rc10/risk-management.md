# Risk management & position sizing (Beginner guide)

> **Archive · RC9 and RC10.** [Open the current guide](../../README.md). Some [older shortcuts](../../safety-and-data.md#shortcuts-that-can-send-immediately) can incur charges without confirmation.

Predicting where a stock goes tomorrow is uncertain. **While no one can cap a worst-case market gap, your position size and planned risk before clicking Buy are directly in your hands** (provided you also leave a buffer for `T+2` settlement locks, gaps below stops, and transaction costs). This guide explains the **risk-first math behind `vnt`'s Paper order ticket, `:plan` calculator, `ATR14` check, and hard account guards** so one bad call never wipes out weeks of careful progress.

*(To place or review simulated orders inside the TUI, see [5 · Paper](paper.md).)*

---

## 1. Use cases & benefits for beginners

- **Surviving inevitable losing streaks:** *"Even a good strategy loses 4–5 times in a row. How do I size trades so a normal slump barely dents my account?"* → Risk **`0.5%` to `1.0%` of equity (`1R`)** per trade instead of guessing round VND amounts.
- **Equalizing risk across volatile vs calm stocks:** *"Stock A moves `±4%` a day while Stock B moves `±1.2%`. Should I buy the same VND amount of both?"* → Position sizing from your stop distance + **`ATR14`** shrinks share count automatically on wild stocks and keeps real risk steady.
- **Avoiding Vietnam market traps before entry:** *"Why did my stop not protect me after buying yesterday?"* → Learn how **`T+2 13:00` settlement**, **floor-lock gaps**, and **ex-dividend drops** affect every Vietnam trade.

---

## 2. Position sizing: size from your stop, never from a hunch

Beginners usually start with *"How much cash do I have?"* or *"Let me put `50,000,000 ₫` into this."* Experienced traders ask **how much equity they are willing to lose if wrong**:

$$\text{Suggested shares before costs} = \frac{\text{Account equity} \times \text{Risk \%}}{\text{Entry price} - \text{Stop price}}$$

*(Rounded down to Vietnam's **100-share lot**.)*

### Worked example 1: From the Paper Order Ticket (`500 FPT`)

![Paper order Edit screen buying 500 FPT with stop-loss, target, risk sizing, Research attachment, and Your Reason](../../images/paper-order-edit.png)

The ticket separates your sizing choices from the account checks enforced before submission:

1. **Your selected sizing budget:** Equity at cost is `454,200,000 ₫` (`450,000,000 ₫` cash + `100 FPT` already held at `42,000 ₫`). Choosing **`0.5%`** gives the sizing helper a **`2,271,000 ₫` budget**. Pressing `r` applies its suggested quantity; you can edit Shares afterward. This percentage does not independently block an oversized order: cash and configured account guards are enforced separately.
2. **Your invalidation (`Stop-loss`):** At Market ask **`43.00`** (`43,000 ₫`), you set your stop safely underneath at **`41.00`** (`41,000 ₫`, under support `41.20`). Risk per share is `43.00 − 41.00 = 2.00 kVND` (`2,000 ₫`).
3. **Result (`SIZE IT FROM RISK` vs `:plan`):** The Paper ticket's `SIZE IT FROM RISK` helper divides your `2,271,000 ₫` risk budget by **price distance alone** (`2,271,000 ÷ 2,000 = 1,135` → **`1,100` suggested shares**, `11` lots). At `1,100` shares, the raw price decline to `41.00` is `2,200,000 ₫`, **but** adding default `0.15%` buy commission (`70,950 ₫`), `0.15%` sell commission (`67,650 ₫`), and `0.10%` sell tax (`45,100 ₫`) raises total stopped-out loss to **`2,383,700 ₫`** (above your `2,271,000 ₫` budget). By contrast, **`:plan`** accounts for commissions and `0.10%` sell tax directly in sizing, and the Paper ticket's **`At the stop`** preview includes estimated fees and tax. Buying `500` shares here (`-1,083,500 ₫`, `0.2%` of equity after fees/tax) keeps ample headroom below your selected sizing budget.
4. **Reward-to-risk ratio:** Target **`46.00`** offers `+3.00 kVND` upside against `2.00 kVND` risk (`1.3×` net after estimated fees/tax, `+1,410,250 ₫`).

#### Distinguishing Risk Budget, Planned Trade Risk (`1R`), Ticket `1.3×`, and Closed-Trade `R`
Your `2,271,000 ₫` sizing budget, the planned risk of an isolated `500 FPT @ 43.00` entry, and the R shown after a full position cycle closes measure different things:

| Measure | `500 FPT` value | What it measures and why it differs |
|---|---|---|
| **Selected sizing budget** | **`2,271,000 ₫`** | Your chosen helper input (`0.5% × 454,200,000 ₫` equity at cost), producing a suggestion of `1,100` shares before costs; separate account guards enforce their configured limits. |
| **Planned price risk of an isolated entry** | **`1,000,000 ₫`** | For a standalone `500`-share position: `500 × (43,000 − 41,000)` **before costs**. This is its `1R` denominator when a valid stop is saved. |
| **Ticket reward / risk (`At the target`)** | **`1.3×`** | Pre-trade estimate comparing **net** outcomes after fees and `0.10%` sell tax (`+1,410,250 ₫ ÷ 1,083,500 ₫ = 1.30×`). |
| **Closed-trade `R` (`Performance`)** | **Net P&L ÷ the cycle's planned price risk** | One cycle runs from the first BUY while flat until all shares are sold. Its planned risk is total BUY value minus the first available saved BUY plan's stop × all shares bought, before costs. Net P&L includes commissions, sell tax, and advance fees (`n/a` without positive planned risk or if a dividend/bonus was credited during the cycle). |

**Adding to an existing holding:** This screenshot already holds `100 FPT @ 42,000 ₫`. If those shares and the new `500 @ 43,000 ₫` belong to one cycle whose saved stop is `41,000 ₫`, planned risk is `100 × 1,000 + 500 × 2,000 = 1,100,000 ₫`. Selling only `500` leaves `100` shares open, so Performance has no closed-cycle R yet. The isolated `1,000,000 ₫` example above should not be used as that combined cycle's denominator.

### Worked example 2: Account-free Trade Calculator (`:plan FPT`)

- **What it means:** Open **`:plan [SYMBOL]`** from anywhere (or press `p` on a flat Stock page with no position or plan) to calculate lot-rounded size, cash outlay, `R` reward, and `T+2` dates before creating an order.
- **Why it matters:** Trying sizing numbers inside `:plan` lets you test stops and capital impact in seconds with zero accidental orders. *(Remember **`1 bps` = `0.01%`**, so `15 bps = 0.15%` buy/sell fee and `10 bps = 0.10%` sell tax.)*
- **What the pictures show (illustrative HOSE example using synthetic data):**

![Plan a Trade calculator sizing 500 FPT on HOSE from 0.80% risk with fee, tax, ATR14 multiple, T+2 settlement, and broker checklist](../../images/paper-plan-calc.png)

In this generated **`FPT`** scenario (`250,000,000 ₫` custom capital, **`0.80%`** risk = `2,000,000 ₫`, entry **`88,500 ₫`**, stop **`84,900 ₫`** (`-3,600 ₫` = `4.1%`, `0.8× ATR14`), and target **`96,000 ₫`**):
- **Lot-rounded size:** **`500` shares (`5` lots)** requiring **`44,316,375 ₫`** (including `66,375 ₫` buy commission).
- **Outcomes:** Stopping out at `84,900 ₫` nets **`-1,972,500 ₫`** (`-0.8%` of capital including commissions and `0.10%` sell tax); hitting target nets **`+3,563,625 ₫`** (**`+1.81 R`**). Shares unlock for sale at **`Tue 17 Nov 13:00`**.
- **Account caps check (`paper-plan-calc-caps`):** When paired with an active paper account, `:plan` checks `17.7% vs 25% stock cap` and `Technology: 17.7% vs 40% sector cap`.
- **What to do next:** Press `c` (`Ctrl+Y`) to copy the plain-text **`BROKER ORDER CHECKLIST`**, press `d` to save a frozen **`Plan to act`** Research decision (`no order placed`), or press `B` to prefill an editable paper BUY limit draft while preserving validated exchange metadata (for example carrying **`SHS / HNX`** even when no live quote is cached yet).

![Plan a Trade calculator showing stock and sector concentration cap checks for FPT](../../images/paper-plan-calc-caps.png)

---

## 3. Why `0.5%`–`1%` risk survives losing streaks (Expectancy math)

### Drawdown from losing streaks
Losses hurt asymmetrically: recovering from `-10%` requires `+11.1%`; recovering from **`-50%` requires `+100%`**. Compare risking **`0.5%`** vs **`5%`** per trade across **8 consecutive losses**:

| Risk per trade (`1R`) | Remaining equity after 5 losses | Remaining equity after 8 losses | Return needed just to get back to even |
|---|---|---|---|
| **`0.5%`** *(conservative)* | `97.5%` (`-2.5%`) | `96.1%` (`-3.9%`) | `+4.1%` |
| **`1.0%`** *(standard)* | `95.1%` (`-4.9%`) | `92.3%` (`-7.7%`) | `+8.3%` |
| **`2.0%`** *(aggressive)* | `90.4%` (`-9.6%`) | `85.1%` (`-14.9%`) | `+17.5%` |
| **`5.0%`** *(dangerous)* | `77.4%` (`-22.6%`) | **`66.3%` (`-33.7%`)** | **`+50.8%`** |

### Expectancy: why win rate alone lies
Expectancy combines **how often you win** with **how big wins are vs losses** (measured in `R` multiples):

$$\text{Expectancy} = (\text{Win Rate} \times \text{Avg Win } R) - (\text{Loss Rate} \times \text{Avg Loss } R)$$

- **High win-rate trap (`70%` wins):** Winning `70%` of trades at `+0.4 R` while letting the `30%` losers bleed `-2.0 R` gives `(0.70 × 0.4) − (0.30 × 2.0) = -0.32 R` — **slowly losing money overall**.
- **Healthy trend plan (`45%` wins):** Winning `45%` of trades at **`+2.2 R`** while cutting the `55%` losers cleanly at **`-1.0 R`** gives `(0.45 × 2.2) − (0.55 × 1.0) = +0.44 R` per trade over time!

---

## 4. `ATR14` stop placement ("Stop against a usual day")

If your stop sits too close (`0.5%` away on a stock averaging `±2.5%` daily swings), random morning noise triggers your stop before the move even starts. Look at **`STOP AGAINST A USUAL DAY`** in `vnt`:
- **`< 0.8× ATR14`:** Dangerously tight — frequently swept by ordinary intraday noise.
- **`1.0×` to `2.0× ATR14`:** Healthy breathing room, especially when tucked beneath structural **Support** (`LEVELS`).
- Never widen a stop *after* entering just to avoid taking a loss — reduce share quantity before buying instead!

---

## 5. Vietnam-specific risk hazards every trader must respect

1. **`T+2` at `13:00 ICT` settlement lock:** Shares bought today **cannot be sold** until **`13:00` two trading sessions later** — even if price plunges right past your stop the next morning. For example, VSDC's shortened settlement rollout ([VSDC settlement announcement](https://vsdc.vn/vi/ad/152750)) documents how shares bought on **Thursday 25 August 2022** remained locked across Friday and the 27–28 August weekend before settling on **Monday 29 August 2022** prior to the `13:00 ICT` afternoon session. Because of that lock, avoid oversized buys before risky earnings, policy announcements, or stretched spikes.
2. **Floor locks (`-7%` HOSE / `-10%` HNX / `-15%` UPCoM) & overnight gaps:** A protective stop is a trigger, **not a price guarantee**. If bad news causes a gap down or locks the bid queue at daily floor (`▾`), a stop order queues and fills only when buyers return — potentially much lower than your stop line.
3. **Ex-dividend (`ex-date`) reference drops:** On ex-dividend morning, exchanges adjust the reference price downward for cash/stock dividends. Check **Today (`COMING UP`)** and **Records → Dividends** so an expected mechanical price drop doesn't trip an unprepared stop.
4. **App must be open for paper stops/targets:** In `vnt` Paper trading, resting limit/stop orders evaluate live quotes **only while `vnt` is running**.
5. **Real-market precedent (Thursday 3 April 2025 vs. synthetic examples):** Synthetic examples below illustrate math cleanly, whereas real market shocks combine settlement timing and thin order books. On **3 April 2025**, **`VN-Index` fell `-87.99 pts` (`-6.68%`) to `1,229.84`** on `> 1.76B` HOSE shares as hundreds of stocks hit their **`-7%` floor** ([The Investor report](https://theinvestor.vn/vietnams-benchmark-vn-index-records-sharpest-fall-in-history-following-president-trumps-tax-announcement-d15138.html)). Under `T+2 13:00` settlement ([VSDC announcement](https://vsdc.vn/vi/ad/152750)), shares bought on **2 April** stayed locked until **4 April (`13:00`)**, while shares bought on **1 April** settled on **3 April afternoon** — leaving any attempted exit dependent on whether buyers remained in that stock's order book (for instance, on an empty floor-locked bid queue, sell orders cannot fill until liquidity returns) — underscoring why sizing small (`0.5%–1%`) matters even when stops are set.

### Combined scenario: Planned risk vs. Estimated stopped loss vs. Realized gap loss (`1,000 VCB`)
Suppose you buy `1,000 shares` at `60,000 ₫` (`T`) with a planned stop at `57,000 ₫` (`-3,000 ₫` per share):

| Loss measure | What it includes | Example amount | Why it can still increase |
|---|---|---|---|
| **1. Planned price risk** | Raw `(Entry − Stop) × Shares` before trading costs | **`-3,000,000 ₫`** (`3,000 × 1,000`) | Omits commissions (`0.15%`) and `0.10%` sell tax. |
| **2. Estimated stopped loss** | Price risk + buy fee (`90,000 ₫`) + sell fee (`85,500 ₫`) + sell tax (`57,000 ₫`) if filled cleanly at `57.00` | **`-3,232,500 ₫`** (`+232,500 ₫` friction) | Assumes continuous liquidity right at `57.00` after `T+2 13:00`. |
| **3. Possible realized loss (`T+2` + `-7%` floor gap)** | Suppose shock hits on `T+1` while shares are **locked unsettled (`Can sell = 0`)**: stock opens locked down `-7%` at `55,800`, then sells after `T+2 13:00` settlement at `53,500 ₫` after fees & tax | **`~-6,723,750 ₫`** (`> 2×` planned `-3M ₫`!) | `T+2` lock prevents exiting on `T+1`, and floor-locks gap past your stop trigger. |

---

## 6. Deterministic Risk Guards & Portfolio Heat built into `vnt`

![Paper Risk view showing five guards, unsettled T+2 shares, stop decline, and unstopped exposure](../../images/paper-risk.png)

Inside **Paper → More → Risk**, every manual trade **and every AI agent trade** must pass non-bypassable checks written directly in Go code before an order can enter:
- **Hard Engine Limits:** **Daily loss cap** (blocks new buys once realized/open daily loss hits limit) and **Max open positions** (prevents over-diversified clutter).
- **Five Guards you can toggle (`g`):**
  1. **Stop-loss on every buy** (requires a protective stop; for `>= 200` shares you can also use **Split Targets** `s`, where filling `Target 1` reduces the stop quantity automatically to remaining runner shares without moving stop price).
  2. **Cap per stock** (`at cost`, e.g., refusing a single name above `35%`).
  3. **Pause on drawdown** — tracks **`Realized drawdown`** (closing losses latch a pause until you manually resume in Risk) separately from **`Marked drawdown`** (open losses at saved daily closes, recalculated at Review and submit—if a later saved close recovers, buys automatically re-allow without manual clearing).
  4. **Cap per sector** (grouped strictly by assigned sector tags via `s → Sectors` in Risk or `Records → Sectors`). **Important limit:** `Cap per sector` checks only holdings and orders that carry a sector tag — **an untagged symbol bypasses the sector-specific check completely** (though `Cap per stock` and `Cap on portfolio heat` still apply). Assign sector tags before relying on `Cap per sector`.
     - *Tagged vs. untagged example:* Suppose `Cap per sector` is `40%` and tagged `Banking` positions already equal `36%` of equity at cost. A `+10%` BUY in another stock **tagged** `Banking` (`46%`) is refused, whereas a `+10%` BUY in an **untagged** bank stock passes the sector guard until you tag it.
  5. **Cap on portfolio heat** (`Total heat ÷ Equity at cost`).

### How `vnt` calculates Portfolio Heat (`What it means → Worked example`)
- **What it means:** `Total heat` adds three parts together without inventing fake historical floor percentages:
  1. **Decline to active stops:** For settled shares covered by an active SELL stop order, `vnt` measures downside from each stock's **eligible saved closing price** down to its stop price (falling back to **purchase cost** only when no eligible saved close is available), plus estimated sell commission and `0.10%` sell tax at the stop price.
  2. **Unstopped or unsettled shares:** Any settled shares without an active stop—plus newly bought shares still awaiting `T+2` settlement—count at full value (`shares × eligible saved close`, or purchase cost if unavailable).
  3. **Open BUY commitments:** Resting open BUY orders (and any candidate BUY on an order ticket) count at full entry cost (`shares × entry price + buy fee`), because newly bought shares cannot be protected by an active stop until `T+2 13:00`.
- **Guard percentage:** `vnt` compares **`Total heat ÷ Equity at cost`** against your chosen cap (`MaxPortfolioHeat`, e.g. `6%`).
- **Illustrative worked example (synthetic `100,000,000 ₫` equity at cost):**
  - `1,000` settled `VCB` shares closed at `60,000 ₫` with an armed `57,000 ₫` stop (`0.15%` sell fee + `0.10%` sell tax = `142,500 ₫`) → `(1,000 × 3,000) + 142,500` = **`3,142,500 ₫`**.
  - `100` newly bought `FPT` shares still settling (`T+2`) at `80,000 ₫` close → **`8,000,000 ₫`**.
  - `1` resting open BUY (`100 HPG @ 28,000 ₫` + `4,200 ₫` buy fee) → **`2,804,200 ₫`**.
  - **Total portfolio heat:** `3,142,500 + 8,000,000 + 2,804,200` = **`13,946,700 ₫`** (**`13.95%`** of `100,000,000 ₫` equity at cost).

### Sector Caps, Diversification & Portfolio Heat Measure Different Risks
- **Sector cap:** Checks only how much **cost basis** sits inside one assigned sector tag (`Technology`, `Banking`). It does not catch untagged stocks or linked exposure across different tags (e.g., property developers and banks reacting to interest rates together).
- **Diversification:** Owning **five different bank stocks** satisfies `Cap per stock` and spreads company-specific news, **yet** all five still drop together during banking stress; true diversification spreads across unrelated business drivers—and still **cannot eliminate market-wide drops** ([Investor.gov diversification guide](https://www.investor.gov/introduction-investing/investing-basics/save-and-invest/diversify-your-investments)).
- **Portfolio heat:** Estimates combined open downside to stops (plus full notional on unstopped/settling/open buys) divided by equity at cost—it is a deterministic cash/stop exposure check, **not** a statistical correlation model or a guarantee that gap-down opens cannot lose more.

### Separating unsettled shares (`Risk`) from unsettled sale cash (`Orders`)
- **Unsettled bought shares (`Paper → More → Risk → Settling (T+2)`):** Summarizes bought shares awaiting settlement (`200 sh · 5,300,000 ₫` in the screenshot above). **Consequence:** those shares cannot be sold and cannot arm a protective stop until `T+2 13:00`.
- **Unsettled sale cash (`Paper → 2 Orders → UNSETTLED T+2 SALE RECEIVABLES`):** Tracks cash owed from completed sales (`receivables`). **Consequence:** that cash cannot be reused for new BUY orders until `T+2 13:00` unless `T+2 + advance` mode is enabled (using `vnt`'s default `3.5 bps/day`, min `10,000 ₫` simulation fee).
- **Pre-trade `M` Stress-Test:** On any `2 Review` ticket, `M` shows **`FREE $0 GO YARDSTICKS`** (`ATR14` stop multiple, ceiling room in `R`, `T+2` lock days, sector `%` after) read-only without blocking `Place`.

![Paper Risk details showing portfolio heat cap, active vs pending risk, and VN-Index context](../../images/paper-risk-heat.png)
