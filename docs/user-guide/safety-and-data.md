# Safety and your data

[User guide](README.md) · [AI approval screens](ai-consent.md)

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

For the current version, [read the approval screens](ai-consent.md) and [check the spending limits](#check-spending-limits-before-sending).

### Shortcuts that can send immediately

In **RC9 and RC10**, these actions can start a paid request without a
separate cost prompt. Closing a screen after sending can still incur a charge.

| Paid action | Free alternative |
|---|---|
| `M` on Stock → Summary or Technicals, or `:agent explain` | Press `e` on either Stock tab for the local score |
| `e` in experimental Agent Portfolios with stock analysis loaded | Open Stock → Technicals and use `e` there for free |
| `e` on a matched [`:scan` row](find.md#scan-and-explain-a-match) | Inspect Scan Results directly, or read saved answers with `:agent history scans`. In Find → Results, `e` is free |
| `M` in [Agent Decisions](agent.md#inspect-a-pending-decision) | Press `g` for a Go decision. Any proposed order still needs your approval |

## Free evidence and paid requests

In the current version, `e` is free in Find → Results, on a matched `:scan` row and on Stock → Summary or Technicals. On a scan match, compare the signals that fired with the selected filters and check how many stocks were evaluated.

### Check spending limits before sending

Before generating an answer, the app reserves part of your local budget.
The table shows the most it can reserve per call.

| Model | Stock or Scan Explain, coaching or research brief | Agent Practice decision |
| --- | ---: | ---: |
| GPT-6.1 or 6.2 Sol | $0.06 | $0.08 |
| GPT-6.2 or 6.3 Astra | $0.24 | $0.32 |

For these Sol models, explanations and coaching previously had a $0.05
ceiling. The research brief ceiling is unchanged. Astra 6.3 is optional.
Find Describe and Agent Decisions still require GPT-6.1 Sol for model calls.

**Optional daily limit.** For example, set `VNT_AI_DAILY_LIMIT_USD=1.50`
before starting the app to allow up to $1.50 of generation spending per
day. Use the same setting for every launch, including CLI research
briefs. Use up to six decimal places. Set `0` to block covered calls, or
leave it unset to keep only the existing safeguards. Restart after changes.

Calls sharing the same `agent-audit.db` share the daily total. A reservation
counts on the day it starts, even across restarts. Known usage replaces the
reserved amount. If usage is unknown after dispatch, the full reservation
counts. A new day starts at midnight in Vietnam. For example, with $0.05
left, a request that needs a $0.06 reservation cannot generate an answer,
even if you previously approved the workflow for this session.

Practice, Forward and stress runs have separate budgets. Remote counting
fees are outside the generation limit. Provider prices and charges can
differ from the app’s local estimates.

### First request and repeat shortcuts

**Ask every time** is the default. Older Find approvals do not carry over.
Check the provider, model and shared data, even if no estimate appears.
Remote token counting can send data to the provider before generation and
may have an unknown fee. With **Ask every time**, press `y` to send once
or `Esc` to cancel.

If offered, use `←` or `→` to select **This session** for one workflow.
Only `y` (**send & remember**) confirms it. **When the paid reminder is
visible, the repeat actions below can send immediately and incur charges.**

| Workflow | Open the first review | Paid shortcut with session approval |
| --- | --- | --- |
| Find Describe | Enter your request in Describe and press `Enter` | Press `Enter` in Describe or submit an exact typed `:find REQUEST`. Suggestions and clipped requests still need review |
| Stock Explain | Press `M` on Stock → Summary or Technicals | Press `M` on Technicals. Summary still opens review |
| Scan Explain | On a matched `:scan` row, press `e` for the free explanation, then `M` | Press `M` inside the local explanation |
| Trade Coach | Press `M` on a closed trade in Paper → Performance or Review | Press `M` in an open Trade Review for the same paper account. The trade list still opens review |

Quitting ends session approval. Changes to the model or approved terms
require a fresh review. Unknown counting fees, unavailable approval status
or a reminder that cannot fit on screen also require review. Session approval
never authorizes paper orders, other workflows or scheduled runs.

**To restore review**, open `:agent cost`, select a workflow with `←` or `→`
and press `Enter`. Press `R` to reset all four, or use `:find off` for Find
alone. If saving a reset fails, shortcuts stop in this session but other
sessions may still send. Press `R` to retry the full reset. Requests already
sent may still cost money.

### Other paid requests

| Workflow | Review first | Authorize a paid request |
| --- | --- | --- |
| Agent Decisions | Press `M` to review the model and shared data | `y` allows one call if needed. Approve any proposed paper order separately |
| Daily briefing | Press `a` or enter `:brief agent`. Check for notes and a portfolio summary | Type `send` and press `Enter` |
| Stress-test or Habit Coach | Press `M` in Paper Order Review or `H` in Paper → Review for free facts. Inspect inputs with `d` | With the full preview visible, `y` sends once and `n` skips |
| Ask Again | Press `M` on a saved stock answer and compare the latest inputs | Type `send` and press `Enter`. The original stays saved |

With analysis loaded, `:agent explain` and `e` in experimental Agent Portfolios open the Stock review. Lesson Model Review is disabled. Reading saved stock and scan answers is free. Press `u` on a saved row or answer to rate it locally, then `Enter` to save or `Esc` to cancel.

## Sessions and retries

Simulated trades can involve real AI charges. One confirmation can cover multiple requests.

- **Auto paper with a model** — Check automatic order permissions and request limits. Type `send` and press `Enter` to start.
- **Agent Practice with a model** — Read to the end of the preview. Press `y` to create the session, then `R` in the runner to start decisions.
- **Daily Run** — In experimental Agent Portfolios (`vnt tui --experiment`), press `U` on a writable dashboard. Check the session range, deadline and spend record. Scroll to the end of the paid review, type `send` and press `Enter`. Each eligible session can make a request. A timeout or lost connection can trigger one retry before the deadline if the budget allows. **Both attempts can count toward spend.** Press `d` on the dashboard for spending details. Manage → Recover reads the record offline. A later paid run can still send a pending retry.

### Scheduled Forward runs (experimental)

Run `vnt forward authorize --help` for the separate approval process for
a matched Sol v2/v3 pair. Preview the pair with the original shared spend
file. Check the provider, shared data, spending limit and dates (up to five
trading sessions). Include `--retry` in both preview and approval only if
you accept one paid retry per decision after a timeout or connection failure.
Confirm the exact preview with `--approve DIGEST`. Approval replaces the
previous grant for that spend file and does not install a job.

**To stop future scheduled requests**, run
`vnt forward authorize --spend FILE --withdraw` with the original spend
file, even from another terminal during a run. This also blocks a pending
retry or second portfolio request. It cannot recall requests already sent
or stop manual commands. Disable installed jobs separately.

**During recovery**, keep jobs disabled. Keep `.forward-permit` and
`.forward-epoch` beside the spend database. Never restore them from backup.
Restoring both together can revive a withdrawn approval. If either file is
lost or restored, withdraw first, then preview and approve the pair again
before resuming.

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
