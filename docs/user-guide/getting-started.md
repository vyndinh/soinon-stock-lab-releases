# Your first 15 minutes with Soinon

[User guide](README.md) · [Vietnamese market basics](vietnam-stock-basics.md) · [Glossary](stock-terms.md)

By the end, you'll be able to read one stock quote, put a stock on your watchlist and explain why it appeared in a search. You can do all three without opening a trading account, placing an order or paying for AI.

**Already using an older version?** [Back up before opening a new version](upgrades/README.md). Some [older shortcuts can send paid requests immediately](safety-and-data.md#shortcuts-that-can-send-immediately).

## Minutes 0–3 · Open the app

Start the clock once you've [downloaded, verified and extracted the app](https://vyndinh.github.io/soinon-stock-lab-releases/). Open a terminal in the extracted folder. A terminal is a window where you type commands. Run each command separately, pressing `Enter` after each one.

| What to do | macOS or Linux | Windows PowerShell |
| --- | --- | --- |
| Check your [version](README.md) | `./vnt version` | `.\vnt.exe version` |
| Check the data file and feeds | `./vnt doctor` | `.\vnt.exe doctor` |
| Open the interactive app | `./vnt tui` | `.\vnt.exe tui` |

If the command can't be found, check that the folder contains `vnt` or `vnt.exe`. If your system blocks this unsigned prerelease, leave its protections enabled and [ask for help](../../SUPPORT.md). Use a window at least 80 characters wide and 24 lines tall. At 120×32 you can see more detail.

A fresh data file opens **Get Started**. If you see Today or Board instead, press `F3` and then `0`. Inside the app, a shortcut such as `:guide` means type the colon and the word, then press `Enter`.

**Pick a goal before pressing Enter.** Row 1 compares your stocks with a previous review. Row 2 explains one company. Row 3 opens paper practice. Row 4 explores an agent, where the Go rule is free and a model can cost money. Row 5 starts a search. The lower panel explains what the highlighted task reads and sends. For this tour, stay on the page and look for Starter history.

![Get Started with five goals and a prompt to fetch missing starter history](images/getting-started/start-here.png)

Look near the bottom for **Starter history**. A session here means one trading day. If a watched stock has fewer than 60 saved daily sessions, `f` starts a download from public feeds. It sends stock codes and needs internet access. `Ctrl+X` stops the download and keeps what was saved. If the prompt is absent, continue.

## Minutes 3–6 · Learn the controls

Press `Esc` to close Get Started. Use `F3` then `2` to open Market. Read the bottom line first. It tells you what the keys do **on this screen**.

| Key | Try it |
| --- | --- |
| `?` | Open Help. Press `/` to search for a task. |
| `Esc` | Go back or leave an input. |
| `↑` and `↓` | Move the selection. |
| `Tab` | Change panel or tab. |
| `Enter` | Open the selected item. In a confirmation, read the action beside Enter first. |
| `F3` | Open Go to. If your keyboard uses F3 for a system control, try `Fn+F3`. |

![Help opened from Board, with a search field and actions beside their keys](images/getting-started/start-help.png)

## Minutes 6–10 · Follow one stock

A share is a small part of a company. A **ticker** (*mã cổ phiếu*) is the short code used to look it up. A **watchlist** (*danh sách theo dõi*) is just a list of codes you want to follow. Adding one costs nothing and buys no shares.

1. Return to Board. In the watchlist panel press lowercase `a`.
2. Type `FPT`. Check the code and trading venue, then press `Enter` to add it. If it's already listed, press `Esc` and select the existing row.
3. To remove a code later, select it in the watchlist and press uppercase `D`. Read the confirmation. `Esc` cancels.

![Add to Watchlist with FPT selected on HOSE at a sample price of 43.00](images/getting-started/start-add.png)

**Read the units first.** HOSE, HNX and UPCoM tell you where a stock trades. On this Board, prices are in thousands of đồng. The example's `43.00` means **43,000 ₫ per share**. A standard 100-share lot in this simulator costs 4,300,000 ₫ at that price, before fees.

If the market says **CLOSED**, look at the timestamp. A saved price may be old. A dash means the value isn't available. You can still follow the examples here. [Read a full Board row](market.md#read-a-quote-in-context).

## Minutes 10–13 · Understand one stock

Select a stock and press `F2`. On Summary find the last price and the change from the previous close. Press `e` for free evidence behind the grade. A grade summarizes the signals the app could calculate. It cannot tell you tomorrow's price.

If you see **Not graded yet**, check Starter history again after adding the stock. Some measures need more history. Leave `M` alone during this exercise because [model requests can cost money](ai-consent.md).

## Minutes 13–15 · Run a free search

Press `F3` then `4`. On **Ideas**, check **Search in** and use `←/→` to choose Watchlist. Press `4` within Ideas to select **Breaking a 20-day high**, then uppercase `R` to run it. Stay on Ideas for this exercise.

![Find Ideas with a single illustrative ABC match for Breaking a 20-day high](images/getting-started/start-ideas.png)

This example uses a different watchlist. ABC closed at 21.50, above its previous 20-day high of 20.26. Volume (*khối lượng giao dịch*) counts shares traded. Here it was four times the previous 20-day average, above the rule's 1.5× threshold. Both conditions passed. That explains the match without predicting the next move.

**No matches?** Press `Enter` on the empty result to see how many stocks were evaluated. Zero matches out of ten checked means none passed. Zero checked means you still need to check the list and saved data. If the market feed is unavailable, [try the offline strategy example](strategy.md).

Return to Board and press `q` to quit. If a draft is open, read the prompt before leaving.

**Quick check** — If the Board shows 9.63, how much would 100 shares cost before fees?

<details>
<summary>Show the calculation</summary>

9.63 × 1,000 ₫ × 100 = **963,000 ₫**. A watchlist entry alone costs zero.

</details>

Next · [Follow one paper trade from start to finish](first-paper-trade.md)
