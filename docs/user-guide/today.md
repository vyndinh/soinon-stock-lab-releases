# 1 · Today

**Purpose:** Give you one calm daily starting point instead of forcing you to check five screens every morning. Today answers four questions at a glance:
1. Did any watched or held stock move close to an important level (your stop, waiting order, resistance, or heavy foreign flow)?
2. Where does your active paper account stand right now?
3. Did your automated agent propose an order or decide anything that needs you?
4. What market sessions or corporate ex-dividend dates are coming up next?

> **Safety reminder:** Today never places orders. Simulated stops and price alerts are evaluated **only while `vnt` is running**.

---

## Use cases & user stories (Benefits)

- **2-minute morning safety check:** *"As a beginner holding 4 paper positions, I want to know immediately if any stock is drifting toward my stop-loss or going ex-dividend before continuous trading heats up."* → **`MOVING NOW`** puts threatened stops at the top and **`COMING UP`** flags upcoming ex-dividend dates.
- **No-blind-spot co-pilot handoff:** *"If I'm testing an Auto paper or approval agent, I want one clear alert whenever a proposal needs my yes/no decision."* → **`Needs you`** and **`DO NEXT`** surface pending proposals right on the landing page.
- **Skipping noise on quiet days:** *"I watch 30 stocks — don't clutter my screen with stocks doing nothing."* → Today filters out quiet tickers (`27 other stocks have no nearby saved level`) so your attention goes straight to what matters.

---

## Screen walkthrough & worked example

![Today during continuous trading with GEX near its stop, a waiting ACB sell order and a pending FPT decision](images/today.png)

In this example, the quotes were observed at `10:42:06` on Mon 16 Nov. Check the quote time before interpreting the distances.

### 1. `MOVING NOW` — stocks near a trigger

- **GEX** trades at `26.95`, just `0.6%` above the stop at `26.80`. Press `Enter` to inspect GEX while it is selected.
- **HDB** trades at `27.30`, about `0.4%` below resistance at `27.40`. Foreign investors have bought a net `310K` shares today.
- **ACB** trades at `21.40`. The limit sell for `4,300` shares at `21.50` is still waiting. A nearby price does not confirm a fill.

Use `↑` and `↓` to change the selected stock. When the feed supplies market depth, you may also see the bid and ask for that stock.

### 2. `YOUR BOOK` & `AGENT`

**DEMO_01** shows `498.1 M ₫` in equity, down `0.3%` today. It holds five positions with `71%` invested, one waiting order and three armed stops. GEX is closest to its stop. The daily loss line shows `1,290,000 ₫` used out of `20,000,000 ₫`.

**Agent** shows an active Auto paper session on VCB with its next checkpoint on Tue 17 Nov at `09:30`. The pending decision concerns **FPT**, a different stock. Press `A` to inspect it in Agent. Pending requests from [external assistants](mcp.md) also require separate local review.

### 3. `SINCE YOU LAST LOOKED` & `COMING UP`

The [Daily briefing](market.md#3-daily-briefing) was marked reviewed at `08:52` today. The schedule shows today's lunch break and closing auction, plus a confirmed HDB ex-dividend date on Tue 17 Nov.

### 4. `DO NEXT` — prioritized actions

Use the key beside each action. Here `Enter` opens GEX, `A` opens Agent to review the FPT proposal and `2` opens the board. Press `v` to review the Daily briefing even when it is absent from this list.

### After hours or missing history: what Today shows & what to do next

- When there are no usable live rows, Today switches to a saved summary. Once it loads, `Enter` opens the Daily briefing. Press `f` there to fetch fresh daily bars.
- The VN-Index strip needs 50 completed sessions. Missing index history can leave that strip unavailable even when individual stocks have fresh quotes.
- When **Do next** offers a stop plan, `p` opens **Paper → Positions**. Check whether a protective order is armed. A plan on its own cannot sell shares.

---

## Beginner morning routine example

1. Open `vnt` and use `F3` → `1` for Today if you start on the board.
2. Scan **`MOVING NOW`** to see if any holding is close to its stop or testing resistance (`GEX` above).
3. Check **`COMING UP`** for any ex-dividend dates in the next few days.
4. Once a day, open the **Daily briefing** (`review changes`) to compare today against your previous baseline.

---

## How to open and use Today (Controls)

Use `F3` → `1` to open Today. On startup, `vnt` opens Today if you have a saved briefing review or an open Auto paper session, unless you chose to start on the board. Use `vnt --board` to start on Market.

| Key | Action |
|---|---|
| `↑` `↓` | Select a stock in `MOVING NOW` |
| `Enter` | Open the selected live stock or review the briefing from the saved summary |
| `F2` | Open the closest saved stop’s stock if available, otherwise the selected stock |
| `b` | Open your full account summary in **Daily briefing → Book** |
| `v` | Open **Daily briefing** to review changes |
| `p` | Open Paper → Positions when `DO NEXT` offers a stop plan |
| `a` | Open the research brief request when available, with consent before sending |
| `A` | Open **Agent** home / pending Decisions |
| `2` or `Esc` | Switch to the live **Market** board |
| `F3` | Open **Go to** (then `1` for Today) |
| `?` | List all keys |
| `q` | Quit `vnt` |
