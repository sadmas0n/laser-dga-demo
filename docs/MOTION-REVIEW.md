## Final image presentation

At the user’s request, all photographs, charts and animations are displayed inline at responsive sizes. There is no detail viewer, zoom, image link or inspection button, including the hero and motion gallery. Original animations play inline when reduced motion is off and use still frames when it is on. Earlier viewer descriptions below are superseded.

## Current implementation

The mobile menu uses Motion panel fades and staggered links, supports interruption and touch, and respects reduced motion. Image viewing is simplified to Zoom in / Fit to screen and Close, with image-click zoom and keyboard shortcuts. All review-page text is English and example 12 demonstrates page content changes. This supersedes earlier pending #05 / #10 and bilingual notes below.

# Motion proposals awaiting user approval

## Current approval state

The user's downloaded review report approves 01, 02, 03, 04, 06, 07, 08, 09, 11 and 12. These ten treatments are now integrated into the product pages. Items 05 (mobile menu) and 10 (image inspection) were marked for revision; their proposed animation treatments remain unimplemented pending clarification. The existing functional menu and image inspector are preserved.

Shared implementation: `src/approved-motion.js`, `src/approved-motion.css`, the React Hero and Navigation. Section reveals run once, metrics retain final values, chart paths are interruptible and have matching commands, and prepared drafts receive visual feedback without claiming email delivery. Reduced-motion mode uses short fades. Observer/listener cleanup and background settling are included. Product-page accessibility checks await animation completion before measuring contrast.

The earlier proposal description below is retained as design context; its initial "not integrated" statement is superseded by this approval state. The live review page reflects the imported choices. The complete validation suite contains 27 scenarios.

The user requested colored metrics and photographs, smoother motion, and a separate example of each proposed animation before approval. Source colors are restored immediately. The twelve new animation treatments are isolated at `motion-preview.html`; they are not integrated into product pages yet.

| ID | Proposal |
| --- | --- |
| 01 | Hero headline, copy and photograph sequence |
| 02 | One-time section/card reveal |
| 03 | Button hover and press feedback |
| 04 | Navigation active underline |
| 05 | Mobile menu panel and item sequence |
| 06 | Stable-value metric reveal |
| 07 | One-time SVG line drawing |
| 08 | Interruptible gas-series change |
| 09 | Explanation/accordion content |
| 10 | Image inspection and zoom transition |
| 11 | Prepared email draft feedback |
| 12 | Page/language content change |

Each example has replay, accept and revise controls. Review choices stay in React memory until the page closes. A downloadable text report lets the user retain them; no review decision is silently sent or treated as approval.

Uses `motion/react`, shared tokens in `lib/motion-tokens.ts`, a scoped `useAnimate` hero sequence, equal-command SVG path morphs, finite animations and unmount cleanup. Background-tab samples are unmounted. Reduced motion removes transforms and caps fades at 120 ms; an additional preview checkbox permits inspection of that fallback. Slower playback is available. There are no drag gestures or continuous ambient effects.

References: the explicitly invoked `ecc:motion-advanced`, prerequisite `motion-foundations` and standard `motion-patterns`. API checks: https://motion.dev/docs/react-use-animate and https://motion.dev/docs/react-accessibility.

The color request supersedes earlier grayscale-only requirements for metrics and photography. Decorative background glow remains neutral. Gas series and typed measurement summaries use consistent hues; published values are unchanged. Motion code is loaded only by the review page.
