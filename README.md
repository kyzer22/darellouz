# Darellouz — Bakery &amp; Patisserie

A single-page landing site for a small neighbourhood bakery. Plain static
HTML, CSS and a little JavaScript — no build step, no framework, no images to
load (the artwork is inline SVG, so the page is fully self-contained).

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | The whole page, including the SVG illustrations |
| `assets/styles.css` | All styling (responsive, mobile menu at 720px) |
| `assets/app.js` | Mobile nav toggle + footer year |

## Running it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publishing

The site is static and sits at the repository root, so **GitHub Pages** can
serve it directly: Settings → Pages → Source "Deploy from a branch" →
branch `main`, folder `/ (root)`. `index.html` is the landing page it opens.

Any static host works the same way (Netlify, Cloudflare Pages, Vercel) —
point it at this folder and use `/` as the publish directory.

## Editing

- Copy: all text lives in `index.html`.
- Colours and type: the `:root` block at the top of `assets/styles.css`.
- Prices: the `.price-list` in `index.html`.
