# Safety and your data

> **Archive · RC9 and RC10.** [Open the current guide](../../README.md). Some [older shortcuts](../../safety-and-data.md#shortcuts-that-can-send-immediately) can incur charges without confirmation.


## Paper only

- Every order in the app is simulated. Nothing is sent to a broker, and the
  app holds no broker login.
- Paper fills use real quotes and the exchange rules: lots, ticks, price
  bands, sessions, T+2 settlement, fees and tax. They are still
  simulations. A real order can face a queue or fill at a different price,
  and a stop can fill below its price when the market gaps.
- Paper orders, stops and alerts are checked **only while the app is
  running**. Price moves while it is closed are not replayed.
- The app gives no investment advice. Grades, signals, backtests and agent
  decisions describe data; they are not forecasts or recommendations.

## Limits that cannot be skipped

Each paper account has limits checked by the app's own code on every order,
yours and the agent's alike: the daily loss limit, the number of open
positions, and the five guards you turn on (a stop on every buy, a cap per
stock, a pause on drawdown, a cap per sector, and a cap on portfolio heat).
Agent sessions add their own limits on buy size, holdings, stock count, daily
loss, and the number of actions. A model cannot change or bypass them.

## Where your data lives

| Stored locally | Public feed requests | Optional sharing |
|---|---|---|
| Watchlists, paper accounts, orders, journal and notes, real holdings, decisions, replays, backtests | The app can send stock codes to fetch quotes, daily bars, trades, news and company events without a key | A model request can include saved data. A connected MCP host can receive information within its permissions |

The main SQLite database lives in your application-data folder or at the
path set with `--db`. [Records → Backup](records.md#4-backup) creates a
checked copy of that database. Other files have separate lifetimes.

### What a SQLite backup includes vs excludes

| Item / artifact | Included in `Records → Backup` / `vnt backup create`? | Notes |
|---|---|---|
| **Main SQLite database** *(watchlists, alerts, saved daily bars, Paper accounts/orders/fills/journal, Real holdings/trips/reasons, Research decisions, Backtests, Replays, Chart studies)* | **Yes** | Consistent fsynced snapshot verified against schema & integrity checks. |
| **Model log (`agent-audit.db` beside the main database)** | **No** | Saved explanations and their call records are separate. Restoring the main database does not restore this history. |
| **Pending MCP queue (`.mcp-inbox`)** | **No** | Requests wait up to five minutes outside SQLite. The main backup includes recorded outcomes. |
| **Debug logs (`--debug` / `VNT_DEBUG=1`)** | **No** | Temporary diagnostic logs stay outside the database file. |
| **HTML/CSV/JSON exports (`~/vnt-exports`) and experimental portfolio ledgers and spend records** | **No** | Separate standalone files; copy or back up those folders separately if needed. |

**Before upgrading**,
close all `vnt` windows, disconnect any local MCP chat hosts, and save a
verified backup (`vnt backup create pre-upgrade.db` followed by
`vnt backup verify pre-upgrade.db`). Launch `vnt tui` once after upgrading
before reconnecting `vnt mcp serve`. When an existing database needs a schema
upgrade, `vnt` saves a timestamped `.pre-migrate-…bak` copy beside it before
migrating. Older binaries cannot open a newer schema in place.

Data from public feeds can be late, missing or wrong. Pages say how old
their data is and name gaps instead of filling them in.

## Model features

Market data, charts, Find ideas and Pick signals, backtests, Replay,
guided practice, paper trading and the Go-rule agent need **no key and
cost nothing**. With a model configured, even a simulated trade or
practice session can incur provider charges.

### Shortcuts that can send immediately

In **RC9 and RC10**, these actions can start a paid request without a
separate cost prompt. Closing a screen after sending can still incur a charge.

| Paid action | Free alternative |
|---|---|
| `M` on Stock → Summary or Technicals, or `:agent explain` | Press `e` on either Stock tab for the local score |
| `e` in experimental Agent Portfolios with stock analysis loaded | Open Stock → Technicals and use `e` there for free |
| `e` on a matched [`:scan` row](find.md#scan-and-explain-a-match) | Inspect Scan Results directly, or read saved answers with `:agent history scans`. In Find → Results, `e` is free |
| `M` in [Agent Decisions](agent.md#3-decisions-needs-you) | Press `g` for a Go decision. Any proposed order still needs your approval |

### Requests with a review

| Feature | How to confirm |
|---|---|
| [Find → Describe](find.md#privacy-consent--numeric-verification) | `y` sends once by default. Choosing **don't ask again for Find** lets subsequent requests send directly until `:find off` |
| [Research brief](market.md#optional-ai-research-brief-a-paid-per-request) | `a` in Daily briefing or `:brief agent`. Check the data scope, including saved notes and possible portfolio summary. Type `send` and press `Enter` for a new brief |
| [Ask Again](agent.md#6-model-log) | Reading a saved stock answer is free. `M` there opens a new review. Type `send` and press `Enter` to submit |
| Trade coach | On a closed trade in Paper → Performance or Review, `M` previews the cost and `y` sends |
| [Stress-Test and Habit Coach](agent.md#5-pre-trade-stress-test--habit-coach) | `M` in ticket Review or `H` in Paper → 5 Review opens free facts. Inspect inputs with `d`. When offered, `y` sends and `n` skips |

Lesson Model Review is disabled in these releases. Reading lessons is free.
If a review is cut off, enlarge the terminal before confirming. Pasting or
resizing can leave a typed confirmation in place. Use `Esc` to cancel the
preview and reopen it if unsure.

### Sessions and runs

One confirmation can authorize multiple paid calls.

| Feature | What you authorize |
|---|---|
| [Auto paper](agent.md#2-auto-paper) | At Start, type `send` and press `Enter` to authorize up to one call per stock per trading day and eligible paper actions within session limits |
| [Agent practice](lab.md) | Review the cap and provider terms. Press `y` to create the session, then `R` in the runner to begin decisions |
| [Daily update](agent.md#7-experimental-daily-update) | Type `send` and press `Enter` for a paid run. A timed-out or disconnected request can be retried once within budget before the deadline |

Check **Agent → Model log** for requests saved in `agent-audit.db`.
Experimental daily runs use the spend record named in the review.
External [MCP chat](mcp.md) uses the host's plan and logs.

### Model setup

To turn model features on, set `OPENAI_API_KEY` in your shell or in a `.env`
file in the folder you start `vnt` from. Never put the key in a command argument
or in a file you share. Without a key the model features say they are
unavailable and everything else works.

`VNT_OPENAI_MODEL` chooses the model. Find → Describe and model decisions
in the approval workspace run only with the model they were tested with.
With any other model selected they refuse and say so; they never switch
models on their own.

The [local MCP connection](mcp.md) uses the chat host's model and usage
plan. Requested quotes, paper holdings, notes and decisions can enter the
host's conversation and reach its model provider. Pending chat order and
research-decision requests appear in the top-bar `N needs you` count (and
optional `:notify` alerts) without stealing focus; pressing `e` on a queued
order request declines the chat request and copies its terms into an editable
local draft before anything can be submitted.

## Reporting a problem

Records → About links the issues page and saves a report (`x`) with the
version, terminal size and Health results, and no account data. Remove
anything private before you post.
