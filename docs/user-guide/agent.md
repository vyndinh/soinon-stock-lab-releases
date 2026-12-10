# 7 · Agent

**Purpose:** Observe or co-pilot an automated trading assistant inside **paper accounts only** — running daily check-ins inside strict risk caps (**Auto paper**) or proposing trades for your explicit approval (**Decisions**), while auditing afterwards whether its reasoning actually held up (**Track record**, **Lessons**, and **Model log**).

> **Deterministic safety:** Whether powered by the **free local Go rule** or an optional **paid AI model**, agents can never place real orders and **cannot** relax or bypass Go-enforced limits (`Daily loss limit`, `Max buy size`, `Max positions`, `Stop-loss requirements`).
>
> *(Want to understand how `vnt` prevents AI hallucinations, checks citations with exact rational math, handles `ABSTAIN` vs `HOLD`, and audits AI decisions? Read [How `vnt`'s LLM AI Agent works](ai-agents.md).)*

---

## Use cases & user stories (Benefits)

- **Observing a rules-based bot safely:** *"I want to see how a mechanical daily rule manages 100-share lots, stops, and limits over 20 trading days without risking money or spending API credits."* → Start **Auto paper** with the free **Go rule**.
- **Human-approved trade proposals (`Needs you`):** *"Let an assistant propose trades with clear pros/cons and stop math, while I make every final yes/no decision."* → Use **Decisions**, approving proposals into Paper Review or declining them.
- **Separating luck from sound reasoning:** *"When an agent trade made or lost money, did its technical reasons hold 5–20 sessions later, or did it just get lucky?"* → Open **Lessons** to compare `Then` vs `Now` numbers side-by-side.

---

## 1. Agent Home

![Agent Home showing an active VCB model session at day 9 of 20, saved checkpoint and P&L, one FPT proposal, and lessons from closed trades](images/agent-home.png)

- **`RUNNING NOW`:** Shows each Auto paper session’s progress, next checkpoint and saved P&L. Here, the configured model is watching `VCB` at day `9 of 20`. Today's saved `HOLD` means no order was placed. Its `+184,000 ₫` result is compared with `+130,000 ₫` from holding the stock; only `2` closed trades means **Too early to tell**, not proof that the agent is better.
- **`NEEDS YOU`:** Proposals awaiting your yes/no decision. Here, `BUY 100 FPT · limit 55.40` is a request to review a `55,400 ₫` limit, not a completed fill; `Enter` opens it for your decision.
- **`LEARN FROM IT`:** Appears when reviewed closed trades are available and tracks whether their reasons held (for example, `2 sound, and it paid · 1 sound, and it lost · 1 paid anyway · 0 broke, and it lost`). The latest lesson shows `VCB +168,000 ₫` with `2 of 3` reasons still holding. A profitable outcome and sound reasoning are separate questions.
- **`Model spend, 30 days`:** This illustrative model session shows `$0.1000 · 10 requests`; your cost depends on your provider and actual usage. The local Go rule does not spend model credits.
- **`Chat order requests ... off`:** External AI clients cannot queue orders for this account while this is off. The app’s own Agent proposals still appear under `NEEDS YOU`.
- **`START` (`1`–`5`):** Launch Auto paper, review pending proposals, ask about a stock, coach a closed trade, or test fast historical **Agent practice** in Lab. *(Launching with `vnt tui --experiment` adds option `6` for [experimental forward daily portfolios](command-line.md#3-experimental-daily-forward-portfolios-vnt-forward) comparing the model, Go rule, and Buy-and-Hold one session at a time.)*

### Go rule vs Model agent
- **Go rule (`free`):** Fixed, deterministic rule built into `vnt`. Uses the 6 non-flow technical factors (`sum >= +3` to propose 1 lot BUY, `sum < 0` to SELL settled lots) with zero external API spend.
- **Model (`paid per request`):** Reads the same frozen Go-built candidates and numbered fact catalog using your configured OpenAI model key (`OPENAI_API_KEY`), weighing borderline edge cases and always showing estimated dollar cost before confirming.

*(See [How `vnt`'s LLM AI Agent works](ai-agents.md#3-what-factors-control-prices-and-buy-and-sell-choices-without-ai-vs-with-ai) for every price-evaluation and BUY/SELL rule compared side-by-side.)*

---

## 2. Auto paper

**Purpose:** Run a scheduled once-per-day (`09:30 ICT`) paper experiment across up to 5 stocks for `5` to `60` trading days inside strict user-approved risk caps.

![Agent Auto paper setup screen selecting stocks, Go rule vs model, horizon, and hard risk limits](images/agent-auto-setup.png)

Before starting, setup shows exact hard checks (`WHAT WILL HAPPEN` — `09:30` daily cadence, bracket stops arming on `T+2 13:00`, worst-case model `$` cost) beside **`YOUR LIMITS`** (`One buy <= 50 M ₫`, per-stock, account, `5` stocks, daily/open loss caps enforced in Go) and warns that manual buys/approvals on `AGENT_ACC` turn off while the session runs (`closing vnt pauses cleanly`).

While running, you can inspect four live sections and decide anytime to **Pause (`P`)**, **End keeping exits (`E`)**, or **Take over manually (`T`)**:

![Agent Auto paper active screen showing today's reasoning for/against, invalidation criterion, and decision timeline](images/agent-auto-active.png)

- **`TODAY` (`09:30`) & `NEXT`:** Today's decision (`No action`, `BUY`, `SELL`), balanced `Because` checks (`+` for vs `×` against), `Would act` trigger, `e evidence`, and `l lesson`.
- **`POSITION` & `SO FAR`:** Open or last closed trade (`reasons held 2 of 3`) beside session equity vs buy-and-hold (`Difference`, `Too early to tell` when under threshold, `t track record`).
- **`LAST DECISIONS` & `LIMITS`:** Chronological daily log plus `%` used today of your Go-enforced risk caps.

---

## 3. Decisions (`Needs you`)

**Purpose:** Co-pilot approval workflow where every agent proposal expires automatically (**60 seconds** after publication, with frozen evidence expiring permanently after **5 minutes** or after `14:30 ICT`) and **nothing is placed until you confirm** in the Paper order Review step. Queued **MCP paper-order** and **research-decision** requests from Codex / Claude / Cursor also appear under **`Needs you`** (press `A` to open Paper Review, `N` to decline, or **`e` to decline the chat request and copy its terms into an editable local paper draft**; confirm queued research notes into saved Research & Evidence notes). Validated agent runs can explicitly output **`HOLD`** (complete evidence favors waiting) or **`ABSTAIN`** (insufficient/conflicting evidence — never guessing), and expired proposals within the 5-minute window can be **Revalidated** locally in Go with zero extra AI spend.

![Agent Decisions tab showing pending BUY 100 FPT proposal, reasons for/against, after-trade cash impact, and Approve/Decline buttons](images/agent-decisions.png)

Look at the `BUY 100 FPT · limit 55.40` example:
- **`WHY IT PROPOSES THIS`:** Balanced list (`Close above MA20`, `RSI14 56.2`, `Volume 1.3×` vs `Foreign net sold`) + explicit invalidation **`Wrong if: a close below 53.90 (MA50)`**.
- **`IF YOU APPROVE` & `CHECKS`:** Total cost (`~5,548,000 ₫`), stop distance (`53.90`, `-2.7%` at settlement), exact stop risk (`-158,000 ₫`), remaining cash (`139,331,265 ₫`), and full engine limit check before opening Review.

*(Enroll a dedicated paper account with `:agent enroll ACCOUNT`; toggle MCP chat order requests cleanly on Agent home.)*

---

## 4. Track record, Smart-Veto Audit & Lessons

- **What it means (`Track Record`):** Benchmarks **`MODEL`** sessions side-by-side against the matched free **`GO RULE`** cohort (`0` extra model calls from saved bars) and audits **`DIFFERING CHOICES VS GO RULE`**:
  - `Model HOLD/ABSTAIN on Go BUY`: a breakdown such as **`7 filled · 2 unfilled`** separates hypothetical fills from unfilled limits. Pending entries and missing entry bars are listed separately and excluded from the filled count. The `5d`/`20d` avoided-loss vs missed-gain outcomes follow; rows without unfilled limit tracking show `—`.
  - `Model SELL when Go HOLD` and `Model HOLD/ABSTAIN on Go SELL`
  - **`RECENT VETO EXAMPLES`** right underneath
- **Why it matters:** Shows whether AI overrides actually saved losses or missed gains relative to the deterministic rule, while **Lessons** compares **`Before`** (`Wrong if`) against **`After`** (`DID THE REASONS HOLD?`):

![Agent Track record comparing Model vs Go Rule cohorts, differing veto choices, and outcomes](images/agent-track-record.png)

- **Reading the Track Record denominators above:**
  - **Paired checkpoints (`18` total):** Across `18` paired `09:30` checkpoints in the `14`-session `VCB, FPT` watch, Model and Go rule agreed **`6` times** and disagreed **`12` times**: `9` **`Model HOLD/ABSTAIN on Go BUY`**, `2` **`Model SELL when Go HOLD`**, and `1` **`Model HOLD/ABSTAIN on Go SELL`**.
  - **BUY-veto funnel (`9` → `2` unfilled → `7` filled candidates):** Out of those `9` Go BUY proposals vetoed by Model, **`2` (`UNFILLED`)** would never have filled at the limit price anyway, leaving **`7` filled candidate trades** audited post-`T+2`:
    - At **`5d`**: **`5` avoided loss/stop** (`-4.6% avg`) + **`2` missed gain** (`+2.4%`) = `7` completed outcomes.
    - At **`20d`**: **`4` avoided loss/stop** (`-5.8% avg`) + **`2` missed gain** (`+3.1%`) + **`1` pending** = `7` outcomes.
  - **Hypothetical veto outcomes vs realized account P&L:** Keep `avoided loss` strictly separate from real account results. `Model` closed `3` actual simulated trades totaling **`+642,000 ₫`** (`+232,000 ₫` vs Holding) against Go rule's `4` trades (`+195,000 ₫`); by contrast, `5 avoided loss/stop (-4.6% avg)` measures a **hypothetical post-`T+2` what-if** had the vetoed BUY filled, not cash actually earned in the account.

![Agent Lesson view comparing Before thesis and Wrong-if line against After 5/20-day outcomes and Did the reasons hold table](images/agent-lesson.png)

---

## 5. Pre-trade Stress-Test & Habit Coach

Two deterministic coaching tools compute **`$0` free Go yardsticks and behavioral facts first** before any optional paid AI request can run:
- **Pre-trade Stress-Test (`M` on Paper ticket `2 Review`):** Reads the order draft read-only (never edits fields or blocks `Place`):
  - **First screen (`$0` yardsticks & consent):** Shows **`FREE $0 GO YARDSTICKS`** (`Stop / usual day` vs `ATR14`, `Nearest ceiling` in `R`, `Target reward`, `T+2 settlement` calendar lock days, `Sector % after`, `Quote` vs `MA20`) and **`QUESTIONS TO CHECK`** immediately, beside exact worst-case list-price cost before asking **`[y] ask model` / `[n] keep $0 yardsticks only`**:

![Pre-trade Stress-Test consent screen showing free Go yardsticks and Questions to check before model call](images/agent-stress-consent.png)

![Pre-trade Stress-Test panel showing free Go yardsticks alongside model tensions](images/agent-stress-test.png)

- **Habit Coach (`H` on Paper → `5 Review`):**
  - **`FREE $0 GO COHORT FACTS` (always available):** Summarizes up to `30` closed round-trips and `40` completed Chart Study calls (`Win / loss R`, median — middle — hold days, `Stops kept vs not`, `Your reasons`) plus **`FREE LAB BLIND DRILLS`** (`t` launches a drill).
  - **Sample floor gate (`agent-habit-floor`):** A paid model summary stays locked (`Sample floor not met`) until the account reaches at least **`>= 10` closed round-trips or `>= 15` completed study calls**:

![Habit Coach panel before meeting the 10-trip or 15-study sample floor showing free Go facts and drills](images/agent-habit-floor.png)

![Habit Coach panel showing Go cohort facts and blind drill links](images/agent-habit-coach.png)

---

## 6. Model log

**Purpose:** Audit every single AI model call made anywhere in `vnt` with top tabs (`all features`, `explanations`, `scan explanations`, `trade coach`, `decisions`, `find`), table columns (`WHEN`, `FEATURE`, `SYMBOL`, `COST`, `OUTCOME`, `MODEL`), and **`SELECTED`** details (`Request` ID, `evidence sha256`, prompt identifier, and latency, plus 7-day answer / 30-day cost retention):

![Agent Model log listing saved AI requests, timestamps, costs, and status](images/agent-model-log.png)

---

## How to open and use Agent (Controls)

Open **Agent** via `F3` → `7`, `:agent`, or `A` from Today. Navigate tabs with `Tab` / `Shift+Tab`.

- **Agent Home:** `1`–`5` start/open workflow · `Enter` open selected running/waiting item · `l` open Lesson · `h` Model log · `o` allow/block MCP chat order requests.
- **Auto paper:** `L` configure hard limits · `P` pause · `E` end (keeps armed exits) · `T` take over (cancels agent exits) · `e` view decision evidence.
- **Decisions:** `A` approve into Paper order Review (re-runs all checks) · `N` decline · `e` view evidence (or decline queued MCP order & copy to local draft) · `l` lesson · `f` filter history · `Esc` decide later.
- **Track record, Stress-test (`M`), Habit coach (`H`) & Model log:** `Enter` open decisions/answer · `l` lessons · `PgUp`/`PgDn` scroll · `d` inputs · `u` rate · `t` launch drill · `/` search · `c` 30-day model cost · `x` export.
