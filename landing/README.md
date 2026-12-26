# Stage Fear to Stage Power: registration landing page

A single static page (HTML, CSS, a little JavaScript). No build step, no backend, no third-party scripts.
It is separate from the main Next.js website in the rest of this repository.

## Preview on your computer
Double-click `index.html`. Or, to see it exactly as a web server shows it, run this inside the `landing` folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Publish free on GitHub Pages
1. Merge this folder into the `main` branch.
2. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. **Actions → Landing page → Run workflow**.

The page appears at https://speakwithrakib.github.io/speak-like-a-leader-website/
After this, every change to `landing/` on `main` is published automatically.

**Facebook preview:** after publishing, or after changing the share image, paste the address into the
[Sharing Debugger](https://developers.facebook.com/tools/debug/) and press *Scrape Again*.

**Own domain:** change the address in the four tags marked `ADDRESS` in `index.html`.

## Common edits (all in `index.html`)
| What | Search for |
|---|---|
| Class start date and time | `To Be Announced`, and `শিগগিরই জানানো হবে` in the FAQ |
| Special / regular fee | `2,000` / `6,000` (also in the WhatsApp message link, as `2%2C000`, and in `assets/images/og-image.jpg`) |
| Payment number | `01870206264` (both the visible number and `data-copy`) |
| WhatsApp number | `01912984133` and `8801912984133` |

## Files
- `assets/images/`: hero (desktop and mobile), trainer portrait, `og-image.jpg` for social sharing
- `assets/icons/`: placeholder "SL" favicon; replace with the final logo when ready
- `assets/fonts/`: Noto Sans Bengali and Manrope, served from this site (open licence, included)

Icons: [Lucide](https://lucide.dev) (ISC licence); WhatsApp mark from [Simple Icons](https://simpleicons.org).

## How registration works
Payment and admission are manual: the visitor sends money, sends the screenshot and name on WhatsApp,
and you reply with the confirmation. The page never claims that a payment was received or verified.
