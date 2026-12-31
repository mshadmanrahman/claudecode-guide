# CLAUDE.md

## Project Overview

Next.js App Router application. TypeScript strict mode. Deployed on Vercel.

Directory layout:
- `src/app/` - Route segments, layouts, pages, loading/error states
- `src/components/` - Shared React components
- `src/lib/` - Utilities, helpers, constants
- `src/hooks/` - Custom React hooks
- `src/types/` - Shared TypeScript type definitions
- `public/` - Static assets

## Build Commands

```bash
npm run dev        # Local dev server (Turbopack)
npm run build      # Production build
npm run lint       # ESLint check
npm run test       # Run Jest tests
npm run test:watch # Watch mode for TDD
```

## Key Conventions

### Server Components by Default
Every component is a React Server Component unless it needs interactivity.
Add `'use client'` only when the component uses:
- Event handlers (onClick, onChange, onSubmit)
- Browser APIs (window, localStorage, IntersectionObserver)
- React hooks (useState, useEffect, useReducer, useContext)

### Server Actions for Mutations
Use Server Actions (`'use server'`) for form submissions and data mutations.
Never call external APIs directly from client components when a Server Action works.

### Async APIs (Next.js 15+)
`params`, `searchParams`, `cookies()`, `headers()`, and `draftMode()` are all async.
Always `await` them:
```ts
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
}
```

### Routing Rules
- Use `loading.tsx` for Suspense fallbacks at the route level
- Use `error.tsx` for error boundaries at the route level
- Use `not-found.tsx` for 404 states
- Group related routes with `(group)` folders when they share a layout
- Dynamic segments use `[param]`, catch-all uses `[...param]`

## Testing

Jest + React Testing Library. Test files live next to the source file they test.
