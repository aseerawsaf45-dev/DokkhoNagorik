# DokkhoNagorik logo: usage guide

## The mark
The **Stitched D**: a D whose bowl is three running stitches. It borrows the kantha thread that runs through the
site, where the stitch line traces money and progress, and reads as milestones paid one after another.

Construction (256-unit grid): stem and bars 36 units thick, bowl radius 88 (outer) / 52 (inner), two stitch gaps
16 units wide with parallel sides, the middle stitch overshoots by 2 units so the round edge reads as wide as the flat
stem. The mark is nudged 4 units right of centre on purpose to balance the heavy stem.

## Files (`brand/logo/final`)
| Use | File |
|---|---|
| Symbol, master | `dokkhonagorik-symbol.svg` |
| Symbol, 16–24 px (heavier strokes, wider gaps) | `dokkhonagorik-symbol-small.svg` |
| Horizontal lockup | `dokkhonagorik-horizontal.svg` |
| Stacked lockup | `dokkhonagorik-stacked.svg` |
| Wordmark alone | `dokkhonagorik-wordmark.svg` |
| One-colour versions (ink, white, paddy) and PNGs | `symbol/`, `horizontal/`, `stacked/` |
| Favicon tile and web icon set | `dokkhonagorik-favicon-tile.svg`, `web/` |
| App and PWA icons | `symbol/apple-touch-icon.png`, `symbol/icon-*.png`, `symbol/maskable-512.png` |
| Presentation board | `presentation.html`, `slides/` |

In the codebase: `src/components/shared/LogoMark.tsx` (inline, takes `currentColor`), `src/app/favicon.ico`,
`src/app/icon.svg`, `src/app/apple-icon.png`, `src/app/manifest.ts`, `src/app/opengraph-image.tsx`.

## Colour
| Name | HEX | RGB | Use |
|---|---|---|---|
| Paddy | `#1C6B48` | 28 107 72 | Primary mark colour, app icon tile |
| Ink | `#12261E` | 18 38 30 | Mark on light backgrounds where green is not wanted, wordmark |
| Field | `#EEF2EC` | 238 242 236 | Preferred light background |
| White | `#FFFFFF` | 255 255 255 | Mark on paddy, ink or photos |

CMYK and Pantone matches still need a print proof: [FILL IN after proofing].
Paddy is 6.5:1 against white and 5.7:1 against field, so the mark and paddy text pass WCAG AA.

## Typeface
Wordmark: Anek Bangla, weight 600, width 87, converted to outlines (SIL Open Font License, which allows logo use).
Interface text: Instrument Sans. Bangla text: Anek Bangla.

## Clear space and minimum size
- Clear space on every side: the width of the stem (36/256 of the symbol height). Nothing else enters it.
- Minimum size: symbol 16 px on screen, 6 mm in print. Below 24 px use the small-size file.
- Horizontal lockup: at least 120 px wide on screen. Below that, use the symbol alone.

## Approved backgrounds
- Paddy or ink mark on white or field.
- White mark on paddy, ink, or a calm, dark part of a photo.
- In the browser tab and on app icons, always the white mark on the paddy tile.

## Don't
- Don't close, add or move the stitch gaps, or round their ends.
- Don't stretch, rotate, outline, or add shadows, glows or gradients.
- Don't set the wordmark in another font or re-type it; use the outlined file.
- Don't put the ink mark on dark backgrounds or the paddy mark on busy photos.
- Don't recolour the mark outside the palette above.

## Open items
- Trademark search with the Department of Patents, Designs and Trademarks (DPDT), Bangladesh, before public launch.
  This kit is not a clearance.
- Print proof of paddy green on coated and uncoated stock; record CMYK and Pantone values above.
- A thinner white version for very small reversed print, if proofing shows the white mark filling in.
