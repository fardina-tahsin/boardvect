# BoardVect — Frontend

Kanban board + image annotation studio built with Next.js and Tailwind CSS. Features drag-and-drop task management, polygon-based image annotation and JWT-authenticated API integration.

## Requirements

- **Node.js** v24+
- **npm** (included with Node.js)

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript 5
- Zustand (state management)
- Tailwind CSS v4
- @hello-pangea/dnd (drag-and-drop)
- Lucide React (icons)

## Setup

```bash
echo NEXT_PUBLIC_API_URL=http://127.0.0.1:8000 > .env.local
npm install
npm run dev
```

The app will be available at `http://localhost:3000/`. Requires the Django backend at `http://127.0.0.1:8000`.

## Build

```bash
npm run build
npm start
```

## Deployment (Vercel)

1. Push the repository to GitHub
2. Go to [vercel.com](https://vercel.com) and import the `frontend/` directory
3. Set the environment variable:
   - `NEXT_PUBLIC_API_URL` = `https://your-backend-domain.com`
4. Deploy — Vercel automatically detects Next.js and runs `npm run build`

## Key Challenges

**1. Authentication Race Condition & Route Guard Architecture** — The app shell (Navbar + Sidebar) rendered before the auth store verified the user's session from localStorage, causing a flash of protected UI. Solved by introducing an `isInitialized` gate in the Zustand store and a conditional `AppShell` component that defers layout rendering until authentication state is confirmed - eliminating the flash entirely.

**2. Real-Time Polygon Annotation with Auto-Save** — Drawing polygons required placing points on an SVG overlay, with auto-save triggered when the user clicked near the first point or double-clicked. The challenge was synchronizing optimistic local state with the backend API without visual jank. Solved by debouncing auto-save calls and using a proximity threshold algorithm for point closure detection.

**3. Drag-and-Drop with JWT Context** — `@hello-pangea/dnd` required string `draggableId`s, but the backend used numeric IDs, causing silent failures after task creation. Normalized IDs across the service boundary and wired optimistic UI updates to the JWT-authenticated PATCH endpoint with automatic token refresh on 401 responses.
