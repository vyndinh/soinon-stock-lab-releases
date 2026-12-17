# Control paid AI requests

[All walkthroughs](README.md#illustrated-walkthroughs) · [Upgrades](upgrades/README.md) · [Safety](safety-and-data.md)

*Independent offline examples. Orders use simulated money.*

For a free route, use Find → Ideas, or press `e` on Stock → Summary for local evidence. You can skip AI entirely. A paid request means the app sends information to a model provider that may bill your account.

## Start with a single request

Check `vnt version` and [review the spending limits and older-version warnings](safety-and-data.md#model-features). The examples here use offline data. A configured provider can charge you for a real request.

In Find → Describe, type a filter and press `Enter`. Read the provider, model and shared fields. Keep private information out of your request. **Ask every time** is the default. Press `Esc` to cancel or `y` to authorize this request only.

![Find request with Ask every time selected](images/ai-consent/find-describe-consent.png)

If the provider checks request size remotely, that check can share data and cost money outside the generation limit. An unknown counting fee requires review every time.

![Review required because the remote counting fee is unknown](images/ai-consent/counting-fee.png)

## Consider session approval

When offered, use `←/→` to select **This session**. Changing the selection alone sends nothing. **`y` sends and remembers approval for that workflow.** Quitting clears it. Until reset is currently unavailable.

![Find with This session selected and send and remember in the footer](images/ai-consent/session.png)

After a successful response, review the proposed conditions before running the local search. If you approved the session, submitting another Describe request or an exact typed `:find REQUEST` can send immediately. Suggestions and clipped requests still require review.

**Why are there no matches?** Of six watched stocks, five trade on HOSE. Four of those are banks. None of the four also has RSI14 above 50. Select the last condition and press `Enter` to check or edit its threshold before scanning.

![Proposed filter ready for inspection and editing](images/ai-consent/find-describe-preview.png)

## Know when M can charge you

With default settings, the following actions open a review. After session approval, **look for the paid reminder before pressing `M`**.

- **Stock** — `e` shows free evidence. `M` on Technicals can send immediately. Summary still opens review.
- **Scan** — `e` on a matched row opens the free explanation. `M` inside it can send immediately.
- **Trade Coach** — `M` inside an open Trade Review can send immediately for the approved paper account. The trade list still opens review.

**Try reading the free evidence first.** The close of 46.80 is just above MA20 at 46.67, adding one point. The negative MACD histogram takes one away. Unreported foreign flow contributes zero. The seven readings already explain the +3 total. The offline fixture is a demonstration of the optional paid explanation prompt.

![Stock Explain showing the data to be shared](images/ai-consent/explain.png)

**Read the coverage line first.** Only one of two stocks was checked successfully. FPT broke above the 20-day high with 6.4× normal volume, yet RSI also flagged overbought conditions. Review the matching signals listed above the prompt before sharing them. `Esc` cancels the request and leaves the scan available.

![Scan Explain request with approval options](images/ai-consent/scan.png)

**Check the trade locally.** The 100 FPT shares gained 1,000 ₫ each before costs, leaving 88,000 ₫ net. There was no saved plan to assess. The request shares trade facts and cached daily bars. Notes stay local. The labels “fake” and “scripted” identify this demonstration provider.

![Trade Coach review for the current paper account](images/ai-consent/coach.png)

**A failed answer can coexist with active approval.** Here the last response failed validation. The reminder still says **This session**. With a paid provider, another `M` sends immediately and may cost money even if no usable answer returns. Reset in `:agent cost` before pressing it if you want review back.

![Technicals with the paid shortcut reminder after a failed explanation](images/ai-consent/repeat.png)

A changed model or changed terms require another review. Approval cannot place paper orders, authorize MCP actions or enable scheduled runs. Other workflows have [separate controls](safety-and-data.md#other-paid-requests). For example, the stress-test lets you keep the free measurements with `n`.

**Read the free yardsticks.** From 62.00 to the stop is 4.00, twice the usual daily range of 2.00. That measures distance, not how many days it will take. The saved level at 65.00 is only 0.75 times that risk away, before the 70.00 target at twice the risk. Consider that obstacle before choosing any paid review.

![Order stress-test with free measurements and a separate paid choice](images/ai-consent/agent-stress-consent.png)

## Inspect past requests

Check when a saved answer was written. Asking again can create a new charge. In Model log, use `Tab` to filter by feature and `c` to check cost. Unknown usage can leave part of your budget reserved.

**Date the evidence.** The answer is one session old. Its original score was +4. Now it is +3. RSI added a point while MACD moved from +1 to −1, a two-point decrease. Read `d` for the original inputs. `M` asks again under the current approval and may incur a new charge.

![Saved stock explanation with age and evidence shortcut](images/ai-consent/stock-model-answer.png)

**Two rejected rows mean different things.** Find failed before sending. HPG has unknown usage, so a rejection alone cannot rule out a charge. Open the row with `Enter`. The log keeps records for 30 days, while answer text lasts seven days.

![Model log with feature filters and cost shortcut](images/ai-consent/agent-model-log.png)

## Restore confirmation

Open `:agent cost`. Select the workflow with `←/→` and press `Enter` to reset it. Press uppercase `R` to reset all four, or enter `:find off` for Find alone. A reset cannot cancel a request already sent.

**Reconcile the estimate.** The $0.004 explanation and $0.003 coaching request make $0.007. The unknown decision has a separate reservation of up to $0.009. Keep that out of the reported-usage sum. Find was never sent. The feature and day sections group the same requests, so adding both would count them twice.

![Model Cost with usage and individual and global approval controls](images/ai-consent/model-cost.png)

If you see **Reset not saved**, shortcuts are disabled here but other sessions may still send. Avoid using them and press `R` to retry the full reset. Check for **All four approvals reset**. These two examples simulate unavailable model history. Read the reset message under AI REQUESTS separately.

![Reset failed with warning that other sessions may still send](images/ai-consent/reset-failed.png)

![Successful reset restoring Ask every time](images/ai-consent/reset-done.png)

---

Next · [Review Agent decisions](agent.md)
