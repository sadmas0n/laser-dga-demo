# Security audit — 2026-12-02

Scope: the new static website, built files, client-side form, dependencies and deployment configuration. This is a source review and local browser verification, not a penetration test of the original laser-dga.com or of GitHub infrastructure.

## Results

No unresolved high or critical findings were identified in the reviewed implementation. `npm audit` reported zero known vulnerabilities at the time of verification. The dedicated TCIM MAYAK and template-demo pages include bundled React and class utilities; the existing home page remains vanilla JavaScript. These runtime packages are self-hosted, use no API keys and were included in the dependency audit.

| Area | Verification and result |
| --- | --- |
| Secrets | No API tokens, passwords, private keys or environment files are required. `.env*`, local research and development output are excluded from version control. |
| Cross-site scripting | Form values enter the DOM through `textContent` only. Translations are fixed strings rendered using a restricted element builder. An HTML/onerror payload was verified to remain literal text and did not execute. |
| Content Security Policy | Meta CSP restricts scripts, styles, fonts, images and connections to the same origin; disables objects, external base URLs and form submission. No `unsafe-inline` or `unsafe-eval`. An injected inline script was blocked in the production browser test. |
| Input validation | Native required/email/length constraints plus whitespace rejection. Mail subject/body are URL encoded separately. Header-like text in a message cannot introduce extra mail parameters. |
| Personal data | Form is processed in memory only, cleared on close, never logged, saved in browser storage or submitted to a server. Download/email handoff is initiated by the visitor. |
| Network requests | Browser verification confirmed no third-party requests, failed resources or JavaScript errors during normal page loading. Images and fonts are self-hosted. |
| Links | External new-tab links use `noopener noreferrer`. Email recipient is a fixed public company address. |
| Storage/authentication | No cookies, local/session storage, accounts, authenticated APIs, database, file uploads or payments. SQL injection, CSRF, account authorization and API rate limiting are not applicable to this implementation. |
| Dependencies | Lockfile is committed; CI uses `npm ci` and audits dependencies. Dependabot covers npm packages and GitHub Actions. |
| Deployment | Only `dist/` is uploaded. Official actions are pinned to full commit SHAs. Build job has read-only contents access; the deployment job has only Pages and OIDC permissions. Checkout credentials are not persisted. |

## Remaining constraints

1. GitHub Pages does not expose per-repository custom HTTP header configuration. Meta CSP cannot enforce `frame-ancestors`; this static demo therefore does not claim anti-framing protection. If future versions add sensitive actions or a backend, use a host/proxy that supports response headers, enforce `frame-ancestors`, and review the new backend separately.
2. HTTPS and provider logging must be checked on the actual published URL after deployment. GitHub may record visitors' IP addresses; the demo privacy text discloses this. Local tests do not audit the hosting provider.
3. The form depends on a configured email application for the mailto handoff. A local text download is offered as a fallback. It does not claim successful delivery.
4. Dependency audit reflects advisories known on the audit date and is not proof of absence of all vulnerabilities.

## Reproduce

```sh
npm ci
npm run build
npx playwright install chromium
npm test
npm audit
```

The browser suite includes responsive and accessibility checks as well as security behavior. Public hosting is verified separately in the deployment notes.

## React and TCIM MAYAK update

The added React pages retain the same strict CSP. The supplied template’s external image/font requests and inline style block were replaced with local assets and external CSS. Original MAYAK figures are self-hosted. TypeScript checking, direct page navigation, EN/RU content, mobile menus, image dialogs and automated accessibility checks are included in validation. No remote integrations, authentication or server data storage were added.

## Standalone pages and home integration

Technology, About us and Contacts retain the strict CSP and self-hosted assets. The Contacts form renders its draft as escaped text, URL-encodes mail parameters and keeps the recipient fixed. It uses no server or persistent storage. The shared navigation and actual home React integration are covered by responsive, language, accessibility, motion and browser error checks. The expanded suite contains 19 scenarios, including hostile input and text download for the new form.

## Data image inspector

The shared inspector accepts only same-origin image URLs from application-owned buttons. Captions are assigned as text, never HTML. Image sizing uses native width attributes and external styles, retaining the strict CSP. No third-party image service, data upload or persistence was added. High-resolution originals are fetched only on inspection. Dialog focus trapping, Escape dismissal and mobile accessibility are tested; the full suite now has 22 tests.

## Color and motion review update

Motion is bundled only into the isolated motion-preview.html review page. Examples have finite playback, reduced-motion handling, visibility cleanup and no telemetry. Accept/revise choices stay in React memory and can be downloaded as text. No external submission or actual approval occurs from a preview control. Existing product motion remains pending user approval of these proposals.

## Approved product motion

The user subsequently supplied an explicit review report approving ten proposals. Motion is now also used on the product pages for those approved effects. No external calls, storage or telemetry were added. The existing strict CSP remains unchanged. Mobile-menu and image-inspection animation revisions are pending user clarification; their current behavior is retained. The suite now contains 27 passing scenarios, including rapid chart interruption and draft feedback.
