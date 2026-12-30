# multi-symbol-strategy-workshop-strategies

Strategy files for Multi Symbol Strategy Workshop, an expert advisor on the MQL5 Market. Each strategy comes from a video and can be downloaded on its own.

## Layout

One directory per strategy, named in lowercase with dashes:

- `README.md`: the rules, where the strategy comes from, and the backtest with its symbol, timeframe, dates and tester model.
- `Strategies/`, `Signals/`, `Levels/` and, when used, `Exits/`: the files as the expert reads them from its `MultiSymbolStrategyWorkshop` directory in the terminal.
- `<directory name>.zip`: those same directories at the top level, nothing else.
- `video.jpg`: the thumbnail of the strategy's video, 1280x720. The README shows it by its full `raw.githubusercontent.com` address and links it to the video, so it also shows on the site.

The table in the root `README.md` has one row per strategy.

The documentation site, https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/, is built from these:

- `docs/`: the pages about loading, testing and AI assistants. A new page also goes into `GUIDE_PAGES` in `website/lib/site.mjs`.
- `website/`: the Docusaurus build. It makes one page per strategy from its `README.md` and the text of its files, plus `llms.txt` and `llms-full.txt`. Never edit `website/generated/`.

A strategy's `README.md` starts with its title and a one-line description of 50 to 170 characters, which search results show. Link to the documentation with full site addresses, so the links work on GitHub too.

Run `make docs-test` and `make docs-build` after changing a strategy, `docs/` or `website/`. The build stops on a broken link. A push to `main` publishes the site.

Read [the strategy rules](.agents/rules/strategies.md) before adding or changing a strategy.
