---
title: "Use an AI assistant"
description: "Have Claude Code, Codex or a chat assistant set up, test or change a strategy: the skill to install, what to say, and what it should ask you first."
---

# Use an AI assistant

The strategy files are plain text, so an AI assistant can set one up for you, change it or write a new one. Give it the skill first. Without it, an assistant has to guess which settings and rules the expert accepts.

## Install the skill

A skill is a set of instructions an assistant loads by itself. I publish one for Multi Symbol Strategy Workshop, `metatrader-multi-symbol-strategy-workshop`, in [mql5com-skills](https://github.com/psyb0t/mql5com-skills). It teaches the assistant the file formats, the rule language and the testing steps. It is free.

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

For another assistant that loads skills, copy the [skill's directory](https://github.com/psyb0t/mql5com-skills/tree/main/.agents/skills/metatrader-multi-symbol-strategy-workshop) into its skills directory.

Start a new session in a copy of the [strategies repository](https://github.com/psyb0t/multi-symbol-strategy-workshop-strategies). To set up a strategy from it:

> Use metatrader-multi-symbol-strategy-workshop to set up supertrend-55-2-m5 on my MetaTrader. Read its README first, then ask me what you need to know.

To write a new one:

> Use metatrader-multi-symbol-strategy-workshop to write a strategy that buys EURUSD on the one hour chart when RSI is oversold, with the target at 2 R.

## In a chat, without installing anything

Give the assistant this address. It is every page of this site in one file, with the text of every strategy file and a link to the skill:

```text
https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/llms-full.txt
```

Then say what you want:

> Read that file and the skill it links, then help me set up the Supertrend 55-2 strategy on my MetaTrader. Go through "What the assistant should settle with you" and ask me what you need to know.

If the assistant cannot open links, download the file and attach it, together with the skill's files. There is also a short index of the pages, [llms.txt](https://psyb0t.github.io/multi-symbol-strategy-workshop-strategies/llms.txt).

## What the assistant should settle with you

Before it changes a file, the assistant asks about whatever it cannot look up itself:

1. **Platform:** MT5 or MT4, whether the expert is installed and which version, and on MT5 whether the account is hedging or netting.
2. **Symbol:** the exact name your broker uses in Market Watch, suffix included. It finds the candidates, checks that each is the same market the strategy was tested on, and lets you pick when there are several. It never guesses a name.
3. **Risk:** how much a trade may lose, in your account's currency or as a percentage of the balance. It works out the position that gives, then checks it against the symbol's smallest and largest lot and your free margin.
4. **Costs:** the symbol's spread, commission and overnight fees, compared with the ones in the strategy's test.
5. **Trading hours:** whether your broker trades the symbol on every day the strategy does, and which clock its server uses when the rules name a city's time.
6. **The rest of the account:** other trades and other copies of the expert on it, because the account's limits count them all.

A strategy's page adds the checks that only that strategy needs.

Then it tells you how the strategy did in my test, losses included, and runs it in the Strategy Tester on your symbol. It leaves the expert Off and tells you not to trade the strategy with real money.
