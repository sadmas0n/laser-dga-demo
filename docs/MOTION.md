# Motion and icons

The site uses the native Web Animations API and IntersectionObserver. No animation dependency or emoji font is loaded.

- The hero enters in a short sequence with a 70ms stagger. It completes once.
- Sections reveal once when entering the viewport. Only content below the first viewport is prepared for reveal, and only after the observer exists. The initial HTML remains visible without JavaScript.
- The spectroscopy curve draws once. There is no infinite decorative animation or background timer.
- Gas and period changes interpolate the chart's actual points, and rapid changes continue from the current curve rather than queuing transitions.
- The mobile menu, modal dialogs, accordion text and enquiry preview have short transitions. Menu and dialog exits remain interruptible; focus stays in the dialog until it closes.
- Buttons, icons and image hover effects use short, bounded feedback. Image effects apply only to fine pointers with hover support.
- `prefers-reduced-motion` disables movement. Switching it on also cancels running animations, exposes pending sections and completes active chart changes. Content and controls remain available.
- Closing, expansion, confirmation, external navigation and the MAYAK section use inline SVG paths. Decorative text arrows, star symbols and text-based checkmarks were removed. The checklist uses CSS-drawn marks.

Motion is scoped to opacity and transforms, apart from the bounded SVG curve draw and interactive chart interpolation. No layout property is animated, and no global scroll animation loop runs.

Verification includes normal motion, rapid menu toggles, chart changes, dialog dismissal, changing the reduced-motion preference, both languages, mobile layout and no-JavaScript content visibility.
