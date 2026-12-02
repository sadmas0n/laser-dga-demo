# Laser DGA — website concept

A responsive English/Russian website concept based on [laser-dga.com](https://laser-dga.com/). Built with Vite: a vanilla JavaScript/CSS home page plus React/TypeScript/Tailwind product and component-demo pages. No backend, accounts, cookies or analytics.

## Run locally

Requires Node.js 22.12+ (Node.js 24 recommended).

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Vite. Opening `index.html` directly from the file manager does not run the application correctly.

## Validate

```sh
npm run build
npx playwright install chromium
npm test
npm audit
```

The browser tests cover 18 layout combinations (nine widths × two languages), navigation, interactive charts, technical information, form validation, hostile text input, email encoding, downloads, privacy, CSP, keyboard navigation, automated accessibility checks, normal and reduced motion, SVG icons and no-JavaScript content visibility.

## Publish

The `.github/workflows/pages.yml` workflow builds, audits, tests and publishes `dist/` on pushes to `main`. Enable **Settings → Pages → Source → GitHub Actions**. The intended URL for this repository is `https://sadmas0n.github.io/laser-dga-demo/`.

Relative asset URLs support GitHub Pages project paths. Only compiled website files and public assets enter the deployment artifact. Source research, local screenshots and development dependencies are excluded from the website.

## Demo behavior

- EN/RU content switch; mobile navigation; expandable technology explanation.
- Illustrative MAYAK chart with gas and period selection. Data and interface are a design concept, not live telemetry or the official MAYAK application.
- Contact form validates and prepares a message locally. The user can open their email application or download the text. The demo does not send an email automatically.
- Technical characteristics are summarized from the source website; exact ranges and configurations require manufacturer confirmation.
- The site includes `noindex, nofollow` because it is a demo.

See [security audit](docs/SECURITY-AUDIT.md), [design decisions](docs/DESIGN.md), [motion and icons](docs/MOTION.md), and [asset credits](docs/ASSETS.md).

## Product and component pages

- `tcim-mayak.html`: full TCIM MAYAK product content in English/Russian, original illustrations and image enlargement.
- `template-demo.html`: the supplied React template integrated as a reusable component.

See [React setup](docs/REACT-SETUP.md) and [original content mapping](docs/MAYAK-CONTENT.md).

## Standalone site pages

The home page now uses the supplied React Hero in a white/red theme. Every page shares the screenshot-matched navigation. Technology, About us, Contacts and TCIM MAYAK are independent pages. Source mapping: [docs/PAGES.md](docs/PAGES.md).
