# Motion proposals awaiting user approval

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
