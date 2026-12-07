# Brand mark

The site's mark is one member of the MCCE icon family. Every member keeps the
same frame and changes only its hub and its corner mark.

## Frame (shared by the family)

- A 512 x 512 view box with a cream tile (`#fff7e8`): 480 wide, corner radius
  70, with an ink outline (`#1a1815`) 18 units wide.
- The four-node cross. Spokes are 16 units wide. Nodes are 70 units square, with
  corner radius 14 and a 12-unit outline: red `#e63946` at the top, yellow
  `#ffdc58` on the right, mint `#01ffcc` at the bottom, purple `#c4a1ff` on the
  left.
- Ink outlines on every shape. No gradients, no shadows, no text.

## This site

| Part        | Shape                                             |
| ----------- | ------------------------------------------------- |
| Hub         | an orange (`#ff9f1c`) browser window: the website |
| Corner mark | a purple globe, top right                         |

The plain orange square hub, with no corner mark, belongs to the organization.

## Files

- `mark.svg`: the mark without its tile, cropped to `52 52 408 408`. The README
  showcase uses it.
- `og-image.svg`: the source of `public/og-image.png`.
- `social-preview.png`: 1280 x 640, the repository's social preview on GitHub
  (Settings, General, Social preview). It follows the family's card: the icon,
  a label, the name, one line, and "Part of MCCE Lab".
- `public/favicon.svg`: the full tile. Every PNG and the ICO come from it.
- `public/mask-icon.svg`: the one-colour Safari pinned-tab version. The window
  keeps its content area cut out so it still reads as a window.
- In the app, `src/components/brand/` draws the window and the globe once, in
  the 512 grid, for `LogoMark`, `LoadingMark`, and the About page's animated
  mark.

## Regenerating the rasters

From the repository root, with `rsvg-convert` and ImageMagick installed:

```sh
rsvg-convert -w 16 public/favicon.svg -o public/favicon-16x16.png
rsvg-convert -w 32 public/favicon.svg -o public/favicon-32x32.png
rsvg-convert -w 48 public/favicon.svg -o /tmp/favicon-48.png
rsvg-convert -w 192 public/favicon.svg -o public/icon-192.png
rsvg-convert -w 512 public/favicon.svg -o public/icon-512.png
magick public/favicon-16x16.png public/favicon-32x32.png /tmp/favicon-48.png public/favicon.ico
```

`apple-touch-icon.png` (180) and `icon-512-maskable.png` (512) are the mark
without its tile on a full cream square, saved without alpha. The maskable
version scales the art to 0.76 around the centre so the globe stays inside the
circular safe zone.

`public/og-image.png` is rendered from `og-image.svg` in headless Chrome at
1200 x 630, with the site's own Archivo Black and Space Grotesk files loaded
through `@font-face`, because `rsvg-convert` on macOS only sees installed system
fonts. The SVG names the Space Grotesk weights "Space Grotesk Sharp Medium" and
"Space Grotesk Sharp Bold"; map both to the variable font at weights 500 and 700.
