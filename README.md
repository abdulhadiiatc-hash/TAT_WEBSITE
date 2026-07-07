# TAT — Travels Air Touch

A TanStack Start (React 19 + Vite 7) web app for browsing tour packages, Umrah packages, and group tickets, with an admin dashboard backed by Lovable Cloud.

---

## Prerequisites

- **Node.js** 20+ (LTS recommended)
- **Bun** (preferred package manager for this project) — install from <https://bun.sh>
  - npm / pnpm / yarn also work if you prefer.
- A `.env` file in the project root — copy `.env.example` and fill in values.

---

## 1. Install dependencies

From the project root:

```bash
bun install
```

Alternatives:

```bash
npm install
# or
pnpm install
```

---

## 2. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in your backend project id, URL, and publishable key. See `.env.example` for a description of each variable.

> On Lovable Cloud these values are provisioned automatically — no manual setup required.

---

## 3. Run the dev server

```bash
bun run dev
```

This starts Vite in dev mode. By default the app is available at:

```
http://localhost:8080
```

The dev server hot-reloads on file changes.

---

## 4. Build for production

Type-check, bundle, and produce the deployable output:

```bash
bun run build
```

The build output is written by Vite / TanStack Start's server bundler (Nitro). Once built, you can preview the production bundle locally:

```bash
bun run preview
```

---

## Other useful scripts

| Command             | What it does                                  |
| ------------------- | --------------------------------------------- |
| `bun run dev`       | Start the Vite dev server                     |
| `bun run build`     | Production build                              |
| `bun run build:dev` | Build in development mode (source maps, etc.) |
| `bun run preview`   | Serve the production build locally            |
| `bun run lint`      | Run ESLint across the project                 |
| `bun run format`    | Format the codebase with Prettier             |

---

## Project structure (high level)

```
src/
├─ routes/              # File-based routes (TanStack Router)
│  ├─ __root.tsx        # Root layout, <head>, providers
│  ├─ index.tsx         # Home page
│  ├─ tours.*.tsx       # Tours listing + detail pages
│  ├─ umrah.*.tsx       # Umrah listing + detail pages
│  ├─ group-tickets.*   # Group tickets pages
│  └─ admin.*.tsx       # Admin dashboard routes
├─ components/          # Reusable UI + admin components
├─ hooks/               # Custom React hooks
├─ integrations/
│  └─ supabase/         # Auto-generated backend client (do not edit)
├─ lib/                 # Utilities, site config, media helpers
├─ styles.css           # Tailwind v4 entry + design tokens
├─ router.tsx           # Router setup
└─ start.ts             # TanStack Start entry / middleware
```

---

## Tech stack

- **React 19** + **TanStack Start** (SSR-capable full-stack React framework)
- **TanStack Router** (file-based routing) and **TanStack Query** (data fetching)
- **Vite 7** as the build tool
- **Tailwind CSS v4** for styling, **shadcn/ui** + Radix primitives for components
- **Lovable Cloud** (Supabase-powered) for auth, database, and storage
- **Zod** + **React Hook Form** for validation

---

## Troubleshooting

- **Port already in use** — stop the process using `8080`, or set a different port with `PORT=3000 bun run dev`.
- **Env vars undefined in the browser** — client-visible vars must be prefixed with `VITE_`. Restart the dev server after editing `.env`.
- **Type errors after route changes** — restart the dev server so `src/routeTree.gen.ts` regenerates.
