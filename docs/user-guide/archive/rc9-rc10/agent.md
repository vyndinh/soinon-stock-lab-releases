# 7 · Agent

> **Archive · RC9 and RC10.** [Open the current guide](../../README.md). Some [older shortcuts](../../safety-and-data.md#shortcuts-that-can-send-immediately) can incur charges without confirmation.


**Purpose:** Observe or co-pilot an automated trading assistant inside **paper accounts only** — running daily check-ins inside strict risk caps (**Auto paper**) or proposing trades for your explicit approval (**Decisions**), while auditing afterwards whether its reasoning actually held up (**Track record**, **Lessons**, and **Model log**).

> **Deterministic safety:** Whether powered by the **free local Go rule** or an optional **paid AI model**, agents can never place real orders and **cannot** relax or bypass Go-enforced limits (`Daily loss limit`, `Max buy size`, `Max positions`, `Stop-loss requirements`).
>
> *(For the two AI validation paths, data-sharing boundaries and deeper theory, read [How `vnt`'s LLM AI Agent works](ai-agents.md).)*

---

## Use cases & user stories (Benefits)

- **Observing a rules-based bot safely:** *"I want to see how a mechanical daily rule manages 100-share lots, stops, and limits over 20 trading days without risking money or spending API credits."* → Start **Auto paper** with the free **Go rule**.
- **Human-approved trade proposals (`Needs you`):** *"Let an assistant propose trades with clear pros/cons and stop math, while I make every final yes/no decision."* → Use **Decisions**, approving proposals into Paper Review or declining them.
- **Reviewing the reasons for a trade** — Open **Lessons** to see which signals still held at exit. Compare `Then` and `At end` with the result after fees and tax.

---

## 1. Agent Home

![Agent Home showing an active VCB model session at day 9 of 20, saved checkpoint and P&L, one FPT proposal, and lessons from closed trades](../../images/agent-home.png)

- **`RUNNING NOW`:** Shows each Auto paper session’s progress, next checkpoint and saved P&L. Here, the configured model is watching `VCB` at day `9 of 20`. Today's saved `HOLD` means no order was placed. Its `+184,000 ₫` result is compared with `+130,000 ₫` from holding the stock; only `2` closed trades means **Too early to tell**, not proof that the agent is better.
- **`NEEDS YOU`:** Proposals awaiting your yes/no decision. Here, `BUY 100 FPT · limit 55.40` is a request to review a `55,400 ₫` limit, not a completed fill; `Enter` opens it for your decision.
- **`LEARN FROM IT`:** Appears when reviewed closed trades are available and tracks whether their reasons held (for example, `2 sound, and it paid · 1 sound, and it lost · 1 paid anyway · 0 broke, and it lost`). The latest lesson shows `VCB +168,000 ₫` with `2 of 3` reasons still holding. A profitable outcome and sound reasoning are separate questions.
- **`Model spend, 30 days`:** This illustrative model session shows `$0.1000 · 10 requests`; your cost depends on your provider and actual usage. The local Go rule does not spend model credits.
- **`Chat order requests ... off`:** External AI clients cannot queue orders for this account while this is off. The app’s own Agent proposals still appear under `NEEDS YOU`.
- **`START` (`1`–`5`):** Launch Auto paper, review pending proposals, ask about a stock, coach a closed trade, or test fast historical **Agent practice** in Lab. *(Launching with `vnt tui --experiment` adds option `6` for [experimental forward daily portfolios](command-line.md#3-experimental-daily-forward-portfolios-vnt-forward) comparing the model, Go rule, and Buy-and-Hold one session at a time.)*

### Go rule vs Model agent

**You are the learner.** Reviewing Lessons does not retrain the model, change its weights or give it hidden memory. The app saves evidence and outcomes so you can compare decisions. The built-in Agent uses forms and prepared actions; for a free-form conversation with your own AI client, use [MCP](mcp.md).

- **Go rule (`free`):** Fixed, deterministic rule built into `vnt`. Uses the 6 non-flow technical factors (`sum >= +3` to propose 1 lot BUY, `sum < 0` to SELL settled lots) with zero external API spend.
- **Model (`paid per request`):** Reads the same frozen Go-built candidates and numbered facts using your configured OpenAI key (`OPENAI_API_KEY`). It chooses an action or waits; it cannot change the share count, price, stop or account limits. In Decisions, `M` can send immediately. Auto paper shows the session estimate before Start. An API key alone is not sufficient: the exact model/settings must be supported for Agent decisions; an unsupported configuration is refused rather than silently substituted.

*(See [How `vnt`'s LLM AI Agent works](ai-agents.md#3-what-factors-control-prices-and-buy-and-sell-choices-without-ai-vs-with-ai) for every price-evaluation and BUY/SELL rule compared side-by-side.)*

---

## 2. Auto paper

**Purpose:** Run a scheduled once-per-day (`09:30 ICT`) paper experiment across up to 5 stocks for `5` to `60` trading days inside strict user-approved risk caps.

![Auto paper setup for VCB on AGENT_ACC with Model selected, 20 trading days, a $1.2000 spend ceiling and account limits](../../images/agent-auto-setup.png)

Use a dedicated ordinary paper account, enroll it with `:agent enroll ACCOUNT`, and save enough completed daily history for its stocks. Start with **Go rule** to check the workflow without model charges. For **Model**, configure your key privately and inspect the model/data/cost preview before confirming.

The illustration puts field descriptions beside the choices. In the terminal, some descriptions appear below the field. **Who decides** is set to **Model** for one stock, `VCB`, over 20 trading days. The preview allows at most 20 calls, one per checkpoint, with no retry. At up to `$0.0600` per day, the session ceiling is `$1.2000`. Check the figures in your own preview.

- With **Who decides** selected, `←`/`→` changes the choice and `Enter` moves to the next field. Nothing has started.
- Press `L` to review **Your limits**. Here, one buy is capped at 50 million ₫. Manual buys and approvals on `AGENT_ACC` are disabled while the session runs. Protective stops arm when the shares settle.
- Select **Start paper session** and press `Enter`. In Model mode, review the data and cost, then type `send` and press `Enter` to authorize the session.

The schedule has one checkpoint **per stock per trading day**, attempted between **09:30 and 09:40 ICT**. Keep the app open: this is not a background service, and a missed checkpoint is not replayed later as a catch-up trade. After reopening, inspect the saved state and explicitly Resume if appropriate.

While running, you can inspect the saved reasoning and results:

![Agent Auto paper active screen showing today's reasoning for/against, invalidation criterion, and decision timeline](../../images/agent-auto-active.png)

- **`TODAY` (`09:30`) & `NEXT`:** Today's decision (`No action`, `BUY`, `SELL`), balanced `Because` checks (`+` for vs `×` against), `Would act` trigger, `e evidence`, and `l lesson`.
- **`POSITION` & `SO FAR`:** Open or last closed trade (`reasons held 2 of 3`) beside session equity vs buy-and-hold (`Difference`, `Too early to tell` when under threshold, `t track record`).
- **`LAST DECISIONS` & `LIMITS`:** Chronological daily log plus `%` used today of your Go-enforced risk caps.

### Pause, End and Takeover have different consequences

| Control | New decisions | Existing Agent protection |
|---|---|---|
| **Pause (`P`)** | Pauses the decision schedule; Resume is explicit | Saved exits remain configured |
| **End (`E`)** | Ends the schedule and cleans up entry remainders | Keeps protective exits; ending is not a sell-all command |
| **Takeover (`T`)** | Ends Agent ownership | Cancels Agent protective exits, including brackets still waiting to arm, and remaining Agent SELL orders |

Review and confirm the selected control, then inspect its receipt; a refused control has not completed. Pause does not cancel an already submitted order, so inspect outstanding orders separately.

**Takeover can leave open shares unprotected until you place your own stop.** It does not sell those shares. Any replacement exit must still satisfy settlement and order checks. Saved protection is not a background broker service: the app must be running with eligible market data to evaluate and fill paper orders, and new shares have no sellable stop before `T+2 13:00`.

---

## 3. Decisions (`Needs you`)

**Purpose:** Review each built-in Agent proposal before allowing a paper order. This differs from **Auto paper**, where starting the session authorizes later eligible actions within its scope.

For one stock, enter `:agent review ACCOUNT SYMBOL` with your enrolled account and ticker. Press `g` for the free Go rule. **Uppercase `M` can start a paid model decision immediately** when eligible. Requesting the decision and approving its order are separate steps. The model can choose HOLD even when the Go rule would sell. A proposed order still needs your review and must pass the paper checks.

A manual Agent proposal expires **60 seconds after publication**, or earlier when its frozen evidence reaches **five minutes old** or the **14:30 ICT BUY/SELL cutoff** is reached. `c` checks an eligible expired/stale proposal again locally, without another model request; it cannot extend the original evidence window. After that window or the cutoff, obtain a new decision in an eligible session.

### One complete FPT example: facts → choice → your confirmation

![Agent Decisions showing an in-session BUY 100 FPT limit 55.40 proposal with a one-minute expiry, Go-rendered reasons and local checks](../../images/agent-decisions.png)

Read `Price / MA20 +1` as one point toward the score. RC9 and RC10 may also show `Factor price_ma20 contributes +1.` on the same line. Count it once. The score of `+3` just reaches the BUY threshold. The `against` line warns that one point less would put it below that threshold.

This is the **same `100 FPT · limit 55.40` proposal shown on Agent Home** at `10:00 ICT` on Friday 13 November 2026. FPT awaits review on `DEMO_01`. The VCB session runs on a separate account, `AUTO_01`. The example uses illustrative paper records.

1. **Prepare the facts.** Go reads completed daily bars and a fresh quote, calculates the technical factors and builds the permitted order terms. A `55.40` quote means **`55,400 ₫` per share**. The displayed **Score without flow** sums six price/volume factors; it is different from Stock’s seven-factor Grade because current Agent decisions exclude foreign flow.
2. **Ask for a choice.** The model receives prepared candidates and facts. In this example it selects the **BUY 100 FPT** candidate and cites supporting facts plus a caution. Go writes the displayed rationale from those references; the model does not type a new price, stop or share count.
3. **Read the proposal.** Check its `10:01` expiry, reasons for/against, Go-built protective stop, estimated costs, cash impact and limit checks. A `Wrong if` statement describes invalidation; the attached protective stop is the order mechanism. Read both rather than assuming every thesis statement itself triggers an exit.
4. **Review before approving.** `A` opens `PAPER ORDER · REVIEW`. Read through the terms; if the summary overflows, use `PgDn` or `End` to reach its end before approval is allowed. Move focus with `Tab` from `[ Back ]` to **`[ Approve paper action ]`**, then press `Enter` to confirm before expiry. Go rechecks the exact proposal at execution. `N` opens a decline confirmation: `Tab` to `[ Decline ]`, then `Enter` confirms. `Esc` backs out without approving or declining; the proposal can remain waiting only until expiry.
5. **Check the outcome.** An accepted order is not necessarily a fill. A limit order can wait or partially fill; inspect Orders and fill receipts. Stops arm only when bought shares settle at **`T+2 13:00`**. A Friday 13 November buy would normally become sellable Tuesday 17 November at `13:00`, assuming no intervening exchange holiday.
6. **Review afterward.** Read the saved decision/evidence, then Track Record and Lessons when outcomes are available. Model log accounts for built-in requests. Profit in one example does not establish an advantage over Go rule.

**Read the example’s amounts:** This account uses `15 bps` (`0.15%`) buy/sell commissions and `0.10%` sell tax; your configured costs can differ.

| Item | Calculation / meaning |
|---|---|
| Go-built stop | `ATR14 1.30 × 2 = 2.60`; `55.40 − 2.60 = 52.80` |
| Entry cost | `100 × 55,400 = 5,540,000 ₫`, plus `8,310 ₫` buy fee = **`5,548,310 ₫`** |
| Cash after | `100,000,000 − 5,548,310 = 94,451,690 ₫` |
| At stop | `260,000 ₫` price loss + `8,310 ₫` buy fee + `7,920 ₫` sell fee + `5,280 ₫` sell tax = **`281,510 ₫` loss**, about `0.3%` of equity at cost |

The stop result is a costed scenario, not a guaranteed fill: settlement, gaps and available liquidity still matter.

![Sequence diagram of one FPT Agent decision: Go prepares facts and fixed terms, the model returns a choice, you confirm after local checks, and the paper engine records orders and fills](../../images/agent-decision-sequence.png)

[Open the full-size sequence diagram](../../images/agent-decision-sequence.svg).

Read the diagram from top to bottom. It follows **Decisions**, which needs confirmation for this order. **Auto paper** uses the same local checks but relies on the session authorization you gave at Start; it does not ask you to approve every checkpoint. The model never submits an order directly in either path.

Queued external **MCP orders and Research notes** also appear under `Needs you`, but have different request lifetimes and controls. For a built-in Agent decision, `e` opens evidence. For a pending, unexpired MCP **order**, `e` first declines that request and copies it into a separate local draft; it does not edit a queued Research note. Follow the separate [MCP review walkthrough](mcp.md#situation-5--follow-one-paper-order-from-chat-to-an-accepted-unfilled-order).

### Six short examples to interpret what happens

- **“The rule says BUY; why did the model wait?”** At factor sum `+3`, Go rule reaches its BUY threshold. The model can instead choose **HOLD**, citing the supplied warning that one point lower would remove that signal. Waiting can avoid a loss or miss a gain; Track Record later compares the alternatives.
- **“Did it ask the model with missing data?”** If no execution quote from the last minute is available, Go can save **ABSTAIN** locally without a model request. Check the saved reason, refresh the missing data and request a new eligible decision; do not interpret missing data as a neutral score.
- **“What if the answer arrives too late?”** A model choice does not override an expired window, changed account or failed risk check. The proposal may be blocked/refused instead of executed. A timeout or invalid answer is a failure, not a considered HOLD. Read the saved outcome before trying again; rechecking is not a new model opinion.
- **“How much could a watch cost?”** Three stocks over twenty trading days allow **at most `3 × 20 = 60` model calls**, one per checkpoint with no automatic retry. Skipped checkpoints or locally handled outcomes can use fewer. Multiply the displayed per-call ceiling by sixty for the displayed list-price ceiling, not a promise of the eventual bill. Go rule uses zero model calls.
- **“Does a winning record prove good discipline?”** The Habit Coach example below has `12` closed trips, `11` wins and no saved stops. That is a reason to practise stop discipline, not evidence that stops are unnecessary. At `4` trips and no studies, paid coaching stays locked while free facts and drills remain available.
- **“What does the Stress-Test add?”** In the separate VCB draft below, a `4.00` stop distance is `2 × ATR14 2.00`. Resistance at `65.00` is only `0.75R` above the `62.00` entry, while the `70.00` target is `2R`. The helper asks whether that target fits the nearer obstacle; it neither predicts a breakout nor changes the draft. Treat its settlement interval as part of that separate draft example.

| Saved outcome | Meaning | What to check next |
|---|---|---|
| **HOLD** | A valid choice to keep the current position/cash unchanged | Read the cited reason; no order is implied |
| **ABSTAIN** | No action chosen, including locally detected missing/stale data | Read the limitation; inspect whether any model request was sent |
| **Blocked / refused** | A proposed action did not pass local eligibility checks | Read the named check; approval cannot bypass it |
| **Expired** | Authority or evidence is too old | Use a permitted local recheck or obtain a new decision |
| **Missed checkpoint** | The scheduled opportunity was not run in its window | Inspect app/session/data state; there is no catch-up order |
| **Failed / model unavailable** | Provider, configuration or response validation failed | Check the saved reason and Model log; do not assume a successful request or fill |

---

## 4. Track record, Smart-Veto Audit & Lessons

Track record compares **MODEL** and **GO RULE** sessions with holding the same stocks. The lower section uses saved bars to examine decisions where the model and Go rule differed. Reading it costs no extra model calls.

![Track record showing 18 paired checkpoints, nine skipped Go BUYs, two unfilled limits and seven hypothetical fills](../../images/agent-track-record.png)

**Read the two sections separately.** The model closed three paper trades for `+642,000 ₫`, which is `232,000 ₫` above holding. Go rule closed four trades for `+195,000 ₫`. Both records are still marked `Too early to tell`.

Under **DIFFERING CHOICES VS GO RULE**, the two agreed at `6` of `18` paired checkpoints. Of the `12` differences, the model skipped `9` Go BUYs, sold twice when Go would hold and held or abstained once when Go would sell.

**Read the nine skipped BUYs across the row.** In RC9 and RC10, the counts `9` and `2` sit directly beside `7 filled · 2 unfilled at limit`. The illustration adds a divider and the word `Hypothetical` to the row. The `2` under `UNFILLED` and the `2 unfilled` in the explanation refer to the same two limits. Seven entries would have filled under the saved-bar assumptions. Pending entries and missing entry bars are excluded from the filled count.

| Horizon | Avoided loss or stop | Missed gain | Pending |
|---|---|---|---|
| `5d` | 5 (−4.6% average) | 2 (+2.4% average) | 0 |
| `20d` | 4 (−5.8% average) | 2 (+3.1% average) | 1 |

Both rows follow the same seven hypothetical entries. The example uses synthetic outcomes to illustrate the two horizons. In your own record, a 20-session result stays pending until 20 trading sessions have elapsed after entry. The red `−4.6%` describes the average decline on the five skipped entries. It does not change the paper account balance. Scroll to **RECENT VETO EXAMPLES** to inspect individual cases. For a closed paper trade, open **Lessons** to compare the saved reasons with the outcome.

![VCB paper trade showing a net gain of 168,000 ₫ and two of three reasons still holding at exit](../../images/agent-lesson.png)

This illustration puts each reason in a table. In RC9 and RC10, read the **Then** and **At end** lines under each reason. The table highlights **same side** in green and **flipped** in amber. The terminal shows both labels in plain text.

In this VCB example, price stayed above MA20 and MA20 stayed above MA50. Volume fell from `1.6×` to `0.8×` its average, so that reason flipped. The trade gained **168,000 ₫ (+0.88 R)** after fees and tax. The two checks that held do not establish what caused the gain.

Press `e` to inspect evidence or `n` to add a note. Scroll down to **Model review** to check availability. In RC9 and RC10, the footer shows `M model`, but optional Lesson model review is disabled. Reading the saved lesson is free.

---

## 5. Pre-trade Stress-Test & Habit Coach

Both screens calculate local facts for free. Stress-Test can send the draft order reason and a saved resistance note. Habit Coach can send reason labels and saved Chart Study reason text. A call can continue after you close the page. Wait for it to finish before sending again.

If a model request is available, review its cost and inputs before pressing `y` to ask or `n` to keep the free results. Press `d` to show or hide the read-only input details. The illustrations use short names for the evidence that RC9 and RC10 show as field paths.

### Pre-trade Stress-Test

Press `M` on the Paper ticket’s `2 Review` step. The stress test reads the draft without changing it or blocking **Place**. The normal order checks still apply.

![Stress-Test showing free Go yardsticks and questions before an optional model request](../../images/agent-stress-consent.png)

![Stress-Test for 300 VCB at 62.00 showing resistance at 65.00, a target at 70.00 and four calendar days to settlement](../../images/agent-stress-test.png)

In this synthetic VCB example, the entry is `62.00` and the stop is `4.00` below it. That distance is `1 R`, twice the `2.00` average true range. The nearest saved resistance at `65.00` is only `0.75 R` above entry, before the `2 R` target at `70.00`. In RC9 and RC10, look for `risk/stop_in_usual_days` and `levels/resistance_r` beneath the model’s first observation.

The **Quote** row shows `62.20`. The `+1.64%` beside it compares the planned entry of `62.00` with MA20 at `61.00`. The illustrations add the word `entry` to make that clear. RC9 and RC10 show `+1.64% vs MA20` without that label.

The second observation compares bank exposure before and after the proposed order. The model example uses the input values (`37.79%` and `40.89%`). The free yardstick rounds them to `37.8%` and `40.9%`. Settlement from 13 to 17 November spans four calendar days, including two weekend days.

Check the field as well as the number. In this example, the stop spans `2` usual days (`risk/stop_in_usual_days`), the target is `2 R` (`order/target_r`) and the weekend accounts for `2` days (`settlement/weekend_days`). RC9 and RC10 can accept a matching number from a different cited field.

### Habit Coach

Press `H` on Paper → `5 Review`. The free summary covers up to `30` closed round-trips and `40` completed Chart Study calls. A model summary requires at least `10` closed round-trips **or** `15` completed study calls.

![Habit Coach showing four closed trades below the model threshold, with free facts and drills available](../../images/agent-habit-floor.png)

![Habit Coach showing 12 closed trades, 12 without a recorded stop and zero with a moved or broken stop](../../images/agent-habit-coach.png)

In the second example, `12` closed trades qualify even with zero study calls. **Trades without a stop** (`stops/no_stop_trades`) confirms that all 12 lacked a recorded stop. The same 11 wins out of 12 appear as `91.7%` overall and `92%` in the stop group.

**Reading RC9 and RC10.** These versions show field paths under the answer and label the combined group `widened/no stop`. The group (`stops/stops_not_kept`) includes trades with no recorded stop, a changed stop, or a sale below the stop. Unavailable stop data counts separately. The illustrations separate missing stops from moved or broken stops beside the drill. In RC9 and RC10, `d` shows a shortened input preview. If the counts are cut off, check individual trades before drawing conclusions from the combined group.

Select **Stop discipline** with `↑` or `↓` and press `t` to start the free Lab drill.

---

## 6. Model log

Open **Agent → Model log** to inspect saved requests in `agent-audit.db` beside your main data file. Use `Tab` to filter by feature, `/` to search and `c` for estimated costs across retained requests. Unknown usage counts the full reservation. Check your provider for actual charges. The selected row shows the request ID, evidence hash, prompt identifier and latency when available.

For standalone explanations, evidence and answers expire after seven days and the remaining request records after 30 days. The 1,000-request limit can remove older completed records sooner. Export anything you need to keep and check for private information.

![Agent Model log listing saved AI requests, timestamps, costs, and status](../../images/agent-model-log.png)

**Read saved answers for free.** Use `:agent history FPT` for stock explanations and `:agent history scans FPT` for scan explanations. Replace FPT with your symbol. Agent Home → **Ask about a stock** opens the local score. Pressing `M` there can send a new paid request immediately.

**Ask Again** on a saved stock answer is a new request. Press `M` there to review the stock, current data and estimate. Type `send` and press `Enter` to submit. The original answer stays in history until it expires.

A known cost and a completed answer do not prove an order filled or that the answer was useful. Check the order receipts separately. A failed or cancelled call can still incur charges. External MCP conversations use the host's billing and logs.

---

## 7. Experimental daily update

Start with `vnt tui --experiment` and open Agent → Portfolios. **With stock analysis loaded, `e` in Portfolios can send a paid stock explanation immediately.** For a free score, use `e` on Stock → Technicals.

With a writable portfolio, use `m` and choose **Run daily update**. Check the selected ledger, mode, session range, context and spend record. One update can cover several sessions. Press `y` for a free run. For a paid run, read the entire review before typing `send` and pressing `Enter`. Enlarge the terminal if details are cut off.

**Each eligible session can involve a paid request and a retry.** Before the deadline, a timeout or lost connection can trigger one retry using the same inputs if the budget allows. Both attempts can count toward spend. Check the portfolio’s spend record. See [scheduled runs and offline recovery](command-line.md#3-experimental-daily-forward-portfolios-vnt-forward).

---

## How to open and use Agent (Controls)

Open **Agent** via `F3` → `7`, `:agent`, or `A` from Today. Navigate tabs with `Tab` / `Shift+Tab`.

- **Agent Home:** `1`–`5` start/open workflow · `Enter` open selected running/waiting item · `l` open Lesson · `h` Model log · `o` allow/block MCP chat order requests.
- **Auto paper:** `L` configure hard limits · `P` pause · `E` end (keeps protective exits) · `T` take over (cancels Agent exits and can leave shares unprotected) · `e` view decision evidence.
- **Decisions:** `A` open Review, then `Tab` → `[ Approve paper action ]` → `Enter` after reading to the end · `N` open decline confirmation (`Tab` → `[ Decline ]` → `Enter`) · `e` view evidence (or decline queued MCP order & copy to local draft) · `l` lesson · `f` filter history · `Esc` decide later.
- **Track record, Stress-test (`M`), Habit coach (`H`) & Model log:** `Enter` open decisions/answer · `l` lessons · `PgUp`/`PgDn` scroll · `d` inputs · `u` rate · `t` launch drill · `/` search · `c` estimated cost · `x` export.
