# Three Eyes design system

"Nordic calm" (brand brief §4). One set of tokens and components for the website, the platform and the PDF report.

## Use

```css
@import "@three-eyes/design-system/styles.css"; /* font + tokens + base + components */
```

Icons: `import { icons, iconSvg } from "@three-eyes/design-system/icons"`.

## Colour

| Token | Hex | Use | Contrast |
|---|---|---|---|
| navy-900 Fjord navy | #1B2A41 | Text, primary action, dark surfaces | 13.3:1 on birch-50 |
| birch-50 Birch white | #F7F5F0 | Page background | |
| birch-100 | #EFECE4 | Alternate sections | |
| moss-600 Moss green | #3D7A57 | Brand accent. Text only on birch-50 | 4.7:1 on birch-50 |
| moss-700 | #336D4C | "Verified" text on any light surface | 5.2:1 on birch-100 |
| moss-300 | #7BC29A | "Verified" and accent on navy | 6.9:1 on navy |
| stone-600 | #5E646E | Secondary text, "Not verified" | 5.5:1 on birch-50 |
| stone-400 | #A3A8B0 | Borders on light. Never text on light | 2.2:1 |
| clay-600 / 300 | #A63D32 / #E8A598 | Errors, light / dark | 5.8:1 / 7.1:1 |
| ochre-600 / 300 | #8A5A12 / #E3B66B | Notices, light / dark | 5.4:1 / 7.7:1 |
| fjord-600 / 300 | #2F5D8A / #8FB4DA | Info and focus, light / dark | 6.3:1 / 6.7:1 |

Components use semantic tokens (`--te-text`, `--te-surface`, `--te-verified` ...). Any section can be set on navy with `data-surface="inverse"`.

## Type

Albert Sans (variable, OFL, self-hosted, covers all nine languages including Baltic and Polish characters). Geometric with a Scandinavian origin. Fluid scale from `--te-text-xs` to `--te-text-4xl`. Body 17px, line height 1.6, measure 64ch.

## Shape, space, motion

4px spacing base. Radii 4 / 8 / 16. Shadows only on floating elements. Motion 120–420ms with one easing curve, and none when the user prefers reduced motion.

## Logo

`src/logo/`: two circles overlap to form an eye, and the pupil is the third circle. Three perspectives, one truth. Colour, inverse and mono versions.
**Working mark.** A brand designer should refine it and draw the wordmark before launch, after the trademark clearance.

## Status

Verification has two statuses only: Verified (moss, check icon) and Not verified (stone, dash icon). Always icon and word, never colour alone.
