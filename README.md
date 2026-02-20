# KICKS Storefront Frontend Task

A Figma-to-code implementation using Next.js App Router, with API-driven product, category, detail, and cart flows.

## Features

- Landing page (`/`)
  - Hero section
  - New drops (API)
  - Categories (API)
  - Reviews section
  - Promotional footer
- Product detail page (`/product/[id]`)
  - Product media and details (API)
  - Size/color UI
  - Add-to-cart action
  - Related products (API)
- Cart page (`/cart`)
  - Quantity controls (Redux)
  - Remove/clear cart actions
  - Order summary and promo code area
  - Recommendation products (API)

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + custom global tokens
- **State Management**: Redux Toolkit
- **Data Fetching**: RTK Query
- **Icons**: Lucide React

## API Source

The app consumes Platzi Fake Store data from:

- `https://api.escuelajs.co/api/v1/products`
- `https://api.escuelajs.co/api/v1/categories`

## Environment Variables

Copy `.env.example` to `.env.local` and adjust values if needed.

```bash
cp .env.example .env.local
```

Variables:
- `API_BASE_URL` - server-side API base URL used by Next.js route handlers.

Important:
- Do **not** use `NEXT_PUBLIC_` for the API base URL in this project.
- On startup, the project prints a boxed configuration summary in the terminal (project name, version, mode, and `API_BASE_URL`).

## Package Manager Recommendation

### Use Bun (Recommended)

Bun is the default package manager for this project.

Why Bun:

- Faster dependency installs
- Fast script execution
- Single-tool workflow (install + run + test ecosystem)
- Lockfile already present in repo (`bun.lock`)

## Getting Started

### Prerequisites

- Node.js 20+
- Bun 1.3+

### 1. Install dependencies

#### Bun (recommended)

```bash
bun install
```

#### npm

```bash
npm install
```

#### pnpm

```bash
pnpm install
```

### 2. Start development server

#### Bun (recommended)

```bash
bun run dev
```

#### npm

```bash
npm run dev
```

#### pnpm

```bash
pnpm dev
```

Open `http://localhost:3000` in your browser.

## Available Scripts

#### Bun (recommended)

```bash
bun run dev
bun run lint
bun run build
bun run start
```

#### npm

```bash
npm run dev
npm run lint
npm run build
npm run start
```

#### pnpm

```bash
pnpm dev
pnpm lint
pnpm build
pnpm start
```

## Project Structure

- `src/app` route files
- `src/components` feature and shared components
- `src/lib/api` RTK Query API layer and types
- `src/lib/features` Redux slices
- `public/assets/design` static design assets used by the UI

## Notes

- UI targets the provided Figma/screenshots and supports desktop + mobile behavior.
- Loading, empty, and error states are implemented for API-backed sections.
- Cart state is persisted in Redux during runtime session.
