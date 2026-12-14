# Tender Explorer

A small Next.js app for browsing government tenders. You can search, filter, sort, save the tenders you care about, and use the whole app in Arabic or English.

## Running it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. It opens in Arabic at `/tenders`. The English version is at `/en/tenders`.

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## What's in it

- `GET /api/tenders` serves the data from `data/tenders.json`. Components never import the JSON.
- Search by title in the current language, filters for category, status and region (they combine), sort by deadline, and 10 tenders per page.
- All of this lives in the URL, so a refresh or a shared link shows the same results.
- Save and unsave from the list. Saved tenders have their own page and survive a refresh.
- Arabic is the default. The layout fully switches to RTL, and the language switch keeps your current filters.
- A chart of tenders per category that follows the filters.
- Loading, empty and error states (with Retry) on both pages that load data.
- Works on a 360px phone without horizontal scrolling.

## Libraries and why

- **Tailwind CSS + shadcn/ui.** I built the UI from shadcn components and my own layout. shadcn has RTL support built in, which saved a lot of work here.
- **next-intl.** It handles the locale routing (Arabic without a prefix, English under `/en`), Arabic plural forms, and formatting for dates, numbers and SAR.
- **TanStack Query.** It gives me loading and error states, `refetch` for the Retry button, and it keeps the old results on screen while new filters load. The list and the chart share one request.
- **Zod.** It checks the dataset once on the server and parses the URL params. A bad value like `?page=abc` falls back to a default instead of breaking the page.
- **shadcn Chart (Recharts)** for the category chart, and **lucide-react** for icons.

## How it's organized

```
app/api/tenders/     the API route
app/[locale]/        pages for each language
components/ui/       shadcn components
components/layout/   header
components/shared/   empty and error states
features/tenders/    everything tender-related: components, hooks, API client, query logic
messages/            ar.json and en.json
data/                tenders.json
```

The flow is simple: the URL holds the filters, a hook reads them and calls `/api/tenders` through React Query, and the API runs a few plain functions (filter, sort, paginate, count by category) in `features/tenders/query.ts`.

I filter on the server so the chart counts come from all the filtered results, not only the 10 on the current page.

## A few decisions

- **RTL.** `dir` is set on `<html>`, and I used logical Tailwind classes (`ms`, `me`, `ps`, `start`, `end`) everywhere, so spacing and order flip on their own. Arrows use `rtl:rotate-180`. Recharts doesn't support RTL, so I keep the chart's SVG left-to-right and mirror the axes myself in Arabic.
- **Saved tenders.** I store only the IDs in localStorage and read them with `useSyncExternalStore`. This avoids hydration errors and keeps the header count and the cards in sync. The tender data itself always comes from the API.
- **Font.** I use Readex Pro because it covers Arabic and Latin in one family. I load it with a `<link>` tag instead of `next/font`, because `next/font` downloads the font during the build and that failed on my network. The trade-off is that I lose next/font's optimizations.
- **Time zone.** Dates are shown in Asia/Riyadh time, since these are Saudi tenders.

## Assumptions

- I use the `status` field as it is in the data. I don't recalculate it from the deadline.
- Some tenders have a publish date in the future. I show them anyway.
- Search is a simple case-insensitive "contains" on the title. It doesn't treat أ/ا/إ or ة/ه as the same letter.
- Arabic uses Western digits (123), which is the browser default for Arabic.
- Saved tenders are stored per browser. There are no accounts.

## With more time

- Unit tests for `query.ts`, and a few end-to-end tests for filters, RTL and saving.
- Arabic letter normalization in search.
- Page number ellipsis, for when there are many pages.
- An accessibility pass.
- Dark mode.

## Not finished

[Nothing from the brief was left out.]

## Time spent

About [X] hours.