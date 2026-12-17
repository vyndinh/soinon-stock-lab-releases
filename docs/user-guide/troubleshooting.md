# Troubleshooting

[User guide](README.md) · [Glossary](stock-terms.md)

Start with the page title, the time of the last quote and the keys in the footer. Use `?` for help on that screen.

| What you see | What to check |
| --- | --- |
| No chart or grade | Open `F3` then `0`. If Starter history is offered, use `f` to fetch daily prices for watched stocks. [First launch](getting-started.md) |
| Prices stopped changing | Check CLOSED and the timestamp. If a feed looks unavailable, run `vnt doctor` from a terminal. [Board](market.md) |
| No search results | Compare stocks checked with matches. Check your search scope and saved history before relaxing a rule. [Find](find.md) |
| A purchase is waiting | Check Orders for fills before submitting again. The app must be running and a seller must be available. [Paper](paper.md) |
| I own shares but cannot sell | Check CAN SELL, the displayed settlement date and outstanding sell orders. [Worked trade](first-paper-trade.md) |
| A stop did not fill | Check settlement, activation and available buyers. The stop price does not guarantee an exit. [Risk](risk-management.md) |
| My return looks different | Compare fees and sale tax, then check whether you are looking at one closed trade or total equity. [Performance](performance.md) |
| A model request may send immediately | Avoid the shortcut. Use `:agent cost` to restore review and check the confirmation. [AI approvals](ai-consent.md) |

If a problem persists, [contact support](../../SUPPORT.md). Keep account data, API keys and private notes out of screenshots.
