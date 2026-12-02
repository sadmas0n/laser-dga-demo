## Supplied footer

components/ui/footer.tsx adapts the pasted footer to React/Vite using normal anchors, siteLinks and lucide-react. All seven entrypoints include it. Its links point to real site/contact destinations and the existing demo privacy dialog. No Next.js runtime is required. footer-demo.tsx exports DemoOne.

# React component integration

The original site used vanilla JavaScript with Vite. React, TypeScript, Tailwind CSS and a shadcn-compatible structure are integrated. The home page mounts the supplied React Hero and common Navigation while retaining existing product interactions.

## Locations

- `components/ui/saa-s-template.tsx`: integration of the supplied Navigation, Hero and inline Button component.
- `components/ui/demo.tsx`: requested demo import using `@/components/ui/saa-s-template`.
- `src/template-demo.tsx` and `template-demo.html`: an independently reachable component demonstration.
- `src/mayak-app.tsx`, `src/mayak-content.ts` and `tcim-mayak.html`: the dedicated bilingual product page using the configurable component.
- `src/react.css`: Tailwind entry, locally hosted font declarations and React-page styling. It is not loaded by the vanilla home page.
- `src/home-hero.tsx` and `src/home-hero.css`: actual home integration, with a white/red theme and scoped CSS.
- `src/site-navigation.ts` and `src/navigation.css`: common routes and navigation appearance.
- `src/information-pages.tsx`: standalone Technology, About us and Contacts pages. See `docs/PAGES.md` for sources.
- `components.json`: shadcn configuration. `@/components/ui` resolves to the root `components/ui` folder; `@/lib/utils` provides `cn` through clsx and tailwind-merge.
- `tsconfig.json`: strict JSX/TypeScript checking and root `@/*` import mapping.

Using `components/ui` keeps reusable components discoverable and matches the configured shadcn CLI aliases. Project-specific page content remains under `src/`.

## Run and check

```sh
npm ci
npm run dev
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

Open `/tcim-mayak.html` for the product page and `/template-demo.html` for the supplied component demo. Vite builds all three HTML entry points, with relative assets compatible with GitHub Pages.

Dependencies were installed with:

```sh
npm install react react-dom clsx tailwind-merge
npm install -D typescript @types/react @types/react-dom @types/node tailwindcss @tailwindcss/vite @vitejs/plugin-react@5
```

The existing project is configured manually following the official Vite, Tailwind and shadcn setup. Future shadcn components can be added from this checkout with `npx shadcn@latest add button`; review generated changes before replacing the template's existing inline Button.

## Integration adjustments

The supplied React structure, memoized Navigation/Hero, forwardRef Button variants, SVG menu icons, centered hero and image/glow composition were retained. Content and navigation are configurable through typed props. The product page uses original Laser DGA materials and the requested black/red palette; the separate demo retains the supplied template headline and illustration.

Remote CDN images were downloaded and self-hosted. The template's inline styles, inline style block and Google Fonts import were moved to external CSS/project fonts to preserve the strict CSP. The project keeps Manrope, including Cyrillic support. Generic sign-in/signup controls were replaced with actual project navigation because this static site has no authentication service.

The React plugin is used for production builds. Development uses Vite's TSX transform without the inline Fast Refresh preamble, so the existing CSP remains intact. No `unsafe-inline` or `unsafe-eval` was introduced.

References: [Tailwind with Vite](https://tailwindcss.com/docs/installation/using-vite), [shadcn Vite setup](https://ui.shadcn.com/docs/installation/vite).
