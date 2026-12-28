# rgjr.github.io

My portfolio, live at [rgjr.github.io](https://rgjr.github.io/). Pick what you're hiring for, and the page answers with the work I've done that matches.

Built with React, strict TypeScript, and Vite, and hosted on GitHub Pages.

## How it works

- **Topics have links.** [`/?for=backend`](https://rgjr.github.io/?for=backend) opens on Backend. Choosing a topic updates the address without adding to the browser history, so the Back button still leaves the site.
- **Light and dark mode** follow your system until you use the button, and then your choice is remembered. A small script applies it before the page is drawn, so the wrong colors never flash.
- **All the copy lives in one typed file**, [`src/content.ts`](src/content.ts).
- **No router, state library, or component library.** The page is small enough not to need them.

## Run it

You'll need Node.js 26, the version CI uses.

```bash
npm install
npm run dev
```

## Test it

```bash
npm run lint
npm run typecheck
npm test
```

The browser tests check the saved theme, and scan for accessibility problems in both light and dark mode:

```bash
npx playwright install chromium
npm run test:e2e
```

All of these run on every pull request.

## Design notes

[`SPEC.md`](SPEC.md) covers what the site does and why. [`docs/DESIGN.md`](docs/DESIGN.md) covers how it looks.
