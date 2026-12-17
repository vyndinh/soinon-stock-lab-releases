# Reading charts & technical analysis (Beginner guide)

> **Archive · RC9 and RC10.** [Open the current guide](../../README.md). Some [older shortcuts](../../safety-and-data.md#shortcuts-that-can-send-immediately) can incur charges without confirmation.

If you have never read a stock chart before, candlesticks, moving averages, volume bars, and acronyms like `MA20`, `RSI14`, `MACD`, `OBV`, `ADX14`, and `ATR14` can look intimidating. This guide teaches the **core technical analysis theory behind `vnt`'s charts and scorecards** in plain English, with visual mental models, market-regime rules, and common beginner traps to avoid.

*(Brand new to shares, order books, `HOSE`/`HNX`/`UPCoM` ceiling/floor limits, or `T+2 13:00` settlement? Read [Stock market basics & how Vietnam's exchanges work](vietnam-stock-basics.md) first.)*

> **Golden rule of technical analysis:** Indicators, patterns, and grades **describe past prices and volume**. They help you read supply and demand, spot stretched moves, and place logical stop-losses — they **never** guarantee future prices.

---

## Why charts matter — and what technical analysis cannot do

Beginners often wonder: *"Why would past lines on a chart affect today's traders?"*
Charts are **not** magic geometry — they are a visual footprint of **real money and human psychology**:
- **Memory around past buy prices:** Thousands of investors who bought near `64.00` before a drop often wait eagerly to *"just sell at break-even"* when price rallies back to `64.00`, creating real selling supply (**resistance**).
- **Institutional footprints:** Big funds cannot buy `5,000,000` shares in one click without pushing price to the ceiling, so their buying shows up across days as **elevated volume**, rising **On-Balance Volume (`OBV`)**, and multi-session **Foreign flow**.
- **Emotional rubber bands:** Panic selling (`RSI14 < 30`) and FOMO chasing (`RSI14 > 70` far above `MA20`) stretch short-term prices faster than underlying business value changes.

**Technicals vs Company Fundamentals (Use both!):**
- **Fundamentals & corporate news** (*earnings growth, debt, dividends, industry tailwinds*) explain **what** a business is worth over quarters and years.
- **Technical analysis** (*trend, support/resistance zones, volume, volatility*) helps you judge **when** buyers vs sellers are in control and **where** your thesis is proven wrong (`stop-loss`). Checking news and upcoming ex-dates on **Stock → Summary** alongside the chart protects you from trading chart shapes blindly into major company events.

---

## 1. Price structure: Trends, Swings & Support/Resistance Zones

Before looking at any indicator, look at **price itself**. Prices rarely move in straight lines — they move in waves (**swings**).

### How trends work (Higher Highs vs Lower Lows)
```text
Uptrend (Buyers in control):              Downtrend (Sellers in control):
           High 2                               High 1
          /      \                             /      \
    High 1        \                     Low 1 /        High 2 (lower peak)
   /      \   Low 2 (higher low)             \        /      \
Low 1      --'                                '--    /        Low 2 (lower low)
```

- **Uptrend:** Each rally reaches a **higher high** and each pullback stops at a **higher low**. Buyers step in earlier on every dip.
- **Downtrend:** Each bounce peaks at a **lower high** and each drop breaks to a **lower low**. Sellers exit into every bounce.
- **Sideways range (Consolidation):** Price bounces repeatedly between a floor and ceiling with no clear direction. Many trend strategies lose money chopping back and forth inside ranges.

### Support, Resistance & Role Reversal
- **Support (Floor):** A price zone where previous declines stopped because buyers saw value and stepped in (`LEVELS` below the current price in `vnt`, computed from swing lows).
- **Resistance (Ceiling):** A price zone where previous rallies stalled because sellers took profits (`LEVELS` above current price, computed from swing highs).
- **Role Reversal:** Once price breaks cleanly *above* an old resistance ceiling on heavy volume, buyers who missed the breakout often step in on a pullback to that same price — turning **old resistance into new support**. The reverse happens when major support breaks down.
- **False Breakouts ("Bull Traps"):** Price pokes briefly above resistance on weak volume, lures impatient buyers in, then snaps right back below the line by the close. Waiting for a **strong daily close** backed by volume helps filter traps.

> **Newbie tip for stops:** Never place your stop-loss *directly on* an obvious round support number (like `60.00`), because market noise frequently sweeps just a tick below round levels before bouncing. Tuck stops slightly *under* support and beyond normal daily noise (`ATR14`).

![Stock Chart showing daily candlesticks, MA20 and MA50 lines, personal saved levels, and stop/target reference](../../images/stock-chart.png)

In `vnt`'s **`GEX`** chart above, you can visually inspect candlesticks against current price (**`27.40 last`**), **`25.00 your cost`**, **`26.80 your stop`**, **`29.60 resistance`**, **`31.00 target`**, and **`MA20`** / **`MA50`** on one canvas — save personal levels (`Your level`), and toggle the **Measure** tool to check exact `%` and `vs VN-Index` gains between any two swings:

![Chart Measure tool comparing swing percentage return and VN-Index relative change between two bars](../../images/stock-chart-measure.png)

The chart shows a new FPT level at `43.80` awaiting `Enter`. Read the counts beside each saved line. The four visits belong to `43.20`, including one crossing.

![FPT chart with a new 43.80 level and four returns to the saved 43.20 zone](../../images/stock-chart-your-level.png)

### Support & Resistance are zones (`±1%`), not razor-thin lines
One of the fastest ways beginners level up is treating support and resistance as **price zones** rather than exact down-to-the-tick lines. Different traders place orders slightly above or below a round level (`100.00`), so real market reactions happen across a cushion (`99.00–101.00`).

When price returns to a drawn horizontal level, one of four factual outcomes occurs:
1. **`Turned back` (Bounce / Rejection):** Price enters the `±1%` zone from above (or below), finds defending buyers (or sellers), and moves back the way it came.
2. **`Crossed` (Breakout / Breakdown):** Supply or demand overwhelms the level and price pushes cleanly through to the other side.
3. **`Crossed on a gap`:** Overnight news or auction imbalance jumps straight across the entire zone from one session to the next without trading inside it.
4. **`Still in the zone`:** Price is currently testing the zone and hasn't resolved yet.

In **Lab → Chart study**, drawing a horizontal level (`d` → `h`) and opening **Level touches** (`Enter` on the level, or `l` in Review) shades that `±1%` zone and counts every revealed visit (`1`, `2`, `3`) causally — marking visits that happened *after* you drew the line (`•`) so you can test your eye without hindsight bias:

![Level Touches showing a visit from below that began on day 12 and was confirmed as a crossing on day 15](../../images/lab-study-level-touches.png)

---

## 2. Candlesticks: Reading buyer vs seller pressure

Every candlestick summarizes four prices over one window (**1 day** on daily charts, **1 week** on weekly, or **1m / 5m / 15m** intraday):

```text
    │    ← Upper wick (highest intraday price; rejected by sellers)
  ┌───┐
  │   │  ← Body (Open vs Close: who won the session)
  └───┘
    │    ← Lower wick (lowest intraday price; defended by buyers)
```

- **Green bar (Up candle):** Close finished **above** Open — buyers controlled the bar.
- **Red bar (Down candle):** Close finished **below** Open — sellers controlled the bar.
- **Long lower wick:** Sellers pushed price sharply down early in the session, then buyers stepped in strongly to push it back up before the close (rejection of lower prices).
- **Long upper wick:** Buyers pushed price up, but sellers overwhelmed the rally by close (rejection of higher prices).
- **Small body with long wicks (`Doji`):** Stalemate / indecision between buyers and sellers.

### Vietnam price limits (`▴` Ceiling and `▾` Floor locks)
On Vietnamese exchanges, daily movement is capped around yesterday's close (**reference price**):
- **HOSE:** ±**7%** · **HNX:** ±**10%** · **UPCoM:** ±**15%**

When a stock finishes locked at the **ceiling (`▴`)** or **floor (`▾`)**, `vnt` marks that session directly on daily charts and in **Chart study**.
- **Why this matters practically:** When a bad news shock locks a stock at its daily **floor** (`-7%`) with zero buyers in the bid queue, a protective stop-loss cannot fill at that price — it must wait until liquidity returns on a later session (potentially at a much lower gap price).

### Built-in 1–3 bar candlestick signals
In **Stock → Technicals (`CONTEXT`)**, `vnt` checks the latest 1–3 daily candles for 9 classic formations and always pairs the shape with market context (nearby trend, support/resistance, and volume):

| Pattern | Bars | Visual story | What it suggests (in context) |
|---|---|---|---|
| **Doji** | 1 | Open ≈ Close | Indecision; watch next bar for direction |
| **Hammer** | 1 | Small upper body, lower wick ≥2× body after a drop | Buyers defended lower prices — strongest right on **support** |
| **Shooting Star** | 1 | Small lower body, tall upper wick after a rally | Sellers rejected higher prices — warning sign near **resistance** |
| **Bullish / Bearish Marubozu** | 1 | Tall full green or red body, almost zero wicks | One-sided buying or selling conviction from open to close |
| **Bullish Engulfing** | 2 | Small red candle completely swallowed by a bigger green body | Sudden shift from selling drift to strong buying control |
| **Bearish Engulfing** | 2 | Small green candle swallowed by a larger red body | Sudden supply surge wiping out prior session's gains |
| **Morning Star** | 3 | Big red bar → small pause/indecision bar → strong green bar | 3-session shift from selling to buyer momentum |
| **Evening Star** | 3 | Big green bar → small pause/indecision bar → strong red bar | 3-session topping shift from rally to selling |

---

## 3. Trend Indicators: Moving Averages (`MA20`, `MA50`), `ADX14` & Multi-Timeframe Reading

### Moving Averages (`MA20` and `MA50`)
A Simple Moving Average smooths daily price chatter so trend direction stands out:
- **`MA20`** (average close of the past **20 trading sessions**, ~1 month) tracks the **short-term trend**.
- **`MA50`** (average close of the past **50 sessions**, ~2.5 months) tracks the **medium-term trend**.

Practical ways traders read `MA20` and `MA50`:
1. **Trend alignment (`Price > MA20 > MA50`):** Short- and medium-term trends agree to the upside; pullbacks often pause near rising `MA20` or `MA50` (acting as *dynamic support*).
2. **Golden Cross (`MA20` crosses above `MA50`) vs Death Cross (`MA20` crosses below `MA50`):** Slow, confirming regime shifts — useful for medium-term context, though lagging on fast turns.
3. **Extension warning:** When price sprints far above `MA20` (for example `+12%–15%` above `MA20`), rubber-band mean reversion toward `MA20` becomes more likely even in healthy uptrends.

### `ADX14` — Separating Trends from Sideways Chop
**Average Directional Index (`ADX14`)** measures **trend strength** (0–100), *not* direction:
- **`ADX14 < 20`:** Sideways, choppy market. Moving-average crossovers give frequent false signals here; range indicators (`RSI14`, `Bollinger Bands`) behave better.
- **`ADX14 > 25`:** Strong, persistent directional trend (up *or* down — check `MA20` vs `MA50` for direction). Pullbacks toward `MA20` in an `ADX > 25` uptrend are a classic continuation setup.

### Top-Down Multi-Timeframe Analysis (`1W → 1D → 15m/5m`)
Professional chart readers zoom out before zooming in:
1. Check **Weekly (`1W`) & Daily (`1D`)** first to identify major trend, support/resistance, and upcoming hurdles (`Stock → Summary / Chart`).
2. Only then look at **Intraday (`15m`, `5m`, `1m`)** to watch intraday execution around **`VWAP` (session average)**.
`vnt` summarizes **`5m · 15m · 1D · 1W`** side-by-side in **Technicals** and **Why grade** so you spot timeframe conflicts immediately (for instance, a weak 5-minute bounce inside a strong `1D`/`1W` downtrend).

---

## 4. Volume, Flow & Market Conviction

Think of **price as the car** and **volume as the fuel**:

- **Volume vs 20-day average:**
  - A breakout above resistance on **`1.5×` to `2.0×+` volume** shows broad participation backing the move.
  - A bounce on thin `0.5×` volume lacks institutional conviction and fails easily.
  - Conversely, **Volume Climax** (huge `3×`+ volume spike right into multi-month resistance or after a long crash) often marks exhaustion where early participants hand shares off.
- **On-Balance Volume (`OBV`):** Keeps a running score adding volume on up-closes and subtracting volume on down-closes. If price moves sideways in a flat base while `OBV` climbs over 5–10 sessions, buyers may be quietly accumulating shares ahead of a move.
- **Intraday `VWAP` (`session average`):** Volume-weighted average price for today's trading session. Staying consistently above `VWAP` signals buyers controlled most of today's transacted volume; drifting below `VWAP` shows sellers pressing afternoon prices down.
- **Foreign Flow & Foreign Room:** On liquid HOSE leaders (`VCB`, `FPT`, `HPG`), persistent multi-day foreign net buying or selling adds significant tailwind or headwind. *(Note: `vnt` weights foreign flow at half weight `±0.5` in its daily Grade so local chart structure still leads.)*

---

## 5. Momentum Oscillators & Divergences (`RSI14`, `MACD`, `Stochastic`)

Momentum tools measure **speed and acceleration** rather than raw price level:

### `RSI14` (Relative Strength Index, 0–100)
Compares average up-closes vs down-closes over 14 sessions:
- **Below `30` (Oversold, `-1` in `vnt` score):** Selling pressure has stretched sharply down. Useful for spotting rebound candidates **near clear historical support** — **danger:** in strong downtrends (`ADX > 25`, below `MA50`), `RSI14` can stay oversold for weeks while price keeps falling ("catching a falling knife").
- **`50` to `70` (`+1` in `vnt` score):** Sweet-spot bullish momentum without being stretched. Readings between `30` and `50` score **`0`** (neutral).
- **Above `70` (Overbought, `0` in `vnt` score):** Price rose rapidly; strong trends can stay over `70`, so `vnt` stops awarding `+1` above `70` to avoid rewarding late chases. Treat `> 70` as a caution against chasing stretched entries rather than an automatic sell.

### `MACD Histogram`
Measures the gap between the fast/slow trend difference (`12/26 EMA`) and its 9-day signal average:
- **Positive & growing (`> +0.005`):** Upward momentum is accelerating.
- **Crosses from negative to positive:** Early momentum shift ahead of slower `MA20/MA50` crosses.
- `vnt` treats tiny readings inside `±0.005` as **neutral (`0`)** to prevent noisy score flips.

![Stock Chart cycling lower indicator panes such as RSI14, MACD histogram, and vs VN-Index](../../images/stock-chart-lower-pane.png)

### `Stochastic Oscillator`
Compares where today's close sits inside the 14-day High–Low range (`0–100`), useful for spotting short-term swings inside sideways ranges (available on the Market board lower pane and Chart study).

### Divergences — Reading behind the headlines
A **divergence** happens when price makes a fresh extreme that momentum refuses to match:
- **Regular Bullish Divergence:** Price makes a **lower low**, while `RSI14` or `MACD` prints a **higher low** → downward selling force is fading (early reversal alert).
- **Regular Bearish Divergence:** Price makes a **higher high**, while `RSI14`/`MACD` prints a **lower high** → upside rally is losing internal fuel.
- **Hidden Bullish Divergence:** During an **uptrend**, price holds a **higher low** while `RSI14`/`MACD` dips to a **lower low** → momentum reset without breaking uptrend structure (bullish continuation clue).
- **Hidden Bearish Divergence:** During a **downtrend**, price bounces only to a **lower high** while `RSI14`/`MACD` reaches a **higher high** → bounce used up overbought fuel beneath resistance (bearish continuation clue).

### Paired examples: Confirmation vs Failure (Why waiting for volume/structure matters)
- **Oversold bounce vs. falling-knife continued decline:** Two stocks both print `RSI14 = 27`. *Stock A* tests prior multi-week support with a `Hammer` candle on `1.6×` volume while `ADX14` is mild (`18`) → bounce holds. *Stock B* breaks straight through support in a steep `ADX14 = 38` downtrend (`Price < MA20 < MA50`) → `RSI14` drops further (`27 → 21 → 16`) as price "walks the lower Bollinger band" down. **Takeaway:** `RSI14 < 30` needs support + stabilizing price, never blind catching.
- **Confirmed breakout vs. failed breakout (bull trap):** *Breakout A* clears its 20-day high on **`1.8×` average volume** and closes in the upper third of the day's bar, holding above that broken ceiling for 2 sessions. *Breakout B* pokes above the 20-day high intraday on thin **`0.7×` volume**, leaves a long upper wick (`Shooting Star`), and closes back inside the prior range → trapped breakout buyers fuel a fast drop back to range support.

---

## 6. Volatility, `ATR14` Stops, Bollinger Bands & Relative Strength

### `ATR14` ("a usual day") & Position Sizing (`R`-Multiple)
**Average True Range (`ATR14`)** measures how wide a stock typically swings per day (including overnight gaps). Knowing `ATR14` solves two major beginner mistakes:
1. **Avoiding noise stop-outs:** If a stock's `ATR14` is `2.7%` a day and you place your stop-loss only `1.0%` below entry (`0.37× ATR14`), ordinary intraday noise will knock you out repeatedly. Putting stops **`≥ 1.0–1.5× ATR14`** away *and* beneath real chart support gives trades breathing room.
2. **Keeping loss constant (`1R`) across volatile vs calm stocks:**
   - Decide max account risk per trade first (e.g. **`0.5%`** or **`1.0%`** of equity = `1R`).
   - Then compute share quantity from your stop distance:
     `Max shares = (Equity × Risk %) ÷ (Entry price − Stop price)` (rounded down to 100-share lots).
   - That way, buying a volatile `±3%` stock automatically uses **fewer shares** than buying a steady `±1%` stock — keeping every trade's dollar loss consistent!
   - Aiming for targets at least **`1.5×` to `2×+` your risk (`1.5R–2R+`)** means you can be wrong half the time and still come out ahead.

### Bollinger Bands (`MA20 ± 2 Standard Deviations`)
Bands widen when volatility expands and squeeze tightly during quiet bases (**volatility squeeze**, often preceding a sharp breakout move). Stretching outside a band signals a short-term statistical extreme.

### Relative Strength (`vs VN-Index`)
Comparing a stock directly against `VN-Index` over the exact same dates prevents an illusion:
- If `VN-Index` rallies `+4%` and your stock gains `+1%`, it is actually **underperforming** (`-3 pts`).
- Conversely, stocks holding flat or rising while `VN-Index` falls often become the strongest leaders when the broad market recovers.

---

## 7. Putting it together safely: Cheat sheets, Regimes & Beginner Checklist

### Quick reference: Every indicator in `vnt` at a glance

| Indicator | Category | Plain-English analogy | Constructive reading | Warning / Beginner trap |
|---|---|---|---|---|
| **`MA20` & `MA50`** | Trend | Smooth highway lanes showing 1-month & 2.5-month direction | `Price > MA20 > MA50` (rising lanes) | Chasing when price is `+12%–15%` stretched above `MA20`; whipsaws in flat chop |
| **`ADX14`** | Trend strength | Wind-speed meter (`0–100`, measures strength, *not* up/down) | `> 25` = real directional wind | `< 20` = dead calm chop — trend crossovers fail repeatedly |
| **`Volume` (`vs 20D`)** | Conviction | Fuel pedal behind the price move | `> 1.5×` on breakouts; quiet `< 0.8×` on mild pullbacks | Thin-volume breakouts (`< 1×`) snap back easily; `3×+` spikes after long runs can mark exhaustion |
| **`OBV`** | Accumulation | Running tally of up-day vs down-day volume | Rising while price builds a calm sideways base | Falling `OBV` while price creeps up warns of quiet distribution |
| **`VWAP`** | Intraday | Today's volume-weighted average price paid | Holding above `VWAP` in continuous sessions | Fading below `VWAP` all afternoon signals institutional selling pressure |
| **`RSI14`** | Momentum | Speedometer / rubber-band stretch (`0–100`) | `50–70` = steady bullish momentum (`+1` in Grade) | Buying `< 30` blindly in a crash (*falling knife*); chasing `> 70` right under resistance |
| **`MACD histogram`** | Momentum shift | Acceleration / braking pedal on trend momentum | Positive (`>= +0.005`) or turning up from a higher low | Tiny flips near `0.000` inside sideways ranges |
| **`Stochastic`** | Range swing | Where today's close sits inside the 14-day High–Low box | Turning up from `< 20` inside a sideways range | Stays pinned `> 80` for weeks during strong uptrends — don't sell strong trends early just because Stochastic is high |
| **`Bollinger Bands`** | Volatility | Elastic envelope (`MA20 ± 2 SD`) | Tight band **squeeze** followed by high-volume expansion | Buying the lower band during a crash when price **"walks the band"** downward |
| **`ATR14`** | Risk yardstick | How far the stock moves on "a usual day" (incl. gaps) | Stop placed `1.0×–2.0× ATR14` away & below support | Stops `< 0.8× ATR14` get knocked out by ordinary morning noise |
| **`vs VN-Index` (`RS`)** | Leadership | Comparing your runner against the average crowd | Positive/rising while `VN-Index` dips | Mistaking `+1%` for strength on a day `VN-Index` jumped `+3.5%` |
| **`Foreign flow`** | Institutional | Net shares bought/sold by foreign funds (`±0.5` weight) | Multi-day (`5+` sessions) net buying | Overreacting to 1 day of selling, or misreading `0` flow on a `0`-room bank |

### Market regimes: Know which tool fits the weather
Using a trend indicator in a sideways market is like wearing a raincoat on a sunny day. Identify the **regime** first:

| Market Regime | How to recognize it | Tools & rules that thrive | Tools that mislead here |
|---|---|---|---|
| **1 · Healthy Uptrend** | Higher highs & higher lows, `Price > MA20 > MA50`, `ADX14 > 25` | Pullbacks to rising `MA20`/support, `20-day breakout` (`Vol > 1.5×`), `RSI 50–70`, trailing stops | Selling early just because `RSI > 70` or `Stochastic > 80` |
| **2 · Sideways Range** | Flat `MA20`/`MA50` tangling together, **`ADX14 < 20`**, horizontal floor & ceiling | Buying near proven support (`RSI < 30`, `Bollinger reversion`), taking profits near resistance | `MA20/MA50` crosses and breakout chases (high bull-trap rate!) |
| **3 · Downtrend / Bear** | Lower highs & lower lows, `Price < MA20 < MA50`, `VN-Index` sliding | Cash preservation, patience, waiting for multi-week base + `Higher Low` + `RSI` bullish divergence | Buying every `RSI < 30` dip without support or trend stabilization |

### The 60-second beginner chart checklist (5 questions before any trade)
Whenever you inspect a stock in **`3 · Stock`**, answer these five questions in order:
1. **What is the market tide?** Is `VN-Index` constructive, and is this stock outperforming or lagging (`vs VN-Index`)?
2. **What is the regime & structure?** On `1W` and `1D`, is it trending (`ADX14 > 25`) or range-bound (`ADX14 < 20`)? Where are the nearest **Support** and **Resistance** zones?
3. **Is volume confirming?** Did buyers win recent candles on `> 1.5×` volume, and are there upcoming **ex-dividend (`◆` / `E`)** dates in `COMING UP`?
4. **Is momentum healthy or stretched?** Avoid combining 3 oscillators that measure the exact same thing (`RSI` + `Stochastic` + `MACD` = **indicator redundancy**). Pick **one factor per category**: Trend + Level + Volume + Momentum.
5. **Where am I wrong, and does math favor me?** Place your **Stop-loss** slightly *under* support and at least **`1.0×–1.5× ATR14`** away, verify reward is **`>= 1.5R–2R`**, size shares from **`0.5%–1%` account risk**, and remember **`T+2 13:00` settlement** locks new buys for two trading days!

### Curing hindsight bias: Blind Chart Study, Regime Packs & Idea Check (`v0.2.0-rc.9`)
Static charts fool every beginner because the right half of the chart already shows who won. In **`6 · Lab`**, you can train your eye without peeking:
- **Regime Packs (`Lab → Chart study → Regime packs`):** Drills `5` blind windows (`Stock A–E`, 60 visible bars + 20 hidden bars) grouped strictly on pre-reveal bars `0..59` (**`Uptrend`**, **`Downtrend`**, or **`Sideways`**) across `VN30`, `VN100`, or your saved history—so you practice matching strategy to regime before seeing the ticker or date.

![Chart Study Regime Pack selecting Uptrend blind drills across 5 hidden stocks](../../images/lab-study-regime-pack.png)

- **Blind Canvas & Drawn Level Touches (`±1%`):**
  - **What to do:** Reveal future candles step-by-step using **`n` to reveal 1 bar** or **`Space` to reveal 5 bars**, draw horizontal support/resistance lines (`d`), and press **`Enter` or `Tab`** to focus the `Call`/`Stop`/`Target`/`Reason` editor first (`Enter` inside the editor records your call).
  - **What Review shows:** After finishing, **`[1 Calls]`** shows `+5`/`+10`/`+20`-bar outcomes, **`[2 Touches]`** shows visits to the **`±1%` zone** around your drawn level, and **`[3 Trade]`** compares your study call directly against your saved **closed Paper trades** (`Study your trades`). Remember that a single `BUY` call can drop first (`-6.1%` at `+5 bars`) before rallying (`+9.8%` at `+20 bars`) — those are **descriptive close-to-close price observations**, not filled net P&L after fees, sell tax, or `T+2` locks.

![Chart Study blind Stock A stepped to day 11 showing saved day-6 BUY call, stop/target lines, and 9 bars still hidden](../../images/lab-study-stepped.png)

In a separate completed study, the marked return began on day 12 and its result became known on day 15.

![Chart Study review showing one crossing from below through the 47.20–48.16 zone](../../images/lab-study-level-touches.png)

- **Testing Ideas Across `VN30` / `VN100` (`Idea Check`):** Press `g` then `i` in Lab to compare `5D` / `20D` **median** returns (middle outcome across trades) and `10D` high/low **excursions** (peak upside and deepest dip during 10 days) split by **`VN-Index > MA50`** vs **`<= MA50`** (automatically suppressed below `30` trades per cohort so small samples never fool you).

![Idea Check showing 5-day and 20-day outcomes and 10-day excursions split by VN-Index vs MA50](../../images/lab-idea-check.png)

### Treating grades as descriptions, never predictions
`vnt`'s 7-factor Grade (`A+` to `D`) simply adds 7 transparent daily checks. Verify how grades performed on your own saved history using **Lab → Grade check** and practise reading charts blind in **Lab → Chart study** before risking real convictions.

![Why this grade inside Stock Technicals showing the 7 weighted factor scores, exact flip thresholds, and 20-session grade history](../../images/stock-why-grade.png)

### How `vnt` computes the 7-Factor Grade (`A+` to `D`)

Every daily stock grade sums these exact seven factors (`-6.5` minimum to `+6.5` maximum):

| # | Factor | `+1` (`+0.5` for Flow) | `0` (Neutral) | `-1` (`-0.5` for Flow) |
|---|---|---|---|---|
| **1** | **Price vs MA20** | Close > `MA20` | Close level with `MA20` | Close < `MA20` |
| **2** | **Price vs MA50** | Close > `MA50` | Close level with `MA50` | Close < `MA50` |
| **3** | **MA20 vs MA50** | `MA20` > `MA50` | `MA20` level with `MA50` | `MA20` < `MA50` |
| **4** | **RSI14** | `50 ≤ RSI14 ≤ 70` | `30 ≤ RSI14 < 50` or **`> 70`** | `RSI14 < 30` |
| **5** | **MACD histogram** | `>= +0.005` kVND | Inside `-0.005` to `+0.005` kVND | `<= -0.005` kVND |
| **6** | **Volume confirmation** | Vol `> 1.5×` 20D avg **and** Close > PrevClose | Vol `<= 1.5×` or flat close | Vol `> 1.5×` 20D avg **and** Close < PrevClose |
| **7** | **Foreign flow** *(half weight)* | Net foreign buying (`+0.5`) | Zero or unavailable (`0`) | Net foreign selling (`-0.5`) |

- **Letter Grade Scale:** `≥ 5.0` **`A+`** · `≥ 4.0` **`A`** · `≥ 3.0` **`B+`** · `≥ 2.0` **`B`** · `≥ 1.0` **`C+`** · `≥ 0.0` **`C`** · `≥ -1.0` **`C-`** · `≥ -2.0` **`D+`** · `< -2.0` **`D`** (`—` if fewer than 5 bars).
- *(Indicators under **`CONTEXT`** — `ADX14`, `OBV`, `Bollinger Bands`, `Stochastic`, `1–3 bar candlestick signals`, `ATR14`, and news — inform your reading and `Find` scans without altering the 7-factor score.)*
