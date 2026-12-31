# London breakout on GBPJPY, 1 hour chart

Buys pound yen when it breaks above its early morning range. It did very well from 2020 to January 2025 and lost a little in the 21 months after its video.

**Don't trade this with real money.** Those good years are only part of its history: it made 19% in the 13 years before them, and at one point it was down 43%. The files are here so you can backtest it yourself.

[Download the zip](london-breakout-h1.zip)

## The rules

All times are London time, and every rule reads 1 hour candles.

- **The range** is the high and the low of the five candles from 4:00 to 9:00.
- **Buy** when a candle opens at or under the range's high and closes above it. The trade opens at the start of the next candle.
- That candle must be taller than the ATR (14), which is the average candle height, and shorter than 2.5 times the ATR.
- It buys from 10:00 to 22:00, Monday to Friday.
- The stop is the range's low. The target is 1.5 times as far from the entry as the stop.
- One trade at a time. While it is open, new signals are ignored. A trade can stay open overnight and over a weekend.
- It never sells.

The file risks 2% of the balance on each trade.

## Where it comes from

Trading Steady, [How to Day Trade Forex Using The London Breakout Strategy (300+ Trades Backtested)](https://www.youtube.com/watch?v=MeCReaTLX2Q), 29 March 2025. The video shows $100 growing to $735.12 over 382 trades, 51.18% of them winners, with a worst drop of 14.25% and no trading costs. My version gets the same 382 trades and the same worst drop.

Two choices are mine. The video says out loud that the candle can be up to two times the ATR, and its code says 2.5, so I used the code. It also doesn't say what happens when a new signal comes during an open trade, so I allow one trade at a time.

## The results

Every test starts with $100,000 and pays no commission.

| Test | Spread | Overnight money | Trades | Won | Worst drop | Result |
| --- | --- | --- | --- | --- | --- | --- |
| The video's years, 1 January 2020 to 31 January 2025 | 0.2 pips | none | 382 | 51.05% | 14.25% | +$627,993.36 |
| The same years | 1.5 pips | none | 380 | 50.79% | 14.25% | +$585,930.85 |
| The same years | 1.5 pips | 0.4 pips a night | 380 | 50.79% | 13.99% | +$647,018.78 |
| Since the video, 31 March 2025 to 30 December 2026 | 1.5 pips | 1 pip a night | 125 | 39.20% | 13.72% | -$1,409.59 |
| The same months | 1.5 pips | none | 125 | 39.20% | 15.47% | -$8,254.88 |
| 1 January 2007 to 31 December 2019 | 1.5 pips | none | 844 | 41.00% | 42.89% | +$18,820.05 |
| 1 January 2020 to 30 December 2026 | 1.5 pips | 0.5 pips a night | 517 | 47.39% | 18.91% | +$562,533.54 |

With a target 1.5 times as far as the stop, it has to win 40% of its trades to break even before costs. Worst drop is the largest fall of the balance from a high.

How they were run:

- MetaTrader 5 Strategy Tester, M5 chart, the "1 minute OHLC" model. The rules read 1 hour candles whatever the chart shows.
- A broker's one minute GBPJPY prices, in UTC, with the same spread on every candle.
- **The overnight money is an estimate.** Someone who holds the pound against the yen is paid the interest difference, called swap. I don't have what brokers paid in those years, so each test uses one flat rate set from the interest rates of its own years, paid three times on Wednesday. The rate matters: at 0.5 pips a night, the months since the video lose 4.9%.
- The test symbol counts profit straight in dollars instead of converting it from yen. The percentages mean the same, but the lot sizes in these tests are not the ones your broker would give.

Past results say nothing certain about future ones.

### Was it the rules or the market?

This strategy only buys, so it needs a rising pound. I split 2007 to 2026 into quarters. In the 41 where the pound rose against the yen, it made 9.0% on average. In the 39 where it fell, it lost 2.8%. That doesn't hold every time: in 2025 the pound rose 7.3% and the strategy lost 6.9%.

I also ran 1,000 random traders that only buy, with stops of the same size and the same costs:

| Period | Random traders that made money | That did at least as well as the strategy |
| --- | --- | --- |
| The video's years | 963 of 1,000 | 0 of 1,000 |
| Since the video | 728 of 1,000 | 755 of 1,000 |

Then I ran 14,000 simulations on the test from 2020 to December 2026. A few of them:

| What I changed | Runs that made money | Middle run |
| --- | --- | --- |
| The strategy's settings, picked at random | 989 of 1,000 | +$213,484 |
| Prices nudged a little inside each day | 1,000 of 1,000 | +$143,494 |
| New price histories built from real GBPJPY moves | 438 of 1,000 | -$6,964 |
| Worse prices, late orders and missed trades | 1,000 of 1,000 | +$430,483 |

Only 31 of the 1,000 random settings did as well as the ones in the file, so expect less than these results from it.

## Before you run it

Use Multi Symbol Strategy Workshop 2.9 or newer, and follow [the loading steps](https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/load-a-strategy/). There are two things to check.

**The symbol.** The files trade `GBPJPY`. If your broker calls it something else, change it:

1. In Settings, under **Setups**, press **Edit** on **Buy**.
2. Under **Entry**, press **Choose symbols**, take out `GBPJPY`, pick your broker's name for it and save.

**The clock.** The rules use London time, so the expert has to know which clock your broker's server uses. The **Broker clock** input is on Auto, which works it out from the price history. If the expert says `Broker clock unknown. Set Broker clock input.`, pick your broker's clock there. It takes no trades until it knows. With the wrong clock the range covers the wrong hours, and it is a different strategy.

My tests ran on a symbol made from those one minute prices, named `SYN_GBPJPY`, with **Broker clock** set to UTC. That symbol name is the only thing changed in these files since the tests.

To repeat a test, pick `GBPJPY` and M5 in the Strategy Tester, a deposit of 100000 and the dates from the table, then follow [the testing steps](https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/test-a-strategy/).

## Set it up with an AI assistant

Install the `metatrader-multi-symbol-strategy-workshop` skill first: [the commands and what to say](https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/ai-assistant/). The assistant follows [the general list](https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/ai-assistant/#what-the-assistant-should-settle-with-you). For this strategy it also checks:

- **The symbol is the British pound against the Japanese yen,** the spot or CFD pair, with whatever suffix the broker adds. The strategy has not been tested on another pair.
- **The broker clock is right.** The assistant finds out which UTC offset the broker's server uses in winter and in summer, and compares it with **Broker clock**.
- **The account is large enough.** In my 2020 to 2026 test, half of the stops were more than 71 pips away. At 71 pips, 0.01 lots lose 710 yen, so 2% of the account has to be worth at least that: about 35,500 yen. A wider stop needs more. When the smallest lot risks more than 2%, the trade does not open and Activity says why.
- **The position fits the margin.** In that test a position was usually about 5 times the account and 28 of the 517 were over 10 times, up to 24 times when the range was very narrow. An account with low leverage cannot open the largest ones.
- **The spread and the swap.** The assistant compares your broker's spread with 1.5 pips, and reads what it pays or charges a night for a GBPJPY buy.
- **How it did lately.** It lost money in the 21 months after the video. The assistant says so before it sets anything up.

## The files

| File | What it holds |
| --- | --- |
| `Strategies/London breakout H1.json` | The buy setup, the risk and the limits |
| `Signals/London-range-breakout.txt` | The buy signal: the breakout, the candle's size and the hours |
| `Levels/London-range-low.txt` | The stop |
| `Levels/Target-1.5-R.txt` | The target |
