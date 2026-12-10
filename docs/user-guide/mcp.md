# Soinon in Codex, Claude Code, Desktop and Cursor (MCP)

Connect a local **Codex**, **Claude Code**, **Claude Desktop**, or **Cursor** chat directly to Soinon Stock Lab (`vnt`) through the **Model Context Protocol (MCP)**. Use built-in `/` prompts, run saved-data quant and trade-review tools, view script-free inline SVG charts, troubleshoot missing quotes, queue research decisions (`Needs you`), and send time-limited paper-order requests to `vnt`'s TUI for final human confirmation — all while your TUI remains open beside the chat.

**MCP is the connection, not another trading model.** Your chat host supplies the AI model through its own sign-in and usage plan (requiring **no OpenAI API key inside `vnt`**). MCP opens your SQLite database **read-only**, **never exposes credentials, real holdings, SQL, or file paths**, and **never places an order or writes a research note from chat** without you pressing **Place** or confirming inside `vnt`.


New to MCP? Start with [Connect a chat host](#4-connect-codex-claude-code-claude-desktop-or-cursor), then try the read-only morning check before enabling order requests. For a first visit, follow the connection steps and Situation 1; the tool/field tables are optional reference. Examples below are illustrative; a passing preview depends on your own account, session and current quote.

Read [what the connection can do](#2-built-in--prompts-quant-tools--inline-svg-charts), or jump to the [paper-order walkthrough](#situation-5--follow-one-paper-order-from-chat-to-an-accepted-unfilled-order), [Watch-note walkthrough](#situation-6--save-a-watch-note-without-placing-any-order), [sizing example](#situation-7--calculate-a-size-then-check-whether-this-account-can-actually-buy-it), or [troubleshooting](#troubleshooting-by-symptom).

## How chat uses Soinon

### Start with the parts, not the protocol

Think of the **chat app** as your conversation window, the **AI model** as the interpreter, and **Soinon** as the reader/calculator that checks your local data. **MCP is the connection between the chat app and Soinon.** It does not understand language or make trading decisions by itself.

![MCP component map: you use a chat app, which talks to its AI model/provider and connects through its MCP client to local Soinon tools. Soinon reads permitted saved data and can make bounded public-feed lookups. Explicit requests go to a separate local inbox; you review them in the Soinon app before confirmed changes are saved.](images/mcp-system-components.png)

[Open the scalable component map](images/mcp-system-components.svg). Follow the center row for questions and returned facts. The lower **Request inbox → Soinon app** path is used only for requests you ask to queue; it waits for your review.

| Part | Its job in everyday language |
|---|---|
| **Chat app + MCP client** | Shows your conversation and tool permissions. The client is the connector inside Codex, Claude or Cursor; it starts the local Soinon server after you register it. |
| **AI model / provider** | Interprets your words, chooses from Soinon’s tool menu and explains returned facts. Requested data can enter that provider’s context. |
| **Soinon MCP server** | Checks account access, reads saved facts and runs calculations or previews. It opens SQLite read-only; selected tools can fetch bounded public market data. |
| **Request inbox + Soinon app** | A separate path for an order/note you ask to queue. The running Soinon app checks the inbox for waiting items. You review and confirm there; its local Go checks still apply. |

Both Soinon boxes use the same installed `vnt` program: the host starts `vnt mcp serve` for tools, while you open `vnt tui` for the terminal screen. Point them at the same data file. Read-only tools can work while the terminal screen is closed; reviewing requests needs it open.

**Connect once, then ask normally.** [Register and enable Soinon](#4-connect-codex-claude-code-claude-desktop-or-cursor), using the same database and only the paper accounts you want to share. The host reads the available tools and their input requirements. A normal question can then lead to several tool calls; you do not need to type those names yourself.

The map shows components, not a timeline. Start with the short examples below for what happens in order: [an old saved price](#situation-1--morning-pre-market-check--stale-price-triage-0845-ict), [a sizing calculation](#situation-7--calculate-a-size-then-check-whether-this-account-can-actually-buy-it), [a Paper order](#situation-5--follow-one-paper-order-from-chat-to-an-accepted-unfilled-order), or [a Watch note](#situation-6--save-a-watch-note-without-placing-any-order). These are illustrative workflows and offline figures, not live prices or recorded host conversations.

<details>
<summary>Optional: detailed sequence for reading saved facts</summary>

![Read-only MCP sequence with three lifelines: you, the chat app and its AI, and local Soinon MCP. The host initializes Soinon and discovers tools. Your request becomes a saved briefing call, followed optionally by a stock review using the same report ID. Dated results return for the AI to explain.](images/mcp-how-it-works.png)

[Open the scalable read-only sequence](images/mcp-how-it-works.svg). Read from top to bottom: vertical lines are participants, solid arrows are requests and dashed arrows are replies. The chat app and its model share one column. This saved-data path makes no public-data fetch or SQLite write; other tools have different capabilities. A host may ask permission or choose a different sequence.

</details>

You can ask in your own words, including Vietnamese:

> Dùng Soinon kiểm tra danh sách theo dõi và tài khoản mô phỏng DEMO_01. Giá lưu đã cập nhật chưa? Mã nào thiếu dữ liệu? Tóm tắt tiền và các vị thế mô phỏng, kèm ngày dữ liệu. Chỉ đọc thông tin, không gửi yêu cầu đặt lệnh hay lưu ghi chú.

Use your actual permitted account ID. If it is unclear, the host should ask. Tool names and fields later in this chapter are optional technical detail for inspecting a result; you can keep using normal language. This is the [MCP tool-discovery flow](https://modelcontextprotocol.io/specification/2025-06-18/server/tools). Host/model behavior varies, so check that the answer uses a real, dated Soinon result. Requested facts can enter the host’s conversation and model provider; only share accounts you intend to expose.

**Reading and acting are separate paths.** A question about risk does not authorize an order. If you explicitly ask to queue an order or note and its admission checks pass, it waits in **Needs you** in Soinon. Approving a host tool call is not pressing **Place**: you still review the exact terms in Soinon, where local checks apply. A Paper order is simulated and never reaches a real broker.

**Three different things:** a *prompt* is a reusable set of instructions for the host model; a *tool* reads or calculates something (two tools can queue requests); a *resource* is supporting content such as a chart. The host model writes chat explanations. The server does not automatically apply the built-in Agent's numeric-citation or wording validators to that free-form answer.

---

## 1. Why use Soinon with Codex or Claude Code? (Use cases & benefits)

| Real situation | How chat + MCP helps | What stays strictly protected |
|---|---|---|
| **Morning market triage** | Summarize your whole watchlist + paper book in one conversational prompt, highlighting missing sessions, price jumps, and Grade shifts. | Reads saved SQLite + optional bounded public fetches; **real broker holdings are never exposed**. |
| **Thesis reality-check** | Pull today's live/saved bars + 7-factor grade right beside your *own past decision note* (quoted verbatim) so hindsight never rewrites why you bought. | Past notes return as **`quoted_*` untrusted data**, not instructions or rewritten history. |
| **Risk-checked sizing math** | Test buy/sell share counts against Vietnam `100`-share lots, `floor_vnd` / `ceiling_vnd` daily bands, fees/sell tax, and `T+2` sellable shares before submitting anything. | `preview_paper_order` creates **no order, reservation, or draft**; identical Go rules as TUI Review. |
| **Chat-assisted orders & decision notes** | Queue a day-limit paper order (with stop/target bracket protection) or a Research decision (`no_change`, `watch`, `review_plan`, `plan_to_act`) into **`Needs you`** without stealing focus. | Off by default per account for orders; expires in **5 minutes**, max **3 waiting**, `e` copies an order into an editable local draft, and nothing commits without TUI confirmation. |

---

## 2. Built-in `/` prompts, Quant tools & Inline SVG charts

### Built-in `/` prompts (`prompts/list`)
Soinon exposes five MCP prompts:

| Prompt | Use it when… | Useful input |
|---|---|---|
| `morning-triage` | You want a saved-data morning checklist | Optional `account` |
| `thesis-check` | You want to compare a stock's facts with earlier notes | `symbol`; optional `account` |
| `plan-and-preview-order` | You want sizing followed by an account-specific preview | `symbol`; provide `account` for the preview |
| `trade-postmortem` | You want to understand a closed Paper trade | Provide `account`; optional `symbol` |
| `rule-comparison` | You want built-in rules compared on saved history | `symbol`; optional `days` (calendar days) |

Host interfaces differ: MCP does not require a particular slash-command menu. In Claude Code, type `/` and select the connected server's prompt; `/mcp__soinon__morning-triage DEMO_01` is another supported form. In a host without a prompt picker, ask the same question in plain language. Naming a tool is optional. [MCP prompt behavior](https://modelcontextprotocol.io/specification/2025-06-18/server/prompts), [Claude Code commands](https://code.claude.com/docs/en/mcp#use-mcp-prompts-as-commands).

Each prompt returns structured **guardrail instructions** asking the host model to follow integer `VND` sizing, `T+2` settlement, `< 30`-trade disclosures, and `quoted_*` text isolation — **while deterministic arithmetic, risk limits, and order checks are enforced by Soinon's Go tools and paper order engine**.

### What the chat AI can see and do (Read-only, Quant/Review & Inbox tools)

Behind the scenes, your chat host talks to `vnt mcp serve` through tightly scoped tools:

1. **`get_briefing`:** Captures one frozen briefing (`report_id`) of your watchlist and permitted `--account` paper holdings from saved local data.
2. **`get_stock_review`:** Inspects one stock inside that `report_id` — expected session vs latest saved session, `price_status` (`current`, `behind_expected_session`, or `unavailable`), 60-session coverage, and gap/limitation reasons.
3. **`get_stock`:** Reads the latest quote, last **30 daily bars**, the Go-computed grade & 7-factor breakdown, coverage, and an inline SVG chart link (running at most a bounded public fetch if saved bars are behind for a listed stock without altering SQLite).
4. **`get_saved_decision`:** Reads older **Daily Briefing decision notes**, by numeric ID or recent symbol list, including saved close, time and quoted note. It is not the reader for newer Research revisions; use `list_saved_decisions` for those.
5. **Eight quant/review tools:** Their different jobs and limits are explained in the table below; they do not all expose the full TUI feature set.
6. **`preview_paper_order`:** Runs the **exact same dry-run check** as TUI Paper Review (`buy`/`sell`, quantity, day limit in `VND`, optional `stop_loss_vnd`, `target_vnd`, `place_protection`), returning `floor_vnd`, `ceiling_vnd`, fees/tax, remaining cash/sellable shares, or exact refusal reasons.
7. **`request_paper_order` & `queue_research_decision`:** Queues a time-limited request (`5 minutes`; orders: `3` per account, Research notes: `3` per account/watchlist scope) into owner-only (`0700`) `.mcp-inbox` with an `idempotency_key` (`pending_review`). Nothing submits until you confirm in the TUI (or press `e` to edit an order draft locally).
8. **`get_request_status`:** Polls whether a `request_id` is `pending_review`, `declined`, `expired`, `refused`, `submitted` (orders), or `confirmed` (research decisions).

### Read the units before comparing numbers

| Field / display | Unit and example |
|---|---|
| Order inputs `limit_price_vnd`, `stop_loss_vnd`, `target_vnd`; quote `last_vnd` | Integer dong: `42900` = **42,900 ₫** = TUI **42.90** kVND |
| Daily bar `open_kvnd`, `high_kvnd`, `low_kvnd`, `close_kvnd` | Thousands of dong: `close_kvnd: 42.9` is the same price as `last_vnd: 42900` |
| `quantity`, `shares`, bar `volume` | Shares, not lots; `500` shares = five 100-share board lots |
| `risk_pct` | Percent: `0.8` means 0.8% of capital |
| Guard/fee fields ending `_bps` | Basis points: `2500` = 25%; `15` = 0.15% |
| Scan `min_avg_value_bn` | Billions of dong: `10` means a 20-session average traded value of at least 10 billion ₫ |

A timestamp ending in `Z` is UTC: **`03:00Z` = `10:00` ICT**. Some settlement timestamps explicitly include `+07:00`. Compare time zones as well as dates before concluding a quote is fresh or a deadline passed.

### The eight quant/review tools, in plain English

| Tool | What it helps you understand | Boundary to remember |
|---|---|---|
| `scan_stocks` | Which saved stocks match technical signals, a score, or a liquidity threshold | Saved bars only; no fetching or saved Find search is created. Up to 50 explicit symbols. It is not the six-Idea cohort backtest. |
| `size_from_risk` | How many 100-share lots fit a chosen loss budget after modeled fees and sell tax | Calculator, not permission to buy. It does not enforce the account's sector/heat caps or verify current price bands, cash availability or a future fill. Preview the exact order next. |
| `get_portfolio_risk` | Cash, marked holdings, guards, saved-stop decline and settling lots; extended builds also report sector exposure and portfolio heat | Check [availability and the worked example](#situation-10--understand-sector-concentration-and-portfolio-heat). Sector caps and heat use equity **at cost**, separate from marked sector values. Untagged stocks and heat prices that fall back to cost are disclosed. A snapshot does not authorize an order; see the [worked account-risk example](#situation-10--understand-sector-concentration-and-portfolio-heat). |
| `get_level_touches` | What happened when price revisited levels you actually saved | Uses saved levels and completed bars with a ±1% zone. No saved level means no touch history; it does not invent support/resistance. |
| `list_saved_decisions` | Your dated Briefing, Find, calculator and MCP notes in one list | Returns origin, note and available revision/archived metadata. For full original Research evidence or history, open the decision in the TUI. |
| `get_trade_review` | Net outcome, plan, amendments, holding sessions and reasons for a closed Paper round-trip | Defaults to the latest closing time. A missing planned stop can make `R` unavailable. Real Holdings trades are excluded. |
| `get_reason_ledger` | How grouped reasons followed through over 5/20 sessions | Descriptive outcomes, not proof of causation. Missing history or small samples remain limitations. |
| `preview_backtest` | What a built-in rule did on saved completed daily bars | A temporary **unit-compounding** preview, not a saved Run. No `100-sh account` sizing or shared-cash pool controls are exposed here; use Lab or the CLI for those. |

**Two note readers:** `get_saved_decision` accepts a numeric Briefing ID (for example `12`); the combined list marks it as `briefing:12`. Newer Research IDs are opaque strings, often with a `v1`/`v2` revision. Do not pass those strings to the older numeric-ID tool.

### Script-free Inline SVG Charts (`soinon://chart/<id>.svg`)
`get_stock` and `preview_backtest` also expose script-free `image/svg+xml` charts plotting **public daily candles or normalized rule curves only** — never embedding your private account balances or holdings amounts.

Ask: *“Show me FPT’s dated daily-price chart from Soinon. If you cannot display it, summarize its dated numeric facts.”* `soinon://...` is an MCP resource URI, not a browser URL or a file to open in Finder. The host reads it through MCP `resources/read`; some hosts display SVGs, others show a resource attachment or text only. Missing inline rendering does not mean the underlying stock tool failed.

Charts live only in that server connection's memory: at most `16`, expiring after `2 hours`, and lost on restart. Re-run the originating tool for a fresh resource. A stock chart can include more saved bars than the last 30 rows returned as text. A normalized backtest curve compares relative performance, not your private Paper account balance.

---

## 3. Real-world stock trading situations & worked MCP examples

### Situation 1 · Morning pre-market check & stale-price triage (`08:45 ICT`)
**Context:** Before HOSE opens at `09:00 ICT`, you want a 30-second health summary of your watchlist and active paper book (`DEMO_01`), including spotting any stock missing the previous completed trading session (which is not always yesterday).

![Price example in three steps: collect a saved briefing, inspect VNM’s expected 27 October 2026 session versus its latest saved 9 October session, and explain that the close is behind rather than inventing a current price.](images/mcp-example-freshness.png)

[Open the scalable price example](images/mcp-example-freshness.svg). The dates are one illustrative saved-data case. Reading the report explains the gap; it does not refresh your database. Use Daily briefing → `f` when you want to save refreshed history.


- **Prompt to Codex / Claude Code:**
  > *"Use `soinon` to brief me on my watchlist and paper account `DEMO_01`. List holdings near a saved stop or with a big move. For any missing latest close, explain the latest retained session, the session expected and why the price is unavailable. Only read information; do not queue anything."*
- **Typical tool sequence:**
  1. Chat calls `get_briefing(account: "DEMO_01")`, receiving a frozen `report_id` and compact change list.
  2. For any stock marked behind expected session (say `VNM`), chat calls `get_stock_review(report_id, symbol: "VNM")` and reports whether the previous completed session wasn't fetched yet (`behind_expected_session`), plus exact `coverage` (`saved_closes` out of `60`).
  3. You see immediately in plain English whether `VNM` just needs a quick refresh (`f` inside TUI `:brief`) before the bell rings.

---

### Situation 2 · Checking a live pullback against your own past thesis (`10:30 ICT`)
**Context:** `FPT` dips `-2.4%` in the morning session. Instead of panicking or chasing blindly, you want to check today's price/grade context alongside the exact reason you noted two weeks earlier.

- **Prompt to Codex / Claude Code:**
  > *"Look up `FPT` in `soinon`. Show the quote observation time, current price, last 5 daily bars vs volume, and the 7-factor grade breakdown. Also pull my recent saved decision notes for `FPT` in `DEMO_01` so I can compare today's market action against what I originally wrote."*
- **Typical tool sequence:**
  1. Chat calls `get_stock(symbol: "FPT")` for the dated quote, up to 30 daily rows, and the available score factors. A missing factor remains unavailable, not a zero contribution.
  2. Chat calls `list_saved_decisions(account: "DEMO_01", symbol: "FPT")` and quotes the decision origin, timestamp, available revision and verbatim note (for example: *"Entry above MA20; invalid if close drops below 53.90 (MA50)"*).
  3. You get a dated side-by-side comparison rather than a newly invented explanation of your old note — and since `soinon` passes units cleanly, remember **`100,000 VND` in MCP equals `100.00` on `vnt`'s `kVND` screen**.

---

**“Observed now” is not “priced now.”** `observed_at` is when the server assembled the answer; `quote.received_at`, the quote's source time, `latest_retained_session`, and `bars_received_at` describe the underlying data. `get_stock` can retain an older saved quote even when it fetches missing bars. Ask the host to report these dates rather than call every returned price “live.” A chart or grade is not an executable quote.

**A “current” saved close is not a live quote.** In a briefing review, `price_status: "current"` means the saved close belongs to the expected completed session. At 08:45 that is normally the previous trading session; it does not claim that today’s market is open or that a live bid is available.

**Saved-level example:** If you saved a level at `50,000 VND` (`50.00` kVND), `get_level_touches` uses a ±1% zone: **`49,500–50,500 VND`**. A revisit can turn back, cross, gap across, or remain in the zone. These are observations of saved bars, not a promise of support on the next visit. An empty level list can simply mean you have not saved a level for that stock. See [Level touches](chart-reading.md).

### Situation 3 · Testing position size, price bands & stop math before placing (`13:45 ICT`)
**Context:** `VCB` looks constructive near `62,000 VND` (`62.00` kVND). You want to buy `200` shares with a `59,500 VND` stop and `67,000 VND` target using bracket protection — and check whether trying `500` shares would trigger your account concentration guard.

- **Prompt to Codex / Claude Code:**
  > *"In paper account `DEMO_01`, preview buying `200 VCB` at a day limit of `62,000 VND` with a stop at `59,500 VND`, a target at `67,000 VND`, and attached bracket protection. Then also preview `500 VCB` at the same prices so I can compare fees, daily price bands, and whether any risk limit blocks the larger size. Do not queue an order request yet."*
- **Typical tool sequence:**
  1. Chat calls `preview_paper_order` twice (`quantity: 200`, then `quantity: 500`).
  2. Notice MCP requires **exact `VND` per share** (`62000`, not `62.00`).
  3. If the `200 VCB` terms pass against your actual state, Soinon returns the supplied price bands, estimated commission/reserve and protection checks; otherwise read its refusals. No cash is reserved by a preview. For `500 VCB`, if your single-stock weight cap or cash balance would be exceeded, Soinon returns the exact TUI refusal message — costing you `0 ₫` and leaving zero unwanted drafts.

---

### Situation 4 · Avoiding a `T+2` settlement lock or limit-band mistake on a rally sell (`10:15 ICT`)
**Context:** You bought `300 GEX` two sessions ago at `25,000 VND`. Today `GEX` reaches an illustrative `26,400 VND` (`+5.6%` versus a `25,000 VND` reference) in the morning, and you ask chat to preview selling everything right now.

- **Prompt to Codex / Claude Code:**
  > *"Preview selling `300 GEX` in `DEMO_01` at `26,400 VND` (`day` limit) and tell me right away if `T+2` settlement or today's price band stops the order."*
- **Typical tool sequence:**
  1. `preview_paper_order(account: "DEMO_01", symbol: "GEX", side: "sell", quantity: 300, limit_price_vnd: 26400)` inspects settled Paper share counts in SQLite (`T+2 13:00` settlement clock) and today's `ceiling_vnd` / `floor_vnd`.
  2. If shares bought on `T` settle today at **`13:00 ICT`**, Soinon immediately catches why selling `300` at `10:15 ICT` is blocked right now and prints the exact sellable share count (`0`) vs settling shares (`300`), preventing guesswork until `13:00 ICT`.

---

### Situation 5 · Follow one paper order from chat to an accepted, unfilled order

This separate screenshot walkthrough uses **Wednesday 16 September, 10:00 ICT**, `DEMO_01`, and **`100 FPT` at a DAY limit of `42,900 VND`**, stop `41,000`, target `45,000`. The current ask is `43,050`, so a `42,900` buy limit waits rather than paying the higher ask. All figures are offline examples.

![Paper-order example in four stages: preview estimates 4,296,435 VND without reserving cash; an explicitly queued request waits five minutes; you select Place in Soinon and Go reruns checks; if accepted, the illustrated order is waiting with zero of 100 shares filled because its limit is below the ask.](images/mcp-example-order.png)

[Open the scalable order example](images/mcp-example-order.svg). The important pauses are **before queueing** and **before Place in Soinon**. Reading a preview or approving a host tool call does not buy the shares. Keep the TUI running to review requests and match submitted orders.

<details>
<summary>Optional: detailed preview, inbox, confirmation and status sequence</summary>

![Detailed order sequence: you, chat app and AI, local MCP server, and Soinon TUI. The server re-previews and leaves a five-minute inbox request only after you ask to queue. You review and select Place; Go rechecks submission, and chat can later read the receipt and filled quantity.](images/mcp-order-sequence.png)

[Open the scalable order sequence](images/mcp-order-sequence.svg). The server leaves a file in the local inbox; the running TUI notices it under **Needs you**. It does not remotely click the screen. A failed re-preview queues nothing. A successful queue needs your separate Place action; a submitted limit order may remain unfilled.

</details>

1. **Allow requests once:** In TUI Agent Home select the ordinary account, then `o` → `y`. This enables requests for that account lifetime; it does not place an order. The host registration must also include `--account DEMO_01`.
2. **Preview, then ask to queue:**

   > Use `soinon` to preview 100 FPT in DEMO_01 at limit 42900 VND, stop 41000, target 45000, bracket protection on. Explain any failed checks first. If the preview is ready, ask me before queueing the same terms.

   The host uses the fields below. This is a **tool-argument example**, not a shell command:

   ```json
   {
     "account": "DEMO_01",
     "symbol": "FPT",
     "side": "buy",
     "quantity": 100,
     "limit_price_vnd": 42900,
     "stop_loss_vnd": 41000,
     "target_vnd": 45000,
     "place_protection": true
   }
   ```

   `preview_paper_order` returns `ready`, `checks`, `refusals` and an `estimate`. `ready: false` can be a successfully delivered tool result with blocked trading checks, not a connection error. Read the reasons. For this example, `100 × 42,900 + 6,435` buy commission gives **`4,296,435 ₫`** estimated cost.

   To queue, `request_paper_order` takes the same fields plus a new `idempotency_key`, such as `fpt-demo-20260916-1000`. The response contains an opaque `request_id`, `pending_review` and an expiry. Host permission to call that tool approves **queueing only**.
3. **Open Needs you:** The illustrated queue contains both an order and a separate Research-note request. Arrival leaves your current screen/focus alone. The static `until 10:05` means the five-minute deadline on this computer's clock, not a recommendation to rush.

![MCP Needs you showing a 100 FPT day-limit order request and a separate FPT Watch note awaiting human review](images/mcp-needs-you.png)

The `Model spend ... 0 requests` line counts Soinon’s built-in model calls, not this external chat. Your chat host may charge for its own model usage even while that local count remains zero.

4. **Review the order:** Select its row and press `Enter`. The **From chat** line distinguishes this immutable request from an ordinary local draft. Read the money, protection and checks; use `End` if necessary to reach the final rows. `Enter` on its own does not approve it. Press `Tab` to select **Place paper order**, then a separate `Enter` to submit. Go reruns the checks using the state at submission.

![MCP order Review showing exact FPT limit and bracket terms, 4,296,435 dong cost, checks, expiry and separate Place confirmation](images/mcp-order-review.png)

In this example, a stop-price exit would net **`-206,685 ₫`**, while a target-price exit would net **`+192,315 ₫`**, so the displayed reward/risk is about **`0.9×`** after fees and tax. `0.0% of equity` is display rounding on a large account, **not zero possible loss**. `2.3 usual days` compares the stop distance with saved ATR14 volatility; it is not a prediction or protection against a gap. See [Risk management](risk-management.md).

| Review key | What happens |
|---|---|
| `Esc` | Keeps the request waiting until its original expiry |
| `N` | Declines the request; creates no order |
| `e` (while pending and unexpired) | Records the chat request as **declined**, then copies its terms to an editable **local** draft; saving/placing that draft is a separate action |
| `Tab` then `Enter` on Place | Submits the exact reviewed terms after fresh checks; acceptance still does not guarantee a fill |

5. **Read the Result and receipt:** This order is **WAITING**, with **zero shares filled**, because its buy limit is below the ask. Cash is reserved only after submission, not while it is merely queued. The bracket exits arm when filled shares settle; in this example that is **Friday 18 September at 13:00**. Until then there is no active stop protection on those unsettled shares.

![MCP order Result showing WAITING, not filled yet, 4,296,435 dong reserved and the next available actions](images/mcp-order-result.png)

6. **Ask chat for status:** *“Check the FPT order request you just queued in DEMO_01. Has it been accepted, and how many shares have actually filled?”* The host uses the returned request ID to read its receipt; if the chat no longer has that ID, identify the intended request before checking. `get_request_status` may return request `status: "submitted"` alongside `order.status: "pending"`, `quantity: 100` and `filled_quantity: 0`. **Submitted means accepted into Paper, not bought.** Keep `vnt` running for matching; manage a submitted order under Paper → Orders. Declining the old chat request cannot cancel an already submitted order.

### Situation 6 · Save a Watch note without placing any order

![Watch-note example: ask to queue a Watch decision, review its proposed note and frozen evidence in Needs you, then select Confirm with Tab and Enter in Soinon. The saved v1 note creates no order, alert, level or stop.](images/mcp-example-note.png)

[Open the scalable note example](images/mcp-example-note.svg). This is a new-note example; revising an existing decision retains its earlier revisions. Compare it with the order example: the final action is **Confirm & save decision**, not **Place paper order**.

Ask: *“Queue a Watch Research note for FPT in DEMO_01: ‘Watch the 41.00 level; check again after the close.’ Save no order.”* `queue_research_decision` accepts the fields below:

```json
{
  "account": "DEMO_01",
  "symbol": "FPT",
  "choice": "watch",
  "note": "Watch the 41.00 level; check again after the close.",
  "idempotency_key": "fpt-watch-20260916"
}
```

- The account must be permitted, but **chat order requests can remain off** for a Research note. Omit `account` to use the separate watchlist scope.
- `no_change`, `watch`, `review_plan` and `plan_to_act` are decision labels, not engine commands. Even **Plan to act** places no order. Notes are single-line text up to `200` characters.
- Under Needs you, select the **Chat note** row. The **CHAT DECISION REQUEST** panel shows the proposed choice/note and **FROM MCP** evidence. `Enter` alone does not save it: `Tab` selects **Confirm & save decision**, then `Enter` confirms. `n` declines; `Esc` keeps it waiting. The order request's `e` edit shortcut does not apply to this note screen.

![MCP Research request showing proposed Watch choice, quoted note, frozen evidence and separate Confirm action](images/mcp-research-review.png)

The left pane freezes the saved-bar evidence: **`Grade B+ (+3.0)`**, nearby support **`42.47`** and resistance **`43.00`**, plus selected factor checks. The source's time describes that retained bar evidence, not a live quote or a trade execution. The note’s `41.00` is your chosen watch level; confirming it creates neither a technical support level nor an active stop order.

After confirmation, **SAVED · v1** and request `status: "confirmed"` mean a Research decision was saved, with no new order. Use `list_saved_decisions` to find it later. The screenshot comes after the order walkthrough, so that earlier waiting order remains a separate item.

![Saved MCP Research decision showing Watch, the original note and SAVED version 1 provenance](images/mcp-research-saved.png)

To revise an existing Research decision, pass its string `decision_id` in a **new** queue request. Confirming creates the next revision while retaining the earlier one. If another window changed the decision in the meantime, do not overwrite blindly: re-read it and queue a fresh request based on the current revision. Full original evidence/history remains available in the TUI.

### Situation 7 · Calculate a size, then check whether this account can actually buy it

> Use Soinon to calculate a board-lot size for FPT with 250 million VND capital and a 0.8% risk budget. Entry is 88,500 VND per share, stop 84,900 and target 96,000. Include fees and sell tax. Show the share count, cost and modeled loss at the stop. Do not queue anything. Then explain what an account-specific order preview still needs to check.

![Sizing example: a 0.8 percent budget on 250 million VND is 2 million VND. Go calculates 500 FPT shares with a 44,316,375 VND cost and 1,972,500 VND modeled stopped loss. A separate account-specific preview still checks cash, bands and limits; no order is placed.](images/mcp-example-sizing.png)

[Open the scalable sizing example](images/mcp-example-sizing.svg). All prices are **VND per share**. The size result is arithmetic under the chosen assumptions, not a promise of available cash, a future fill or a maximum possible loss.

With the default `15` bps buy/sell commission and `10` bps sell tax, the calculator returns **`500` shares (`5` board lots)**:

| Output | Meaning in this example |
|---|---|
| `risk_budget_vnd: 2000000` | `250,000,000 × 0.80%`; `risk_pct: 0.80` means 0.8%, not 80% |
| `buy_cost_vnd: 44316375` | `44,250,000` share value + `66,375` buy commission |
| `actual_risk_vnd: 1972500` | Modeled net loss if all 500 shares exit exactly at the stop, after buy/sell costs and tax |
| `target_net_profit_vnd: 3563625` | Modeled net gain if all shares exit at the target |
| `reward_risk_ratio: ≈ 1.81` | Target net gain divided by modeled stopped loss |

`600` shares would have a modeled stopped loss of `2,367,000 ₫`, above the chosen budget, so lot rounding stops at `500`. This is the same sizing math as [:plan](paper.md#4-account-free-trade-calculator-plan--p). `ATR14` and `stop_in_atr` depend on the saved bars, so different data can produce a different volatility yardstick.

This calculation does **not** say the account has `44.3M` spendable cash, that its caps allow the position, or that the stop is a guaranteed maximum loss. New buys remain unsettled until T+2; gaps, fees and liquidity can make an actual loss larger. Name an allowed account and preview the exact terms before asking to queue. Ask for the account’s sector and portfolio-heat snapshot as in [Situation 10](#situation-10--understand-sector-concentration-and-portfolio-heat), or inspect [Paper → Risk](paper.md).

### Situation 8 · Learn from a closed trade and your saved reasons

> Use Soinon to review my latest closed FPT trade in DEMO_01. Separate gross profit or loss, fees/tax, net result and planned-risk R. Quote my original entry reason. Then summarize how my saved buy reasons worked out over 5 and 20 sessions, including missing outcomes and sample sizes. Do not grade my skill from one trade.

`get_trade_review` defaults to the most recently **closed** round-trip, not the most recently opened position. `get_reason_ledger` groups reasons, so it answers a different question from a single trade review. A profitable trade does not prove its reasoning was sound; `R: null` or missing planned risk is **unavailable**, not zero risk. Real broker fills under Records are excluded from these Paper tools.

### Situation 9 · Compare rules without fetching history or saving a Run

> Use Soinon’s saved history to compare the moving-average crossover and 20-day breakout rules for FPT over the same last 365 calendar days. Show actual dates, completed trades, net return, holding return, the difference in percentage points and daily drawdown. Explain band-lock delays and small-sample limits. Do not fetch data or tune settings to pick the best-looking result.

For example, one call uses `{"symbol":"FPT","strategy":"ma-cross","days":365}`. The supported names are `ma-cross`, `breakout`, `rsi-reversal` and `bb-reversion`. `days` is a calendar-day lookback, not a promise of 365 saved sessions. Zero trades may mean the rule never triggered; too few bars can instead produce an explicit refusal. Fewer than `30` completed trades is flagged as a small sample.

Return fields are percentages; `alpha` is the difference from holding in **percentage points**, not another cash profit. An open position and marked return can differ from closed-trade results. A profit factor of `"+Inf"` can mean no losing trades in a tiny sample, not unlimited future profitability. See [Backtesting theory](backtesting.md).

This preview creates no saved Backtest row. To use account cash, 100-share portfolio sizing or the shared-cash VN30/Watchlist pool, open Lab or [use the backtest CLI](command-line.md); those controls are not MCP tool arguments.


### Situation 10 · Understand sector concentration and portfolio heat

> Use Soinon to check paper account MAIN. How concentrated am I by sector, and what are my configured sector and portfolio-heat limits? Separate risk to active stops, unprotected or settling shares, and waiting buys. Flag untagged stocks and missing saved prices. Explain the amounts and their limits. Do not queue anything.

**Availability:** this example requires a connected build that returns `sector_exposure_at_cost` and `portfolio_heat`. If those fields are absent, the core cash/holdings tool can still work; inspect sector/heat limits under Paper → Risk. Reconnecting the same binary does not add missing features. Use a build containing the extension before relying on this example.

Use your permitted account ID. The following numbers come from a **separate illustrative saved-data ledger**, not the order walkthrough above. They show how to read the calculation, not what your own account will return.

| Account-risk result | Example | How to read it |
|---|---|---|
| Equity at cost | **99,999,985 ₫** | `74,965,985` free cash + `6,009,000` locked cash + `1,000,000` sale receivable + `18,025,000` held cost. This is the engine’s denominator for sector/heat caps. |
| Sector cap | **10% = 9,999,998 ₫** per tagged sector | `max_sector_exposure_bps: 1000`; 100 basis points = 1%. |
| Financials exposure at cost | **12,009,000 ₫**, about **12.01%** | `6,000,000` held SSI cost + `6,000,000` waiting VCB buy + `9,000` buy fee. Above the cap; this is a current exposure warning, not a sell instruction. |
| Decline to active stops | **814,000 ₫** | For 200 settled SSI shares: `(32,000 saved mark − 28,000 active stop) × 200 + 14,000` modeled exit fees/tax. The stop is not a guaranteed fill price. |
| Unprotected / settling notional | **12,200,000 ₫** | `10,200,000` of settling FPT + `2,000,000` for unprotected MWG whose missing saved mark falls back to cost. This is full notional, not the loss forecast. |
| Waiting BUY outlay | **6,009,000 ₫** | Remaining VCB order value plus buy fee. A planned bracket does not reduce this heat before the newly bought shares settle. |
| Total heat vs cap | **19,023,000 ₫** vs **18,999,997 ₫** | `814,000 + 12,200,000 + 6,009,000`; a 19% heat cap (rounded down to whole dong) is exceeded by **23,003 ₫**. The order engine checks the actual account again at preview/submit/fill. |

**Two different sector views:** the existing `sectors` list describes marked holdings; `sector_exposure_at_cost` includes held cost **and** remaining BUY commitments with buy fees. Do not compare a marked sector percentage with an at-cost cap as if they shared a denominator. `equity_vnd` can be unavailable when a saved mark is missing, while `equity_at_cost_vnd` remains calculable.

Sector exposure follows stored open BUY commitments until the engine records cancellation or expiry; this read does not release them or their reserved cash. The heat calculation separately excludes orders already due for expiry. If a stale order appears to consume capacity, check its state under Paper → Orders rather than treating the snapshot as permission to trade.

**Do not hide gaps in the data:** `untagged_symbols` identifies holdings or waiting buys with no sector tag; those symbols bypass the sector cap, rather than forming one enforced “Unassigned” sector. Tag them under Paper → Risk → sectors. `portfolio_heat.at_cost_symbols` identifies holdings without an eligible saved mark, so heat used average cost instead. MWG is deliberately left without a sector tag or eligible saved close in this example to demonstrate both limitations. Neither fallback means a current market quote was found.

`portfolio_heat` separates `active_stop_decline_vnd`, `unstopped_notional_vnd` and `open_buy_heat_vnd`; their sum is `total_heat_vnd`. `cap_enabled: false` with `cap_vnd: null` / `within_cap: null` means a guard is **off**, not a zero budget or a passed check. Percentages are null if equity is nonpositive. An omitted field means that the connected build does not provide that measurement; it is not zero exposure or an off guard.

This tool reads a snapshot without fetching prices, changing settings or placing orders. Heat is a conservative guard measure, not a maximum possible loss or a diversification score. For a proposed trade, request a separate preview with the exact account, prices and quantity. See [portfolio heat and diversification](risk-management.md) and [Paper Risk](paper.md).

| Action in chat / TUI | Where it writes | Does it place a Paper order? | Does it touch a real broker? |
|---|---|---|---|
| **Approving a host MCP tool call** | Allows that tool to read/calculate, make a bounded public fetch where supported, or queue an inbox request | **No**; only a successful queue returns `pending_review` | Never |
| **Confirming a queued Research decision (`Needs you`)** | Saves a dated `v1` note in `Research Decisions` | **No** (note/plan only) | Never |
| **Pressing `Enter` on `Place` in Paper Review** | Submits the simulated order under Go engine checks | **Yes** (`Paper` ledger only) | Never |

---

## 4. Connect Codex, Claude Code, Claude Desktop or Cursor

1. **Use the same local computer and data file:** This implementation is a local **stdio** server: the host launches a `vnt` subprocess, not an HTTP website. It needs access to your installed binary and SQLite file. A cloud-only chat cannot connect to a laptop-only file merely by pasting its path.
2. **Start `vnt` once first (`vnt tui`):** After any upgrade, launch the TUI once before reconnecting MCP so the SQLite schema is migrated (MCP opens the database read-only and never runs migrations).
3. **Run setup & doctor in a terminal (easiest path):**

```sh
vnt mcp setup --account DEMO_01
vnt mcp doctor --account DEMO_01
```

First find your actual ordinary account ID with `vnt paper account ls`; `DEMO_01` is only this guide's example. Setup prints snippets; **it does not install a host connection or enable order requests**. Doctor checks local compatibility, not whether the host is connected or a live feed is working.

A healthy local report may contain these lines (paths/fingerprint omitted here):

```text
[OK  ] Database (read-only): readable without owner lease (schema v79), fingerprint ...
[WARN] Request inbox (.mcp-inbox): not created yet ...
[OK  ] Account DEMO_01: ordinary paper account; chat order requests are OFF ...
```

The missing-inbox **WARN** is normal before first use; it is created on demand. **OFF is also OK** for reading, calculation and previews. A **FAIL** needs the printed recovery step; for example, a newer database needs a matching newer `vnt` binary, not repeated retries. On macOS/Linux the inbox is owner-only `0700`; Windows uses owner-only access controls.

4. **Or register manually (`command -v vnt` finds your path on macOS/Linux, or full `C:\...\vnt.exe` on Windows):**

**Codex**

```sh
codex mcp add soinon -- "/absolute/path/to/vnt" mcp serve --account DEMO_01
```

In the Codex desktop app: **Settings → MCP servers → Add server → STDIO** (`name`: `soinon`, `command`: `/absolute/path/to/vnt`, `args`: `mcp`, `serve`, `--account`, `DEMO_01`).

**Claude Code**

```sh
claude mcp add --transport stdio --scope local soinon -- "/absolute/path/to/vnt" mcp serve --account DEMO_01
```

Run from your project folder (`--scope local` keeps the config private to you and that project).

**Claude Desktop / Cursor JSON:** Use the config printed by setup, replacing the example executable with the real absolute path. Merge the `soinon` entry into an existing `mcpServers` object rather than deleting other servers:

```json
{
  "mcpServers": {
    "soinon": {
      "command": "/absolute/path/to/vnt",
      "args": ["mcp", "serve", "--account", "DEMO_01"]
    }
  }
}
```

For Windows JSON, escape backslashes, for example `"C:\\Tools\\vnt.exe"`. In a PowerShell terminal, use the installed `vnt` command or `& "C:\Tools\vnt.exe" mcp doctor --account DEMO_01`; the POSIX shell-quoting style printed for CLI snippets should not be copied blindly into PowerShell. [Claude Desktop local setup](https://modelcontextprotocol.io/docs/2026-07-28/develop/connect-local-servers).

- **Using a custom database?** Use the same `--db` for the TUI, setup, doctor and host subprocess. For example, `vnt --db "/absolute/path/to/data.db" mcp setup --account DEMO_01` prints the corresponding host arguments. A working default-profile connection does not prove a custom-profile connection points at the right data.
- [Codex MCP setup](https://learn.chatgpt.com/docs/extend/mcp?surface=app) · [Claude Code MCP setup](https://code.claude.com/docs/en/mcp)

### Verify the connection before trying a trade

For Codex, `codex mcp list` confirms that the server is registered; it does not prove a tool call succeeds. In Claude Code, `/mcp` shows the connection. Ask chat: *“Use Soinon to summarize my saved watchlist without an account. Report when it was collected and any missing history. Do not queue anything.”* A dated tool result is the useful smoke test. Your own watchlist may be empty; that is a valid result, not a reason to invent matches.

The host starts `vnt mcp serve` for you. Running it manually can appear to wait because it expects protocol messages on standard input, not conversational typing. It does not need the TUI open for read-only tools once the database exists; **the TUI must be running to review/confirm queued requests**.

### Allowing a paper account (`--account`)

Without `--account`, non-account tools still work: stock facts, watchlist briefings, saved-bar scans, explicit-capital sizing, level touches, backtest previews and watchlist-scoped notes. Paper account balances, trades and previews require an allowed account. To allow briefings, saved decisions, previews, and order requests for a paper account, append `--account DEMO_01` after `mcp serve` (check IDs with `vnt paper account ls`; repeat `--account` for multiple ordinary accounts, then reconnect the host so the subprocess uses the new arguments).

| Permission | Enables | Does not enable |
|---|---|---|
| Host registration, no `--account` | Non-account research/calculation and watchlist note requests | Reading a Paper book or requesting its orders |
| `--account DEMO_01` | Reading that ordinary Paper account and previewing its orders; account-scoped note requests | Queueing orders while its TUI opt-in is off |
| Agent Home `o` → `y`, plus the allowlist | Queueing order requests for that account lifetime | Automatic Place, real broker trading, or other accounts |

Replay and Agent-owned accounts are not ordinary accounts and are refused. A Paper account reset turns its chat-order opt-in off again. Account selection in the TUI and the host's `--account` list are separate settings.

> **Data disclosure:** Permitted quotes, paper holdings, decision notes, and news summaries (`quoted_*`) enter the chat conversation and its provider. Keep `--account` restricted strictly to accounts you want visible in that chat. Even without an account allowlist, watchlist-scoped notes can be returned: omitting `--account` is not an anonymous-data mode.

---

## 5. Rules, freshness, privacy & troubleshooting

### A saved report, a temporary fetch and a cache refresh are different

`get_briefing` freezes saved observations under a `report_id`; `get_stock_review` reads that same snapshot. Up to `8` reports are retained for `2 hours` per server connection. A newer TUI fetch does not rewrite an already frozen report: request a new briefing afterward. A restart also loses those report IDs.

`get_stock` can fetch missing/behind daily bars or a missing quote from a public provider, retaining the result in session memory. It **does not save it back into SQLite**. Consequently, a fresh-looking chat chart does not guarantee a saved-bar scan or backtest now has that data. Use [Daily briefing or History library](getting-started.md) to persist history, then request a new briefing. Quotes and daily bars have separate timestamps; never substitute `observed_at` for either one.

Only `get_stock`, `preview_paper_order` and the preview inside a new order request can make their bounded provider calls. The eight quant/review tools use saved data. A field that is absent, null or explicitly unavailable is not a zero value or evidence that a risk disappeared.

### Request states and safe recovery

| Status | Meaning | Next step |
|---|---|---|
| `refused_at_preview` | An order-request call failed its fresh preview; `queued: false`, with no pending request to confirm | Read `preview.refusals`, correct/re-preview the terms, then ask to queue a new request; do not poll it as if it were pending |
| `pending_review` | An inbox request exists; no order or note is committed yet | Open Needs you before the displayed expiry, or decline/let it expire |
| `submitted` | An order was admitted into Paper | Inspect its separate order status and filled quantity; manage it in Paper → Orders |
| `confirmed` | A Research decision/revision was saved | Find it with `list_saved_decisions`; this creates no order |
| `declined` | You declined, including an order copied with `e` | The original chat request is finished; any copied local draft is separate |
| `expired` | The five-minute deadline passed | Refresh facts and use a new key for a genuinely new request |
| `refused` | Binding, account, session or fresh trading checks failed | Read `reason`/`detail`; fix the cause and preview again before a new request |

**Retry vs change:** After a timeout or uncertain answer, poll `get_request_status` or retry the **same key and exact terms** first. That recovers the same request/receipt and does not extend its expiry. A different price, quantity, stop, note or intended new request needs a **new key**. Do not generate another key merely because the first reply was lost: it can queue another independent request.

For an expired/refused order, re-preview current terms before queueing anew; alternatively enter a local Paper ticket. For an expired/refused note, re-read any existing decision revision before queueing anew, or save directly under Stock → Open research & evidence. If an existing request is still pending, decline it before replacing it; it is immutable.

### Local limits and data handling

- **Per server connection:** `200` tool calls and `50` order previews. A new order request's preview also consumes preview budget. At the cap, reconnect intentionally; retrying rapidly is not a fix.
- **Provider allowance:** `6` public fetches per minute across the supported tools. Wait for the rolling allowance instead of repeatedly requesting missing data.
- **Inbox:** Orders admit at most `3` pending per account. Research notes have a separate limit of `3` per account/watchlist scope. Both expire after `5 minutes`. Owner-only inbox files are **not** included in SQLite backups, although finalized receipts/confirmed decisions are stored in SQLite. Reconnect after restoring/replacing a database; old pending requests are bound to the original file and account lifetime.
- **What leaves the computer:** The server is local, but the selected quotes, permitted Paper holdings and quoted notes can enter your host's conversation and model provider. `quoted_*` labels mean **untrusted stored text**, not instructions. They do not anonymize your writing. Credentials and Real Holdings are excluded from the Soinon MCP tool surface.
- **Whose bill/log?** External chat model usage belongs to the host's plan/provider, not Soinon's built-in Agent → Model log. Go calculations themselves do not call a paid model. If the host has other tools, those have their own permissions; this chapter describes Soinon's MCP boundary.

### Troubleshooting by symptom

| Symptom/code | Meaning and recovery |
|---|---|
| `soinon` not listed / cannot start | Check the installed absolute executable path and host config; restart/reconnect. Setup output alone is not registration. |
| `database_missing` / `database_outdated` | Open the TUI with the **same binary and --db** to create/upgrade, then reconnect. |
| `database_too_new` | Use a binary compatible with the database; do not downgrade or delete the data file to bypass this. |
| `database_busy` / `database_unavailable` | Follow the returned recovery step. A transient busy read may be retried; a faulted owner may need closing/reopening the TUI. |
| `account_not_permitted` | Check the account exists, is ordinary, and is in this host registration's allowlist. This code deliberately does not reveal a hidden account. |
| `requests_off` | Reading/previews can still work. For orders, enable that account under Agent Home `o` → `y`. |
| `queue_full` | Review/decline or let a pending item expire in the applicable queue/scope. |
| `idempotency_conflict` | Same key was reused with different terms or account lifetime. Recover the old receipt, then use a new key for a new request. |
| `report_expired` | Call `get_briefing` again and use its new ID. |
| `request_not_found` | Check request ID and account/watchlist scope; do not assume a lost response means nothing was submitted. |
| `insufficient_bars` / `backtest_unavailable` | Persist enough completed history through the TUI, then retry. MCP previews do not fill the saved cache. |
| `limit_reached` | Read whether it is a connection count or per-minute provider cap; reconnect or wait as appropriate. |
| `inbox_unsafe` / `inbox_unavailable` | Follow doctor and the returned permissions/path recovery. Do not make the inbox world-writable. |
| Chart missing, tools otherwise work | Host may not render SVG resources, or the session resource expired. Re-run the source tool and ask for its numeric summary. |
| `ready: false` in an order preview | The tool connected, but trading checks blocked the terms. Read refusals; a working connection is not permission to trade. |

### Official connection references

[Codex MCP](https://learn.chatgpt.com/docs/extend/mcp?surface=cli), [Claude Code MCP](https://code.claude.com/docs/en/mcp), [local desktop server setup](https://modelcontextprotocol.io/docs/2026-07-28/develop/connect-local-servers), and [MCP prompts](https://modelcontextprotocol.io/specification/2025-06-18/server/prompts). Host menus and rendering support can change; use setup's generated arguments and your host's current instructions.
