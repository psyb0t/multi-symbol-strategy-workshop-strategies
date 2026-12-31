# Strategies for Multi Symbol Strategy Workshop

Trading strategies from my YouTube videos, as files you can load into MetaTrader and test yourself. Each one is a small JSON file and a few text files with the rules. There is no MQL code to write or compile.

They run in Multi Symbol Strategy Workshop, my expert advisor for MetaTrader 5 and 4. It is a paid product on the MQL5 Market: [MT5 edition](https://www.mql5.com/en/market/product/216774), [MT4 edition](https://www.mql5.com/en/market/product/216775). The files here are free.

[Read the documentation](https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/)

**Don't trade these with real money. You will probably lose it.** They are here for backtesting: run them on past prices in the Strategy Tester, see how they do, change them and test again.

## The strategies

| Strategy | Market | What happened in my test | Download |
| --- | --- | --- | --- |
| [Supertrend 55-2](supertrend-55-2-m5/README.md) | Bitcoin, M5 | Lost $73,668 of $100,000 in five years. Fees were more than twice what the trades made. | [zip](supertrend-55-2-m5/supertrend-55-2-m5.zip) |
| [London breakout](london-breakout-h1/README.md) | GBPJPY, H1 | Turned $100,000 into $747,019 from 2020 to January 2025, the years its source tested. Lost $1,410 in the 21 months after. | [zip](london-breakout-h1/london-breakout-h1.zip) |

A strategy being here does not mean it makes money. I test strategies I find online and publish the files with the result, good or bad.

## Use one

Download the zip, unpack it into the expert's `MultiSymbolStrategyWorkshop` directory and pick the strategy in its Settings. The expert places no trades until you switch it On.

| You want to | Read |
| --- | --- |
| Put a strategy into MetaTrader and match your broker's symbol names | [Load a strategy](https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/load-a-strategy/) |
| Run it on past prices | [Test a strategy](https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/test-a-strategy/) |
| Have an AI assistant set it up, change it or write a new one | [Use an AI assistant](https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/ai-assistant/) |

The [user guide](https://www.mql5.com/en/blogs/post/784612) covers every setting. The [rule language reference](https://www.mql5.com/en/blogs/post/779986) explains what the signal files can say, and the [stops and targets guide](https://www.mql5.com/en/blogs/post/784611) does the same for the level files.

## With an AI assistant

Install the `metatrader-multi-symbol-strategy-workshop` skill from [mql5com-skills](https://github.com/psyb0t/mql5com-skills). It is free, and it teaches Claude Code, Codex and OpenClaw the file formats, the rule language and the testing steps. [The install commands and what to say](https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/ai-assistant/) are in the documentation, with the list of things the assistant should settle with you before it changes a file.

For a chat assistant, give it [llms-full.txt](https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/llms-full.txt), the whole documentation and every strategy file in one text. [llms.txt](https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/llms.txt) is the short index.

## The documentation site

The site is built from `docs/` and the strategy directories, and published on every push to `main`. `make docs-build` builds it into `website/build`, and `make help` lists the other targets. You need Docker and Make.

## License

The strategy files are licensed under [MIT-0](LICENSE): use them, change them and share them without asking. They are examples for testing, not financial advice.
