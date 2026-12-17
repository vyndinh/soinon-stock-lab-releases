# Records · Files and account history

[User guide](README.md) · [Glossary](stock-terms.md) · [Safety and permissions](safety-and-data.md)

## Manage local files

Press `F3` then `8` for Records. A backup helps you recover your data. An export is a file for reading or sharing and cannot replace a backup. Check Health for warnings and use `b` for a backup. Follow the [upgrade procedure](upgrades/README.md) to verify a backup before migrating.

**Start with the question you have.** Use Yours to inspect holdings, dividends and costs. Use backup to protect those records and Health to investigate missing data. Here all three holdings lack prices. An unavailable total tells you to check prices before interpreting the account value.

![Records destinations and backup shortcut](images/records/records-home.png)

**Read the two warnings independently.** The feeds responded and both followed stocks have daily prices. You still have no backup, so use `b` to create one. HPG is paused and will wait. Check whether you intended that before resuming. VCB is active but has completed zero checkpoints so far.

![Local health checks and backup controls](images/records/records-health.png)

In Exports, select a file and press `Enter` to inspect it. Review even a sharing copy before sending it to anyone. To change the terminal theme, choose a theme and press `Enter` to apply it.

**Look for the sharing filename.** Both rows are FPT reviews. The file ending in `-sharing.html` hides amounts, words and the account. Use `o` to locate the file and inspect what remains visible, including the symbol and dates. `c` copies its path. `D` removes the selected file, leaving the other copy separate.

![Original trade review export and a sharing copy](images/records/records-exports.png)

**Read the preview before applying.** Light controls the background. Vietnam board changes how prices are marked. HPG at 27.85 is unchanged, GEX is at its ceiling and VIX is at its floor. The selection arrow indicates what you’re previewing. The dots mark saved choices. `Enter` applies the preview and `Esc` keeps the old choices.

![Theme selection and apply shortcut](images/records/records-theme.png)

## 2. Real holdings (`:portfolio real`)

**Purpose:** Private read-only ledger organized across three tabs (`←`/`→`):
1. **`Holdings & Plans`:** Reconciles holdings from imported snapshots and logged fills (`f` logs manual BUY/SELL fills; `s` sets planned stop-loss and target), showing `STOCK`, `QTY`, `COST`, `LAST`, `VALUE ₫`, `WEIGHT`, `P&L ₫`, `%`, `GRADE`, and `COMING UP` — plus bottom panels (**`WHAT THE APP KNOWS`** and **`ELSEWHERE IN THE APP`** linking Daily briefing, Paper account, Agent, and Alerts).
2. **`Closed Trips`:** Isolated FIFO round-trip ledger reporting win rate, median (middle) win/loss `R`, `OPEN -> CLOSE`, `NET P&L ₫`, `REAL R`, fees, `0.10%` sell tax, and **`REASON AT ENTRY`** (`x` exports CSV/JSON).
3. **`Real Reasons`:** Saved entry reasons with `Enter` expand and offline `r` re-reads.

**Rebuild the FPT row.** At 82,000 ₫ each, 300 shares cost 24,600,000 ₫. The saved close of 88,500 ₫ puts them at 26,550,000 ₫, about 63% of the 42,150,000 ₫ shown. The difference is a 1,950,000 ₫ unrealized gain. Check the date and quantity against your statement. Import #1 records the source of the data. A missing close can leave the valuation incomplete.

![Records Real holdings table showing Holdings and Plans tab, cost, saved value, weight, P&L, grade, and upcoming events](images/records-real-holdings.png)

**Why does HPG lack an R value?** The 500 shares closed on 13 October for a net loss of 554,750 ₫. Without a recorded initial risk, that loss can’t be expressed in risk units. FPT’s +1.90R means 1.9 times its planned risk. A percentage return would instead divide the gain by the amount invested.

![Records Real holdings Closed Trips tab reconciling FIFO round-trip net P&L, commissions, and 0.10% sell tax](images/records-real-closed.png)

### Worked Real Holdings examples: CSV import, FIFO lots, closed accounting (`HPG`) & `Real Reasons`
- **Tiny importable `Standard` holdings CSV (`symbol,quantity,avg_cost_vnd,currency,valuation_at,provenance`):**
  ```csv
  symbol,quantity,avg_cost_vnd,currency,valuation_at,provenance
  FPT,300,82000,VND,2026-10-18,broker_statement
  SSI,500,29500,VND,2026-10-18,broker_statement
  ```
- **FIFO round-trip walkthrough (`BUY → partial SELL → final SELL`):** Suppose you buy **`1,000 FPT @ 84,200 ₫`** on `01 Oct`, log a partial sell of **`400 FPT @ 89,100 ₫`** (`400` earliest shares close cleanly, leaving `600 FPT` at `84,200 ₫` cost basis), then sell the final **`600 FPT`** later to complete the closed trip in **`Closed Trips`**.
- **Closed-trade accounting & why `REAL R` can be `n/a` (`#R002 HPG` above):** Selling **`500 HPG`** (`28.00 → 27.00`) reconciles dollar-for-dollar in selectable text as: **`-500,000 ₫` gross − `41,250 ₫` commissions − `13,500 ₫` sell tax (`0.10%`) = `-554,750 ₫` net (`-4.0%`)**. **`REAL R`** reads **`n/a`** because no initial entry stop (`planned_stop_vnd`) was logged on the HPG buy, whereas `#R001 FPT` displays **`+1.90R`** because a planned stop was saved.
- **Concrete `Real Reasons` example:** Logging `"A level you named · Breakout above 84k"` when adding `1,000 FPT` (stop `81.50`) saves strictly in `Real Reasons` (`real_reasons`) and checks saved daily closes `5` and `20` sessions later on `r` without touching Paper's `Your reasons` statistics.

### Safe CSV import with broker presets (`Tab`), reconciliation warnings & snapshot rollback
- **What to do:** Press `i` on **Real holdings**, then press **`Tab`** or **`↑`/`↓`** on the file path step to select a broker format (**`Auto`**, **`VPS`**, **`SSI`**, **`TCBS`**, **`VNDirect`**, or **`Standard`**, matching CLI `--preset`) for holdings snapshots or fill CSVs.
- **Why it helps:** `vnt` previews every row *before* writing (`+` new, `*` updated, `!` needs fix like fractional shares), lets you pick *Add and update* vs *Replace*, and takes an automatic **snapshot** beforehand so you can restore anytime.
- **How conflict detection protects your ledger (`records-real-reconcile-conflict`):** If a broker statement snapshot disagrees with partial earlier fills (for example preserving snapshot `200 SSI @ 30,000 ₫` over older `26,000 ₫` fills, or marking unpriced holdings as `N/A`), `vnt` displays exact warning banners up top instead of silently overwriting data or inventing values:

![Real holdings CSV import preview flagging invalid rows and showing safe snapshot guarantee](images/records-real-import.png)

![Real holdings conflict banner preserving broker snapshot quantities and cost basis over mismatched partial fills](images/records-real-reconcile-conflict.png)

---

## 3. Dividends & Annual Fees & Tax

- **Dividends:** Track upcoming cash dividends (net of Vietnam's `5%` dividend cash tax) and bonus share issues across both paper and real holdings, and catch unexplained ex-date price drops cleanly *(Paper accounts credit dividends automatically on the ex-date; Real holdings display estimated payouts)*:

**Follow HDB through the three lists.** The 17 November ex-date is the eligibility boundary. Payment can come later. If all 1,000 real shares qualify at 1,000 ₫ each, gross cash is 1 million ₫. With an illustrative 50,000 ₫ deduction the receipt would be 950,000 ₫. Check the actual credit before counting it as received. Keep the 3,500 paper shares separate.

![Records Dividends screen showing upcoming ex-dates, cash/share entitlements, and items to review](images/records-dividends.png)

- **Annual fees & tax (`:fees` or `:tax`):** Separately totals your **Real** and **Paper** commissions, `0.10%` sell tax, `5%` dividend withholding (distinguishing local estimates from delivered payouts), `Buys / Sells`, and `Subtotal paid` per year—Real and Paper ledgers are never combined into one number (`←`/`→` year, `r` refresh, `x` export):

**Reconcile one year and one ledger.** For 2026 the real records show 67,500 ₫ commission, 45,000 ₫ sell tax and an estimated 25,000 ₫ dividend deduction. Together they make 137,500 ₫. Check the estimate against your statement. The 302,500 ₫ below belongs to the simulation.

![Records Annual Fees and Tax view separating Real broker costs and Paper account costs by year](images/records-fees-tax.png)

  - *Interpretation warning:* Notice **`5% div withholding: 25,000 ₫ (est. local)`** inside Real's `137,500 ₫` subtotal above. That **`(est. local)`** amount is a local mathematical estimate computed from logged/known corporate events — **it is not proof** of what your broker actually withheld or remitted to the Vietnamese tax authority. Use official broker statements for real tax filing.

---

## 4. Backup

**Purpose:** Write a verified, non-destructive copy of your SQLite file (`watchlists, alerts, paper accounts, journal, decisions, replays, backtests, real holdings`) while `vnt` stays open (`~/vnt/backups/`), and schedule friendly 7-day or 30-day reminders:

![Records Backup screen showing backup path, verify check, and 7-day/30-day reminder schedule](images/records-backup.png)

The backup excludes `agent-audit.db` (Model log), experimental ledgers, spend records, pending MCP requests, exports and debug logs. See [what a backup includes](safety-and-data.md#what-a-sqlite-backup-includes-vs-excludes).

---

## 5. Exports & Standalone HTML pages

**Purpose:** Export individual views or your entire year/account bundle as portable **CSV**, **JSON**, or **single-file offline HTML pages** under `~/vnt-exports` (readable comfortably at both wide 120-column and compact 80-column terminals, showing each file's source and sharing status when selected):

### Saving a `Page (HTML)` report & creating a redacted `Sharing copy` (`s`)
Choose **Page (HTML)** in a **Trade review**, finished **Replay**, **Backtest** or **Your reasons** report to save a self-contained file. It works offline without JavaScript. The preview estimates the file size for that report.

![Trade review HTML export before the sharing preset, with amounts and words visible and the account name hidden](images/records-export-html.png)

This FPT example includes attached Research. Only the account name is hidden. Press `s` **before saving** to hide amounts, your own words and the account name. Check all three settings, then press `Enter`. **Public prices, symbols, order numbers and dates remain visible**, along with percentages and R values where available. Review the file before sharing it. The HTML privacy settings do not apply to CSV or JSON.

- **Frozen Research & exact trade notation:** On **Trade review** HTML exports, any order with attached Research embeds the exact decision revision saved with that order (`Order #0005 · Review plan · v1` — later edits to `v2` never rewrite the trade report), keeping `#0005` order numbers and Vietnam-time fill timestamps down to the second:

![Standalone exported Trade review HTML page rendered in a browser showing frozen Research v1, Your Plan, What Happened, and inline SVG price chart](images/records-export-trade-review-page.png)

- **Finding the sharing copy** — The suggested filename ends in `-sharing.html`. If the file already exists, the app adds a number instead of overwriting it. Select the sharing copy in **Records → Exports** and press `Enter` to open it.
- **Research privacy** — Hiding your own words also hides written Research notes and the names of searches and scopes. The report still identifies the saved decision revision.

---

## 6. Health, Sectors, Theme & About

### Warning & status recovery (`Message → Meaning → Limitation → Next step`)

| Message / Warning | Meaning | What it cannot prove / Limitation | Next step (what resolves it) |
|---|---|---|---|
| **`saved close unverified`** *(Stock → Your levels)* | An older personal level was saved without storing the close from that date. | Causal `±1%` level-touch counts cannot be verified against pre-edit vs post-edit bars. | Delete and re-save the level on a chart backed by complete daily bars *(refreshing bars alone won't backfill a missing level baseline)*. |
| **`price basis changed`** / **unresolved price rewrite** *(Stock / Studies / Levels)* | A later history fetch returned different historical closes (e.g., corporate adjustment) than earlier rows or notes stored. | Stops comparisons silently so unadjusted and adjusted prices never mix accidentally. | Inspect corporate events (`Records → Dividends` / `Coming up`), then use **History library (`Ctrl+L` → `f` → `y`)** or **Daily briefing (`:brief` → `f`)** to refresh the **full** date window cleanly. |
| **`unavailable` history** / **`20d traded value unavailable`** *(Find / Summary / Pool)* | Too few completed daily bars or missing session receipts in SQLite. | Cannot honestly evaluate indicators, liquidity filters, or backtests on missing days. | Run **Daily briefing (`:brief` → `f`)** for `400` calendar days of stocks + `VN-Index`, or **History library (`Ctrl+L`)** for multi-year windows. |
| **Stale quote (`> 60s`)** *(Paper `2 Review`)* | Live feed quote age exceeded `60 seconds` (or network dropped). | Immediate Market / IOC / FOK / limit fills refuse rather than matching stale prices. | Wait for live poll or check `Records → Health` (`PUBLIC FEEDS`) and internet connection before pressing `r` refresh checks. |
| **Provisional exchange calendar year** *(Health / Settlement)* | Future exchange holidays for that year are estimated because official holiday schedules aren't published yet. | `T+2 13:00` settlement dates in that future year could shift if new public holidays are announced. | Safe for current trading; update `vnt` once official future exchange holiday calendars ship. |

- **Sectors:** Shows tagged stock counts (`vnt sectors import` loads bundled tags or your CSV) driving **Market → Sector heat map** and **Paper** sector caps:

**What does 37.2% measure?** Eighteen stocks are classified as banks, but only HDB and ACB appear under Yours. Their weight uses the full account including cash. The three invested sectors total 71%, with 29% cash. A watchlist stock missing a sector need not be held. Check any unclassified holdings before treating named sectors as complete.

![Records Sectors page showing tagged stock count and missing sector alerts](images/records-sectors.png)

- **Theme:** Switch between **Light**, **Dark**, or **Auto-detect** terminal background and choose **Standard**, **Vietnam board** (ceiling purple / floor cyan / reference amber), or **Colour-blind safe** palettes:

- **About** — Under **Your data**, check what stays on this computer and what comes from public feeds. Some [model shortcuts](ai-consent.md#know-when-m-can-charge-you) can send immediately. For example, an authorized Auto paper session can make scheduled calls within its limits. Press `m` to inspect requests and costs in **Model log** or `d` to open the data folder.
- **Documents and help** — Select Terms, Third-party notices, Support or Security and press `Enter` to read it. Press `x` to save a bug report with version, terminal size and Health information. It excludes account data.

**Trace the data before sharing.** Holdings and notes live on this computer. Public feeds supply prices and news. An authorized model request can send the data described in its prompt. Before sending a diagnostic report to someone else, read the generated text and check for private paths, symbols and account details.

![Records About screen summarizing local data boundaries, legal documents, and bug-report export](images/records-about.png)

---

## How to open and use Records (Controls)

Open **Records** via `F3` → `8` or `:records` (`↑` `↓` and `Enter` open rows; `b` backs up immediately).

- **Real holdings (`:portfolio real`):** `←` `→` switch tabs (`Holdings & Plans`, `Closed Trips`, `Real Reasons`) · `Enter` open stock (or expand reason) · `i` CSV import (remains visible in wide `120×32` footers even once rows exist; `Tab`/`↑`/`↓` presets, `e` fix invalid row, `A` confirm save) · `f` log manual BUY/SELL fill · `s` edit planned stop & target · `e` edit · `D` remove · `p` refresh prices · `n` new alert · `b` include in Daily briefing · `r` offline reason re-reads · `h` restore snapshot · `x` export holdings, `Closed Trips`, receipt, or snapshot.
- **Dividends & Fees & tax (`:fees` / `:tax`):** `n` add dividend · `e` edit · `f` fetch VSDC notices · `r` received this year / refresh · `←` `→` switch year on Fees & tax · `x` export.
- **Backup & Restore:** `Enter` back up now · `p` pick folder · `←` `→` reminder schedule · `v` verify backup file. To restore, close `vnt` and run in a terminal:
  ```text
  vnt backup verify FILE
  vnt backup restore FILE NEW.db
  vnt --db NEW.db
  ```
- **Exports, Health, Sectors, Theme, About:** `o` open folder · `c` copy path · `D` review removal, then `Enter` delete from disk or `Esc` keep · `r` re-check Health · `d` open data folder · `x` export bug report.
