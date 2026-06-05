# ShopEasy - API-Driven Product Catalog

A B.Tech Frontend Development Frameworks project built with React + Vite.

## Tech Stack
- React 18
- React Router DOM v6
- Context API
- Fake Store API
- Plain CSS
- Vitest + Testing Library

## Setup & Run

```bash
npm install
npm run dev
```

## Test
```bash
npm test
```

## Build for Production
```bash
npm run build
```

## Deploy
- **Vercel**: Connect GitHub repo → Vercel auto-detects Vite → Deploy
- **Netlify**: Connect GitHub repo → Build command: `npm run build` → Publish: `dist`

---

## Rubric Mapping

| # | Requirement | File(s) | What to Look For |
|---|---|---|---|
| 1 | Controlled Components (useState) | `SearchBar.jsx`, `CategoryFilter.jsx`, `Login.jsx` | `value={state}` + `onChange` pattern |
| 2 | Uncontrolled Components (useRef) | `Feedback.jsx` | `useRef()` + `ref={nameRef}` on inputs |
| 3 | Smart/Dumb Components | `Home.jsx` (smart), `ProductCard.jsx` (dumb) | Home fetches data; ProductCard only renders props |
| 4 | Error Boundary | `ErrorBoundary.jsx` | Class component with `getDerivedStateFromError` |
| 5 | Fallback Component | `Loader.jsx` | Shown while `loading === true` |
| 6 | Browser Storage | `AppContext.jsx` | `localStorage.getItem/setItem` + `useEffect` sync |
| 7 | State Management | `AppContext.jsx`, `Home.jsx` | Context API, lifted state, derived state |
| 8 | SPA Routing | `App.jsx`, `Profile.jsx`, `ProtectedRoute.jsx` | Dynamic `:id`, nested routes, protected route |
| 9 | Unit Testing | `unit.test.jsx`, `integration.test.jsx` | 4 unit tests + 4 integration tests |
| 10 | Deployment Ready | `.gitignore`, `vite.config.js` | Standard Vite structure, GitHub/Vercel ready |

---

## Pages

| Route | Page | Notes |
|---|---|---|
| `/` | Home | Product listing with search & filter |
| `/product/:id` | Product Details | Dynamic route |
| `/cart` | Cart | Add/remove/quantity |
| `/wishlist` | Wishlist | Toggle wishlist |
| `/login` | Login | Controlled form with validation |
| `/profile/info` | Profile Info | Protected + nested route |
| `/profile/orders` | Profile Orders | Nested route under Profile |
| `/feedback` | Feedback | Uncontrolled form with useRef |
