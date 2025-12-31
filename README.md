# TitikTemu Frontend

Next.js (App Router, TypeScript, Tailwind) frontend for TitikTemu that consumes the GraphQL API documented in API.md. Supports guest browsing, registration, login, and event registration with JWT auth.

## Requirements
- Node 18+
- Backend running locally at http://localhost:3000/graphql (see .env.local).

## Setup
1) Install dependencies
```bash
npm install
```

2) Configure env
```
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:3000/graphql
```

3) Run dev server
```bash
npm run dev
# open http://localhost:3000
```

## Core Flows (GraphQL-only)
- Register: mutation register
- Login: mutation login
- View events: query events (status=PUBLISHED, upcoming=true)
- View event detail: query event(id)
- Register for event: mutation registerForEvent
- Session restore + role: query me using stored JWT

## Structure
- app/: pages (home event list, /events/[id], /login, /register)
- app/providers.tsx: Apollo + auth providers
- lib/apollo.ts, lib/auth.ts: client and token helpers
- graphql/: queries & mutations definitions
- components/: Navbar, EventCard, ProtectedRoute, AuthProvider

## Notes
- JWT stored in localStorage and attached via Apollo auth link.
- Unauthorized users are redirected to /login when attempting to register for an event.
- UI is minimal for clarity; Tailwind v4 styles are applied inline.
