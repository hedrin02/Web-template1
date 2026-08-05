# Vela — dithered lab-site template

A Next.js template for a single-page lab site: hero + projects + team + manifesto + token + contact, with Floyd–Steinberg dithered classical figures on a brand-blue field (`#0404F1`).

Placeholder brand: **VELA** / **$VELA**. Swap names, copy, links, and logos; keep the stage and section rhythm.

## Stack

- Next.js 16 (App Router) + React 19 + Tailwind CSS v4
- Display: PP Mondwest (local) · Body: Geist Mono
- Desktop: fixed Caesar field + side figures opposite the text
- Mobile: soft blurred hero field, centered copy

```bash
npm install
npm run dev
```

## Customize

| What | Where |
|------|--------|
| Wordmark / ticker | `page.tsx`, `nav.tsx`, `article.tsx`, `token/`, `scripts/make-logo.py` (`TEXT`) |
| Projects | `page.tsx` + `src/app/projects/*` |
| Team | `page.tsx` + `src/app/team/page.tsx` |
| Social links | `page.tsx`, `contact/page.tsx` |
| Colors | `src/app/globals.css` (`--background`, `--foreground`, `--muted`) |
| Favicon / logo | `python scripts/make-logo.py` |

## Dithering process

Section art is not CSS-filtered noise. Source paintings live in `assets/sources/`; served outputs live in `public/*-dither-fine.png` (plus `BG-nous.png` for the hero field).

### Pipeline (figures / cutouts)

1. **Remove background** — `rembg` (or manual mask) so only the subject remains.
2. **Hard alpha** — threshold the mask so edges are binary, not soft gray.
3. **Keep blobs** — drop tiny speckles; keep the main silhouette (and any pieces you care about, e.g. coins in hand).
4. **Optional erode** — shrink alpha 1px to kill fringe before compositing.
5. **Composite on brand blue** — paste the cutout onto `#0404F1` so the dither has a solid field.
6. **Tone** — autocontrast + light unsharp so midtones have something to dither.
7. **Upscale (Lanczos)** — usually ×2 so the dither cell is finer relative to the figure.
8. **Floyd–Steinberg** — error-diffusion dither to pure black / white.
9. **Map palette** — black → `#0404F1`, white → `#FFFFFF`.
10. **Strip white edge** — any white pixel touching blue becomes blue (removes a common 1px halo).
11. **Nearest upscale** — usually ×2 so pixels stay crisp in the browser (`image-rendering: pixelated`).

### Pipeline (full-scene hero)

Same as above from step 6, but **skip rembg / cutout**. Example: Caesar → `public/BG-nous.png`. Mobile uses a softer `BG-nous-mobile.png` (blurred in CSS on small screens).

### Script

```bash
pip install pillow numpy rembg

# Cutout figure → section art
python scripts/dither.py assets/sources/contact.png public/contact-dither-fine.png

# Full scene hero (no rembg)
python scripts/dither.py assets/sources/caesar.png public/BG-nous.png --full-scene
```

Wire outputs in `src/app/components/background-stage.tsx` (`sections[].src`) and `globals.css` (`.bg-layer` / mobile blur).

### Logo

```bash
pip install pillow fonttools
python scripts/make-logo.py
```

Renders `public/logo.png`, `public/logo.svg`, favicon, and apple-touch icon from Mondwest using `TEXT` in the script.

## License

This template is dedicated to the public domain under [CC0 1.0 Universal](LICENSE).

Third-party exceptions (not covered by CC0):

- PP Mondwest is a commercial typeface. Confirm you have rights before publishing a public fork.
- Source paintings in `assets/sources/` are reference art; replace with assets you own or have license to use.
