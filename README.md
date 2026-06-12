# The Herald

A small production-minded news website built with Next.js App Router and TypeScript. It includes a responsive home feed, article detail route, light/dark theme support, skeleton states, lazy image handling, and a fresh-news ticker.

## Run Locally

Create a local environment file:

```bash
cp .env.example .env.local
```

Add the news API settings:

```env
NEWS_API_KEY=your_api_key_here
NEWS_API_URL=https://newsapi.org/v2/top-headlines
```

Install and run:

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000
```

Production check:

```bash
npm run build
npm run start
```

## Architecture Decisions

- `app/` owns App Router routes, API routes, layout, loading states, and global theme tokens.
- `features/news/` owns news-specific UI, hooks, types, and page composition.
- `components/layout/` owns shared shell components like Navbar and Footer.
- `components/ui/` holds small reusable primitives such as `Container` and `Skeleton`.
- Design tokens live in `app/globals.css` and reusable Tailwind class groups live in `*.styles.ts` files.
- News data is fetched through local API routes so `NEWS_API_KEY` stays server-side.
- Home sections are derived from one normalized article list:
  - hero: first article
  - top stories: next three
  - latest ticker: following articles
  - editor picks: next four
- Theme is controlled through `data-theme`, persisted in `localStorage`, and initialized in the document head to avoid a flash of the wrong theme.
- Search is client-side over the already-loaded feed and writes a debounced `?q=` query to the URL.
- Third-party news images use `next/image` with `unoptimized` because some publishers block Next's image optimizer requests.

## Gradient Backdrop

The home hero uses a CSS gradient token, `--hero-gradient`, defined separately for light and dark themes. The component consumes it with `bg-[image:var(--hero-gradient)]`, so the visual treatment stays theme-aware and centralized.

This avoids large gradient image assets, keeps layout stable, and has minimal runtime cost. Text on the desktop hero continues to use semantic foreground tokens for contrast. Mobile hero text sits on the article image with a dark overlay to preserve readability.

## Loading And Freshness

- Feed and article pages use skeleton placeholders sized to match the final layout.
- Below-the-fold images are lazy-loaded.
- The news API fetch uses `revalidate: 300`, keeping top stories reasonably fresh without calling the provider on every request.
- For breaking-news freshness, I would add short-interval SWR polling only to the change/top-stories data, not the entire page.

## What I Would Do With More Time

- Add real category mapping by fetching category-specific endpoints instead of rotating display labels.
- Add robust image fallback handling for publisher images that return hotlinking errors.
- Improve article detail typography and related-story recommendations.

## Lighthouse

Lighthouse report screenshot:

<img src="public/assets/lighthouse-metrics.png" alt="Lighthouse metrics" width="720" />
