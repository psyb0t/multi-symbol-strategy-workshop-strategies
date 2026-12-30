---
title: "Load a strategy"
description: "Put a downloaded strategy into MetaTrader 5 or 4: where the zip goes, how to pick the strategy, and how to match its symbol to your broker's."
---

# Load a strategy

You need Multi Symbol Strategy Workshop installed from the MQL5 Market: [MT5 edition](https://www.mql5.com/en/market/product/216774) or [MT4 edition](https://www.mql5.com/en/market/product/216775). A strategy's page says which version it needs.

1. Put the expert on any chart. On its first start it creates its own directory, `MultiSymbolStrategyWorkshop`.
2. In MetaTrader, open **File > Open Data Folder**, then `MQL5\Files\MultiSymbolStrategyWorkshop` (`MQL4\Files\MultiSymbolStrategyWorkshop` on MT4).
3. Download the strategy's zip and unpack it right there, so its `Strategies`, `Signals` and `Levels` merge with the ones you have. Your own files stay, except any with the same name.
4. Open the expert's Settings and pick the strategy under **Strategy file**.
5. Check that the symbol names in each setup match your broker's.

The expert places no trades until you switch it On.

## Match the symbol to your broker

Brokers name the same market differently. Some add a suffix, such as `EURUSD.m`, and some use another name altogether. MetaTrader's Market Watch shows the names yours uses.

1. In Settings, under **Setups**, press **Edit** on the setup.
2. Under **Entry**, press **Choose symbols**, take out the name from the file, pick your broker's and save.
3. Do the same for every other setup.

Then [run it in the Strategy Tester](test-a-strategy.md) before it trades anything.
