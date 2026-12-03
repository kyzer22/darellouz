# Darellouz — Bakery &amp; Patisserie

A single-page landing site for a small neighbourhood bakery. Plain static
HTML, CSS and a little JavaScript — no build step, no framework, no images to
load (the artwork is inline SVG, so the page is fully self-contained).
Three photo slots are wired up — drop the real shots into `assets/` with the
names below and they replace the illustrations automatically.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | The whole page, including the SVG illustrations |
| `assets/styles.css` | All styling (responsive, mobile menu at 720px) |
| `assets/app.js` | Mobile nav toggle, photo swap-in, footer year |

## Photos

Save these files into `assets/`, keeping the exact names. Until a file is
there, its panel keeps the drawn illustration, so nothing ever looks broken.

| File | Where it appears | Shoot it as |
| --- | --- | --- |
| `assets/hero.jpg` | Large panel at the top, next to the headline | Tall/portrait crop, shopfront or counter, ~1200 × 1500 px |
| `assets/sourdough.jpg` | Panel beside "The daily bake" | Square-ish close-up of a loaf, ~1200 × 1500 px |
| `assets/pastries.jpg` | Panel in the "Visit" section | Square, pastries or coffee on the counter, ~1200 × 1200 px |

JPG, sRGB, under ~800 KB each is plenty. They are cropped to fill the panel
(`object-fit: cover`), so keep the interesting part near the centre.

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
- Photos: `assets/hero.jpg`, `assets/sourdough.jpg`, `assets/pastries.jpg`.
