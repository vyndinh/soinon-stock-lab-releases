# Control paid AI requests

[All RC12 walkthroughs](README.md#rc12-illustrated-walkthroughs) · [Upgrade and safety guide](rc12.md)

*RC12 · Independent offline examples. Orders use simulated money.*

For a free route, use Find → Ideas, or press `e` on Stock → Summary for local evidence. You can skip AI entirely. A paid request means the app sends information to a model provider that may bill your account.

## Start with a single request

Check `vnt version` and [review the spending limits and older-version warnings](rc12.md). The examples here use offline data. A configured provider can charge you for a real request.

In Find → Describe, type a filter and press `Enter`. Read the provider, model and shared fields. Keep private information out of your request. **Ask every time** is the default. Press `Esc` to cancel or `y` to authorize this request only.

![Find request with Ask every time selected](images/rc12/find-describe-consent.png)

If the provider checks request size remotely, that check can share data and cost money outside the generation limit. An unknown counting fee requires review every time.

![Review required because the remote counting fee is unknown](images/rc12/counting-fee.png)

## Consider session approval

When offered, use `←/→` to select **This session**. Changing the selection alone sends nothing. **`y` sends and remembers approval for that workflow.** Quitting clears it. Until reset is unavailable in RC12.

![Find with This session selected and send and remember in the footer](images/rc12/session.png)

After a successful response, review the proposed conditions before running the local search. If you approved the session, submitting another Describe request or an exact typed `:find REQUEST` can send immediately. Suggestions and clipped requests still require review.

![Proposed filter ready for inspection and editing](images/rc12/find-describe-preview.png)

## Know when M can charge you

With default settings, the following actions open a review. After session approval, **look for the paid reminder before pressing `M`**.

- **Stock** — `e` shows free evidence. `M` on Technicals can send immediately. Summary still opens review.
- **Scan** — `e` on a matched row opens the free explanation. `M` inside it can send immediately.
- **Trade Coach** — `M` inside an open Trade Review can send immediately for the approved paper account. The trade list still opens review.

![Stock Explain showing the data to be shared](images/rc12/explain.png)

![Scan Explain request with approval options](images/rc12/scan.png)

![Trade Coach review for the current paper account](images/rc12/coach.png)

![Technicals with the paid shortcut reminder after a failed explanation](images/rc12/repeat.png)

A changed model or changed terms require another review. Approval cannot place paper orders, authorize MCP actions or enable scheduled runs. Other workflows have [separate controls](rc12.md#other-paid-requests). For example, the stress-test lets you keep the free measurements with `n`.

![Order stress-test with free measurements and a separate paid choice](images/rc12/agent-stress-consent.png)

## Inspect past requests

Check when a saved answer was written. Asking again can create a new charge. In Model log, use `Tab` to filter by feature and `c` to check cost. Unknown usage can leave part of your budget reserved.

![Saved stock explanation with age and evidence shortcut](images/rc12/stock-model-answer.png)

![Model log with feature filters and cost shortcut](images/rc12/agent-model-log.png)

## Restore confirmation

Open `:agent cost`. Select the workflow with `←/→` and press `Enter` to reset it. Press uppercase `R` to reset all four, or enter `:find off` for Find alone. A reset cannot cancel a request already sent.

![Model Cost with usage and individual and global approval controls](images/rc12/model-cost.png)

If you see **Reset not saved**, shortcuts are disabled here but other sessions may still send. Avoid using them and press `R` to retry the full reset. Check for **All four approvals reset**. These two examples simulate unavailable model history. Read the reset message under AI REQUESTS separately.

![Reset failed with warning that other sessions may still send](images/rc12/reset-failed.png)

![Successful reset restoring Ask every time](images/rc12/reset-done.png)

---

Next · [Check Agent activity and local records](rc12-agent-records.md)
