# Stock market basics & how Vietnam's exchanges work

> **Archive · RC9 and RC10.** [Open the current guide](../../README.md). Some [older shortcuts](../../safety-and-data.md#shortcuts-that-can-send-immediately) can incur charges without confirmation.

If you are completely new to stocks — or new to trading in Vietnam — start here. Before touching technical indicators or keyboard shortcuts, understanding **what a share represents, how orders match in the order book, and how Vietnam's exchange rules (`100`-share lots, `±7%/10%/15%` daily bands, `T+2 13:00` settlement, and ex-dividend adjustments) work** will save you from the most common beginner mistakes.

> **Research & practice only:** Everything in Soinon Stock Lab (`vnt`) is descriptive education and simulated paper trading. Nothing in this guide is investment, legal, or tax advice.

---

## 1. What is a stock — and why does its price move?

### Owning a slice of a business
A **share of stock** is a small unit of ownership in a real company (such as `FPT` in technology, `VCB` in banking, or `HPG` in steel). Investors hold shares for two reasons:
1. **Price growth (Capital gain):** If the company grows its earnings and more buyers compete for its shares, the market price rises above what you paid.
2. **Dividends:** Profitable companies may distribute part of their earnings as **cash dividends** (dong per share) or **stock/bonus dividends** (extra shares).

### Beginner myth #1: "A `12.00` stock is cheaper than an `85.00` stock"
A stock's price per share says **nothing** by itself about whether the company is cheap or expensive, because companies divide their ownership into different numbers of shares:

$$\text{Company size (Market cap)} = \text{Share price} \times \text{Total shares outstanding}$$

- Company A with `10 billion` shares at `15,000 ₫` is worth **`150,000 billion ₫`**.
- Company B with `100 million` shares at `85,000 ₫` is worth **`8,500 billion ₫`** (nearly 18× smaller!).
Always think in **percentage moves (`%`)** and **dong at risk (`₫`)**, never in whether a share price looks "low" or "high".

### How `vnt` writes Vietnamese prices and amounts
Vietnamese stock prices run in tens of thousands of dong, so exchange boards and `vnt` shorten per-share prices to **thousand dong (`kVND`)**:

| What you see in `vnt` | What it means in full Vietnamese dong (`₫`) | Where used |
|---|---|---|
| **`62.30`** | **`62,300 ₫` per share** (`× 1,000`) | Stock quotes, chart axes, stops, targets, support/resistance |
| **`100` shares (`1 lot`)** at `62.30` | **`6,230,000 ₫`** before fees | Minimum standard order size on HOSE/HNX |
| **`144,879,575 ₫`** | Exact dong with commas | Account cash, equity, fees, taxes, and realized P&L |
| **`4.6M`** / **`310K`** | `4,600,000` / `310,000` shares | Traded share volume |
| **`-86.3 bn`** | `-86.3 billion ₫` (`tỷ đồng`) | Multi-day foreign investor net value |

*(Note: When using [Soinon in Codex or Claude Code via MCP](mcp.md), order preview tools take exact integer `VND` like `62300` instead of `62.30` so chat prompts never confuse units.)*

---

## 2. Vietnam's three stock venues (`HOSE`, `HNX`, `UPCoM`) & indices

Vietnam trades public equities across three venues, all supported in `vnt`:

| Venue | Typical companies | Normal daily price band | How today's **Reference price** (`Giá tham chiếu`) is set |
|---|---|---|---|
| **HOSE** *(Ho Chi Minh Stock Exchange)* | Largest, most liquid companies (`VCB`, `FPT`, `HPG`, `VNM`, `MBB`) | **±7%** | Yesterday's official **closing price** (`ATC`) |
| **HNX** *(Hanoi Stock Exchange)* | Mid-cap and smaller listed companies | **±10%** | Yesterday's official **closing price** |
| **UPCoM** *(Unlisted Public Company Market)* | Public companies not yet listed on HOSE/HNX (often thinner volume) | **±15%** | **Weighted-average matched price** of yesterday's session *(not last trade!)* |

### Benchmark indices (`VN-Index`, `VN30`, `VN100`)
- **`VN-Index` (`VNI`):** Tracks all stocks listed on `HOSE` weighted by market capitalization — the main barometer of the Vietnamese market.
- **`VN30` & `VN100`:** The 30 and 100 largest, most liquid stocks on `HOSE`. If you are a beginner, scanning `VN30` or `VN100` in **Find** avoids tiny, illiquid stocks where you might struggle to buy or sell cleanly.

### Instrument types & what `vnt` supports (`Stock`, `ETF`, `Covered Warrant`)

| Instrument | What it represents | Tick / Band on HOSE | Supported in `vnt`? |
|---|---|---|---|
| **Ordinary share** *(e.g. `FPT`, `VCB`)* | Direct equity ownership in one listed company | `10`/`50`/`100 ₫` tiers; `±7%` (`±10%` HNX, `±15%` UPCoM) | **Yes** — full market charts, Research, Backtest, Replay, and Paper orders |
| **ETF** *(e.g. `E1VFVN30`, `FUEVFVND`)* | Basket tracking an index/sector traded like a share ([Investor.gov ETF basics](https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-2)) | **Flat `10 ₫` tick** (`0.01 kVND`); `±7%` band | **Yes** — Paper buys/sells supported using ETF `10 ₫` tick rules |
| **Covered Warrant (`CW`)** *(e.g. `CFPT…`)* | Leveraged product issued by a securities company, with an underlying stock, strike price and expiry date ([SSI warrant overview](https://www.ssi.com.vn/khach-hang-ca-nhan/tong-quan-ve-chung-quyen-co-dam-bao)) | `10 ₫` tick; high leverage; time value vanishes at expiry | **Blocked on new Paper buys** — new Paper buys support **shares and ETFs only** because expiry and warrant exercise mechanics are not simulated |

At expiry, a call warrant can receive a cash settlement when the underlying settlement price exceeds its strike, adjusted for the conversion ratio; otherwise it can expire worthless. Its time value disappears, while any settlement value depends on the contract terms ([SSI explanation](https://www.ssi.com.vn/khach-hang-ca-nhan/tong-quan-ve-chung-quyen-co-dam-bao)).

---

## 3. How the trading day & auctions work (`ICT`, UTC+7)

Vietnamese stocks trade Monday through Friday (excluding public holidays such as Tết, Hung Kings' Day, 30 Apr–1 May, and National Day). Here is what happens on **HOSE** during a normal trading day:

| Time (ICT) | Session | Header badge | What happens & which orders work |
|---|---|---|---|
| Before `09:00` | Pre-open | `○ PRE-OPEN` | Brokers queue orders; no trades match yet |
| **`09:00–09:15`** | **Opening call auction (`ATO`)** | `ATO` | Orders collect for 15 minutes and match **all at once at `09:15`** at one single opening price (`ATO` and `Limit` orders; no cancel/amend during auction) |
| **`09:15–11:30`** | **Morning continuous** | `● CONTINUOUS` | Live order-by-order matching (`Limit` and `Market-to-Limit` orders) |
| **`11:30–13:00`** | **Lunch break** | `LUNCH` | Matching pauses (`┆` gap on intraday charts); resting `Limit` pre-orders can queue for afternoon |
| **`13:00–14:30`** | **Afternoon continuous** | `● CONTINUOUS` | Live matching resumes; **`T+2` shares settle at `13:00`** |
| **`14:30–14:45`** | **Closing call auction (`ATC`)** | `ATC` | Orders collect for 15 minutes and match at **`14:45`** at one official closing price (becomes tomorrow's **Reference price** on HOSE) |
| After `14:45` | Closed *(14:45–15:00 negotiated deals)* | `○ CLOSED` | Retail session finished; daily candles finalize after `15:00 ICT` |

*(UPCoM trades continuously `09:00–11:30` and `13:00–15:00` without `ATO`/`ATC` auctions.)*

### How `ATO` and `ATC` call auctions pick the single price
Beginners often ask: *"If I place a Limit Buy at `26.00` during `ATO`, why did I get filled at `25.50`?"*
During the 15-minute `ATO` (`09:00–09:15`) and `ATC` (`14:30–14:45`) windows, the exchange collects every buy and sell order and chooses **the single price that matches the maximum total shares**:

| Candidate Price | Total Buy Shares Willing at This Price or Higher | Total Sell Shares Willing at This Price or Lower | Shares That Can Match (`min`) |
|---|---|---|---|
| `25.00` | `1,200,000` | `200,000` | `200,000` |
| **`25.50`** | **`1,000,000`** | **`850,000`** | **`850,000` ← Chosen Opening Price** |
| `26.00` | `700,000` | `1,050,000` | `700,000` |
| `26.50` | `450,000` | `1,050,000` | `450,000` |

Here **`25.50`** matches more shares (`850,000`) than every other price, so every matched buyer and seller receives **`25.50`**, and any unmatched `ATO`/`ATC` order cancels automatically when the auction ends. *(If two candidate prices ever tie for the same maximum matched volume, the exchange selects one price using additional published tie-breaking rules — see [HOSE trading rules (PDF)](https://staticfile.hsx.vn/Uploads/News/437a3bc734a845fc853283b0c627a593/20250429_20250429%20-%20HOSE%20-%20Quy%20dinh%20giao%20dich%20dang%20website%20HOSE.pdf).)*

### Practical KRX trading rules in Vietnam (since May 2025)
Vietnam's modern **KRX** exchange platform introduced three habits worth knowing:
1. **`ATO` / `ATC` no longer jump ahead of Ceiling/Floor Limit orders:** Placing an early `Limit` order at ceiling (for buys) or floor (for sells) now competes on fair price-time priority rather than getting pushed behind `ATO`/`ATC` orders.
2. **`MTL` (Market-to-Limit) replaced old `MP` market orders on HOSE:** If a market order sweeps the best opposite price and still has shares left over, the remainder converts into a limit order one tick further instead of canceling blindly.
3. **Order amendments affect your place in line:** Under KRX, reducing share quantity keeps your original time priority, whereas changing price or adding shares restarts priority at the back of the queue (and orders cannot be amended or canceled while `ATO` or `ATC` auctions run). *In `vnt` Paper trading, amending an open order (`A`) supports reducing quantity or changing price; to buy or sell more shares, place a separate new order.*

---

## 4. Order book, tick sizes, lots & ceiling/floor locks

### Reading the Order Book (`Bid` vs `Ask`)
At any moment during continuous trading, the **Order Book** (`Stock → Book`) shows two queues:

```text
  BUYERS WAITING (BID)                     SELLERS OFFERING (ASK)
  Volume     Bid Price    ◄── Spread ──►   Ask Price     Volume
  142,000     62.10                        62.20          85,000   ← Top of book
  310,000     62.00                        62.30         210,000
  520,000     61.90                        62.40         190,000
```

- **Best Bid (`62.10`):** Highest price a waiting buyer will pay right now. If you want to **sell immediately**, you hit the Bid (`62.10`).
- **Best Ask (`62.20`):** Lowest price a waiting seller will accept right now. If you want to **buy immediately**, you pay the Ask (`62.20`).
- **Spread (`0.10` = `100 ₫`):** The gap between Best Bid and Best Ask. Liquid `VN30` stocks have tight 1-tick spreads; thin small-cap stocks can have wide spreads that quietly eat `1%–3%` on entry and exit.
- **Price-Time Priority (First-In, First-Out):** Higher buy bids (and lower sell asks) always match first. At the **exact same price**, whoever placed their order **earlier** fills first.

### Legal lot size (`100`-share board lot vs odd-lot) and tick steps
- **Standard lot vs real-market odd-lots:** Vietnamese exchanges trade standard board lots of **`100` shares** (`100`, `200`, …) alongside a separate **odd-lot (`Lô lẻ`) board for `1–99` shares** with separate order-book liquidity ([SSI stock trading rules](https://www.ssi.com.vn/khach-hang-ca-nhan/quy-dinh-giao-dich/quy-dinh-giao-dich-co-phieu)). In `vnt`, sizing helpers (`SIZE IT FROM RISK`, `:plan`) and Paper order defaults round to standard `100`-share lots, while `vnt` does **not** simulate a separate exchange odd-lot matching board (any positive share count passes basic validation so corporate-action bonus shares or partial balances can still be exited cleanly).
- **Minimum price step (`Tick size`):** Every order price must land on a valid exchange tick step:
  - **HOSE stocks:** Under `10.00` (`< 10,000 ₫`): **`0.01`** (`10 ₫`, e.g. `9.63`); `10.00` to `49.95` (`10,000–49,950 ₫`): **`0.05`** (`50 ₫`, e.g. `27.35`, `27.40` — typing `27.38` is invalid); `50.00` and above (`≥ 50,000 ₫`): **`0.10`** (`100 ₫`, e.g. `62.10`, `62.20`).
  - **HOSE ETFs:** Flat **`0.01`** (`10 ₫`) across all price tiers (e.g., `43.13` / `43,130 ₫` is valid for an ETF, rejected for a stock).
  - **HNX & UPCoM:** Flat **`0.10`** (`100 ₫`) across all price tiers (e.g., `25.10`, `25.20`).

### Daily Ceiling (`Giá trần`) and Floor (`Giá sàn`) — and what "Locked" means
Each morning, the exchange calculates the highest (**Ceiling**) and lowest (**Floor**) prices allowed that day from the **Reference price**:
- Example on **HOSE (`±7%`)** with Reference = **`50.00`** (`50,000 ₫`):
  - **Ceiling (`▴`, purple in Vietnam-board theme):** `50.00 × 1.07` = **`53.50`**
  - **Floor (`▾`, cyan in Vietnam-board theme):** `50.00 × 0.93` = **`46.50`**

When overwhelming news hits, a stock can get **"locked" at Ceiling or Floor**:
- **Locked at Ceiling (`Trắng bên bán` — empty Ask side):** Millions of shares sit queued to buy at `53.50`, while Ask volume is `0`. You can place a buy order at `53.50`, **but you join the back of the line** and only fill if sellers appear.
- **Locked at Floor (`Trắng bên mua` — empty Bid side):** Millions of shares try to sell at `46.50`, while Bid volume is `0`.
  > **Critical safety lesson:** A **stop-loss order is a trigger, NOT a guaranteed exit price**. If a stock gaps down to its `-7%` floor with zero buyers in the bid queue, your triggered sell order cannot fill until buyers step in — which on severe bad news may be one or two days lower! That is why **position sizing** (`0.5%–1%` risk per trade) matters just as much as setting a stop.

---

## 5. Order types in plain English

| Order type | How it works | Best used when | Watch out for |
|---|---|---|---|
| **Limit (`LO`)** | Sets the **worst price** you accept (`Buy ≤ X` or `Sell ≥ X`). | Everyday entries & profit targets — prevents surprise bad prices. | Might not fill (or partially fill) if price moves away without enough depth. |
| **Market (`MKT` / `MTL`)** | Fills immediately against the current best Ask (buy) or Bid (sell). | Urgent exits on liquid stocks during continuous sessions. | Slippage on thin order books; blocked if opposite depth is zero or during auctions. |
| **Opening / Closing (`ATO` / `ATC`)** | Participates in the `09:00–09:15` or `14:30–14:45` batch auction without naming a price. | Capturing the official opening or closing print on liquid names. | Exact auction clearing price isn't locked until `09:15` or `14:45`; cannot cancel mid-auction. |
| **Immediate (`IOC` / `FOK`)** | *Immediate-or-Cancel* grabs available shares now and cancels any remainder; *Fill-or-Kill* demands the entire size immediately or cancels all. | Testing available top-of-book liquidity cleanly without leaving resting orders behind. | Requires live continuous quotes (`<= 60s` old). |
| **Stop-loss (`Stop market` / `Stop limit`)** | Sleeps quietly until live price falls to your trigger, then submits a market or limit sell. | Protecting settled holdings automatically while `vnt` is open. | Cannot sell **unsettled** (`T+2`) shares; overnight gaps can fill below your stop price. |
| **Trailing stop** | Follows rising prices upward at a fixed distance (`₫` or `%`), locking in gains if price reverses. | Letting strong uptrends run without guessing the exact top. | Checked only while `vnt` is open; tight trails get shaken out on normal pullbacks. |
| **Bracket (`After it settles`)** | Attaches both a **Stop-loss** and **Profit Target** to a buy; once settled (`T+2 13:00`), both arm automatically and whichever fills first cancels the other. | Default disciplined habit for every planned swing trade in **Paper**. | Shares remain unprotected between buy fill and `T+2 13:00` settlement! |

---

## 6. Vietnam's `T+2 at 13:00 ICT` settlement clock

Unlike crypto or US intraday accounts where you can buy at `10:00` and sell at `10:05`, the simulator makes ordinary bought shares sellable at **`T+2` at `13:00 ICT`** (two business trading sessions after the buy day, skipping weekends and exchange holidays). Real clearing and client allocation can complete earlier that day, while the afternoon session is the guide's sellability boundary:

| Day you BUY (`T`) | Day `T+1` *(still locked)* | When shares unlock & become sellable (`T+2`) |
|---|---|---|
| **Monday** *(morning or afternoon)* | Tuesday | **Wednesday at `13:00 ICT`** (afternoon session) |
| **Tuesday** | Wednesday | **Thursday at `13:00 ICT`** |
| **Wednesday** | Thursday | **Friday at `13:00 ICT`** |
| **Thursday** | Friday | **Next Monday at `13:00 ICT`** *(spans weekend)* |
| **Friday** | Monday | **Next Tuesday at `13:00 ICT`** *(spans weekend)* |

*(If a public holiday falls between `T` and `T+2`, settlement shifts forward by each holiday day.)*

- **Real Vietnamese market settlement example ([VSDC settlement announcement](https://vsdc.vn/vi/ad/152750)):** Under VSDC's shortened `T+2` schedule starting late August 2022, shares bought on **Thursday 25 August 2022 (`T`)** waited through **Friday 26 August (`T+1`)** and the **Saturday–Sunday weekend (27–28 August)**, then completed securities/cash clearing by late morning on **Monday 29 August 2022 (`T+2`)**—allowing investors to sell those settled shares starting at the **`13:00 ICT`** afternoon session that same Monday.

**Settlement rules and paper defaults (definitions first):**
- A **receivable** is cash owed to your account from a completed stock sale that has not yet finished clearing.
- One **basis point (`bps`)** equals **`0.01%`** (`0.0001`), so `15 bps = 0.15%` and `3.5 bps = 0.035%`.
- **Unsettled bought shares vs. unsettled sale cash (`T+2 13:00`):**
  - **What it means:** Newly bought shares (`Risk → Settling (T+2)`) show as **`◐ pending`** (`Can sell = 0`) and cannot be sold or stop-protected until `T+2 13:00`. Cash from a stock sale (`2 Orders → UNSETTLED T+2 SALE RECEIVABLES`) likewise waits until `T+2 13:00` before turning into free settled cash.
  - **Why it matters:** Under `T+2 settled` mode, new buys wait for `T+2 13:00` cash settlement. Under `vnt`'s **`T+2 + advance (Ứng trước)`** mode, BUY shortfalls against unsettled sale receivables automatically incur a paper cash-advance charge using **`vnt`'s paper-simulation defaults of `3.5 bps/day` (`0.035%/day`) with a `10,000 ₫` minimum fee per order** (real broker advance rates and minimum-fee policies vary).
  - **What to do:** Never chase `+6.9%` ceiling spikes before risky news, and inspect **Paper → Performance (`Unfilled-order advances`)** if a resting limit order backed by an advance was canceled or expired before filling—`vnt` discloses that simulation charge separately so every dong reconciles cleanly.

### Passive order-book queues (`FIFO`) & amending live orders
- **What it means:** Vietnamese continuous matching executes limit orders in **Price–Time Priority (`FIFO`)**: better prices match first, and at the same price level, earlier orders fill before later ones.
- **Why it matters (illustrative example using synthetic data):** In a simulated **`BUY 400 VCB @ 61.80`** order placed when `185,000` shares are already queued ahead at `61.80` (`QUEUE · ~142,300 sh ahead (42,700 traded)`), your order fills only after enough volume trades past the queue ahead (remember public feeds do not show cancellations ahead between polls).
- **What to do when amending (`A`) a resting order on HOSE/HNX:**
  - **Reduce share quantity** (e.g., `400` → `200` shares at `61.80`): **keeps your queue spot**.
  - **Change price** (e.g., `61.80` → `62.00`): **resets priority** to the back of the new price level.
  - **Want more shares?** Quantity cannot be amended upward in `vnt`—leave your older order in place to protect its spot and submit a **separate new order** for the extra shares.

### Real-world dated Vietnam trading sessions (distinct from synthetic `vnt` fixtures)
Sourced market history shows why daily price bands, `T+2 13:00` settlement, and KRX rules matter far more than indicator theory alone:
- **Floor-lock liquidity shock — Thursday 3 April 2025 (`VN-Index 1,229.84`):** Following U.S. tariff announcements, HOSE logged its sharpest single-day drop in history to that date: **`VN-Index` fell `-87.99 pts` (`-6.68%`) to `1,229.84`**, with **`> 1.76 billion` HOSE shares** traded and hundreds of stocks hitting their **`-7%` floor (`Trắng bên mua`)** ([The Investor report](https://theinvestor.vn/vietnams-benchmark-vn-index-records-sharpest-fall-in-history-following-president-trumps-tax-announcement-d15138.html)). Under `T+2 13:00` settlement ([VSDC announcement](https://vsdc.vn/vi/ad/152750)), shares bought on **1 April** reached settlement on **3 April afternoon (`13:00`)** — meaning whether a trader could sell on 3 April afternoon depended on whether that specific stock still had active buy bids (for instance, on an empty floor-locked bid queue, sell orders sit unfilled until buyers return) — whereas shares bought on **2 April** did not settle until **4 April (`13:00`)** and could not be sold at all during 3 April.
- **KRX trading-platform go-live — Monday 5 May 2025 (`VN-Index 1,240.05`):** At `09:00 ICT`, HOSE, HNX, and VSDC officially switched onto the KRX platform, closing that session at **`1,240.05` (`+13.75 pts` / `+1.12%`)** under the updated `ATO`/`ATC` priority and `MTL` order rules ([SSC announcement](https://ssc.gov.vn/en/web/guest/introduction/-/view_content/detail/553315)).

*(The app screenshots elsewhere in this guide use generated/synthetic test fixtures so numbers remain offline and reproducible; real sessions are always dated and cited separately.)*

---

## 7. Fees, taxes & why stocks drop mechanically on dividend `Ex-dates`

### Every real friction cost (`Paper` and `Backtest` include these!)
1. **Broker commission (both Buy and Sell):** Typically **`0.10%` to `0.25%`** per side (`0.15%` default in `vnt`).
2. **Vietnam personal income tax on stock sales (`0.10%`):** Charged on the **entire gross sale value** every time you sell shares — **even if you sold the trade at a loss!**
   - *Quick math:* Round-trip friction (`0.15%` buy + `0.15%` sell + `0.10%` sell tax + 1 tick spread) costs roughly **`0.40%–0.60%`**. Tiny scalps aiming for `+0.5%` lose money to friction over time.
3. **Cash dividend withholding tax (`5%`):** Deducted automatically when cash dividends pay out.

### Why a stock drops on its Ex-dividend date (`Ex-date`) — don't panic!
Suppose you hold `1,000` shares of a stock that closes at **`30.00`** (`30,000 ₫`) the day before its **`1,500 ₫` (`1.50` kVND) cash dividend ex-date**:
- **Before ex-date:** `1,000 shares × 30,000 ₫ = 30,000,000 ₫` in stock.
- **On ex-date morning:** Because `1,500 ₫` per share has left the company's cash box to be paid to shareholders, the exchange **mechanically adjusts today's Reference price down to `28.50`** (`28,500 ₫`).
- **Your total pre-tax value:** `28,500,000 ₫` in stock + `1,500,000 ₫` upcoming cash entitlement (`1,425,000 ₫` net after 5% dividend tax) ≈ **unchanged!**

### Real-world dividend timeline vs `vnt` Paper simulation
1. **Last cum-dividend trading day (before `Ex-date`):** You must hold shares through market close on this day to receive the dividend.
2. **Ex-dividend date (`Ex-date`):** Shares trade **without** the upcoming dividend from market open; the exchange mechanically adjusts the Reference price downward (`30.00 → 28.50` above). Selling on or after `Ex-date` still keeps your entitlement.
3. **Record date (`Ngày đăng ký cuối cùng`):** Official shareholder list snapshot (`T+1` / `T+2` clearing catches trades executed before `Ex-date`).
4. **Payment date (when cash actually arrives at a real broker):** Typically **2 to 4 weeks later** at real brokerages before cash hits your real account (minus `5%` personal income tax). *In `vnt`'s Paper simulation, confirmed cash dividends credit automatically on `Ex-date` (`-5%` tax), whereas real broker arrival dates can lag!*

**Two practical rules in `vnt`:**
1. **Before ex-date (`Today → COMING UP` & `Records → Dividends`):** Check whether any open stop-loss sits above the adjusted reference price (`28.50`), or confirm the corporate event in **Records → Dividends** so `vnt` adjusts your paper account's protective stop and credits the dividend cleanly.
2. **Adjusted historical charts vs raw fill prices:** Public daily-bar feeds (`Entrade`) retroactively adjust past historical candles downward after dividends/splits so moving averages (`MA20`, `MA50`) don't show fake crash gaps, whereas your actual Paper and Real Holdings receipts keep the exact raw dong price you paid on trade day. Whenever `vnt` detects mixed or unverified adjustment bases (`Trade review`, `Chart study` on your own trades), it tells you plainly instead of drawing misleading lines!
3. **Annual Fees & Tax ledger (`Records → Fees & tax` / `:fees`):** Real-broker and Paper costs are tracked year by year across buys/sells, commissions, `0.10%` sell tax, and `5%` dividend withholding—**always separated cleanly so simulated costs never mix with your real tax records**.

*Reference:* [VSDC T+2 settlement announcement (`152750`)](https://vsdc.vn/vi/ad/152750) · See also [5 · Paper](paper.md) and [8 · Records](records.md).

---

## 8. Foreign investor flow (`Khối ngoại`) & Foreign room

Vietnamese exchanges publish **real-time and daily foreign investor buying and selling** (`Market → Foreign flow`, `Stock → Summary`, `Chart study → Foreign flow`):
- **Net foreign flow:** Shares (or `bn ₫` value) bought by foreign funds/investors minus shares sold. Multi-day net buying (`5+ sessions`) on `VN30` leaders often signals institutional accumulation; heavy multi-week net selling creates overhead supply while global funds rebalance.
- **Foreign room (`Room ngoại`):** Vietnam caps total foreign ownership per company (commonly **`49%`**, or **`30%`** at many commercial banks). When `Foreign room` reaches `0`, foreign funds can no longer buy on the open board — so zero foreign net buying on a full-room bank (`0 room`) does **not** mean foreigners dislike the stock!
- That is why `vnt` includes Foreign flow at **half weight (`±0.5`)** inside its 7-factor Grade: helpful institutional context, never an automatic buy or sell command.

---

## Where to go next

1. Learn how candlesticks, support/resistance zones, moving averages, RSI, MACD, and `ATR14` work in [Reading charts & technical analysis](chart-reading.md).
2. Learn how to size positions safely (`0.5%–1%` equity risk) in [Risk management & position sizing](risk-management.md).
3. Keep [Stock terms (Glossary)](stock-terms.md) handy whenever you want a 1-sentence lookup of any term.
