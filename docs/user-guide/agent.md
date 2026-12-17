# Agent · Decisions and Auto paper

[User guide](README.md) · [Glossary](stock-terms.md)

## Inspect a pending decision

An Agent proposal is a suggested paper action. An active Auto paper session can act within its limits. If you only want to learn the screens, leave setup without starting a session.

Press `F3` then `7` for Agent and check the account and session state. In Decisions, select a proposal and press `e` for evidence or `A` to review. Check quantity, price and expiry before deciding whether to approve it.

**Who needs to act?** VCB’s HOLD already counts as today’s decision. FPT under **Needs you** still awaits your choice. The running session is 54,000 ₫ ahead of holding (184,000 − 130,000), but only nine sessions and two closed trades count toward the 60 and 20 shown.

![Agent Home with a running Go rule session](images/agent/agent-home.png)

**Check the money before the score.** At the 55.40 limit, 100 FPT shares cost 5,540,000 ₫. Adding 8,310 ₫ fees leaves 94,451,690 ₫ from 100 million ₫. The 52.80 stop arms after settlement. The estimated loss there is 281,510 ₫. An actual fill could differ. A score of +3 only just reaches the rule’s threshold. Passing the checks still leaves you free to decline.

![Proposed FPT buy awaiting review](images/agent/agent-decisions.png)

MCP is a way for an external chat tool to communicate with Soinon. Requests from that tool appear under Needs You. Check each request separately, even when two involve the same stock. The examples below differ in price and protective levels.

![Two pending FPT requests from chat](images/agent/mcp-needs-you.png)

## Check who decides

In Auto paper setup, inspect the decision source and limits with `L`. The first example selects a paid model. The separate active session uses a Go rule. Check the next decision time and the controls for pause (`P`), end (`E`) and takeover (`T`).

**Before you start**, check the frozen stock list, dates and who decides. This example allows up to 20 requests with a generation estimate up to $1.20. Paper orders inside the limits can proceed without another approval. Manual buys and approvals are disabled while the session is open. Keep the app running for the 09:30 decisions. Review what happens to exits before taking over.

![Paid model selected before starting a session](images/agent/agent-auto-setup.png)

**Follow the status.** Sending a SELL for 500 FIXB at a 29.95 limit hands it to the simulator. Wait for a fill record before counting proceeds. The holding comparison is unavailable here. Manual buys and approvals remain off. Monday at 09:30 is the next decision time, even if today’s order never fills.

![Active Go rule session with pause and takeover actions](images/agent/agent-auto-active.png)

Open a lesson with `l` from Decisions. Compare what was known at decision time with what happened later.

**Read Before and After separately.** A negative score prompted a one-day SELL for 500 shares. The decision ended without a trade, so there are no sale proceeds to review. “Not yet due” means five or twenty later sessions have yet to pass. The dashes don’t mean a flat return.

![Lesson comparing a sell decision with its outcome](images/agent/agent-lesson.png)

### Pause, End and Takeover have different consequences

| Control | New decisions | Existing Agent protection |
|---|---|---|
| **Pause (`P`)** | Pauses the decision schedule; Resume is explicit | Saved exits remain configured |
| **End (`E`)** | Ends the schedule and cleans up entry remainders | Keeps protective exits; ending is not a sell-all command |
| **Takeover (`T`)** | Ends Agent ownership | Cancels Agent protective exits, including brackets still waiting to arm, and remaining Agent SELL orders |

Review and confirm the selected control, then inspect its receipt; a refused control has not completed. Pause does not cancel an already submitted order, so inspect outstanding orders separately.

**Takeover can leave open shares unprotected until you place your own stop.** It does not sell those shares. Any replacement exit must still satisfy settlement and order checks. Saved protection is not a background broker service: the app must be running with eligible market data to evaluate and fill paper orders, and new shares have no sellable stop before `T+2 13:00`.

---

## Track record

Read outcomes alongside the number of completed decisions. A small sample can change sharply after one trade.

**Trace the VCB and FPT row.** The model’s closed result of +642,000 ₫ exceeded holding by 232,000 ₫. The worst figure of −185,000 ₫ shows the downside along the way. Go picked the same candidate at six of eighteen verified decision points. Agreement measures choices. Fourteen sessions and three closed trades are still too few to judge performance.

![Agent track record and comparison period](images/agent-track-record.png)

[How the agent works](ai-agents.md) · [Paid workflows and model log](ai-consent.md) · [Experimental scheduled permissions](safety-and-data.md#scheduled-forward-runs-experimental)

---

Next · [Manage your records](records.md)
