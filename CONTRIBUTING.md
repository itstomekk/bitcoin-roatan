# Contributing to Bitcoin Roatán

Thanks for helping. This is a small site, so the process is short.

## Fastest ways to help

- **A shop, restaurant or ATM is missing or wrong on the map?** Fix it on
  [BTCMap](https://btcmap.org/add-location). The site copies BTCMap automatically, so nothing needs
  changing here.
- **A text, link or event on the page is wrong?** [Open an issue](https://github.com/itstomekk/bitcoin-roatan/issues)
  with the page, what is wrong and a source, or send a pull request.

## Changing the code

1. Get write access (the maintainer invites you) or fork the repo.
2. Create a branch: `git switch -c your-name/short-topic`. Never work on `main`; it is protected.
3. Run it: `npm ci`, then `npm run dev` (http://localhost:8080).
   In dev mode the page talks to the live API. **Do not submit the email signup form**, it writes to the
   real list.
4. Make a small change. One topic per pull request.
5. Check: `npm run build` must pass, and `npm run lint` must show no new errors. Look at the page at phone
   width (390 px) and desktop width (1440 px).
6. Open a pull request and fill in the template. Add screenshots for anything visible.
7. The maintainer reviews and merges. Every merge to `main` goes live on bitcoinroatan.info within a few minutes.

There is no staging site, so the review is the safety net. If you are unsure, ask in the pull request.

## Using an AI assistant?

Good, and the repo is set up for it. Tell the assistant to read [AGENTS.md](AGENTS.md) first. It holds the
design rules (colors, tiles, mobile), image and SEO rules, and the list of files that must not be touched
(for example the Lightning addresses in `public/.well-known/`). You are still responsible for what you
submit: read the diff and check the page in a browser before opening the pull request.

## Ground rules

- Neutral, practical tone. No hype, no price talk, no paid placements without the maintainer's OK.
- Never commit secrets (keys, tokens, seeds, private emails).
- Be kind in reviews. Corrections are welcome and expected.

More technical notes: [DEVELOPMENT.md](DEVELOPMENT.md). License: [MIT](LICENSE).
