# Safety and your data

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

| Stays on this computer | Comes from the internet | Goes out only if you agree |
|---|---|---|
| Watchlists, paper accounts, orders, journal and notes, real holdings, decisions, replays, backtests | Prices (VPS), daily bars (Entrade), trades (KBS), news (CafeF RSS), corporate actions; no account or key | A model request, with your consent or inside a session you authorised |

All of it is in one SQLite file in your application-data folder, or the file
you name with `--db`. Records → Backup saves a checked copy.

### What a SQLite backup includes vs excludes

| Item / artifact | Included in `Records → Backup` / `vnt backup create`? | Notes |
|---|---|---|
| **Main SQLite database** *(watchlists, alerts, saved daily bars, Paper accounts/orders/fills/journal, Real holdings/trips/reasons, Research decisions, Backtests, Replays, Chart studies, Model log metadata)* | **Yes** | Consistent fsynced snapshot verified against schema & integrity checks. |
| **Pending MCP queue (`.mcp-inbox`)** | **No** | Ephemeral `5`-minute JSON requests waiting outside SQLite until confirmed (`submitted`/`confirmed` actions saved in DB are kept). |
| **Debug logs (`--debug` / `VNT_DEBUG=1`)** | **No** | Temporary diagnostic logs stay outside the database file. |
| **HTML/CSV/JSON exports (`~/vnt-exports`) & `vnt forward` experimental ledgers** | **No** | Separate standalone files; copy or back up those folders separately if needed. |

**Upgrading safely between releases:** Before installing a newer `vnt` binary,
close all `vnt` windows, disconnect any local MCP chat hosts, and save a
verified backup (`vnt backup create pre-upgrade.db` followed by
`vnt backup verify pre-upgrade.db`). Launch `vnt tui` once after upgrading
before reconnecting `vnt mcp serve`: on its first write-capable open, `vnt`
automatically writes a timestamped `data.db.pre-migrate-...bak` copy beside
your database before migrating the schema (older binaries cannot open a newer
schema in place).

Data from public feeds can be late, missing or wrong. Pages say how old
their data is and name gaps instead of filling them in.

## Model features

Market data, charts, Find ideas and Pick signals, backtests, Replay,
guided practice, paper trading and the Go-rule agent need **no key and
cost nothing**. These optional features call a language model and are
**paid per request**:

| Feature | Where |
|---|---|
| Explain a stock's score | `M` on Stock → Summary or Technicals, or `:agent explain` |
| Explain a scan match | `e` on a matched row in [`:scan`](find.md#scan-and-explain-a-match) |
| Describe a screen in words | Find → Describe, or `:find` followed by your request |
| Research brief | `a` in the daily briefing, `:brief agent` |
| Pre-trade stress-test | `M` on Paper ticket `2 Review` (`$0` Go yardsticks first; model tensions opt-in; never blocks Place) |
| Habit coach | `H` on Paper → `5 Review` (`$0` Go cohort facts & drills first; model unlocks at `>= 10` trips or `>= 15` study calls) |
| Trade coach | `M` on a closed trade under Paper → Performance or Review |
| Model decisions | Agent: Auto paper or approvals with the model; agent practice |

**Stock and scan explanations can start without a separate cost prompt.** The same applies to uppercase `M` in [manual Agent review](agent.md#3-decisions-needs-you). A model request there does not approve an order. For free local evidence, press `e` on Stock → Summary or Technicals, or on Find → Results. To read saved explanations, use `:agent history` for the selected stock or `:agent history scans` for scans.

Some workflows require the typed word `send`. Auto paper uses the session permission you give at Start. A cancelled request may still incur a charge.

News and notes included in a request are sent as quoted data. Agent → Model
log lists these built-in model requests with their costs. External MCP chat
usage is billed and recorded by its host/provider instead; see the
[MCP permissions and data guide](mcp.md).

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
