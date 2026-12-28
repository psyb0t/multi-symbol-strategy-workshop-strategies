# multi-symbol-strategy-workshop-strategies

Strategy files for Multi Symbol Strategy Workshop, an expert advisor on the MQL5 Market. Each strategy comes from a video and can be downloaded on its own.

## Layout

One directory per strategy, named in lowercase with dashes:

- `README.md`: the rules, where the strategy comes from, and the backtest with its symbol, timeframe, dates and tester model.
- `Strategies/`, `Signals/`, `Levels/` and, when used, `Exits/`: the files as the expert reads them from its `MultiSymbolStrategyWorkshop` directory in the terminal.
- `<directory name>.zip`: those same directories at the top level, nothing else.

The table in the root `README.md` has one row per strategy.

Read [the strategy rules](.agents/rules/strategies.md) before adding or changing a strategy.
