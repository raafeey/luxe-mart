# Luxe Mart

A premium mobile-first store frontend built with **React 18 + Vite + Tailwind CSS + Framer Motion**. Talks to the teacher-provided backend at `http://10.248.104.33:8008/api` (university intranet only).

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173.

> **Backend reachability:** the API only works on the university network. Off-campus, pages will render with empty states / skeletons — that's expected.

## Tech stack

- **Vite 5** + **React 18** (functional components, hooks, `<script setup>`-equivalent)
- **react-router-dom v6** with meta-driven layout (nav/tab visibility per route)
- **Zustand** (with `persist`) for user/cart state
- **Tailwind CSS 3** — custom Sunset Gradient theme tokens
- **Framer Motion** — page transitions, hover lift, tab indicator, sheets
- **Axios** — request/response interceptors, 401 redirect, 500 → /error
- **react-hook-form** — auth & address forms
- **sonner** — toast notifications
- **lucide-react** — modern icons
- **js-cookie** — token storage

## Folder structure

```
src/
├── api/              # one file per backend domain
├── components/
│   ├── auth/         # RequireAuth
│   ├── home/         # HeroCarousel, CategoryGrid, LikeFeed, SectionHeader
│   ├── layout/       # AppShell, TopNav, BottomTabBar
│   ├── product/      # ProductCard, ProductGrid, PriceTag
│   └── ui/           # Button, Input, Card, Sheet, Skeleton, etc.
├── lib/              # cn, format, constants
├── pages/
│   ├── account/      # Index, Wallet, Favorites, AddressList, AddressForm, ChangePassword
│   ├── auth/         # Login, Register
│   └── order/        # Create, PaySuccess, List, Detail
├── stores/           # userStore, uiStore
├── styles/           # globals.css
├── App.jsx
├── main.jsx
└── router.jsx
```

## Environment

Copy `.env.example` to `.env.development` and adjust if needed:

```
VITE_API_BASE_URL=http://10.248.104.33:8008/api
VITE_FILE_BASE_URL=http://10.248.104.33:8008
```

`VITE_FILE_BASE_URL` is used to prefix relative image paths returned by the backend (e.g. `/file/pic/xxx.jpg`).

## Features

- Mobile-first frame centered on desktop with subtle elevation
- Sunset gradient (violet → fuchsia → orange) brand identity
- Animated bottom tab bar with shared `layoutId` indicator
- Glassmorphic sticky top bar
- Page transitions via `AnimatePresence`
- Skeleton loaders shaped like real content
- Custom empty-state SVG illustrations
- Swipe gestures, drag-to-dismiss sheets
- 401 auto-redirects to `/login` + preserves intended destination
- Product detail with carousel, favorite toggle, add-to-cart, buy-now flow
- Full cart flow → order creation → pay success → order list/detail
- Address book with default toggle (province/city/district as plain text inputs since the teacher's data is simple)
- Wallet top-up demo
- Search with recent + trending keywords

## Pages

| Path | Description |
|---|---|
| `/` | Home (hero, categories, featured, like feed) |
| `/category` | Category browser (left rail + right grid) |
| `/products` | Product list with Featured / Price / New filters |
| `/product/:id` | Product detail + carousel + actions |
| `/search` | Search with recent + trending |
| `/cart` | Cart (stepper, delete, select-all, checkout) |
| `/login`, `/register` | Auth |
| `/account` | Account hub |
| `/account/wallet` | Wallet + recharge |
| `/account/favorites` | Favorites (with manage/delete mode) |
| `/account/footprints` | Recently viewed |
| `/account/addresses` | Address book |
| `/account/addresses/edit` | Add/edit address |
| `/account/change-password` | Change password |
| `/order/create` | Place order |
| `/order/pay-success` | Success screen |
| `/order/list` | Orders by status |
| `/order/:key` | Order detail |
| `/error`, `*` | Error / 404 |

## Notes

- The teacher's PDF used Vue 3 + Vant. This project achieves the same flows with React + Tailwind for richer custom styling.
- All API contracts match the endpoints documented in the PDF (see `src/api/*`).
- No real payment is made — the order is paid via `payType: 'yue'` (wallet balance) as per the PDF.

## Scripts

- `npm run dev` — start dev server (port 5173)
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build
