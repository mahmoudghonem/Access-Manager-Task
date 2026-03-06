# Access Manager

A lightweight internal tool for managing API access tokens across multiple services. Built as a single-page application with a filterable, sortable token table and token lifecycle actions (renew, reveal).

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **UI:** shadcn/ui + Tailwind CSS v4
- **Icons:** Lucide React
- **i18n:** i18next + react-i18next
- **Package Manager:** pnpm

## Getting Started

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

```
src/
├── app/
│   ├── api/tokens/
│   │   ├── route.ts              # GET  /api/tokens — list & filter
│   │   └── [id]/
│   │       ├── renew/route.ts    # POST /api/tokens/:id/renew
│   │       └── reveal/route.ts   # GET  /api/tokens/:id/reveal
│   ├── layout.tsx                # Root layout (fonts, i18n provider)
│   └── page.tsx                  # Main page (thin orchestrator)
├── components/
│   ├── providers/
│   │   └── i18n-provider.tsx     # Client-side i18n wrapper
│   ├── tokens/
│   │   ├── token-table.tsx       # Sortable data table
│   │   ├── token-filters.tsx     # Service & status filter dropdowns
│   │   ├── token-cell.tsx        # Token display with reveal toggle
│   │   └── token-table-skeleton.tsx
│   └── ui/                       # shadcn/ui primitives
├── hooks/
│   ├── use-tokens.ts             # Fetch + filter tokens
│   ├── use-token-renew.ts        # Renew mutation
│   ├── use-token-reveal.ts       # Reveal/hide raw token
│   └── use-table-sort.ts         # Client-side column sorting
├── lib/
│   ├── types.ts                  # Token, TokenRecord, TokenStatus
│   ├── constants.ts              # TOKEN_STATUSES, SERVICES arrays
│   ├── data.ts                   # In-memory mock dataset (10 tokens)
│   ├── i18n.ts                   # i18next configuration
│   └── utils.ts                  # cn() utility
└── locales/
    └── en/common.json            # English translations
```

## Features

### Token Table

Displays tokens with columns: Service Name, Token, Expiry Date, Status, and Actions. Columns for Service, Expiry Date, and Status are sortable by clicking the column header.

### Filtering

Filter tokens by service or status via dropdown selects. Filters are applied server-side through query parameters on `GET /api/tokens`.

### Token Masking & Reveal

Tokens are masked by default (e.g., `ghp_••••••••a3f9`). Click the eye icon to fetch the full token from the API; click again to hide it.

### Renew

Each row has a "Renew" button that POSTs to `/api/tokens/:id/renew`, setting the expiry to +30 days and the status to `active`.

### Skeleton Loading

A skeleton UI is shown while token data is being fetched.

### Internationalization

All UI strings are externalized via i18next. Translations live in `src/locales/en/common.json`.

## API Endpoints

| Method | Endpoint                   | Description                                  |
| ------ | -------------------------- | -------------------------------------------- |
| GET    | `/api/tokens`              | List tokens. Optional `?service=` & `?status=` query params (validated against known values). |
| POST   | `/api/tokens/:id/renew`    | Renew a token — sets expiry +30 days, status → active. |
| GET    | `/api/tokens/:id/reveal`   | Returns the unmasked raw token.              |

## Design Decisions

- **Plain fetch over TanStack Query** — One data source, one mutation. A query library would be over-engineering for this scope.
- **In-memory mock data** — No database needed; data resets on server restart by design.
- **Custom hooks pattern** — Each concern (fetching, renewing, revealing, sorting) has its own hook, keeping components thin.
- **Const array pattern for enums** — `TOKEN_STATUSES` and `SERVICES` are `as const` arrays used both as runtime values and TypeScript types. Single source of truth, no duplication.
- **Server-side filtering** — Filters are applied via API query params, modeling real-world API design even though the data is mocked.

## Scripts

```bash
pnpm dev       # Start dev server (Turbopack)
pnpm build     # Production build
pnpm start     # Start production server
pnpm lint      # Run ESLint
```
