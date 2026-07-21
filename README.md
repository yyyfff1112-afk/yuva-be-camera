# YUVA BE Camera

A premium camera, editing, and imaging platform.

**Organization:** YUVA DESIGN GROUP
**Developer:** Yousef Al Omour — Irbid, Jordan

> **Status: Application foundation (Master Prompt 01 – Part B complete).**
> The architecture, design system, full app shell (header, sidebar,
> bottom nav, command palette, capture FAB), every primary/secondary
> route, error handling, offline detection, and the PWA update flow are
> live. Camera, AI, editor, filter, and gallery *engines* still don't
> exist by design — their routes render an honest "coming in Master
> Prompt 0X" state until each dedicated stage builds the real thing (see
> "Roadmap" below).

## Tech stack

- React 19 + TypeScript (strict mode) + Vite
- Tailwind CSS (custom design token system — see `tailwind.config.ts`)
- Framer Motion
- React Router
- Zustand
- TanStack Query
- React Hook Form + Zod
- IndexedDB (`idb`) — wired in once the Gallery Engine needs storage
- Workbox / `vite-plugin-pwa` — service worker registered, update and
  offline-ready states surfaced via the toast queue (`usePwaUpdate`)

## Folder structure

```
src/
  components/ui/   Reusable design-system primitives (Button, Card, Dialog...)
  components/      Shared non-feature components (ErrorBoundary, StagePlaceholder,
                    OfflineBanner, SkipLink)
  context/          Providers that sync stores to the document (theme, i18n)
  hooks/            Reusable hooks (useTheme, useTranslation, useMediaQuery,
                    useOnlineStatus, usePwaUpdate, useCommandPaletteShortcut...)
  store/            Zustand stores (theme, locale, app shell, toast queue)
  lib/              App infrastructure (i18n engine, query client, cn() helper, env)
  layouts/          App shell (RootLayout, AppHeader, Sidebar, BottomNav,
                    CommandPalette, CaptureFab, MobileNavDrawer)
  pages/            Route-level pages — Home, Camera, Gallery, Editor, Filters,
                    Projects, Settings, Help, About, Legal, Offline, NotFound
  router/           React Router setup, route table, navigation config,
                    lazy loading, scroll restoration, route-level error boundary
  styles/           Global CSS + theme CSS variables
  types/            Shared TypeScript types
  locales/          Translation dictionaries (en, ar)
  icons/            Small dependency-free functional icon set for nav/system UI
  camera/ editor/ gallery/ filters/ ai/   Reserved for future stages (each
                    folder has its own README explaining what belongs there)
  features/ services/      Reserved, populated as needed
```

## Design system

Palette, typography, spacing, and radius are all defined as named tokens
in `tailwind.config.ts` and remapped to semantic CSS variables in
`src/styles/tokens.css` (so components reference `--color-surface`,
never a raw hex or "dark:" variant). The signature structural element is
the **ViewfinderFrame** — a camera-viewfinder corner-bracket motif used
to mark focused/active surfaces instead of a generic outline.

## App shell

`RootLayout` composes the pieces added in Part B: a sticky glass
`AppHeader` (brand, command palette trigger, theme/language toggles), a
persistent `Sidebar` on md+ viewports, a `BottomNav` tab bar below that
breakpoint, a `CaptureFab` shortcut to `/camera`, and the Cmd/Ctrl+K
`CommandPalette`. All four nav surfaces render from the single list in
`src/router/navigation.ts` — add a route there once, and it appears in
the sidebar, bottom nav, mobile drawer, and command palette together.

## Error handling & offline

- `ErrorBoundary` (root) catches errors outside the router entirely;
  `RouteErrorBoundary` (the router's `errorElement`) catches route
  render/loader errors without tearing down the rest of the shell.
- `useOnlineStatus` + `OfflineBanner` surface connectivity loss live, in
  addition to `public/offline.html`, the service worker's fallback for a
  hard reload with nothing cached yet.
- `usePwaUpdate` registers the service worker in production builds and
  routes "update available" / "ready for offline use" into the existing
  toast queue rather than a separate PWA-specific UI.

## Configuration

`src/lib/env.ts` validates `import.meta.env` against a Zod schema at
startup, so a missing or malformed environment variable fails
immediately with a clear message instead of surfacing as `undefined`
somewhere deep in the UI. Extend `envSchema` and `.env.example` together
when a new engine needs its own configuration.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build
npm run lint      # ESLint
npm run typecheck # strict TypeScript check
```

> This project was scaffolded without network access to npm, so dependency
> versions in `package.json` have not been installed or verified in this
> environment. Run `npm install` locally and fix any version conflicts
> before relying on the lockfile.

## Roadmap

1. ~~Master Prompt 01 – Part A: Foundation & architecture~~
2. ~~Master Prompt 01 – Part B: Application layout, pages, PWA, production setup~~ (this stage)
3. Master Prompt 02: Professional Camera Engine
4. Master Prompt 03: AI Engine & Professional Filters
5. Master Prompt 04: Professional Photo Editor
6. Master Prompt 05: Professional Gallery & User Experience
7. Master Prompt 06: Production, Security & Deployment

## License

Proprietary — © YUVA DESIGN GROUP. All rights reserved.
