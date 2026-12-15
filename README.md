# ezine-website

The LASA Ezine site, built with Astro as a static site and deployed to Cloudflare Workers at
`ezine.vaultless.dev`.

## Commands

```bash
npm install
npm run dev       # local preview at http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/ locally
npm run deploy    # build, then wrangler deploy
```

## Writing a story

Stories are Markdown files in `src/content/stories/`. Add a file, fill in the frontmatter, write
the body in Markdown, and the page is generated at `/stories/<filename>/`.

```yaml
---
title: The headline
dek: One or two sentences that sit under the headline.
section: Policy          # Policy, Ethics, Hardware, Code, Robotics, Culture
readMinutes: 7
date: 2026-12-08
order: 2                 # 1 is the lead story in the hero, the rest fill the grid
author: Staff writer     # defaults to Staff writer
notes:                   # optional endnotes, plain HTML inside quotes
  - '<b>1.</b> First note.'
---
```

The story with `order: 1` takes the hero on the home page, and every other story fills the grid
below it in order.

## Design system

Everything lives in `src/styles/global.css` as tokens at the top of the file:

- `--page` `#172a3a`, `--deep` `#004346`, `--ink` `#eef5f7`, `--body` `#c1d5dc`,
  `--muted` `#95b8c5`
- `--accent` `#09bc8a`, used on link hover, the primary button, the focus ring and the reading
  progress bar
- three translucent tiers, `--glass`, `--glass-strong` and `--glass-deep`, over a soft shadow
  scale `--shadow-1` to `--shadow-3`; layering comes from those two sets, not from decoration
- one radius scale, `--r-xs` `10px` through `--r-xl` `40px`
- one fluid spacing ramp, `--pad` and `--gap`, plus `clamp()` inside each component, so spacing
  and type scale with the viewport instead of jumping at breakpoints
- one typeface, Archivo (self hosted variable font in `public/fonts/`), used from 10px labels to
  68px headlines

Motion is limited to three things: hover lifts on cards and buttons, the scroll reveal driven by
`fillVisible` in `src/scripts/app.ts`, and the article progress bar. Page navigation uses Astro's
`ClientRouter` for a crossfade between pages. Everything stops under `prefers-reduced-motion`.

Any text colour you change must keep a contrast ratio of at least 4.5:1 against `--page` and the
translucent surfaces it sits on.

## Deploying

`wrangler.jsonc` publishes `dist/` as a Worker with static assets and binds the custom domain
`ezine.vaultless.dev`. Because `vaultless.dev` is already on the same Cloudflare account, the first
`npm run deploy` creates the DNS record and the certificate on its own.

The Worker has no script: it only serves files. `not_found_handling: "404-page"` makes Cloudflare
serve `dist/404.html` for unknown paths.

To deploy from CI instead of a laptop, set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` and
run `npm run build && npx wrangler deploy`.
