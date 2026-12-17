# 1 · Today

> **Archive · RC9 and RC10.** [Open the current guide](../../README.md). Some [older shortcuts](../../safety-and-data.md#shortcuts-that-can-send-immediately) can incur charges without confirmation.


Open Today with `F3` → `1` to check which stocks are near a saved level, how your paper account is doing and whether Agent needs a decision. The page also lists upcoming session breaks and corporate events.

> Today never places orders. Simulated stops and price alerts are evaluated **only while `vnt` is running**.

## Use cases & user stories (Benefits)

- **Check a stop.** Look for the stop state as well as the distance. Press `F2` on the live screen to inspect the stock closest to its saved stop.
- **Review a proposal.** Check `Needs you` and press `A` to inspect the waiting decision in Agent.
- **Scan a quiet watchlist.** The example groups 27 stocks with no nearby saved level into one line. If none of the fresh quotes are near a trigger, Today shows one selectable quote.

## Screen walkthrough & worked example

![Today with GEX selected above its active stop, a waiting ACB sell order, HDB near resistance and an FPT proposal awaiting review](../../images/today.png)

These sample quotes are from `10:42:06` on Mon 16 Nov. Check the time beside `MOVING NOW` before reading the distances.

### 1. `MOVING NOW` — stocks near a trigger

Today shows up to three stocks within `1%` of a trigger. Saved stops come first, then waiting limit orders, then other levels such as support or resistance. That’s why GEX appears first even though HDB is closer to its level.

- **GEX** is selected (`›`). At `26.95`, it is `0.6%` above the saved stop at `26.80`. Here `order active` means the paper stop is armed. A saved plan alone cannot sell shares.
- **ACB** trades at `21.40`, still `0.5%` below the limit sell price of `21.50`. All `4,300` shares are waiting. A nearby price does not confirm a fill.
- **HDB** trades at `27.30`, about `0.4%` below resistance at `27.40`. The row also shows net foreign buying of `310K` shares.

Press `↓` once to select ACB or `↑` to move back up. With ACB selected, `Enter` opens ACB and `F2` opens GEX, the stock closest to its stop. Bid and ask details appear for the selected stock when the feed supplies them and there is room.

The count `2 near a level` covers GEX and HDB. ACB appears because of its waiting order. The separate `1 needs you` refers to the FPT decision in Agent.

### 2. `YOUR BOOK` & `AGENT`

**DEMO_01** has `498,100,000 ₫` in live equity, down `0.3%` today. It holds five positions with `71.0%` invested, one waiting order and three armed stops. The daily loss line tracks net realized losses against the account limit. Here the account has used `1,290,000 ₫` of `20,000,000 ₫`.

**VCB** is the active Auto paper session. `Decision 10 of 20` counts checkpoints. Today’s choice was `Hold`, so no order was proposed for VCB. The next checkpoint is Tue 17 Nov at `09:30`. The comparison with holding VCB is marked `Too early to tell` after ten sessions and zero closed trades.

**FPT** is the separate decision waiting under `Needs you`. Press `A` to open Agent, then inspect the proposal before approving or declining it. Requests from [external assistants](mcp.md) also require separate local review.

### 3. `SINCE YOU LAST LOOKED` & `COMING UP`

The [Daily briefing](market.md#3-daily-briefing) was reviewed at `08:52` today. The schedule lists the lunch break, the closing auction and HDB’s ex-dividend date on Tue 17 Nov for a cash dividend of `1,000 ₫` per share.

### 4. `DO NEXT` — prioritized actions

With GEX selected as shown, `Enter` opens GEX, `A` opens Agent and `2` opens the board. Follow the key beside each action as the selection changes. Press `v` to review the Daily briefing even when it is absent from the list.

### After hours or missing history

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
| `F2` | In `MOVING NOW`, open the stock closest to its saved stop, or the selected stock if no stop is available |
| `b` | Open your full account summary in **Daily briefing → Book** |
| `v` | Open **Daily briefing** to review changes |
| `p` | Open Paper → Positions when `DO NEXT` offers a stop plan |
| `a` | Open the research brief request when available, with consent before sending |
| `A` | Open **Agent** home to review pending decisions |
| `2` or `Esc` | Switch to the live **Market** board |
| `F3` | Open **Go to** (then `1` for Today) |
| `?` | List all keys |
| `q` | Quit `vnt` |
