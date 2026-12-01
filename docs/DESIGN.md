# Design and verification contract

Product: Laser DGA online dissolved gas analyzer and MAYAK diagnostic software. Audience: utility engineers, transformer asset managers and technical buyers. Primary action: prepare an enquiry about monitoring a transformer or fleet.

Direction: black/red original product branding, no green UI colors, restrained industrial design, white and neutral gray backgrounds, black sections and red actions, readable sans-serif typography, authentic equipment photos and a clear separation between hardware, measurement technology and diagnostic software.

Source observations: the original home page combines gas analyzer, laser spectroscopy and software in a long, visually inconsistent layout. Its specifications are embedded in images; the new technical summary is real selectable text. Navigation retains the original product/technology/MAYAK/about/contact subject areas. The homepage, technology, about and TCIM MAYAK pages supplied the product facts and public contact details.

Hierarchy: product purpose and contact action → supported capabilities → physical analyzer → TDLAS explanation → interactive software concept → engineering background → contact. No invented clients, testimonials or performance statistics were added.

Target viewports: 390×844 and 1440×1000 for visual inspection; regression coverage also includes widths 320, 360, 430, 768, 1024, 1280 and 1920. Every width is checked in English and Russian. On mobile: one-column sections, full-width chart, 16px form inputs, enlarged controls and a collapsible navigation menu.

Content states:

- Loading: static HTML provides content before JavaScript; explicit image dimensions and self-hosted fonts reduce shifting. Lower-page images are lazy loaded.
- Empty/error: native required/email validation, whitespace rejection and editable form fields. No external API or server-dependent loading state exists.
- Partial: chart data is explicitly illustrative; unconfirmed numerical specifications are omitted and manufacturer confirmation is requested.
- Success: “enquiry ready” explicitly says no email has been sent; offers email app and local text download.
- Permission: no account, browser permissions or remote data source is used. Sending remains a deliberate action in the user's own email application.

Evidence: local full-page and first-viewport screenshots in `docs/screenshots/` (not committed). Browser test output and detailed axe results are generated locally. Both languages, desktop/mobile modal states, focus behavior, reduced motion and resource loading are checked by the browser suite.
