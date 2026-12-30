---
title: "Test a strategy"
description: "Run a loaded strategy on past prices in MetaTrader's Strategy Tester: the inputs to set, and why your results differ from the ones on its page."
---

# Test a strategy

MetaTrader's Strategy Tester runs an expert on past prices. With the expert on a chart, your strategies are copied to the tester for you, so [load the strategy](load-a-strategy.md) first.

1. Pick the expert, then the symbol and timeframe from the strategy's page.
2. In Inputs, set **Strategy name, or AccountId/Strategy name** to your account number, a slash and the strategy's name, such as `12345678/My strategy`.
3. Set **Open at the start** to Off, or the test adds one trade the strategy did not ask for.
4. Set the dates, the deposit and the model from the strategy's page to repeat my test, or your own to try something else.

## Why your results differ from mine

Every broker has its own prices, spreads, commission and overnight fees. A strategy that trades often pays them often, so two brokers can give very different results from the same rules. Each strategy's page says which prices and fees my test used.

A test covers the symbol, the dates and the costs it ran on. It says nothing certain about what comes next.
