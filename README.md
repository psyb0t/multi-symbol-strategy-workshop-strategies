# Strategies for Multi Symbol Strategy Workshop

Trading strategies from my YouTube videos, as files you can load into MetaTrader and test yourself. Each one is a small JSON file and a few text files with the rules. There is no MQL code to write or compile.

They run in Multi Symbol Strategy Workshop, my expert advisor for MetaTrader 5 and 4. It is a paid product on the MQL5 Market: [MT5 edition](https://www.mql5.com/en/market/product/216774), [MT4 edition](https://www.mql5.com/en/market/product/216775). The files here are free.

## The strategies

| Strategy | Market | What happened in my test | Download |
| --- | --- | --- | --- |
| [Supertrend 55-2](supertrend-55-2-m5/README.md) | Bitcoin, M5 | Lost $73,668 of $100,000 in five years. Fees were more than twice what the trades made. | [zip](supertrend-55-2-m5/supertrend-55-2-m5.zip) |

A strategy being here does not mean it makes money. I test strategies I find online and publish the files with the result, good or bad. Use a demo account.

## Load a strategy

1. Put the expert on any chart. On its first start it creates its own directory, `MultiSymbolStrategyWorkshop`.
2. In MetaTrader, open **File > Open Data Folder**, then `MQL5\Files\MultiSymbolStrategyWorkshop` (`MQL4\Files\MultiSymbolStrategyWorkshop` on MT4).
3. Download the strategy's zip and unpack it right there, so its `Strategies`, `Signals` and `Levels` merge with the ones you have. Your own files stay, except any with the same name.
4. Open the expert's Settings and pick the strategy under **Strategy file**.
5. Check that the symbol names in each setup match your broker's. Some brokers add a suffix, such as `EURUSD.m`.

The expert places no trades until you switch it On.

## Test it in the Strategy Tester

With the expert on a chart, your strategies are copied to the Strategy Tester for you. In the tester:

1. Pick the expert, then the symbol and timeframe from the strategy's page.
2. In Inputs, set **Strategy name, or AccountId/Strategy name** to your account number, a slash and the strategy's name, such as `12345678/My strategy`.
3. Set **Open at the start** to Off, or the test adds one trade the strategy did not ask for.

Your results will differ a little from mine, because every broker has its own prices, spreads and overnight fees.

The [user guide](https://www.mql5.com/en/blogs/post/784612) covers every setting. The [rule language reference](https://www.mql5.com/en/blogs/post/779986) explains what the signal files can say, and the [stops and targets guide](https://www.mql5.com/en/blogs/post/784611) does the same for the level files.

## Change a strategy with an AI assistant

The files are plain text, so an AI assistant can edit them or write new ones. I publish a skill that teaches it the file formats, the rule language and the testing steps: `metatrader-multi-symbol-strategy-workshop`, from [mql5com-skills](https://github.com/psyb0t/mql5com-skills).

**Claude Code**

```bash
claude plugin marketplace add psyb0t/agents
claude plugin install mql5com-skills@psyb0t
```

**Codex**

```bash
codex plugin marketplace add psyb0t/agents
codex plugin add mql5com-skills@psyb0t
```

**OpenClaw**, from [ClawHub](https://clawhub.ai/psyb0t/skills/metatrader-multi-symbol-strategy-workshop)

```bash
openclaw skills install @psyb0t/metatrader-multi-symbol-strategy-workshop
```

Start a new session in a copy of this repository and say what you want. To set up a strategy from here:

> Use metatrader-multi-symbol-strategy-workshop to set up supertrend-55-2-m5 on my MetaTrader. Read its README first, then ask me what you need to know.

To write a new one:

> Use metatrader-multi-symbol-strategy-workshop to write a strategy that buys EURUSD on the one hour chart when RSI is oversold, with the target at 2 R.

### What the assistant should settle with you

Before it changes a file, the assistant asks about whatever it cannot look up itself:

1. **Platform:** MT5 or MT4, whether the expert is installed and which version, and on MT5 whether the account is hedging or netting.
2. **Symbol:** the exact name your broker uses in Market Watch, suffix included. It finds the candidates, checks that each is the same market the strategy was tested on, and lets you pick when there are several. It never guesses a name.
3. **Risk:** how much a trade may lose, in your account's currency. It works out the position that gives, then checks it against the symbol's smallest and largest lot and your free margin.
4. **Costs:** the symbol's spread, commission and overnight fees, compared with the ones in the strategy's test.
5. **Trading hours:** whether your broker trades the symbol on every day the strategy does.
6. **The rest of the account:** other trades and other copies of the expert on it, because the account's limits count them all.

Then it tells you how the strategy did in my test, losses included, and runs it in the Strategy Tester on your symbol. It leaves the expert Off. Switching it On is your decision.

For another assistant, copy the [skill's directory](https://github.com/psyb0t/mql5com-skills/tree/main/.agents/skills/metatrader-multi-symbol-strategy-workshop) into its skills directory.

## License

The strategy files are licensed under [MIT-0](LICENSE): use them, change them and share them without asking. They are examples for testing, not financial advice.
