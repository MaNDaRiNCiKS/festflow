# 🎫 FestFlow — Modern Event Ticketing Platform

A premium, production-ready ticketing platform for festivals, concerts and events.
Built with **React + Vite + TypeScript + Tailwind CSS + shadcn/ui**.

![FestFlow](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwind-css&logoColor=white)

---

## ✨ Features

- 🎨 **Premium UI** — glassmorphism, gradients, smooth hover/scroll animations
- 🌗 **Dark & Light theme** with persistent toggle
- 🏠 **Home** — hero banner, trending events, categories, upcoming calendar, CTA
- 📅 **Catalog** — filters (city, genre, price, dates), sort, debounced search, skeleton loaders, empty state
- 🎤 **Festival page** — banner, gallery, lineup, ticket cards, FAQ accordion, reviews, sticky booking sidebar
- 🎟 **Booking flow** — multi-step modal, ticket quantity selector, validation, success state
- 👤 **Profile** — avatar, bookings history, favorites grid, editable profile form, theme settings
- 📱 **Fully responsive**, mobile-first
- 💎 **Toast notifications** (sonner)
- ⚡ **Mock API** with realistic latency — swap with any REST/GraphQL backend
- 🎯 **Zustand** for state management (theme, user, filters)
- 🎬 **Framer Motion** for animations

---

## 🚀 Getting Started

```bash
# install deps
npm install

# start dev server
npm run dev

# build for production
npm run build
```

Open [http://localhost:5173](http://localhost:5173)

---

## 📁 Project Structure

```
src/
├── api/           # Mock API layer (swap for real backend)
├── components/
│   ├── ui/        # shadcn/ui primitives
│   └── *.tsx      # Layout & feature components
├── data/          # Sample festival dataset
├── hooks/         # useAsync, useDebounce, useMediaQuery, ...
├── lib/           # cn(), formatters, helpers
├── pages/         # Route-level pages
├── store/         # Zustand stores (theme, user, filters)
└── types/         # TypeScript types
```

---

## 🎨 Design System

**Palette:** Black `#0a0a0a` · Red `#ef4444` · White `#ffffff`
**Fonts:** Space Grotesk (display) · Inter (body) · JetBrains Mono (accents)
**Patterns:** glassmorphism, grid backdrop, radial fades, brand glow shadows

---

## 🔌 Backend Integration

All data is fetched through `src/api/festivals.ts`.
To plug in a real backend, replace the `api` object's methods with `fetch`/`axios` calls.
Types in `src/types/index.ts` define the contract.

---

## 📝 License

MIT — built as a portfolio demo.
