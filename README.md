<p align="center">
  <img src="public/aleefy-logo.png" alt="Aleefy Pet Clinic" width="180" />
</p>

<h1 align="center">Aleefy Pet Clinic</h1>

<p align="center">
  A warm, playful marketing site for a neighborhood pet clinic, grooming spa and pet supply store.<br/>
  <strong>Happy pets, healthy tails.</strong> 🐾
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white" />
  <img alt="React Router" src="https://img.shields.io/badge/React_Router-7-ca4245?logo=reactrouter&logoColor=white" />
</p>

---

## What it is

Aleefy Pet Clinic is the friendly neighborhood clinic where checkups feel like playdates and the store shelves are stocked with the good stuff. This repo is the front-end experience: a branded, responsive site covering the clinic's services, an online store, and a cart → checkout flow.

## Features

- **Branded design system** — a two-layer Tailwind v4 theme: brand primitives (sunny, sky, leaf, cream, bark) mapped onto semantic roles (`primary`, `accent`, `surface`, `ink`, …) so the whole site restyles from one place.
- **Full routing** with React Router: Home, Services, Store, Cart, Checkout, About, Contact and a 404.
- **Store & cart** built on React Context + `useReducer`:
  - Add-to-cart with a live quantity badge on each product card
  - Slide-in cart drawer (accessible dialog, Escape/backdrop to close, scroll lock) that opens from the header on desktop and the menu on mobile
  - A full cart page and a checkout form with an order summary and confirmation
- **Custom components** over heavyweight UI libraries: header, footer, product & service cards, shared form fields.
- **Real, licensed photography** for products (see [credits](public/products/CREDITS.md)) with graceful emoji fallbacks.
- **Accessible** by default: semantic landmarks, labelled inputs, dialog roles, keyboard handling, alt text.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 |
| Language | TypeScript 5.9 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`, CSS-first `@theme`) |
| Routing | React Router 7 (`react-router-dom`) |
| State | React Context + `useReducer` |
| Linting | ESLint 9 + typescript-eslint |

## Getting started

```bash
# install dependencies
npm install

# start the dev server
npm run dev
```

Open the printed URL (default `http://localhost:5173`).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Type-check (`tsc -b`) and build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Lint the whole project with ESLint |

## Project structure

```
aleefy-pet-clinic/
├─ public/
│  ├─ aleefy-logo.png        # brand logo
│  ├─ favicon.svg
│  └─ products/             # product photography + CREDITS.md
├─ src/
│  ├─ components/           # Header, Footer, CartDrawer, ProductCard, Field, …
│  ├─ pages/                # Home, Services, Store, Cart, Checkout, About, Contact, NotFound
│  ├─ store/                # cart context + reducer provider
│  ├─ data.ts               # services, products and stats content
│  ├─ index.css             # Tailwind entry + @theme design tokens
│  ├─ App.tsx               # routes
│  └─ main.tsx              # app bootstrap
└─ vite.config.ts
```

## Design notes

The theme lives in `src/index.css` inside a Tailwind v4 `@theme` block. Two layers keep it scalable:

1. **Primitives** — the raw brand palette extracted from the clinic's visual identity (`--color-sunny-400`, `--color-sky-400`, `--color-leaf-400`, …).
2. **Semantic roles** — what the UI actually uses (`--color-primary`, `--color-accent`, `--color-surface`, `--color-ink`, …). Swap a primitive and the whole site follows.

## Content & assets

Clinic names, services, product data and stats are placeholder content in `src/data.ts`; product photos come from Wikimedia Commons under their respective licenses (attribution in [`public/products/CREDITS.md`](public/products/CREDITS.md)).

## License

Private project. All rights reserved.
