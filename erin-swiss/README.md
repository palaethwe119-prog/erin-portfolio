# Erin — Palae Thwe

Swiss editorial edition of the 29-page portfolio, with 19 projects. The original 146 WebP assets, page URLs, printed contact details and project descriptions are retained. The separate Next.js template in the parent repository is independent.

## Run

The complete download includes the ready-to-open site in dist. Extract the ZIP first, then open dist/index.html. There are no client dependencies, remote fonts or tracking scripts.

For development, install Node.js 22 or newer. In the erin-swiss directory run

    node build.cjs
    node verify.cjs

For a local HTTP preview with Python 3 installed, run

    python -m http.server 8000 --directory dist

Open http://localhost:8000. Rebuild after editing the source. The build copies assets and writes all static HTML into dist.

## Artwork setup for a GitHub checkout

If art/ is missing, copy the art folder from the full Swiss download into erin-swiss, beside build.cjs. The same WebP files are also available in site/art in the original Erin-Figma-Portfolio ZIP. The compiler checks the manifest before publishing. Keep the hashed filenames.

## Structure

- content.json contains the source text, image manifest, crop geometry and page order.
- build.cjs renders shared components, categories and individual project layouts.
- mark.html contains the portfolio mark from the supplied design.
- style.css defines the grid, typography, responsive breakpoints and motion.
- site.js handles filters, swipe navigation, slides, artwork zoom, keyboard shortcuts and the email draft.
- verify.cjs checks generated links, IDs and image coverage. No third-party modules are needed.

## Deployment

Set the hosting project root to erin-swiss, the build command to node build.cjs && node verify.cjs and the output directory to dist. Alternatively upload only the contents of dist to a static host. On GitHub Pages, serve that output from a Pages deployment workflow. Never publish the whole repository as the document root.

## Before launch

The form validates fields and opens a mail draft. A visitor must send it through their email app. The original footer prints PALAETHWE@119GMAIL.COM while the Contact page and email actions use palaethwe119@gmail.com. Confirm the preferred spelling before publishing. Video and document links depend on their owners' access settings.

The original desktop frames were translated into a 12-column grid, with a four-column mobile layout. The portrait and work slides use left and right controls. Enter opens an artwork, arrow keys move through the gallery, and Escape dismisses it. Reduced motion follows the browser preference.
