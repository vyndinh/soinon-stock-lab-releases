# Check Agent activity and local records

[All RC12 walkthroughs](README.md#rc12-illustrated-walkthroughs) · [Upgrade and safety guide](rc12.md)

*RC12 · Independent offline examples. Orders use simulated money.*

## Inspect a pending decision

An Agent proposal is a suggested paper action. An active Auto paper session can act within its limits. If you only want to learn the screens, leave setup without starting a session.

Press `F3` then `7` for Agent and check the account and session state. In Decisions, select a proposal and press `e` for evidence or `A` to review. Check quantity, price and expiry before deciding whether to approve it.

![Agent Home with a running Go rule session](images/rc12/agent-home.png)

![Proposed FPT buy awaiting review](images/rc12/agent-decisions.png)

MCP is a way for an external chat tool to communicate with Soinon. Requests from that tool appear under Needs You. Check each request separately, even when two involve the same stock. The examples below differ in price and protective levels.

![Two pending FPT requests from chat](images/rc12/mcp-needs-you.png)

## Check who decides

In Auto paper setup, inspect the decision source and limits with `L`. The first example selects a paid model. The separate active session uses a Go rule. Check the next decision time and the controls for pause (`P`), end (`E`) and takeover (`T`).

![Paid model selected before starting a session](images/rc12/agent-auto-setup.png)

![Active Go rule session with pause and takeover actions](images/rc12/agent-auto-active.png)

Open a lesson with `l` from Decisions. Compare what was known at decision time with what happened later.

![Lesson comparing a sell decision with its outcome](images/rc12/agent-lesson.png)

## Manage local files

Press `F3` then `8` for Records. A backup helps you recover your data. An export is a file for reading or sharing and cannot replace a backup. Check Health for warnings and use `b` for a backup. Follow the [upgrade procedure](rc12.md#before-upgrading) to verify a backup before migrating.

![Records destinations and backup shortcut](images/rc12/records-home.png)

![Local health checks and backup controls](images/rc12/records-health.png)

In Exports, select a file and press `Enter` to inspect it. Review even a sharing copy before sending it to anyone. To change the terminal theme, choose a theme and press `Enter` to apply it.

![Original trade review export and a sharing copy](images/rc12/records-exports.png)

![Theme selection and apply shortcut](images/rc12/records-theme.png)

---

[Return to the RC12 walkthroughs](README.md#rc12-illustrated-walkthroughs)
