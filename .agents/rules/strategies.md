# Strategy rules

- Publish only the exact files the reported backtest ran. After any change to a strategy file, run the backtest again, update its numbers and rebuild the zip.
- Include every file the strategy names, and none that belong to another strategy.
- Report losses as plainly as gains, and link the source of a strategy that came from someone else.
- Never add account numbers, broker logins or a terminal's `Accounts` directory.
- The assistant skill lives in [mql5com-skills](https://github.com/psyb0t/mql5com-skills). Link to it instead of copying its instructions here.

Rebuild a zip from inside the strategy's directory. Delete the old one first, so removed files do not stay in it:

```bash
zip -X -r "$(basename "$PWD").zip" Strategies Signals Levels
```
