# Darellouz — Bakery &amp; Patisserie

A single-page landing site for a small neighbourhood bakery. Plain static
HTML, CSS and a little JavaScript — no build step, no framework.
The drawn illustrations stay as a fallback: drop the real photos into
`assets/` with the names below and they take over their panels automatically.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | The whole page, including the SVG illustrations |
| `assets/styles.css` | All styling (responsive, mobile menu at 720px) |
| `assets/app.js` | Mobile nav toggle, photo swap-in, footer year |

## Photos

Save these three files into `assets/`, keeping the exact names. Until a file is
there, its panel keeps the drawn illustration, so nothing ever looks broken.

| File | Where it appears | Shoot it as |
| --- | --- | --- |
| `assets/hero.jpg` | Large panel at the top, next to the headline | Tall/portrait crop, ~1000 × 1250 px |
| `assets/bake.jpg` | Panel beside "The daily bake" | Tall/portrait crop, ~1000 × 1250 px |
| `assets/counter.jpg` | Panel in the "Visit" section | Square crop, ~1000 × 1000 px |

JPG, sRGB, under ~800 KB each is plenty. They are cropped to fill the panel
(`object-fit: cover`), so keep the interesting part near the centre. Send more
photos later and the extra panels can get their own.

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
- Photos: `assets/hero.jpg`, `assets/bake.jpg`, `assets/counter.jpg`.
