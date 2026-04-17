# Simple Book Lookup

A small React web app that lets you search for books and save them to a personal list.

## Features

- **Book Search** — search by title using the [Open Library API](https://openlibrary.org/developers/api) (no API key required)
- **Results** — displays title, author(s), cover image, and summary
- **My List** — save and remove books, persisted across sessions via IndexedDB

## Tech Stack

| Layer         | Library                             |
| ------------- | ----------------------------------- |
| Framework     | Next.js 16 (App Router, TypeScript) |
| Styling       | Tailwind CSS                        |
| Server state  | TanStack Query v5                   |
| Client state  | Zustand v5                          |
| Persistence   | idb-keyval (IndexedDB)              |
| Notifications | react-hot-toast                     |

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command      | Description              |
| ------------ | ------------------------ |
| `pnpm dev`   | Start development server |
| `pnpm build` | Production build         |
| `pnpm start` | Start production server  |
| `pnpm lint`  | Run ESLint               |
