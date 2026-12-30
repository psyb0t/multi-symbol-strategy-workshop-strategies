# Supertrend 55-2 on Bitcoin, 5 minute chart

A Bitcoin scalping strategy with one indicator. It made money for a few weeks in 2022 and lost over five years, because fees were more than twice what its trades earned.

**Don't trade this with real money.** It lost most of the account in my five year test. The files are here so you can backtest it yourself.

[Download the zip](supertrend-55-2-m5.zip)

## My video

I build it, test it and watch the test account shrink in [I Tested a 260% Profit Strategy on 5 Years of Bitcoin. A Fruit Fly Beat It.](https://youtu.be/vH_sKqePKxY) There is swearing in it.

[![Watch the video: I Tested a 260% Profit Strategy on 5 Years of Bitcoin. A Fruit Fly Beat It.](https://raw.githubusercontent.com/psyb0t/multi-symbol-strategy-workshop-strategies/main/supertrend-55-2-m5/video.jpg)](https://youtu.be/vH_sKqePKxY)

## The rules

- **Buy** when the Supertrend (ATR period 55, factor 2) turns up on the 5 minute chart.
- **Sell** when it turns down.
- The stop is 0.5% from the signal candle's close and the target is 3%.
- One trade at a time. While it is open, the opposite signal is ignored and only the stop or the target closes it.
- It trades every day, weekends included.

The file risks 100 a trade in your account's currency.

## Where it comes from

Switch Stats, [INSANE 260% PROFIT 5 Minute Scalping Strategy Tested 800 TIMES!](https://www.youtube.com/watch?v=TluzSLsLu8o), 8 September 2022. The video shows a profit of $26,450.29 from 64 trades on a $10,000 account, with about $100,000 in each trade and no fees. It also shows a 200 EMA, calls it optional and leaves it out of the test, so it is not in these files.

## The results

The first row is those same 64 trades in my test: $26,275.59 before fees, $18,642.13 after them. Every other row is a whole test, with fees.

| Test | Start | Risk a trade | Trades | Result |
| --- | --- | --- | --- | --- |
| The Switch Stats video's 64 trades, 14 August to 7 September 2022 | $10,000 | $500 | 64 | +$18,642.13 |
| 13 August to 8 September 2022 | $10,000 | $500 | 78 | +$11,486.70 |
| From 1 December 2021 | $10,000 | $500 | 15, all lost | $858.36 left after two days |
| From 1 December 2021 | $100,000 | $500 | 1,094 | $654.24 left on 30 June 2022 |
| 1 December 2021 to 1 December 2026 | $100,000 | $100 | 5,591 | -$73,667.75, with $26,332.25 left |

In the five year test the trades made $48,719.41 before fees, and the fees were $122,387.16. About 16% of the trades won.

How they were run:

- MetaTrader 5 Strategy Tester, M5, the "1 minute OHLC" model.
- Bitcoin prices and spreads from the exchange Bybit, in UTC.
- Fees of 0.06% of the trade's size each way in the 2022 tests and 0.055% in the ones that start in December 2021.
- Funding, which an exchange charges or pays every eight hours, is not counted.

Past results say nothing certain about future ones.

## Before you run it

Use Multi Symbol Strategy Workshop 2.9 or newer, and follow [the loading steps](https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/load-a-strategy/). The files trade `BTCUSD`. If your broker calls Bitcoin something else, change the symbol:

1. In Settings, under **Setups**, press **Edit** on **Buy**.
2. Under **Entry**, press **Choose symbols**, take out `BTCUSD`, pick your broker's Bitcoin symbol and save.
3. Do the same for **Sell**.

My tests ran on a symbol made from Bybit's prices, named `SYN_BYBIT_BTCUSD`. That name is the only thing changed in these files since the five year test.

To repeat the tests that risk $500 a trade, change the risk from 100 to 500 under **Risk**. Nothing else differs between them.

## Set it up with an AI assistant

Install the `metatrader-multi-symbol-strategy-workshop` skill first: [the commands and what to say](https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/ai-assistant/). The assistant follows [the general list](https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/ai-assistant/#what-the-assistant-should-settle-with-you). For this strategy it also checks:

- **The symbol is Bitcoin against the US dollar.** Brokers call it `BTCUSD`, `BTCUSDT`, `XBTUSD` or one of those with a suffix. A Bitcoin future, fund or stock is another market. Both setups, **Buy** and **Sell**, get the same name.
- **The position fits the account.** With a stop 0.5% away, a trade is about 200 times its risk: risking $100 opens about $20,000 of Bitcoin. Many brokers give crypto low leverage, so the margin can be more than the account has. The lot size also depends on how much Bitcoin one lot is at your broker.
- **What a trade costs.** At 0.055% each way, a $20,000 trade paid about $22 in fees, over a fifth of what it risked. That is what made this strategy lose. The assistant works out the same number from your broker's spread and commission and tells you before anything runs.
- **Weekends.** The file trades all seven days. If your broker closes Bitcoin on weekends, your results will differ from mine.
- **It lost money.** The assistant says so before it sets anything up.

## The files

| File | What it holds |
| --- | --- |
| `Strategies/Supertrend 55-2 M5.json` | The two setups, the risk and the limits |
| `Signals/Supertrend-55-2-turns-up.txt`, `Signals/Supertrend-55-2-turns-down.txt` | The buy and sell signals |
| `Levels/Buy-stop-half-percent.txt`, `Levels/Sell-stop-half-percent.txt` | The stops |
| `Levels/Buy-target-3-percent.txt`, `Levels/Sell-target-3-percent.txt` | The targets |
