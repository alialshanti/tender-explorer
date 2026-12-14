# Tender Explorer

A Next.js app for browsing government tenders. Search, filter, sort, save tenders, and switch between Arabic and English.

**Live demo:** https://tender-explorer.vercel.app/tenders

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Arabic is the default (`/tenders`). English is at `/en/tenders`.

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## Features

- Mock API at `GET /api/tenders`, serving `data/tenders.json`.
- Search by title in the current language.
- Category, status and region filters that can be combined.
- Sort by deadline (soonest or latest first).
- 10 tenders per page.
- Filters, sort and page are kept in the URL, so links can be shared.
- Save and unsave tenders. Saved tenders persist after a refresh.
- Arabic (default, full RTL layout) and English, with a language switch that keeps the current filters.
- Dates, numbers and SAR amounts formatted for each language.
- A chart of tenders per category that follows the active filters.
- Loading, empty and error states with Retry.
- Responsive from 360px to desktop.

## Tech stack

| Library | Why |
|---|---|
| Next.js (App Router) + TypeScript | Routing, the API route and type safety. |
| Tailwind CSS + shadcn/ui | UI components with built-in RTL support, on a custom layout. |
| next-intl | Locale routing, translations, Arabic plurals, and date/number/currency formatting. |
| TanStack Query | Loading and error states, Retry, and one shared request for the list and the chart. |
| Zod | Validates the dataset and the URL params. |
| shadcn Chart (Recharts) | The category chart. |
| lucide-react | Icons. |

## Project structure

```
app/api/tenders/     API route
app/[locale]/        Pages
components/ui/       shadcn components
components/layout/   Header
components/shared/   Empty and error states
features/tenders/    Tender components, hooks and query logic
messages/            Translations (ar, en)
data/                Tender data
```

Filtering, sorting and pagination run in the API, so the chart counts cover all filtered results, not only the current page.

## Notes

- **RTL:** `dir` is set on `<html>` and the layout uses logical CSS properties, so it mirrors fully in Arabic. The chart axes are mirrored manually because Recharts has no RTL support.
- **Saved tenders** are stored in localStorage (IDs only). The data always comes from the API.
- **Font:** Readex Pro, loaded from Google Fonts in the HTML head so the build does not need network access.
- **Assumptions:** the `status` field is used as given. Search is a case-insensitive match on the title. Arabic uses Western digits. Saved tenders are per browser.

## Future improvements

- Unit and end-to-end tests.
- Arabic letter normalization in search.
- Pagination ellipsis for larger datasets.
- Accessibility improvements and dark mode.

## Not finished

Nothing from the brief was left out.

## Time spent

About 3 hours.
