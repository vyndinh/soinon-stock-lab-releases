# Command line

> **Archive · RC9 and RC10.** [Open the current guide](../../README.md). Some [older shortcuts](../../safety-and-data.md#shortcuts-that-can-send-immediately) can incur charges without confirmation.


The primary way to use Soinon Stock Lab is the full-screen terminal interface (`vnt` or `vnt tui`). Alongside it, `vnt` provides fast CLI subcommands for **morning automation, scripting, health checks, database recovery, and MCP hosting**.

Every command accepts `--db PATH` to target a custom SQLite database and `--help` to inspect exact flags.

> **Database ownership rule:** While `vnt tui` is open, it holds the write lock on your SQLite database. Commands that need write access to that file (`watch add`, `paper buy`, `backup create`, `sectors import`) stop safely with `"database is already open"` instead of risking corruption. **Read commands** (`quote`, `paper positions`, `journal ls`, `watch ls`, `alert ls`, `brief`, and `vnt mcp serve`) work concurrently beside an open TUI. Close the TUI first before running write or restore commands.

---

## 1. Everyday worked CLI workflows

### Morning check & offline briefing script (`5 seconds`)
Check database/feed health, pull fresh daily bars into SQLite, print quotes as JSON, and output a briefing without opening the full-screen TUI:

```sh
vnt doctor
vnt brief --refresh --account DEMO_01
vnt quote FPT,VCB,GEX --json
```

**Expected `vnt doctor` output (healthy vs feed/calendar failure):**
```text
🩺 VN Terminal Doctor

  Go runtime:    OK
  Calendar:      OK — exchange calendar ready
  SQLite:        OK  (watchlist: 10 in default, 2 groups, 12 distinct, cached quotes: 12, symbol master: 12)
  VPS quote:     OK — 42ms
  Entrade bars:  OK — 65ms

All checks passed.
```
If offline or a calendar year is missing, the failing check prints `ERROR — ...` and exits nonzero (`Some checks failed.`). *(Append `--mark-reviewed` to `vnt brief` once you finish reviewing to save today's baseline for tomorrow.)*

### Safe SQLite backup & non-destructive restore
Close the full-screen app before using `vnt backup create`, or use [Records → Backup](records.md#4-backup) inside the running app. Verify the snapshot and restore to a **new** file. The original stays untouched.

**macOS / Linux (`bash` / `zsh`):**
```sh
vnt backup create ~/vnt-backup-2026-11.db
vnt backup verify ~/vnt-backup-2026-11.db
# Close any running `vnt tui` window first:
vnt backup restore ~/vnt-backup-2026-11.db ~/vnt-restored.db
vnt --db ~/vnt-restored.db doctor
```

**Windows (`PowerShell`):**
```powershell
.\vnt.exe backup create "$HOME\vnt-backup-2026-11.db"
.\vnt.exe backup verify "$HOME\vnt-backup-2026-11.db"
.\vnt.exe backup restore "$HOME\vnt-backup-2026-11.db" "$HOME\vnt-restored.db"
.\vnt.exe --db "$HOME\vnt-restored.db" doctor
```

**Example from RC9.** `create` prints `backup created` and `verify` prints `backup verified`. Your path, time and version can differ.
```text
backup created: /Users/you/vnt-backup-2026-11.db
timestamp: 2026-11-16T08:30:00Z
app: v0.2.0-rc.9
schema: v79
```
If the destination file already exists (`backup destination already exists`) or the database is locked by a running `vnt tui` session, `vnt` stops cleanly without overwriting anything.

**Shell environment syntax (`--debug`):** Use `VNT_DEBUG=1 vnt doctor` on macOS/Linux vs `$env:VNT_DEBUG="1"; .\vnt.exe doctor` in Windows PowerShell.

### Scanning & exporting backtest history
Run rules or custom scans straight from shell pipelines:

```sh
vnt backtest FPT ma-cross --from 2024-11-01 --to 2026-11-01
vnt backtest history
vnt scan --help
```

*(Note on `vnt score FPT`: CLI scoring computes the 7 technical factors purely from daily bars, setting foreign flow to `0`, so its letter grade can differ slightly from the live TUI when recent foreign flow is active.)*

---

## 2. Full command reference

### Checks and recovery

| Command | Does |
|---|---|
| `vnt version` | Print the installed version |
| `vnt doctor` | Check SQLite health and public market feeds (same checks as **Records → Health**) |
| `vnt backup create FILE` | Save a verified snapshot copy of your SQLite file |
| `vnt backup verify FILE` | Integrity-check a backup file without modifying anything |
| `vnt backup restore FILE NEW.db` | Restore into `NEW.db` cleanly (original files stay untouched) |
| `vnt legal` | Show paths to terms, notices, support, and security docs |
| `vnt --debug` | Enable structured JSON debug logging (`VNT_DEBUG=1`) |

### Market data

| Command | Does |
|---|---|
| `vnt quote FPT,VCB` | Latest quotes (`--json` or `--csv` for scripts) |
| `vnt history FPT --days 30` | Fetch/display daily bars from Entrade |
| `vnt news FPT` | News headlines matched to stock symbols |
| `vnt news rescore` | Recompute saved news relevance locally (no network) |
| `vnt watch add FPT` / `rm` / `ls` | Add, remove, or list watchlist symbols |
| `vnt sectors import` | Load bundled sector classifications (or `--file` custom CSV) |

### Research & MCP

| Command | Does |
|---|---|
| `vnt score FPT` | 7-factor score from saved daily bars (foreign flow = `0` on CLI) |
| `vnt scan` | Scan stock codes, files, or watchlist groups with filters and export |
| `vnt brief` | Print daily briefing (`--refresh`, `--account`, `--json`, `--mark-reviewed`) |
| `vnt brief --agent` | Show saved research brief (`--provider-consent` + typed confirmation for new model calls) |
| `vnt mcp setup [--account ACCOUNT]` | Check local readiness and print host-registration snippets; does not register the host or enable order requests |
| `vnt mcp doctor [--account ACCOUNT]` | Check read-only DB compatibility, owner-only inbox permissions and account access; missing-inbox WARN / order-requests OFF can be normal |
| `vnt mcp serve` | Launch local STDIO MCP server for [Codex, Claude Code, Desktop & Cursor](mcp.md) |
| `vnt alert ls` | List alerts & trigger history (`ack`, `rearm`, `rm`, `export`) |

### Testing on past prices (`Lab`)

| Command | Does |
|---|---|
| `vnt backtest FPT ma-cross` | Run & save one rule (`ma-cross`, `bb-reversion`, `breakout`, `rsi-reversal`; `--from`, `--to`) |
| `vnt backtest portfolio [strategy]` | Shared-cash multi-stock pool backtest from saved bars (`--universe VN30\|watchlist`, `--cash`, `--slots`, `--from`, `--to`, `--no-t2-cash`, `--json`, `--csv`) |
| `vnt backtest history` | List saved backtest runs |
| `vnt replay …` | Manage daily replays (`step`, `action`, `run`, `report`, `list`, plus `replay practice`) |

### Paper trading & records

| Command | Does |
|---|---|
| `vnt paper account …` | Create, list (`ls`), inspect, or reset paper accounts |
| `vnt paper buy SYMBOL QTY` / `sell SYMBOL QTY` | Submit simulated orders. The default is `MKT` at the latest cached quote; use `--type LMT --price VND` for a limit order. Add `--account ACCOUNT` when working outside the documented default. The same Go checks and guards apply as in the TUI. |
| `vnt paper cancel` | Cancel a waiting paper order |
| `vnt paper orders` / `positions` / `cash` | Inspect open orders, settled vs settling shares, and cash |
| `vnt paper trades` / `review` / `performance` | Inspect closed round-trips and portfolio performance |
| `vnt paper valuation capture ACCOUNT` | Save a current equity snapshot and recent cached marks. This does not create a historical series by itself. |
| `vnt journal …` | Add and list journal notes |
| `vnt portfolio real …` | Manage read-only real holdings records |
| `vnt dividends …` | Read corporate-action notices |

---

## 3. Experimental daily forward portfolios (`vnt forward`)

In addition to **Auto paper**, `vnt` includes an experimental **`forward`** ledger workflow for comparing how three books behave side-by-side one real trading session at a time over saved daily-bar fills:
1. **The Model book** (paid AI decisions when configured)
2. **The Go-rule benchmark** (deterministic free rule baseline)
3. **Equal-weight Buy-and-Hold**

It runs from dedicated ledger files (often under `~/vnt-ledgers/`):
- `vnt forward init --ledger FILE --name NAME --first-session YYYY-MM-DD` creates an isolated forward portfolio ledger. `--name` and `--first-session` are required. Comparison arms such as `--experiment v2` also require `--run RUN_ID`.
- `vnt forward run --ledger FILE --no-model` commits finished sessions using the Go-rule benchmark, skips model recovery and records the model step as missed.
- `vnt forward run --ledger FILE --model openai --provider-consent` authorizes a paid model decision per eligible session, including the possible retry below. Use `--spend FILE` to specify the spend record. Without either model flag, the model book remains pending until the 08:45 ICT deadline.
- `vnt forward recover --ledger FILE --spend SPEND_FILE` reuses an interrupted frozen request without another provider call or a new session commit. A recovered answer after 08:45 is retained without creating orders.
- `vnt forward status`, `vnt forward report`, and `vnt forward dashboard` inspect comparisons and claims.
- `vnt forward schedule --ledger FILE` prints a scheduler entry. You install it separately. Adding `--model openai` includes `--provider-consent` in the scheduled commands, so installed jobs can spend without another prompt.
- Pass **`vnt tui --experiment`** to unlock option **`6`** on **Agent Home** and view those daily forward books inside the terminal UI.

**A retry can cost extra.** Before the decision deadline, a timeout or connection failure can trigger one more attempt using the same frozen inputs if budget allows. Both attempts can count toward spend. Recovery itself is offline. The next paid run can still make a pending retry.

*(Results from `vnt forward` use simulated daily-bar fills for longitudinal research and never constitute investment advice.)*

---

## 4. Environment & startup flags

| Setting | Default | Does |
|---|---|---|
| `--db PATH` | OS application-data folder | Target a specific SQLite file |
| `--board` | off | Launch straight into **Market** board instead of **Today** |
| `--notify` / `VNT_NOTIFY` | `off` | Local alerts (`off`, `bell`, `desktop`) when price alerts fire or MCP order requests arrive (max 1 per 30s) |
| `--experiment` | off | Show experimental forward daily portfolios on **Agent Home** |
| `VNT_POLL_INTERVAL` | `1s` | Live quote polling interval during open sessions |

Model keys (`OPENAI_API_KEY`, `VNT_OPENAI_MODEL`) are documented in [Safety and your data](safety-and-data.md#model-features).
