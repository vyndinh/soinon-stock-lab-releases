# Agent · Decisions and Auto paper

[User guide](README.md) · [Glossary](stock-terms.md)

## Inspect a pending decision

An Agent proposal is a suggested paper action. An active Auto paper session can act within its limits. If you only want to learn the screens, leave setup without starting a session.

Press `F3` then `7` for Agent and check the account and session state. In Decisions, select a proposal and press `e` for evidence or `A` to review. Check quantity, price and expiry before deciding whether to approve it.

![Agent Home with a running Go rule session](images/agent/agent-home.png)

![Proposed FPT buy awaiting review](images/agent/agent-decisions.png)

MCP is a way for an external chat tool to communicate with Soinon. Requests from that tool appear under Needs You. Check each request separately, even when two involve the same stock. The examples below differ in price and protective levels.

![Two pending FPT requests from chat](images/agent/mcp-needs-you.png)

## Check who decides

In Auto paper setup, inspect the decision source and limits with `L`. The first example selects a paid model. The separate active session uses a Go rule. Check the next decision time and the controls for pause (`P`), end (`E`) and takeover (`T`).

![Paid model selected before starting a session](images/agent/agent-auto-setup.png)

![Active Go rule session with pause and takeover actions](images/agent/agent-auto-active.png)

Open a lesson with `l` from Decisions. Compare what was known at decision time with what happened later.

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

![Agent track record and comparison period](images/agent-track-record.png)

[How the agent works](ai-agents.md) · [Paid workflows and model log](ai-consent.md) · [Experimental scheduled permissions](safety-and-data.md#scheduled-forward-runs-experimental)

---

Next · [Manage your records](records.md)
