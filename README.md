# Cloudflare Full-Stack React Template

[![Deploy to Cloudflare]([![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mikeschlottig/local-growth-command-center))](https://deploy.workers.cloudflare.com)

A production-ready full-stack application template powered by Cloudflare Workers for the backend API and React with Vite for the frontend. Features a modern UI with shadcn/ui components, Tailwind CSS, and seamless integration for rapid development and deployment.

## Features

- **Cloudflare Workers Backend**: Fast, edge-deployed API using Hono framework with automatic CORS and error handling.
- **React Frontend**: TypeScript-powered single-page app with React Router, TanStack Query, and immersive state management.
- **Modern UI Library**: shadcn/ui components (fully customizable), Tailwind CSS with animations, and dark mode support.
- **Developer Experience**: Hot reload, TypeScript strict mode, ESLint, automatic error reporting, and theme toggle.
- **Performance Optimized**: Vite bundling, Tailwind JIT, Cloudflare Pages for static assets, and Workers for dynamic routes.
- **Production Ready**: Includes health checks, client error reporting, not-found handling, and observability.
- **Mobile Responsive**: Built-in mobile detection hook and responsive design utilities.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide React icons, React Router, TanStack Query, Sonner (toasts), Framer Motion, Zustand
- **Backend**: Cloudflare Workers, Hono, TypeScript
- **Styling**: Tailwind CSS (with animations), CSS variables for theming
- **Utilities**: clsx, tailwind-merge, date-fns, Zod, React Hook Form
- **Dev Tools**: Bun, ESLint, Wrangler, Cloudflare Vite plugin
- **Deployment**: Cloudflare Pages + Workers (SPA fallback handling)

## Quick Start

1. **Clone & Install**:
   ```bash
   git clone <your-repo-url>
   cd <project-name>
   bun install
   ```

2. **Development**:
   ```bash
   bun dev
   ```
   Opens at `http://localhost:3000` (or `$PORT`).

3. **Deploy**:
   ```bash
   bun deploy
   ```

## Installation

Ensure you have [Bun](https://bun.sh) installed (v1.0+ recommended).

```bash
bun install
```

This installs all dependencies, including dev tools like Wrangler for Cloudflare deployment.

Generate Worker types:
```bash
bun run cf-typegen
```

## Development

### Run Locally
```bash
bun dev
```
- Frontend: Vite dev server (React HMR).
- Backend: Cloudflare Worker simulates API routes at `/api/*`.
- Access: `http://localhost:3000`.

### API Testing
Worker routes are auto-loaded from `worker/userRoutes.ts`. Test endpoints:

```bash
# Health check
curl http://localhost:3000/api/health

# Custom routes (add in userRoutes.ts)
curl http://localhost:3000/api/test
```

Example response from `/api/test`:
```json
{
  "success": true,
  "data": { "name": "this works" }
}
```

### Customization
- **Frontend Pages**: Edit `src/pages/HomePage.tsx` or add routes in `src/main.tsx`.
- **Backend Routes**: Add to `worker/userRoutes.ts` (e.g., GET/POST `/api/users`).
- **UI Components**: Use shadcn/ui from `@/components/ui/*` or extend `src/components/`.
- **Sidebar Layout**: Optional via `AppLayout` in `src/components/layout/`.
- **Theme**: Toggle with `ThemeToggle`; persists via localStorage.

### Build for Production
```bash
bun build
```
Outputs static assets to `dist/`. Worker bundles separately via Wrangler.

## Deployment

Deploy to Cloudflare Pages + Workers with a single command:

```bash
bun deploy
```

This:
- Builds the frontend.
- Deploys static assets to Cloudflare Pages.
- Deploys the Worker for `/api/*` routes.
- Configures SPA fallback (`assets.not_found_handling: "single-page-application"`).

[![Deploy to Cloudflare]([![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mikeschlottig/local-growth-command-center))](https://deploy.workers.cloudflare.com)

### Manual Deployment
1. **Login**:
   ```bash
   wrangler login
   ```

2. **Deploy Worker**:
   ```bash
   wrangler deploy
   ```

3. **Deploy Pages** (if separate):
   - Push `dist/` to GitHub and connect to Cloudflare Pages, or use `wrangler pages deploy dist`.

Environment variables are managed via Cloudflare Dashboard > Workers > Settings > Variables.

## Scripts

| Command | Description |
|---------|-------------|
| `bun dev` | Start dev server (frontend + Worker preview) |
| `bun build` | Build for production |
| `bun preview` | Preview production build |
| `bun lint` | Run ESLint |
| `bun deploy` | Full deploy (build + wrangler deploy) |
| `bun cf-typegen` | Generate Worker types |

## Project Structure

```
├── src/              # React app (pages, components, hooks)
├── worker/           # Cloudflare Worker (API routes)
├── tailwind.config.js # Tailwind + shadcn config
├── vite.config.ts    # Vite + Cloudflare plugin
├── wrangler.jsonc    # Worker config
└── package.json      # Bun scripts + deps
```

## Environment & Bindings

Worker `Env` interface in `worker/core-utils.ts`. Extend for KV/DO/R2:

```typescript
export interface Env {
  ASSETS: Fetcher;
  // MY_KV: KVNamespace;
}
```

Update `wrangler.jsonc` accordingly.

## Contributing

1. Fork the repo.
2. Create a feature branch (`bun dev`).
3. Commit changes (`bun lint`).
4. PR with clear description.

## Support

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)

Report issues via GitHub. For custom templates, extend `userRoutes.ts` and `HomePage.tsx`.

---

Built with ❤️ for Cloudflare Developers. Licensed under MIT.