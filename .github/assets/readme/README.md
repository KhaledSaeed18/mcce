# README feature map

The README uses `../mcce-feature-map.webp`, a static 1600 × 690 picture exported at 2x
(3200 × 1380). It sits below the README header (icon, name, summary, links) and lists the site's
features in the four groups of the README's Features section: Files, Program, Tools, and
Everywhere. It follows the MCCE icon family: the cream dotted ground, ink outlines, Archivo Black
and Space Grotesk, and one palette colour per group. It uses text rather than screenshots so it
stays sharp and does not age with the interface.

The editable source is `feature-map.html` with `feature-map.css`, and fonts come from the
project. When a feature is added or renamed, update the matching item here and in the README's
Features section together, then update the picture's `alt` text in the README.

Knip excludes `feature-map.css` because the standalone HTML consumes it outside the application
dependency graph. Biome still checks the stylesheet.

To refresh the picture, install the project's dependencies, serve the repository root with
`python3 -m http.server 8765 --bind 127.0.0.1`, and open
`http://127.0.0.1:8765/.github/assets/readme/feature-map.html`. Wait for the fonts to load,
capture the `.canvas` element at a 1600 px wide viewport and a device scale factor of 2, and
export a single-frame WebP to `../mcce-feature-map.webp`. If the height changes, update `height`
in the README to match. The HTML is an asset source, not a site route.
