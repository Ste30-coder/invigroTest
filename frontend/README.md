# Invigro Frontend

Next.js 15 App Router + Tailwind v4 + shadcn/ui + TanStack Query.

The frontend for Invigro — a B2C + B2B dog food platform with admin, salesman, dealer, and partner portals.

---

## Prerequisites

- **Node.js 22+**
- **pnpm 10+** — install via `npm i -g pnpm` or Corepack
- **VS Code** recommended (TypeScript + Tailwind extensions install automatically)

---

## Getting started

From the monorepo root (`invigro_ecommerce/`):

```bash
# 1. Install all dependencies (root + apps + packages)
pnpm install

# 2. Copy the env template
cd apps/frontend && cp .env.example .env.local

# 3. Start the dev server
pnpm dev
# visit http://localhost:3000
```

Backend integration comes later — for now, the app runs standalone.

---

## The monorepo

This is a pnpm monorepo with turborepo. Folder layout:

```
invigro_ecommerce/
├── apps/
│   ├── frontend/          ← YOU work here
│   └── backend/           ← Express API (don't touch)
├── packages/
│   ├── shared/            ← Zod schemas + types shared with backend
│   └── database/          ← Prisma schemas (backend-only, don't touch)
```

### pnpm 

- `pnpm install` at root installs everything
- `pnpm --filter @invigro/frontend <cmd>` runs a command in the frontend only
- `pnpm --filter @invigro/frontend add <pkg>` installs a package into the frontend
- Workspace packages like `@invigro/shared` link automatically — no publishing

### turbo 

Turbo runs tasks across workspaces with caching. You rarely touch it. `pnpm dev` at root runs `next dev` here. That's all you need to know.

### Prisma 

Prisma is in the backend. You don't use it directly. If you need a type from the database, it's exposed via `@invigro/shared`.

---

## Project structure

```
apps/frontend/src/
├── app/                   ← Routes ONLY (Next.js routing)
│   ├── (auth)/            ← Route group: /login, /signup
│   ├── (storefront)/      ← Route group: /products, /cart, /checkout
│   ├── (account)/         ← Route group: /orders, /profile, /wishlist
│   ├── admin/             ← Admin panel
│   ├── layout.tsx         ← Root layout (HTML shell)
│   ├── providers.tsx      ← Client providers wrapper
│   └── page.tsx           ← Homepage
│
├── modules/               ← FEATURES — where YOU spend most of your time
│   ├── auth/
│   │   ├── components/    ← Small reusable UI (LoginForm.tsx, etc.)
│   │   ├── hooks/         ← React Query wrappers (use-login.ts)
│   │   └── views/         ← Page-level composition (LoginView.tsx)
│   └── products/          ← Same structure
│
├── lib/
│   ├── api/               ← Backend calls. client.ts = THE wrapper. Never rewrite.
│   └── utils.ts           ← cn() helper only
│
├── components/ui/         ← shadcn primitives (Button, Input, Card). Generated, don't edit.
├── providers/             ← Individual React Context providers
├── hooks/                 ← Cross-module hooks only (use-debounce, etc.)
├── stores/                ← Global Zustand stores (ui, auth)
├── config/                ← Static config (site.ts, env.ts)
└── middleware.ts          ← Next.js edge middleware (auth redirects)
```

Reference implementations live in `modules/auth/` and `modules/products/` — copy those patterns.

---

## Golden rules (non-negotiable)

1. **One concern per file.** LoginForm and SignupForm live in separate files. Never mix.
2. **Keep files under ~120 lines.** If a component grows, split it. One file = one job.
3. **Components NEVER call `useQuery`/`useMutation` directly.** Always through a custom hook in `modules/<feature>/hooks/`.
4. **Pages stay thin.** `page.tsx` imports a View and renders it. No logic.
5. **`'use client'` only when needed.** Need `useState`, `onClick`, or a browser API? Add it. Otherwise leave it out — Server Components are the default.
6. **Styling via Tailwind only.** No inline `style={{}}`. No CSS modules. No styled-components.
7. **Types from `@invigro/shared`.** Never duplicate a type that exists there.
8. **Never touch `lib/api/client.ts`** — the fetch wrapper is written once. If you need a new API endpoint, add it to `lib/api/<domain>.ts`, not the wrapper.

Reference implementations: look at `modules/auth/` and `modules/products/` — every pattern is demonstrated there.

---

## How to add a feature (Figma → component)

Say the designer gives you a "ProductGallery" component for the product page.

1. **Identify the module.** This belongs to products → `modules/products/components/`
2. **Decide Server or Client.** Does it need state/onClick? Swipe = yes → `'use client'`. Static image = no.
3. **Create the file.** `modules/products/components/ProductGallery.tsx`. One component, one file.
4. **Use shadcn primitives.** Need a button? Import from `@/components/ui/button`. Don't build your own.
5. **Style with Tailwind.** Match Figma using utility classes.
6. **Need data?** Create a hook in `modules/products/hooks/use-*.ts` that wraps `useQuery`. Call that hook from your component.
7. **Add to a view.** Import your component into `modules/products/views/ProductDetailView.tsx`.
8. **Verify on the route.** `app/(storefront)/products/[slug]/page.tsx` renders the view.

---

## Server vs Client Component — decision tree

```
Does this component need any of these?
├── useState, useEffect, useRef
├── onClick, onChange, any event handler
├── browser APIs (localStorage, window, navigator)
├── React Query hooks (useQuery, useMutation)
└── React Context (useContext)
│
├── YES → 'use client' at the top of the file
└── NO  → Server Component (default, do nothing)
```

Rule of thumb: **push `'use client'` as deep into the tree as possible.** Parent stays server, only the leaf that needs interactivity is client.

---

## API call pattern (3 layers)

```
Component  →  custom hook (React Query)  →  api helper  →  Express
```

Each layer has ONE job:

**Layer 1 — `lib/api/<domain>.ts`** — raw fetch call, typed
```ts
export const login = (input: LoginInput) =>
  api<LoginResponse>('/auth/login', { method: 'POST', body: JSON.stringify(input) })
```

**Layer 2 — `modules/auth/hooks/use-login.ts`** — React Query wrapper
```ts
export function useLogin() {
  return useMutation({ mutationFn: login })
}
```

**Layer 3 — `modules/auth/components/LoginForm.tsx`** — UI calls the hook
```tsx
'use client'
const { mutate, isPending } = useLogin()
```

See `modules/auth/` and `modules/products/` for full examples.

---

## SSR prefetch + hydrate (how pages load without a spinner)

Product pages use TanStack Query with SSR. The flow:

1. **Server page** calls `fetchQuery(productQueryOptions(slug))` — populates a per-request cache.
2. **`dehydrate(queryClient)`** serializes that cache into plain JSON.
3. **`<HydrationBoundary state={...}>`** pours the JSON into the client's cache.
4. **Client component** calls `useProduct(slug)` — cache hit, renders immediately, no refetch.

Think of the cache as a fish: the server has a live fish, **dehydrate** freeze-dries it for shipping, **HydrationBoundary** rehydrates it on the client.

**Two-function pattern in `lib/api/products.ts`:**
- `productsQueryOptions(params)` → PLP (list)
- `productQueryOptions(slug)` → PDP (detail)

Both hooks live in `modules/products/hooks/use-product-queries.ts` (`useProductList`, `useProduct`) to avoid confusingly-similar filenames.

**Dynamic routes (`[slug]`):**
- `app/(storefront)/products/[slug]/page.tsx` receives `params.slug` from the URL.
- `generateMetadata` fetches the product for SEO tags (`<title>`, `<meta description>`, OG image). Next.js dedupes the fetch with the page's own prefetch — only ONE network call.
- On 404, the page calls `notFound()` → Next.js renders `not-found.tsx` in the same folder.

Reference: [app/(storefront)/products/[slug]/page.tsx](src/app/(storefront)/products/%5Bslug%5D/page.tsx).

---

## Common commands

| Command | What it does |
|---|---|
| `pnpm dev` (from root) | Start dev server on :3000 |
| `pnpm --filter @invigro/frontend dev` | Same, explicit |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | TypeScript check (no compile) |
| `pnpm build` | Production build |
| `pnpm --filter @invigro/frontend add <pkg>` | Install a package to frontend |
| `pnpm dlx shadcn@latest add <component>` (from `apps/frontend/`) | Add a shadcn component |

---

## Where to learn more

Reference modules — canonical pattern implementations:

- `modules/auth/` — forms, mutations, client-side auth flow
- `modules/products/` — SSR pages, React Query prefetch + hydrate, `useQuery` hooks

When in doubt: copy the pattern from these modules or ask.
