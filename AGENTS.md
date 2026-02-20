# AGENTS.md

Project guidance for coding agents working in this repository.

## Project

- Stack: Next.js App Router, TypeScript, Tailwind CSS v4, Redux Toolkit, RTK Query.
- Package manager: `bun` (recommended/default).
- Design target: Figma-based KICKS storefront.

## Routes

- `/` landing page (products, categories, reviews, promo footer)
- `/product/[id]` product detail page
- `/cart` cart page (bag + order summary)

## API

Use Platzi Fake Store endpoints through `https://api.escuelajs.co/api/v1`:

- `/products`
- `/products/:id`
- `/categories`

## Commands

Use Bun first:

- `bun install`
- `bun run dev`
- `bun run lint`
- `bun run build`

Fallback commands are allowed if explicitly requested by the user:

- `npm run <script>`
- `pnpm <script>`

## Implementation Notes

- Keep UI consistent with the provided screenshots/Figma direction.
- Preserve loading, empty, and error states for all API-backed sections.
- Keep cart quantity behavior in Redux state (`src/lib/features/cart-slice.ts`).
- Prefer reusable UI updates in `src/components/shared` instead of one-off page styling.

## Editing Rules

- Do not remove user-authored changes unless requested.
- Avoid destructive git commands.
- Run lint/build after meaningful UI or state changes.
